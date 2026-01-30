<template>
  <div class="qtTreeLazySelectWrapper">
    <div
      class="qtTreeLazySelect"
      @click="toggleSelectListOpen"
      @mousedown="toggleIsOpened"
    >
      {{ fixLabel ? fixLabel : this.findSelectLabel(treeData) }}
    </div>
    <div class="qtTreeLazySelectAllow"></div>
    <div class="qtTreeList" v-show="isOpen">
      <qtTreeLazySelectItemTree
        v-for="(item, index) in treeData"
        :key="index"
        :treeZ="0"
        :value="value"
        @qtTreeLazySelectItemTreeClick="qtTreeLazySelectItemTreeClick"
        :item="item"
        :defaultProps="defaultProps"
      />
    </div>
    <input
      type="text"
      class="tsbhSelectContainerHideInput"
      @blur="closeSelectList"
      ref="tsbhSelectContainerRef"
    />
  </div>
</template>

<script>
import qtTreeLazySelectItemTree from "./itemTree.vue";
export default {
  name: "qtTreeLazySelect",
  //   props: ["value", "fixLabel", "treeData"],
  props: {
    value: {},
    fixLabel: {},
    treeData: {
      type: Array,
      default: () => {
        return [];
      },
    },
    defaultProps: {
      default: () => {
        return {
          label: "label",
          value: "value",
        };
      },
    },
  },
  model: {
    prop: "value",
    event: "change",
  },
  components: {
    qtTreeLazySelectItemTree,
  },
  data() {
    return {
      isOpen: false,
      isOpened: false,
    };
  },
  methods: {
    findSelectLabel(data) {
      //   if (data[this.defaultProps.value] === this.value) {
      //     return data[this.defaultProps.label];
      //   } else {
      //     if (data.children) {
      //       let returnLabel = false;
      //       for (let i = 0; i < data.children.length; i++) {
      //         const itemFindSelectLabel = this.findSelectLabel(data.children[i]);
      //         if (itemFindSelectLabel) {
      //           returnLabel = itemFindSelectLabel;
      //         }
      //       }
      //       if (returnLabel) return returnLabel;
      //     }
      //   }
      for (let i = 0; i < data.length; i++) {
        if (data[i][this.defaultProps.value] === this.value) {
          return data[i][this.defaultProps.label];
        } else {
            if (data[i].children) {
            let returnLabel = false;
            for (let j = 0; j < data[i].children.length; j++) {
              const itemFindSelectLabel = this.findSelectLabel(data[i].children[j]);
              if (itemFindSelectLabel) {
                returnLabel = itemFindSelectLabel;
                break;
              }
            }
            if (returnLabel) return returnLabel;
          }
        }
      }
    },
    qtTreeLazySelectItemTreeClick(item) {
      this.$emit("change", item[this.defaultProps.value]);
      this.$emit("lazyLoad", item);
    },
    closeSelectList() {
      //   this.isOpen = false;
    },
    toggleSelectListOpen() {
      if (!this.isOpened) {
        //判断下拉状态为关闭时打开，防止重复打开
        this.isOpen = true;
        this.$refs.tsbhSelectContainerRef.focus();
      }
    },
    toggleIsOpened() {
      //鼠标落下时记录当前的下拉状态
      this.isOpened = this.isOpen;
    },
  },
};
</script>

<style lang="scss" scoped>
.qtTreeLazySelectWrapper {
  border: 1px solid #8e8e8e;
  border-radius: 6px;
  background: #fff;
  width: 100%;
  height: 100%;
  position: relative;
  box-sizing: border-box;
  position: relative;
  .qtTreeLazySelect {
    height: 100%;
    padding-left: 18px;
    display: flex;
    align-items: center;
    cursor: pointer;
    user-select: none;
  }
  .qtTreeList {
    position: absolute;
    top: 92%;
    left: -1px;
    z-index: 8;
    padding: 4px 0;
    background: #fff;
    width: calc(100% + 2px);
    border: 1px solid #8e8e8e;
    border-radius: 0 0 6px 6px;
    border-top: 0;
    box-sizing: border-box;
  }
  .tsbhSelectContainerHideInput {
    width: 0;
    height: 0;
    position: absolute;
    border: 0;
    outline: none;
    right: 0;
    box-sizing: border-box;
    z-index: -100;
  }
  .qtTreeLazySelectAllow {
    box-sizing: unset;
    width: 6px;
    height: 6px;
    border-top: 1px solid #000;
    border-left: 1px solid #000;
    transition: all 0.4s;
    position: absolute;
    right: 8px;
    top: calc(50% - 6px);
    transform: rotate(225deg);
    cursor: pointer;
    user-select: none;
  }
}
</style>