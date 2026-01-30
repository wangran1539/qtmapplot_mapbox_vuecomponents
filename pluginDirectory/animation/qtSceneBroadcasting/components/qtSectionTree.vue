<template>
    <div class="qtTree">
      <div
        class="qtTreeItem"
        v-for="(item, index) in value"
        :key="index"
        :title="item.name"
      >
        <!-- 树节点容器 -->
        <div
          class="qtTreeItemContainer"
          :draggable="true"
          :class="{
            treeExpandRowDragging:
              isDragging.length &&
              isDragging.join(',') !== [...treeIndex, index].join(',') &&
              [...treeIndex, index].length === 1,
          }"
          @click="expandItem(item, index)"
          @contextmenu.prevent="
            itemContextmenu($event, item, [...treeIndex, index])
          "
          @dblclick.prevent="itemDbclickmenu($event, item, [...treeIndex, index])"
          @mousedown.prevent="treeExpandRowMousedown(item, index)"
          @mousemove.stop="treeExpandRowMousemove(item, index)"
        >
          <!-- 树节点箭头 -->
          <div class="treeExpandBtnContainer">
            <div
              class="treeExpandBtn"
              v-if="item[childKey] && item[childKey].length > 0 &&treeLevel!==treeIndex.length"
              :style="`transform: rotate(${item.isExpand ? 225 : 135}deg);`"
            ></div>
        </div>
        <div class="qtTreeItemContent" :style="getQtTreeItemStyle(item, index)">
            <div class="qtPlotAnimationInTreeItemIcon" v-html="svgConfig[getIconTextStyle('playControl',{playControl:item.action})]"></div>
            <tsbhCheckbox class="tsbhTreeItemCheckbox"
            v-model="item.select"
            @change="itemSelectChange($event,item,index)"
            v-if="treeConfig[treeIndex.length] && treeConfig[treeIndex.length].checkbox" />
            <div class="qtPlotAnimationOutListItemIcon" v-if="treeConfig[treeIndex.length] && treeConfig[treeIndex.length].section" v-html="svgConfig['qtPlotAnimationEditPlaySection']"></div>
              <div class="qtTreeItemTextContent" >
                <!-- 树节点文字(重命名) -->
                <span v-if="isRenaming(item, index)">
                  <input
                    type="text"
                    v-model="_rename"
                    @blur="endRenaming"
                    autofocus
                  />
                </span>
                <span v-else class="qtTreeItemText">
                  {{ item.name }}
                </span>
                <span>
                  {{item.echartType}}
                </span>
                <span>
                  {{dateFormat(item.createTime)}}
                </span>
              </div>
              <div class="qtPlotAnimationOutListItemTime">
                    {{item.playTime }}
                </div>
          </div>
         
        </div>
        <!-- 如果有子节点则调用组件本身形成递归 -->
        <qtTree
          class="qtTreeChildNode"
          @childSelectChange="childSelectChange"
          @selectNodeChange="selectNodeChange"
          @itemContextmenu="itemContextmenu"
          @itemDbclickmenu="itemDbclickmenu"
          @endRenaming="endRenaming"
          @treeRowMouseDown="treeRowMouseDown"
          @treeRowMouseMove="treeRowMouseMove"
          :disabledColor="disabledColor"
          :treeIndex="[...treeIndex, index]"
          :selectNodeIndex="selectNodeIndex"
          :renameNodeIndex="renameNodeIndex"
          :rename="rename"
          :childKey="childKey"
          :treeConfig="treeConfig"
          :treeLevel="treeLevel"
          :isDragging="isDragging"
          v-if="item[childKey] && item[childKey].length >0&&treeIndex.length<treeLevel"
          v-show="item.isExpand"
          v-model="item[childKey]"
        />
      </div>
    </div>
  </template>
  
  <script>
  import svgConfig from "@p/svgConfig";
  import {parseTime} from "@p/commonUtils.js"
  
  export default {
    name: "qtTree",
    props: {
      childKey: {
        type: String,
        default: () => {
          return "children";
        },
      },
      selectNodeIndex: {
        type: Array,
        default: () => {
          return [];
        },
      },
      renameNodeIndex: {
        type: Array,
        default: () => {
          return [];
        },
      },
      treeIndex: {
        type: Array,
        default: () => {
          return [];
        },
      },
      treeConfig: {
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
        default: () => {
          return [];
        },
      },
      rename: {
        type: String,
        default: () => {
          return "";
        },
      },
      disabledColor: {
        type: String,
        default: () => {
          return "#b3b1b2";
        },
      },
      isDragging: {
        type: Array,
        default: () => {
          return [];
        },
      },
      plotMapSearchKey:{
        type: String,
        default: () => {
          return "";
        },
      },
      copyValues:{
        type: Array,
        default: () => {
          return [];
        },
      },
      playControlList:{
        type: Array,
        default: () => {
          return [];
        },
      }
    },
    model: {
      prop: "value",
      event: "change",
    },
    data() {
      return {
        svgConfig,
        _rename: "",
        copyValuesItem:[]
      };
    },
    mounted() {},
    methods: {
      getIconTextStyle (type, props) {
        console.log(type,'props',props);
          let style = ''
          if (type === "playControl") {
              if (props) {
                  let pc = this.playControlList.find(item => item.value === props.playControl);
                  if (pc && pc.icon) style = pc.icon;
              }
          }
          console.log(style,'syt');
          return style;
      },
      dateFormat(val){
        return parseTime(val,'{y}-{m}-{d}')
      },
      itemContextmenu(e, item, index) {
        //树节点右键事件
        if(this.treeConfig[index.length-1]&&this.treeConfig[index.length-1].contextMenu==='none') return
        this.$emit("itemContextmenu", e, item, index);
      },
      itemDbclickmenu(e, item, index) {
        //树节点右键事件
        this.$emit("itemDbclickmenu", e, item, index);
      },
     
    
      getQtTreeItemStyle(item, index) {
        //设置选中的树节点样式
        let styleCode = "";
        if (
          [...this.treeIndex, index].join(",") === this.selectNodeIndex.join(",")
        ) {
          styleCode += "background-color:#ffe699;";
        }
        return styleCode;
      },
      selectNodeChange(index, item) {
        //树结构中选中节点改变了
        this.$emit("selectNodeChange", index, item);
      },
      expandItem(item, index) {
        //展开并选中节点
        let copyValue = JSON.parse(JSON.stringify(this.value));
        copyValue[index].isExpand = !item.isExpand;
        this.$emit("change", copyValue);
        this.selectNodeChange([...this.treeIndex, index], item);
      },
      //重命名
      isRenaming(item, index) {
        if (
          [...this.treeIndex, index].join(",") === this.renameNodeIndex.join(",")
        ) {
          return true;
        }
        return false;
      },
      //结束重命名
      endRenaming() {
        this.$emit("endRenaming", this._rename);
      },
      //树的拖动
      treeExpandRowMousedown(item, index) {
        this.$emit("treeRowMouseDown", item, [...this.treeIndex, index]);
      },
      treeRowMouseDown(item, indexs) {
        this.$emit("treeRowMouseDown", item, indexs);
      },
      treeExpandRowMousemove(item, index) {
        if (this.isDragging && this.isDragging.length > 0)
          this.$emit("treeRowMouseMove", item, [...this.treeIndex, index]);
      },
      treeRowMouseMove(item, indexs) {
        this.$emit("treeRowMouseMove", item, indexs);
      },
      itemSelectChange (flag, item, index) {//复选框状态改变事件
        let copyValue = JSON.parse(JSON.stringify(this.value))
        if (copyValue[index][this.childKey] && copyValue[index][this.childKey].length > 0) {
          copyValue[index][this.childKey] = this.childNodeAllSelect(copyValue[index][this.childKey], flag)
        }
        this.$emit('change', copyValue)
        this.$emit('childSelectChange', this.treeIndex, flag,item)
      },
      childNodeAllSelect (list, flag) {//子节点全部选中
        return list.map(item => {
          item.select = flag
          if (item[this.childKey] && item[this.childKey].length > 0) {
            item[this.childKey] = this.childNodeAllSelect(item[this.childKey], flag)
          }
          return item
        })
      },
      childSelectChange (index, flag,item) {//子节点选中状态改变
        let copyValue = JSON.parse(JSON.stringify(this.value))
        if (flag) {
          if (copyValue[index[index.length - 1]][this.childKey].filter(v => !v.select).length === 0) {
            copyValue[index[index.length - 1]].select = true
          }
        } else {
          copyValue[index[index.length - 1]].select = false
        }
        this.$emit('change', copyValue)
        this.$emit('childSelectChange', this.treeIndex, flag,item)
      },
    },
    watch: {
      rename(val) {
        this._rename = val;
      },
      plotMapSearchKey(val){
        this.copyValuesItem = JSON.parse(JSON.stringify(this.copyValues))
        this.copyValuesItem.forEach((item,index)=>{
          if(this.value){
            let data = this.value.find(r=> r.id === item.id)
            item.isExpand = data.isExpand
          }
        })
        let copyValue = JSON.parse(JSON.stringify(this.copyValuesItem));
  
        copyValue.forEach((item,index)=>{
          copyValue[index].children = copyValue[index].children.filter(r=>r.name.includes(this.plotMapSearchKey))
        })
        this.$emit("change", copyValue);
      },
    },
  };
  </script>
  
  <style lang="scss" scoped>
  .qtTree {
    .qtTreeItem {
      padding-bottom: 4px;
      .qtTreeItemContainer {
        display: grid;
        align-items: center;
    
        grid-template-columns: auto  1fr;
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
        .qtPlotAnimationOutListItemIcon{
            width: 24px;
            height: 24px;
            cursor: pointer;
            user-select: none;
            ::v-deep svg{
                width: 100%;
                height: 100%;
            }
            padding-left: 4px;
        }
        .tsbhTreeItemCheckbox {
          margin-right: 4px;
        }
        .qtPlotAnimationInTreeItemIcon{
                width: 20px;
                height: 20px;
                margin-top: 5px;
                cursor: pointer;
                user-select: none;
                :v-deep svg{
                    width: 100%;
                    height: 100%;
                }
            }
        .qtTreeItemContent{
          display: flex;
          align-items: center;
          height: 100%;
        }
        .qtTreeItemTextContent {
          display: grid;
          grid-template-columns: 2fr 3fr;
          height: 100%;
          align-items: center;
          padding-left: 4px;
          padding-right: 10px;
          .qtTreeItemText {
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            cursor: pointer;
            user-select: none;
          }
          .qtTreeItemTimeText {
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            cursor: pointer;
            user-select: none;
          }
        }
      }
      .treeExpandRowDragging:hover {
        background: #ffe699;
      }
      .qtTreeChildNode {
        margin-left: 16px;
      }
    }
  }
  </style>