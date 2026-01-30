<template>
  <div class="tsbhLabelManagement">
    <!-- 标题区域开始 -->
    <div class="tsbhLabelManagementPopupTitle">
      <div class="titleText">
        标号管理
      </div>
      <div class="tsbhPlotManagementClose"
           @click="closeTsbhLabelManagement">
        <span class="tsbhButtonImg"
              v-html="svgConfig.closeBtn"></span>
      </div>
    </div>
    <!-- 标题区域结束 -->

    <!-- 内容区域开始 -->
    <div class="tsbhLabelManagementPopupContentBox">
      <!-- 用户工作区开始 -->
      <div class="tsbhLabelManagementPopupContent"
           v-if="false">
        <div class="contentTitle">
          用户工作库
        </div>
        <div class="controlsTop">
          <tsbhSelect type='labelLibrary'
                      @change="changeLabelLibrary"
                      v-model="labelLibrary"
                      style="font-size:12px"
                      class="textIndex" />
          <div class="classificationMode">
            <tsbhRadio label="标准分类"
                       v-model="classification"
                       :disable="labelLibrary != '标准标号库'"
                       radioKey="标准分类"
                       class="classification" />
            <tsbhRadio label="自定分类"
                       :disable="labelLibrary != '标准标号库'"
                       v-model="classification"
                       radioKey="自定分类"
                       class="classification" />
          </div>
          <div class="classificationMode">
            <tsbhRadio label="图标模式"
                       v-model="pattern"
                       radioKey="图标模式"
                       class="classification" />
            <tsbhRadio label="列表模式"
                       v-model="pattern"
                       radioKey="列表模式"
                       class="classification" />
          </div>
        </div>
        <div class="treeList">
          <div class="labelClassification">
            <tsbhTree v-model="treeList"
                      :childKey="userChildKey"
                      :selectNodeIndex="selectNodeIndexUser"
                      @selectNodeChange="selectNodeChangeUser"
                      @handleItemClick="handleItemClick" />
          </div>
          <div class="labelListScroll">
            <div class="labelListContainer"
                 v-if="pattern == '图标模式'">
              <div :class="{labelPointItem:true,labelPointSelectItem:labelListSelectIndex === index,writeBgLabel:labelLibrary== '常用标号库' && item.htFactor == '1' }"
                   v-for="(item,index) in labelListUser"
                   :title="item.name"
                   :key="index"
                   @click="labelListItemClick(item,index,'labelListSelectIndex')">
                <span v-html="item.html"
                      class="icon"></span>
              </div>
            </div>
            <div class="labelListContainer"
                 v-if="pattern == '列表模式'">
              <div class="list"
                   v-for="(item,index) in labelListUser"
                   :key="index">
                <div :class="{labelListItem:true,labelPointSelectItem:labelListSelectIndex === index,writeBgLabel:labelLibrary== '常用标号库' && item.htFactor == '1'}"
                     @click="labelListItemClick(item,index,'labelListSelectIndex')">
                  <span v-html="item.html"
                        class="icon"></span>
                </div>
                <div class="listName"
                     :class="{writeBgLabel:labelLibrary== '常用标号库' && item.htFactor == '1'}"
                     @click="labelListItemClick(item,index,'labelListSelectIndex')">
                  {{item.name}}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="controlsBottom">
          <div class="treeControl"
               v-show="classification == '自定分类' && labelLibrary != '常用标号库' ">
            <div class="controlsButton"
                 @click="typeCreateOrRename('Create')">
              <span class="tsbhButtonImg"
                    v-html="svgConfig.plotAdminNewLayer"></span>
            </div>
            <div class="controlsButton"
                 @click="typeCreateOrRename('Rename')">
              <span class="tsbhButtonImg"
                    v-html="svgConfig.rename"></span>
            </div>
            <!-- <div class="controlsButton"
                 @click="controlTreeList('up')">
              <span class="tsbhButtonImg"
                    v-html="svgConfig.plotAdminMoveUp"></span>
            </div>
            <div class="controlsButton"
                 @click="controlTreeList('down')">
              <span class="tsbhButtonImg"
                    v-html="svgConfig.plotAdminMoveDown"></span>
            </div> -->
            <div class="controlsButton"
                 @click="typeCreateOrRename('Delete')">
              <span class="tsbhButtonImg"
                    v-html="svgConfig.plotClear"></span>
            </div>
          </div>
          <div class="listControl"
               :class="{onlyType : labelLibrary == '常用标号库' && classification == '自定分类'}"
               v-show="classification == '自定分类'">
            <!-- <div class="controlsButton"
                 @click="controlPlot('up',false)">
              <span class="tsbhButtonImg"
                    v-html="svgConfig.plotAdminMoveUp"></span>
            </div>
            <div class="controlsButton"
                 @click="controlPlot('down',false)">
              <span class="tsbhButtonImg"
                    v-html="svgConfig.plotAdminMoveDown"></span>
            </div>
            <div class="controlsButton"
                 @click="controlPlot('down',true)">
              <span class="tsbhButtonImg"
                    v-html="svgConfig.plotAdminMoveBottom"></span>
            </div>
            <div class="controlsButton"
                 @click="controlPlot('up',true)">
              <span class="tsbhButtonImg"
                    v-html="svgConfig.plotAdminMoveTop"></span>
            </div> -->
            <div class="controlsButton"
                 @click="deletePoint">
              <span class="tsbhButtonImg"
                    v-html="svgConfig.plotClear"></span>
            </div>
          </div>
        </div>
        <div class="tsbhLabelManagementPopupBtns">
          <div class="tsbhLabelManagementPopupBtn"
               @click="configure('saveConfigure')">
            保存配置
          </div>
          <div class="tsbhLabelManagementPopupBtn"
               @click="configure('importConfigure')">
            导入配置
          </div>
          <div class="tsbhLabelManagementPopupBtn"
               @click="configure('exportConfigure')">
            导出配置
          </div>
          <div class="tsbhLabelManagementPopupBtn"
               @click="changeSystemFlag"
               v-if="!systemLabelLibrary">
            系统标号库
          </div>
        </div>
      </div>
      <!-- 用户工作区结束 -->
      <!-- 系统工作库开始 -->
      <div class="tsbhLabelManagementPopupContent"
           v-show="systemLabelLibrary">
        <div class="contentTitle">
          系统标号库
        </div>
        <div class="controlsTop"
             v-if="false">
          <tsbhTextInput class="search"
                         clearable
                         v-model="searchPlot"
                         inputPlaceholder="请输入搜索关键字" />
          <div class="tsbhPlotLibrarySearchButton">
            <span class="tsbhButtonImg"
                  v-html="svgConfig.getAttribute"></span>
            搜索
          </div>
          <div class="classificationMode">
            <tsbhRadio label="图标模式"
                       v-model="systemPattern"
                       radioKey="图标模式"
                       class="classification" />
            <tsbhRadio label="列表模式"
                       v-model="systemPattern"
                       radioKey="列表模式"
                       class="classification" />
          </div>
        </div>
        <div class="treeList">
          <div class="labelClassification">
            <tsbhTree v-model="treeListSystem"
                      :childKey="systemChildKey"
                      :selectNodeIndex="selectNodeIndexSystem"
                      @selectNodeChange="selectNodeChangeSystem"
                      @handleItemClick="handleItemClick" />
          </div>
          <div class="labelListScroll">
            <div class="labelListContainer"
                 v-if="systemPattern == '图标模式'">
              <div :class="{labelPointItem:true,labelPointSelectItem:labelListSelectIndexSystem === index}"
                   v-for="(item,index) in labelListSystem"
                   :key="index"
                   :title="item.name"
                   @click="labelListItemClick(item,index,'labelListSelectIndexSystem')">
                <span v-html="item.html"
                      class="icon"></span>
              </div>
            </div>
            <div class="labelListContainer"
                 v-if="systemPattern == '列表模式'">
              <div class="list"
                   v-for="(item,index) in labelListSystem"
                   :key="index">
                <div :class="{labelListItem:true,labelPointSelectItem:labelListSelectIndexSystem === index}"
                     @click="labelListItemClick(item,index,'labelListSelectIndexSystem')">
                  <span v-html="item.html"
                        class="icon"></span>
                </div>
                <div class="listName"
                     @click="labelListItemClick(item,index,'labelListSelectIndexSystem')">
                  {{item.name}}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="controlsBottom"
             v-if="false">
          <div class="treeControl"
               @click="addTypeToWorkLibrary">
            <div class="addButton">
              <span class="tsbhButtonImg"
                    v-html="svgConfig.getAttribute"></span>
              添加分类到工作库
            </div>
          </div>
          <div class="listControl"
               @click="addIconToWorkLibrary">
            <div class="addButton">
              <span class="tsbhButtonImg"
                    v-html="svgConfig.getAttribute"></span>
              添加图标到工作库
            </div>
          </div>
        </div>
        <div class="tsbhLabelManagementPopupBtnBox"
             v-if="false">
          <div class="tsbhLabelManagementPopupBtn"
               @click="closeSystemFlag">
            关闭系统标号库
          </div>
          <div class="tsbhLabelManagementPopupBtn"
               @click="configure('importLabelLibrary')">
            导入标号库
          </div>
          <div class="tsbhLabelManagementPopupBtn"
               @click="configure('exportLabelLibrary')">
            导出标号库
          </div>
        </div>
      </div>
      <!-- 系统工作库结束 -->
    </div>
    <!-- 内容区域结束 -->
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import standardClassification from '../tsbhPlotLibrary/components/standardClassification.json'       // 标准
import selfDefinedDlassification from '../tsbhPlotLibrary/components/selfDefinedDlassification.json' // 自定
export default {
  name: 'tsbhLabelManagement',
  props: ['labelLibraryDataUser', 'labelLibraryDataSystem', 'treeListSelectIdUser', 'treeListSelectIdSystem', 'labelListUser', 'labelListSystem', 'userChildKey', 'systemChildKey'],
  data () {
    return {
      selectNodeIndexUser: [0, 0],
      selectNodeIndexSystem: [0, 0],
      pattern: "列表模式",
      classification: "自定分类",
      systemLabelLibrary: true,
      systemPattern: "图标模式",
      labelListSelectIndex: 0,
      labelListSelectIndexSystem: null,
      svgConfig,
      labelLibrary: "标准标号库",
      selectNodeItemUser: {},
      selectNodeItemSystem: {},
      checkIcon: {},
      searchPlot: "",
      treeList: this.labelLibraryDataUser ? this.labelLibraryDataUser : [],
      treeListSystem: this.labelLibraryDataSystem ? this.labelLibraryDataSystem : [],
    }
  },
  created () {
    this.getListItemById(this.treeList, this.treeListSelectIdUser, 'user')
  },
  methods: {
    // 默认选中列表
    // 参数：（树结构数据、默认选中id、类型（用户库 || 系统库））
    getListItemById (data, id, type) {
      data.forEach((v) => {
        if (v.id == id) {
          if (type == "user") {
            this.selectNodeItemUser = v
          } else if (type == "system") {
            this.selectNodeItemSystem = v
          }
          // this.getAllIcon(v.childPlot, type)
        }
        if (v.childNode && v.childNode.length > 0) {
          this.getListItemById(v.childNode, id, type)
        }
      })
    },
    // 选中标号
    // 参数：（选中标号、选中标号下标、类型（用户库 || 系统库））
    labelListItemClick (item, index, type) {
      this[type] = index
      this.checkIcon = item
      // 点击标号传递事件
      if (type == "labelListSelectIndex") {
        this.$emit('labelManagementEventListener', { type: "userSelectLabelClick", val: item })
      } else if (type == "labelListSelectIndexSystem") {
        this.$emit('labelManagementEventListener', { type: "systemSelectLabelClick", val: item })
      }
    },
    // 列表显示、隐藏
    handleItemClick (index, key, data) {
      if (data.handleList[0].key == 'show') {
        data.handleList[0].svg = svgConfig.plotTreeItemHideBtn
        data.handleList[0].key = 'hide'
      } else {
        data.handleList[0].svg = svgConfig.plotTreeItemShowBtn
        data.handleList[0].key = 'show'
      }
    },
    // 用户工作库列表选中事件
    selectNodeChangeUser (index, item) {
      this.selectNodeIndexUser = index
      this.selectNodeItemUser = item
      // this.getAllIcon(item.childPlot, 'user')
      this.$emit('labelManagementEventListener', { type: "userTreeListClick", val: item })
    },
    // 系统工作库列表选中事件
    selectNodeChangeSystem (index, item) {
      this.selectNodeIndexSystem = index
      this.selectNodeItemSystem = item
      // this.getAllIcon(item.childPlot, 'system')
      this.$emit('labelManagementEventListener', { type: "systemTreeListClick", val: item })
    },
    // 系统标号库显隐事件
    changeSystemFlag () {
      this.systemLabelLibrary = !this.systemLabelLibrary
      this.getListItemById(this.treeListSystem, this.treeListSelectIdSystem, 'system')
    },
    // 关闭系统标号库事件
    closeSystemFlag () {
      this.systemLabelLibrary = !this.systemLabelLibrary
    },
    // 切换标号类型
    changeLabelLibrary () {
      if (this.labelLibrary == '扩展标号库' || this.labelLibrary == '常用标号库') {
        // 扩展、常用类型下默认类型为自定分类
        this.classification = '自定分类'
      }
      this.$emit('labelManagementEventListener', { type: 'changePointType', val: this.labelLibrary })
    },
    // 弹窗关闭事件
    closeTsbhLabelManagement () {
      this.$emit('closeTsbhLabelManagement')
    },
    // 标号操作
    controlPlot (type, isMultiple) {
      //type:向上 向下   isMultiple:是否需要置顶置底
      let numberOfLines
      if (this.pattern == '列表模式') {
        numberOfLines = 3
      } else {
        numberOfLines = 7
      }
      if (type == 'down') {
        if (isMultiple) {
          let num
          if (this.labelList.length % numberOfLines != 0) {
            num = parseInt(this.labelList.length / numberOfLines) + 1
          } else {
            num = parseInt(this.labelList.length / numberOfLines)
          }
          if (num * numberOfLines - (numberOfLines - (this.labelListSelectIndex % numberOfLines)) < this.labelList.length) {
            this.labelListSelectIndex = num * numberOfLines - (numberOfLines - (this.labelListSelectIndex % numberOfLines))
          }
        } else {
          if (this.labelListSelectIndex + numberOfLines < this.labelList.length) {
            this.labelListSelectIndex += numberOfLines
          }
        }
      } else if (type == 'up') {
        if (isMultiple) {
          this.labelListSelectIndex = this.labelListSelectIndex % numberOfLines
        } else {
          if (this.labelListSelectIndex - numberOfLines > -1) {
            this.labelListSelectIndex -= numberOfLines
          }
        }
      }
    },
    // 删除标号事件
    deletePoint () {
      this.$emit('labelManagementEventListener', { type: "deleteLabelLibrary", val: this.labelListUser[this.labelListSelectIndex] })
    },
    // 用户工作库操作区事件
    configure (type) {
      this.$emit('labelManagementEventListener', { type: type, val: this.treeList })
    },
    // 添加分类到工作库
    addTypeToWorkLibrary () {
      this.$emit('labelManagementEventListener', { type: "addTypeToWorkLibrary", val: this.selectNodeItemSystem })
    },
    // 添加图标到工作库
    addIconToWorkLibrary () {
      this.$emit('labelManagementEventListener', { type: "addIconToWorkLibrary", val: this.checkIcon })
    },
    // 用户工作库树结构新建 || 重命名事件
    typeCreateOrRename (type) {
      this.$emit('labelManagementEventListener', { type: "treeList" + type, val: this.selectNodeItemUser })
    },
  },
  watch: {
    // 用户工作库数据
    labelLibraryDataUser: {
      handler (val) {
        this.treeList = val ? val : []
      },
      deep: true
    },
    // 系统工作库数据
    labelLibraryDataSystem: {
      handler (val) {
        this.treeListSystem = val ? val : []
      },
      deep: true
    },
    treeListSelectIdUser (val) {
      this.treeListSelectIdUser = val
      this.getListItemById(this.treeList, val, 'user')
    },
    treeListSelectIdSystem (val) {
      this.treeListSelectIdSystem = val
      this.getListItemById(this.treeListSystem, val, 'system')
    },
    labelListSystem (val) {
      this.labelListSystem = val
    },
    labelListUser (val) {
      this.labelListUser = val
    }
  }
}
</script>

