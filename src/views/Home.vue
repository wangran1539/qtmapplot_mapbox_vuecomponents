<template>
  <div class="home">
    <qtMapToolBar style="width:50px;position:absolute;left:600px"/>
    <!-- <qtDialogWrapper style="width: 200px;height: 500px;">
      123123
      <qtNumberInput />
    </qtDialogWrapper> -->
    <systemTimeDisplayFrame :time="systemTimeValue"  style="width: auto"/>
    <!-- <div @click="setColor">点击设置颜色</div>
    <tsbhLabelAttribute class="tsbhLabelAttribute"
                        ref="tsbhLabelAttribute"
                        :weaponPerformanceList="weaponPerformanceList"
                        @performanceParameterEventListener="performanceParameterEventListener"
                        :commonAttribute="commonAttribute"
                        @commonEventListener="commonEventListener"
                        :styleCommonAttribute="styleCommonAttribute"
                        :styleDefaultItemAttribute="styleDefaultItemAttribute"
                        @styleCommonEventListener="styleCommonEventListener" />
    <div class="tsbhColorEditPopupContainer">
      <tsbhColorEditPopup :latelyColorList="latelyColorList"
                          :customColorList="customColorList"
                          :defaultColor="`#f00030`"
                          @confirmEvent="colorEditConfirmEvent"
                          @cancelEvent="colorEditCancelEvent" />
    </div>
    <div class="tsbhTransparentEditPopupContainer">
      <tsbhEditGradientPopup v-model="defaultGradientColor" />
    </div>
    <div class="tsbhWeaponryListPopupContainer">
      <tsbhWeaponryListPopup v-if="tsbhWeaponryPopup"
                             :armsListData="armsListData"
                             :treeConfig="treeConfig"
                             childKey="children"
                             :CountryTypeData="CountryTypeData"
                             @searchList="searchList"
                             @ArmsListEventListener="ArmsListEventListener" />
    </div>
    <div class="tsbhMatchingLabelEditPopupContainer">
      <tsbhMatchingLabelEditPopup :labelClass="testJson"
                                  :labelList="labelList"
                                  :classConfig="classConfig"
                                  @classChange="classChange"
                                  @confirmEvent="matchingLabelConfirmEvent"
                                  @cancelEvent="matchingLabelCancelEvent" />
    </div> -->
    <!-- <qtModelManager style="width: 300px;"></qtModelManager> -->
  </div>
</template>

