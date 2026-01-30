<template>
  <!-- 配色方案 -->
  <div class="smallMode colorScheme">
    <div class="smallMode_head">国家配色方案</div>
    <div class="smallMode_body">
      <qtFlexScrollContainer class="qtRegionalThemesListContainer">
        <countryColorTree
          v-model="data"
          ref="regionalThemesTree"
          @itemContextmenu="itemContextmenu"
          @selectNodeChange="selectNodeChange"
          :selectNodeIndex="selectNodeIndex"
          :checkPageId="checkPageId"
        />
      </qtFlexScrollContainer>
    </div>
    <!-- 右击菜单 -->
    <qtContextMenu
      ref="qtContextMenu"
      :contextMenuList="contextMenuList"
      @contextMenuItemClick="contextMenuItemClick"
    />
    <colorPagePopup
      v-if="editvisible"
      class="colorPagePopup"
      :schemePositionValue="editValue"
      :editType="editType"
      :http="http"
      :baseUrl="baseUrl"
      @changeList="changeList"
      @close="editvisible = false"
    />
    <!-- 导入 -->
    <el-dialog
      title="编辑方案"
      width="30%"
      :modal="false"
      :visible.sync="exportvisible"
    >
      <el-upload
        class="upload-demo"
        :auto-upload="false"
        action=""
        :on-change="handChange"
        accept=".json"
      >
        <el-button size="small" type="primary">点击上传</el-button>
        <div slot="tip" class="el-upload__tip">
          只能上传jpg/png文件，且不超过500kb
        </div>
      </el-upload>
    </el-dialog>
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
import countryColorTree from "./countryColorTree.vue";
import contextmenu from "./contextmenu.vue";
import colorPagePopup from "./colorPagePopup.vue";
export default {
  props: ["http", "baseUrl"], // , "schemePositionValue"
  components: {
    contextmenu,
    countryColorTree,
    colorPagePopup,
  },
  data() {
    return {
      contextmenuPosition: {},
      contextMenuList: this.contextMenuListDefault,
      contextMenuListDefault: [
        [
          { name: "应用到出场景" },
          { type: "Dashline" },
          { name: "新建" },
          { name: "编辑" },
          { name: "另存" },
          { name: "导出" },
          { type: "Dashline" },
          { name: "导入" },
          { type: "Dashline" },
          { name: "删除" },
        ],
      ],
      contextMenuListIsUseing: [
        [{ name: "编辑" }, { name: "另存" }, { name: "导出" }],
      ],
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
      data: [],
      selectNodeIndex: [],
      editValue: undefined,
      editType: "",
      checkPageId: "",
      schemePositionValue: undefined,
    };
  },
  mounted() {
    this.getData(() => {
      let item = this.data.find((v) => v.applied == 1);
      if (!item) return;
      this.checkPageId = item.id;
      this.editForm.id = item.id;
      this.editForm.name = item.name;
      this.$nextTick(() => {
        this.checkTreeIndex(item);
        // this.$refs.tree.setCurrentKey(item.id);
      });
      this.getSchemePosition();
    });
  },
  methods: {
    changeList() {
      this.getData(() => {
        this.getSchemePosition(this.selectNodeIndex);
      });
    },
    checkTreeIndex(item) {
      let index = this.data.findIndex((r) => r.id === item.id);
      if (index >= 0) {
        this.selectNodeIndex = [];
        this.selectNodeIndex.push(index);
      }
    },
    contextMenuItemClick(item, contextMenu, e) {
      switch (item.name) {
        case "新建":
          this.openEditFrom(true);
          break;
        case "导入":
          this.importJSONScheme();
          break;
        case "导出":
          this.exportJSONScheme();
          break;
        case "编辑":
          this.editValue = this.schemePositionValue;
          this.openEditFrom();
          break;
        case "应用到出场景":
          this.applaction();
          break;
        case "删除":
          this.delScheme();
          break;
      }
    },
    itemContextmenu(e, item, index) {
      if (index.length === 1) {
        item.type = "classify";
      } else if (index.length === 2) {
        item.type = "regionalTheme";
      }
      if (this.checkPageId === item.id) {
        this.contextMenuList = this.contextMenuListIsUseing;
      } else {
        this.contextMenuList = this.contextMenuListDefault;
      }
      this.$refs.qtContextMenu.itemContextmenu(e, item, index);
    },
    itemDbclickmenu(val) {},
    selectNodeChange(index, data) {
      this.editvisible = false;
      this.selectNodeIndex = [];
      this.selectNodeIndex.push(index);
      this.editForm = data;
      this.check(data, undefined, index);
    },
    treeSelectChange(val) {},
    treeExpandRowContextmenu(event, node, data) {
      this.contextmenuPosition = {
        event,
        node,
        data,
        active: true,
      };
    },
    // 应用
    applaction() {
      let parmas = {
        id: this.editForm.id,
      };
      appliedScheme(this.http, this.baseUrl, parmas).then((res) => {
        if (res.data.code == "200") {
          this.checkPageId = this.editForm.id;
          this.$message.success("应用成功");
        }
      });
    },
    handChange(file) {
      let fromData = new FormData();
      fromData.append("file", file.raw);
      this.exportScheme(fromData);
    },
    // 获取方案列表
    getData(callback) {
      schemeList(this.http, this.baseUrl).then((res) => {
        if (res.data.code == "200") {
          res.data.result.forEach((item) => {
            item.treeExpand = true;
          });
          this.data = res.data.result;
          callback && callback();
        }
      });
    },
    //   打开新增
    openAddFrom() {
      this.addvisible = true;
    },
    // 新增方案
    async addScheme(text) {
      let parmas = {
        applied: 0,
        id: "",
        name: text || this.addForm.name,
        userId: 0,
      };
      await addScheme(this.http, this.baseUrl, parmas).then((res) => {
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
          saveOrUpdate(this.http, this.baseUrl, v).then((res) => {});
        });
        this.getData(() => {
          this.editForm.id = res.data.result.id;
          this.editForm.name = res.data.result.name;
          this.$nextTick(() => {
            // this.$refs.tree.setCurrentKey(res.data.result.id);
            this.checkTreeIndex(res.data.result);
          });
          this.getSchemePosition();
        });
        this.addvisible = false;
      });
    },
    // 打开编辑
    openEditFrom(flag) {
      if (flag) {
        this.addScheme("新建方案");
      }
      this.editvisible = true;
    },
    // 编辑方案
    editScheme(obj) {
      let parmas = {
        applied: 0,
        id: this.editForm.id,
        name: this.editForm.name,
        userId: 0,
      };
      if (obj) {
        parmas.name = obj.name;
      }
      addScheme(this.http, this.baseUrl, parmas).then((res) => {
        this.getData();
        this.editvisible = false;
      });
    },
    // 载入方案
    exportScheme(parmas) {
      exportScheme(this.http, this.baseUrl, parmas).then((res) => {
        if (res.data.code == "200") {
          this.getData();
          this.exportvisible = false;
          this.$message.success("导入成功");
        }
      });
    },
    //导出方案
    exportJSONScheme() {
        console.log(this.schemePositionValue,'this.schemePositionValue');
      exportFile(
        this.http,
        this.baseUrl,
        this.schemePositionValue.from.id
      ).then((res) => {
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
    check(node, checked, val) {
      this.contextmenuPosition = "";
      this.editForm.name = node.name;
      this.editForm.id = node.id;
      this.getSchemePosition(node, val);
    },
    // 删除方案
    delScheme() {
      let parmas = {
        applied: 0,
        id: this.editForm.id,
        name: this.editForm.name,
        userId: 0,
      };
      delScheme(this.http, this.baseUrl, parmas).then((res) => {
        this.getData(() => {
          this.editForm = {
            name: "",
            id: "",
          };
          // this.$emit("schemePosition", "");
          this.schemePositionValue = "";
          this.contextmenuPosition = "";
        });
      });
    },
    //   打开导出
    importJSONScheme() {
      this.exportvisible = true;
    },
    // 获取当前选中的方案的立场列表
    getSchemePosition(node, index) {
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

        let copyData = JSON.parse(JSON.stringify(this.data));
        let coprchangeList = copyData;
        if (index && index.length) {
          index.forEach((item) => {
            coprchangeList = coprchangeList[item];
          });
        } else {
          let data = this.schemePositionValue;
          coprchangeList = JSON.parse(
            JSON.stringify(data && data.list ? data.list : [])
          );
        }

        coprchangeList.children =
          res.data.result.positionVOS.length > 0
            ? res.data.result.positionVOS.map((v) => {
                v.editVisible = false;
                v.blockColor = true;
                return v;
              })
            : list;
        this.data = copyData;
        this.schemePositionValue = {
          from: this.editForm,
          list: coprchangeList.children,
        };
        this.editValue = this.schemePositionValue;
      });
    },
    //右键事件
    contextmenuFun(e) {
      this.contextmenuPosition = e;
    },
  },
  beforeDestroy() {},
};
</script>

<style lang="scss" scoped>

.colorPagePopup {
  position: absolute;
  top: 10px;
  left: 420px;
}
.smallMode {
  width: 100%;
  display: flex;
  flex-direction: column;
  margin-top: 20px;
  height: 100%;
  .smallMode_head {
    color: #3074b0;
    font-weight: bold;
  }
  .smallMode_body {
    width: 100%;
    padding: 10px 10px 0px 20px;
    box-sizing: border-box;
    flex: 1;
    .qtRegionalThemesListContainer {
      height: 100%;
      border: 1px solid #737373;
      background: #fff;
    }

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
      ::v-deep .custom-tree-node {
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
.smallMode_body {
  display: flex;
  justify-content: space-evenly;
  padding: 10px 10px 0px 20px;
  // .smallMode_body_tree {
  //   border: 1px solid #000;
  //   width: 90%;
  //   margin: 0 auto;
  //   max-height: 200px;
  //   overflow-y: auto;
  //   ::v-deep.el-tree--highlight-current
  //     .el-tree-node.is-current
  //     > .el-tree-node__content {
  //     background: #e6a23c52;
  //   }
  // }
}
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