<style lang="scss" scoped>
.icon {
  height: 30px;
  display: inline-block;
  font-size: 15px;
  ::v-deep div {
    width: 100%;
    height: 100%;
    svg {
      width: 100%;
      height: 100%;
    }
  }
}
.showSystemLabelLibrary {
  width: 1100px;
}
.noneSystemLabelLibrary {
  width: 545px;
}
.writeBgLabel {
  background: #f5f5f5;
}
.tsbhLabelManagement {
  font-size: 15px;
  background: #f3f3f3;
  border: solid 1px #0d5da4;
  font-size: 15px;
  .tsbhLabelManagementPopupTitle {
    .tsbhButtonImg {
      width: 20px;
      height: 20px;
    }
    height: 34px;
    background: #0d5da4;
    color: #fff;
    font-weight: bold;
    font-size: 20px;
    padding-left: 20px;
    display: flex;
    align-items: center;
    .tsbhPlotManagement {
      width: 20px;
      height: 20px;
      margin-right: 5px;
    }
    .titleText {
      flex: 1;
      cursor: pointer;
      user-select: none;
    }
    .tsbhPlotManagementClose {
      width: 20px;
      height: 20px;
      margin-right: 5px;
      cursor: pointer;
      user-select: none;
    }
  }
  .tsbhLabelManagementPopupContentBox {
    display: flex;
    padding: 9px 0 15px 0;
    .tsbhLabelManagementPopupContent {
      padding: 0px 15px;
      width: 520px;
      .contentTitle {
        height: 24px;
        line-height: 24px;
        width: 100%;
        background-color: #c5d5e4;
        text-align: center;
      }
      .controlsTop {
        margin-top: 5px;
        display: flex;
        .search {
          width: 220px;
          height: 26px;
          border: none;
        }
        .tsbhPlotManagement {
          width: 24px;
          height: 24px;
          border: 1px solid #607992;
          background: #ebeaec;
          .tsbhButtonImg {
            font-size: 15px;
            width: 18px;
            height: 18px;
          }
        }
        .tsbhPlotLibrarySearchButton {
          margin-right: auto;
          width: 66px;
          height: 24px;
          border: 1px solid #607992;
          font-size: 15px;
          line-height: 26px;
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
        .textIndex {
          width: 162px;
        }
        .classificationMode {
          margin-left: 5px;
          padding: 0 5px;
          border: 1px solid #b0b0b0;
          line-height: 24px;
          display: flex;
          .classification {
            height: 24px;
            margin-right: 5px;
          }
        }
      }
      .treeList {
        margin: 10px 0 5px 0;
        display: flex;
        .labelClassification {
          background: #e6e6e6;
          width: calc(100% - 361px);
          height: 345px;
          border: solid 1px #737373;
          box-sizing: border-box;
          overflow-y: scroll;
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
        .labelListScroll {
          width: 361px;
          height: 345px;
          background: #e6e6e6;
          border: solid 1px #737373;
          box-sizing: border-box;
          overflow-y: scroll;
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
          .labelListContainer {
            display: flex;
            flex-wrap: wrap;
            .labelPointItem {
              border-right: solid 1px #737373;
              border-bottom: solid 1px #737373;
              width: 50px;
              height: 50px;
              cursor: pointer;
              user-select: none;
              position: relative;
              display: flex;
              justify-content: center;
              align-items: center;
              box-sizing: border-box;
              padding: 4px;
            }
            .labelPointSelectItem {
              background: #ffe699;
              &::before {
                content: "";
                position: absolute;
                width: 51px;
                height: 51px;
                border: solid 2px red;
                box-sizing: border-box;
                top: -1px;
                left: -1px;
                pointer-events: none;
              }
            }
            .list {
              width: 33.33%;
              display: flex;
              justify-content: center;
              align-items: center;
              .labelListItem {
                border-right: solid 1px #737373;
                border-bottom: solid 1px #737373;
                width: 50px;
                height: 50px;
                cursor: pointer;
                user-select: none;
                position: relative;
                display: flex;
                box-sizing: border-box;
                padding: 10px;
                justify-content: center;
                align-items: center;
              }
              .listName {
                font-size: 12px;
                border-right: solid 1px #737373;
                border-bottom: solid 1px #737373;
                width: calc(100% - 56px);
                padding-left: 5px;
                line-height: 49px;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
                height: 49px;
                cursor: pointer;
                user-select: none;
              }
            }
          }
        }
      }
      .controlsBottom {
        display: flex;
        height: 24px;
        .controlsButton {
          width: 24px;
          height: 24px;
          cursor: pointer;
          user-select: none;
          margin-right: 5px;
          .tsbhButtonImg {
            width: 16px;
            height: 16px;
          }
        }
        .treeControl {
          display: flex;
          width: 361px;
          .controlsButton:nth-child(2) {
            margin-right: 10px;
          }
        }
        .addButton {
          font-size: 15px;
          border: solid 1px #8f8f8f;
          height: 24px;
          width: auto;
          text-align: center;
          padding: 0 2px;
          line-height: 24px;
          background: #e6e6e6;
          border-radius: 4px;
          cursor: pointer;
          user-select: none;
          .tsbhButtonImg {
            width: 18px;
            height: 18px;
            display: inline-block;
            margin-top: -3px;
            vertical-align: middle;
          }
        }
        .onlyType {
          margin-left: 152px;
        }
        .listControl {
          width: calc(100% - 152px);
          display: flex;
          justify-content: center;
          align-items: center;
          .controlsButton:nth-child(4) {
            margin-right: 30px;
          }
        }
      }
      .tsbhLabelManagementPopupBtns {
        display: flex;
        border-top: 1px solid #c7c7c7;
        padding-top: 9px;
        margin-bottom: 6px;
        margin-top: 10px;
        .tsbhLabelManagementPopupBtn {
          font-size: 15px;
          border: solid 1px #8f8f8f;
          height: 24px;
          text-align: center;
          padding: 0 5px;
          line-height: 24px;
          background: #e6e6e6;
          border-radius: 4px;
          cursor: pointer;
          user-select: none;
        }
        .tsbhLabelManagementPopupBtn:first-child {
          margin-right: 40px;
        }
        .tsbhLabelManagementPopupBtn:nth-child(2) {
          margin-right: 10px;
          width: 65px;
        }
        .tsbhLabelManagementPopupBtn:nth-child(3) {
          margin-right: auto;
          width: 65px;
        }
        .tsbhLabelManagementPopupBtn:nth-child(4) {
          width: 85px;
        }
      }
      .tsbhLabelManagementPopupBtnBox {
        display: flex;
        border-top: 1px solid #c7c7c7;
        padding-top: 9px;
        margin-bottom: 6px;
        margin-top: 10px;
        .tsbhLabelManagementPopupBtn {
          font-size: 15px;
          border: solid 1px #8f8f8f;
          height: 24px;
          text-align: center;
          padding: 0 5px;
          line-height: 24px;
          background: #e6e6e6;
          border-radius: 4px;
          cursor: pointer;
          user-select: none;
        }
        .tsbhLabelManagementPopupBtn:first-child {
          margin-right: 40px;
          margin-right: auto;
        }
        .tsbhLabelManagementPopupBtn:nth-child(2) {
          margin-right: 5px;
        }
      }
    }
    .tsbhLabelManagementPopupContent:nth-child(2) {
      border-left: 1px dashed #959595;
    }
  }
}
</style>