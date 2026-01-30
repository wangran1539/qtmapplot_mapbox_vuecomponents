<template>
  <div class="tsbhPlotManage">
    <div class="tsbhPlotManageControlT">
      <div class="tsbhPlotManageControlL">
        <div class="tsbhPlotManageControlItem"
             v-for="(item,index) in tsbhPlotManageControlList[0]"
             :key="index"
             :title="item.title"
             @click="tsbhPlotManageControlItemClick(item.key)"
             v-html="item.icon">

        </div>
      </div>
      <div class="tsbhPlotManageControlR">
        <div class="tsbhPlotManageControlItem"
             v-for="(item,index) in tsbhPlotManageControlList[1]"
             :key="index"
             :title="item.title"
             @click="tsbhPlotManageControlItemClick(item.key)"
             v-html="item.icon">

        </div>
      </div>
    </div>
    <div class="tsbhPlotManageContainer">
      <div class="tsbhPlotManagePlotType">
        我的标绘图
      </div>
      <tsbhTree class="tsbhPlotManagePlotTree"
                :disabledColor="treeDisabledColor"
                v-model="plotTreeData"
                @selectNodeChange="selectNodeChange"
                @handleItemClick="handleItemClick"
                @itemContextmenu="itemContextmenu"
                :selectNodeIndex="selectNodeIndex"
                baseLayerStyle="topDashLine"
                :childKey="childKey" />
    </div>
    <div class="tsbhPlotManageControlB">
      <div class="tsbhPlotManageControlL">
        <div class="tsbhPlotManageControlItem"
             v-for="(item,index) in tsbhPlotManageControlList[2]"
             :key="index"
             :title="item.title"
             @click="tsbhPlotManageControlItemClick(item.key)"
             v-html="item.icon">

        </div>
      </div>
      <div class="tsbhPlotManageControlR">
        <div class="tsbhPlotManageControlItem"
             v-for="(item,index) in tsbhPlotManageControlList[3]"
             :key="index"
             :title="item.title"
             @click="tsbhPlotManageControlItemClick(item.key)"
             v-html="item.icon">

        </div>
      </div>
    </div>
    <div class="treeRightMenu"
         v-show="isShowTreeRightMenu"
         :style="`top:${treeRightMenu.top}px;left:${treeRightMenu.left}px;`">
      <div v-for="(item,index) in treeRightMenuList[treeRightMenu.listIndex]"
           :key="index"
           @mousedown="treeRightMenuItemClick(item)"
           :class="`treeRightMenuRow${item.type || ''}`">

        {{ item.name || ''}}
      </div>
    </div>
    <!-- 隐藏input用于实现失焦 -->
    <input class="treeRightMenuHideInput"
           ref="treeRightMenuHideInput"
           @blur="closeMenu"
           @focus="openMenu"
           type="text">
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {
  name: 'tsbhPlotManage',
  props: ['plotTreeList', 'childKey', 'treeDisabledColor'],
  data () {
    return {
      svgConfig,
      isShowTreeRightMenu: false,
      treeRightMenu: { top: 100, left: 100, index: [], listIndex: 0 },
      treeRightMenuList: [
        [//标绘图
          { name: '重命名' },
          { name: '增加子图层组' },
          { type: 'Dashline' },
          { name: '锁定/解锁', key: 'lock' },
          { name: '显示/隐藏所有', key: 'showAll' },
          { name: '缩放到标绘图范围' },
          { type: 'Dashline' },
          { name: '复制' },
          { name: '重复' },
          { name: '保存' },
          { name: '删除' },
        ],
        [//图层组
          { name: '重命名' },
          { name: '增加子图层组' },
          { type: 'Dashline' },
          { name: '锁定/解锁', key: 'lock' },
          { name: '显示/隐藏所有', key: 'showAll' },
          { name: '缩放到图层组范围' },
          { name: '选中图层组标号' },
          { type: 'Dashline' },
          { name: '复制' },
          { name: '重复' },
          { name: '保存' },
          { name: '删除' },
        ],
        [//图层
          { name: '重命名' },
          { type: 'Dashline' },
          { name: '锁定/解锁', key: 'lock' },
          { name: '显示/隐藏所有', key: 'showAll' },
          { name: '缩放到图层范围' },
          { name: '选中图层标号' },
          { name: '图层属性' },
          { type: 'Dashline' },
          { name: '复制' },
          { name: '重复' },
          { name: '保存' },
          { name: '删除' },
        ],
        [//标号
          { name: '重命名' },
          { type: 'Dashline' },
          { name: '锁定/解锁', key: 'lock' },
          { name: '定位到标号范围' },
          { type: 'Dashline' },
          { name: '标号属性' },
          { type: 'Dashline' },
          { name: '复制' },
          { name: '重复' },
          { name: '保存' },
          { name: '删除' },
        ],
        [//临时标绘图
          { name: '显示/隐藏所有', key: 'showAll' },
          { name: '缩放到标绘图范围' },
          { name: '保存' },
        ],
      ],
      selectNodeIndex: [],
      plotTreeData: [],
      tsbhPlotManageControlList: [
        [
          { icon: svgConfig.plotAdminLocking, key: 'lock', title: '锁定/解锁' },
          { icon: svgConfig.plotAdminShowHideAll, key: 'showHideAll', title: '显示/隐藏所有' },
          { icon: svgConfig.plotAdminMoveUp, key: 'moveUp', title: '上移' },
          { icon: svgConfig.plotAdminMoveDown, key: 'moveDown', title: '下移' },
          { icon: svgConfig.plotAdminMoveTop, key: 'moveTop', title: '置顶' },
          { icon: svgConfig.plotAdminMoveBottom, key: 'moveBottom', title: '置底' },
          { icon: svgConfig.plotAdminSelectAll, key: 'selectAll', title: '选中所有' },
          { icon: svgConfig.plotAdminPosition, key: 'position', title: '定位' },
        ],
        [
          { icon: svgConfig.plotAdminActivation, key: 'activation', title: '激活' },
          { icon: svgConfig.labelManagement, key: 'openTsbhLabelManagement', title: '标号管理' },
          // { icon: svgConfig.plotAdminLayerProperties, key: 'layerProperties', title: '图层属性' },
        ],
        [
          { icon: svgConfig.plotAdminNewPlot, key: 'newPlot', title: '新建标绘图' },
          { icon: svgConfig.plotAdminNewLayer, key: 'newLayer', title: '新建图层' },
        ],
        [
          { icon: svgConfig.plotAdminImportPlot, key: 'importPlot', title: '导入标绘图' },
          { icon: svgConfig.plotAdminExportPlot, key: 'exportPlot', title: '导出标绘图' },
        ],
      ],
      temporaryPlot: false
    }
  },
  created () {
    this.plotTreeData = this.plotTreeList
  },
  methods: {
    getTsbhPlotData () {
      return this.plotTreeData
    },
    setTsbhPlotData (list) {
      this.plotTreeData = list
      this.refreshTreeDataState()
    },
    treeRightMenuItemClick (item) {//树结构右键菜单项点击事件
      if (item.key === 'lock') {
        this.findPlotTreeDataItem(this.plotTreeData, this.treeRightMenu.index, 0, this.changeToLock)
      }
      if (item.key === 'showAll') {
        this.findPlotTreeDataItem(this.plotTreeData, this.treeRightMenu.index, 0, ((...param) => {
          if (this.findState(param[0], 'success')) {
            this.$emit('plotManageEventListener', {
              type: 'childrenActivated'
            })
          } else {
            this.toggleAllShowHide(...param)
          }
        }))
      }
      this.$emit('plotManageEventListener', {
        type: 'rightMenu_' + item.name,
        val: {
          list: this.plotTreeData,
          index: this.treeRightMenu.index,
          item: this.treeRightMenu.item
        }
      })
    },
    closeMenu () {
      this.isShowTreeRightMenu = false
    },
    openMenu () {
      this.isShowTreeRightMenu = true
    },
    hideInputBlur () {
      this.$refs.treeRightMenuHideInput.blur()
    },
    isTemporaryPlot (id) {
      let data = {}
      this.plotTreeData.forEach((item, index) => {
        if (item.name == '临时标绘图') {
          data = item
        }
      })
      this.getTemporaryPlot([data], id)
    },
    getTemporaryPlot (data, id) {
      for (let i = 0; i < data.length; i++) {
        if (data[i].id == id) {
          this.temporaryPlot = true
        } else {
          if (data[i][this.childKey] && data[i][this.childKey].length > 0) {
            this.getTemporaryPlot(data[i][this.childKey], id)
          }
        }
      }
    },
    itemContextmenu (e, item, index) {//树结构右键菜单项点击事件
      this.isTemporaryPlot(item.id)
      let listIndex = ['plot', 'group', 'layer', 'symbol'].indexOf(item.nodeType)
      if (this.temporaryPlot) {
        this.treeRightMenu.listIndex = 4
      } else {
        this.treeRightMenu.listIndex = listIndex
      }
      this.treeRightMenu.item = item
      this.treeRightMenu.index = index
      this.treeRightMenu.top = e.clientY
      this.treeRightMenu.left = e.clientX
      this.$refs.treeRightMenuHideInput.focus()
      this.temporaryPlot = false
    },
    tsbhPlotManageControlItemClick (key) {//操作区按钮点击事件
      if (key === 'openTsbhLabelManagement') {
        this.$emit('openTsbhLabelManagement')
      }
      if (this.selectNodeIndex && this.selectNodeIndex.length > 0) {//判断是否有选中的标绘图/图层
        if (key === 'lock') {
          this.findPlotTreeDataItem(this.plotTreeData, this.selectNodeIndex, 0, this.changeToLock)
        }
        if (key === 'showHideAll') {
          this.findPlotTreeDataItem(this.plotTreeData, this.selectNodeIndex, 0, ((...param) => {
            if (this.findState(param[0], 'success')) {
              this.$emit('plotManageEventListener', {
                type: 'childrenActivated'
              })
            } else {
              this.toggleAllShowHide(...param)
            }
          }))
        }
        if (key === 'activation') {
          this.findPlotTreeDataItem(this.plotTreeData, this.selectNodeIndex, 0, ((changeItem, indexList) => {
            if ((!changeItem.stateList.includes('lock')) && changeItem.nodeType === 'layer') {
              this.changeToShow(changeItem, indexList)
            }
          }))
        }
        console.log(key)
        if (['moveUp', 'moveDown', 'moveTop', 'moveBottom', 'selectAll', 'position', 'activation', 'layerProperties', 'newPlot', 'newLayer', 'importPlot', 'exportPlot'].includes(key)) {
          this.$emit('plotManageEventListener', {
            type: 'control_' + key,
            val: {
              list: this.plotTreeData,
              index: this.selectNodeIndex
            }
          })
        }
      } else {//新建标绘图不受选中限制
        if (key === 'newPlot') {
          this.$emit('plotManageEventListener', {
            type: 'control_' + key,
            val: {
              list: this.plotTreeData,
              index: this.selectNodeIndex
            }
          })
        }
      }
    },
    toggleAllShowHide (changeItem) {//切换显示隐藏全部
      if (changeItem.stateList.includes('lock')) {//lock时无法切换
        changeItem.isAloneHide = false//切换显示隐藏全部时取消单独隐藏状态
        let copyHandleList = JSON.parse(JSON.stringify(changeItem.handleList))
        if (changeItem.children && changeItem.children.length > 0) {
          changeItem.children = this.toggleChildrenShowHide(changeItem.children, changeItem.handleList[0].key === 'hide')
        }
        let eventType = 'changeToAllHide'
        if (changeItem.handleList[0].key === 'hide') {
          eventType = 'changeToAllShow'
          copyHandleList[0] = { svg: svgConfig.plotTreeItemShowBtn, key: 'show' }
        } else {
          copyHandleList[0] = { svg: svgConfig.plotTreeItemHideBtn, key: 'hide' }
        }
        changeItem.handleList = copyHandleList
        this.refreshDataState(this.plotTreeData)
        this.$emit('plotManageEventListener', {
          type: eventType,
          val: changeItem
        })
      }
    },
    toggleChildrenShowHide (list, isShow) {//切换子节点显示隐藏（递归）
      return list.map(item => {
        item.isAloneHide = false
        if (!item.stateList.includes('lock')) {
          if (['show', 'hide'].includes(item.handleList[0].key)) {
            if (isShow) {
              item.handleList[0] = { svg: svgConfig.plotTreeItemShowBtn, key: 'show' }
            } else {
              item.handleList[0] = { svg: svgConfig.plotTreeItemHideBtn, key: 'hide' }
            }
          }
          if (item.children && item.children.length > 0) {
            item.children = this.toggleChildrenShowHide(item.children, isShow)
          }
        }
        return item
      })
    },
    selectNodeChange (param) {
      this.findPlotTreeDataItem(this.plotTreeData, param, 0, ((item) => {
        if (item.stateList && item.stateList.includes && item.stateList.includes('success')) {
          this.tsbhPlotManageControlList[1][0].title = '取消激活'
        } else {
          this.tsbhPlotManageControlList[1][0].title = '激活'
        }
        if (item.nodeType === 'plot') window.selectTreeNode = item;
        this.$emit('plotManageEventListener', {
          type: 'selectNodeChange',
          val: item
        })
      }))
      this.selectNodeIndex = param
    },
    handleItemClick (index, key, treeItem) {//标绘图树的按钮点击事件
      if (key === 'lock') {
        this.findPlotTreeDataItem(this.plotTreeData, index, 0, this.changeToLock)
      } else {
        if (!treeItem.stateList.includes('lock')) {
          if (key === 'show') {
            if (this.findState(treeItem, 'success')) {
              this.$emit('plotManageEventListener', {
                type: 'childrenActivated'
              })
            } else {
              this.findPlotTreeDataItem(this.plotTreeData, index, 0, this.changeToHide)
            }
          }
          if (key === 'hide') {
            this.findPlotTreeDataItem(this.plotTreeData, index, 0, this.changeToShow)
          }
        }
      }
    },
    findState (treeItem, state) {
      if (treeItem.stateList.includes(state)) {
        return true
      } else {
        if (treeItem.children && treeItem.children.length > 0) {
          return Boolean(treeItem.children.map(v => this.findState(v, state)).filter(v => v).length)
        } else {
          return false
        }
      }
    },
    changeToLock (changeItem) {
      //更改锁定
      let copyHandleList = JSON.parse(JSON.stringify(changeItem.handleList))
      console.log(copyHandleList)
      let eventType = 'changeToLock'
      if (copyHandleList[0].key === 'lock') {
        eventType = 'changeToUnLock'
        if (changeItem.beforeLock === 'hide') {
          copyHandleList[0] = { svg: svgConfig.plotTreeItemHideBtn, key: 'hide' }
        } else {
          copyHandleList[0] = { svg: svgConfig.plotTreeItemShowBtn, key: 'show' }
        }
      } else {
        changeItem.beforeLock = copyHandleList[0].key
        copyHandleList[0] = { svg: svgConfig.plotTreeItemLock, key: 'lock' }
      }
      changeItem.handleList = copyHandleList
      this.refreshDataState(this.plotTreeData)
      this.$emit('plotManageEventListener', {
        type: eventType,
        val: changeItem
      })
    },
    changeToShow (changeItem, indexList) {
      //更改眼睛
      let copyHandleList = JSON.parse(JSON.stringify(changeItem.handleList))
      copyHandleList[0] = { svg: svgConfig.plotTreeItemShowBtn, key: 'show' }
      changeItem.handleList = copyHandleList
      if (changeItem.children && changeItem.children.length > 0) {
        let copyChildren = JSON.parse(JSON.stringify(changeItem.children))
        changeItem.children = this.toggleChildrenLayersShowHide(copyChildren, true)
      }
      if (changeItem.nodeType === 'symbol') {
        changeItem.isAloneHide = false
      }
      if (indexList.length > 1) {
        this.echoShowHide(indexList)
      }
      //刷新数据整体状态
      this.refreshDataState(this.plotTreeData)
      this.$emit('plotManageEventListener', {
        type: 'changeToShow',
        val: changeItem
      })
    },
    changeToHide (changeItem, indexList) {
      //更改眼睛
      let copyHandleList = JSON.parse(JSON.stringify(changeItem.handleList))
      copyHandleList[0] = { svg: svgConfig.plotTreeItemHideBtn, key: 'hide' }
      changeItem.handleList = copyHandleList
      if (changeItem.children && changeItem.children.length > 0) {
        let copyChildren = JSON.parse(JSON.stringify(changeItem.children))
        changeItem.children = this.toggleChildrenLayersShowHide(copyChildren, false)
      }
      if (changeItem.nodeType === 'symbol') {
        changeItem.isAloneHide = true
      }
      if (indexList.length > 1 && (!changeItem.isAloneHide)) {
        this.echoShowHide(indexList)
      }
      //刷新数据整体状态
      this.refreshDataState(this.plotTreeData)
      this.$emit('plotManageEventListener', {
        type: 'changeToHide',
        val: changeItem
      })
    },
    echoState (indexList, state) {
      let fatherIndex = JSON.parse(JSON.stringify(indexList))
      fatherIndex.length = fatherIndex.length - 1
      console.log()
      if (fatherIndex.length === 0) return false
      return this.findPlotTreeDataItem(this.plotTreeData, fatherIndex, 0, ((findItem) => {
        if (findItem.stateList.includes(state)) {
          return true
        } else {
          if (fatherIndex.length > 1) {//递归判断
            return this.echoState(fatherIndex, state)
          } else {
            return false
          }
        }
      }))
    },
    echoShowHide (indexList) {//树结构全选回显
      let fatherIndex = JSON.parse(JSON.stringify(indexList))
      fatherIndex.length = fatherIndex.length - 1
      this.findPlotTreeDataItem(this.plotTreeData, fatherIndex, 0, ((changeItem) => {
        let showFlag = 0
        let copyHandleList = JSON.parse(JSON.stringify(changeItem.handleList))
        changeItem.children.forEach(item => {
          if (item.handleList[0].key === 'show') {
            showFlag++
          }
          if (item.handleList[0].key === 'lock' && item.beforeLock === 'show') {
            showFlag++
          }
          if (item.handleList[0].key === 'hide' && item.isAloneHide) {
            showFlag++
          }
        })
        if (showFlag === changeItem.children.length) {//如果子节点全部选中则父节点自动回显
          copyHandleList[0] = { svg: svgConfig.plotTreeItemShowBtn, key: 'show' }
        } else {
          copyHandleList[0] = { svg: svgConfig.plotTreeItemHideBtn, key: 'hide' }
        }
        changeItem.handleList = copyHandleList
        if (fatherIndex.length > 1) {//递归判断
          this.echoShowHide(fatherIndex)
        }
      }))
    },
    toggleChildrenLayersShowHide (list, isShow) {//切换子图层显示隐藏
      return list.map(item => {
        if ((!item.stateList.includes('lock'))) {
          if (['show', 'hide'].includes(item.handleList[0].key) && (!item.isAloneHide)) {
            if (isShow || item.stateList.includes('success')) {
              item.handleList[0] = { svg: svgConfig.plotTreeItemShowBtn, key: 'show' }
              isShow = true
            } else {
              item.handleList[0] = { svg: svgConfig.plotTreeItemHideBtn, key: 'hide' }
            }
          }
          if (item.children && item.children.length > 0) {
            item.children = this.toggleChildrenLayersShowHide(item.children, isShow)
          }
        }
        return item
      })
    },
    //list 树list  indexList:item的index, recursionIndex写0
    findPlotTreeDataItem (list, indexList, recursionIndex, callback) {//根据下标查找树结构中的元素进行操作
      if (recursionIndex === (indexList.length - 1)) {
        return callback(list[indexList[recursionIndex]], indexList)
      } else {
        return this.findPlotTreeDataItem(list[indexList[recursionIndex]].children, indexList, recursionIndex + 1, callback)
      }
    },
    refreshTreeDataState () {
      this.refreshDataState(this.plotTreeData)
    },
    refreshDataState (list, isHide, isLock) {//刷新数据状态（递归）
      list.forEach(item => {
        let CopyIsHide = isHide
        let CopyIsLock = isLock
        if (CopyIsLock || item.handleList[0].key === 'lock') {
          CopyIsLock = true
          if (!item.stateList.includes('lock')) item.stateList.push('lock')
        } else {
          item.stateList = item.stateList.filter(v => v !== 'lock')
        }
        if (CopyIsHide || item.handleList[0].key === 'hide') {
          CopyIsHide = true
          if (!item.stateList.includes('disabled')) item.stateList.push('disabled')
        } else if (item.handleList[0].key === 'show') {
          item.stateList = item.stateList.filter(v => v !== 'disabled')
        }
        if (item.children && item.children.length > 0) {
          this.refreshDataState(item.children, CopyIsHide, CopyIsLock)
        }
      })

    },
    filterTreeList (list, keyValueList) {//过滤树列表   通过传入的keyvalue强制替换树结构中的每一项
      return list.map(item => {
        keyValueList.forEach(v => {
          item[v.key] = v.value
        })
        if (item.children && item.children.length > 0) {
          item.children = this.filterTreeList(item.children, keyValueList)
        }
        return item
      })
    }
  }
}
</script>

