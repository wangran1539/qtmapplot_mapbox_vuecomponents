<template>
  <div class="qt-panel">
    <div class="qt-panel-title">
      <div
          class="qt-panel-title-icon"
          v-html="icon"
          :style="{ backgroundColor: !icon ? '#0D5DA4' : '' }"
      ></div>
      <span class="qt-panel-title-label">{{ label }}</span>
      <qtInfoComponent
        :infoList="descInfoArr"
        class="qt-panel-desc"
    ></qtInfoComponent>
    </div>
    
    <div class="qt-panel-position">
      <div class="qt-panel-position-title">输入坐标</div>
      <textarea
          class="qt-panel-position-textarea"
          v-model="toponymVal"
          :placeholder='placeholder'
          @click="onToponymClick"
      >
      </textarea>
      <button
          class="qt-panel-position-textarea-clear"
          ref="toponymClearRef"
          @click="onToponymClearClick"
      >
        清空所有
      </button>
      <div class="qt-panel-position-item">
        <div class="qt-panel-position-plot-label">
          <span>标号类型</span>
        </div>
        <div class="qt-panel-position-plot-group">
          <tsbhRadio label="定位点" v-model="plotTypeVal" radioKey="定位点"/>
          <tsbhRadio
              class="tsbhRadio_right"
              label="当前选择的标号"
              v-model="plotTypeVal"
              radioKey="当前选择的标号"
          />
        </div>
      </div>
      <div class="qt-panel-position-item">
        <div class="qt-panel-position-plot-label">
          <span>连接方式</span>
        </div>
        <div class="qt-panel-position-plot-group">
          <qtSelectImg
              class="qt-panel-position-plot-group-item"
              v-model="connectionVal"
              :selectList="connectionSelectList"
              @change="onConnectionChange"
          />
        </div>
      </div>
      <!-- <div class="qt-panel-position-plottype">
        <span>标号类型</span>
        <tsbhRadio label="定位点" v-model="plotTypeVal" radioKey="定位点" />
        <tsbhRadio
          label="当前选择的标号"
          v-model="plotTypeVal"
          radioKey="当前选择的标号"
        />
      </div>
      <div class="qt-panel-position-item">
        <qtSelectImg
          class="qt-panel-position-item"
          v-model="connectionVal"
          label="连接方式"
          :selectList="connectionSelectList"
          @change="onConnectionChange"
        />
      </div> -->
      <div class="qt-panel-position-btn">
        <button @click="mapPlot">标注</button>
        <button @click="removeAll">清除标注</button>
      </div>
    </div>
  </div>
</template>

<script>
import qtInfoComponent from "./qtInfoComponent.vue";

