<template>
  <div class="qtTreeLazySelectItemTree">
    
     <div
        :class="{
          qtTreeLazySelectItemLabel: true,
          qtTreeLazySelectItemLabelSelect: value === item[defaultProps.value] && treeZ != 0,
        }"
        @mousedown="qtTreeLazySelectItemTreeClick(item, treeZ)"
      >
       <div class="qtTreeLazySelectItemAllow" :style="`transform: rotate(${item.isExpand?225:135}deg);`"></div>
        <span>{{ item[defaultProps.label] }}</span>
      </div>
    <div
      class="qtTreeLazySelectItemContent"
      v-for="(citem, cindex) in item.children"
      :key="cindex"
      v-show="item.isExpand"
    >
      <qtTreeLazySelectItemTree
        :treeZ="treeZ + 1"
        :value="value"
        @qtTreeLazySelectItemTreeClick="qtTreeLazySelectItemTreeClick"
        class="qtTreeLazySelectItemTreeChildren"
        :item="citem"
        :defaultProps="defaultProps"
      />
    </div>
  </div>
</template>

<script>
export default {
  name: "qtTreeLazySelectItemTree",
  props: ["item", "value", "treeZ", "showLabel","defaultProps"],
  methods: {
    qtTreeLazySelectItemTreeClick(item, z) {
      let copyValue = JSON.parse(JSON.stringify(item))
      copyValue.isExpand = !item.isExpand
      this.$emit('change', copyValue);
      this.$emit("qtTreeLazySelectItemTreeClick", item, z);
    },
  },
};
</script>

<style lang="scss" scoped>
.qtTreeLazySelectItemTree {
    .qtTreeLazySelectItemLabel {
      margin: 2px;
      padding: 2px 0;
      cursor: pointer;
      user-select: none;
      display: flex;
      align-items: center;
      &:hover {
        background: #ffe699;
      }
      .qtTreeLazySelectItemAllow{
          box-sizing: unset;
          width: 6px;
          height: 6px;
          border-top: 1px solid #000;
          border-left: 1px solid #000;
          transition: all 0.4s;
          transform: rotate(135deg);
          cursor: pointer;
          user-select: none;
          margin-right: 4px;
      }
    }
  .qtTreeLazySelectItemContent {
    
    .qtTreeLazySelectItemLabelSelect {
      color: #125e9e;
      font-weight: bold;
      position: relative;
      &::after {
        content: "";
        border-top: 1px solid #125e9e;
        border-left: 1px solid #125e9e;
        width: 5px;
        height: 10px;
        position: absolute;
        right: 8px;
        transform: rotate(225deg);
      }
    }
    .qtTreeLazySelectItemTreeChildren {
      padding: 0px 0 0px 14px;
      position: relative;
      // &::after{
      //     content: '';
      //     position: absolute;
      //     width: 1px;
      //     height: 100%;
      //     background: #d5d5d5;
      //     left: 8px;
      //     top: -10px;
      // }
      // &::before{
      //     content: '';
      //     position: absolute;
      //     background: #d5d5d5;
      //     width: 18px;
      //     height: 1px;
      //     left: 9px;
      //     top: 10px;
      // }
    //   &:nth-child(2) {
    //     margin-top: 10px;
    //   }
    }
  }
}
</style>