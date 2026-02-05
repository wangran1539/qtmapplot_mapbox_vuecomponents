<template>
  <div class="qtMapToolBarWrapper" @mouseleave="qtMapToolBarItemMouseleave" @mouseenter="clearToolBarMouseLeaveTimeOut">
    <div class="qtMapToolBarList">
      <div class="qtMapToolBarItem" 
        :class="{
          qtMapToolBarItemBottomZero:item.bottomPx === 0,
          qtMapToolBarItemTopZero:qtMapToolBarList[index-1] && qtMapToolBarList[index-1].bottomPx === 0,
          qtMapToolBarItemHighLight:recordState[item.key]
        }"
        :style="`margin-bottom:${item.bottomPx}px;`"
        v-for="(item,index) in qtMapToolBarList" 
        :key="index"
        :title="item.tip"
        @click="item.eventType==='click' && qtMapToolBarItemClick(item)"
        @mouseenter="qtMapToolBarItemMouseenter($event,item)"
      >
       <!--  <div class="qtMapToolBarItemSvg"
          v-html="svgConfig[item.html]"
          :style="`transform: rotate(${item.key==='compass'?compassRotateNum:0}deg);`"
        >
        </div> -->
        <div class="btnClass">{{ item.tip }}</div>
      </div>
    </div>
    <!-- 划过浮窗 划过浮窗 划过浮窗 划过浮窗 划过浮窗 -->
    <!-- <aiChat class="qtMapToolBarPositionContainer"
        v-show="recordState['aiChat']"
        :TB="TB"
    />
    <pitchSlider
      v-show="toolBarMouseenterKey === 'pitchMap'"
      class="qtMapToolBarPositionContainer"
      :style="`top:${toolBarMouseenterContentTop}px;`"
    />
    <viewSwitch
      v-show="toolBarMouseenterKey === 'viewSwitch'"
      class="qtMapToolBarPositionContainer"
      :style="`top:${toolBarMouseenterContentTop}px;`"
      :http="http"
      :baseUrl="baseUrl"
    />
    <plotTool
      v-show="recordState['plotTool']"
      class="qtMapToolBarPositionContainer qtMapToolBarPositionPlotToolContainer"
      :http="http"
      :baseUrl="baseUrl"
      style="top:0px"
      @closeBtnClick="changeRecordState('plotTool')"
      :TB="TB"
    />
    <placeSearch
      v-show="recordState['placeSearch']"
      class="qtMapToolBarPositionContainer"
      :style="`top:${placeSearchContentTop}px;`"
      :http="http"
      :baseUrl="baseUrl"
      :TB ="TB"
      @closeBtnClick="changeRecordState('placeSearch')"
    />
    <coordinateLocation
      v-show="toolBarMouseenterKey === 'coordinateLocation'"
      class="qtMapToolBarPositionContainer"
      :style="`top:${toolBarMouseenterContentTop}px;`"
      :http="http"
      :baseUrl="baseUrl"
    />
    <mapMeasure
      :baseUrl='baseUrl'
      v-show="toolBarMouseenterKey === 'mapMeasure'"
      class="qtMapToolBarPositionContainer qtMapToolBarSolarSystemContainer"
      :style="`top:${toolBarMouseenterContentTop}px;`"
    /> -->
    <!-- <solarSystem
      v-show="toolBarMouseenterKey === 'solarSystem'"
      class="qtMapToolBarPositionContainer qtMapToolBarSolarSystemContainer"
      :style="`top:${toolBarMouseenterContentTop - 274}px;`"
      :baseUrl="baseUrl"
      :http="http"
    /> -->
    <!-- <splitScreen
      v-show="toolBarMouseenterKey === 'splitScreen'"
      class="qtMapToolBarPositionContainer qtMapToolBarSolarSystemContainer"
      :style="`top:${toolBarMouseenterContentTop}px;`"
    /> -->
    <mapStyleSwitch
      v-show="toolBarMouseenterKey === 'mapSwitch'"
      class="qtMapToolBarPositionContainer qtMapToolBarSolarSystemContainer"
      ref="mapStyleSwitch"
      :style="`top:${toolBarMouseenterContentTop}px;`"
      :baseUrl="baseUrl" 
      :http="http"
      :TB="TB"
      @savaMapStatus="savaMapStatus"
      @initMiniMap="initMiniMap"
      :getUserStyleObj="getUserStyleObj"
      :mapStyleOption="mapStyleOption"
    />
    <!-- <systemTime
      ref="systemTime"
      v-show="false"
      class="qtMapToolBarPositionContainer qtMapToolBarSolarSystemContainer"
      :style="`top:${toolBarMouseenterContentTop - 156}px;`"
      :baseUrl="baseUrl"
      :http="http"
      @timeChange="systemTimeChange"
      @showTimeLineControlChange="showSystemTimeDisplayFrame"
    /> -->
    <!-- <systemTimeDisplayFrame :time="systemTimeValue"   v-show="recordState['systemTimeDisplayFrame']" @close="closeTimeDisplay('systemTimeDisplayFrame')" />
    <plotSwitch
      v-show="toolBarMouseenterKey === 'plotSwitch'"
      class="qtMapToolBarPositionContainer qtMapToolBarSolarSystemContainer"
      :style="`top:${toolBarMouseenterContentTop}px;`"
      :baseUrl="baseUrl"
      :http="http"
    />
    <changeModel
        class="qtMapToolBarPositionContainer qtMapToolBarSolarSystemContainer"
        v-show="toolBarMouseenterKey === 'changeModel'"
        ref="mapStyleSwitch"
        :style="`top:${toolBarMouseenterContentTop}px;`"
        :baseUrl="baseUrl"
        :http="http"
        :getUserStyleObj="getUserStyleObj"
        :TB ="TB"
    />
    <eagleEyeMap
        ref="eagleEyeMap"
        class="qtMapToolBarPositionContainer"
        v-if="recordState['eagleEyeMap']"
        :style="`top:${eagleEyeMapTop}px;right:45px`"
        :http="http"
        :baseUrl="baseUrl"
        :TB ="TB"
        :E ="E"
        @closeBtnClick="changeRecordState('eagleEyeMap')"
    />
    <changePlot 
      class="qtMapToolBarPositionContainer qtMapToolBarSolarSystemContainer"
      v-show="toolBarMouseenterKey === 'changePlot'"
      ref="changePlot"
      :style="`top:${toolBarMouseenterContentTop}px;`"
      :baseUrl="baseUrl"
      :http="http"/>
    <changeView
      class="qtMapToolBarPositionContainer qtMapToolBarSolarSystemContainer"
      v-if="toolBarMouseenterKey === 'changeView' && !Dialog"
      ref="changeView"
      :style="`top:${toolBarMouseenterContentTop}px;`"
      @closechangeViewDialog="closechangeViewDialog()"
      :TB ="TB"
      :baseUrl="baseUrl"
      :http="http"/> -->
    <!-- 划过浮窗 划过浮窗 划过浮窗 划过浮窗 划过浮窗 -->
    <!-- <changeViewDialogVue 
        class="changeViewDialogVue" 
        ref="changeViewDialogVue"
        v-if="Dialog"
        :style="`top:${changeViewDialogtop}px;`"
        :TB="TB"
        :MV="MV"
        :http="http"
        :baseUrl="baseUrl"
        :isChangeView = true
        @closechangeViewDialog="closechangeViewDialog()" 
    /> -->
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import { sdkLoaded } from "@p/utils";
import { saveMapData,styleGetMapStyle,getMapStyleByUser} from "@p/http/qtMapManage"
import pluginsManager from "@p/js/manager";
import aiChat from './components/aiChat.vue'
import pitchSlider from "@p/qtToolTabs/components/pitchSlider.vue";
import viewSwitch from "@p/qtToolTabs/components/viewSwitch.vue";
import plotTool from "@p/qtToolTabs/components/plotTool.vue";
import placeSearch from "@p/qtToolTabs/components/placeSearch.vue";
import coordinateLocation from "@p/qtToolTabs/components/coordinateLocation.vue";
import mapMeasure from '@p/qtToolTabs/components/mapMeasure.vue'
import solarSystem from './solarSystem.vue'
import splitScreen from './splitScreen.vue'
import mapStyleSwitch from './mapStyleSwitch.vue'
import systemTime from "./systemTime.vue";
import systemTimeDisplayFrame from "./systemTimeDisplayFrame.vue";
import plotSwitch from "@p/qtToolTabs/components/plotSwitch.vue";
import changeModel from "./changeModel.vue";
import changePlot from "./changePlot.vue";
import changeView from "./changeView.vue";
import changeViewDialogVue from './components/changeViewDialog.vue';
import eagleEyeMap from './components/eagleEyeMap.vue';
import eventEmitter from '@p/js/class/eventEmitter'

