<template>
  <div class="qtToolTabs">
    <div
      :class="{
        qtToolTabItem: true,
        qtToolTabItemMargin: item.margin,
        borderRadius: item.radius,
        bottomBorderRadius: item.bottomRadius,
        topBorderRadius: item.topRadius,
        qtBorder: item.border,
        qtActive: item.active,
        qtToolTabItemBottomMargin: item.bottomMargin,
      }"
      v-for="(item, index) in toolTabsConfigList"
      :key="index"
      @click="tabClick(item.key)"
    >
      <div
        class="compassContent"
        :style="`transform: rotate(${compassNum}deg);`"
        v-if="item.key === 'compass'"
      >
        <!-- <div class="compassTop"></div>
        <div class="compassBottom"></div> -->
        <span class="title" v-html="item.html"></span>
      </div>
      <div class="compassContent" v-if="item.key === 'bigger'">
        <!-- <span class="biggerSize">{{ item.label }}</span> -->
        <span class="biggerSize"></span>
      </div>
      <div class="compassContent" v-if="item.key === 'smaller'">
        <span class="smallerSize"></span>
        <!-- <span class="smallerSize">{{ item.label }}</span> -->
      </div>
      <span
        class="smallbtnImg1"
        v-if="item.key === 'towD'"
        v-html="towDIcon"
        @mouseover="mouseItem = item.key"
        @mouseout="mouseItem = ''"
      >
      </span>
      <span
        class="smallbtnImg2"
        v-if="item.key === 'mapSwitch'"
        v-html="item.html"
        @mouseover="mouseItem = item.key"
        @mouseout="mouseItem = ''"
      >
      </span>
      <!-- :data-title="item.tip" -->
      <span
        class="title_hover"
        :data-title="item.tip"
        v-if="mouseItem === item.key && dialogVisible != item.key"
      ></span>
      <!-- :data-title="dialogVisible!=item.key? item.tip : ''" -->
      <span
        class="title"
        v-if="
          item.key !== 'towD' &&
          item.key !== 'mapSwitch' &&
          item.key !== 'compass'
        "
        v-html="item.html ? item.html : ''"
        @mouseover="mouseItem = item.key"
        @mouseout="mouseItem = ''"
      ></span>

      <div
        @click.stop="stopEvent"
        @mouseleave="tabLeave(item.key)"
        @mouseenter="tabEnter(item.key)"
      >
        <pitchSlider
          v-if="item.key === 'pitchMap' && dialogVisible === 'pitchMap'"
          class="pitchSliderWrapper"
        />
        <viewSwitch
          v-if="item.key === 'viewSwitch' && dialogVisible === 'viewSwitch'"
          class="viewSwitchWrapper"
          :http="http"
          :baseUrl="baseUrl"
        />
        <floatPanel
          v-if="item.key === 'floatPanel' && dialogVisible === 'floatPanel'"
          class="floatPanelWrapper"
          :http="http"
          :baseUrl="baseUrl"
        />
        <globalAdjust
          v-if="item.key === 'globalAdjust' && dialogVisible === 'globalAdjust'"
          class="globalAdjustWrapper"
          :http="http"
          :baseUrl="baseUrl"
        />
        <coordinateLocation
          v-if="
            item.key === 'coordinateLocation' &&
            dialogVisible === 'coordinateLocation'
          "
          class="coordinateLocationWrapper"
          :http="http"
          :baseUrl="baseUrl"
        />
        <mapSwitch
          v-if="item.key === 'mapSwitch' && dialogVisible === 'mapSwitch'"
          class="mapSwitchWrapper"
          :http="http"
          :baseUrl="baseUrl"
          @savaMapStatus="savaMapStatus"
        />
        <aiChat
          v-show="item.key === 'aiChat' && dialogVisible === 'aiChat'"
          class="placeSearchWrapper"
          @handleCompositionstart="handleCompositionstart"
          :http="http"
          :baseUrl="baseUrl"
        />
        <placeSearch
          v-show="item.key === 'placeSearch' && dialogVisible === 'placeSearch'"
          class="placeSearchWrapper"
          @handleCompositionstart="handleCompositionstart"
          :http="http"
          :baseUrl="baseUrl"
        />

        <div
          v-show="item.key === 'mapMeasure' && dialogVisible === 'mapMeasure'"
          class="mapMeasure mapMeasureWrapper"
        >
          <div class="mapMeasureRight"></div>
          <span
            class="smallbtnImg"
            v-html="svgConfig.mapLengthMeasureBtnIcon"
            @click="measure('length')"
          ></span>
          <span
            class="smallbtnImg"
            v-html="svgConfig.mapAreaMeasureBtnICon"
            @click="measure('area')"
          ></span>
        </div>
      </div>
    </div>
    <createViewDialog
      class="createViewDialog"
      v-if="createViewDialogVisible"
      :http="http"
      :baseUrl="baseUrl"
    />
    <plotTool
      v-show="plotToolVisible"
      class="plotToolWrapper"
      :http="http"
      :baseUrl="baseUrl"
      @mouseleave="tabLeave('plotTool')"
      @mouseenter="tabEnter('plotTool')"
      @closeBtnClick="plotToolCloseBtnClick"
    />
  </div>
