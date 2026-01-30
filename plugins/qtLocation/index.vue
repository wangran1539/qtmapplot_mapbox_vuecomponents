<template>
<qtDialogWrapper class="loaclLabelPopup" dialogTitle="定位标绘" @close="loaclLabelPopupClose"  :isShowClose="true">
    <div class="loaclLabelPopupContainer">
      <div class="loaclLabelPopupAddress">
        <span class="textTtile">地名定位</span>
        <p>
          <qtCheckBox v-model="localParams.checked"
                      label="在标号上添加地名注记" />
        </p>
      </div>
      <div class="loacalInputContent">
        <qtTextInput1 v-model="localParams.places"
                      inputPlaceholder="输入一个或多个地名,用顿号或逗号隔开"
                      @blur="changePlaces"
                      class="loaclLabelPopupInput" />
        <div class="localBtn"
             @click="mapLocal('place')">
          <div class="btnImg"
               v-html="svgConfig.qtPlotLibrarySearch"></div>
          定位
        </div>
      </div>

      <div class="loaclLabelPopupCoor">
        <span class="textTtile">坐标定位</span>
        <p class="lonlatFormat">
          <qtRadio label="经度在前"
                   radioKey="0"
                   v-model="localParams.lonlatFormat" />
          <qtRadio label="纬度在前"
                   radioKey="1"
                   v-model="localParams.lonlatFormat" />
        </p>
      </div>
      <div class="loacalInputContent">
        <qtTextInput1 v-model="localParams.coor"
                      inputPlaceholder="输入一个或多个坐标的经纬度,多个经纬度用顿号隔开"
                      @blur="changeLnglat"
                      class="loaclLabelPopupInput" />
        <div class="localBtn"
             @click="mapLocal('lnglat')">
          <div class="btnImg"
               v-html="svgConfig.qtPlotLibrarySearch"></div>
          定位
        </div>
      </div>
      <div class="loaclLabelPopupBotton">
        <div class="messageTipContent">
          <span>{{messageTip}}</span>
        </div>
        <div class="btn"
             @click="mapPlot"><span>标绘</span><span>当前标号</span></div>
      </div>
    </div>