let plotObjList = [];
export default {
  name: "qtCoordinatePositioning",
  components: {
    qtInfoComponent,
  },
  props: {
    http: null,
    baseUrl: null,
    icon: {
      type: String,
      default: () => {
        return "";
      },
    },
    label: {
      type: String,
      default: () => {
        return "";
      },
    },
    descInfoArr: {
      type: Array,
      default: () => {
        return [
          "输入单个或者多个经纬度坐标点，自动在地图上进行定位标注。",
          "经纬度坐标支持度分秒格式和十进制格式，一次输入只能使用其中一种格式；经纬度标识可使用英文或中文；东西南北标识可使用中英文或正负号。",
          "经度、纬度的间隔可使用一种间隔符号，两个经纬度之间可使用另一种符号。",
        ];
      },
    },
  },
  data() {
    return {
      plotTypeVal: "定位点",
      toponymVal: "",
      // 连接方式
      connectionVal: 0,
      connectionSelectList: [
        {label: "无", value: 0},
        {label: "顺序连线", value: "seq"},
        {label: "辐射连线", value: "radiation"},
        {label: "网状连线", value: "net"},
        {label: "随机连线", value: "random"},
      ],
      lnglatPoints: [],
      errorlnglatPoints: [],
      placeholder: '116.2445，39.5430，117.1310，39.0809，121.3032，31.1423，106.3544，29.2933',
    };
  },
  watch: {
    toponymVal(newVal, oldVal) {
      if (!newVal) {
        this.onToponymClearClick();
      }
    },
  },
  methods: {
    addLine() {
      let _this = this;
      // try {
      if (
          QTMap.QTAdvancedMapUtils.relationConnectionsUtils &&
          QTMap.QTAdvancedMapUtils.relationConnectionsUtils.create
      ) {
        let options = {
          type: "seq", // this.connectionVal
          "line-color": this.lineColor,
          "line-width": this.lineWidth,
          "line-dashtype": this.wireTypeVal,
        };
        if (this.ifRelationShipName) {
          options.relation = "关系连线";
        }
        QTMap.QTAdvancedMapUtils.relationConnectionsUtils.options = options;
        QTMap.QTAdvancedMapUtils.relationConnectionsUtils.create(function (
            res
        ) {
          if (res.code === 1) {
            _this.$message.success(_this.label + "成功");
          } else {
            _this.$message.error(res.msg);
          }
        });
      } else {
        this.$message.error(this.label + "工具加载失败");
      }
      // } catch (e) {
      //   this.$message.error("高级工具加载异常，检查功能引用");
      // }
    },
    async mapPlot() {
      let plot;
      if (this.plotTypeVal === "定位点") {
        plot = {
          styles: [
            {
              name: "2D样式",
              rtti: "QT2DStyleNode",
              visible: true,
              options: {
                "layer-opacity": 1,
              },
              children: [
                {
                  name: "点符号",
                  rtti: "QTSymbolStyle",
                  visible: true,
                  options: {
                    "layer-opacity": 1,
                    type: "10:202000003100",
                    width: 40,
                    height: 40,
                    color: "red",
                    opacity: 1,
                    isMirror: false,
                    isMirrorY: false,
                    rotation: 0,
                    offset: [0, 0],
                    scale: 1,
                    text: null,
                    "svg-text": "",
                    "svg-text-offset": [0, 0],
                    "svg-text-fill": "#000000",
                    "svg-stroke-width": 1,
                    "svg-inner-lining-color": "#00000000",
                    "svg-outer-lining-color": "#00000000",
                    xAnchor: 50,
                    yAnchor: 50,
                  },
                  children: [],
                },
                {
                  name: "点注记",
                  rtti: "QTLabelStyle",
                  visible: true,
                  options: {
                    "layer-opacity": 1,
                    text: "",
                    "label-color": "red",
                    "label-opacity": 1,
                    "label-spacing": 0,
                    "label-size": 16,
                    "label-type": "黑体",
                    "label-anchor": "top",
                    "label-halo-color": "white",
                    "label-halo-width": -1,
                    "label-rotation": 0,
                    "label-offset": [0, 1.2],
                    scale: 1,
                    "enable-rotation": false,
                    "text-max-width": 10,
                    "text-justify": "center",
                  },
                },
              ],
            },
          ],
          plotType: "point",
          attributes: {
            plotName: "点符号",
            plotVerCode: "10:202000003100",
            plotDrawType: "point",
          },
        };
      } else {
        if (window.mapSDK._interactionManager.currentInteraction.object) {
          if (
              !PlotUtils.checkIsPoint(
                  window.mapSDK._interactionManager.currentInteraction.object
              )
          ) {
            this.$message.warning("请选择一个点标号!");
            return;
          }
          plot =
              window.mapSDK._interactionManager.currentInteraction.object.toJson()
                  .properties;
        }
        if (
            window.QTMap.mapSDK._selectSet &&
            window.QTMap.mapSDK._selectSet.objectArray &&
            window.QTMap.mapSDK._selectSet.objectArray[0] &&
            window.QTMap.mapSDK._selectSet.objectArray[0]._options
        ) {
          if (
              !PlotUtils.checkIsPoint(
                  window.QTMap.mapSDK._selectSet.objectArray[0]
              )
          ) {
            this.$message.warning("请选择一个点标号!");
            return;
          }
          plot = JSON.parse(
              JSON.stringify(
                  window.QTMap.mapSDK._selectSet.objectArray[0]._options
              )
          );
        }
      }

      if (plot) {
        // await this.getPlace();
        this.changeLnglat();
        if (plot.geometry) delete plot.geometry;
        if (plot.id) delete plot.id;
        if (plot.baseZoom) delete plot.baseZoom;
        if (plot.dataSourceName) delete plot.dataSourceName;

        let getStyle = plot.styles.find((r) => r.rtti === "QT2DStyleNode");
        let get2DStyle;
        if (getStyle && getStyle.children) {
          get2DStyle = getStyle.children;
        } else {
          get2DStyle = plot.styles;
        }
        if (get2DStyle && get2DStyle.length) {
          get2DStyle.forEach((item) => {
            if (item.id) delete item.id;
            if (item.objectId) delete item.objectId;
          });
        }

        // this.messageTip();
        if (this.lnglatPoints && this.lnglatPoints.length > 0) {
          plotObjList = [];
          mapSDK._selectSet.removeAll();
          this.lnglatPoints.forEach((item) => {
            plot.controlPoints = item;
            let plotObject = new QTMap.QTMapObject(mapSDK, plot);
            plotObject.baseZoom = mapSDK.getDrawPlotZoom();
            plotObjList.push(plotObject);
            mapSDK._commandManager.do(
                new QTCommandAdd(mapSDK).bindObject(plotObject)
            );
            mapSDK._selectSet.addObject(plotObject);
          });
          if (this.connectionVal !== 0) {
            this.addLine();
          }
        }
        this.addResultMsg(this.lnglatPoints.length || 0, 0);
      } else {
        this.$message("请选择一个点标号!");
      }
    },
    changeLnglat(val) {
      this.lnglatPoints = [];
      // this.errorlnglatPoints = [];

      let copyToponymVal = this.toponymVal || this.placeholder;
      if (copyToponymVal.trim().includes("个坐标")) {
        copyToponymVal = copyToponymVal.split("个坐标：")[1];
      }

      let lnglat = copyToponymVal
          .trim()
          .replace(/，|、|,|;|\s|\r\n|[\u4e00-\u9fa5]/g, ",")
          .split(",")
          .filter((item) => item !== "");
      for (let i = 0; i < lnglat.length; i++) {
        if (
            isNaN(lnglat[i]) ||
            isNaN(lnglat[i + 1]) ||
            Number(lnglat[i + 1]) > 85 ||
            Number(lnglat[i + 1]) < -85 ||
            Number(lnglat[i]) > 180 ||
            Number(lnglat[i]) < -180
        ) {
          // this.errorlnglatPoints.push([lnglat[i], lnglat[i + 1]]);
        } else {
          this.lnglatPoints.push([Number(lnglat[i]), Number(lnglat[i + 1])]);
        }
        i++;
      }
    },
    messageTip() {
      let str = "";
      if (this.lnglatPoints && this.lnglatPoints.length > 0) {
        str += `${this.lnglatPoints.length}个坐标：\n`;
        this.lnglatPoints.forEach((item) => {
          str += `${item[0]}，${item[1]}\n`;
        });
      }
      if (str === "") {
        str = `信息提示：
      请在坐标定位输入框中输入定位信息`;
        this.toponymVal = '';
        this.placeholder = str;
      } else {
        this.toponymVal = str;
        this.placeholder = '116.2445，39.5430，117.1310，39.0809，121.3032，31.1423，106.3544，29.2933';
      }
    },
    removeAll() {
      if (plotObjList && plotObjList.length) {
        plotObjList.forEach((item) => {
          if (item && item.remove) {
            item.remove();
          }
        });
      }
      plotObjList = [];
      QTMap.QTAdvancedMapUtils.relationConnectionsUtils.remove();
    },
    onToponymClick(e) {
      if (this.toponymVal) {
        let toponymClearRef = this.$refs.toponymClearRef;
        toponymClearRef.style.top = e.y + "px";
        toponymClearRef.style.left = e.x + 10 + "px";
        toponymClearRef.style.display = "block";
      }
    },
    onToponymClearClick() {
      let toponymClearRef = this.$refs.toponymClearRef;
      toponymClearRef.style.display = "none";
      this.toponymVal = "";
    },
    onConnectionChange(v) {
      // console.log(v);
    },
    // 添加结果提示框
    addResultMsg(sNum = 0, eNum = 0) {
      this.$message({
        dangerouslyUseHTMLString: true,
        message: `<strong>已识别${sNum}个，未识别${eNum}个</strong>`
      })
    }
  },
};
</script>

