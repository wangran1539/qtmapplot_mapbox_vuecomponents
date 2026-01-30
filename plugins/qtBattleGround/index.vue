<template>
  <div class="qtBattleGround">
    <div class="title">数据配置</div>

    <div class="content">
      <div class="typeCascader">
        <span>数据类型 </span>
        <el-select
          @change="typeChange"
          size="mini"
          v-model="typeValue"
          placeholder="请选择"
        >
          <el-option
            v-for="item in areaOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          >
          </el-option>
        </el-select>
      </div>

      <el-tree
        :data="areaData"
        @check="checkChangeMethod"
        @node-contextmenu="typeContextmenu"
        node-key="id"
        show-checkbox
        :props="defaultProps"
      >
        <span
          class="custom-tree-node"
          slot-scope="{ node, data }"
          :style="{
            width: '100%',
            background: currentData.includes(data.id) ? '#FFE699' : '',
            fontSize: '13px',
          }"
        >
          {{ node.label }}
        </span>
      </el-tree>
      <el-button class="qt-button">导入战场环境数据</el-button>
    </div>
    <div class="title">数据集管理</div>

    <div class="secondContent">
      <div class="feature">
        <el-button class="qt-button">创建数据集</el-button>
        <div style="display: flex; align-items: center; margin-left: 5px">
          <div style="width: 100px">包含内容</div>
          <el-select size="mini" v-model="value" placeholder="请选择">
            <el-option
              v-for="item in options"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </div>
      </div>
      <el-tree
        :data="data"
        @node-contextmenu="contextmenu"
        node-key="id"
        @node-click="dataCheckChangeMethod"
        :props="defaultProps"
      >
      </el-tree>
    </div>
    <!-- 右击菜单 -->
    <contextmenu
      ref="contextmenu"
      :http="http"
      :baseUrl="baseUrl"
      :contextmenuPosition="contextmenuPosition"
    ></contextmenu>
    <!-- 类型编辑 -->
    <el-dialog title="修改名称" :visible.sync="typeFormVisible" width="500px">
      <el-form :inline="false" :model="typeForm" class="demo-form-inline">
        <el-form-item label="名称">
          <el-input
            v-model="typeForm.name"
            placeholder="请输入新名称"
          ></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="typeFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="editName">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 数据编辑 -->
    <el-dialog title="修改名称" :visible.sync="dataFormVisible" width="500px">
      <el-form :inline="false" :model="dataForm" class="demo-form-inline">
        <el-form-item label="名称">
          <el-input
            v-model="dataForm.name"
            placeholder="请输入新名称"
          ></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dataFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="editDataName">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
