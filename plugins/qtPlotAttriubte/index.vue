<template>
  <div class="qtPlotAttriubteWrapper" v-show="styles || modelValue || modelValue1">
    <!-- title -->
    <div class="tsbhLabelAttributeHeader">
      <div class="tsbhLabelAttributeHeaderTitle">标号属性</div>
      <div class="tsbhLabelAttributeHeaderControl">
        <!-- 收起控制按钮 -->
        <div
          class="tsbhLabelAttributeHeaderControlToggle"
          :style="
            isShowTsbhLabelAttributeContainer
              ? ''
              : `transform: rotate(180deg);`
          "
          @click="toggleExpandCollapse"
          v-html="svgConfig.tsbhsvgtoggleOpen"
        ></div>
        <!-- 关闭控制按钮 -->
        <div
          class="tsbhLabelAttributeHeaderControlClose"
          @click="closeLabelAttribute"
          v-html="svgConfig.closeBtn"
        ></div>
      </div>
    </div>
    <div class="tsbhLabelAttributeContainerCommon" v-if="true">
      <div class="tsbhLabelAttributeContainerCommonTitle">名称</div>
      <qtTextInput
        class="tsbhLabelAttributeContainerCommonNameInput"
        :disabled="true"
        v-model="gradeName"
      />
      <qtSelect
        class="tsbhLabelAttributeContainerCommonNameSelect"
        type="country"
        v-if="countryOptions && countryOptions.length"
        :selectList="countryOptions"
        @change="countryChangeEvent"
        v-model="selectCountry.country"
      />
      <tsbhCheckbox
        label="按国家配色"
        v-model="isColorByCountry"
        @change="isColorByCountryChangeEvent"
        class="tsbhStyleContainerControlCheckItem"
      />
    </div>
    <!-- tab -->
    <div
      class="tsbhLabelAttributeContainer"
      v-show="isShowTsbhLabelAttributeContainer"
    >
      <!-- <qtTabs class="qtTabs" v-model="tabsSelect" :tabsList="tabsList" /> -->

      <qtPlotAttriubteStyleControl
        :http="http"
        :baseUrl="baseUrl"
        v-show="['标号样式'].includes(tabsSelect)"
      />

      <div class="qtPlotAttriubteStyle">
        <div
          class="qtPlotAttriubteStyleContainer"
          v-show="tabsSelect === '详细样式'"
        >
          <div class="qtPlotAttriubteStyleTreeSelect">
            <qtTreeSelect
              v-model="stylesSelectTreeValue"
              :treeData="stylesSelectTreeData"
            />
          </div>
          <qtPlotAttriubteStyleEdit
            v-if="styles && styleDataConfig[getSelectStyleRtti().rtti]"
            :styleUiConfig="styleUiConfig"
            :_style="getSelectStyleRtti()"
            :styleData="styleDataConfig[getSelectStyleRtti().rtti].styleData"
            @styleChange="styleChange"
          />
        </div>

        <div
          class="qtPlotAttriubteStyleContainer"
          v-if="false"
          v-show="tabsSelect === '常用样式'"
        >
          <div
            class="qtPlotAttriubteSimplifyStyle"
            v-for="(item, index) in getNoRepeatStyles()"
            :key="index"
          >
            <div class="qtPlotAttriubteSimplifyStyleTitle">
              {{
                styleDataConfig[item.rtti]
                  ? styleDataConfig[item.rtti].name
                  : ""
              }}
            </div>
            <qtPlotAttriubteStyleEdit
              v-if="styleDataConfig[item.rtti]"
              :styleUiConfig="styleUiConfig"
              :_style="item"
              :styleData="styleDataConfig[item.rtti].simplifyStyleData"
              :rtti="item.rtti"
              type="simplify"
              @simplifyStyleChange="simplifyStyleChange($event, item.rtti)"
            />
          </div>
        </div>

        <div
          class="qtPlotAttriubteStyleContainer"
          v-show="tabsSelect === '性能参数'"
        >
          <performanceVue :http="http" :baseUrl="baseUrl"></performanceVue>
        </div>

        <div
          class="qtPlotAttriubteStyleContainer"
          v-if="reShowFlag && false"
          v-show="tabsSelect === '标号样式'"
        >
          <qtPlotAttriubtePlotStyle
            v-if="modelValue"
            :selectCountry="selectCountry"
            :isColorByCountry="isColorByCountry"
            :styleUiConfig="styleUiConfig"
            :uiConfig="uiConfig"
            :modelValue="modelValue"
            :http="http"
            :baseUrl="baseUrl"
            :unShowList="unShowList1"
            :disabledList="disabledList1"
            @addChangList="addChangList1"
            @addChangDisabledList="addChangDisabledList1"
            @styleChange="plotStyleChange"
          />
        </div>
        <div
          class="qtPlotAttriubteStyleContainer"
          v-if="false"
          v-show="tabsSelect === '三维样式'"
        >
          <!-- <qtPlotAttriubtePlotStyle
            v-if="modelValue"
            :selectCountry="selectCountry"
            :isColorByCountry="isColorByCountry"
            :styleUiConfig="styleUiConfig"
            :uiConfig="uiConfig"
            :modelValue="modelValue"
            :http="http"
            :baseUrl="baseUrl"
            @styleChange="plotStyleChange"
          /> -->
          <qtModelAttriubteModelStyleModelConfig v-if="modelValue1[0] !== undefined"
            :styleUiConfig="styleModelUiConfig"
            :uiConfig="uiConfig1"
            :modelValue="modelValue1"
            :http="http"
            :unShowList="unShowList"
            :disabledList="disabledList"
            @addChangList="addChangList"
            @addChangDisabledList="addChangDisabledList"
            :baseUrl="baseUrl"
            @styleChange="plotStyleChange" />
        </div>
        </div>
      </div>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import performanceVue from "./performance.vue";
