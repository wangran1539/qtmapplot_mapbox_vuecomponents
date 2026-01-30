<template>
  <div class="tsbhPlot">
    <div class="tsbhPlotHeader">
      <div class="tsbhPlotHeaderTitle">
        态势标绘
      </div>
      <div class="tsbhPlotHeaderControl">
        <div class="tsbhPlotHeaderControlToggle"
             :style="isShowTsbhPlotContainer ? '' : `transform: rotate(180deg);`"
             @click="toggleExpandCollapse"
             v-html="svgConfig.tsbhsvgtoggleOpen">
        </div>
        <div class="tsbhPlotHeaderControlClose"
             @click="closeTsbhPlot"
             v-html="svgConfig.closeBtn">
        </div>
      </div>
    </div>

    <div class="tsbhPlotContainer"
         v-show="isShowTsbhPlotContainer">
      <div class="tsbhPlotName">
        <span class="tsbhPlotNameIcon"
              v-html="svgConfig.plot"></span>
        <tsbhTextInput class="tsbhPlotNameInput"
                       v-model="plotName" />
        <div class="tsbhPlotNameSaveBtn"
             @click="tsbhPlotNameSaveBtnClick">
          <span class="tsbhPlotNameSaveBtnIcon"
                v-html="svgConfig.saveBtn"></span>
          保存
        </div>
      </div>
      <div class="tsbhPlotControlList">
        <div class="tsbhPlotControlItem"
             v-for="(item,index) in tsbhPlotControlListT"
             :key="index" @click="tsbhPlotControlItemClick(item)">
          <div class="tsbhPlotControlItemIcon"
               v-html="item.icon">

          </div>
          <div class="tsbhPlotControlItemTitle">
            {{ item.name }}
            <tsbhButtonAllow v-if="item.childList && item.childList.length" class="tsbhPlotControlItemTitleAllow" :rotateDeg="0" />
          </div>
          <div class="tsbhPlotControlChildList" v-if="item.childList && item.childList.length">
            <div class="tsbhPlotControlChildListItem" 
              v-for="(childItem,childIndex) in item.childList" 
              :key="childIndex"
              @click.stop="tsbhPlotControlChildItemClick(item,childItem)"
            >
              {{ childItem.name }}
            </div>
          </div>
        </div>
      </div>
      <div class="tsbhPlotControlList">
        <div class="tsbhPlotControlItem"
             v-for="(item,index) in tsbhPlotControlListB"
             :key="index">
          <div class="tsbhPlotControlItemIcon"
               v-html="item.icon">

          </div>
          <div class="tsbhPlotControlItemTitle">
            {{ item.name }}
            <tsbhButtonAllow v-if="item.childList && item.childList.length" class="tsbhPlotControlItemTitleAllow" :rotateDeg="0" />
          </div>
          <div class="tsbhPlotControlChildList" v-if="item.childList && item.childList.length">
            <div class="tsbhPlotControlChildListItem" 
              v-for="(childItem,childIndex) in item.childList" 
              :key="childIndex"
              @click.stop="tsbhPlotControlChildItemClick(item,childItem)"
            >
              {{ childItem.name }}
            </div>
          </div>
        </div>
      </div>
      <div class="tsbhPlotTabs">
        <div :class="{tsbhPlotTabsItem:true,tsbhPlotTabsItemSelect:tsbhPlotTabsSelectTab === item}"
             v-for="(item,index) in tsbhPlotTabList"
             :key="index"
             @click="tsbhPlotTabsItemClick(item)">
          {{ item }}
        </div>
      </div>

      <tsbhPlotManage :plotTreeList="plotTreeList"
                      :treeDisabledColor="treeDisabledColor"
                      ref="tsbhPlotManage"
                      @plotManageEventListener="plotManageEventListener"
                      :childKey="childKey"
                      v-show="tsbhPlotTabsSelectTab === tsbhPlotTabList[0]" />
      <tsbhPlotLibrary v-show="tsbhPlotTabsSelectTab === tsbhPlotTabList[1]"
                       :commonLabelData="commonLabelData"
                       :standardLabelTreeData="newStandardLabelTreeData"
                       :extendedLabelTreeData="newExtendedLabelTreeData"
                       :searchLabelList="searchLabelList"
                       :childKey="childKey"
                       :searchPointList="searchPointList"
                       @selectNodeChange="selectNodeChange"
                       @openTsbhLabelManagement="openTsbhLabelManagement"
                       @plotCommonEventListener="plotCommonEventListener"></tsbhPlotLibrary>
    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {
  name: 'tsbhPlot',
  props: ['plotTreeList', 'commonLabelData', 'searchLabelList', "standardLabelTreeData", "extendedLabelTreeData", "childKey", 'searchPointList', 'treeDisabledColor'],
  data () {
    return {
      svgConfig,
      plotName: '',
      tsbhPlotTabsSelectTab: '标绘图管理',//面板中当前选中的tab
      tsbhPlotTabList: ['标绘图管理', '标绘库'],//面板tabs列表
      isShowTsbhPlotContainer: true,
      tsbhPlotControlListT: [
        { icon: svgConfig.tsbhAdmin, name: '管理', childList: [
          { icon: svgConfig.tsbhEdit, name: '地图配置' },
          { icon: svgConfig.tsbhEdit, name: '投影模式' },
          { icon: svgConfig.tsbhEdit, name: '颜色体系' },
          { icon: svgConfig.tsbhEdit, name: '样式库' },
          { icon: svgConfig.tsbhEdit, name: '帮助' },
        ] },
        { icon: svgConfig.tsbhEdit, name: '编辑', childList: [
          { icon: svgConfig.tsbhEdit, name: '撤销' },
          { icon: svgConfig.tsbhEdit, name: '重做' },
          { icon: svgConfig.tsbhEdit, name: '复制' },
          { icon: svgConfig.tsbhEdit, name: '剪切' },
          { icon: svgConfig.tsbhEdit, name: '粘贴' },
          { icon: svgConfig.tsbhEdit, name: '重复' },
          { icon: svgConfig.tsbhEdit, name: '替换' },
        ] },
        { icon: svgConfig.tsbhBrush, name: '格式刷' },
        { icon: svgConfig.tsbhControl, name: '控制点' },
        { icon: svgConfig.tsbhAlign, name: '对齐', childList: [
          { icon: svgConfig.tsbhEdit, name: '左对齐' },
          { icon: svgConfig.tsbhEdit, name: '右对齐' },
          { icon: svgConfig.tsbhEdit, name: '顶端对齐' },
          { icon: svgConfig.tsbhEdit, name: '底端对齐' },
          { icon: svgConfig.tsbhEdit, name: '水平居中' },
          { icon: svgConfig.tsbhEdit, name: '横向分布' },
          { icon: svgConfig.tsbhEdit, name: '垂直居中' },
          { icon: svgConfig.tsbhEdit, name: '纵向分布' },
        ] },
        { icon: svgConfig.tsbhSize, name: '大小', childList: [
          { icon: svgConfig.tsbhEdit, name: '放大' },
          { icon: svgConfig.tsbhEdit, name: '缩小' },
          { icon: svgConfig.tsbhEdit, name: '等宽' },
          { icon: svgConfig.tsbhEdit, name: '等宽对齐' },
          { icon: svgConfig.tsbhEdit, name: '等高' },
          { icon: svgConfig.tsbhEdit, name: '等高对齐' },
          { icon: svgConfig.tsbhEdit, name: '水平翻转' },
          { icon: svgConfig.tsbhEdit, name: '垂直翻转' },
        ] },
        { icon: svgConfig.tsbhAttribute, name: '属性编辑' },
      ],
      tsbhPlotControlListB: [
        { icon: svgConfig.tsbhPosition, name: '定位标号' },
        { icon: svgConfig.tsbhDistance, name: '距离', childList: [
          { icon: svgConfig.tsbhEdit, name: '能力半径' },
          { icon: svgConfig.tsbhEdit, name: '缓冲区' },
        ] },
        { icon: svgConfig.tsbhRoute, name: '路径编辑' },
        { icon: svgConfig.tsbhBatch, name: '批量标绘' },
        { icon: svgConfig.tsbhMerge, name: '合并', childList: [
          { icon: svgConfig.tsbhEdit, name: '闭合包络' },
          { icon: svgConfig.tsbhEdit, name: '开放包络' },
          { icon: svgConfig.tsbhEdit, name: '结合' },
          { icon: svgConfig.tsbhEdit, name: '组合' },
          { icon: svgConfig.tsbhEdit, name: '拆分' },
          { icon: svgConfig.tsbhEdit, name: '相交' },
          { icon: svgConfig.tsbhEdit, name: '剪除' },
        ] },
        { icon: svgConfig.tsbhMarshalling, name: '编组', childList: [
          { icon: svgConfig.tsbhEdit, name: '组合编组' },
          { icon: svgConfig.tsbhEdit, name: '父子编组' },
          { icon: svgConfig.tsbhEdit, name: '取消编组' },
        ] },
        { icon: svgConfig.tsbhOutput, name: '输出', childList: [
          { icon: svgConfig.tsbhEdit, name: '屏幕输出' },
          { icon: svgConfig.tsbhEdit, name: '融合输出' },
          { icon: svgConfig.tsbhEdit, name: '图册管理与导出' },
        ] },
      ],
      newExtendedLabelTreeData: [],
      newStandardLabelTreeData: []
    }
  },
  created () {
    this.newExtendedLabelTreeData = this.extendedLabelTreeData
    this.newStandardLabelTreeData = this.standardLabelTreeData
    this.addExpand(this.newStandardLabelTreeData)
    this.newStandardLabelTreeData = this.newStandardLabelTreeData
    this.addExpand(this.newExtendedLabelTreeData)
    this.newExtendedLabelTreeData = this.newExtendedLabelTreeData
  },
  methods: {
    //list 树list  indexList:item的index, recursionIndex写0
    findPlotTreeDataItem (list, indexList, recursionIndex, callback) {
      return this.$refs.tsbhPlotManage.findPlotTreeDataItem(list, indexList, recursionIndex, callback)
    },
    refreshTreeDataState () {
      this.$refs.tsbhPlotManage.refreshTreeDataState()
    },
    closeMenu () {
      this.$refs.tsbhPlotManage.hideInputBlur()
    },
    addExpand (data) {
      // 避免初始化传入数据不正确
      if (data && data.length > 0) {
        data.map(v => {
          v.isExpand = false
          if (v[this.childKey] && v[this.childKey].length > 0) {
            this.addExpand(v[this.childKey])
          }
        })
      }
    },
    selectNodeChange (index, val) {
      this.$emit('selectNodeChange', index, val)
    },
    toggleExpandCollapse () {
      this.isShowTsbhPlotContainer = !this.isShowTsbhPlotContainer
      this.$emit('plotCommonEventListener', {
        type: 'toggleExpandCollapse',
        val: this.isShowTsbhPlotContainer
      })
    },
    closeTsbhPlot () {
      this.$emit('plotCommonEventListener', {
        type: 'closeTsbhPlot'
      })
    },
    plotCommonEventListener (val) {
      this.$emit("plotCommonEventListener", val)
    },
    getTsbhPlotData () {
      return this.$refs.tsbhPlotManage.getTsbhPlotData()
    },
    setTsbhPlotData (list) {
      this.$refs.tsbhPlotManage.setTsbhPlotData(list)
    },
    plotManageEventListener (val) {
      this.$emit('plotManageEventListener', val)
    },
    tsbhPlotControlItemClick (val) {
      this.$emit('plotCommonEventListener', {
        type:'controlBtn_' + val.name,
        val
      })
    },
    tsbhPlotControlChildItemClick(item,child){
      this.$emit('plotCommonEventListener', {
        type:`controlBtn_${item.name}_${child.name}`,
        val:child
      })
    },
    tsbhPlotTabsItemClick (item) {
      this.tsbhPlotTabsSelectTab = item
      console.log('态势标绘tab切换', item)
    },
    openTsbhLabelManagement () {
      this.$emit('openTsbhLabelManagement')
    },
    tsbhPlotNameSaveBtnClick () {
      this.$emit('plotCommonEventListener', {
        type: 'saveBtnClick',
        val: this.plotName
      })
    },
    setPlotName (val) {
      this.plotName = val
    },
  },
  watch: {
    extendedLabelTreeData (val) {
      this.newExtendedLabelTreeData = val
      this.addExpand(this.newExtendedLabelTreeData)
      this.newExtendedLabelTreeData = JSON.parse(JSON.stringify(this.newExtendedLabelTreeData))
    },
    standardLabelTreeData (val) {
      this.newStandardLabelTreeData = val
      this.addExpand(this.newStandardLabelTreeData)
      this.newStandardLabelTreeData = JSON.parse(JSON.stringify(this.newStandardLabelTreeData))
    }
  }
}
</script>

