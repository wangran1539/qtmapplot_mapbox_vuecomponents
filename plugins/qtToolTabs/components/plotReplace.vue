<template>
  <div class="plotReplaceWrapper">
    <div class="plotReplaceTitle">选择标号</div>
    <div class="plotReplaceContainer">
      <selectTree
        :treeData="treeData"
        :selectIndexs="selectTreeIndexs"
        class="selectTree"
      />
      <selectPlotList
        ref="selectPlotList"
        class="selectPlotList"
        @change="save"
      />
    </div>
    <!-- <div class="plotReplaceBtnContainer">
      <div class="plotReplaceBtn" @click="save">确定</div>
      <div class="plotReplaceBtn" @click="close">取消</div>
    </div> -->
  </div>
</template>

<script>
import pluginsManager from "@p/js/manager";
import selectTree from "@p/qtPlotSelect/selectTree.vue";
import selectPlotList from "@p/qtPlotSelect/plotList.vue";
import { treeSel, pointPlotSel } from "@p/http/qtPlotLibrary";

export default {
  props: ["http", "baseUrl"],
  components: { selectTree, selectPlotList },
  data() {
    return {
      treeData: [],
      selectTreeIndexs: [0],
    };
  },
  created() {
    this.PCM = pluginsManager.addClass({
      CLASS: "plotControlTool",
    });
    treeSel(this.http, this.baseUrl).then((res) => {
      this.treeData = res.data.result;
    });
  },
  methods: {
    changeSelectIndexs(item, indexs) {
      if (this.selectTreeIndexs.join("-") === indexs.join("-")) {
        //相同，清空
        this.selectTreeIndexs = indexs.slice(0, indexs.length - 1);
        // this.$refs.selectPlotList.setList([])
      } else {
        //不同，赋值
        this.selectTreeIndexs = indexs;
        pointPlotSel(this.http, this.baseUrl, item.id).then((res) => {
          if (res.data.result.length) {
            this.$refs.selectPlotList.setList(res.data.result);
          }
        });
      }
    },
    save(plotCode) {
      this.PCM.commitReplace(plotCode);
    },
    close() {
      this.$emit("close");
    },
  },
};
</script>

<style lang='scss' scoped>
.plotReplaceWrapper {
  height: 100%;
  height: 100%;
  // background: rgb(243, 243, 243);
  // padding: 10px;
  .plotReplaceTitle {
    font-weight: 600;
    margin-bottom: 10px;
  }
  .plotReplaceContainer {
    // height: 40px;
    display: flex;
    flex-direction: column;
    .selectPlotList {
      // margin-top: 6px;
      max-height: 350px;
      flex: 1;
      justify-content: center;
      :deep(.qtPlotSelectPlotItem){
        border-left: solid 1px #8e8e8e;
      }
    }
  }
  .plotReplaceBtnContainer {
    margin-top: 10px;
    display: flex;
    justify-content: center;
    grid-gap: 30px;
    .plotReplaceBtn {
      text-align: center;
      padding: 6px 30px;
      cursor: pointer;
      background: #e6e6e6;
      user-select: none;
      border: 1px solid grey;
      border-radius: 8px;
    }
  }
}
</style>