</template>

<script>
import aiChat from "./components/aiChat.vue";
import svgConfig from "@p/svgConfig";
import pitchSlider from "./components/pitchSlider.vue";
import viewSwitch from "./components/viewSwitch.vue";
import createViewDialog from "./components/createViewDialog.vue";
import floatPanel from "./components/floatPanel.vue";
import globalAdjust from "./components/globalAdjust.vue";
import coordinateLocation from "./components/coordinateLocation.vue";
import plotTool from "./components/plotTool.vue";
import mapSwitch from "./components/mapSwitch.vue";
import placeSearch from "./components/placeSearch.vue";
import pluginsManager from "@p/js/manager";
import { sdkLoaded } from "../utils";
import { saveMapData, getMapStyleByUser } from "../http/qtMapManage";

export default {
  name: "qtToolTabs",
  components: {
    pitchSlider,
    viewSwitch,
    createViewDialog,
    floatPanel,
    globalAdjust,
    coordinateLocation,
    plotTool,
    mapSwitch,
    placeSearch,
    aiChat,
  },
  props: ["http", "baseUrl"],
  data() {
    return {
      svgConfig,
      compassNum: 0,
      toolTabsConfigList: [
        {
          key: "fullScreen",
          label: "全",
          tip: "全屏",
          active: false,
          html: svgConfig.mapFullScreenBtnIcon,
        },
        {
          key: "hidePanel",
          label: "隐",
          // margin:true,
          tip: "隐藏面板",
          active: false,
          bottomMargin: true,
          html: svgConfig.mapHidePanelBtnIcon,
        },
        {
          key: "aiChat",
          label: "AI",
          // margin:true,
          tip: "AI问答",
          active: false,
          html: svgConfig.aiChat,
        },
        {
          key: "compass",
          margin: true,
          tip: "指北",
          bottomRadius: true,
          html: svgConfig.mapPointNorthBtnIcon,
        },
        {
          key: "bigger",
          label: "+",
          tip: "放大",
          margin: true,
          radius: true,
          html: svgConfig.mapMagnifyBtnIcon,
        },
        {
          key: "smaller",
          label: "-",
          tip: "缩小",
          topRadius: true,
          html: svgConfig.mapContractionBtnIcon,
        },
        {
          key: "mapSwitch",
          label: "切",
          tip: "地图切换",
          // border: true,
          active: false,
          html: svgConfig.mapStyleBtnIcon,
        },
        {
          key: "mapLight",
          label: "晨昏",
          tip: "晨昏线",
          active: false,
          html: svgConfig.mapLightBtnIcon,
        },
        {
          key: "towD",
          label: "2D",
          tip: "二三维",
          active: false,
          html: svgConfig.towDBtnIcon,
        },
        {
          key: "pitchMap",
          label: "斜",
          tip: "倾斜",
          active: false,
          html: svgConfig.mapPitchBtnIcon,
        },
        {
          key: "viewSwitch",
          label: "视",
          tip: "视图切换",
          active: false,
          bottomMargin: true,
          html: svgConfig.mapViewBtnIcon,
        },
        {
          key: "plotTool",
          label: "绘",
          tip: "标绘工具",
          active: false,
          html: svgConfig.mapPlotToolBtnIcon,
        },
        {
          key: "boxSelect",
          label: "选",
          tip: "框选",
          // margin:true,
          active: false,
          html: svgConfig.mapBoxSelectBtnIcon,
        },
        {
          key: "placeSearch",
          label: "搜",
          tip: "全域搜索",
          active: false,
          html: svgConfig.mapPlaceSearchBtnIcon,
        },
        {
          key: "coordinateLocation",
          label: "位",
          tip: "坐标定位",
          html: svgConfig.mapCoordinateLocation,
        },
        {
          key: "mapMeasure",
          label: "测量",
          tip: "工具箱",
          active: false,
          html: svgConfig.mapMeasureBtnIcon,
        },

        // {
        //     key:"lengthMeasure",
        //     label:"长",
        //     tip:"长度测量",
        //     html:svgConfig.mapLengthMeasureBtnIcon
        // },
        // {
        //     key:"areaMeasure",
        //     label:"面",
        //     tip:"面积测量",
        //     html:svgConfig.mapAreaMeasureBtnICon
        // },

        // {
        //     key:"floatPanel",
        //     label:"浮",
        //     tip:"浮动面板",
        //     html:svgConfig.mapFloatPanelBtnIcon
        // },
        // {
        //     key:"globalAdjust",
        //     label:"调",
        //     tip:"全局调整",
        //     html:svgConfig.mapGlobalAdjustBtnIcon
        // },

        // {
        //     key:"mapWindow",
        //     label:"窗",
        //     tip:"地图开窗",
        //     html:svgConfig.mapWindowBtnIcon
        // },
      ],
      onceToolBtnList: [
        "hidePanel",
        "fullScreen",
        "mapLight",
        "towD",
        "boxSelect",
      ],
      dialogVisible: "none",
      createViewDialogVisible: false,
      plotToolVisible: false,
      // hoverTimeOut:null,
      // hoverTime:1000,
      loadCompleteInterval: null,
      towDIcon: svgConfig.towDBtnIcon,
      mouseItem: "",
      noActiveList: ["hidePanel", "compass", "bigger", "smaller"],
      getUserStyleData: {
        projectionMode: "墨卡托",
        styleId: "",
      },
      mapStyleOption: [],
    };
  },
  created() {
    pluginsManager.add(this);
    this.loadCompleteInterval = setInterval(() => {
      if (window.map) {
        clearInterval(this.loadCompleteInterval);
        window.map.on("rotate", (e) => {
          this.compassNum = map.getBearing() * -1;
          console.log(this.compassNum, 9999999);
        });
      }
    }, 1000);
    this.getMapStyleByUserFun();
  },
  beforeDestroy() {
    pluginsManager.remove(this);
  },
  methods: {
    plotToolCloseBtnClick(){
      this.plotToolVisible=false
      this.tabClick('plotTool')
    },
    savaMapStatus(data) {
      this.getUserStyleData = { ...this.getUserStyleData, ...data };
      saveMapData(this.http, this.baseUrl, {
        ...this.getUserStyleData,
        ...data,
      }).then((res) => {});
    },
    getMapStyleByUserFun() {
      getMapStyleByUser(this.http, this.baseUrl).then((res) => {
        if (res.data.code === 200) {
          if (res.data.result) {
            this.getUserStyleData = res.data.result;
            this.btnIcon(this.getUserStyleData.projectionMode);
          }
        }
      });
    },
    stopEvent() {},
    tabClick(key) {
      this.toolTabsConfigList.forEach((item) => {
        // if (item.key === key && key !== "hidePanel"&& key !== "compass") {
        if (item.key === key && !this.noActiveList.includes(key)) {
          if (item.active) {
            item.active = false;
            if (this.onceToolBtnList.indexOf(key) === -1) {
              key = "";
            }
            this.dialogVisible = "none";
            this.plotToolVisible = false;
          } else {
            if (key !== "towD") {
              item.active = true;
            }
          }
        } else {
          item.active = false;
          this.dialogVisible = "none";
        }
        if (item.key === "fullScreen") {
          if (item.active) {
            item.tip = "退出全屏";
          } else {
            item.tip = "全屏";
          }
        }
      });
      console.log(key, "boxSelect");
      switch (key) {
        case "fullScreen":
          if (this.isFullScreen()) {
            this.fullExit();
          } else {
            this.fullScreen();
          }
          break;
        case "aiChat":
          break;
        case "lengthMeasure":
          this.measure("length");
          break;
        case "areaMeasure":
          this.measure("area");
          break;
        case "boxSelect":
          this.boxSelect();
          break;
        case "plotTool":
          this.plotToolVisible = true;
          break;
        case "hidePanel":
          this.hidePanel();
          break;
        case "bigger":
          this.mapZoomAdd();
          break;
        case "smaller":
          this.mapZoomSubtract();
          break;
        case "compass":
          this.compass();
          break;
        case "mapLight":
          dayNightTerminatorLayer.show = !dayNightTerminatorLayer.show;
          break;
        case "towD":
          this.projectionSwitch();
          break;
      }
      this.tabEnter(key);
    },
    projectionSwitch() {
      if (map) {
        let projection = map.getProjection();
        if (projection.name === "globe") {
          this.towDIcon = svgConfig.towDBtnIcon;
          this.getUserStyleData.projectionMode = "墨卡托";
          QTC3DEngine.EngineAPI.forceUpdate = false;
          window.map.setProjection("mercator"); //切换二维
          qtPluginsManager.refs.mapProMode.changeCheckType("墨卡托");
          mapSDK.set3dMode(false)
        } else {
          this.towDIcon = svgConfig.threeDBtnIcon;
          this.getUserStyleData.projectionMode = "三维地球";
          QTC3DEngine.EngineAPI.forceUpdate = true;
          window.map.setProjection("globe"); //切换三维
          qtPluginsManager.refs.mapProMode.changeCheckType("三维地球");
          mapSDK.set3dMode(true)
        }
        this.savaMapStatus(this.getUserStyleData);
      }
    },
    btnIcon(val) {
      if (val === "三维地球") {
        this.towDIcon = svgConfig.threeDBtnIcon;
      } else {
        this.towDIcon = svgConfig.towDBtnIcon;
      }
    },
    tabEnter(key) {
      switch (key) {
        case "pitchMap":
          // clearTimeout(this.hoverTimeOut)
          if (window.mapSDK && mapSDK._coreMap && mapSDK._coreMap._mapboxMap) {
            this.dialogVisible = "pitchMap";
          }
          break;
        case "viewSwitch":
          // clearTimeout(this.hoverTimeOut)
          this.dialogVisible = "viewSwitch";
          break;
        case "floatPanel":
          // clearTimeout(this.hoverTimeOut)
          this.dialogVisible = "floatPanel";
          break;
        case "globalAdjust":
          // clearTimeout(this.hoverTimeOut)
          this.dialogVisible = "globalAdjust";
          break;
        case "coordinateLocation":
          // clearTimeout(this.hoverTimeOut)
          this.dialogVisible = "coordinateLocation";
          break;
        case "mapSwitch":
          // clearTimeout(this.hoverTimeOut)
          this.dialogVisible = "mapSwitch";
          break;
        case "aiChat":
          // clearTimeout(this.hoverTimeOut)
          this.dialogVisible = "aiChat";
          break;
        case "placeSearch":
          // clearTimeout(this.hoverTimeOut)
          this.dialogVisible = "placeSearch";
          break;
        case "mapMeasure":
          // clearTimeout(this.hoverTimeOut)
          this.dialogVisible = "mapMeasure";
          break;
        case "plotTool":
          this.dialogVisible = "plotTool";
          break;
      }
    },
    handleCompositionstart() {
      this.zhInput = true;
    },
    closeDialog() {
      // clearTimeout(this.hoverTimeOut)
      // this.hoverTimeOut = setTimeout(()=>{
      this.dialogVisible = "none";
      // },this.hoverTime)
    },
    closeDialog() {
      // clearTimeout(this.hoverTimeOut)
      // this.hoverTimeOut = setTimeout(()=>{
      this.dialogVisible = "none";
      // },this.hoverTime)
    },

    tabLeave(key) {
      if (this.zhInput) {
        this.zhInput = false;
        return;
      }
      switch (key) {
        // case "pitchMap":
        //     this.closeDialog()
        //     break;
        // case "viewSwitch":
        //   this.closeDialog();
        //   break;
        case "floatPanel":
          this.closeDialog();
          break;
        case "globalAdjust":
          this.closeDialog();
          break;
        // case "coordinateLocation":
        //   this.closeDialog();
        //   break;
        case "mapSwitch":
          this.closeDialog();
          break;
        // case "placeSearch":
        //     this.closeDialog()
        //     break;
      }
    },
    isFullScreen() {
      return document.fullscreenElement ||
        document.msFullscreenElement ||
        document.mozFullscreenElement ||
        document.wekitFullscreenElement
        ? true
        : false;
    },
    //全屏
    fullScreen() {
      var element = document.documentElement;
      if (window.ActiveXObject) {
        var WsShell = new ActiveXObject("WScript.Shell");
        WsShell.SendKeys("{F11}");
      } else if (element.requestFullscreen) {
        element.requestFullscreen();
      } else if (element.msRequestFullscreen) {
        element.msRequestFullscreen();
      } else if (element.webkitRequestFullscreen) {
        element.webkitRequestFullscreen();
      } else if (element.mozRequestFullscreen) {
        element.mozRequestFullscreen();
      }
    },
    //退出全屏
    fullExit() {
      var element = document;
      if (window.ActiveXObject) {
        var WsShell = new ActiveXObject("WScript.Shell");
        WsShell.SendKeys("{F11}");
      } else if (element.exitFullscreen) {
        element.exitFullscreen();
      } else if (element.msExitFullscreen) {
        element.msExitFullscreen();
      } else if (element.webkitCancelFullScreen) {
        element.webkitCancelFullScreen();
      } else if (element.mozCancelFullScreen) {
        element.mozCancelFullScreen();
      }
    },
    //测量
    measure(e) {
      var MeasureClass = new QTMap.MeasureClass(window.map);
      switch (e) {
        case "length":
          MeasureClass.measureLength(function (res) {
            console.log(res, "距离");
          });
          break;
        case "area":
          MeasureClass.measureArea(function (res) {
            console.log(res, "距离");
          });
          break;
      }
    },
    //框选
    boxSelect() {
      if (
        mapSDK._interactionManager.currentInteraction._rtti ===
          "QTDynamicEditInteraction" &&
        mapSDK._interactionManager.currentInteraction.allowDragSelect
      ) {
        this.$message.success("退出框选模式!");
        let boxSelectInteraction = new QTMap.QTDynamicEditInteraction(
          QTMap.mapSDK
        );
        QTMap.mapSDK._interactionManager.startInteraction(boxSelectInteraction);
      } else {
        this.$message.success("进入框选模式!");
        let boxSelectInteraction = new QTMap.QTDynamicEditInteraction(
          QTMap.mapSDK
        );
        boxSelectInteraction.allowDragSelect = true;
        QTMap.mapSDK._interactionManager.startInteraction(boxSelectInteraction);
      }
    },
    //隐藏面板
    hidePanel() {
      var mapContainer = document.getElementById("mapContainer");
      var rightShow = document.getElementById("rightShow");
      var rightBottomTool = document.getElementsByClassName(
        "mapboxgl-ctrl-bottom-right"
      )[0];
      // mapContainer.style.position="fixed"
      // mapContainer.style.top=0
      // mapContainer.style.left=0
      mapContainer.style.zIndex = 1500;
      rightShow.style.display = "unset";
      rightBottomTool.style.display = "none";
      rightShow.style.zIndex = 1501;
      window.removeEventListener("keydown", this.showPanel);
      window.addEventListener("keydown", this.showPanel);
    },
    //显示面板
    showPanel(e) {
      var rightBottomTool = document.getElementsByClassName(
        "mapboxgl-ctrl-bottom-right"
      )[0];
      if (e.keyCode === 27) {
        // mapContainer.style.position="unset"
        mapContainer.style.zIndex = "unset";
        rightShow.style.display = "none";
        rightBottomTool.style.display = "unset";
        // mapContainer.style.zIndex="unset"
        window.removeEventListener("keydown", this.showPanel);
        if (qtPluginsManager.refs.broadcastControl)
          qtPluginsManager.refs.broadcastControl.changeFace(true,true); //联播编辑界面显示
      }
    },
    mapZoomAdd() {
      if (mapSDK && mapSDK._coreMap && mapSDK._coreMap._mapboxMap) {
        let zoom = mapSDK._coreMap._mapboxMap.getZoom();
        if (zoom >= 24) return;
        let addZoom = zoom + 1;
        if (addZoom > 24) addZoom = 24;
        mapSDK._coreMap._mapboxMap.flyTo({ zoom: addZoom });
      }
    },
    mapZoomSubtract() {
      if (mapSDK && mapSDK._coreMap && mapSDK._coreMap._mapboxMap) {
        let zoom = mapSDK._coreMap._mapboxMap.getZoom();
        if (zoom <= 1.33) return;
        let addZoom = zoom - 1;
        if (addZoom < 1.33) addZoom = 1.33;
        mapSDK._coreMap._mapboxMap.flyTo({ zoom: addZoom });
      }
    },
    compass() {
      if (mapSDK && mapSDK._coreMap && mapSDK._coreMap._mapboxMap) {
        mapSDK._coreMap._mapboxMap.flyTo({ bearing: 0, pitch: 0 });
      }
    },
  },
  destroyed() {
    window.removeEventListener("keydown", this.showPanel);
  },
};
</script>