import qtPlotAttriubteStyleEdit from "./styleEdit.vue";
import { getCountryList, getColor } from "@p/http/qtColorOption";
import qtPlotAttriubtePlotStyle from "./plotStyle.vue";
import {
  eachTreeDataAndSet,
  eachTreeDataAndSet2,
  findPlotTreeDataItem2,
  sdkLoaded,
} from "../utils";
import { sysPlotStyle } from "../http/qtPlotAttributes";
import qtPlotAttriubteStyleControl from "./qtPlotAttriubteStyleControl.vue";
import pluginsManager from "@p/js/manager";

var styleUiConfig = {
  text: "文字",
  textInput: "文本输入框",
  textArea: "文本域输入框",
  color: "颜色",
  sliderNumber: "滑块数值选择器",
  select: "下拉",
  numberInput: "数值调整框",
  doubleNumberInput: "双数值调整框",
  arrayInput: "数组输入框",
  gradient: "渐变色",
  plotSelect: "标号下拉",
  plotTypeSelect: "标号分类下拉",
  richText: "富文本",
  imagePath: "图片路径",
  check:"显示"
};
var styleModelUiConfig = {
  text: "文字",
  textInput: "文本输入框",
  textArea: '文本域输入框',
  color: "颜色",
  sliderNumber: "滑块数值选择器",
  select: "下拉",
  numberInput: "数值调整框",
  doubleNumberInput: "双数值调整框",
  arrayInput: "数组输入框",
  gradient: '渐变色',
  plotSelect: '标号下拉',
  plotTypeSelect: '标号分类下拉',
  richText: '富文本',
  imagePath: "图片路径",
  model: "模型",
  curveEdit:"曲线编辑",
  check:"显示"
};

