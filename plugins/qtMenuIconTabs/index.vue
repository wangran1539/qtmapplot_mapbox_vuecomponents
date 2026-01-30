<template>
    <div class="qtPlotTabsWrapper">
        <div class="qtPlotTabs">
            <div :class="{qtPlotTabsItem:true,qtPlotTabsItemSelect:value === index}"
                v-for="(item,index) in tabList"
                :key="index"
                @click="qtPlotTabsItemClick(index)">
                <div class="qtPlotTabsItemIcon" v-html="svgConfig[item.icon]"></div>
                <span class="qtPlotTabsItemText">{{item.name}}</span>
            </div>
        </div>
        <div class="lineWithAngleTop">
            <div class="lineWithAngleTopBefor" :style="{left:30+value*71+'px'}"></div>
            <div class="lineWithAngleTopAfter" :style="{left:30+value*71+'px'}"></div>
        </div>
    </div>

</template>

<script>
import svgConfig from '@p/svgConfig'

export default {
  name: 'qtPlotTabs',
  props: {
    tabList: { type: Array, default: (() => { return [] })},
    value: { type: Number, default: (() => { return 0 }) },
    skipCondition: { default: (() => { return null })
    }
  },
  model: {
    prop: "value",
    event: "change",
  },
  data () {
    return {
      svgConfig
    }
  },
  methods: {
    qtPlotTabsItemClick (index) {
      if (this.skipCondition && index === this.skipCondition.index & !this.skipCondition.isSkip) {
        this.$message.warning(this.skipCondition.msg)
        return
      }
      this.$emit('change', index)
    },
  }
}
</script>

<style lang="scss" scoped>
.qtPlotTabs {
    display: flex;
    margin:10px 10px 0 10px ;
    grid-gap: 15px;
    .qtPlotTabsItem {
        cursor: pointer;
        user-select: none;
        display: flex;
        flex-direction: column;
        align-items: center;
        .qtPlotTabsItemIcon{
            width: 34px;
            height: 34px;
        }
        .qtPlotTabsItemText{
            font-size: 14px;
            color: #8d9eb5;
        }

    }
    .qtPlotTabsItemSelect::before {
        content: "";
        width: 100%;
        height: 2px;
        background: #f3f3f3;
        position: absolute;
        bottom: -2px;
        left: 0;
    }
}
.lineWithAngleTop {
  border-top: 1px solid #848484;
  margin-top: 10px;
  position: relative;
  .qtPlotTabsSelectTabName {
    position: relative;
    display: inline-block;
    margin: 4px 0;
    font-weight: 600;
  }
  .lineWithAngleTopBefor,
  .lineWithAngleTopAfter {
    content: "";
    display: block;
    border-width: 8px;
    position: absolute;
    top: -16px;
    border-style: solid dashed dashed solid;
    border-color: transparent transparent #848484 transparent;
    font-size: 0;
    line-height: 0;
  }
  .lineWithAngleTopAfter {
    border-width: 8px;
    top: -15px;
    border-color: transparent transparent #f3f3f3 transparent;
  }
}
</style>