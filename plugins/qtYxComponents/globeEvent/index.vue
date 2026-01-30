<!-- 全球热点事件态势 -->
<template>
  <div v-if="visible">

    <!-- 事件详情 (蔡英文)-->
    <div class="imgBox" v-show="showPic">
      <div class="boxDiv"><img class="imgTitle" :src="ozfx" /></div>
      <div class="boxDiv"><img class="imgTitle" :src="dbfx" /></div>
      <div class="boxDiv"><img class="imgTitle" :src="xbfx" /></div>
      <div class="boxDiv"><img class="imgTitle" :src="nbfx" /></div>
      <div class="boxDiv"><img class="imgTitle" :src="bbfx" /></div>
    </div>
  </div>
</template>
  
<script>
let plotListObj = {},
  polygonList = [];
import { circleData, circleExtendData } from "./circle.js";
import { DashBoardClass } from "./cApi.js";
import { imgPopupChangeData, savePopupInfo } from "../baseSituation/popupChangeData";
import domToMarker from "./domToMarker";
import { YXUtils } from '../utils';
import { rmsj } from "./rmsj";
let jsjdPopupObjectArr = {};
let markerArr = {};
let dashBoard;
export default {
  components: {

  },
  props: ['baseUrl'],
  data () {
    return {
      showPic: false,
      ozfx: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/hotEventImage/update1.png`,
      dbfx: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/hotEventImage/update5.png`,
      xbfx: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/hotEventImage/update2.png`,
      nbfx: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/hotEventImage/update3.png`,
      bbfx: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/hotEventImage/update4.png`,
      eventName: "", //当前热点
      eventShow: false,
      isDip: true, //外交切换
      hasDip: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/hotEventImage/update7.png`,
      noDip: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/hotEventImage/update8.png`,
      topicListUrl: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/hotEventImage/181.png`,
      leftCloseImage: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/hotEventImage/1917.png`,
      visible: false, //全球事件显隐
      topicListVisble: true, //话题显隐
      ganttTableVisible: false, //甘特图显隐
      tableName: "全球事件甘特图",
      timeFilterValue: "最近两周",
      eventFilterValue: "",
      timeFilterList: [
        {
          label: "最近一周",
          value: 1,
        },
        {
          value: 2,
          label: "最近两周",
        },
        {
          value: 3,
          label: "最近一月",
        },
      ],
      eventFilterList: [
        {
          label: "蔡英文窜访美国事件专题",
          value: 1,
        },
        {
          label: "美加强西太周边力量部署",
          value: 2,
        },
        {
          label: "东部战区进行解放台湾军事演习",
          value: 3,
        },
      ],
      typeValue: ["政治", "军事", "外交"],

      ImageData: {
        type: "Feature",
        properties: {
          id: "t5img",
          type: "空军",
          attributes: {
            popup: {
              type: "M全球驻军部队",
              plotType: "10:101060101003",
              name: "岩国空军基地",
              popupType: "jsjdChangeData",
            },
          },
          name: "第1航空队",
          affiliatio: null,
          task: null,
          hq: null,
        },
        geometry: {
          type: "Point",
          coordinates: [28.29574267155391, 53.066202509102173],
        },
        popupImg: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/hotEventImage/update6.png`,
      },
    };
  },
  methods: {
    startScene () {
      //  加载地理圆
      this.loadCircle()
      // 加载仪表盘
      this.loadYBP();
    },
    loadYBP () {
      if (!dashBoard) {
        dashBoard = new DashBoardClass(this.baseUrl);
      }

      circleData.features.map((v) => {
        var center
        if (v.geometry.center) {
          center = v.geometry.center
        } else {
          var polygon = turf.polygon(v.geometry.coordinates[0]);
          center = turf.centroid(polygon).geometry.coordinates;
        }

        var obj = {
          id: YXUtils.getUUid(),
          coordinates: center,
          value: v.properties.value,
          title: v.properties.name || "南海态势",
          country: v.properties.country,
          circleBackground: 'rgba(158, 208, 190, 0.5)',
          circleLineColor: 'red'
        };
        dashBoard.add(obj);
      });

      circleExtendData.forEach((o) => {

        var center
        if (o.center) {
          center = o.geometry.center
        } else {
          var polygon = turf.polygon(o.shapCordinates[0]);
          center = turf.centroid(polygon).geometry.coordinates;
        }
        var obj = {
          id: YXUtils.getUUid(),
          coordinates: center,
          value: o.value,
          title: o.name || "南海态势",
          country: o.country,
          circleBackground: 'rgba(158, 208, 190, 0.5)',
          circleLineColor: 'red'
        };
        dashBoard.add(obj);
      });
    },
    loadCircle () {
      // circleData
      circleData.features.map((v) => {
        this.addPolygon(v.geometry.coordinates[0][0]);
      });

      circleExtendData.map(v => {
        this.addPolygon(v.shapCordinates[0][0]);
      })
    },
    addPolygon (coor) {
      let option = {
        id: YXUtils.getUUid(), //唯一值
        plotType: "polygon", //绘制类型
        controlPoints: coor,
        styles: [
          //必填
          {
            rtti: "QTLineStyle", //线单元
            options: {
              "line-color": "#ff0000", //线颜色-建议16进制或者rgb格式
              "line-width": 4, //线宽度
              "line-dasharray": [1, 1], //虚线的间隔比例,如果为[1,0]则绘制的是实线，注意不能为空
              "line-opacity": 1, //线透明度
            },
          },
          {
            rtti: "QTFillStyle", //线单元
            options: {
              "fill-color": "#a5d5c0", //线颜色-建议16进制或者rgb格式
              "fill-opacity": 0.4, //线透明度
            },
          },
        ],
      };

      var plot = new QTMap.QTMapObject(QTMap.mapSDK, option);
      plot.addToMap();
      polygonList.push(plot);
    },
    eventDetialsClose () {
      this.eventName = "";
      this.showPic = true;
      this.ganttTableVisible = true;
    },
    // 关闭
    remove () {
      this.visible = false;
      this.eventName = '';
      this.eventFilterValue = '';
      this.topicListVisble = false;
      this.ganttTableVisible = false;
      this.closeMapFeature();
      this.removeRdsj();
      this.addWarCountry("none");
      this.removeScene();
    },
    removeScene () {
      for (var i = 0; i < polygonList.length; i++) {
        if (polygonList[i]) {
          polygonList[i].remove();
        }
      }
      polygonList.splice(0);
      if (dashBoard) {
        dashBoard.removeAll();
        dashBoard = undefined;
      }
    },
    closeMapFeature () {
      for (let i in jsjdPopupObjectArr) {
        if (jsjdPopupObjectArr[i].jsjdPopupObject) {
          jsjdPopupObjectArr[i].jsjdPopupObject.remove();
        }
      }
      for (let i in markerArr) {
        if (markerArr[i].marker) {
          markerArr[i].marker.remove();
        }
      }
    },
    // 打开
    addToMap () {
      this.visible = true;
      this.topicListVisble = true;
      YXUtils.setCameraByName('热点事件')
      // this.onlyChoosePic(this.ImageData);
      // eventData.forEach((v) => {
      //   this.loadPopup(v.ImageData);
      //   this.choosePic(v.ImagePoint);
      // });
      this.addRmsj();
      this.addWarCountry("visible");
      this.showPic = true;
      this.startScene();
      map.setProjection("mercator"); //切换二维
    },

    removeRdsj () {
      for (let item in plotListObj["热门事件位置"]) {
        if (plotListObj["热门事件位置"][item] && plotListObj["热门事件位置"][item].remove) {
          plotListObj["热门事件位置"][item].remove();
        } else {
          mapSDK.combimethod.removeWaveById(plotListObj["热门事件位置"][item])
        }

        delete plotListObj["热门事件位置"][item];
      }
      plotListObj["热门事件位置"] = null;
    },

    //添加热门事件
    addRmsj () {
      let rmsjData = rmsj["热门事件位置"].features;
      plotListObj["热门事件位置"] = {};
      for (let item in rmsjData) {
        plotListObj["热门事件位置"][item] = {};
        let data = rmsjData[item];
        if (data.properties.type == "事件") {
          let jsjdPopupObject = new QTMap.QTPlotPopup(
            mapSDK,
            this.rdsjPopup(data, item)
          );
          jsjdPopupObject.addToMap(jsjdPopupObject);
          // jsjdPopupObject.addMoveDragCallBack((e) => {
          // savePopupInfo({
          //   id: e.id,
          //   armLength: e.lineLength,
          //   rotationAngle: e.rotation,
          //   parallelLineLength: e.parallelLineLength,
          // });
          //   data.properties.rotationAngle = e.rotation;
          //   data.properties.armLength = e.lineLength;
          // });
          plotListObj["热门事件位置"][item] = jsjdPopupObject;
          let gjEventPlot = mapSDK.combimethod.playWaveByPosition(data.geometry.coordinates, {
            code: "10:123010000100",
            loopCount: 1,// 循环次数
            color: 'rgb(255, 0, 0)', // 扩散波颜色
            radius: 30,// 扩散波半径
            radiusScale: 2,// 波动倍数
            waveType: 'circle', // 波动类型
            unlimitLoop: true, // 是否是无限循环
            unlimitRound: 500, // 一次循环时间, 配合unlimitLoop使用
            opacity: 0.8, // 透明度
          })
          // let gjEventPlot = new QTMap.QTEventPlot(mapSDK, {
          //   id: "gjEventPlot" + item,
          //   radius: 30,
          //   color: "rgb(255, 0, 0)",
          //   controlPoints: data.geometry.coordinates,
          //   delayTime: Infinity,
          //   visible: true,
          // });
          // gjEventPlot.addToMap();
          plotListObj["热门事件位置"]["gjEventPlot" + item] = gjEventPlot;
        } else {
          let box = document.createElement("div");
          let textEl = document.createElement("div");
          textEl.innerText = data.properties.name;
          textEl.style.textAlign = "center";
          textEl.style.fontSize = "16px";
          textEl.style.marginTop = "-6px";
          textEl.style.textShadow =
            "0px 2px #fff, 2px 0px #fff, -2px 0px #fff, 0px -2px #fff";
          let el = document.createElement("img");
          el.className = "marker";
          el.src = `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/baozha.svg`;
          el.style.width = "50px";
          if (data.properties.type == "小炸点") {
            el.style.width = "24px";
          } else if (data.properties.type == "热点") {
            el.style.width = "30px";
            el.src = `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/redian.svg`;
          }
          box.style.textAlign = "center";
          box.appendChild(el);
          box.appendChild(textEl);
          let marker = new mapboxgl.Marker(box)
            .setLngLat(data.geometry.coordinates)
            .addTo(map);
          plotListObj["热门事件位置"][item] = marker;
        }
      }
    },

    addWarCountry (visible) {
      // 临时补丁

      //重度
      map.setLayoutProperty("war_world_country_severe", "visibility", visible);
      map.setLayoutProperty(
        "war_world_country_severe_line",
        "visibility",
        visible
      );
      //中度
      map.setLayoutProperty(
        "war_world_country_moderate",
        "visibility",
        visible
      );
      map.setLayoutProperty(
        "war_world_country_moderate_line",
        "visibility",
        visible
      );
      //轻度
      map.setLayoutProperty("war_world_country_mild", "visibility", visible);
      map.setLayoutProperty(
        "war_world_country_mild_line",
        "visibility",
        visible
      );
    },

    rdsjPopup (data, index) {
      data.img = `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/guoqi/${data.properties.country}.svg`;

      let dom = document.createElement("div");
      // dom.id = data.id
      dom.classList.add("jsjdPopup");
      //
      dom.innerHTML += `<div class="jsjdPopupmain" style="box-shadow:0px 0px 4px 1px #8e8e8e">
        <div class="jsjdPopuptitle" style='background:#fff;color:#000;display:flex;padding:5px 5px;'>
         <img src='${data.img}' class='jsjdPopupcontent_box' style=" width: 30px;
  height: 100%;
  box-sizing: border-box;
  border: 1px solid rgba(78, 107, 158);">
         <div style="margin-left:10px;font-size: 18px;"> ${data.properties.title}</div>
        </div>
      </div>`;
      let jsjdPopupObject = {
        id: data.properties.id + index,
        coordinates: data.geometry.coordinates,
        type: "geographical",
        popupDom: dom,
        lineType: "broken",
        connectionDomId: data.properties.id + index + "alignPopup",
        lineLength: 100,
        rotation: -45,
        parallelLineLength: 0.1,
        linearGradient: ["#8b8b8b8e", "#222222"],
        visible: false,
      };
      return jsjdPopupObject;
    },

    // 打开甘特图
    openGanttTable () {
      this.showPic = true;
      this.ganttTableVisible = true;
      this.topicListVisble = false;
    },
    // 返回话题列表
    ganttTableClose () {
      this.showPic = false;
      this.ganttTableVisible = false;
      this.topicListVisble = true;
      this.eventFilterValue = [];
    },
    eventFilterChange (v) {
      if (v == 1) {
        this.eventName = "cyw";
        this.closeMapFeature();
        this.showPic = false;
        this.ganttTableVisible = false;
        this.topicListVisble = false;
        // this.$refs.eventDetails.moreAnlyseClose()
        this.$refs.eventDetail.showCyw = true
      }
    },
    Checkboxchecked (v) {
      if (v.includes("外交")) {
        this.isDip = true;
      } else {
        this.isDip = false;
      }
    },

    imgPopupChangeData (data) {
      // 弹窗dom
      let dom = document.createElement("div");
      dom.id = data.id;
      dom.classList.add("imgPopup");
      dom.innerHTML += `<div class="imgPopupmain">
  <img width="20px" src='${data.popupImg}'>
  </div>`;
      return dom;
    },

    // 加载弹框
    loadPopup (data) {
      let jsjdPopupObject = new QTMap.QTPlotPopup(
        mapSDK,
        this.screenPopup(data)
      );
      jsjdPopupObject.addToMap(jsjdPopupObject);
      jsjdPopupObject.addMoveDragCallBack((e) => {
        savePopupInfo({
          id: e.id,
          armLength: e.lineLength,
          rotationAngle: e.rotation,
          parallelLineLength: e.parallelLineLength,
        });
        data.properties.attributes.popup.rotationAngle = e.rotation;
        data.properties.attributes.popup.armLength = e.lineLength;
      });
      jsjdPopupObjectArr[data.properties.id] = {
        jsjdPopupObject,
      };
    },
    // 生成图片弹框数据
    screenPopup (data) {
      let jsjdDom = imgPopupChangeData({
        id: data.properties.id + "alignPopup",
        popupImg: data.popupImg,
      });
      let findData = window.popupPosAngData.find(
        (r) => r.id === data.properties.id
      );
      if (findData) {
        if (data.properties.attributes && data.properties.attributes.popup) {
          data.properties.attributes.popup = {
            ...data.properties.attributes.popup,
            ...findData,
          };
        }
      }
      var popupObject = {
        id: data.properties.id, //唯一值 必填
        coordinates: data.geometry.coordinates, // 坐标,必填 一般与绑定的点目标相同
        type: "geographical", //地理对齐 必填
        popupDom: jsjdDom, //弹窗dom,必填，为创建好的element元素，为弹窗最终显示的窗内内容
        lineType: "broken",
        connectionDomId: data.properties.id + "alignPopup", //连接线唯一值
        // lineLength: 300, //线长 像素单位
        // rotation: -20, //方位角
        lineLength:
          parseFloat(data.properties.attributes.popup.armLength) || 100,
        rotation:
          parseFloat(data.properties.attributes.popup.rotationAngle) || -45,
        parallelLineLength: 0.1,
        linearGradient: ["#8b8b8b8e", "#222222"],
        attributes: {
          //自定义属性，可以随意添加字段与值
          area: "全美",
          type: data.properties.type,
        },
      };
      return popupObject;
    },

    screenDom (data) {
      let jsjdDom = this.imgPopupChangeData({
        id: data.properties.id + "alignPopup",
        popupImg: data.popupImg,
      });
      return jsjdDom;
    },
    choosePic (data) {
      let option = this.screenDom(data);
      let marker = new domToMarker({
        dom: option,
        position: data.geometry.coordinates,
      });
      marker.init();
      markerArr[data.properties.id] = { marker };
    },
    onlyChoosePic (data) {
      let option = this.onlyScreenDom(data);
      let marker = new domToMarker({
        dom: option,
        position: data.geometry.coordinates,
      });
      marker.init();
      markerArr[data.properties.id] = { marker };
    },
    onlyScreenDom (data) {
      let jsjdDom = imgPopupChangeData({
        id: data.properties.id + "alignPopup",
        popupImg: data.popupImg,
      });
      return jsjdDom;
    },
  },
  mounted () {
  }
};
</script>
  
