<template>
  <div class="qtTree"
       :class="{
       qtTreePadding:[...treeIndex,index].length===1}"
       @mousemove="popActionOut">
    <div class="qtTreeItem"
         v-for="(item,index) in value"
         :key="index"
         :title="getHovertext(item.type,item.props)">

      <!-- 树节点容器 -->
      <div class="qtTreeItemContainer"
           :draggable="true"
           :class="{treeExpandRowDragging:isDragging.length && isDragging.join(',') !== [...treeIndex,index].join(',')}"
           @click="expandItem(item,index)"
           @contextmenu.prevent="itemContextmenu($event,item,[...treeIndex,index])"
           @dblclick.prevent="itemDbclickmenu($event,item,[...treeIndex,index])"
           @mousedown.prevent="treeExpandRowMousedown(item,index)"
           @mousemove.stop="treeExpandRowMousemove(item,index)"
           :style="getQtTreeItemStyle(item,index)+getQtTreeItemStyleByPlotId(item,index)">
        <!-- 箭头 -->
        <div class="treeExpandBtnContainer">
          <div class="treeExpandBtn"
               v-if="item[childKey] && item[childKey].length > 0"
               :style="`transform: rotate(${item.isExpand?225:135}deg);`"></div>
        </div>
        <!-- 图标 -->
        <div v-html="getIconStyle(item.type,item.props)"
             v-if="getIconStyle(item.type,item.props)"
             class="treeItemIcon"></div>
        <!-- 树节点文字(重命名) -->
        <span v-if="isRenaming(item,index)">
          <input type="text"
                 v-model="_rename"
                 @blur="endRenaming"
                 autofocus>
        </span>
        <span v-else
              class="qtTreeItemText"
              :style="getItemStyle(item.type,item.props)">
          {{ item.name }}
        </span>
        <!-- 节点尾部标志 -->
        <div class="qtTreeItemFlagsContainer">
          <!-- 持续时间 -->
          <div class="layoutContainer">
            <span v-if="item.props&&item.props.lapsedTime"
                  class="qtTreeItemTimeText">
              {{ Number(item.props.lapsedTime/1000).toFixed(1)}}
            </span>
          </div>
          <!-- 标志图标 -->
          <div class="layoutContainer">
            <div v-html="getFlagIconStyle(item.type,item.props)"
                 v-if="getFlagIconStyle(item.type,item.props)"
                 class="treeItemFlagIcon"></div>
          </div>
          <!-- 循环次数 -->
           <div class="layoutContainer" style="width:10px">
            <span v-if="item.props&&((item.props.loopCount||item.props.loopCount===0)||(item.props.flickerNum||item.props.flickerNum===0))"
                  class="qtTreeItemTimeText">
              {{(item.props.loopCount ||item.props.flickerNum || "0")}}
            </span>
          </div>

        </div>
      </div>

      <!-- 如果有子节点则调用组件本身形成递归 -->
      <qtTree class="qtTreeChildNode"
              ref="qtTreeChildNode"
              @selectNodeChange="selectNodeChange"
              @itemContextmenu="itemContextmenu"
              @itemDbclickmenu="itemDbclickmenu"
              @endRenaming="endRenaming"
              @treeRowMouseDown="treeRowMouseDown"
              @treeRowMouseMove="treeRowMouseMove"
              @treeRowMouseOut="treeRowMouseOut"
              :disabledColor="disabledColor"
              :treeIndex="[...treeIndex,index]"
              :selectNodeIndex="selectNodeIndex"
              :renameNodeIndex="renameNodeIndex"
              :rename="rename"
              :childKey="childKey"
              :isDragging="isDragging"
              v-if="item[childKey] && item[childKey].length > 0"
              v-show="item.isExpand"
              v-model="item[childKey]" />
    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import Enum from "@p/js/qtSimuationBroadcastEnum"