export default {
  name: "qtPlotAttriubteOld",
  props: ["http", "baseUrl"],
  components: {
    qtPlotAttriubteStyleEdit,
    performanceVue,
    qtPlotAttriubtePlotStyle,
    qtPlotAttriubteStyleControl,
  },
  data() {
    return {
      isAltDown:false,
      isneedAltDown:false,
      unShowList:[],
      unShowList1:[],
      disabledList:[],
      disabledList1:[],
      reShowFlag: true,
      isColorByCountry: false, //按国家配色
      gradeName: "标号属性", //标号属性名称
      selectCountry: {
        country: "中国",
        color: "rgb(210,0,0)",
        //gradient:
        //  "linear-gradient(90deg, rgba(210, 0, 0, 0), rgba(210, 0, 0, 0.5))",
        text: "#000",
        abbreviation: "中",
      }, //国别选择器
      styles: false,
      styleDataConfig: {},
      uiConfig: [],
      uiConfig1: [],
      modelValue: false,
      modelValue1: false,
      checked: false,
      value: "",
      countryId: "",
      options: [],
      countryOptions: [],
      // 内部styles
      _styles: [],
      // 树选择
      stylesSelectTreeData: [],
      stylesSelectTreeValue: "",
      // 引入配置
      svgConfig,
      styleUiConfig,
      styleModelUiConfig,
      // 是否展开
      isShowTsbhLabelAttributeContainer: true,
      // 样式tabs
      tabsSelect: "详细样式",
      tabsList: [
        { label: "标号样式", name: "标号样式" },
        // { label: "常用样式", name: "常用样式" },
        { label: "详细样式", name: "详细样式" },
        // { label: "三维样式", name: "三维样式" },
        // { label: "性能参数", name: "性能参数" },
      ],
      colorConfig: {
        中国: {
          color: "rgb(210,0,0)",
          gradient:
            "linear-gradient(90deg, rgba(210, 0, 0, 0), rgba(210, 0, 0, 0.5))",
          text: "#000",
        },
        俄罗斯: {
          gradient:
            "linear-gradient(90deg, rgba(200, 0, 167, 0), rgba(200, 0, 167, 0.5))",
          text: "#000",
        },
        朝鲜: {
          gradient:
            "linear-gradient(90deg, rgba(200, 124, 0, 0), rgba(200, 124, 0, 0.5))",
          text: "#000",
        },
        美国: {
          gradient:
            "linear-gradient(90deg, rgba(0, 0, 220, 0), rgba(0, 0, 220, 0.5))",
          text: "rgb(0, 0, 220)",
        },
        印度: {
          gradient:
            "linear-gradient(90deg, rgba(0, 112, 192, 0), rgba(0, 112, 192, 0.5))",
          text: "rgb(0, 112, 192)",
        },
        日本: {
          gradient:
            "linear-gradient(90deg, rgba(84, 130, 53, 0), rgba(84, 130, 53, 0.5))",
          text: "rgb(84, 130, 53)",
        },
        英国: {
          gradient:
            "linear-gradient(90deg, rgba(93, 0, 230, 0), rgba(93, 0, 230, 0.5))",
          text: "rgb(93, 0, 230)",
        },
        澳大利亚: {
          gradient:
            "linear-gradient(90deg, rgba(93, 0, 230, 0), rgba(93, 0, 230, 0.5))",
          text: "rgb(93, 0, 230)",
        },
        加拿大: {
          gradient:
            "linear-gradient(90deg, rgba(93, 0, 230, 0), rgba(93, 0, 230, 0.5))",
          text: "rgb(93, 0, 230)",
        },
        越南: {
          gradient:
            "linear-gradient(90deg, rgba(128, 119, 0, 0), rgba(128, 119, 0, 0.5))",
          text: "rgb(128, 119, 0)",
        },
        蒙古: {
          gradient:
            "linear-gradient(90deg, rgba(118, 113, 113, 0), rgba(118, 113, 113, 0.5))",
          text: "rgb(118, 113, 113)",
        },
      },
    };
  },
  created() {
    pluginsManager.add(this);
    this.MV = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: "mapViewAdmin",
        });
        this.MV.on('isAltPressedChange',e=>{
            this.isAltDown=e
        })
    this.getCountryList();
    this.plotTarget = null;
  },
  mounted() {
    this.addPlotClickEvent();
  },
  beforeDestroy() {
    pluginsManager.remove(this);
  },
  methods: {
    isColorByCountryChangeEvent(val) {
      //按国家配色改变事件
      if (val) {
        let parmas = {
          // countryName: this.countryName,
          countryName: this.selectCountry.country,
        };
        getColor(this.http, this.baseUrl, parmas).then((res) => {
          if (res.data.code == "200") {
            // console.log(res.data.result, "getColor");
            this.selectCountry = {
              // country: this.countryName,
              country: this.selectCountry.country,
              color: res.data.result ? res.data.result : "red",
              gradient: "", //渐变色
              text: this.colorConfig[this.selectCountry.country]
                ? this.colorConfig[this.selectCountry.country].text
                : "#000",
              abbreviation: this.selectCountry.country.slice(0, 1),
            };
            // console.log(this.selectCountry);
            this.changeStytle();
          }
          this.isColorByCountry = val;
        });
      }
    },
    countryChangeEvent(val) {
      this.countryName = val;
      this.selectCountry.country = val;
      this.isColorByCountryChangeEvent(this.isColorByCountry);
    },
    changeStytle() {
      if (this.modelValue) {
        for (const key in this.modelValue) {
          let item = this.modelValue[key];
          if (item) {
            for (const keys in item) {
              if (
                keys &&
                (keys === "color" ||
                  keys === "line-color" ||
                  keys === "fill-color" ||
                  keys === "label-color")
              ) {
                item[keys] = this.selectCountry.color;
              }
            }
          }
        }
      }
      if (this.modelValue1) {
        for (const key in this.modelValue1) {
          let item = this.modelValue1[key];
          if (item) {
            for (const keys in item) {
              if (
                keys &&
                (keys === "color" ||
                  keys === "line-color" ||
                  keys === "fill-color" ||
                  keys === "label-color")
              ) {
                item[keys] = this.selectCountry.color;
              }
            }
          }
        }
      }
    },
    addChangList(val){
      this.unShowList = [...this.unShowList,...val]
    },
    addChangDisabledList(val){
      this.disabledList = [...this.disabledList,...val]
    },
    addChangList1(val){
      this.unShowList1 = [...this.unShowList1,...val]
    },
    addChangDisabledList1(val){
      this.disabledList1 = [...this.disabledList1,...val]
    },
    getType(value) {
      if (value === undefined) {
        return "Undefined";
      }
      return String(Object.prototype.toString.call(value)).slice(8, -1);
    },
    plotStyleChange(value, item, isdo = true) {
      if(item.range && item.range.length > 0){
        let addList = []
        let disabledList = []
        item.range.forEach(j => {
          if(j.value === value && j.changeObj){
            switch (j.changeObj.changeType) {
              case "hide":
                addList = j.changeObj.changeList
              break;
              case "disabled":
                disabledList = j.changeObj.changeList
              break;
            }
          }else{
            if(j.changeObj){
              let set2 = new Set(j.changeObj.changeList)
              this.unShowList = this.unShowList.filter(k => !set2.has(k))
              this.unShowList1 = this.unShowList1.filter(k => !set2.has(k))
              this.disabledList = this.disabledList.filter(k => !set2.has(k))
              this.disabledList1 = this.disabledList1.filter(k => !set2.has(k))
            }
          }
        })
        this.unShowList = [...this.unShowList,...addList]
        this.unShowList1 = [...this.unShowList1,...addList]
        this.disabledList = [...this.disabledList,...disabledList]
        this.disabledList1 = [...this.disabledList1,...disabledList]
      }
      var groupCommand = new QTCommandGroup(mapSDK);
      item.styleNodes.forEach((v) => {
        let rootNodeChildNodes =
          this.plotTarget._styleNodeManager.rootNode.childNodes;
        rootNodeChildNodes.forEach((nodeItem) => {
          if (
            nodeItem.rtti === "QT2DStyleNode" ||
            nodeItem.rtti === "QT3DStyleNode"
          )
            rootNodeChildNodes = nodeItem.childNodes;
        });
        findPlotTreeDataItem2(
          rootNodeChildNodes,
          v.panelId,
          v.indexs,
          0,
          (findItem) => {
            if (findItem) {
              const propertiesKey = v.key
              let returnValue = JSON.parse(JSON.stringify(value));
              if (v.operator) {
                switch (v.operator) {
                  case "*":
                    if (this.getType(v.num) === "Number") returnValue *= v.num;
                    if (this.getType(v.num) === "Array")
                      returnValue = v.num.map(
                        (itemNum) => returnValue * itemNum
                      );
                    break;
                  case "+":
                    if (this.getType(v.num) === "Number") returnValue += v.num;
                    if (this.getType(v.num) === "Array")
                      returnValue = v.num.map(
                        (itemNum) => returnValue + itemNum
                      );
                    break;
                }
              }
              const properties = [{ name: propertiesKey, val: returnValue }];
              groupCommand.commands.push(
                new QTCommandModifyProperties(mapSDK)
                  .bindObjects(findItem)
                  .modifyProperties(properties)
              );
            }
          },
          "childNodes"
        );
      });
      if (isdo) {
        // 让command历史里更清晰一些，去除不必要的groupCommand。
        if (groupCommand.commands.length == 1)
          mapSDK._commandManager.do(groupCommand.commands[0]);
        else mapSDK._commandManager.do(groupCommand);
      } else {
        return groupCommand;
      }
    },
    isPointPlot(plotJSonProp) {
      if (plotJSonProp.plotDrawType) {
        return (
          plotJSonProp.plotDrawType === "symbol" ||
          plotJSonProp.plotDrawType === "point" ||
          plotJSonProp.plotDrawType === "marker"
        );
      } else {
        return true;
      }
    },
    async showPlotAttriubte (clickPlot) {
        if(!this.isCtrlAlt)return
      this.modelValue = false;
      this.modelValue1 = false;
      this.styles = false;
      this.isColorByCountry = false;
      this.plotTarget = clickPlot;
      if (clickPlot && clickPlot.rtti !== "QTObjectManagementGroup") {
        let isT3d = false
        QTStyleGeneralVisitor(clickPlot._styleNodeManager.rootNode, (style) => {
          if(style.rtti === 'QTT3dModelStyle')isT3d = true
        }).visit()
        if(isT3d)return
        const plotJSonProp = clickPlot.toJson().properties;
        const plotVerCode = plotJSonProp.attributes
          ? plotJSonProp.attributes.plotVerCode
          : null;
        let plotStyles2D = []
        let plotStyles3D = []
        plotJSonProp.styles.forEach(item => {
          if(item.rtti === "QT2DStyleNode"){
            plotStyles2D = item.children
          }else if(item.rtti === "QT3DStyleNode"){
            plotStyles3D = item.children
          }
        })
        // const plotStyles2D = plotJSonProp.styles.find((v) => (v.rtti = "QT2DStyleNode"))
        //   .children
        // const plotStyles3D = plotJSonProp.styles.find((v) => (v.rtti = "QT3DStyleNode")).children;
        // console.log(plotStyles3D,'plotStyles3D11111111111');
        if (plotVerCode && plotStyles2D) {
          // this.gradeName = mapSDK.getDataFromPlotDict(plotVerCode).name;
          this.gradeName = plotJSonProp.attributes.plotName||mapSDK.getDataFromPlotDict(plotVerCode).name;
          let panelDescStr = mapSDK.getDataFromPlotDict(plotVerCode).panelDesc;
          let panelDescThreeStr = mapSDK.getDataFromPlotDict(plotVerCode).panelDescThree;
          if (!panelDescStr && this.isPointPlot(plotJSonProp.attributes))
            panelDescStr = mapSDK.getDataFromPlotDict("10:002020200100").panelDesc;

          // if (!panelDescThreeStr && this.isPointPlot(plotJSonProp.attributes))
          //   panelDescThreeStr = mapSDK.getDataFromPlotDict("10:002020200100").panelDesc;

          if (panelDescStr) {
            const panelDesc = JSON.parse(panelDescStr);
            this.uiConfig = panelDesc;
            // console.log(this.uiConfig,'this.uiConfig');
            let modelValue = {};
            // console.log(plotStyles2D,'plotStyles2D');
            if (plotStyles2D[0] && !plotStyles2D[0].panelId) {
              await eachTreeDataAndSet(plotStyles2D, (cItem, cIndex, cindexs) => {
                return new Promise((resolve) => {
                  let copyValue = JSON.parse(JSON.stringify(cItem.options));
                  copyValue["visible"] = cItem.visible; // 额外处理显隐
                  modelValue[cindexs.join("-")] = copyValue;
                  resolve();
                });
              });
            } else {
              await eachTreeDataAndSet2(
                plotStyles2D,
                (cItem, cIndex, cindexs) => {
                  return new Promise((resolve) => {
                    let copyValue = JSON.parse(JSON.stringify(cItem.options));
                    copyValue["visible"] = cItem.visible; // 额外处理显隐
                    modelValue[cIndex] = copyValue;
                    resolve();
                  });
                }
              );
            }
            this.modelValue = modelValue;
          }
          if(panelDescThreeStr){
            const panelDescThree = JSON.parse(panelDescThreeStr);
            this.uiConfig1 = panelDescThree;
            // console.log(this.uiConfig1,'this.uiConfig1');
            let modelValue1 = {};
            // console.log(plotStyles3D,'plotStyles3D222222222222222');
            if (!plotStyles3D.panelId) {
              await eachTreeDataAndSet(plotStyles3D, (cItem, cIndex, cindexs) => {
                return new Promise((resolve) => {
                  let copyValue = JSON.parse(JSON.stringify(cItem.options));
                  copyValue["visible"] = cItem.visible; // 额外处理显隐
                  modelValue1[cindexs.join("-")] = copyValue;
                  resolve();
                });
              });
            } else {
              await eachTreeDataAndSet2(
                plotStyles3D,
                (cItem, cIndex, cindexs) => {
                  return new Promise((resolve) => {
                    let copyValue = JSON.parse(JSON.stringify(cItem.options));
                    copyValue["visible"] = cItem.visible; // 额外处理显隐
                    modelValue1[cIndex] = copyValue;
                    resolve();
                  });
                }
              );
            }
            this.modelValue1 = modelValue1;
            if(this.modelValue1[0] !== undefined){
              this.tabsList = [
                { label: "标号样式", name: "标号样式" },
                { label: "详细样式", name: "详细样式" },
                { label: "三维样式", name: "三维样式" },
              ]
            }else{
              this.tabsList = [
                { label: "标号样式", name: "标号样式" },
                { label: "详细样式", name: "详细样式" },
              ]
            }
          }
        }
        this.openQtPlotAttriubte(clickPlot);
      } else {
        // 此处应该是编组样式面板的显示逻辑
        // console.warn('此处点击到了组(QTObjectManagementGroup)需要进行特殊处理plugins/qtPlotAttriubte/index.vue')
      }
    },
    addPlotClickEvent () {
        document.addEventListener('keydown', e => {
            this.isCtrlAlt = e.altKey
        })
        document.addEventListener('keyup', e => {
            this.isCtrlAlt = e.altKey
        })
        sdkLoaded(() => {
            window.mapSDK._selectSet.EventSelectSetChanged.addEventHandler((...param) => {
                // 选择集事件由 SDK 同步派发，回调内抛错会中断后续监听器（表现为多选/框选失效），这里整体兜底
                try{
                    const objectArray = param?.[1]?.objectArray || []
                    const clickPlot = objectArray[objectArray.length-1];
                    // 后端用户配置可能缺项或为 null，降级为默认「左键点选弹窗」行为
                    const stylePanel = this.MV?.userConfigList?.situationPlottingSetting?.stylePanel
                    if(clickPlot && clickPlot.rtti === 'QTMapObject' && !clickPlot.geometryImmutable){
                        if(stylePanel === 'Alt+左键点选弹窗'){
                            if (this.isAltDown) {
                                this.showPlotAttriubte(clickPlot);
                            }else{
                                this.closeLabelAttribute();
                            }
                        }else{
                            this.showPlotAttriubte(clickPlot);
                        }
                    }else{
                        this.closeLabelAttribute();
                    }
                }catch(e){
                    console.error('[qtPlotAttriubte] 选择集事件处理异常', e)
                }
            });
        });
    },
    openQtPlotAttriubte(plot) {
      this.styles = false;
      if (!plot) return;
      sysPlotStyle(
        this.http,
        this.baseUrl,
        this.getTreeStyleRtti(plot.toJson().properties.styles)
      ).then((res) => {
        let styleDataConfig = {};
        for (let i in res.data.result) {
          styleDataConfig[i] = res.data.result[i].style;
        }
        this.styleDataConfig = styleDataConfig;
        this.styles = plot.toJson().properties.styles;
        this.setStyles(this.styles);
      });
    },
    getTreeStyleRtti(styles) {
      let rttiList = [];
      function eachStyles(list) {
        list.forEach((item) => {
          if (!rttiList.includes(item.rtti)) rttiList.push(item.rtti);
          if (item.children && item.children.length) eachStyles(item.children);
        });
      }
      eachStyles(styles);
      return rttiList.join(",");
    },
    styleChange(param) {
      if (!param) return;
      const copyParam = JSON.parse(JSON.stringify(param));
      const targetStyleObjs = this.plotTarget._styleNodeManager.objectMap;
      var styleObjs = copyParam.ids
        ? copyParam.ids.map((v) => targetStyleObjs[v])
        : targetStyleObjs[copyParam.id];
      const firstStyleObj = copyParam.ids ? styleObjs[0] : styleObjs;
      const propertiesKey = copyParam.key
      const properties = [{ name: propertiesKey, val: copyParam.val }];
      mapSDK._commandManager.do(
        new QTCommandModifyProperties(mapSDK)
          .bindObjects(styleObjs)
          .modifyProperties(properties)
      );
    },
    selectChange(checked) {
      let parmas = {
        countryName: this.value,
      };
      getColor(this.http, this.baseUrl, parmas).then((res) => {
        if (res.data.code == "200") {
          // console.log(res.data.result, "getColor");
        }
      });
    },
    getCountryList() {
      getCountryList(this.http, this.baseUrl).then((res) => {
        if (res.data.code == "200") {
          this.countryOptions = res.data.result.map((v) => ({
            value: v.name,
            label: v.name,
            key: v.id,
          }));
        }
      });
    },
    getSelectStyleRtti() {
      let newIndexs = JSON.parse(
        JSON.stringify(this.stylesSelectTreeValue.split("-"))
      ).map((v) => +v);
      newIndexs.shift();
      return this.findTreeItem(this._styles, newIndexs);
    },
    findTreeItem(list, indexs) {
      if (indexs.length === 1) return list[indexs[0]];
      let newIndexs = JSON.parse(JSON.stringify(indexs));
      newIndexs.shift();
      return this.findTreeItem(list[indexs[0]].children, newIndexs);
    },
    simplifyStyleChange(e, rtti, id) {
      let ids = [];
      for (let i = 0; i < this._styles.length; i++) {
        if (this._styles[i].rtti === rtti) {
          this._styles[i].options[e.item.key] = e.val;
          ids.push(this._styles[i].id);
        }
      }
      this.styleChange({ ids, key: e.item.key, val: e.val });
    },
    getNoRepeatStyles() {
      let returnStyles = [];
      let repeatRttis = [];
      const copyStyles = JSON.parse(JSON.stringify(this._styles));
      copyStyles.forEach((item) => {
        if (!repeatRttis.includes(item.rtti)) {
          repeatRttis.push(item.rtti);
          returnStyles.push(item);
        }
      });
      return returnStyles;
    },
    // styleChange(param) {
    //   this.$emit("styleChange", this._styles, param);
    // },
    setCommonStyleData() {},
    setStyles(styles) {
      this._styles = JSON.parse(JSON.stringify(styles));
      this.stylesToSelectTreeData();
    },
    stylesToSelectTreeData() {
      this.stylesSelectTreeValue = "0-0";
      this.stylesSelectTreeData = {
        label: this.styleDataConfig[this._styles[0].rtti]
          ? this.styleDataConfig[this._styles[0].rtti].name
          : this._styles[0].rtti,
        value: "0",
        children: this.getTreeStyleData(this._styles, "0"),
      };
    },
    getTreeStyleData(styles, fatherIndex) {
      return styles.map((v, i) => {
        let itemLabel = this.styleDataConfig[v.rtti]
          ? this.styleDataConfig[v.rtti].name
          : v.rtti;
        let returnItem = {
          label: itemLabel,
          value: fatherIndex + "-" + i,
        };
        if (v.children && v.children.length) {
          returnItem.children = this.getTreeStyleData(
            v.children,
            fatherIndex + "-" + i
          );
        }
        return returnItem;
      });
    },
    toggleExpandCollapse() {
      //切换面板展开收起状态
      this.isShowTsbhLabelAttributeContainer =
        !this.isShowTsbhLabelAttributeContainer;
      this.$emit("commonEventListener", {
        type: "toggleExpandCollapse",
        val: this.isShowTsbhLabelAttributeContainer,
      });
    },
    closeLabelAttribute() {
      //关闭弹框
      this.modelValue = false;
      this.modelValue1 = false;
      this.styles = false;
      this.isColorByCountry = false;
      this.tabsList = [
        { label: "标号样式", name: "标号样式" },
        { label: "详细样式", name: "详细样式" },
      ]
    },
  },
};
</script>

