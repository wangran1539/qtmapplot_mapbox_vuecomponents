<template>
  <qtDialogWrapper class="qtImportModelDialogWrapper" :dialogTitle="dialogTitle" v-if="showFlag">
    <div class="qtImportModelDialogBody">
      <div class="importForm" v-for="(item, index) in importList" :key="index">
        <div class="importFormItem">
          <div class="importFormItemLabel"><span>文件名称：</span></div>
          <div class="importFormItemContent">
            <qtTextInput class="importFormItemInput" v-model="item.file.name" />
          </div>
        </div>
        <div class="importFormItem">
          <div class="importFormItemLabel"><span>模型精简：</span></div>
          <div class="importFormItemContent">
            <qtRadio label="简模" radioKey="1" v-model="item.classify" />
            <qtRadio label="精模" radioKey="2" v-model="item.classify" class="qtRadioComplex" />
          </div>
        </div>
        <div class="importFormItem">
          <div class="importFormItemLabel"><span>模型分类：</span></div>
          <div class="importFormItemContent">
            <!-- <qtSelect
              class="importFormItemSelect"
              v-model="item.modelType"
              :selectList="modelTypeList"
            /> -->
            <selectTree ref="qtSelectTreeDialog" class="qtSelectTree" v-model="item.modelType" :http="http" :baseUrl="baseUrl"
              :treeData="modelTypeTreeData" @nodeClick="nodeClick">
            </selectTree>
          </div>
        </div>
        <div class="importFormItem" style="height: auto">
          <div class="importFormItemLabel"><span>缩略图：</span></div>
          <label for="thumbnailUpload" class="thumbnailUploadContent">
            <img v-if="item.thumbnail" :src="baseUrl.modelFileServerUrl + item.thumbnail" class="thumbnailUploadImg" />
            <div class="thumbnailUploadImg" v-else>+</div>
          </label>
          <input ref="thumbnailUpload" type="file" style="display: none" @change="thumbnailChange($event, item)"
            id="thumbnailUpload" accept="image/*" autocomplete="off" />
        </div>
      </div>
    </div>
    <div class="qtImportModelDialogFooter">
      <div class="qtImportModelDialogBtn" @click="saveModel">确定</div>
      <div class="qtImportModelDialogBtn" @click="cancel">取消</div>
    </div>
  </qtDialogWrapper>
</template>

<script>
import { getType, addModel, uploadModel } from "../http/qtModelManagerApi.js";
import selectTree from "./selectTree.vue";
export default {
  components: { selectTree },
  props: ["http", "baseUrl"],
  data() {
    return {
      showFlag: false,
      dialogTitle: "导入模型库",
      importList: [],
      modelTypeTreeData: [],
    };
  },
  mounted() {
    this.getModelTypeTreeData(0);
  },
  methods: {
    openDialog(fileList) {
      this.showFlag = true;
      this.importList = [];
      for (let i = 0; i < fileList.length; i++) {
        this.importList.push({
          file: fileList[i],
          classify: "1", //1 简模 2 精模
          modelType: "", //模型分类
          thumbnail: "", //缩略图
        });
      }
    },
    //获取模型分类树
    getModelTypeTreeData(val) {
      getType(this.http, this.baseUrl, val)
        .then((res) => {
          const result = res.data.result
          const data = result.find(p => p.name == '三维模型')
          if (data) {
            getType(this.http, this.baseUrl, data.id).then(r => {
              this.modelTypeTreeData = r.data.result ? r.data.result : [];
            }).catch((res) => {
              console.error(res);
            });
          }
        })
        .catch((res) => {
          console.error(res);
        });
    },
    nodeClick(node) {
      if (!node.children) {
        getType(this.http, this.baseUrl, node.id).then(res => {
          this.$set(node, 'children', res.data.result)
          if (!res.data.result || !res.data.result.length) {
            this.$refs['qtSelectTreeDialog'][0].isOpen = false
          }
        });
      } else {
        if (!node.children.length) {
          this.$refs['qtSelectTreeDialog'][0].isOpen = false
        }
      }
    },
    async modelTypelazyLoad(item) {
      if (!item.isLoad) {
        let res = await getType(this.http, this.baseUrl, item.id);
        if (res.data.code === 200) {
          item.children = res.data.result ? res.data.result : [];
          item.isLoad = true;
        }
      }

    },
    //缩略图更改
    thumbnailChange(e, item) {
      let files = e.target.files;
      let fromData = new FormData();
      fromData.append("file", files[0]);
      uploadModel(this.http, this.baseUrl, fromData).then(res => {
        this.$set(item, "thumbnail", res.data.data.url)
      })
      // const fr = new FileReader();
      // fr.readAsDataURL(files[0]);
      // fr.onload = (e) => {
      //   item.thumbnail = e.target.result;
      // };
    },

    saveModel() {
      this.importList.forEach(item => {
        let fromData = new FormData();
        fromData.append("file", item.file);
        uploadModel(this.http, this.baseUrl, fromData).then(r => {
          let obj = {
            name: item.file.name,
            dataSetId: item.modelType,
            icon: item.thumbnail,
            model: r.data.data.url,
            type: Number(item.classify)
          }
          addModel(this.http, this.baseUrl, obj).then(res => {
            this.$message.success("导入成功!");
            this.showFlag = false
            this.$refs['thumbnailUpload'].value = ''
            this.$emit("saveSuccess")
          })
        })
      });
    },
    cancel() {
      this.showFlag = false
      this.$refs['thumbnailUpload'].value = ''
      this.$emit("cancel")
    }
  },
};
</script>

<style lang="scss" scoped>
.qtImportModelDialogWrapper {
  z-index: 100;

  .qtImportModelDialogBody {
    padding: 20px 20px 0px 20px;
    display: flex;
    flex-direction: column;
    grid-gap: 20px;
    max-height: 646px;
    overflow-y: auto;

    .importForm {
      padding: 10px;
      border: 1px solid #737373;
      display: flex;
      flex-direction: column;
      grid-gap: 10px;

      .importFormItem {
        display: flex;
        height: 30px;
        align-items: center;

        .importFormItemLabel {
          width: 80px;
        }

        .importFormItemContent {
          height: 100%;
          flex: 1;
          display: flex;
          position: relative;
          align-items: center;

          .importFormItemInput {
            flex: 1;
            height: 100%;
          }

          .importFormItemSelect {
            height: 100%;
            flex: 1;
          }
        }

        .qtRadioComplex {
          margin-left: 20px;
        }

        .thumbnailUploadContent {
          width: 50px;
          height: 50px;
          border: 1px solid #7f7f7f;
          padding: 4px;
          cursor: pointer;

          .thumbnailUploadImg {
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;

            font-size: 38px;
            color: #adacac;
          }
        }
      }
    }
  }

  .qtImportModelDialogFooter {
    display: flex;
    justify-content: center;
    grid-gap: 30px;
    margin: 20px 0;

    .qtImportModelDialogBtn {
      text-align: center;
      padding: 6px 36px;
      cursor: pointer;
      background: #e6e6e6;
      user-select: none;
      border: 1px solid grey;
      border-radius: 8px;
    }
  }

  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    width: 8px;
    background: #e5e5e5;
  }

  ::-webkit-scrollbar-thumb {
    background-color: #999999;
    cursor: pointer;
  }
}
</style>