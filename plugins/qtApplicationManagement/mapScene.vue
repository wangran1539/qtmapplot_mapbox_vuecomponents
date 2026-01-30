<template>
  <!-- 配色方案 -->
  <div class="smallMode colorScheme">
    <div class="smallMode_head">地图视图管理</div>
    <div class="smallMode_body">
      <qtMapManage :http="http" :baseUrl="baseUrl" />
    </div>
  </div>
</template>
 
<script>
export default {
  props: ["http", "baseUrl"],
  data() {
    return {};
  },
  mounted() {},
  methods: {},
};
</script>

<style lang="scss" scoped>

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
</style>