// 接口
import {} from "../http/qtBattleGround";
import typeData from "./typeData";
import contextmenu from "./contextmenu.vue";
export default {
  name: "qtBattleGround",
  props: ["http", "baseUrl"],
  components: {
    contextmenu,
  },
  data() {
    return {
      defaultProps: {
        children: "children",
        label: "label",
      },
      areaData: [
        {
          id: 1,
          label: "导链",
          children: [
            {
              id: 4,
              label: "第一导链",
            },
            {
              id: 5,
              label: "第二导链",
            },
          ],
        },
        {
          id: 2,
          label: "导链",
          children: [
            {
              id: 7,
              label: "第一导链",
            },
            {
              id: 8,
              label: "第二导链",
            },
          ],
        },
      ],
      typeValue: "",
      areaOptions: typeData,
      data: [
        {
          id: 1,
          label: "当前显示数据",
        },
        {
          id: 2,
          label: "选中的数据",
        },
      ],
      value: "",
      options: [
        {
          value: "选项1",
          label: "当前显示数据",
        },
        {
          value: "选项5",
          label: "选中的数据",
        },
      ],
      contextmenuPosition: {}, //菜单组件数据
      currentData: [], //当前勾选的数据id（数据配置）
      currentObj: [], //当前勾选的数据（数据配置）
      typeFormVisible: false,
      typeForm: {
        name: "",
      },
      dataFormVisible: false,
      dataForm: {
        name: "",
      },
    };
  },
  mounted() {},
  methods: {
    editName() {
      this.typeForm.name = "新名称";
      this.typeFormVisible = false;
    },
    editDataName() {
      this.dataForm.name = "新名称";
      this.dataFormVisible = false;
    },
    typeChange(v) {
      let item = this.areaOptions.find((a) => a.value == v);
      this.areaData = item.children;
    },
    // 树触发
    checkChangeMethod(a, b) {
      this.currentData = b.checkedKeys.filter((v) => ![1, 2].includes(v));
      this.currentObj = b.checkedNodes.filter((v) => ![1, 2].includes(v.id));
    },
    // 类型右击菜单
    typeContextmenu(event, node, data) {
      if (node.children) {
        return;
      }
      this.$refs.contextmenu.visible = true;
      this.contextmenuPosition = {
        event,
        node,
        data,
        menu: [
          {
            label: "样式面板",
            active: false,
            value: "style",
            data: this.currentObj,
            callback: (obj) => {
              console.log("样式面板", obj.data);
            },
          },
          {
            label: "重命名",
            active: false,
            value: "editName",
            callback: (obj) => {
              //传什么回什么
              console.log("重命名");
              this.typeFormVisible = true;
            },
          },
          {
            label: "删除",
            active: false,
            value: "delete",
            callback: (obj) => {
              //传什么回什么
              console.log("删除");
            },
          },
        ],
      };
    },
    // 数据集右击菜单
    contextmenu(event, node, data) {
      this.$refs.contextmenu.visible = true;
      this.contextmenuPosition = {
        event,
        node,
        data,
        menu: [
          {
            label: "切换数据集",
            active: false,
            value: "switchData",
            callback: (obj) => {
              console.log("切换数据集");
            },
          },
          {
            label: "叠加数据集",
            active: false,
            value: "addData",
            callback: (obj) => {
              console.log("叠加数据集");
            },
          },
          {
            label: "重命名",
            active: false,
            value: "editName",
            callback: (obj) => {
              this.dataFormVisible = true;
              console.log("1重命名1");
            },
          },
          {
            label: "删除",
            active: false,
            value: "delete",
            callback: (obj) => {
              console.log("删除");
            },
          },
        ],
      };
      },
      dataCheckChangeMethod(a,b) {
      }
  },
};
</script>

<style lang="scss" scoped>
.qtBattleGround {
  width: 100%;
  max-width: 300px;
  background: #f3f3f3;

  .title {
    margin-top: 10px;
    color: rgb(13, 93, 164);
    width: 100%;
    height: 30px;
    font-size: 1rem;
    font-weight: bolder;
    padding: 5px;
    box-sizing: border-box;
  }
  .content {
    .typeCascader {
      width: 90%;
      margin: 5px auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 15px;
    }
    .el-tree {
      width: 90%;
      margin: 0 auto;
      border: 1px solid #000;
      height: 500px;
      overflow: auto;
    }
    .qt-button {
      padding: 4px;
      padding: 7px 40px;
      border: 1px solid #000;
      display: flex;
      margin: 10px auto 0;
      border-radius: 5px;
      justify-content: space-evenly;
      align-items: center;
      background: rgb(230, 230, 230);
      cursor: pointer;
      font-size: 15px;
      color: #000000;
    }
  }
  .secondContent {
    .feature {
      width: 90%;
      margin: 5px auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 15px;

      .qt-button {
        padding: 7px 3px;
        border: 1px solid #000;
        display: flex;
        margin: 2px 0;
        border-radius: 5px;
        justify-content: space-evenly;
        align-items: center;
        background: rgb(230, 230, 230);
        cursor: pointer;
        color: #000000;
      }
    }
    .el-tree {
      width: 90%;
      margin: 0 auto;
      border: 1px solid #000;
      height: 200px;
      overflow: auto;
    }
  }
}
</style>