</qtDialogWrapper>
</template>
<script>
import svgConfig from '@p/svgConfig'
var localMarkers = [];
export default {
  name: "qtLocation",
  props: {
    baseUrl: {
      type: Object
    },
    http: {
      type: Function
    }

  },
  data () {
    return {
      svgConfig,
      localParams: {
        checked: false,
        places: "",
        lonlatFormat: "0",
        coor: ""
      },
      placePoints: [],
      errorPlacePoints: [],
      lnglatPoints: [],
      errorlnglatPoints: [],
    }
  },
  computed: {
    messageTip () {
      let str = "";
      if (this.placePoints && this.placePoints.length > 0) {
        str += `检索到${this.placePoints.length}个定位点:`;
        for (let i = 0; i < this.placePoints.length; i++) {
          str += this.placePoints[i].name
          if (i !== this.placePoints.length - 1) str += "、"
        }
        str += "\n"
      }
      if (this.errorPlacePoints && this.errorPlacePoints.length > 0) {
        str += `未检索到${this.errorPlacePoints.length}个定位点:`
        for (let i = 0; i < this.errorPlacePoints.length; i++) {
          str += this.errorPlacePoints[i].name
        }
      }
      if (this.lnglatPoints && this.lnglatPoints.length > 0) {
        str += `正确识别${this.lnglatPoints.length}个坐标点`;
        str += "\n"
      }
      if (this.errorlnglatPoints && this.errorlnglatPoints.length > 0) {
        str += `未正确识别${this.errorlnglatPoints.length}个坐标点:`
        for (let i = 0; i < this.errorlnglatPoints.length; i++) {
          str += this.errorlnglatPoints[i]
          if (i !== this.errorlnglatPoints.length - 1) str += ","
        }
      }
      if (str === "") {
        str = `信息提示：
      请在地名或坐标定位输入框中输入定位信息`
      }
      return str
    }

  },
  methods: {
    loaclLabelPopupClose () {
      this.$emit("close", false)
      this.localParams = {
        checked: false,
        address: "",
        lonOrlat: "1",
        coor: ""
      }
    },
    async mapLocal (type) {
      localMarkers.forEach(item => {
        if (item.remove) item.remove()
      })
      localMarkers = [];
      switch (type) {
        case 'place':
          await this.getPlace()
          this.placePoints.forEach(item => {
            let marker = new mapboxgl.Marker()
              .setLngLat(item.coordinates)
              .addTo(map);
            localMarkers.push(marker)
          })
          let points = this.placePoints.map(item => {
            return item.coordinates
          })
          this.autoLocal(points)
          break;
        case 'lnglat':
          this.lnglatPoints.forEach(item => {
            let marker = new mapboxgl.Marker()
              .setLngLat(item)
              .addTo(map);
            localMarkers.push(marker)
          })

          this.autoLocal(this.lnglatPoints)
          break;
      }
    },
    async mapPlot () {
      let plot;
      await this.getPlace()
      if (window.mapSDK._interactionManager.currentInteraction.object) {
        if (!PlotUtils.checkIsPoint(window.mapSDK._interactionManager.currentInteraction.object)) {
          this.$message.warning("请选择一个点标号!")
          return
        }
        plot = window.mapSDK._interactionManager.currentInteraction.object.toJson().properties;
        if (plot.id) delete plot.id
        if (plot.baseZoom) delete plot.baseZoom
        if (plot.dataSourceName) delete plot.dataSourceName
        plot.styles.forEach(item => {
          if (item.id) delete item.id
          if (item.objectId) delete item.objectId
        });
      }
      if (window.QTMap.mapSDK._selectSet && window.QTMap.mapSDK._selectSet.objectArray && window.QTMap.mapSDK._selectSet.objectArray[0] && window.QTMap.mapSDK._selectSet.objectArray[0]._options) {
        if (!PlotUtils.checkIsPoint(window.QTMap.mapSDK._selectSet.objectArray[0])) {
          this.$message.warning("请选择一个点标号!")
          return
        }
        plot = JSON.parse(JSON.stringify(window.QTMap.mapSDK._selectSet.objectArray[0]._options));
        if (plot.geometry) delete plot.geometry
        plot.styles.forEach(item => {
          if (item.id) delete item.id
          if (item.objectId) delete item.objectId
        });
      }

      if (plot) {
        if (this.lnglatPoints && this.lnglatPoints.length > 0) {
          this.lnglatPoints.forEach(item => {
            plot.controlPoints = item;
            let plotObject = new QTMap.QTMapObject(mapSDK, plot);
            mapSDK._commandManager.do(new QTCommandAdd(mapSDK).bindObject(plotObject))
          })
        }
        if (this.placePoints && this.placePoints.length > 0) {
          this.placePoints.forEach((item,index) => {
            if (this.localParams.checked) {
              let labelStyle = plot.styles.find(item => item.rtti === "QTLabelStyle");
              if (labelStyle) {
                if(index > 0){
                  labelStyle.options.text = labelStyle.options.text.replace(this.placePoints[index-1].name,item.name)
                }else{
                  labelStyle.options.text = labelStyle.options.text + item.name
                }
              } else {
                plot.styles.push(
                  {
                    "rtti": "QTLabelStyle",//注记单元
                    "options": {
                      "text": item.name,//注记内容
                      "label-color": "red",//注记颜色-建议16进制或者rgb格式
                      "label-opacity": 1.00,//注记透明度
                      "label-size": 16,//注记大小
                      "label-type": "黑体",//注记字体 与QTMap.QTMapFontDicts对应
                      "label-rotation": 0,//注记方位角
                      "label-offset": [0, 1.2],//注记偏移 上下，左右
                      "label-anchor": "top",//注记锚点
                      "label-halo-color": "#ffffff",//注记底衬颜色
                      "label-halo-width": -1,//注记底衬宽度，注意为0的时候也会有一点点宽度，所以最好设置为-1
                      "label-visible": true,//注记可见性
                      'label-spacing': 0,//注记文字之间的空隙
                      "enable-rotation": false,//注记是否能调整角度
                      "scale": 1
                    }
                  }
                )
              }
            }
            plot.controlPoints = item.coordinates;
            let plotObject = new QTMap.QTMapObject(mapSDK, plot);
            mapSDK._commandManager.do(new QTCommandAdd(mapSDK).bindObject(plotObject))
          })
        }
      } else {
        this.$message("请选择一个点标号!")
      }
    },
   async changePlaces () {
      this.localParams.coor = ""
      this.lnglatPoints = [];
      this.errorlnglatPoints = [];
      await this.getPlace();
    },
    async getPlace () {
      this.placePoints = [];
      this.errorPlacePoints = [];
      let placePoints=[];
      let errorPlacePoints=[];
      if (!this.localParams.places) return
      let places = this.localParams.places.trim().replace(/，|、/g, ",").split(",");
      for (let i = 0; i < places.length; i++) {
        let res = await this.http.get(this.baseUrl.addressUrl, {
          params: {
            address: places[i]
          }
        })
        if (res.data.code === 200 && res.data.result && res.data.result.tips && res.data.result.tips[0] && res.data.result.tips[0].point) {
          placePoints.push({
            name: places[i],
            coordinates: res.data.result.tips[0].point
          })
        } else {
          errorPlacePoints.push({
            name: places[i],
            coordinates: res.data.result.tips[0].point
          })
        }
      }
      this.placePoints=placePoints;
      this.errorPlacePoints=errorPlacePoints;

    },
    changeLnglat (val) {
      this.localParams.places = "";
      this.placePoints = [];
      this.errorPlacePoints = [];

      this.lnglatPoints = [];
      this.errorlnglatPoints = [];
      if (!val || !val.trim()) return
      let lnglat = val.trim().replace(/，|、/g, ",").split(",")
      if (this.localParams.lonlatFormat === "0") {
        for (let i = 0; i < lnglat.length; i++) {
          if (isNaN(lnglat[i]) || isNaN(lnglat[i + 1]) || Number(lnglat[i + 1]) > 85 || Number(lnglat[i + 1]) < -85 || Number(lnglat[i]) > 180 || Number(lnglat[i]) < -180) {
            this.errorlnglatPoints.push([lnglat[i], lnglat[i + 1]]);
          } else {
            this.lnglatPoints.push([Number(lnglat[i]), Number(lnglat[i + 1])]);
          }
          i++
        }
      } else {
        for (let i = 0; i < lnglat.length; i++) {
          if (isNaN(lnglat[i]) || isNaN(lnglat[i + 1]) || Number(lnglat[i]) > 85 || Number(lnglat[i]) < -85 || Number(lnglat[i+1]) > 180 || Number(lnglat[i+1]) < -180) {
            this.errorlnglatPoints.push([lnglat[i + 1], lnglat[i]]);
          } else {
            this.lnglatPoints.push([Number(lnglat[i + 1]), Number(lnglat[i])]);
          }
          i++
        }
      }
    },

    //判断坐标是否在地图视图范围内
    isInView (coor) {
      var mapBounds = window.map.getBounds();
      if (coor[0] >= mapBounds._sw.lng && coor[0] <= mapBounds._ne.lng && coor[1] >= mapBounds._sw.lat && coor[1] <= mapBounds._ne.lat) {
        return true
      } else {
        return false
      }
    },
    //自动定位
    autoLocal (points) {
      if (points.length === 1) {
        if (!this.isInView(points[0])) {
          map.flyTo({
            center: points[0],
            curve: 1,
            easing (t) {
              return t;
            },
          });
        }
      } else if (points.length > 1) {
        var line = turf.lineString(points);
        var bbox = turf.bbox(line)
        var bound = [[bbox[0], bbox[1]], [bbox[2], bbox[3]]]//西南 东北
        var mapBounds = window.map.getBounds();
        if (!this.isInView(bound[0]) || !this.isInView(bound[1])) {
          let mapDistance = Math.sqrt(Math.pow(mapBounds._ne.lng - mapBounds._sw.lng, 2) + Math.pow(mapBounds._ne.lat - mapBounds._sw.lat, 2));
          let boundDistance = Math.sqrt(Math.pow(bbox[2] - bbox[0], 2) + Math.pow(bbox[3] - bbox[1], 2));
          if (mapDistance >= boundDistance) {
            let center = [(bbox[0] + bbox[2]) / 2, (bbox[1] + bbox[3]) / 2];
            map.flyTo({
              center: center,
              curve: 1,
              easing (t) {
                return t;
              },
            });
          } else {
            map.fitBounds(bound, {
              duration: 500,
              padding: { top: 100, bottom: 100, left: 100, right: 100 },
            });
          }
        }

      }
    },
  }
}
</script>
<style lang="scss" scoped>
.loaclLabelPopup {
  z-index: 1;
  background: #f3f3f3;
  border: solid 1px #0d5da4;
  width: 500px;
  .loaclLabelPopupContainer {
    padding: 20px;
    height: calc(100% - 38px);
    box-sizing: border-box;

    .loaclLabelPopupAddress {
      display: flex;
      align-items: center;
      grid-gap: 40px;
    }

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
      grid-gap: 10px;
      justify-content: space-between;
      align-items: center;
      padding-top: 20px;
      border-top: 2px solid #cfcfcf;
      margin-top: 20px;
      .messageTipContent {
        padding: 10px;
        border: 2px solid #cfcfcf;
        white-space: pre-line;
      }

      .btn {
        background-color: #e6e6e6;
        border: 1px solid #000;
        border-radius: 6px;
        cursor: pointer;
        text-align: center;
        display: flex;
        flex-direction: column;
        padding: 10px 7px;
      }
    }
  }
}
</style>