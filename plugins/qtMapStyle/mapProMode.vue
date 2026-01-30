<!--
 * @Date: 2023-10-19 14:44:38
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-10-23 20:03:31
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\qtMapStyle\mapProMode.vue
-->
<template>
  <!-- 地图投影模式 -->
  <div class="smallMode mapProMode">
    <div class="smallMode_head">地图投影模式</div>
    <div class="mappromodeSelect">
      <div class="mappromodeSelectContainer">
        <div class="commonmappromodeSelectList">
          <div
            class="mappromodeSelectItem"
            v-for="(item, index) in mapProModeOption"
            :key="index"
            @click="btnClick(item)"
          >
            <div
              class="imgDefault mappromodeSelectItemIcon"
              v-html="svgConfig[item.url]"
              :class="{ imgActive: item.label === checkType }"
            ></div>

            <div class="mappromodeSelectItemName">
              {{ item.label }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
 
<script>
import { mapProModeOption } from "./options.js";
import svgConfig from "@p/svgConfig.js";
import pluginsManager from "@p/js/manager";
export default {
  props: ["http", "baseUrl", "getUserStyleData"],
  data() {
    return {
      mapProModeOption: mapProModeOption,
      svgConfig,
      checkType: "",
    };
  },
  mounted() {},
  created() {
    pluginsManager.add(this);
    this.checkType = this.getUserStyleData.projectionMode;
  },
  watch: {
    "getUserStyleData.projectionMode": {
      handler(val) {
        this.checkType = val;
      },
    },
  },
  methods: {
    btnClick(data) {
      this.checkType = data.label;
      this.$emit("savaMapStatus", {
        projectionMode: data.label,
      });
      this.changeMapType(data.label);
    },
    changeCheckType(val) {
      this.checkType = val;
    },
    changeMapType(label){
      if(qtPluginsManager.refs.changeModel){
        qtPluginsManager.refs.changeModel.checkModelItem = label
      }
      if(window.mapSDK && mapSDK.setProjection){
        switch (label) {
          case '经纬度':
            mapSDK.setProjection("equirectangular");
            break;
          case '墨卡托':
            mapSDK.setProjection("mercator");
            break;
          case '三维地球':
            mapSDK.setProjection("globe");
            break;
        }
        // switch (label) {
        //   case '墨卡托':
        //     if(QTC3DEngine.EngineAPI)
        //     QTC3DEngine.EngineAPI.forceUpdate = false
        //     window.map.setProjection("mercator"); //切换二维
        //   case '经纬度'://图标采用墨卡托横过来
        //     if(map.getStyle().layers.filter(v=>v.id.includes('img_')).length){
        //       console.warn('当前存在栅格图层，无法切换')
        //       return
        //     }
        //     if(QTC3DEngine.EngineAPI)
        //     QTC3DEngine.EngineAPI.forceUpdate = false
        //     window.map.setProjection("equirectangular"); //切换二维
        //     break;
        //   case '三维地球':
        //     if(QTC3DEngine.EngineAPI)
        //     QTC3DEngine.EngineAPI.forceUpdate = true
        //     window.map.setProjection("globe"); //切换三维
        //     break;
        //   default:
        //     break;
        // }
        // 如果切换的是三维球则调用mapSDK.set3dMode(true)
        // mapSDK.set3dMode(label === '三维地球')
      }else{
        setTimeout(() => {
          this.changeMapType(label);
        }, 400);
      }
    },
  },
  beforeDestroy() {
    pluginsManager.remove(this);
  },
};
</script>

<style lang="scss" scoped>
.mappromodeSelect {
  margin-top: 10px;
  .imgDefault {
    border: 2px solid #f3f3f3;
    box-sizing: border-box;
    border-radius: 10px;
    width: 50px;
    height: 50px;
    background: rgba(25, 103, 206, 0.589);
  }
  .imgActive {
    border: 2px solid #005aff;
  }
  .mappromodeSelectContainer {
    height: 80px;
    display: flex;
    position: relative;
    .mappromodeSelectItem {
      width: 60px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      justify-self: center;
      cursor: pointer;
      user-select: none;
      .mappromodeSelectItemName {
        font-size: 14px;
      }
    }
    .commonmappromodeSelectList {
      flex: 1;
      display: grid;
      grid-gap: 10px;
      grid-template-columns: 1fr 1fr 1fr 1fr;
      padding: 0 25px 0px 10px;
    }
  }
}
.smallMode {
  width: 100%;
  display: flex;
  flex-direction: column;
  margin-top: 20px;
  .smallMode_head {
    color: #3074b0;
    font-weight: bold;
  }
}
::-webkit-scrollbar {
  width: 8px;
  height: 10px;
}
::-webkit-scrollbar-track {
  width: 6px;
  background: rgba(#101f1c, 0.5);
}
::-webkit-scrollbar-thumb {
  background-color: rgba(144, 147, 153, 0.5);
  background-clip: padding-box;
  min-height: 28px;
  transition: background-color 0.3s;
  cursor: pointer;
}
::-webkit-scrollbar-thumb:hover {
  background-color: rgba(144, 147, 153, 0.3);
}
</style>