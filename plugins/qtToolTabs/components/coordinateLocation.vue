<template>
  <div class="loaclLabelPopupContainer">
    <div class="loaclLabelPopupCoor">
      <span class="textTtile">坐标定位</span>
      <p class="lonlatFormat">
        <qtRadio
          label="经度在前"
          radioKey="0"
          v-model="localParams.lonlatFormat"
        />
        <qtRadio
          label="纬度在前"
          radioKey="1"
          v-model="localParams.lonlatFormat"
        />
      </p>
    </div>
    <div class="loacalInputContent">
      <qtTextInput1
        v-model="localParams.coor"
        inputPlaceholder="输入一个或多个坐标的经纬度,多个经纬度用顿号隔开"
        @blur="changeLnglat"
        class="loaclLabelPopupInput"
      />
      <div class="localBtn" @click="mapLocal()">
        <div class="btnImg" v-html="svgConfig.qtPlotLibrarySearch"></div>
        定位
      </div>
    </div>
    <div class="loaclLabelPopupBotton">
      <div class="messageTipContent">
        <span>{{ messageTip }}</span>
      </div>
    </div>
  </div>
</template>
<script>
import svgConfig from "@p/svgConfig";
var localMarkers = [];
export default {
  name: "qtLocation",
  props: {
    baseUrl: {
      type: Object,
    },
    http: {
      type: Function,
    },
  },
  data() {
    return {
      svgConfig,
      localParams: {
        lonlatFormat: "0",
        coor: "",
      },
      lnglatPoints: [],
      errorlnglatPoints: [],
    };
  },
  computed: {
    messageTip() {
      let str = "";
      if (this.lnglatPoints && this.lnglatPoints.length > 0) {
        str += `正确识别${this.lnglatPoints.length}个坐标点`;
        str += "\n";
      }
      if (this.errorlnglatPoints && this.errorlnglatPoints.length > 0) {
        str += `未正确识别${this.errorlnglatPoints.length}个坐标点:`;
        for (let i = 0; i < this.errorlnglatPoints.length; i++) {
          str += this.errorlnglatPoints[i];
          if (i !== this.errorlnglatPoints.length - 1) str += ",";
        }
      }
      if (str === "") {
        str = `信息提示：
            请在坐标定位输入框中输入定位信息，
            例如：101.412,34.073、102.411,34.342
`;
      }
      return str;
    },
  },
  methods: {
    async mapLocal() {
      localMarkers.forEach((item) => {
        if (item.remove) item.remove();
      });
      localMarkers = [];
      this.lnglatPoints.forEach((item) => {
        let marker = new mapboxgl.Marker().setLngLat(item).addTo(map);
        localMarkers.push(marker);
        this.autoLocal(this.lnglatPoints);
      });
      this.$nextTick(() => {
        document.querySelectorAll(".mapboxgl-marker").forEach((v) => {
          v.style.opacity = 1;
        });
      });
    },

    changeLnglat(val) {
      this.lnglatPoints = [];
      this.errorlnglatPoints = [];
      if (!val || !val.trim()) return;
      let lnglat = val.trim().replace(/，|、/g, ",").split(",");
      if (this.localParams.lonlatFormat === "0") {
        for (let i = 0; i < lnglat.length; i++) {
          if (
            isNaN(lnglat[i]) ||
            isNaN(lnglat[i + 1]) ||
            Number(lnglat[i + 1]) > 85 ||
            Number(lnglat[i + 1]) < -85 ||
            Number(lnglat[i]) > 180 ||
            Number(lnglat[i]) < -180
          ) {
            this.errorlnglatPoints.push([lnglat[i], lnglat[i + 1]]);
          } else {
            this.lnglatPoints.push([Number(lnglat[i]), Number(lnglat[i + 1])]);
          }
          i++;
        }
      } else {
        for (let i = 0; i < lnglat.length; i++) {
          if (
            isNaN(lnglat[i]) ||
            isNaN(lnglat[i + 1]) ||
            Number(lnglat[i]) > 85 ||
            Number(lnglat[i]) < -85 ||
            Number(lnglat[i + 1]) > 180 ||
            Number(lnglat[i + 1]) < -180
          ) {
            this.errorlnglatPoints.push([lnglat[i + 1], lnglat[i]]);
          } else {
            this.lnglatPoints.push([Number(lnglat[i + 1]), Number(lnglat[i])]);
          }
          i++;
        }
      }
    },

    //判断坐标是否在地图视图范围内
    isInView(coor) {
      var mapBounds = window.map.getBounds();
      if (
        coor[0] >= mapBounds._sw.lng &&
        coor[0] <= mapBounds._ne.lng &&
        coor[1] >= mapBounds._sw.lat &&
        coor[1] <= mapBounds._ne.lat
      ) {
        return true;
      } else {
        return false;
      }
    },
    //自动定位
    autoLocal(points) {
      if (points.length > 0) {
        map.flyTo({
          center: points[points.length - 1],
          curve: 1,
          easing(t) {
            return t;
          },
        });
      }

      // if (points.length === 1) {
      //   if (!this.isInView(points[0])) {
      //     map.flyTo({
      //       center: points[0],
      //       curve: 1,
      //       easing (t) {
      //         return t;
      //       },
      //     });
      //   }
      // } else if (points.length > 1) {
      //   var line = turf.lineString(points);
      //   var bbox = turf.bbox(line);
      //   var bound = [
      //     [bbox[0], bbox[1]],
      //     [bbox[2], bbox[3]],
      //   ]; //西南 东北
      //   var mapBounds = window.map.getBounds();
      //   if (!this.isInView(bound[0]) || !this.isInView(bound[1])) {
      //     let mapDistance = Math.sqrt(
      //       Math.pow(mapBounds._ne.lng - mapBounds._sw.lng, 2) +
      //         Math.pow(mapBounds._ne.lat - mapBounds._sw.lat, 2)
      //     );
      //     let boundDistance = Math.sqrt(
      //       Math.pow(bbox[2] - bbox[0], 2) + Math.pow(bbox[3] - bbox[1], 2)
      //     );
      //     if (mapDistance >= boundDistance) {
      //       let center = [(bbox[0] + bbox[2]) / 2, (bbox[1] + bbox[3]) / 2];
      //       map.flyTo({
      //         center: center,
      //         curve: 1,
      //         easing(t) {
      //           return t;
      //         },
      //       });
      //     } else {
      //       map.fitBounds(bound, {
      //         duration: 500,
      //         padding: { top: 100, bottom: 100, left: 100, right: 100 },
      //       });
      //     }
      //   }
      // }
    },
  },
};
</script>
<style lang="scss" scoped>
.loaclLabelPopupContainer {
  width: 450px;
  padding: 10px;
  background: #f3f3f3;
  border: 1px solid #000;
  .loacalInputContent {
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
    box-sizing: border-box;
    grid-gap: 10px;
    .loaclLabelPopupInput {
      height: 30px;
      line-height: 40px;
      margin-top: 4px;
    }
    .localBtn {
      border: 1px solid #868686;
      background: #e6e6e6;
      padding: 0px 10px;
      height: 30px;
      box-sizing: border-box;
      margin-top: 4px;
      cursor: pointer;
      -webkit-user-select: none;
      -moz-user-select: none;
      user-select: none;
      display: flex;
      align-items: center;
      .btnImg {
        width: 20px;
        height: 20px;
        margin-right: 6px;
      }
    }
  }
  .loaclLabelPopupCoor {
    display: flex;
    align-items: center;
    margin-top: 10px;
    grid-gap: 40px;
    .lonlatFormat {
      display: flex;
      grid-gap: 6px;
    }
  }
  .loaclLabelPopupBotton {
    display: grid;
    grid-template-columns: 1fr auto;
    justify-content: space-between;
    align-items: center;
    padding-top: 20px;
    .messageTipContent {
      padding: 10px;
      border: 2px solid #cfcfcf;
      white-space: pre-line;
    }
  }
}
</style>