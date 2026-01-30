
<template>
  <div class="qtModelManager">
    <qtQuickPage :title="'导入模型'">
      <div class="btnContainer">
        <label class="btn" for="importModel">导入模型库</label>
        <input type="file" ref="importModel" id="importModel" style="display: none" multiple @change="importModelFile"
          accept=".gltf,.glb" autocomplete="off" />
      </div>
    </qtQuickPage>
    <qtQuickPage :title="'系统三维模型库'" style="flex: 1">
      <div class="qtModelLibraryWrapper">
        <div class="qtModelTypeWrapper">
          模型精简
          <div class="qtModelTypeRadio">
            <qtRadio label="简模" radioKey="1" v-model="modelClassify" />
            <qtRadio label="精模" radioKey="2" v-model="modelClassify" class="qtRadioComplex" />
          </div>
        </div>
        <div class="qtModelTypeWrapper">
          模型类型
          <selectTree ref="qtSelectTree" class="qtSelectTree" v-model="modelType" :http="http" :baseUrl="baseUrl"
            :treeData="modelTypeList" @nodeClick="nodeClick">
          </selectTree>
        </div>
        <div class="qtModelLibraryScroll">
          <div class="qtModelLibraryContent">
            <div class="qtModelLibraryList">
              <div :class="{
                modelLibraryItemContainer: true,
                modelLibraryItemBorder: index % 4 === 3,
                modelLibraryItemSelect: item.id === selectModel.id,
              }" v-for="(item, index) in modelList" :key="index" :title="item.name" @dblclick="modelLibraryItemDbclick"
                @mousedown="modelLibraryItemClick(item, index)"
                @contextmenu.prevent="modelLibraryItemContextMenu($event, item, index)">
                <img :src="baseUrl.modelFileServerUrl + item.icon" alt="" style="width: 100%;height: 100%;">
                <div class="qtModelLibraryItemSelectBorder" v-if="item.id === selectModel.id"></div>
              </div>
            </div>
          </div>
          <qtContextMenu :contextMenuList="contextMenuList" ref="qtContextMenu"
            @contextMenuItemClick="contextMenuItemClick" />
        </div>
        <div class="qtModelPreviewWrapper" id="qtModelPreviewWrapper" ref="qtModelPreviewWrapper">
        </div>
      </div>
    </qtQuickPage>

    <qtImportModelDialog ref="qtImportModelDialog" class="qtImportModelDialog" :http="http" :baseUrl="baseUrl"
      @saveSuccess="saveSuccess" @cancel="cancel" />
  </div>
</template>
 
