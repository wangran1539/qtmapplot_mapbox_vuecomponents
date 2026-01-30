<template>
  <div class="tsbhTree">
    <div class="tsbhTreeItem"
         v-for="(item,index) in value"
         :key="index"
         :title="item.name">
      <div class="tsbhTreeItemContainer"
           @click="item[childKey] && item[childKey].length > 0  || item.childPlot && item.childPlot.length > 0 ? expandItem(item,index) : null "
           :style="`padding-left:${[...treeIndex].length *10+5}px;width:cala(100% - ${[...treeIndex].length *10+5})px;background-color:${[...treeIndex].length ==0? '#c5d5e4': '#dfe1ed'};font-weight:${[...treeIndex].length ==0? 'bold': 'none'}`">
        <span class="tsbhTreeItemText">
          {{ item.name }}
          <!-- {{[...treeIndex,index]}} -->
        </span>
        <div class="tsbhTreeItemAllow">
          <tsbhButtonAllow :rotateDeg="item.isExpand ? 0 : -90"
                           v-if="item[childKey] && item[childKey].length > 0  || item.childPlot && item.childPlot.length > 0 " />
        </div>
      </div>
      <div class="tsbhPlotListRowContent"
           v-if="item.childPlot && item.isExpand && item.childPlot.length > 0 && item.id == showPointListId ">
        <div class="plot"
             :class="{labelListSelectItem:labelListSelectIndex === ind}"
             v-for="(ite,ind) in item.childPlot"
             @click="labelListItemClick(ite,ind)"
             :key="ind">
          <span v-html="ite.html"
                class="icon"></span>
        </div>
      </div>
      <plotTree :value="item[childKey]"
                v-show="item.isExpand"
                @checkLabelPoint="checkLabelPoint"
                @selectNodeChange="selectNodeChange"
                :treeIndex="[...treeIndex,index]"
                v-if="item[childKey] && item[childKey].length>0"></plotTree>
    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {
  name: 'plotTree',
  props: {
    value: {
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
    childKey: {
      type: String,
    },
  },
  model: {
    prop: "value",
    event: "change",
  },
  data () {
    return {
      svgConfig,
      labelListSelectIndex: null,
      showPointListId: null,
      selectItem: {}
    }
  },
  methods: {
    // 列表点击
    expandItem (item, index, flag) {
      item.isExpand = !item.isExpand
      if (this.selectItem.id && item.id && this.selectItem.id != item.id) {
        this.selectItem.isExpand = false
      }
      this.selectNodeChange([...this.treeIndex, index], item)
      // 默认只可展示一个标号集
      this.showPointListId = item.id
      this.selectItem = item
    },
    // 传递标号事件
    checkLabelPoint (val) {
      this.$emit('checkLabelPoint', val)
    },
    // 选中标号事件
    labelListItemClick (item, index) {
      this.labelListSelectIndex = index
      this.checkLabelPoint(item)
    },
    selectNodeChange (val, item) {
      this.$emit('selectNodeChange', val, item)
    }
  },
  watch: {
    // 监听树数据
    value: {
      handler (val) {
        this.value = val
      },
      deep: true
    }
  }
}
</script>

<style lang="scss" scoped>
.tsbhTree {
  font-size: 15px;
  .tsbhTreeItemContainer {
    border-top: 1px solid #3b6585;
    cursor: pointer;
    user-select: none;
    .tsbhTreeItemAllow {
      cursor: pointer;
      display: inline-block;
      user-select: none;
      width: 10px;
      height: 10px;
      min-width: 10px;
      min-height: 10px;
      margin-right: 4px;
    }
  }
  .tsbhPlotListRowContent {
    height: auto;
    width: 367px;
    // overflow-y: scroll;
    scrollbar-color: #c4c4c4 #dadada;
    scrollbar-width: thin;
    -ms-overflow-style: none;
    display: flex;
    flex-wrap: wrap;
    border: 1px solid #737373;
    border-bottom: none;
    box-sizing: border-box;
    &::-webkit-scrollbar {
      background-color: #dadada;
      width: 8px;
      height: 2px;
    }
    &::-webkit-scrollbar-thumb {
      background: #c4c4c4;
    }
    .plot {
      width: 50px;
      height: 50px;
      border-bottom: 1px solid #737373;
      border-right: 1px solid #737373;
      cursor: pointer;
      user-select: none;
      .icon {
        width: 30px;
        height: 30px;
        display: inline-block;
        font-size: 15px;
        margin: 10px;
      }
    }
    .labelListSelectItem {
      background: #ffe699;
      width: 52px;
      height: 52px;
      border: solid 2px red;
      margin: -1px 0 0 -1px;
      box-sizing: border-box;
    }
  }
}
</style>