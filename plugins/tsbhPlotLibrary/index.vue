<template>
  <div class="tsbhPlotLibrary">
    <!-- 操作区开始 -->
    <div class="controlBox">
      <tsbhTextInput class="search"
                     v-model="gradeName"
                     @textInputClear="inputChange"
                     clearable
                     inputPlaceholder="请输入搜索关键字" />
      <div class="tsbhPlotLibrarySearchButton"
           @click="searchGrade">
        <span class="tsbhButtonImg"
              v-html="svgConfig.getAttribute"></span>
        搜索
      </div>
      <div class="tsbhPlotManagement"
           @click="openTsbhLabelManagement">
        <span class="tsbhButtonImg"
              v-html="svgConfig.labelManagement"></span>
      </div>
    </div>
    <!-- 操作区结束 -->
    <!-- 常用标号开始 -->
    <div class="tsbhCommonPlotList tsbhPlotList"
         v-if="noSearchPoint && !searchPointList">
      <div class="tsbhPlotListRow">
        <div class="tsbhPlotListRowTitle"
             @click="commonPointFlag = !commonPointFlag ">常用标号</div>
        <div class="tsbhPlotListRowContent"
             v-show="commonPointFlag">
          <div class="plotBox">
            <div class="plot"
                 :class="{commonLabelSelectStyle:commonLabelSelectIndex === index}"
                 v-for="(item,index) in commonLabelData"
                 @click="checkCommonLabel(item,index)"
                 :key="index">
              <span v-html="item.html"
                    class="icon"></span>
            </div>
          </div>
        </div>
        <div class="controlCommonLabel"
             v-if="commonPointFlag"
             @mousedown.prevent="dragLine"></div>
        <!-- prevent 阻止触发下面盒子滚动事件 -->
      </div>
    </div>
    <!-- 常用标号结束 -->
    <!-- 标准、扩展标号开始 -->
    <div class="tsbhOtherPlotList tsbhPlotList"
         v-if="noSearchPoint && !searchPointList">
      <div class="tsbhPlotListRow"
           v-for="(item,index) in tsbhPlotList"
           :key="index">
        <div class="tsbhPlotListRowTitle"
             @click="checkItem(item,index)">{{item.text}}</div>
        <div v-show="item.text == '常用标号' && item.flag"
             class="tsbhPlotListRowContent">
          <div class="plotBox">
            <div class="plot"
                 v-for="(item,index) in commonLabelData"
                 :key="index">
              <span v-html="svgConfig.styleLibrary"
                    class="icon"></span>
            </div>
          </div>
        </div>
        <div class="pointModel">
          <plotTree :value="standardLabelTreeData"
                    @checkLabelPoint="checkStandardLabel"
                    :childKey="childKey"
                    @selectNodeChange="selectStandardChange"
                    v-show="item.text == '标准标号' && checkIndex == 0 "></plotTree>
          <plotTree :value="extendedLabelTreeData"
                    @checkLabelPoint="checkExtendLabel"
                    :childKey="childKey"
                    @selectNodeChange="selectExtendChange"
                    v-show="item.text == '扩展符号' && checkIndex == 1 "></plotTree>
        </div>
      </div>
    </div>
    <!-- 标准、扩展标号结束 -->
    <!-- 搜索标号开始 -->
    <div class="tsbhSearchPlotList tsbhPlotList"
         v-if="searchPointList">
      <div class="tsbhPlotListRow">
        <div class="tsbhPlotListRowTitle"
             @click="searchPointListFlag = !searchPointListFlag">搜索标号</div>
        <div class="searchListContent"
             v-if="searchPointListFlag">
          <div class="searchListRow">
            <div class="searchListCol">序号</div>
            <div class="searchListCol">图标</div>
            <div class="searchListCol">名称</div>
            <div class="searchListCol">类别</div>
          </div>
          <div class="searchListRow"
               v-for="(item,index) in searchLabelList"
               :key="index">
            <div class="searchListCol">{{index}}</div>
            <div class="searchListCol">
              <span v-html="item.html"
                    class="icon"></span>
            </div>
            <div class="searchListCol"
                 :title="item.name">{{item.name}}</div>
            <div class="searchListCol">{{item.geomType }}</div>
          </div>
        </div>
      </div>
    </div>
    <!-- 搜索标号结束 -->
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import plotTree from './components/plotTree.vue'