<script>
import qtImportModelDialog from "./qtImportModelDialog.vue";
import { getAllModelList, updateModel, deleteModel, getModelList, getType } from '../http/qtModelManagerApi'
import selectTree from "./selectTree.vue";
import { OrbitControls } from '../js/OrbitControls'
import ThreeClass from '../js/threeClass'
var three3D, model
export default {
  name: "qtModelManager",
  props: ["http", "baseUrl"],
  components: {
    qtImportModelDialog,
    selectTree,
  },
  data() {
    return {
      modelClassify: "1", //simple 简模 complex 精模
      modelType: "", //模型类型
      modelTypeList: [], //模型类型列表
      modelList: [], //模型列表
      selectModel: {}, //选中的模型
      contextMenuList: [
        [//阶段
          { name: '更换分类' },
          { name: '删除' },
          { name: '导出模型' },
        ],
      ],
      currentContextMenu: {}
    };
  },
  mounted() {
    this.init()
    this.getTypeList(0)

  },
  watch: {
    modelClassify(val) {
      this.getList(this.modelType)
    }
  },
  methods: {
    getTypeList(val) {
      this.modelTypeList = []
      getType(this.http, this.baseUrl, val).then(res => {
        const result = res.data.result
        const data = result.find(p => p.name == '三维模型')
        if (data) {
          getAllModelList(this.http, this.baseUrl, data.id, true).then(res => {
            let ModelDictObj = {}
            let modelList = res.data.result
            for (let index = 0; index < modelList.length; index++) {
              const item = modelList[index];
              item.model = this.baseUrl.modelUrl + item.model
              item.icon = this.baseUrl.modelUrl + item.icon
              ModelDictObj[item.id] = item
            }
            window.ModelDict = ModelDictObj
          })
          getType(this.http, this.baseUrl, data.id).then(r => {
            const re = r.data.result
            this.modelTypeList = re;
            if (re && re.length) {
              this.modelType = re[0].id
              // this.getList(re[0].id)
              this.$refs['qtSelectTree'].nodeClick(re[0])
            }
          })
        }
      })
    },
    nodeClick(node) {
      if (!node.children) {
        getType(this.http, this.baseUrl, node.id).then(res => {
          this.$set(node, 'children', res.data.result)
          if (!res.data.result || !res.data.result.length) {
            this.$refs['qtSelectTree'].isOpen = false
          }
          this.getList(node.id)
        })
      } else {
        if (!node.children.length) {
          this.$refs['qtSelectTree'].isOpen = false
        }
        this.getList(node.id)
      }
    },
    getList(id) {
      getModelList(this.http, this.baseUrl, id, this.modelClassify).then(res => {
        this.modelList = res.data.result
      })
    },
    openDialog(param) {
      this.$refs.qtImportModelDialog.openDialog(param);
    },
    editDialog(param) {
      this.$refs.qtImportModelDialog.openDialog(param);
    },
    importModelFile(e) {
      if (e.target.files.length > 0) {
        this.openDialog(e.target.files);
      }
    },
    modelTypeChange() { },
    modelLibraryItemClick(item, index) {
      this.selectModel = item
      this.preview(item);
    },
    modelLibraryItemContextMenu(e, item, index) {
      this.currentContextMenu = item
      this.$refs.qtContextMenu.itemContextmenu(e, item, index)
    },
    contextMenuItemClick(item) {
      switch (item.name) {
        case "删除":
          deleteModel(this.http, this.baseUrl, this.currentContextMenu.id).then(res => {
            if (res.data.code == 200) {
              this.$message.success("删除成功")
              this.getList(this.modelType)
            }
          })
          break;
        case "更换分类":
          let obj = {
            ...this.currentContextMenu,
            type: this.currentContextMenu.type == 1 ? 2 : 1
          }
          updateModel(this.http, this.baseUrl, this.currentContextMenu.id, obj).then(res => {
            if (res.data.code == 200) {
              this.$message.success("修改成功")
              this.getList(this.modelType)
            }
          })
          break;
        case "导出模型":
          window.location.href = this.baseUrl.modelFileServerUrl + this.currentContextMenu.model
          break;
        default:
          break;
      }
    },
    modelLibraryItemDbclick() {

    },
    init() {
      var params = {
        camera: {
          fov: 45,
          aspect: 1,
          near: 0.1,
          far: 1000000,
          position: { x: 0, y: 0, z: 50 },
          rotation: { x: 0, y: 90, z: 0 }
        },
        renderer: {
          antialias: true,
          outputEncoding: "sRGBEncoding",
          shadowMap: true,
          backgroundColor: 0xffffff,
          size: {
            width: 330,
            height: 300,
          },
          dom: this.$refs["qtModelPreviewWrapper"]
        },
        orbit: true
      }
      three3D = new ThreeClass(params);
      const { scene, THREE } = three3D.getSelf();
      const light1 = new THREE.DirectionalLight(0xffeedd, 1);
      light1.position.set(0, 0, 2);
      const light2 = new THREE.DirectionalLight(0xffeedd, 1);
      light2.position.set(0, 10, 0);
      const light3 = new THREE.DirectionalLight(0xffeedd, 1);
      light2.position.set(0, 0, -2);
      const ambientLight = new THREE.AmbientLight(0x404040, 1)
      scene.add(light2, light3, light1, ambientLight);

    },
    preview(item) {
      if (model) three3D.scene.remove(model)
      var modelList = [
        this.baseUrl.modelUrl + item.model
      ]
      three3D.loadModels(modelList, gltf => {
        three3D.scene.add(gltf.scene)
        model = gltf.scene
      })

    },
    // getImage(list) {
    //   list.forEach(item => {
    //     console.log(item, 'itemmmmmmmmmmmmmmmmm');
    //     this.http({
    //       url: item.icon,
    //       method: "get",
    //       responseType: "blob"
    //     }).then(res => {
    //       let img = this.$refs[item.id]
    //       img.onload = function () {
    //         window.URL.revokeObjectURL(img.src)
    //       }
    //       img.src = window.URL.createObjectURL(res.data)
    //       const aa = window.URL.createObjectURL(res.data)
    //       console.log(aa, res.data, 'imgmgmgmgmgmgmmgm');
    //     })
    //   });
    // }
    saveSuccess() {
      this.getList(this.modelType);
      this.$refs['importModel'].value = ''
    },
    cancel() {
      this.$refs['importModel'].value = ''
    }
  },
  beforeDestroy() {
    if (viewer)
      viewer.destroy();
  },
};
</script>