export default {
  name: 'qtTree',
  props: {
    childKey: {
      type: String,
      default: (() => {
        return 'children'
      })
    },
    selectNodeIndex: {
      type: Array,
      default: (() => {
        return []
      })
    },
    renameNodeIndex: {
      type: Array,
      default: (() => {
        return []
      })
    },
    treeIndex: {
      type: Array,
      default: (() => {
        return []
      })
    },
    value: {
      type: Array,
      default: (() => {
        return []
      })
    },
    rename: {
      type: String,
      default: (() => {
        return ""
      })
    },
    disabledColor: {
      type: String,
      default: (() => {
        return '#b3b1b2'
      })
    },
    isDragging: {
      type: Array,
      default: (() => {
        return []
      })
    },
  },
  model: {
    prop: "value",
    event: "change",
  },
  data () {
    return {
      svgConfig,
      Enum,
      _rename: "",
      selectPlotIds:[],
    }
  },
  mounted () {
  },
  methods: {
    qtActionPlanEditorEvent(param){
      this.$emit('qtActionPlanEditorEvent',param)
    },
    timeLineEvent(param){
      this.value.forEach((v,i)=>{
        if(v.id === param.val.id){
          if(param.type === 'timeLineKeyClick')this.expandItem(v,i)
          if(param.type === 'timeLineKeyDblclick')this.itemDbclickmenu({},v,i)
        }
      })

      if(this.$refs.qtTreeChildNode){
        if(this.$refs.qtTreeChildNode.forEach){
          this.$refs.qtTreeChildNode.forEach(v=>{
            v.timeLineEvent(param)
          })
        }else{
          this.$refs.qtTreeChildNode.timeLineEvent(param)
        }
      }
    },
    itemContextmenu (e, item, index) {//树节点右键事件
      this.$emit('itemContextmenu', e, item, index)
    },
    itemDbclickmenu (e, item, index) {//树节点右键事件
      this.$emit('itemDbclickmenu', e, item, index)
    },
    /**
     * type 1阶段 2动画 3标号
     * props 其他属性
     */
    getHovertext(type, props){
       if (type) {
        let text = ''
        if (type === 1) {
          text += props.name
        } else if (type === 2) {
          if (props && props.type) {
            let action = Enum.actionList.find(item => item.type === props.type);
            if (action && action.title) text += action.title;
          }
        }
        return text;
      } else {
        return ''
      }
    },
    getItemStyle (type, props) {
      if (type) {
        let styleCode = ''
        switch (type) {
          case 1:
            styleCode += 'font-weight: bold;'
            break
        }
        return styleCode
      } else {
        return ''
      }
    },
    getIconStyle (type, props) {
      if (type) {
        let styleIcon = ''
        if (type === 1) {
          styleIcon = svgConfig.broadcastingEditTimePointWhole
        } else if (type === 2) {
          if (props && props.type) {
            let action = Enum.actionList.find(item => item.type === props.type);
            if (action && action.icon) styleIcon = action.icon;
          }
        }
        return styleIcon;
      } else {
        return ''
      }
    },
    getFlagIconStyle (type, props) {
      if (type) {
        let styleIcon = ''
        if (type === 1 && props.tsStudioView) {
          styleIcon = svgConfig.qtActionPlanEditorCamera
        } else if (type === 2) {
          if (props) {
            let pc = Enum.playControlList.find(item => item.value === props.playControl);
            if (pc && pc.icon) styleIcon = pc.icon;
          }
        }
        return styleIcon;
      } else {
        return ''
      }
    },
    getQtTreeItemStyle (item, index) {//设置选中的树节点样式
     let styleCode = ''
      if ([...this.treeIndex, index].join(',') === this.selectNodeIndex.join(',')) {
        styleCode += 'background-color:#ffe699;'
      }
      return styleCode
    },
    getQtTreeItemStyleByPlotId (item, index) {//设置选中的树节点样式
      let styleCode = ''
      if (item.type === 2 && this.selectPlotIds.includes(item.props.targetObjectId)) {
        styleCode += 'background-color:#ffe699;'
      }else if(item.type === 3){
        styleCode += 'display:none;'
      }
      return styleCode
    },
    selectObjByList (item) {
      let obj;
      this.selectPlotIds = [];
      if (item.type === 2 && item.props.targetObjectId) {
        obj = window.mapSDK.getObjFromMapById(item.props.targetObjectId)
      }
      if (obj && obj.visible) {
        var im = window.mapSDK._interactionManager
        var interaction
        if (im.currentInteraction && im.currentInteraction._rtti == 'QTDynamicEditInteraction') {
          interaction = im.currentInteraction
        } else {
          interaction = new QTMap.QTDynamicEditInteraction(window.mapSDK)
          im.startInteraction(interaction)
        }
        this.$parent.isFromRowClick=true;
        interaction.clickObject(obj)
      } else {
        // window.mapSDK._interactionManager.clearInteractions()
      }
    },
    selectNodeChange (index, item) {//树结构中选中节点改变了
      this.$emit('selectNodeChange', index, item)
      this.$bus.$emit('handleEditorItemAnimation',item)
      this.selectObjByList(item)
    },
    expandItem (item, index) {//展开并选中节点
      let copyValue = JSON.parse(JSON.stringify(this.value))
      copyValue[index].isExpand = !item.isExpand
      this.$emit('change', copyValue);
      this.selectNodeChange([...this.treeIndex, index], item)
      this.qtActionPlanEditorEvent({type:'qtActionPlanEditorClick',val:item})
    },
    //重命名
    isRenaming (item, index) {
      if ([...this.treeIndex, index].join(',') === this.renameNodeIndex.join(',')) {
        return true
      }
      return false
    },
    //结束重命名
    endRenaming () {
      this.$emit("endRenaming", this._rename)
    },
    //树的拖动
    treeExpandRowMousedown (item, index) {
      this.$emit('treeRowMouseDown', item, [...this.treeIndex, index])
    },
    treeRowMouseDown (item, indexs) {
      this.$emit('treeRowMouseDown', item, indexs)
    },
    treeExpandRowMousemove (item, index) {
      if (this.isDragging && this.isDragging.length > 0)
        this.$emit('treeRowMouseMove', item, [...this.treeIndex, index])
    },
    treeRowMouseMove (item, indexs) {
      this.$emit('treeRowMouseMove', item, indexs)
    },
    popActionOut () {
      if (this.isDragging && this.isDragging.length > 0)
        this.$emit('treeRowMouseOut', 'dragout')
    },
    treeRowMouseOut (val) {
      this.$emit('treeRowMouseOut', val)
    }

  },
  watch: {
    rename (val) {
      this._rename = val;
    }
  }
}
</script>

