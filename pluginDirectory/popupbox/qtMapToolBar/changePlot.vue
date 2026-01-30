<template>
  <div class="mapStyleSwitchWrapper">
    <lrLineTitle :baseUrl="baseUrl" class="mapStyleSwitchTitle"
      >标号样式
    </lrLineTitle>
    <div class="solarSystemList">
      <div
        class="solarSystemItem"
        v-for="(item, index) in plotType"
        :key="index"
        @click="plotItemClick(item)"
        :title="item.label"
      >
        <div
          :class="{
            solarSystemItemIcon: true,
            solarSystemItemIconActive: item.label === checkPlotType,
          }"
          v-html="svgConfig[item.html]"
        ></div>
        <div class="solarSystemItemLabel">
          {{ item.label }}
        </div>
      </div>
    </div>
    <lrLineTitle :baseUrl="baseUrl" class="mapStyleSwitchTitle"
      >标号模式</lrLineTitle
    >
    <div class="solarSystemList">
      <div
        class="solarSystemItem"
        :title="item.label"
        v-for="(item, index) in plotModelList"
        :key="index"
        @click="mapItemClick(item)"
      >
        <div
          v-html="svgConfig[item.html]"
          :class="{
            solarSystemItemIcon: true,
            solarSystemItemIconActive: item.label === checkModelItem,
          }"
        ></div>
        <div class="solarSystemItemLabel">
          {{ item.label }}
        </div>
      </div>
    </div>
    <div class="mapStyleSwitchTail" v-html="svgConfig.mapMeasureRight"></div>
  </div>
</template>

<script>
// import svgConfig from "@p/svgConfig";
import svgConfig from "@p/svgConfig";
import lrLineTitle from "./lrLineTitle.vue";

export default {
  props: ["baseUrl", "http"],
  components: { lrLineTitle },
  data() {
    return {
      svgConfig,
      plotType: [
        {
          html: "qtNavPlotChange",
          label: "军标",
          flag: false,
        },
        {
          html: "qtNavPlotChangeQz",
          label: "棋子",
          flag: true,
        },
        {
          html: "qtNavPlotChangeXx",
          label: "象形",
          flag: false,
        },
        {
          html: "qtNavPlotChangeModel",
          label: "模型",
          flag: true,
        },
      ],
      plotModelList: [
        {
          html: "qtNavPlotEdit",
          label: "编辑模式",
        },
        {
          html: "qtNavPlotInfo",
          label: "信息模式",
        },
      ],
      checkModelItem: undefined,
      checkPlotType: undefined,
    };
  },
  methods: {
    plotItemClick(item) {
      this.checkPlotType = item.label;
    },
    mapItemClick(item) {
      this.checkModelItem = item.label;
    },
  },
};
</script>

<style lang="scss" scoped>
.mapStyleSwitchWrapper {
  width: 258px;
  background: #f0f3f5;
  padding: 20px 10px 16px 10px;
  border-radius: 4px;
  box-shadow: 0 2px 2px rgb(0 0 0 / 22%);
  .mapStyleSwitchTitle {
    margin-bottom: 12px;
    font-size: 18px;
  }
  .mapStyleSwitchControlPitch {
    margin-top: 15px;
    display: flex;
    position: relative;
    padding-bottom: 20px;
    box-sizing: border-box;
    width: 70%;
    margin-left: 15%;
    font-size: 14px;
    .mapStyleSwitchControlPitchSlider {
      flex: 1;
      ::v-deep .tsbhSliderSlide {
        background: #ffe2a6;
        width: 12px;
        height: 12px;
        border-radius: 50%;
        box-sizing: border-box;
        border: 1px solid #4c73aa;
      }
      ::v-deep .tsbhSliderLine {
        background: #4c73aa;
      }
    }
    .mapStyleSwitchControlPitchLabelLeft {
      position: absolute;
      top: 15px;
      left: -1px;
    }
    .mapStyleSwitchControlPitchLabelRight {
      position: absolute;
      top: 15px;
      right: -10px;
    }
  }
  .solarSystemList {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-evenly;
    .solarSystemItem {
      width: calc((100% - 0px) / 4);
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: 20px;
      .solarSystemItemIcon {
        border: 2px solid #b3afaf;
        box-sizing: border-box;
        padding: 7px;
        border-radius: 5px;
        width: 50px;
        height: 50px;
        display: flex;
        justify-content: center;
        align-items: center;
      }
      .solarSystemItemIconActive {
        border: 1px solid #347efb;
        background: #d0eefe;
      }

      .solarSystemItemIcon,
      .solarSystemItemLabel {
        cursor: pointer;
        user-select: none;
      }
    }
  }
  .mapStyleSwitchTail {
    position: absolute;
    right: -25px;
    top: 0px;
  }
}
</style>