<script>
// @ is an alias to /src
import HelloWorld from "@/components/HelloWorld.vue";
import testJson from "./testjson.json";
import svgConfig from "../../plugins/svgConfig";
import request from "@/utils/request.js";
import systemTimeDisplayFrame from '../../pluginDirectory/popupbox/qtMapToolBar/systemTimeDisplayFrame.vue'
export default {
  name: "Home",
  components: {
    HelloWorld,
    systemTimeDisplayFrame
  },
  data() {
    return {
      systemTimeValue:"2024/6/25  14:38:25",//系统时间
      http: request,
      baseUrl: {
        // tshtBaseUrl: 'http://192.168.3.11:17981/',
        // plotBaseUrl: "http://192.168.3.11:28088/",
        plotBaseUrl:"",
        optionBaseUrl: "", //设置
        // broadcastingUrl: "http://192.168.3.11:17981/",//演播
        tshtBaseUrl: "situationsys/", //标绘
        broadcastingUrl: "situationsys/", //演播
        attributeUrl: "api/", //属性
        ddtfUrl: "http://192.168.3.11/demo1/#/", //导弹突防
        ylzhUrl: "http://192.168.3.11/demo/#/", //以陆制海
        modelUrl: "api/", //模型管理
        styleManagerUrl: "api", //样式库管理
        colorOptionUrl: "api", //颜色配置
        imgUrl: "dev-api/",
      },
      //Attribute
      levelList: [
        {
          label: "全球视野层级",
          upLevel: 0.2,
          downLevel: 5.6,
        },
        {
          label: "国家周边层级",
          upLevel: 5.6,
          downLevel: 8.9,
        },
        {
          label: "重要方向层级",
          upLevel: 8.9,
          downLevel: 12.7,
        },
        {
          label: "局部区域层级",
          upLevel: 12.7,
          downLevel: 18,
        },
      ],
      treeConfig: [
        { NationalFlag: false },
        { checkbox: true },
        { checkbox: true },
        { checkbox: true },
      ],
      commonAttribute: {
        //公共属性
        name: "测试名称",
        country: "中国",
      },
      styleCommonAttribute: {
        //样式tab公共属性
        isColorByCountry: true,
        controlList: ["边线", "填充", "文字", "注记"],
      },
      styleDefaultItemAttribute: {
        styleTitleList: ["边线与填色", "文字注记", "标号控制"],
        lineAttribute: {
          //边线属性
          lineWidth: 6,
          lineGradienColor: "linear-gradient(90deg, #ad0002, #f10000)",
          serifLineColor: "rgb(255,0,255)",
        },
        areaAttribute: {
          //填充属性
        },
        containerTextAttribute: {
          //内部文字属性
        },
        labelTextAttribute: {
          //注记属性
          windthConfig: ["outTextWidth"],
        },
        areaImageAttribute: {
          //填充图片属性
        },
        lineContainerAttribute: {
          //线状标号内部文字属性
        },
        tagTextAttribute: {
          //标注文字属性
        },
        multiFlagContainerTextAttribute: {
          //多旗标号内部文字属性
        },
        targetTagTextAttribute: {
          //目标标注文字属性
        },
        matchingLabelAttribute: {
          //搭配标号属性
        },
        showZoomAttribute: {
          //显示层级属性
        },
        sizeRotateAttribute: {
          //大小与旋转属性
        },
        offsetAttribute: {
          //偏移属性
        },
      },
      tsbhWeaponryPopup: false,
      CountryTypeData: { country: "美国", type: "直升机（H）" },
      weaponPerformanceList: [],
      labelList: [
        { svg: svgConfig.china },
        { svg: svgConfig.china },
        { svg: svgConfig.china },
        { svg: svgConfig.china },
        { svg: svgConfig.china },
        { svg: svgConfig.china },
        { svg: svgConfig.china },
        { svg: svgConfig.china },
      ],
      latelyColorList: [
        "#feb908",
        "#00afff",
        "#0b6db2",
        "#95cd56",
        "#00b34d",
        "#f40403",
      ],
      customColorList: [
        "#feb908",
        "#00afff",
        "#0b6db2",
        "#95cd56",
        "#00b34d",
        "#f40403",
        "#a95483",
        "#4f55ff",
        "#02ab7f",
        "#ff547b",
        "#ee0708",
      ],
      defaultGradientColor: [
        { color: "rgb(0,0,0)", position: 0, transparent: 100 },
        { color: "rgb(255,0,0)", position: 25, transparent: 100 },
        { color: "rgb(0,255,0)", position: 50, transparent: 100 },
        { color: "rgb(0,0,255)", position: 75, transparent: 100 },
        { color: "rgb(0,255,255)", position: 100, transparent: 100 },
      ],
      classConfig: [],
      testJson: testJson.map((v) => {
        return {
          ...v,
          NationalFlag: svgConfig.china,
          childNode: v.childNode.map((i) => {
            return {
              ...i,
              handleList: [
                { svg: svgConfig.layerShow, key: "show" },
                { svg: svgConfig.plot, key: "plot" },
              ],
            };
          }),
        };
      }),
      armsListData: [
        {
          children: [
            {
              children: [],

              name: "中国",

              pid: 1,

              id: 4,

              type: 1,
            },

            {
              children: [
                {
                  children: [],

                  name: "攻击机（A）",

                  pid: 12,

                  id: 13,

                  type: 1,
                },

                {
                  children: [],

                  name: "轰炸机（B）",

                  pid: 12,

                  id: 14,

                  type: 1,
                },

                {
                  children: [],

                  name: "运输机（C）",

                  pid: 12,

                  id: 15,

                  type: 1,
                },

                {
                  children: [],

                  name: "攻击运输机（AC）",

                  pid: 12,

                  id: 16,

                  type: 1,
                },

                {
                  children: [
                    {
                      children: [],

                      name: "F-15",

                      pid: null,

                      id: 1,

                      type: 2,
                    },

                    {
                      children: [],

                      name: "F-22",

                      pid: null,

                      id: 2,

                      type: 2,
                    },
                  ],

                  name: "电子战飞机（E）",

                  pid: 12,

                  id: 17,

                  type: 1,
                },

                {
                  children: [],

                  name: "战斗机（F）",

                  pid: 12,

                  id: 18,

                  type: 1,
                },
              ],

              name: "美国",

              pid: 1,

              id: 12,

              type: 1,
            },
          ],

          name: "路基武器平台",

          pid: null,

          id: 1,

          type: 1,
        },

        {
          children: [],

          name: "海基武器平台",

          pid: null,

          id: 2,

          type: 1,
        },

        {
          children: [],

          name: "空基武器平台",

          pid: null,

          id: 3,

          type: 1,
        },
      ],
    };
  },
  created() {
    this.armsListData = this.armsListData.map((v) => {
      return { ...v, NationalFlag: svgConfig.china, isExpand: false };
    });
    setTimeout(() => {
      console.log(this.$refs.tsbhLabelAttribute.getStyleAttribute());
      this.$refs.tsbhLabelAttribute.setCommonAttribute(
        "selectCountry",
        "俄罗斯"
      );
    }, 3000);
  },
  methods: {
    setColor() {
      this.$refs.tsbhLabelAttribute.setStyleItemAttribute(
        "lineAttribute",
        "lineWidth",
        20
      );
    },
    ArmsListEventListener(val) {
      console.log(val);
      if (val.type == "submitArms") {
        this.tsbhWeaponryPopup = false;
        this.weaponPerformanceList = [
          {
            children: [],
            name: "F-15-1",
            pid: 8,
            id: 9,
            attr: [
              [
                ["型号", "阿利伯克级Flight III型"],
                ["类别", "导弹驱逐舰"],
                ["原产地", "美国"],
              ],
              [
                "一般特征",
                ["排水量", "9800", "吨"],
                ["长度", "155.448", "米"],
                ["宽度", "20.239", "米"],
                ["吃水", "9.3", "米"],
                ["动力来源", "4", "组"],
                ["", "10.8", "万马力"],
                ["乘员", "31", "人"],
                ["船员", "6012", "人"],
                ["战技性能", "", ""],
                ["速度", "30", "节"],
                ["续航距离", "4400", "海里"],
              ],
              [
                "武器系统",
                ["MK 41垂直发射系统", "96", "具"],
                ["5英寸（127mm/62）MK 45 Mod 4轻型舰炮", "1", "具"],
              ],
            ],
            type: 2,
          },
          {
            children: [],
            name: "F-15-1",
            pid: 8,
            id: 9,
            attr: [
              [
                "一般特征",
                ["机组人员", "9800"],
                ["排水量", "9800"],
                ["长度", "9800"],
              ],
              [
                "一般特征2",
                ["机组人员", "1", "人", ""],
                ["排水量", "9800", "吨", ""],
                ["长度", "155.48", "米", ""],
              ],
            ],
            type: 2,
          },
        ];
      } else if (val.type == "closeArmsList") {
        this.tsbhWeaponryPopup = false;
      }
    },
    performanceParameterEventListener(val) {
      console.log(val);
      if (val.type == "getAttribute") {
        this.tsbhWeaponryPopup = true;
      }
    },
    commonEventListener(val) {
      //标号属性公共区域
      console.log(val);
    },
    styleCommonEventListener(val) {
      console.log(val);
    },
    matchingLabelConfirmEvent(...param) {
      console.log(param, "搭配标号确认事件");
    },
    matchingLabelCancelEvent(param) {
      console.log(param, "搭配标号取消事件");
    },
    classChange(param) {
      console.log(param, "搭配标号分类改变事件");
    },
    gradientColorEditConfirmEvent(param) {
      console.log(param, "渐变颜色编辑确定事件");
    },
    gradientColorEditCancelEvent(param) {
      console.log(param, "渐变颜色编辑取消事件");
    },
    colorEditConfirmEvent(param) {
      console.log(param, "颜色编辑确定事件");
    },
    colorEditCancelEvent(param) {
      console.log(param, "颜色编辑取消事件");
    },
    searchList(param) {
      console.log(param, "搜索标号事件");
    },
  },
};
</script>

<style scoped>
.tsbhLabelAttribute {
  max-height: 1200px;
}
.tsbhColorEditPopupContainer {
  position: fixed;
  left: 500px;
  top: 100px;
}
.tsbhWeaponryListPopupContainer {
  position: fixed;
  left: 1300px;
  top: 100px;
  height: 350px;
}
.tsbhTransparentEditPopupContainer {
  position: fixed;
  left: 500px;
  top: 500px;
}
.tsbhMatchingLabelEditPopupContainer {
  position: fixed;
  left: 856px;
  top: 500px;
}
</style>