<style lang="scss" scoped>
.qtTree {
  .qtTreeItem {
    .qtTreeItemContainer {
      display: grid;
      align-items: center;
      padding-left: 4px;
      grid-template-columns: auto auto 1fr auto;
      .treeExpandBtnContainer {
        width: 20px;
        height: 30px;
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        user-select: none;
        .treeExpandBtn {
          width: 6px;
          height: 6px;
          border-left: 1px solid #303030;
          border-top: 1px solid #303030;
        }
      }
      .treeItemIcon {
        width: 24px;
        height: 16px;
        min-width: 24px;
        min-height: 16px;
        margin-right: 4px;
        display: flex;
      }
      .qtTreeItemText {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        cursor: pointer;
        user-select: none;
      }

      .qtTreeItemFlagsContainer {
        width: 90px;
        display: grid;
        grid-gap: 4px;
        grid-template-columns: 1fr 1fr auto;
        .layoutContainer {
          justify-self: end;
          align-self: center;
        }
        .treeItemFlagIcon {
          width: 24px;
          height: 16px;
          min-width: 24px;
          min-height: 16px;
          display: flex;
        }
      }
      .qtTreeItemTimeText {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        cursor: pointer;
        user-select: none;
      }
    }
    .treeExpandRowDragging:hover {
      background: #ffe699;
    }
    .qtTreeChildNode {
      margin-left: 20px;
    }
  }
}
.qtTreePadding {
  padding: 8px;
  height: 0;
  box-sizing: border-box;
}
</style>