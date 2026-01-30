<template>
  <div class="tsbhSavePlot">
    <!-- 标题区开始 -->
    <div class="tsbhSavePlotTitle">
      <div class="tsbhTextPopupTitleClose"
           @click="closePopup">
        <span class="tsbhButtonImg"
              v-html="svgConfig.temporaryPlot"></span>
      </div>
      <div class="titleText">
        保存临时标绘图
      </div>
      <div class="tsbhTextPopupTitleClose"
           @click="closePopup">
        <span class="tsbhButtonImg"
              v-html="svgConfig.closeBtn"></span>
      </div>
    </div>
    <!-- 标题区结束 -->
    <!-- 内容区开始 -->
    <div class="tsbhTextPopupContainer">

      <tsbhRadio label="保存到新建标绘图"
                 v-model="saveToType"
                 radioKey="new"
                 class="tsbhMatchingLabelEditPopupDirectionRadio" />
      <div class="tsbhTextInputBox">
        <tsbhTextInput v-model="plotName"
                       :disabled="saveToType == 'exist' ? true : false"
                       class="tsbhTextPopupInput"></tsbhTextInput>
      </div>
      <tsbhRadio label="添加到已有标绘图"
                 v-model="saveToType"
                 radioKey="exist"
                 class="tsbhMatchingLabelEditPopupDirectionRadio" />
      <div class="tsbhTreeBox"
           v-if="saveToType == 'exist'">
        <tsbhTree class="treeList"
                  v-model="treeList"
                  :childKey="childKey"
                  :selectNodeIndex="selectNodeIndex"
                  @selectNodeChange="selectNodeChange"
                  @handleItemClick="handleItemClick" />
      </div>
    </div>
    <!-- 内容区结束 -->
    <!-- 操作区开始 -->
    <div class="tsbhTextPopupBtns">
      <div class="tsbhTextPopupBtn"
           @click="submitPopup">
        保存
      </div>
      <div class="tsbhTextPopupBtn"
           @click="closePopup">
        放弃
      </div>
    </div>
    <!-- 操作区结束 -->
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
export default {
  name: 'tsbhSavePlot',
  props: ['temporaryPlotTreeData', 'childKey'],
  data () {
    return {
      selectNodeIndex: [],
      svgConfig,
      saveToType: "new",
      plotName: "",
      selectItem: {},
      treeList: this.temporaryPlotTreeData
    }
  },
  methods: {
    handleItemClick (key, index) {
      console.log(key, index)
    },
    // 确认事件
    submitPopup () {
      let data = {}
      if (this.saveToType == "new") {
        // 添加到新建标绘图
        data.type = "saveToNew"
        data.val = this.plotName
      } else if (this.saveToType == "exist") {
        // 添加到已有标绘图
        data.type = "saveToExist"
        data.val = this.selectItem
      }
      this.$emit('temporaryPlotEventListener', data)
    },
    // 取消事件
    closePopup () {
      this.$emit('temporaryPlotEventListener', { type: "closePopup" })
    },
    // 选中列表事件
    selectNodeChange (index, item) {
      this.selectItem = item
      this.selectNodeIndex = index
      this.$emit('temporaryPlotEventListener', { type: "selectNodeChange", val: item })
    }
  },
  watch: {
    // 标绘图数据
    temporaryPlotTreeData: {
      handler (val) {
        this.treeList = val
      },
      deep: true
    }
  }
}
</script>

<style lang="scss" scoped>
.tsbhSavePlot {
  width: 300px;
  border: solid 1px #0d5da4;
  background: #f3f3f3;
  font-size: 15px;
  .tsbhSavePlotTitle {
    .tsbhButtonImg {
      width: 20px;
      height: 20px;
    }
    height: 34px;
    background: #0d5da4;
    color: #fff;
    font-weight: bold;
    font-size: 20px;
    padding-left: 6px;
    display: flex;
    align-items: center;
    .titleText {
      flex: 1;
      cursor: pointer;
      user-select: none;
    }
    .tsbhTextPopupTitleClose {
      width: 20px;
      height: 20px;
      margin-right: 5px;
      cursor: pointer;
      user-select: none;
    }
  }
  .tsbhTextPopupContainer {
    font-size: 15px;
    color: #000;
    padding: 0 15px;
    margin-bottom: 15px;
    margin-top: 10px;
    .tsbhTextInputBox,
    .tsbhTreeBox {
      padding: 0 10px 0 20px;
    }
    .tsbhTreeBox {
      margin-top: 5px;
      .treeList {
        border: solid 1px #747474;
        background: #fff;
      }
    }
    .tsbhTextPopupInput {
      margin: 8px 0;
      height: 26px;
    }
  }
  .tsbhTextPopupBtns {
    display: flex;
    margin-bottom: 10px;
    justify-content: center;
    .tsbhTextPopupBtn {
      font-size: 15px;
      border: solid 1px #8f8f8f;
      padding: 1px 25px;
      background: #e6e6e6;
      border-radius: 4px;
      cursor: pointer;
      user-select: none;
      &:first-child {
        margin-right: 10px;
      }
    }
  }
}
</style>