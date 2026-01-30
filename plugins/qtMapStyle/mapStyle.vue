<!--
 * @Date: 2023-10-19 14:42:35
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-10-25 16:33:22
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\qtMapStyle\mapStyle.vue
-->
<template>
  <!-- 地图样式 -->
  <div class="smallMode mapStyle">
    <div class="smallMode_head">地图样式</div>
    <div class="mapstyleSelect">
      <div
        class="mapstyleSelectContainer"
        @mouseenter="mapstyleSelectEnter"
        @mouseleave="mapstyleSelectLeave"
      >
        <div class="commonmapstyleSelectList">
          <div
            class="mapstyleSelectItem"
            v-for="(item, index) in copyMapStyleOptionMain"
            :key="index"
            @click="btnClick(item, index)"
          >
            <img
              :class="{
                imgActive: getUserStyleData.styleId == item.id,
                imgDefault: true,
                mapstyleSelectItemIcon: true,
              }"
              :src="baseUrl.mapImgUrl + item.picPath"
            />
            <div class="mapstyleSelectItemName">
              {{ item.name.length &gt; 3 ? item.name.substr(0,2)+'..':item.name}}
            </div>
          </div>
        </div>
        <div class="mapstyleSelectOpen"></div>
        <div class="mapstyleSelectList" v-show="mapstyleListVisible">
          <div class="mapstyleGroupContainer">
            <div
              class="mapstyleSelectItem"
              v-for="(item, index) in copyMapStyleOption"
              :key="index"
              @click="btnClick(item, index)"
            >
              <img
                :class="{
                  imgActive: getUserStyleData.styleId == item.id,
                  imgDefault: true,
                  mapstyleSelectItemIcon: true,
                }"
                :src="baseUrl.mapImgUrl + item.picPath"
              />
              <div class="mapstyleSelectItemName">
                {{ item.name.length &gt; 3 ? item.name.substr(0,2)+'..':item.name}}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
 
<script>
// import { mapStyleOption } from './options.js';
import svgConfig from "@p/svgConfig.js";
import { getMapStyle } from "../http/qtMapStyleApi.js";
import pluginsManager from "@p/js/manager";
export default {
  props: ["http", "baseUrl", "getUserStyleData", "mapStyleOption"],
  data() {
    return {
      copyMapStyleOption: "",
      svgConfig,
      // nowStyle:'暖绿',
      // active:'',
      mapstyleListVisible: false,
      copyMapStyleOptionMain: [],
    };
  },
  watch: {
    mapStyleOption(val) {
      this.copyMapStyleOption = JSON.parse(JSON.stringify(val));
      this.copyMapStyleOptionMain = JSON.parse(JSON.stringify(val)).splice(
        0,
        4
      );
    },
  },
  created() {
    this.copyMapStyleOption = JSON.parse(JSON.stringify(this.mapStyleOption));
    this.copyMapStyleOptionMain = JSON.parse(
      JSON.stringify(this.mapStyleOption)
    ).splice(0, 4);
    pluginsManager.add(this);
  },
  mounted() {},
  beforeDestroy() {
    pluginsManager.remove(this);
  },
  methods: {
    mapstyleSelectEnter() {
      clearTimeout(this.hoverTimeOut);
      this.mapstyleListVisible = true;
    },
    mapstyleSelectLeave() {
      clearTimeout(this.hoverTimeOut);
      this.hoverTimeOut = setTimeout(() => {
        this.mapstyleListVisible = false;
      }, this.hoverTime);
    },
    scrollXFun(e) {
      if (e.deltaY > 0) {
        e.currentTarget.scrollLeft += 30;
      } else {
        e.currentTarget.scrollLeft -= 30;
      }
      e.preventDefault();
    },
    //按钮点击事件
    btnClick(data, index) {
      let nowStyle;
      let preStyleId=qtPluginsManager.QP.uiInstancesMap.animationEditPlay&&qtPluginsManager.QP.uiInstancesMap.animationEditPlay.AMSC.playMapStyleId? qtPluginsManager.QP.uiInstancesMap.animationEditPlay.AMSC.playMapStyleId:this.getUserStyleData.styleId//演播状态下切换样式
      if (window.map) {
        if (
          this.copyMapStyleOption.filter(
            (r) => r.id ==preStyleId)[0] &&
          this.copyMapStyleOption.filter(
            (r) => r.id == preStyleId
          )[0].styles
        ) {
          nowStyle = JSON.parse(
            this.copyMapStyleOption.filter(
              (r) => r.id == preStyleId
            )[0].styles
          );
          for (let i in nowStyle.layers) {
            if (map.getLayer(nowStyle.layers[i].id))
              map.removeLayer(nowStyle.layers[i].id);
          }
          for (let i in nowStyle.sources) {
            if (
              map.getSource(i) &&
              !["terrain-rgb", "qworld_country"].includes(i)
            )
              map.removeSource(i);
          }
        }
        const newStyle = JSON.parse(data.styles);
        map.style._loadSprite(newStyle.sprite);
        for (let i in newStyle.sources) {
          if (!map.getSource(i)) map.addSource(i, newStyle.sources[i]);
        }
        for (let i in newStyle.layers) {
          map.addLayer(newStyle.layers[i], "baseLayer");
        }
        this.$parent.$refs.mapData.getData(data.classType);
        if (qtPluginsManager.QP.uiInstancesMap.animationEditPlay) {
            qtPluginsManager.QP.uiInstancesMap.animationEditPlay.AMSC.changePlayMapStyleId(data.id);
        }
        this.$emit("savaMapStatus", {
          styleId: data.id,
        });
      } else {
        setTimeout(() => {
          this.btnClick(data);
        }, 400);
      }
      // this.nowStyle = data.name
      // this.active=index
    },
  },
};
</script>

