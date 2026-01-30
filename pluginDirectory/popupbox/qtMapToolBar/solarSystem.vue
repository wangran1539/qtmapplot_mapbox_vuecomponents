<template>
  <div class="solarSystemWrapper">
    <lrLineTitle :baseUrl="baseUrl">标绘模式</lrLineTitle>
    <div class="plotModelContainer">
      <div class="plotModelLeft">
        <img class="plotModelLeftIcon" @click="entreEarth" :src="`${baseUrl.publicPath || ''}/qtPlugins/images/mapToolBar/地球.png`" alt="" srcset="">
        <div class="plotModelLeftTitle" @click="entreEarth">
          地球
        </div>
      </div>
      <img class="plotModelCenter" :src="`${baseUrl.publicPath || ''}/qtPlugins/images/mapToolBar/cl.png`" alt="" srcset="">
      <div class="plotModelRight">
        <!-- <qtSelect class="plotModelRightSelect" v-model="viewSelect" :selectList="viewList" @click="getViewList" @change="switchView" /> -->
        <solarSelect class="plotModelRightSelect" :viewList="viewList" :http="http" :baseUrl="baseUrl"/>
        <div class="plotModelRightBtn" @click="createViewShow">
          创建新视图
        </div>
      </div>
    </div>
    <lrLineTitle :baseUrl="baseUrl" class="solarSystemListTitle">太阳系视图</lrLineTitle>
    <div class="solarSystemList">
      <div class="solarSystemItem"
          v-for="(item,index) in btnList"
          :key="index"
      >
        <img class="solarSystemItemIcon" @click="solarSystemItemClick(item)"
            :src="`${baseUrl.publicPath || ''}/qtPlugins/images/mapToolBar/${item.icon}.png`">
        <div class="solarSystemItemLabel" @click="solarSystemItemClick(item)">
          {{ item.label }}
        </div>
      </div>
    </div>
    <div class="solarSystemInfo">
      <i class="el-icon-warning-outline"></i>
      点击快速进入视角
    </div>
    <div class="solarSystemTail">
    </div>
  </div>
</template>