<style lang="scss" scoped>
.qtPlotAttriubteWrapper {
  width: 400px;
  border: 1px solid #3d8191;
  background: #f3f3f3;
  max-height: 1100px;
  min-height: 400px;
  overflow-x: hidden;
  overflow-y: auto;
  &::-webkit-scrollbar {
      background-color: #dadada;
      width: 5px;
      height: 2px;
  }

  &::-webkit-scrollbar-thumb {
      background: #c4c4c4;
  }

  .tsbhLabelAttributeHeader {
    box-sizing: border-box;
    height: 34px;
    width: 100%;
    background: #0d5da4;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 10px 0 16px;

    .tsbhLabelAttributeHeaderTitle {
      font-size: 20px;
      font-weight: bold;
      color: #f9fff2;
      line-height: 34px;
    }

    .tsbhLabelAttributeHeaderControl {
      display: flex;

      .tsbhLabelAttributeHeaderControlToggle,
      .tsbhLabelAttributeHeaderControlClose {
        width: 18px;
        height: 18px;
        cursor: pointer;
        user-select: none;
      }

      .tsbhLabelAttributeHeaderControlToggle {
        margin-right: 6px;
      }
    }
  }

  .tsbhLabelAttributeContainerCommon {
    height: 40px;
    width: 100%;
    display: flex;
    align-items: center;
    padding-left: 12px;
    font-size: 15px;
    color: #000;

    .tsbhLabelAttributeContainerCommonTitle {
      line-height: 40px;
    }

    .tsbhLabelAttributeContainerCommonNameInput {
      width: 128px;
      height: 28px;
      margin-left: 7px;
    }

    .tsbhLabelAttributeContainerCommonNameSelect {
      width: 98px;
      height: 28px;
      margin-left: 4px;
    }

    .tsbhStyleContainerControlCheckItem {
      margin-left: 8px;
    }
  }

  .tsbhLabelAttributeContainer {
    padding: 22px 0;
    padding-top: 0;
    .qtPlotAttriubteStyle {
      padding: 0 24px;
      margin-top: 14px;
      width: 100%;
      box-sizing: border-box;

      .qtPlotAttriubteStyleContainer {
        border-top: 2px solid #b8b8b8;
        padding-top: 20px;

        .qtPlotAttriubteStyleTreeSelect {
          height: 36px;
          margin-bottom: 20px;
        }

        .qtPlotAttriubteSimplifyStyle {
          .qtPlotAttriubteSimplifyStyleTitle {
            color: #125e9e;
            margin-bottom: 10px;
          }
        }
      }
    }
  }
}

.header {
  width: 100%;
  padding: 20px 5px 0;
  display: flex;
  box-sizing: border-box;
  justify-content: space-around;
  align-content: center;
  font-size: 15px;

  .select {
    .el-select {
      width: 130px;
    }
  }
}
</style>