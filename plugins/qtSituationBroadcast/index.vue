<template>
  <div class="qtSituationBroadcast">
    <div class="qtBroadcastHeader">
      <div class="qtBroadcastHeaderTitle">
        态势演播
      </div>
    </div>
    <div class="qtBroadcastContainer">
      <div class="qtPlotTabs">
        <div :class="{qtPlotTabsItem:true,qtPlotTabsItemSelect:qtPlotTabsSelectTabIndex === index}"
             v-for="(item,index) in qtPlotTabList"
             :key="index"
             @click="qtPlotTabsItemClick(index)">
          <span v-html="item.icon"></span>
        </div>
      </div>
      <div class="lineWithAngleTop">
        <span class="qtPlotTabsSelectTabName"
              :style="{left:(qtPlotTabsSelectTabIndex===0?0:qtPlotTabsSelectTabIndex===1?56:qtPlotTabsSelectTabIndex===2?90:130)+'px'}">{{qtPlotTabList[qtPlotTabsSelectTabIndex].name}}</span>
        <div class="lineWithAngleTopBefor"
             :style="{left:20+qtPlotTabsSelectTabIndex*50+'px'}"></div>
        <div class="lineWithAngleTopAfter"
             :style="{left:20+qtPlotTabsSelectTabIndex*50+'px'}"></div>
      </div>
      <qtSituationBroadcastPlan ref="qtSituationBroadcastPlan"
                                v-show="qtPlotTabsSelectTabIndex ===0 "
                                :http="http"
                                :baseUrl="baseUrl" />

    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {
  name: 'qtSituationBroadcast',
  props: ['http', 'baseUrl'],
  data () {
    return {
      svgConfig,
      qtPlotTabsSelectTabIndex: 0,//面板中当前选中的tab
      qtPlotTabList: [{
        name: '演播计划', icon: svgConfig.qtbroadcastPlanTab
      }],
    }
  },
  components: {
  },
  methods: {
  },
  watch: {
  }
}
</script>

<style lang="scss" scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
.qtSituationBroadcast {
  display: flex;
  flex-direction: column;
  width: 380px;
  .qtBroadcastHeader {
    width: 100%;
    background: #f3f3f3;
    padding: 30px 10px 10px 10px;
    .qtBroadcastHeaderTitle {
      font-size: 24px;
      font-weight: 600;
      color: #1c1c1c;
    }
  }
  .qtBroadcastContainer {
    width: 100%;
    background: #f3f3f3;
    padding: 0 10px 10px 10px;
    flex: 1;
    display: flex;
    flex-direction: column;
    .tsbhPlotControlList {
      padding: 0 8px;
      margin-top: 6px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      .tsbhPlotControlItem {
        width: 44px;
        cursor: pointer;
        user-select: none;
        position: relative;
        border: 1px solid transparent;
        &:hover .tsbhPlotControlChildList {
          display: block;
        }
        &:hover {
          border: 1px solid #0d5da4;
        }
        .tsbhPlotControlItemIcon {
          width: 100%;
        }
        .tsbhPlotControlItemTitle {
          width: 100%;
          font-size: 12px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          text-align: center;
          padding-right: 6px;
          .tsbhPlotControlItemTitleAllow {
            position: absolute;
            right: 0;
            bottom: 2px;
          }
        }
        .tsbhPlotControlChildList {
          width: 100px;
          left: -1px;
          position: absolute;
          background: #fff;
          z-index: 6;
          border: 1px solid #0d5da4;
          display: none;
        }
      }
    }
    .qtPlotTabs {
      display: flex;
      .qtPlotTabsItem {
        font-size: 14px;
        width: 34px;
        height: 34px;
        margin-right: 10px;
        cursor: pointer;
        user-select: none;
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
    }
    .qtPlotTabsSelectTabName {
      position: relative;
      display: block;
      font-weight: 600;
      margin: 4px 0;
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
}
</style>