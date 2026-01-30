<!--
 * @Date: 2023-10-19 17:50:40
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-11-10 14:32:31
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\qtColorOption\colorScheme.vue
-->
<template>
  <!-- 配色方案 -->
  <div class="smallMode colorScheme">
    <div class="smallMode_head">
      配色方案
    </div>
    <div class="smallMode_body">
      <el-tree class="smallMode_body_tree"
               :data="data"
               ref="tree"
               node-key="id"
               default-expand-all
               :highlight-current="true"
               :expand-on-click-node="false"
               :props="defaultProps"
               @node-click="check">
        <span class="custom-tree-node"
              slot-scope="{ node, data }"
              @contextmenu.prevent="treeExpandRowContextmenu($event, node, data)">
          {{ node.label }}
        </span>
      </el-tree>
      <div class="featureList">
        <div class="qt-button add"
             @click="openAddFrom">新建</div>
        <div class="qt-button import"
             @click="importJSONScheme">导入</div>
        <div class="qt-button"
             @click="exportJSONScheme">导出</div>
        <div class="qt-button edit"
             @click="openEditFrom">编辑</div>
        <!-- <div class="qt-button"
               @click="delScheme">删除</div> -->
        <div class="qt-button controle"
             @click="applaction">应用</div>
      </div>
      <!-- 新建 -->
      <el-dialog title="新建方案"
                 width="30%"
                 :modal="false"
                 :visible.sync="addvisible">
        <el-form :model="addForm">
          <el-form-item label="方案名称">
            <el-input v-model="addForm.name"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button @click="addScheme">确认</el-button>
            <el-button @click="addvisible = false">取消</el-button>
          </el-form-item>
        </el-form>
      </el-dialog>
      <!-- 编辑 -->
      <el-dialog title="编辑方案"
                 width="400"
                 :modal="false"
                 :visible.sync="editvisible">
        <el-form :model="editForm">
          <el-form-item label="方案名称">
            <el-input v-model="editForm.name"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button @click="editScheme">确认</el-button>
            <el-button @click="editvisible = false">取消</el-button>
          </el-form-item>
        </el-form>
      </el-dialog>
      <!-- 导入 -->
      <el-dialog title="编辑方案"
                 width="30%"
                 :modal="false"
                 :visible.sync="exportvisible">
        <el-upload class="upload-demo"
                   :auto-upload="false"
                   action=""
                   :on-change="handChange"
                   accept=".json">
          <el-button size="small"
                     type="primary">点击上传</el-button>
          <div slot="tip"
               class="el-upload__tip">
            只能上传jpg/png文件，且不超过500kb
          </div>
        </el-upload>
      </el-dialog>
    </div>
    <!-- 右击菜单 -->
    <contextmenu ref="contextmenu"
                 :http="http"
                 :baseUrl="baseUrl"
                 :contextmenuPosition="contextmenuPosition"></contextmenu>
  </div>
</template>
 
