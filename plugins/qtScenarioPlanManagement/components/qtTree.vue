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
        @click="expandItem(item, index)"
        @contextmenu.prevent="itemContextmenu($event, item, [...treeIndex, index])"
        @dblclick.prevent="itemDbclickmenu($event, item, [...treeIndex, index])"
      >
        <!-- 树节点箭头 -->
        <div class="treeExpandBtnContainer">
          <div
            class="treeExpandBtn"
            v-if="item[childKey] && item[childKey].length > 0 &&treeLevel!==treeIndex.length"
            :style="`transform: rotate(${ExpandBtnShow(item)}deg);`"
          ></div>
        </div>
         <!-- 树节点复选框 -->
        <tsbhCheckbox class="tsbhTreeItemCheckbox"
                      v-model="item.select"
                      @change="itemSelectChange($event,item,index)"
                      v-if="treeConfig[treeIndex.length] && treeConfig[treeIndex.length].checkbox" />
        <div class="qtTreeItemContentContainer" :style="getQtTreeItemStyle(item, index)">
          <span class="qtTreeItemText">
            {{ item.name }}
          </span>
          <span v-if="item.createTime">
               {{dateFormat(item.createTime)}}
          </span>
        </div>
      </div>
      <!-- 如果有子节点则调用组件本身形成递归 -->
      <qtTree
        class="qtTreeChildNode"
        @selectNodeChange="selectNodeChange"
        @itemContextmenu="itemContextmenu"
        @itemDbclickmenu="itemDbclickmenu"
        @getChooseItemList="getChooseItemList"
        @childSelectChange="childSelectChange"
        :treeIndex="[...treeIndex, index]"
        :selectNodeIndex="selectNodeIndex"
        :childKey="childKey"
        :treeConfig="treeConfig"
        :treeLevel="treeLevel"
        v-if="item[childKey] && item[childKey].length >0&&treeIndex.length<treeLevel"
        v-show="form==='scenarioManagement' ? !item.isExpand : item.isExpand"
        v-model="item[childKey]"
      />
    </div>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import {parseTime} from "@p/commonUtils.js"
import Enum from "@p/js/qtSimuationBroadcastEnum";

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
    form: {
        type: String,
        default: (() => {
            return ""
        })
    },
  },
  model: {
    prop: "value",
    event: "change",
  },
  data() {
    return {
      svgConfig,
      Enum,
      copyValuesItem:[],
      isMoreChoose:false,
      activeChooseList:[],
      chooseItemList:[]
    };
  },
  mounted() {
    document.addEventListener("keydown", (event) => {
      if (event.ctrlKey) {
        this.isMoreChoose = true;
      }
    });
    document.addEventListener("keyup", (event) => {
      if (!event.ctrlKey) {
        this.isMoreChoose = false;
      }
    });

  },
  methods: {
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
        [...this.treeIndex, index].join(",") === this.selectNodeIndex.join(",") || this.activeChooseList.indexOf(item.id) !== -1
      ) {
        styleCode += "background-color:#ffe699;";
      }
      return styleCode;
    },
    selectNodeChange(index, item) {
      //树结构中选中节点改变了
      this.$emit("selectNodeChange", index, item);
    },
    getChooseItemList(list){
      this.$emit("getChooseItemList",list)
    },
    expandItem(item, index) {
      if (this.isMoreChoose) {
      } else {
        this.activeChooseList = [];
        this.chooseItemList = [];
        this.$emit("getChooseItemList",this.chooseItemList)
      }
      //展开并选中节点
      let copyValue = JSON.parse(JSON.stringify(this.value));
      copyValue[index].isExpand = !item.isExpand;
      this.$emit("change", copyValue);
      if(item.type){
        this.activeChooseList.push(item.id)
        this.chooseItemList.push(item)
        this.$emit("getChooseItemList",this.chooseItemList)
      }
      this.selectNodeChange([...this.treeIndex, index], item);
    },
    childSelectChange (index, flag) {//子节点选中状态改变
        let copyValue = JSON.parse(JSON.stringify(this.value))
        if (flag) {
            if (copyValue[index[index.length - 1]][this.childKey].filter(v => !v.select).length === 0) {
                copyValue[index[index.length - 1]].select = true
            }
        } else {
            copyValue[index[index.length - 1]].select = false
        }
        this.$emit('change', copyValue)
        this.$emit('childSelectChange', this.treeIndex, flag)
    },
    itemSelectChange (flag, item, index) {//复选框状态改变事件
        let copyValue = JSON.parse(JSON.stringify(this.value))
        if (copyValue[index][this.childKey] && copyValue[index][this.childKey].length > 0) {
            copyValue[index][this.childKey] = this.childNodeAllSelect(copyValue[index][this.childKey], flag)
        }
        this.$emit('change', copyValue)
        this.$emit('childSelectChange', this.treeIndex, flag)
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
    ExpandBtnShow(item){
        if(this.form === 'scenarioManagement' ){
            return !item.isExpand ? 225 : 135
        }else{
            return item.isExpand ? 225 : 135
        }
    }

  },
  watch: {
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
        display: flex;
        align-items: center;
    //   display: grid;
    //   grid-template-columns: auto  1fr;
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
      .tsbhTreeItemCheckbox{
        margin-right: 4px;
      }
      .qtTreeItemContentContainer {
        display: grid;
        grid-template-columns: 1fr auto;
        height: 100%;
        align-items: center;
        padding-left: 4px;
        padding-right: 10px;
        flex: 1;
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
    .qtTreeChildNode {
      margin-left: 16px;
    }
  }
}
</style>