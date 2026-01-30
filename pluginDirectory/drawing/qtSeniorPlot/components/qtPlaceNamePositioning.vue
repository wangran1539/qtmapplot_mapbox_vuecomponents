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
      <div class="qt-panel-position-title">输入地名</div>
      <textarea
          class="qt-panel-position-textarea"
          v-model="toponymVal"
          @click="onToponymClick"
          :placeholder="placeholder"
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
          <span>文字注记</span>
        </div>
        <div class="qt-panel-position-plot-group">
          <tsbhCheckbox
              v-model="localParams.checked"
              class="qt-panel-position-plot-group-item"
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
      <!-- <div class="qt-panel-position-label">
        <span>文字注记</span>
        <tsbhCheckbox label="文字注记" v-model="localParams.checked" />
      </div> -->
      <!-- <div class="qt-panel-position-item">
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
let createRangeObjList = [];
import qtInfoComponent from "./qtInfoComponent.vue";

let plotObjList = [];
export default {
  name: "qtPlaceNamePositioning",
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
          "输入单个或者多个地名名称，自动在地图上进行定位标注。",
          "在两个地名之间，使用顿号、逗号、分号、空格、回车符其中的一种符号，进行间隔。",
        ];
      },
    },
  },
  data() {
    return {
      plotTypeVal: "定位点",
      checkboxVal: "3",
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
      localParams: {
        checked: false,
      },
      placePoints: [],
      errorPlacePoints: [],
      errorlnglatPoints: [],
      placeholder: '北京、天津、上海、重庆',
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
        await this.getPlace();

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
        // console.log(this.placePoints, "asdasdf  placePoints");
        if (this.placePoints && this.placePoints.length > 0) {
          plotObjList = [];
          mapSDK._selectSet.removeAll();
          this.placePoints.forEach((item, index) => {
            if (this.localParams.checked) {
              let labelStyle = get2DStyle.find(
                  (item) => item.rtti === "QTLabelStyle"
              );
              if (labelStyle) {
                if (index > 0) {
                  labelStyle.options.text = labelStyle.options.text.replace(
                      this.placePoints[index - 1].name,
                      item.name
                  );
                } else {
                  labelStyle.options.text = labelStyle.options.text + item.name;
                }
              } else {
                get2DStyle.children.push({
                  rtti: "QTLabelStyle", //注记单元
                  options: {
                    text: item.name, //注记内容
                    "label-color": "red", //注记颜色-建议16进制或者rgb格式
                    "label-opacity": 1.0, //注记透明度
                    "label-size": 16, //注记大小
                    "label-type": "黑体", //注记字体 与QTMap.QTMapFontDicts对应
                    "label-rotation": 0, //注记方位角
                    "label-offset": [0, 1.2], //注记偏移 上下，左右
                    "label-anchor": "top", //注记锚点
                    "label-halo-color": "#ffffff", //注记底衬颜色
                    "label-halo-width": -1, //注记底衬宽度，注意为0的时候也会有一点点宽度，所以最好设置为-1
                    "label-visible": true, //注记可见性
                    "label-spacing": 0, //注记文字之间的空隙
                    "enable-rotation": false, //注记是否能调整角度
                    scale: 1,
                  },
                });
              }
            }
            plot.controlPoints = item.coordinates;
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
      } else {
        this.$message("请选择一个点标号!");
      }
    },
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
    removeAll() {
      if (plotObjList && plotObjList.length) {
        plotObjList.forEach((item) => {
          if (item && item.remove) {
            item.remove();
          }
        });
      }
      plotObjList = [];
    },
    async getPlace() {
      this.placePoints = [];
      this.errorPlacePoints = [];
      let placePoints = [];
      let errorPlacePoints = [];
      // if (!this.toponymVal) return;
      let copyToponymVal = this.toponymVal || this.placeholder
      let places = copyToponymVal
          .trim()
          .replace(/，|、|,|;|\s|\r\n|''/g, ",")
          .split(",")
          .filter((item) => item !== "" && !item.includes("个地名"));
      // console.log(places, "places");
      for (let i = 0; i < places.length; i++) {
        let res = await this.http.get(this.baseUrl.addressUrl, {
          params: {
            address: places[i],
          },
        });
        if (
            res.data.code === 200 &&
            res.data.result &&
            res.data.result.tips &&
            res.data.result.tips[0] &&
            res.data.result.tips[0].point
        ) {
          placePoints.push({
            name: places[i],
            coordinates: res.data.result.tips[0].point,
          });
        } else {
          errorPlacePoints.push({
            name: places[i],
            coordinates: [],
          });
        }
      }
      this.placePoints = placePoints;
      this.errorPlacePoints = errorPlacePoints;
      this.addResultMsg(this.placePoints.length, this.errorPlacePoints.length);
    },
    messageTip() {
      let str = "";
      if (this.placePoints && this.placePoints.length > 0) {
        str += `${this.placePoints.length}个地名:\n`;
        for (let i = 0; i < this.placePoints.length; i++) {
          str += this.placePoints[i].name;
          if (i !== this.placePoints.length - 1) str += "\n";
        }
        str += "\n";
      }
      // if (this.errorPlacePoints && this.errorPlacePoints.length > 0) {
      //   str += `未检索到${this.errorPlacePoints.length}个定位点:`
      //   for (let i = 0; i < this.errorPlacePoints.length; i++) {
      //     str += this.errorPlacePoints[i].name
      //   }
      // }
      if (str === "") {
        str = `信息提示：
      请在地名输入框中输入地名信息`;
        this.toponymVal = '';
        this.placeholder = str;
      } else {
        this.toponymVal = str;
        this.placeholder = '北京、天津、上海、重庆';
      }
      // return str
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
      box-sizing: border-box;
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
::v-deep .tsbhCheckbox .tsbhCheckboxInput .tsbhCheckboxInputSelect {
  font-size: 0px;
}
</style>