<script>
import {
  schemeList,
  addScheme,
  exportScheme,
  delScheme,
  saveOrUpdate,
  getInfoById,
  appliedScheme,
  exportFile,
} from "@p/http/qtColorOption";
import contextmenu from "./contextmenu.vue";
export default {
  props: ["http", "baseUrl", "schemePositionValue"],
  components: {
    contextmenu,
  },
  data () {
    return {
      contextmenuPosition: {},
      addvisible: false,
      editvisible: false,
      exportvisible: false,
      defaultProps: {
        label: "name",
        value: "id",
      },
      addForm: {
        name: "",
        id: "",
      },
      editForm: {
        name: "",
        id: "",
      },
      data: [
        {
          label: "xxxx配色方案",
        },
        {
          label: "xxxx配色方案",
        },
        {
          label: "xxxx配色方案",
        },
        {
          label: "xxxx配色方案",
        },
      ],
    };
  },
  mounted () {
    this.getData(() => {
      let item = this.data.find((v) => v.applied == 1);
      if (!item) return;
      this.editForm.id = item.id;
      this.editForm.name = item.name;
      this.$nextTick(() => {
        this.$refs.tree.setCurrentKey(item.id);
      });
      this.getSchemePosition();
    });
  },
  methods: {
    treeExpandRowContextmenu (event, node, data) {
      // this.$refs.contextmenu.visible = true;
      this.contextmenuPosition = {
        event,
        node,
        data,
        active: true,
      };
    },
    // 应用
    applaction () {
      let parmas = {
        id: this.editForm.id,
      };
      appliedScheme(this.http, this.baseUrl, parmas).then((res) => {
        if (res.data.code == "200") {
          this.$message.success("应用成功");
        }
      });
    },
    handChange (file) {
      let fromData = new FormData();
      fromData.append("file", file.raw);
      this.exportScheme(fromData);
    },
    // 获取方案列表
    getData (callback) {
      schemeList(this.http, this.baseUrl).then((res) => {
        if (res.data.code == "200") {
          this.data = res.data.result;
          callback && callback();
        }
      });
    },
    //   打开新增
    openAddFrom () {
      this.addvisible = true;
    },
    // 新增方案
    addScheme () {
      let parmas = {
        applied: 0,
        id: "",
        name: this.addForm.name,
        userId: 0,
      };
      addScheme(this.http, this.baseUrl, parmas).then((res) => {
        // 新增两个立场
        let parmas = [
          {
            color: "red",
            id: "",
            name: "我方",
            tsSchemeRColorPosition: {
              id: "",
              positionId: "",
              schemeColorId: res.data.result.id,
            },
          },
          {
            color: "#337ab7",
            id: "",
            name: "敌方",
            tsSchemeRColorPosition: {
              id: "",
              positionId: "",
              schemeColorId: res.data.result.id,
            },
          },
        ];
        parmas.forEach((v) => {
          saveOrUpdate(this.http, this.baseUrl, v).then((res) => { });
        });
        this.getData(() => {
          this.editForm.id = res.data.result.id;
          this.editForm.name = res.data.result.name;
          this.$nextTick(() => {
            this.$refs.tree.setCurrentKey(res.data.result.id);
          });
          this.getSchemePosition();
        });
        this.addvisible = false;
        console.log(res);
      });
    },
    // 打开编辑
    openEditFrom () {
      this.editvisible = true;
    },
    // 编辑方案
    editScheme () {
      let parmas = {
        applied: 0,
        id: this.editForm.id,
        name: this.editForm.name,
        userId: 0,
      };
      addScheme(this.http, this.baseUrl, parmas).then((res) => {
        this.getData();
        this.editvisible = false;
        console.log(res);
      });
    },
    // 载入方案
    exportScheme (parmas) {
      exportScheme(this.http, this.baseUrl, parmas).then((res) => {
        if (res.data.code == "200") {
          this.getData();
          this.exportvisible = false;
          this.$message.success("导入成功");
        }
      });
    },
    //导出方案
    exportJSONScheme () {
      exportFile(
        this.http,
        this.baseUrl,
        this.schemePositionValue.from.id
      ).then((res) => {
        console.log(res.data);
        let data = JSON.stringify(res.data, null, 4);
        let blob = new Blob([data], { type: "Application/json" });
        if ("msSaveOrOpenBlob" in navigator) {
          window.navigator.msSaveOrOpenBlob(
            blob,
            this.schemePositionValue.from.name
          );
        } else {
          const elink = document.createElement("a");
          elink.download = this.schemePositionValue.from.name + ".json";
          elink.style.display = "none";
          elink.href = URL.createObjectURL(blob);
          document.body.appendChild(elink);
          elink.click();
          URL.revokeObjectURL(elink.href);
          document.body.removeChild(elink);
        }
      });

    },
    //勾选
    check (node, checked) {
      this.contextmenuPosition = '';
      this.editForm.name = node.name;
      this.editForm.id = node.id;
      this.getSchemePosition();
    },
    // 删除方案
    delScheme (contextmenuItem) {
      let parmas = {
        applied: 0,
        id: contextmenuItem.id || this.editForm.id,
        name: contextmenuItem.name || this.editForm.name,
        userId: 0,
      };
      delScheme(this.http, this.baseUrl, parmas).then((res) => {
        this.getData(() => {
          this.editForm = {
            name: "",
            id: "",
          }
          this.$emit("schemePosition", '');
          this.contextmenuPosition = '';
          // this.editForm.id = this.data[0].id;
          // this.editForm.name = this.data[0].name;
          // this.$nextTick(() => {
          //   this.$refs.tree.setCurrentKey(this.data[0].id);
          // });
          // this.getSchemePosition();
        });
      });
    },
    //   打开导出
    importJSONScheme () {
      this.exportvisible = true;
    },
    // 获取当前选中的方案的立场列表
    getSchemePosition () {
      let parmas = {
        id: this.editForm.id,
      };
      getInfoById(this.http, this.baseUrl, parmas).then((res) => {
        let list = [
          {
            name: "我方",
            rpositionCountryVOS: [],
            color: "rgb(0,0,0)",
            editVisible: false,
          },
          {
            name: "敌方",
            rpositionCountryVOS: [],
            color: "rgb(120,100,0)",
            editVisible: false,
          },
        ];

        let data = {
          from: this.editForm,
          list:
            res.data.result.positionVOS.length > 0
              ? res.data.result.positionVOS.map((v) => {
                v.editVisible = false;
                return v;
              })
              : list, //res.data.result,
        };
        this.$emit("schemePosition", data);
      });
    },
    //右键事件
    contextmenuFun (e) {
      console.log(e);
      this.contextmenuPosition = e;
    }
  },
  beforeDestroy () { },
};
</script>