<style lang="scss" scoped >
.qtModelManager {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;

  .btnContainer {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-gap: 30px;
    width: 100%;

    .btn {
      height: 30px;
      width: 100%;
      border: 1px solid #000;
      border-radius: 5px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #e6e6e6;
    }
  }

  .qtModelLibraryWrapper {
    display: flex;
    flex-direction: column;
    flex: 1;
    width: 100%;
    grid-gap: 10px;

    .qtModelTypeWrapper {
      display: flex;
      align-items: center;

      .qtSelectTree {
        height: 30px;
        flex: 1;
        margin-left: 10px;
      }

      .qtModelTypeRadio {
        display: flex;
        flex: 1;
        height: 30px;
        margin-left: 10px;

        .qtRadioComplex {
          margin-left: 20px;
        }
      }
    }

    .qtModelLibraryScroll {
      flex: 1;
      width: 100%;
      height: 100%;
      min-height: 300px;
      max-height: 100%;
      overflow: auto;
      border: 1px solid #808080;
      background: #fff;

      &::-webkit-scrollbar {
        background-color: #dadada;
        width: 5px;
        height: 2px;
      }

      &::-webkit-scrollbar-thumb {
        background: #c4c4c4;
      }

      .qtModelLibraryContent {
        height: 0;

        .qtModelLibraryList {
          display: flex;
          flex-wrap: wrap;
          // overflow-y: auto;
          // overflow-x: hidden;
          z-index: 300;
          background: #fff;

          .modelLibraryItemContainer {
            width: calc(100% / 4);
            box-sizing: border-box;
            height: 82.5px;
            border-right: 1px solid #808080;
            border-bottom: 1px solid #808080;
            cursor: pointer;
            user-select: none;
            position: relative;

            .qtModelLibraryItem {
              width: 100%;
              height: 100%;
              background-repeat: no-repeat;
              background-size: 100% 100%;
              background-position: center;
            }

            .qtModelLibraryItemSelectBorder {
              position: absolute;
              left: -1px;
              top: -1px;
              width: calc(100% - 2px);
              height: calc(100% - 2px);
              border: 2px solid red;
              box-shadow: none;
            }
          }

          .modelLibraryItemBorder {
            border-right: 0px;
          }

          .modelLibraryItemSelect {
            background: #ffffcc;
          }
        }
      }
    }

    #qtModelPreviewWrapper {
      width: 100%;
      height: 300px;
      border: 1px solid #808080;
      background: #fff;
    }
  }

  .qtImportModelDialog {
    position: absolute;
    left: calc(100% + 10px);
  }
}
</style>