<style lang="scss" scoped>
.mapstyleSelect {
  border: 1px solid #909090;
  margin-top: 10px;
  .imgDefault {
    border: 2px solid #f3f3f3;
    box-sizing: border-box;
    border-radius: 10px;
  }
  .imgActive {
    border: 2px solid #005aff;
  }
  .mapstyleSelectContainer {
    height: 80px;
    display: flex;
    background: #fff;
    position: relative;
    .mapstyleSelectItem {
      width: 60px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      justify-self: center;
      cursor: pointer;
      user-select: none;
      .mapstyleSelectItemIcon {
        width: 50px;
        height: 50px;
      }
      .mapstyleSelectItemName {
        font-size: 14px;
      }
      .mapstyleSelectItemNameDisable {
        color: #ccc;
      }
    }
    .commonmapstyleSelectList {
      flex: 1;
      display: grid;
      grid-gap: 10px;
      grid-template-columns: 1fr 1fr 1fr 1fr;
      padding: 0 10px;
    }
    .mapstyleSelectList {
      position: absolute;
      left: 100%;
      border: 1px solid #909090;
      padding: 10px;
      background: #fff;
      top: -1px;
      .mapstyleGroupContainer {
        display: grid;
        grid-gap: 10px;
        grid-template-columns: 1fr 1fr 1fr;
        width: 260px;
        .mapstyleGroupName {
          width: 32px;
          align-self: flex-start;
        }
      }
      .mapstyleGroupContainer:last-child {
        border-bottom: none;
        padding-bottom: 0px;
      }
    }

    .mapstyleSelectOpen {
      width: 15px;
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      background: #ececec;
      cursor: pointer;
      user-select: none;
      &::after {
        content: "";
        width: 7px;
        height: 7px;
        border-top: 1px solid #0b0b0b;
        border-right: 1px solid #0b0b0b;
        transform: rotate(45deg);
        margin-left: -4px;
        cursor: pointer;
        user-select: none;
      }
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
  height: 8px;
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