<style lang="scss" scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
.tsbhPlot {
  display: flex;
  flex-direction: column;
  width: 380px;
  .tsbhPlotHeader {
    height: 34px;
    width: 100%;
    background: #0d5da4;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 10px 0 16px;
    .tsbhPlotHeaderTitle {
      font-size: 20px;
      font-weight: bold;
      color: #f9fff2;
    }
    .tsbhPlotHeaderControl {
      display: flex;
      .tsbhPlotHeaderControlToggle,
      .tsbhPlotHeaderControlClose {
        width: 18px;
        height: 18px;
        cursor: pointer;
        user-select: none;
      }
      .tsbhPlotHeaderControlToggle {
        margin-right: 6px;
      }
    }
  }
  .tsbhPlotContainer {
    width: 100%;
    border: solid 1px #0d5da4;
    background: #f3f3f3;
    padding-bottom: 10px;
    flex: 1;
    display: flex;
    flex-direction: column;
    .tsbhPlotName {
      margin-top: 8px;
      padding: 0 8px;
      display: flex;
      align-items: center;
      .tsbhPlotNameIcon {
        width: 24px;
        height: 24px;
        margin-right: 8px;
      }
      .tsbhPlotNameInput {
        flex: 1;
        margin-right: 8px;
        height: 24px;
      }
      .tsbhPlotNameSaveBtn {
        width: 70px;
        height: 28px;
        background: #0d5da4;
        display: flex;
        color: #fff;
        font-size: 15px;
        align-items: center;
        cursor: pointer;
        user-select: none;
        .tsbhPlotNameSaveBtnIcon {
          width: 20px;
          height: 20px;
          margin: 0 5px;
        }
      }
    }
    .tsbhPlotControlList {
      padding: 0 8px;
      margin-top: 6px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      .tsbhPlotControlItem {
        width: 44px;
        cursor: pointer;
        user-select: none;
        position: relative;
        border: 1px solid transparent;
        &:hover .tsbhPlotControlChildList{
          display: block;
        }
        &:hover{
          border: 1px solid #0d5da4;
        }
        .tsbhPlotControlItemIcon {
          width: 100%;
        }
        .tsbhPlotControlItemTitle {
          width: 100%;
          font-size: 12px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          text-align: center;
          padding-right: 6px;
          .tsbhPlotControlItemTitleAllow{
            position: absolute;
            right: 0;
            bottom: 2px;
          }
        }
        .tsbhPlotControlChildList{
          width: 100px;
          left: -1px;
          position: absolute;
          background: #fff;
          z-index: 6;
          border: 1px solid #0d5da4;
          display: none;
        }
      }
    }
    .tsbhPlotTabs {
      display: flex;
      border-bottom: solid 2px #1b5a8f;
      margin-top: 8px;
      .tsbhPlotTabsItem {
        font-size: 15px;
        width: 110px;
        text-align: center;
        height: 24px;
        border: solid 2px #1b5a8f;
        border-radius: 8px 8px 0 0;
        border-bottom: 0;
        border-left-width: 1px;
        position: relative;
        cursor: pointer;
        user-select: none;
        display: flex;
        justify-content: center;
        align-items: center;
      }
      :first-child {
        border-right-width: 1px;
      }
      .tsbhPlotTabsItemSelect::before {
        content: "";
        width: 100%;
        height: 2px;
        background: #f3f3f3;
        position: absolute;
        bottom: -2px;
        left: 0;
      }
    }
  }
}
</style>