export default {
  name:'qtMapChange',
  props: ["http", "baseUrl"],
  components:{ aiChat, pitchSlider, viewSwitch, plotTool, placeSearch, coordinateLocation, mapMeasure, solarSystem, splitScreen, mapStyleSwitch,systemTime,plotSwitch,systemTimeDisplayFrame,changeModel,changePlot,changeView,changeViewDialogVue,eagleEyeMap},
  data(){
    return{
      svgConfig,
      compassRotateNum:0,
      toolBarMouseenterKey:'',
      toolBarMouseenterContentTop:0,
      placeSearchContentTop:0,
      changeViewDialogtop:0,
      createViewDialogVisible:false,
      recordState:{plotTool:true,fullScreen:false},
      toolBarMouseLeaveTimeOut:null,
      qtMapToolBarList:[
        // { key:"aiChat",                tip:"AI问答",         html:'aiChat',                 eventType:'click',        bottomPx:null,   },
        // { key:"solarSystem",           tip:"太阳系",         html:'qtSolarSystem',          eventType:'mouseenter',   bottomPx:20,   },
        // { key:"systemTimeDisplayFrame",tip:"时间",          html:'qtSystemTime',           eventType:'click',        bottomPx:null,   },
        // { key:"plotTool",              tip:"标绘工具栏",     html:'mapPlotToolBtnIcons',    eventType:'click',        bottomPx:null,   },
        // { key:"placeSearch",           tip:"全域搜索/定位",  html:'mapPlaceSearchBtnIcon',   eventType:'click',     bottomPx:null,   },
        // { key: "changePlot",           tip: "标号切换",     html: "qtNavPlotChange",        eventType: "mouseenter",  bottomPx: null,     },
        // { key: "changeModel",          tip: "二三维切换",   html: "change23D",              eventType: "mouseenter",  bottomPx: null,     },
        { key:"mapSwitch",             tip:"地图样式",      html:'mapStyleBtnIcons',        eventType:'mouseenter',   bottomPx:null,   },
        // { key:"mapMeasure",            tip:"工具箱",        html:'qtToolBox',      eventType:'mouseenter',   bottomPx:20,   },

        // { key: "changeView",           tip: "视图",        html: "view",                    eventType: "mouseenter",  bottomPx: null,     },
        // { key:"compass",               tip:"指北",           html:'mapPointNorthBtnIcon',   eventType:'click',        bottomPx:0,      },
        // { key:"bigger",                tip:"放大",           html:'mapMagnifyBtnIcon',      eventType:'click',        bottomPx:0,      },
        // { key:"smaller",               tip:"缩小",           html:'mapContractionBtnIcon',  eventType:'click',        bottomPx:null,   },
        // { key:"eagleEyeMap",           tip:"鹰眼",           html:'toolBarEagleEye',        eventType:'click',        bottomPx:20,   },

      
        
        
        // { key:"splitScreen",           tip:"视窗",     html:'moreQtSplitScreen',       eventType:'mouseenter',   bottomPx:null,   },
        // { key: "wgs84", tip: "wgs84", html: "wgs84", eventType: "click", bottomPx: null},
        // { key: "cgcs2000", tip: "cgcs2000", html: "cgcs2000", eventType: "click", bottomPx: null},
        // { key:"fullScreen",            tip:"全屏",          html:'mapFullScreenBtnIcon',    eventType:'click',        bottomPx:null,   },
        // { key:"hidePanel",             tip:"隐藏界面",      html:'mapHidePanelBtnIcon',     eventType:'click',        bottomPx:20,     },
      ],
      systemTimeValue:"",//系统时间
      systemTimeDisplayFrameVisible:false,//系统时间显示框
      getUserStyleObj: undefined, // 用户地图数据
      mapStyleOption: undefined, // 地图样式style
      Dialog:false,  // 控制新建视图弹框
      eagleEyeMapTop:null,
      hidePanelStatus:false,
    };
  },
  created(){
    pluginsManager.add(this,'qtMapToolBar');
    this.E = new eventEmitter
    this.TB = pluginsManager.addClass({ 
        REQUEST:this.http, 
        URLCONFIG:this.baseUrl,
        CLASS:'toolbar'
    })
    this.MV = pluginsManager.addClass({
        REQUEST: this.http,
        URLCONFIG: this.baseUrl,
        CLASS: "mapViewAdmin",
    });
  },
  mounted(){
    sdkLoaded(()=>{
      window.map.on("rotate", this.rotateEvent.bind(this));
    })
    styleGetMapStyle(this.http, this.baseUrl).then((res) => {
      this.mapStyleOption = res.data.result;
      this.getMapStyleByUserFun();
    });
    window.onresize = (e)=>{
        if(!this._checkFullScreen()){
          this.recordState['fullScreen'] = false
          this.hidePanelStatus && this.showPanel({keyCode:27})
        }
    };
  },
  beforeDestroy(){
    pluginsManager.remove(this,'qtMapToolBar');
    window.map.off("rotate", this.rotateEvent);
    window.removeEventListener("keydown", this.showPanel);
  },
  methods: {
    _checkFullScreen(){
      let isFull = document.mozFullScreen || document.fullScreen || document.webkitIsFullScreen || document.webkitRequestFullscreen || document.mozRequestFullscreen || document.msFullScreenEnabled;
       return !!isFull;
    },
    closeTimeDisplay(key){
      this.recordState[key] = false
      // this.systemTimeDisplayFrameVisible = false
      // this.$refs.systemTime.showTimeLineControl = false
    },
    getMapStyleByUserFun() {
      getMapStyleByUser(this.http, this.baseUrl).then((res) => {
        let resUserInfo;
        if (res.data.code === 200 && res.data.result) {
          resUserInfo = res.data.result;
        } else {
          resUserInfo = { styleId: this.mapStyleOption[0].id };
        }
        this.getUserStyleObj = resUserInfo;
      });
    },
    qtMapToolBarItemMouseenter(e,item){
        this.clearToolBarMouseLeaveTimeOut()
        this.toolBarMouseenterContentTop = e.target.offsetTop + 4
        this.toolBarMouseenterKey = item.key
        if(item.key == 'placeSearch'){
            this.placeSearchContentTop = e.target.offsetTop + 8
        } else if(item.key == 'changeView'){
            this.changeViewDialogtop= e.target.offsetTop + 4
        }
    },
    qtMapToolBarItemClick(item){
      this[item.key](item)
    },
    clearToolBarMouseLeaveTimeOut(){
      clearInterval(this.toolBarMouseLeaveTimeOut)
      this.toolBarMouseLeaveTimeOut = null
    },
    qtMapToolBarItemMouseleave(){
      this.clearToolBarMouseLeaveTimeOut()
      this.toolBarMouseLeaveTimeOut = setTimeout(()=>{
        this.toolBarMouseenterKey = ''
      },500)
    },
    changeRecordState(key,trueCB,falseCb){
        if(this.recordState[key]){
            this.recordState[key] = false
            trueCB && trueCB()
        }else{
            this.recordState[key] = true
            falseCb && falseCb()
        }
        this.$forceUpdate()
    },
    // 进入UE
    enterUESceneBeijing_onclick(callback){
      this.TB.MS.ueScene && this.TB.MS.ueScene.enterScene(callback);
      // var ueScene = new qtmap.QTUEScene(options);
      // ueScene.addToMap(this.TB.MS);
    },
    // 退出UE
    exitUESceneBeijing_onclick(callback){
      if(this.TB.MS.ueScene){
        this.TB.MS.ueScene.exitScene();
        this.TB.MS.ueScene.exitSceneImpl(null,callback);
      }else{
        callback && callback();
      }
    },
    ue(item){
      this.changeRecordState(item.key,e=>{
        this.exitUESceneBeijing_onclick()
      },e=>{
        this.enterUESceneBeijing_onclick()
      })
    },
    savaMapStatus(data) {
      saveMapData(this.http, this.baseUrl, data).then((res) => {
        this.refreshUserMapState()
      });
    },
    refreshUserMapState(){
      // this.$refs.mapStyleSwitch.getMapStyleByUserFun()
      this.getMapStyleByUserFun();
    },
    rotateEvent(){
      this.compassRotateNum = map.getBearing() * -1;
    },
    fullScreen(item){
      this.changeRecordState(item.key,e=>{
        this.fullExit_()
      },e=>{
        this.fullScreen_()
      })
    },
    fullScreen_(){
      const element = document.documentElement;
      if (window.ActiveXObject) {
        const WsShell = new ActiveXObject("WScript.Shell");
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
    fullExit_() {
      const element = document;
      if (window.ActiveXObject) {
        const WsShell = new ActiveXObject("WScript.Shell");
        WsShell.SendKeys("{F11}");
      } else if (element.exitFullscreen) {
        // element.exitFullscreen();
      } else if (element.msExitFullscreen) {
        element.msExitFullscreen();
      } else if (element.webkitCancelFullScreen) {
        element.webkitCancelFullScreen();
      } else if (element.mozCancelFullScreen) {
        element.mozCancelFullScreen();
      }
    },
    hidePanel(item,isShowSelf){
      if(isShowSelf){
        this.$el.style.zIndex = 1501
      }else{
        this.$el.style.zIndex = 1300
      }
      const mapContainer = document.getElementById("mapContainer");
      const rightShow = document.getElementById("rightShow");
      const rightBottomTool = document.getElementsByClassName( "mapboxgl-ctrl-bottom-right" )[0];
      mapContainer.style.zIndex = 1500;
      rightShow.style.display = "unset";
      rightBottomTool.style.display = "none";
      rightShow.style.zIndex = 1501;
      window.removeEventListener("keydown", this.showPanel);
      window.addEventListener("keydown", this.showPanel);
      if(qtPluginsManager.refs.qtPlotAnimationEditPlay)qtPluginsManager.refs.qtPlotAnimationEditPlay.playToolMenuVisible=true
      this.TB.changePanelVisible(false)
      this.hidePanelStatus = true;
    },
    showPanel(e) {
      const mapContainer = document.getElementById("mapContainer");
      const rightShow = document.getElementById("rightShow");
      const rightBottomTool = document.getElementsByClassName( "mapboxgl-ctrl-bottom-right" )[0];
      if (e.keyCode === 27) {
        mapContainer.style.zIndex = "unset";
        rightShow.style.display = "none";
        rightBottomTool.style.display = "unset";
        window.removeEventListener("keydown", this.showPanel);
        if (qtPluginsManager.refs.broadcastControl)
          qtPluginsManager.refs.broadcastControl.changeFace(true,true); //联播编辑界面显示
        if(qtPluginsManager.refs.qtPlotAnimationEditPlay)qtPluginsManager.refs.qtPlotAnimationEditPlay.playToolMenuVisible=false
        this.TB.changePanelVisible(true)
        this.hidePanelStatus = false;
      }
    },
    aiChat(item){
      this.changeRecordState(item.key)
    },
    systemTimeDisplayFrame(item){
      this.changeRecordState(item.key)
      this.getTime()
      if(!this.recordState['systemTimeDisplayFrame']){
        clearInterval(this.setTime)
      }
    },
    compass(){
      if (this.TB.MS && this.TB.MS._coreMap && this.TB.MS._coreMap._mapboxMap) {
        this.TB.MS._coreMap._mapboxMap.flyTo({ bearing: 0, pitch: 0 });
      }
    },
    wgs84(){
      qtPluginsManager.QP.uiInstancesMap.toolbar.AI.switchMapStyle({map_style:'经典'})
    },
    cgcs2000(){
        this.wgs84()
    },
    bigger(){
      if (this.TB.MS && this.TB.MS._coreMap && this.TB.MS._coreMap._mapboxMap) {
        const zoom = this.TB.MS._coreMap._mapboxMap.getZoom();
        this.TB.MS._coreMap._mapboxMap.flyTo({ zoom: Math.min(24,zoom+1) });
      }
    },
    smaller(){
      if (this.TB.MS && this.TB.MS._coreMap && this.TB.MS._coreMap._mapboxMap) {
        const zoom = this.TB.MS._coreMap._mapboxMap.getZoom();
        this.TB.MS._coreMap._mapboxMap.flyTo({ zoom: Math.max(0,zoom-1) });
      }
    },
    eagleEyeMap(item){
        this.changeRecordState(item.key)
        this.$nextTick(()=>{
            this.E.emit('minimapResize')
            this.eagleEyeMapHeight()
        })
    },
    plotTool(item){
      this.changeRecordState(item.key)
    },
    placeSearch(item){
      this.changeRecordState(item.key)
    },
    showSystemTimeDisplayFrame(val){
      this.systemTimeDisplayFrameVisible=val
    },
    dateToTimeLine(date) {
      let timeLine = `${date.getFullYear()}/${
        date.getMonth() + 1
      }/${date.getDate()}  ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`;
      return timeLine;
    },
    getTime(){
      this.nowTime()
      this.setTime =  setInterval(() => {
        this.nowTime()
      },1000)
    },
    nowTime(){
      const now =  new Date().getTime()
      this.systemTimeValue =  this.TB.U.parseTime(now,'{y}/{m}/{d} {h}:{i}:{s}')
    },
    closechangeViewDialog(){
        this.Dialog = !this.Dialog
        if(this.Dialog && this.toolBarMouseenterKey  == 'changeView'){
            this.toolBarMouseenterKey = ''
        }
    },
    initMiniMap(){
        this.$nextTick(()=>{
            this.E.emit('initMiniMap')
        })
    },
    //鹰眼地图打开时始终在底部
    eagleEyeMapHeight(){
        if(this.recordState['eagleEyeMap']){
            const windowHeight = window.innerHeight
            let eagleEyeMapHeight = this.$refs.eagleEyeMap.$el
            this.eagleEyeMapTop = windowHeight - eagleEyeMapHeight.offsetHeight - 50
        }
    }
     
  }
}
</script>

<style lang="scss" scoped>
.qtMapToolBarWrapper{
  width: 100%;
  height: 25px;
  border: none;
  border-radius: 5px;
  background-color: #fff;
  padding: 0;
  margin-left: 0;
  cursor: pointer;
  text-align: center;
  margin-top: 10px;
  .qtMapToolBarList{
    height: 100%;
    .qtMapToolBarItem{
      height: 100%;
      cursor: pointer;
      user-select: none;
      box-shadow: 1px 2px 2px rgb(0 0 0 / 22%);
      &:hover{
        background: #d0eefe;
      }
      .qtMapToolBarItemSvg{
        width: 30px;
        height: 30px;
        display: flex;
        justify-content: center;
        align-items: center;
      }
    }
    .qtMapToolBarItemBottomZero{
      border-bottom-left-radius: 0;
      border-bottom-right-radius: 0;
      border-bottom: 0;
    }
    .qtMapToolBarItemTopZero{
      border-top-left-radius: 0;
      border-top-right-radius: 0;
    }
    .qtMapToolBarItemHighLight{
      background: #d0eefe;
    }
  }
  .qtMapToolBarPositionContainer{
    position: absolute;
    right: calc(100% + 10px);
    top: 0px;
    color: #000;
    z-index: 20;
  }
  .qtMapToolBarPositionPlotToolContainer{
    right: calc(100% + 30px);
  }
  .qtMapToolBarSolarSystemContainer{
    right: calc(100% + 20px);
  }
  .changeViewDialogVue{
        position: absolute;
        right: 60px;
  }
}
.btnClass {
}
</style>