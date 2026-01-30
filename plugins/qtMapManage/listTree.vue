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
        @click="expandItem($event, item, index)"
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
        <!-- :style="getQtTreeItemStyle(item, index)" -->
        <div
          :class="{
            qtTreeItemContent: true,
            treeExpandRowSelect: qtPlotManageTreeSelectIds.includes(item.id),
          }"
        >
          <div class="qtTreeItemTextContent" :ref="'nameInput' + item.id">
            <span
              class="qtTreeItemText"
            >
            {{ item.name }}
            </span>
          </div>
        </div>
      </div>

      <div class="content_box" v-if="item[childKey]" v-show="item.isExpand">
        <listTree
          v-model="item[childKey]"
          @itemContextmenu="itemContextmenu"
          :treeIndex="[...treeIndex, index]"
          @selectNodeChange="selectNodeChange"
          :selectNodeIndex="selectNodeIndex"
          @treeRowMouseDown="treeRowMouseDown"
          :reNameId="reNameId"
          @treeRowMouseMove="treeRowMouseMove"
          :controls="controls"
          :qtPlotManageTreeSelectIds="qtPlotManageTreeSelectIds"
        />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "listTree",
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
    // checkPageId: {
    //   type: String,
    //   default: () => {
    //     return "";
    //   },
    // },
    value: {
      type: Array,
      default: () => {
        return [];
      },
    },
    qtPlotManageTreeSelectIds: {
      type: Array,
      default: () => {
        return [];
      },
    },
    controls: {
      type: Object,
      default: () => {
        return {
          expandIds: [],
          lockIds: [],
          treeNodeShowIds: [],
        };
      },
    },
    reNameId: {
      type: String,
      default: () => {
        return "";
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
  created() {
  },
  methods: {
    getDomById(id) {
      if (this.$refs["nameInput" + this.reNameId]) {
        this.resetName(
          undefined,
          this.$refs["nameInput" + this.reNameId][0],
          true
        );
      }
    },
    resetName(event, dom, isShowOldName, item) {
      if (event) event.preventDefault();
      // //获取div的文本
      let oldHtml = dom.innerText;
      //创建input输入框并赋予属性值
      dom.innerHTML = "";
      let newInput = document.createElement("input");
      newInput.type = "text";
      isShowOldName ? (newInput.value = oldHtml) : (newInput.value = "");
      newInput.style.fontSize = "16px";
      newInput.style.padding = "5px";
      newInput.style.outline = "none";
      newInput.style.boxSizing = "border-box";
      newInput.style.width = "100%";
      // //将input置入div中
      dom.appendChild(newInput);
      newInput.focus();
      document.addEventListener("keydown", keyDownMethod);
      // //input失焦事件
      newInput.onblur = function () {
        document.removeEventListener("keydown", keyDownMethod);
        if (newInput.value !== "") {
          dom.innerHTML = newInput.value ;
        } else {
          dom.innerHTML = oldHtml;
        }
      };
      function keyDownMethod(event) {
        if (event.code === "Enter") {
          newInput.blur();
        } else if (event.code === "Escape") {
          newInput.blur();
        }
      }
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
    expandItem($event, item, index) {
      //展开并选中节点
      let copyValue = JSON.parse(JSON.stringify(this.value));
      copyValue[index].isExpand = !item.isExpand;
      this.$emit("change", copyValue);
      this.selectNodeChange(
        $event,
        [...this.treeIndex, index],
        item,
        this.treeIndex,
        this.value
      );
    },
    selectNodeChange($event, index, item) {
      //树结构中选中节点改变了
      this.$emit(
        "selectNodeChange",
        $event,
        index,
        item,
        this.treeIndex,
        this.value
      );
    },
    itemContextmenu(e, item, index) {
      e.preventDefault()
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
      if ([...this.treeIndex, index].length > 1) {
        this.$emit("treeRowMouseDown", item, [...this.treeIndex, index]);
      }
    },
    treeRowMouseDown(item, indexs) {
      this.$emit("treeRowMouseDown", item, indexs);
    },
    treeExpandRowMousemove(item, index) {
      if (this.isDragging && this.isDragging.length > 0)
        if ([...this.treeIndex, index].length > 1) {
          this.$emit("treeRowMouseMove", item, [...this.treeIndex, index]);
        }
    },
    treeRowMouseMove(item, indexs, isMoveToChildren) {
      this.$emit("treeRowMouseMove", item, indexs, isMoveToChildren);
    },
  },
  watch: {
    reNameId(val) {
      this.getDomById();
    },
  },
};
</script>

<style lang="scss" scoped>
.treeExpandRowSelect {
  background: #ffe699;
}
.qtTree {
  width: 100%;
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
    .qtTreeItemContent_active {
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