<style lang="scss" scoped>
.qt-panel {
  display: flex;
  flex-direction: column;
  margin: 0 auto;
  margin-top: 30px;

  .qt-panel-title {
    display: flex;
      transform: translate(-30%,-10px);
      width: fit-content;
      align-items: center;
      .qt-panel-title-icon {
      width: 22px;
      height: 22px;
    }

    .qt-panel-title-label {
      padding-left: 5px;
      line-height: 26px;
      font-family: 微软雅黑;
      font-size: 16px;
      color: rgb(13, 93, 164);
    }
  }

  .qt-panel-desc {
   margin-left: 10px;
  }

  .qt-panel-position {
    display: flex;
    flex-direction: column;

    .qt-panel-position-title {
      font-size: 14px;
      line-height: 32px;
      color: rgb(0, 0, 0);
    }

    .qt-panel-position-textarea {
      border: 1px solid #808080;
      background-color: #fff;
      resize: none;
      outline: none;
      cursor: pointer;
      font-size: 14px;
      height: 160px;
      padding: 6px 8px;
    }

    .qt-panel-position-textarea-clear {
      position: fixed;
      z-index: 100;
      display: none;
      border: 1px solid;
      cursor: pointer;
      background-color: #fff;
      padding: 3px 6px;
    }

    .qt-panel-position-textarea-clear:hover {
      background-color: rgba(128, 128, 128, 0.1294117647);
    }

    .qt-panel-position-item {
      margin-top: 10px;
      display: flex;
      flex: 1;
      justify-content: flex-start;
      line-height: 32px;

      .qt-panel-position-plot-label {
        span {
          margin-right: 12px;
          font-size: 15px;
        }
      }

      .qt-panel-position-plot-group {
        display: flex;
        flex-direction: row;
        // width: calc(100% - 70px);
        flex: 1;

        .tsbhRadio_right {
          margin-left: 10px;
        }

        .qt-panel-position-plot-group-item {
          height: 32px;
          flex: 1;
        }
      }
    }

    .qt-panel-position-btn {
      display: flex;
      justify-content: space-around;
      margin-top: 18px;

      button:hover {
        background: rgba(128, 128, 128, 0.3);
      }

      button {
        width: 96px;
        height: 32px;
        border-radius: 4px;
        border: 1px solid;
        cursor: pointer;
        background-color: #80808021;
      }
    }
  }
}
</style>