<script>
import solarSelect from "@p/qtToolTabs/funComponents/solarSelect.vue";
import lrLineTitle from './lrLineTitle.vue'
import { viewList,viewSaveOrUpdate } from "@p/http/qtMapManage";
export default {
  components:{ lrLineTitle,solarSelect },
  props:['baseUrl','http'],
  data() {
    return {
      viewSelect:'Hex',
      viewList:[],
      viewSwitch:[],
      btnList: [
        {label: '太阳系', icon: '1太阳系', name: 'inner_solar_system', type: 'system'},
        {label: '太阳', icon: '2太阳', name: 'sun', type: 'celestialObject'},
        {label: '水星', icon: '3水星', name: 'mercury', type: 'celestialObject'},
        {label: '金星', icon: '4金星', name: 'venus', type: 'celestialObject'},
        {label: '地球', icon: '5地球', name: 'earth', type: 'celestialObject'},
        {label: '火星', icon: '6火星', name: 'mars', type: 'celestialObject'},
        {label: '木星', icon: '7木星', name: 'jupiter', type: 'celestialObject'},
        {label: '土星', icon: '8土星', name: 'saturn', type: 'celestialObject'},
        {label: '天王星', icon: '9天王星', name: 'uranus', type: 'celestialObject'},
        {label: '海王星', icon: '10海王星', name: 'neptune', type: 'celestialObject'},
        {label: '冥王星', icon: '11冥王星', name: '134340_pluto', type: 'celestialObject'}, // 不属于行星
        {label: '月亮', icon: '12月亮', name: 'moon', type: 'celestialObject'},
      ]
    }
  },
  methods: {
    solarSystemItemClick(item) {
      try {
        if (mapSDK && mapSDK._extension.solar.engine && item.name && item.type) {
          if (item.type === "system") {
            this.flyToSystem(item.name);
          } else if (item.type === "celestialObject") {
            this.flyToCelestialObject(item.name);
          } else if (item.type === "spacecraft") {
            this.flyToSpacecraft(item.name);
          }
        }
      } catch (e) {
        console.log("太阳系参数未初始化", e)
      }
    },
    // 进入地球
    entreEarth(){
      mapSDK._extension.solar.engine.enterEarth()
    },
    // 飞到星系
    flyToSystem(name) {
      mapSDK._extension.solar.engine.goToSystem(name);
    },
    // 飞到天体
    flyToCelestialObject(name) {
      mapSDK._extension.solar.engine.goToCelestialObject(name);
    },
    // 航天器
    flyToSpacecraft(name) {
      mapSDK._extension.solar.engine.goToSpacecraft(name);
    },
    getViewList(){
      console.log("获取视图列表");
      viewList(this.http, this.baseUrl).then((res) => {
          console.log("获取视图列表",res);
          this.viewSwitch = res.data.result
          this.viewList = res.data.result
          console.log("viewList",this.viewList);
      });
    },
    createViewShow(e,viewName = "新建视图") {
      let mapData = {};
      if (mapSDK._extension.solar && mapSDK._extension.solar.engine && mapSDK._extension.solar.engine._isEnterEarth === false){
        // 宇宙视角
        mapData = mapSDK._extension.solar.engine.currentPosition;
        mapData["earth"] = false;
      }else{
        mapData = {
          center: [
            mapSDK._coreMap._mapboxMap.getCenter().lng,
            mapSDK._coreMap._mapboxMap.getCenter().lat,
          ],
          pitch: mapSDK._coreMap._mapboxMap.getPitch(),
          zoom: mapSDK._coreMap._mapboxMap.getZoom(),
          bearing: mapSDK._coreMap._mapboxMap.getBearing(),
          earth: true
        };
      }
      let viewAddParam = {
        geoLocation: JSON.stringify(mapData),
        name: viewName,
      };
      // this.viewAddPopupLeft = e.clientX + 240;
      viewSaveOrUpdate(this.http, this.baseUrl, viewAddParam).then((res) => {});
    },
  }
}
</script>

<style lang="scss" scoped>
.solarSystemWrapper {
  background: #f3f7f9;
  border-radius: 8px;
  box-shadow: 0 2px 2px rgb(0 0 0 / 22%);
  padding: 20px 10px 10px 10px;

  .plotModelContainer{
    height: 130px;
    display: flex;
    align-items: center;
    .plotModelLeft,.plotModelRight{
      height: 100%;
      flex: 1;
    }
    .plotModelLeft{
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      .plotModelLeftIcon,.plotModelLeftTitle{
        cursor: pointer;
        user-select: none;
      }
      .plotModelLeftIcon{
        margin-bottom: 4px;
      }
    }
    .plotModelRight{
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      .plotModelRightSelect{
        width: 126px;
        height: 30px;
        margin-bottom: 10px;
      }
      .plotModelRightBtn{
        width: 120px;
        height: 30px;
        border-radius: 4px;
        border: 1px solid #a8b8c1;
        background: #e9eef3;
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        user-select: none;
      }
    }
    .plotModelCenter{
      height: 86px;
    }
  }

  .solarSystemListTitle{
    margin-bottom: 16px;
  }

  .solarSystemList {
    width: 360px;
    display: flex;
    flex-wrap: wrap;

    .solarSystemItem {
      width: calc((100% - 0px) / 4);
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: 20px;

      .solarSystemItemIcon, .solarSystemItemLabel {
        cursor: pointer;
        user-select: none;
      }

      .solarSystemItemIcon {
        flex: 1;
      }
    }
  }

  .solarSystemInfo {
    float: right;
    padding-right: 20px;
    color: #9d9f9f;
    user-select: none;
  }

  .solarSystemTail {
    width: 20px;
    height: 20px;
    position: absolute;
    right: -10px;
    top: 50%;
    background: #f3f7f9;
    transform: rotate(45deg);
  }
}
</style>