export default {
  name: 'tsbhPlotLibrary',
  props: ['commonLabelData', 'searchLabelList', "standardLabelTreeData", "extendedLabelTreeData", 'childKey', 'searchPointList'],
  data () {
    return {
      svgConfig,
      checkIndex: 0,
      tsbhPlotList: [{ text: "标准标号", flag: true }, { text: "扩展符号", flag: false }],
      gradeName: "",
      treeList: [],
      disy: null,
      commonPointFlag: true,
      noSearchPoint: true,
      searchPointListFlag: true,
      commonLabelSelectIndex: null,
    }
  },
  components: {
    svgConfig,
    plotTree
  },
  methods: {
    inputChange () {
      this.$emit('plotCommonEventListener', { type: "inputClear" })
    },
    // 标准标号列表点击事件
    selectStandardChange (index, val) {
      this.$emit('plotCommonEventListener', { type: "selectStandardLabel", val: val })
    },
    // 标准标号点击事件
    checkStandardLabel (val) {
      this.$emit('plotCommonEventListener', { type: "checkStandardLabel", val: val })
    },
    // 扩展标号列表点击事件
    selectExtendChange (index, val) {
      this.$emit('plotCommonEventListener', { type: "selectExtendLabel", val: val })
    },
    // 扩展标号点击事件
    checkExtendLabel (val) {
      this.$emit('plotCommonEventListener', { type: "checkExtendLabel", val: val })
    },
    // 常用标号点击事件
    checkCommonLabel (item, index) {
      this.commonLabelSelectIndex = index
      this.$emit("plotCommonEventListener", { type: "checkCommonLabel", val: this.commonLabelData[index] })
    },
    // 标号分类点击事件
    checkItem (item, index) {
      if (this.checkIndex == index) {
        // 再次点击，关闭显示
        this.checkIndex = null
      } else {
        // 展开分类
        this.checkIndex = index
      }
    },
    // 搜索标号
    searchGrade () {
      this.$emit('plotCommonEventListener', { type: "searchLabel", val: this.gradeName })
    },
    // 点击标号管理弹窗事件
    openTsbhLabelManagement () {
      this.$emit('openTsbhLabelManagement')
    },
    // 模块拖拽
    movedown (e) {
      let maxHeight = document.getElementsByClassName('tsbhPlotLibrary')[0].offsetHeight
      let lineDom = document.getElementsByClassName('tsbhPlotListRowContent')[0]
      if (e.pageY - this.disy < 100) {
        // 最小高度100px
        lineDom.style.height = '100px'
      } else if (e.pageY - this.disy > maxHeight - 125) {
        // 最大高度为（整体高度 - 125px）
        lineDom.style.height = maxHeight - 125 + 'px'
      } else {
        // 自由拖动更改盒子高度
        lineDom.style.height = (e.pageY - this.disy) + 'px'
      }
    },
    // 拖拽线鼠标事件
    dragLine (e) {
      var popupMouseMove = this.movedown.bind(this)
      // 添加事件
      document.addEventListener("mousemove", popupMouseMove)
      let lineDom = document.getElementsByClassName('tsbhPlotListRowContent')[0]
      this.disy = e.pageY - lineDom.offsetHeight
      // 添加鼠标抬起事件
      document.addEventListener("mouseup", function documentMousemove () {
        document.removeEventListener('mouseup', documentMousemove)
        document.removeEventListener("mousemove", popupMouseMove)
      })
    }
  },
  watch: {
    searchPointList (val) {
      if (val) {
        this.tsbhPlotList = []
        this.noSearchPoint = false
      } else {
        this.tsbhPlotList = [{ text: "标准标号", flag: true }, { text: "扩展符号", flag: false }]
        this.noSearchPoint = true
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.tsbhPlotLibrary {
  display: flex;
  flex-direction: column;
  padding: 2px 6px 0 5px;
  flex: 1;
  font-size: 15px;
  overflow-y: hidden;
  .controlBox {
    display: flex;
    margin-bottom: 2px;
    flex-direction: row;
    .search {
      width: 190px;
      height: 24px;
      border: none;
    }
    .tsbhPlotManagement {
      width: 24px;
      height: 24px;
      cursor: pointer;
      user-select: none;
    }
    .tsbhPlotLibrarySearchButton {
      margin-right: auto;
      width: 66px;
      height: 22px;
      border: 1px solid #607992;
      font-size: 15px;
      line-height: 24px;
      cursor: pointer;
      user-select: none;
      display: flex;
      justify-content: center;
      align-items: center;
      .tsbhButtonImg {
        font-size: 15px;
        width: 18px;
        height: 18px;
        margin-right: 6px;
      }
    }
  }
  .tsbhCommonPlotList {
    .tsbhPlotListRowContent {
      height: 150px;
      width: 367px;
      overflow-y: scroll;
      scrollbar-color: #c4c4c4 #dadada;
      scrollbar-width: thin;
      -ms-overflow-style: none;
      display: flex;
      flex-wrap: wrap;
      border: 1px solid #737373;
      box-sizing: border-box;
      &::-webkit-scrollbar {
        background-color: #dadada;
        width: 8px;
        height: 2px;
      }
      &::-webkit-scrollbar-thumb {
        background: #c4c4c4;
      }
      .plotBox {
        flex: 1;
        display: flex;
        flex-wrap: wrap;
        align-content: flex-start;
        .plot {
          width: 50px;
          height: 50px;
          border-bottom: 1px solid #737373;
          border-right: 1px solid #737373;
          cursor: pointer;
          user-select: none;
        }
        .commonLabelSelectStyle {
          background: #ffe699;
          width: 52px;
          margin-top: -1px;
          margin-left: -1px;
          height: 52px;
          border: solid 2px red;
          box-sizing: border-box;
          pointer-events: none;
        }
      }
    }
  }
  .tsbhOtherPlotList {
    flex: 1;
    display: flex;
    overflow-y: scroll;
    overflow-x: hidden;
    flex-direction: column;
    scrollbar-color: #c4c4c4 #dadada;
    scrollbar-width: thin;
    -ms-overflow-style: none;
    &::-webkit-scrollbar {
      background-color: #dadada;
      width: 8px;
      height: 2px;
    }
    &::-webkit-scrollbar-thumb {
      background: #c4c4c4;
    }
  }

  .tsbhSearchPlotList {
    display: flex;
    flex: 1;
    overflow-y: hidden;
    .tsbhPlotListRow {
      display: flex;
      flex-direction: column;
      flex: 1;
      .searchListContent {
        flex: 1;
      }
    }
  }
  .tsbhPlotList {
    background: #f3f3f3;
    &::-webkit-scrollbar {
      background-color: #dadada;
      width: 8px;
      height: 2px;
    }
    &::-webkit-scrollbar-thumb {
      background: #c4c4c4;
    }
    .icon {
      width: 30px;
      height: 30px;
      display: inline-block;
      font-size: 15px;
      margin: 10px;
    }
    .tsbhPlotListRow {
      .controlCommonLabel {
        border-top: 1px dashed #1b5a8f;
        margin: 10px 0 5px 0;
        cursor: s-resize;
        height: 5px;
        width: 100%;
      }
      .pointModel {
        flex: 1;
      }
      .tsbhPlotListRowTitle {
        background: #80a8cb;
        height: 24px;
        margin-bottom: 1px;
        padding-left: 8px;
        line-height: 24px;
        cursor: pointer;
        user-select: none;
        color: #fff;
      }
      .searchListContent {
        border: 1px solid #737373;
        overflow-y: scroll;
        scrollbar-color: #c4c4c4 #dadada;
        scrollbar-width: thin;
        -ms-overflow-style: none;
        display: flex;
        align-content: flex-start;
        flex-wrap: wrap;
        &::-webkit-scrollbar {
          background-color: #dadada;
          width: 8px;
          height: 2px;
        }
        &::-webkit-scrollbar-thumb {
          background: #c4c4c4;
        }
        .searchListRow {
          background: #e7e5e6;
          width: 100%;
          display: flex;
          flex-direction: row;
          text-align: center;
          line-height: 50px;
          height: 50px;
          border-bottom: 1px solid #737373;
          .searchListCol {
            border-right: 1px solid #737373;
          }
          .searchListCol:nth-child(1) {
            width: 35px;
          }
          .searchListCol:nth-child(2) {
            width: 50px;
          }
          .searchListCol:nth-child(3) {
            width: 118px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            padding: 0 5px;
          }
          .searchListCol:nth-child(4) {
            flex: 1;
          }
        }
        .searchListRow:first-child {
          line-height: 20px;
          height: 20px;
        }
      }
    }
  }
}
</style>