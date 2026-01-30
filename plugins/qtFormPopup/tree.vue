<template>
  <!-- 地图数据 -->
  <ul class="qtTree">
    <li
      class="qtTreeLi"
      v-for="(node, index) in treeData"
      :key="index"
      :style="
        node.children ? 'margin-left:10px' : 'margin-left:15px !important'
      "
    >
      <div
        :class="{
          qtTreeLiNameActive: checkVal.id == node.id,
          qtTreeLiName: true,
        }"
      >
        <div
          class="qtSelectBtn"
          v-show="node.children"
          :style="`transform: rotate(${node.open ? -135 : -225}deg);`"
          @click="toggle(node)"
        ></div>
        <div
          :class="'qtTreeLiNameText'"
          @click="toggle(node)"
          @contextmenu.prevent="itemContextmenu($event, node, index)"
        >
          <span :class="'qtTreeLiNameTextL'" :title="node.name">
            {{ node.name }}
          </span>
        </div>
      </div>
      <div v-if="node.children && node.open">
        <tree
          :treeData="node.children"
          @nodeClick="nodeClick"
          @contextmenu="contextmenu"
        />
      </div>
    </li>
  </ul>
</template>
   
<script>
export default {
  props: ["http", "baseUrl", "treeData", "isShowLevel"],
  props: {
    http: {
      type: Function,
      default: () => {
        return function () {};
      },
    },
    baseUrl: {
      type: Object,
      default: () => {
        return {};
      },
    },
    treeData: {
      type: Array,
      default: () => {
        return [];
      },
    },
  },
  name: "tree",
  data() {
    return {
      checkVal: {},
    };
  },
  watch: {
    checkIdList(val) {
      console.log(val);
      if (val.length === 0) {
        this.treeData.forEach((item) => {
          item.isCheck = false;
          if (item.children) {
            item.children.forEach((j) => {
              j.isCheck = false;
            });
          }
        });
      } else {
        val.forEach((i) => {
          this.treeData.forEach((item) => {
            if (item.id === i) {
              item.isCheck = true;
            } else {
              if (item.children) {
                item.children.forEach((j) => {
                  if (j.id === i) {
                    j.isCheck = true;
                  }
                });
              }
            }
          });
        });
      }
    },
  },
  mounted() {},
  methods: {
    toggle(node) {
      this.$set(node, "open", !node.open);
      this.$emit("nodeClick", node);
      this.checkVal = node;
    },
    nodeClick(node) {
      this.checkVal = node;
      this.$emit("nodeClick", node);
    },
    itemContextmenu(e, item, index) {
      this.$emit("contextmenu", {
        e: e,
        item: item,
        index: index,
        listIndex: 0,
      });
    },
    contextmenu(val) {
      this.$emit("contextmenu", val);
    },
  },
  beforeDestroy() {},
};
</script>
  
<style lang="scss" scoped>
.qtTree {
  list-style-type: none;
  user-select: none;
  padding: 5px 0;
  margin: 0;

  .qtTreeLi {
    width: calc(100% - 20px);
    cursor: pointer;

    .qtTreeLiName {
      width: 100%;
      height: 25px;
      display: flex;
      align-items: center;
      font-size: 12px;
      padding: 0 5px;
      .qtSelectBtn {
        box-sizing: unset;
        width: 4.5px;
        height: 4px;
        border-top: 1px solid #000;
        border-left: 1px solid #000;
        transition: all 0.4s;
        cursor: pointer;
        user-select: none;
        margin-right: 10px;
      }

      .qtTreeLiNameText {
        width: 100%;
        height: 100%;
        font-weight: 400;
        line-height: 25px;
      }

      .qtTreeLiNameTextL {
        // float: left;
        width: 100px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        display: inline-block;
      }
    }

    .qtTreeLiName:hover,
    .qtTreeLiNameActive {
      background-color: #ffe699;
    }
  }
}
</style>