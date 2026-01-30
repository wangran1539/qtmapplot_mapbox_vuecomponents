<template>
  <div class="qtMenuTabsWrapper">
    <div class="qtMenuTabs">
      <div :class="{qtMenuTabsItem:true,qtMenuTabsItemSelect:value === item.value}"
           v-for="(item,index) in tabList"
           :key="index"
           @click="qtMenuTabsItemClick(item)">
            <div class="qtMenuTabsItemIcon" v-html="svgConfig[item.icon]"></div>
            <span :class="{qtMenuTabsItemText:true,qtMenuTabsItemTextSelect:value === item.value}">{{item.name}}</span>
            <div class="qtMenuTabsLineAngleItem" v-if="value === item.value">
                <div class="qtMenuTabsLineAngleBefore" ></div>
                <div class="qtMenuTabsLineAngleAfter"></div>
            </div>
      </div>
    </div>
    <div class="qtMenuTabsLine"></div>
  </div>

</template>

<script>
import svgConfig from '@p/svgConfig'

export default {
  name: 'qtMenuTabs',
  props: {
    tabList: { type: Array, default: (() => { return [] })},
    value: { type: String, default: (() => { return "" }) },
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
    qtMenuTabsItemClick (item) {
      this.$emit('change', item.value)
    },
  }
}
</script>

<style lang="scss" scoped>
.qtMenuTabs {
    display: flex;
    margin:10px 10px 0 10px ;
    grid-gap: 15px;
    .qtMenuTabsItem {
        cursor: pointer;
        user-select: none;
        display: flex;
        flex-direction: column;
        align-items: center;
        position: relative;
        .qtMenuTabsItemIcon{
            width: 34px;
            height: 34px;
        }
        .qtMenuTabsItemText{
            font-size: 14px;
            color: #8d9eb5;
        }
        .qtMenuTabsItemTextSelect{
            color: #000;
            font-weight: 600;
        }
        .qtMenuTabsLineAngleItem {
            position: absolute;
            top: calc(100% + 10px);
            left: calc(50% - 8px);
            z-index: 1;
            .qtMenuTabsLineAngleBefore,
            .qtMenuTabsLineAngleAfter {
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
            .qtMenuTabsLineAngleAfter {
                    top: -15px;
                    border-color: transparent transparent #f3f3f3 transparent;
            }
        }
    }
    
    .qtMenuTabsItemSelect::before {
        content: "";
        width: 100%;
        height: 2px;
        background: #f3f3f3;
        position: absolute;
        bottom: -2px;
        left: 0;
    }
}
.qtMenuTabsLine{
    border-top: 1px solid #848484;
    margin-top: 10px;
    position: relative;
}

</style>