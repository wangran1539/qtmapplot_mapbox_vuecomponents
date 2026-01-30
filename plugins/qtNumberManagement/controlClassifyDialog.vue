<template>
  <div class="controlClassifyDialog" v-drag>
    <div class="controlClassifyHeader">自定义标号库分类管理</div>
    <div class="controlClassifyContent">
      <div class="func" v-stopdrag>
        <div class="addClassify">
          <div class="icon" v-html="svgConfig.qtPlotManageAdd"></div>
          新建分类
        </div>
        <div class="funcRight">
          <div
            class="renameBtn"
            v-html="svgConfig.qtColorEditNameBtn"
            @click="editposition"
          ></div>
          <div
            class="renameBtn"
            v-html="svgConfig.qtColorDeleteBtn"
            @click="delPosotion"
          ></div>
        </div>
      </div>
      <div class="classifyQtTree">
        <qtClassifyTree
          class="qtTree qtTree_list"
          :treeData="treeData"
          @nodeObj="changeOpen"
        />
      </div>
    </div>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import qtClassifyTree from "./qtClassifyTree.vue";

export default {
  components: { qtClassifyTree },
  data() {
    return {
      svgConfig,
      treeData: [
        {
          userId: "1",
          nickName: "111",
          open: false,
          isCheck: true,
        },
        {
          userId: "2",
          nickName: "222",
          open: false,
          isCheck: true,
        },
      ],
    };
  },
  methods: {
    changeOpen(index, item) {},
    delPosotion() {},
    editposition() {},
  },
};
</script>

<style lang="scss" scoped>
.controlClassifyDialog {
  position: fixed;
  right: 200px;
  top: 400px;
  width: 300px;
  height: 460px;
  border: 1px solid #0d5da4;
  background: #f3f3f3;
  .controlClassifyHeader {
    width: 100%;
    background: #284977;
    color: #ffffff;
    display: flex;
    align-items: center;
    height: 30px;
    padding: 0 5px;
    box-sizing: border-box;
  }
  .controlClassifyContent {
    box-sizing: border-box;
    padding: 10px;
    width: 100%;
    height: 430px;

    .func {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      .addClassify {
        padding: 0 5px;
        display: flex;
        justify-content: center;
        align-items: center;
        border: 1px solid #000000;

        .icon {
          width: 25px;
          height: 25px;
        }
      }

      .funcRight {
        display: flex;
        .renameBtn {
          width: 25px;
          height: 25px;
          margin-left: 5px;
          display: flex;
          justify-content: center;
          align-content: center;
          border: 1px solid #000000;
        }
      }
    }
    .classifyQtTree {
      width: 100%;
      height: 90%;
      border: 1px solid #808080;
      box-sizing: border-box;
      margin-top: 10px;
      background: #ffffff;
      overflow: auto;
      .qtTree {
        width: 100%;
      }
      &::-webkit-scrollbar {
        background-color: #dadada;
        width: 5px;
        height: 2px;
      }
      &::-webkit-scrollbar-thumb {
        background: #c4c4c4;
      }
    }
  }
}
</style>