<style lang="scss" scoped>


.smallMode {
  width: 100%;
  display: flex;
  flex-direction: column;
  margin-top: 20px;
  .smallMode_head {
    color: #3074b0;
    font-weight: bold;
  }
  .smallMode_body {
    width: 100%;
    padding: 10px 10px 0px 20px;
    box-sizing: border-box;
    flex: 1;

    .smallMode_body_tree {
      width: 100%;
      border: 1px solid black;
      background: white;
      display: flex;
      flex-direction: column;
      height: 120px;
      overflow-y: auto;
      padding: 10px 0px;
      ::v-deep.el-tree--highlight-current
        .el-tree-node.is-current
        > .el-tree-node__content {
        background: #ffe699;
      }
      ::v-deep .el-tree-node__content:hover {
        background: #ffe699 !important;
      }
      ::v-deep .custom-tree-node{
        width: 100%;
      }
    }
    .featureList {
      margin-top: 10px;
      width: 100%;
      display: grid;
      grid-gap: 5px;
      grid-template-columns: repeat(5, 1fr);
      .controle {
        grid-column: 5/6;
      }
    }
    .qtcheckbox {
      color: black;
      .el-checkbox__input {
        .el-checkbox__inner {
          border: 1px solid #000000 !important;
        }
      }
    }
  }
  ::v-deep .el-tree-node__label {
    font-size: 16px !important;
  }
}
// .smallMode_body {
//   display: flex;
//   justify-content: space-evenly;
//   .smallMode_body_tree {
//     border: 1px solid #000;
//     width: 90%;
//     margin: 0 auto;
//     max-height: 200px;
//     overflow-y: auto;
//     ::v-deep.el-tree--highlight-current
//       .el-tree-node.is-current
//       > .el-tree-node__content {
//       background: #e6a23c52;
//     }
//   }
// }
// .el-tree {
//   .el-tree--highlight-current
//     .el-tree-node.is-current
//     > .el-tree-node__content {
//     background: #eee35f;
//   }
// }

//按钮
.qt-button {
  //   //   width: 80px;
  width: auto !important;
  //   height: 30px;
  //   padding: 2px;
  //   // margin: 4px;
  //   border: 1px solid #000;
  //   display: flex;
  //   border-radius: 5px;
  //   justify-content: space-evenly;
  //   align-items: center;
  //   background: rgba(230, 230, 230, 1);
  //   cursor: pointer;
  //   font-size: 0.8rem;
}
</style>