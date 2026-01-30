<template>
  <div class="qtTree"
       :class="{qtTreePadding:treeIndex.length===0}"
       :style="{'--padding':treePadding}"
       @mousemove="popActionOut">
    <div class="qtTreeItem"
         v-for="(item,index) in value"
         :key="index">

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
        <div class="qtTreeSectionItemContainer" v-if="item.type===4">
            <!-- 图标 -->
            <div  v-html="svgConfig.qtPlotAnimationEditPlaySection" class="treeItemIcon"></div>
            <!-- 树节点文字-->
            <span  class="qtTreeItemText">{{ item.name }}</span>
            <!-- 持续时间 -->
            <span class="qtTreeItemTimeText" v-if="getLapsedTime(item.type,item)" v-html="getLapsedTime(item.type,item)"></span>
            <!-- 标志图标 -->
            <div v-html="svgConfig.qtPlotAnimationEditPlaySectionConfig" class="treeItemIcon"  @click="iconItemClick(item,[...treeIndex,index])"></div>
        </div>
        <div class="qtTreeActionItemContainer" v-else-if="item.type===2">
            <!-- 图标 -->
            <div class="treeItemIconContainer">
              <div  v-html="getIconStyle(item.type,item.props)"
                    v-if="getIconStyle(item.type,item.props)"
                    class="treeItemIcon"></div>
              <span  class="treeItemIconText" v-html="getIconText(item.type,item.props)"></span>
            </div>
            <!-- 树节点文字(重命名) -->
            <span  class="qtTreeItemText">{{ item.name }}</span>
            <!-- 节点尾部标志 -->
            <div class="qtTreeItemFlagsContainer">
              <!-- 持续时间 -->
              <div class="layoutContainer">
                <span class="qtTreeItemTimeText" v-if="getLapsedTime(item.type,item)" v-html="getLapsedTime(item.type,item)"></span>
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
     
      </div>

      <!-- 如果有子节点则调用组件本身形成递归 -->
      <qtTree class="qtTreeChildNode"
              ref="qtTreeChildNode"
              @selectNodeChange="selectNodeChange"
              @itemContextmenu="itemContextmenu"
              @itemDbclickmenu="itemDbclickmenu"
              @treeRowMouseDown="treeRowMouseDown"
              @treeRowMouseMove="treeRowMouseMove"
              @treeRowMouseOut="treeRowMouseOut"
              @iconItemClick="iconItemClick"
              :disabledColor="disabledColor"
              :treeIndex="[...treeIndex,index]"
              :selectNodeIndex="selectNodeIndex"
              :treeLevel="treeLevel"
              :isDragging="isDragging"
              v-if="item.children && item.children.length > 0 && treeIndex.length<treeLevel"
              v-show="item.isExpand"
              v-model="item.children" />
    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import Enum from "@p/js/qtSimuationBroadcastEnum"
import {parseTime} from"../../utils"

export default {
  name: 'qtTree',
  props: {
    selectNodeIndex: {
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
    treeLevel: {
      type: Number,
      default:Infinity
    },
    value: {
      type: Array,
      default: (() => {
        return []
      })
    },
    disabledColor: {
      type: String,
      default: (() => {
        return '#b3b1b2'
      })
    },
    treePadding:{
      type: String,
      default: (() => {
        return '14px'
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
    iconItemClick(item,index){
      this.$emit('iconItemClick', item, index)
    },
    /**
     * type 1阶段 2动画 4 章节 
     * props 其他属性
     */
    getIconText(type, props){
       if (type) {
        let text = ``
        if (type === 2) {//动画
          if (props && props.type) {
            let action = Enum.actionList.find(item => item.type === props.type);
            if (action && action.title) text = action.title;
          }
        }
        return text;
      } else {
        return ''
      }
    },
    getIconStyle (type, props) {
      if (type) {
        let styleIcon = ``
        if (type === 4) {//章节
          styleIcon = svgConfig.qtPlotAnimationEditPlaySection
        } else if (type === 2) {//动画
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
    getLapsedTime(type, item){
       if (type) {
        let lapsedTime = ''
        if (type === 4) {//阶段+
          let time = Number(item.endTime)-Number(item.startTime)+57600000;
          lapsedTime=time>=61200000?parseTime(time,'{h}:{i}:{s}'):parseTime(time,'{i}:{s}')
        } else if (type === 2) {//动画
          if (item &&item.props&& item.props.type) {
            let time=Number.parseInt(Number(item.props.lapsedTime))+57600000
            lapsedTime=time>=61200000?parseTime(time,'{h}:{i}:{s}'):parseTime(time,'{i}:{s}')
          }
        }
        return lapsedTime;
      } else {
        return ''
      }
    },
    getFlagIconStyle (type, props) {
      if (type) {
        let styleIcon = ''
        if (type === 4 && props.tsStudioView) {
          let pc = Enum.switchMoldeList.find(
            (item) => item.value === props.switchMode
          );
          if (pc && pc.icon) styleIcon = pc.icon;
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
      if (obj) {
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

  }
}
</script>

<style lang="scss" scoped>
.qtTree {
  .qtTreeItem {
    height: 30px;
    line-height: 30px;
    .qtTreeItemContainer {
      width: 100%;
      height: 100%;

      // display: grid;
      // align-items: center;
      // padding-left: 4px;
      // grid-template-columns:  auto 1fr auto;
      .qtTreeSectionItemContainer{
        display: grid;
        align-items: center;
        padding-left: 4px;
        grid-template-columns:  auto 1fr auto auto;
        grid-gap: 10px;
      }
      .qtTreeActionItemContainer{
        display: grid;
        align-items: center;
        padding-left: 4px;
        grid-template-columns:  auto 1fr auto;
      }
      .treeItemIcon{
        width: 24px;
        height: 24px;
        cursor: pointer;
      }


      .treeItemIconContainer{
        display: flex;
        margin-right: 12px;
        align-items: center;
        .treeItemIcon {
          width: 20px;
          height: 20px;
          margin-right: 2px;
          display: flex;
        }
        .treeItemIconText{
          color: #284977;
          font-size: 12px;
        }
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
      // background: #ffe699;
       border-top: 4px solid #0d5da4;
    }
    .qtTreeChildNode {
      margin-left: 20px;
    }
  }
}
.qtTreePadding {
  padding: var(--padding);
  height: 0;
  box-sizing: border-box;
}
</style>