<template>
  <div class="mapStyleSwitchWrapper">
    <lrLineTitle :baseUrl="baseUrl" class="mapStyleSwitchTitle"
      >标号
    </lrLineTitle>
    <div class="solarSystemList">
      <div
        class="solarSystemItem"
        v-for="(item, index) in plotBtnList"
        :key="index"
        @click="plotItemClick(item)"
        :title='item.label'
      >
        <div
          :class="{
            solarSystemItemIcon: true,
            solarSystemItemIconActive: item.label === is3DFlag,
          }"
          v-html="svgConfig[item.html]"
        ></div>
        <div class="solarSystemItemLabel">
          {{ item.label }}
        </div>
      </div>
    </div>
    <lrLineTitle :baseUrl="baseUrl" class="mapStyleSwitchTitle"
      >地图</lrLineTitle
    >
    <div class="solarSystemList">
      <div
        class="solarSystemItem"
        :title='item.label'
        v-for="(item, index) in mapBtnList"
        :key="index"
        @click="mapItemClick(item)"
      >
        <div
          v-html="svgConfig[item.html]"
          :class="{
            solarSystemItemIcon: true,
            solarSystemItemIconActive: item.id === checkModelItem,
          }"
        ></div>
        <div class="solarSystemItemLabel">
          {{ item.label }}
        </div>
      </div>
    </div>
    <lrLineTitle :baseUrl="baseUrl" class="mapStyleSwitchTitle"
      >倾斜</lrLineTitle
    >
    <div class="mapStyleSwitchControlPitch">
      <div class="mapStyleSwitchControlPitchLabelLeft">0°</div>
      <tsbhSlider
        class="mapStyleSwitchControlPitchSlider"
        :maxNum="45"
        :minNum="0"
        v-model="mapPitch"
        @change="mapPitchChange"
      />
      <div class="mapStyleSwitchControlPitchLabelRight">45°</div>
    </div>
    <div class="mapStyleSwitchTail" v-html="svgConfig.mapMeasureRight"></div>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import lrLineTitle from "./lrLineTitle.vue";
import pluginsManager from "@p/js/manager";
export default {
  props: ["baseUrl", "http", "getUserStyleObj",'TB'],
  components: { lrLineTitle },
  data() {
    return {
      svgConfig,
      plotBtnList: [
        {
          html: "is2D",
          label: "平面",
          flag: false,
        },
        {
          html: "is3D",
          label: "立体",
          flag: true,
        },
      ],
      mapBtnList: [
        {
          html: "map_jwd",
          label: "经纬度",
          type: "equirectangular",
          id: "经纬度",
        },
        {
          html: "map_mkt",
          label: "墨卡托",
          type: "mercator",
          id: "墨卡托",
        },
        // {
        //   html: "map_bj",
        //   label: "北极",
        //   id: "北极",
        // },
        {
          html: "map_qt",
          label: "球体",
          type: "globe",
          id: "三维地球",
        },
      ],
      mapPitch: 0,
      is3DFlag: "立体",
      checkModelItem: '墨卡托',
    };
  },
  created() {
    pluginsManager.add(this);
    this.MA = pluginsManager.addClass({
        REQUEST: this.http,
        URLCONFIG: this.baseUrl,
        CLASS: 'mapAdmin'
    })
    this.MA.on('dimSwitchStyleChange',e=>{ this.is3DFlag = e })
    this.MA.on('proModeStyle',e=>{this.checkModelItem = e})
    this.MA.on('pitchStyleChange',e=>{this.mapPitch = e})
  },
//   watch: {
//     getUserStyleObj: {
//       handler(val) {
//         if (val) {
//           this.checkModelItem = val.projectionMode;
//         }
//       },
//     },
//   },
  beforeDestroy() {
    pluginsManager.remove(this);
  },
  methods: {
    mapPitchChange() {
      map.setPitch(this.mapPitch);
    },
    plotItemClick(item) {
        this.MA.changeDimSwitch(item.label)
        this.MA.changeGetUserStyleData({dimSwitch:item.label})
    },
    mapItemClick(item) {
        this.MA.changeMapModel(item.id)
        this.MA.changeGetUserStyleData({projectionMode:item.id})
    },
  },
};
</script>

<style lang="scss" scoped>
.mapStyleSwitchWrapper {
  width: 200px;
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
      top: 20px;
      left: 1px;
    }
    .mapStyleSwitchControlPitchLabelRight {
      position: absolute;
      top: 20px;
      right: -15px;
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