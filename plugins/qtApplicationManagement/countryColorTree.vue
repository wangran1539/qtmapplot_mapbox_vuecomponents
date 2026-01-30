<template>
  <div class="qtTree">
    <div
      class="qtTreeItem"
      v-for="(item, index) in value"
      :key="index"
      :title="item.name"
    >
      <div
        class="qtTreeItemContainer"
        @click="expandItem(item, index)"
        @contextmenu.prevent="
          itemContextmenu($event, item, [...treeIndex, index])
        "
        @mousedown.prevent="treeExpandRowMousedown(item, index)"
        @mousemove.stop="treeExpandRowMousemove(item, index)"
      >
        <div class="treeExpandBtnContainer">
          <div
            class="treeExpandBtn"
            v-if="
              (item[childKey] && item[childKey].length > 0) || item.treeExpand
            "
            :style="`transform: rotate(${item.isExpand ? 225 : 135}deg);`"
          ></div>
        </div>
        <div
          :style="getQtTreeItemStyle(item, index)"
          :class="{
            qtTreeItemContent: true,
            qtTreeItemContent_active: checkPageId === item.id,
          }"
        >
          <div class="qtTreeItemTextContent">
            <span class="qtTreeItemText"> {{ item.name }} </span>
          </div>
        </div>
      </div>
      <div class="content_box" v-if="item[childKey]" v-show="item.isExpand">
        <span
          v-for="(ite, ind) in item[childKey]"
          class="blockcolor"
          :key="ind"
          :style="{
            background: ite.color,
            cursor: 'pointer',
          }"
        >
          {{ ite.name }}
        </span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "qtTree",
  props: {
    childKey: {
      type: String,
      default: () => {
        return "children";
      },
    },
    treeConfig: {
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
    selectNodeIndex: {
      type: Array,
      default: () => {
        return [];
      },
    },
    checkPageId: {
      type: String,
      default: () => {
        return "";
      },
    },
    value: {
      type: Array,
      default: () => {
        return [];
      },
    },
  },
  model: {
    prop: "value",
    event: "change",
  },
  data() {
    return {};
  },
  methods: {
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
    expandItem(item, index) {
      //展开并选中节点
      let copyValue = JSON.parse(JSON.stringify(this.value));
      copyValue[index].isExpand = !item.isExpand;
      this.$emit("change", copyValue);
      this.selectNodeChange([...this.treeIndex, index], item);
    },
    selectNodeChange(index, item) {
      //树结构中选中节点改变了
      this.$emit("selectNodeChange", index, item);
    },
    itemContextmenu(e, item, index) {
        console.log(this.treeConfig,this.treeIndex,index);
      //树节点右键事件
      if (
        this.treeConfig[index.length - 1] &&
        this.treeConfig[index.length - 1].contextMenu === "none"
      )
        return;
      this.$emit("itemContextmenu", e, item, index);
    },
    itemDbclickmenu(e, item, index) {
      //树节点右键事件
      this.$emit("itemDbclickmenu", e, item, index);
    },
    //树的拖动
    treeExpandRowMousedown(item, index) {
      this.$emit("treeRowMouseDown", item, [...this.treeIndex, index]);
    },
    treeExpandRowMousemove(item, index) {
      if (this.isDragging && this.isDragging.length > 0)
        this.$emit("treeRowMouseMove", item, [...this.treeIndex, index]);
    },
  },
  watch: {},
};
</script>

<style lang="scss" scoped>
.qtTree {
  .qtTreeItem {
    padding-bottom: 4px;
    .content_box {
      width: calc(100% - 30px);
      padding: 0 10px 0 20px;
      display: flex;
      flex-wrap: wrap;
      .blockcolor {
        border: 1px solid #000;
        padding: 2px;
        width: 19%;
        color: #fff;
        font-weight: bolder;
        text-align: center;
        overflow: hidden;
        white-space: nowrap;
        margin: 5px 10px 5px 0;
        text-overflow: ellipsis;
      }
    }
    .qtTreeItemContent {
      display: grid;
      align-items: center;
      grid-template-columns: auto 1fr;
      height: 100%;
    }
    .qtTreeItemContent_active{
      background: #def0d8;
    }
    .qtTreeItemContainer {
      display: grid;
      align-items: center;
      cursor: pointer;
      user-select: none;

      grid-template-columns: auto 1fr;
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
      .tsbhTreeItemCheckbox {
        margin-right: 4px;
      }
      .qtTreeItemTextContent {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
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
      }
    }
  }
}
</style>