<style lang="scss" scoped>
.qtToolTabs {
  height: 100%;
  .qtToolTabItem {
    border: 2px solid #919191;
    background: #e7e8e3;
    color: #395681;
    margin-bottom: 2px;
    width: 40px;
    height: 40px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    user-select: none;
    position: relative;
    margin-bottom: 5px;

    .compassContent {
      .biggerSize {
        font-size: 35px;
      }

      .smallerSize {
        font-size: 50px;
      }

      .compassTop {
        box-sizing: unset;
        width: 0;
        height: 0;
        border-bottom: 10px solid #000;
        border-right: 4px solid transparent;
        border-top: 0 solid transparent;
        border-left: 5px solid transparent;
        transition: all 0.4s;
      }

      .compassBottom {
        box-sizing: unset;
        width: 0;
        height: 0;
        border-top: 10px solid #cccccc;
        border-right: 4px solid transparent;
        border-bottom: 0 solid transparent;
        border-left: 5px solid transparent;
        transition: all 0.4s;
      }
    }
  }

  // .qtToolTabItem:hover{
  //       background: #D0EEFE;
  //     }

  .title_hover[data-title] {
    &::after {
      content: attr(data-title);
      position: absolute;
      right: 45px;
      top: 4px;
      background-image: url("../../public/imgs/33.png");
      background-repeat: no-repeat;
      background-size: 100% 100%;
      background-position: center;
      text-align: left;
      opacity: 1;
      visibility: visible;
      color: #fff;
      padding: 2px 15px 2px 5px;
      white-space: nowrap;
      font-size: 18px;
    }
  }

  // .title[data-title] {
  .title {
    width: 30px;
    height: 30px;
    display: block;
    user-select: none;
    cursor: pointer;
    font-size: 20px;
    padding: 5px;
    border-radius: 8px;
  }

  .smallbtnImg1 {
    width: 30px;
    height: 30px;
    padding: 5px;
    border-radius: 8px;
    display: block;
    user-select: none;
    cursor: pointer;
  }

  .smallbtnImg2 {
    width: 30px;
    height: 30px;
    display: block;
    user-select: none;
    cursor: pointer;
  }

  .qtToolTabItemMargin {
    margin-bottom: 0;
  }

  .qtToolTabItemBottomMargin {
    margin-bottom: 20px;
  }

  .borderRadius {
    border-radius: 0;
  }

  .bottomBorderRadius {
    border-radius: 8px 8px 0 0;
    border-bottom: 0;
  }

  .topBorderRadius {
    border-radius: 0 0 8px 8px;
    border-top: 0;
  }

  .qtBorder {
    border: none;
    background: border-box;
  }

  .qtActive {
    background: #d0eefe;
  }

  .mapMeasure {
    width: 100px;
    height: 40px;
    background-color: #f5fbff;
    border: 2px solid #919191;
    border-radius: 8px;
    margin-right: 20px;
    display: flex;

    .smallbtnImg {
      width: 30px;
      height: 30px;
      margin: 5px 0 0 10px;
      display: block;
      user-select: none;
      cursor: pointer;
      // :hover{
      //   background-color: #D0EEFE;
      // }
    }

    .mapMeasureRight {
      position: absolute;
      width: 20px;
      height: 20px;
      top: 10px;
      right: -20px;
      background-image: url("../../public/imgs/44.png");
      background-repeat: no-repeat;
      background-size: 100% 100%;
      background-position: center;
    }
  }

  .mapMeasureWrapper,
  .placeSearchWrapper,
  .mapSwitchWrapper,
  .globalAdjustWrapper,
  .coordinateLocationWrapper,
  .floatPanelWrapper,
  .viewSwitchWrapper,
  .pitchSliderWrapper {
    position: absolute;
    right: 114%;
    top: 0px;
    color: #000;
  }
  .createViewDialog {
    position: fixed;
    left: 80%;
    top: 40%;
    color: #000;
  }

  .plotToolWrapper {
    position: absolute;
    right: 70px;
    top: 340px;
    color: #000;
  }
}
</style>