<style lang="scss" scoped>
* {
  box-sizing: border-box;
}
.tsbhPlotManage {
  padding: 0 6px;
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  .tsbhPlotManageControlT,
  .tsbhPlotManageControlB {
    display: flex;
    justify-content: space-between;
    margin-top: 3px;
    .tsbhPlotManageControlL,
    .tsbhPlotManageControlR {
      display: flex;
      .tsbhPlotManageControlItem {
        width: 26px;
        height: 26px;
        cursor: pointer;
        user-select: none;
      }
    }
    .tsbhPlotManageControlL {
      .tsbhPlotManageControlItem {
        padding-right: 2px;
      }
    }
    .tsbhPlotManageControlR {
      .tsbhPlotManageControlItem {
        padding-left: 2px;
      }
    }
  }
  .tsbhPlotManageContainer {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: auto;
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
    .tsbhPlotManagePlotType {
      width: 100%;
      height: 24px;
      background: #80a8cb;
      border: solid 1px #7f9bb4;
      font-size: 15px;
      color: #fff;
      padding-left: 6px;
    }
    .tsbhPlotManagePlotTree {
      // max-height: 10px;
      // overflow-y: auto;
    }
  }
}

.treeRightMenu {
  position: fixed;
  background: #f3f3f3;
  border: solid 1px #0d5da4;
  padding: 6px 0;
  z-index: 2;
  .treeRightMenuRow {
    margin: 0 12px;
    font-size: 15px;
    cursor: pointer;
    user-select: none;
    &:hover {
      background: #ffe699;
    }
  }
  .treeRightMenuRowDashline {
    margin: 6px 12px;
    height: 1px;
    background-image: linear-gradient(
      to left,
      rgb(13, 93, 164) 70%,
      rgba(255, 255, 255, 0) 0%
    );
    background-position: center top;
    background-size: 10px 1px;
    background-repeat: repeat-x;
  }
}
.treeRightMenuHideInput {
  position: fixed;
  width: 0px;
  height: 0px;
  overflow: hidden;
  max-width: 0px;
  max-height: 0px;
  border: 0;
  left: -100%;
  top: -100%;
}
</style>