<style lang="scss" scoped>
.imgBox {
  z-index: 10;
  display: flex;
  position: absolute;
  width: 1100px;
  top: 75px;
  margin: 0 15px;
  left: 50%;
  // width: 44%;
  // transform: translate(-50%, 0);
  position: absolute;
  left: 369px;
  top: -150px;
}

.imgTitle {
  width: 100%;
}

.boxDiv {
  width: 25%;
}

.split {
  height: 60%;
  width: 1px;
  background: url(../image/hotEventImage/a14间隔线.png) no-repeat;
  background-size: 1px 100%;
  margin: 0 10px;
}

.topicList {
  width: 374px;
  position: fixed;
  left: 10px;
  top: 79px;
  z-index: 20;

  .leftClose {
    position: absolute;
    right: 26px;
    top: 24px;
  }

  .ganttChart {
    background: url(../image/hotEventImage/a2.png) no-repeat;
    width: 80px;
    height: 27px;
    background-size: 80px 27px;
    position: absolute;
    top: 22px;
    left: 232px;
    cursor: pointer;
  }
}

.ganttTable {
  width: 1600px;
  height: 1000px;
  position: fixed;
  top: 190px;
  left: calc(50% - 800px);
  z-index: 20;
  background: #ffffff80;
  // transform: translateX(-800px);
  border-radius: 8px;

  .tableInner {
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    background: url(../image/hotEventImage/a21.png) no-repeat;
    background-size: 100% 100%;

    .tableHeader {
      width: 1560px;
      height: 55px;
      position: absolute;
      top: 14px;
      left: 50%;
      transform: translateX(-780px);
      display: flex;
      justify-content: space-between;
      align-items: center;

      .tableHeaderLeft {
        display: flex;

        .tableTitle {
          color: #0c4295;
          font-size: 22px;
          display: flex;
          align-content: center;
          justify-content: center;
          align-items: center;
          font-weight: 800;
          margin-right: 38px;
        }

        .filterInfo {
          display: flex;
          align-items: center;

          .el-checkbox {
            margin-right: 10px;
          }

          .typeFilter {
            display: flex;

            .typeFilterItem {
              display: flex;
              align-items: center;
            }

            .circle {
              width: 10px;
              height: 10px;
              border-radius: 50%;
              background-repeat: no-repeat;
              background-size: 100% 100%;
              // background: #0c4295;
              margin-bottom: 3px;
              margin-right: 3px;
            }
          }

          .timeFilterTitle {
            margin-right: 10px;
            font-size: 16px;
          }

          .timeFilter {
            display: flex;
            align-content: center;
            justify-content: center;
            align-items: center;
          }

          .eventFilter {
            display: flex;
            align-content: center;
            justify-content: center;
            align-items: center;

            .eventFilterImg {
              width: 20px;
              height: 22px;
              background: url(../image/hotEventImage/a16.png) no-repeat;
              background-size: 100% 100%;
            }
          }
        }
      }

      .tableHeaderRight {
        display: flex;

        .eventList {
          width: 100px;
          height: 30px;
          background: url(../image/hotEventImage/b3.png) no-repeat;
          background-size: 100% 100%;
          margin-right: 20px;
          cursor: pointer;
        }

        .close {
          font-size: 34px;
          cursor: pointer;
        }
      }
    }
  }
}

.countryDomId {
  width: 160px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.countryDomDiv {
  width: 30px;
  height: 20px;
  padding: 2px;
  background: #cee8df;

}

.chinaTw {
  background: blue;
  font-size: 14px;
  font-weight: 600;
  color: #fff;
}

.svgContent {
  position: absolute;
  z-index: 99999999;
}
</style>