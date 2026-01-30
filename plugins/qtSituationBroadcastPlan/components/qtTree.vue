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
            v-if="item[childKey] && item[childKey].length > 0"
            :style="`transform: rotate(${item.isExpand ? 225 : 135}deg);`"
          ></div>
        </div>
        <div class="qtTreeItemContentContainer" :style="getQtTreeItemStyle(item, index)">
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
          <!-- 节点尾部标志 -->
          <div class="qtTreeItemFlagsContainer">
            <!-- 切换控制图标 -->
            <div class="layoutContainer">
              <div
                v-html="getSwitchIconStyle(item.type, item.props)"
                v-if="getSwitchIconStyle(item.type, item.props)"
                class="treeItemFlagIcon"
              ></div>
            </div>
            <!-- 切换时长 -->
            <div class="layoutContainer" style="justify-self: start">
              <span
                v-if="item.props && item.type === 0 && item.props.switchTime"
                class="qtTreeItemTimeText"
              >
                {{ Number(item.props.switchTime / 1000).toFixed(1) }}
              </span>
            </div>
            <!--播放控制图标-->
            <div class="layoutContainer">
              <div
                v-html="getPlayControlIconStyle(item.type, item.props)"
                v-if="getPlayControlIconStyle(item.type, item.props)"
                class="treeItemFlagIcon"
              ></div>
            </div>
          </div>
        </div>
      </div>
      <!-- 如果有子节点则调用组件本身形成递归 -->
      <qtTree
        class="qtTreeChildNode"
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
        :isDragging="isDragging"
        v-if="item[childKey] && item[childKey].length > 0"
        v-show="item.isExpand"
        v-model="item[childKey]"
      />
    </div>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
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
  },
  model: {
    prop: "value",
    event: "change",
  },
  data() {
    return {
      svgConfig,
      Enum,
      _rename: "",
    };
  },
  mounted() {},
  methods: {
    itemContextmenu(e, item, index) {
      //树节点右键事件
      this.$emit("itemContextmenu", e, item, index);
    },
    itemDbclickmenu(e, item, index) {
      //树节点右键事件
      this.$emit("itemDbclickmenu", e, item, index);
    },
    /**
     * type 1阶段 2动画
     * props 其他属性
     * 播放控制图标
     */
    getPlayControlIconStyle(type, props) {
      if (type === 0) {
        let styleIcon = "";
        if (props) {
          let pc = Enum.playControlList.find(
            (item) => item.value === props.switchControll
          );
          if (pc && pc.icon) styleIcon = pc.icon;
        }
        return styleIcon;
      } else {
        return "";
      }
    },
    //切换控制图标
    getSwitchIconStyle(type, props) {
      if (type === 0) {
        let styleIcon = "";
        if (props) {
          let pc = Enum.switchMoldeList.find(
            (item) => item.value === props.switchMode
          );
          if (pc && pc.icon) styleIcon = pc.icon;
        }
        return styleIcon;
      } else {
        return "";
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
  },
  watch: {
    rename(val) {
      this._rename = val;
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
      // padding-left: 4px;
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
      .qtTreeItemContentContainer {
        display: grid;
        grid-template-columns: 1fr auto;
        height: 100%;
        align-items: center;
        padding-left: 4px;
        .qtTreeItemText {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          cursor: pointer;
          user-select: none;
        }
        .qtTreeItemFlagsContainer {
          width: 120px;
          display: grid;
          grid-gap: 4px;
          grid-template-columns: 1fr 1fr 1fr;
          .layoutContainer {
            justify-self: center;
            align-self: center;
          }
          .treeItemFlagIcon {
            width: 20px;
            height: 20px;
            min-width: 20px;
            min-height: 20px;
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