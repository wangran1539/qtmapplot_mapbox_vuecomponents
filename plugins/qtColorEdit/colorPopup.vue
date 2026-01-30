<template>
  <qtDialogWrapper class="stageSet" dialogTitle="颜色编辑">
    <div class="colorPopup">
      <!-- 标题 -->
      <!-- <div class="colorPopupTitle">颜色编辑</div> -->
      <!-- 内容 -->
      <!-- <qtTabs class="qtTabs" v-model="tabsSelect" :tabsList="tabsList" /> -->
      <div  class="qtTabsContainer"  
            :class="{
                qtTabsContainerForm: form === 'standColor'
            }">
        <div
          :class="{
            qtTabItem: true,
            qtTabItemSelect: item.name === copyTabsSelect,
            qtTabItemForm: form === 'standColor'
          }"
          v-for="(item, index) in tabsList"
          :key="index"
          @click="copyTabsSelect = item.name"
        >
          {{ item.label }}
        </div>
      </div>
      <div class="colorPopupContainer">
        <!-- 左侧内容 -->
        <!-- :customColorList="customColorList" -->
        <solidColor
            ref="solidColor"
            v-if="copyTabsSelect === 'solidColor'"
            class="colorPopupContainerLeft"
            :defaultColor="currentColor"
            :latelyColorList="latelyColorList"
            :themeColorList="themeColorList"
            :themeColorListText="themeColorListText"
            :form='form'
            @styleChange="styleChange"
        />
        <customSolidColor
            ref="customSolidColor"
            v-if="copyTabsSelect === 'customSolidColor'"
            class="colorPopupContainerRight"
            :defaultColor="currentColor"
            :latelyColorList="latelyColorList"
            :form='form'
            :originalColor="originalColor"
            @changeLatelyColorList="changeLatelyColorList"
            @styleChange="styleChange"
        />
        <gradientColor
          ref="gradientColor"
          v-show="copyTabsSelect === 'gradientColor'"
          class="colorPopupContainerRight"
        />
        <customGradientColor
          ref="customGradientColor"
          v-show="copyTabsSelect === 'customGradientColor'"
          class="colorPopupContainerRight"
        />
      </div>
      <!-- 操作区 -->
      <div class="colorPopupBtns">
        <div class="colorPopupBtn" @click="saveClick">确定</div>
        <div class="colorPopupBtn" @click="cancelClick">取消</div>
      </div>
      <!-- <qtTextInput v-model="currentColor" class="colorInput" /> -->
    </div>
  </qtDialogWrapper>
</template>

<script>
import svgConfig from "@p/svgConfig";
import solidColor from "./solidColor.vue";
import customSolidColor from "./customSolidColor.vue";
import gradientColor from "./gradientColor.vue";
import customGradientColor from "./customGradientColor.vue";
import { schemeList, getInfoById } from "@p/http/qtColorOption";
import { utils } from '../js/class/utils/utils.js'
let _utils
export default {
  name: "colorPopup",
  props: {
    latelyColorList: {
      type: Array,
      default: () => {
        return [];
      },
    },
    customColorList: {
      type: Array,
      default: () => {
        return [];
      },
    },
    defaultColor: {
      type: String,
      default: () => {
        return "#409EFF";
      },
    },
    gradientColor: {
      type: Boolean,
      default: () => {
        return false;
      },
    },
    tabsSelect: {
      type: String,
      default: () => {
        return "solidColor";
      },
    },
    http: {
      type: Function,
      default: () => {
        return function () {};
      },
    },
    baseUrl: {
      type: Object,
      default: () => {
        return {};
      },
    },
    form: {
      type: String,
    },
    originalColor:{
        type: String,
    },//原始颜色
  },
  components: {
    solidColor,
    customSolidColor,
    gradientColor,
    customGradientColor,
  },
  created() {
    _utils = new utils()
    this.copyTabsSelect = JSON.parse(JSON.stringify(this.tabsSelect));
    if (this.gradientColor) {
      this.tabsList = [
        { label: "纯色", name: "solidColor" },
        { label: "自定纯色", name: "customSolidColor" },
        { label: "渐变", name: "gradientColor" },
        { label: "自定渐变", name: "customGradientColor" },
      ];
    } else {
      this.tabsList = [
        { label: "纯色", name: "solidColor" },
        { label: "自定纯色", name: "customSolidColor" },
      ];
    }
    this.getData(() => {
      let item = this.data.find((v) => v.applied == 1);
      if (!item) return;
      this.checkItem = item;
      this.getSchemePosition();
    });
  },
  data() {
    return {
      svgConfig,
      currentColor: this.defaultColor,
      currentColorText: "",
      currentRgb: [64, 158, 255],
      themeColorList: [
        ["#d60003", "#f8beb6", "#ff736b", "#ff2223", "#a90203", "#6f0108"],
        ["#be06a3", "#febbf0", "#fb6ddd", "#ff13d6", "#b20095", "#6a015f"],
        ["#c87f00", "#fedeb8", "#fdc666", "#ffa20f", "#ae6600", "#6e4306"],
        ["#0002d4", "#b6beea", "#6f72ff", "#2f2bff", "#0000bf", "#03026e"],
        ["#0070c4", "#b5dffe", "#6abffe", "#129eff", "#005dad", "#003973"],
        ["#538138", "#d7ebc6", "#acd495", "#6ebf41", "#446b2c", "#2e4721"],
        ["#6200f3", "#dac3f8", "#b47ff8", "#842cfa", "#4603ab", "#37008a"],
        ["#827601", "#f9f6ae", "#fff460", "#d0c008", "#645904", "#454306"],
        ["#ffffff", "#f1f1f1", "#d8d8d8", "#bfbfbf", "#a5a5a5", "#7f7f7f"],
        ["#010101", "#807e7f", "#595758", "#404040", "#272727", "#0e0e0e"],
      ],
      themeColorListText: [
        "我",
        "友1",
        "友2",
        "敌1",
        "敌2",
        "敌3",
        "敌4",
        "它",
        "白",
        "黑",
      ],
      copyTabsSelect: "",
      // tabsSelect: "solidColor",
      tabsList: [],
      currentColors: "",
      customColorLists: [],
      checkItem: undefined,
    };
  },
  methods: {
    // 获取方案列表
    getData(callback) {
      if (this.http && this.http.get)
        schemeList(this.http, this.baseUrl).then((res) => {
          if (res.data.code == "200") {
            res.data.result.forEach((item) => {
              item.treeExpand = true;
            });
            this.data = res.data.result;
            callback && callback();
          }
        });
    },
    // 获取当前选中的方案的立场列表
    getSchemePosition() {
      let parmas = {
        id: this.checkItem.id,
      };
      getInfoById(this.http, this.baseUrl, parmas).then((res) => {
        if (res.data.result.positionVOS.length > 0) {
          this.changeList(res.data.result.positionVOS);
        }
      });
    },
    changeList(data) {
      if (data && data.length) {
        let copyThemeColorList = JSON.parse(
          JSON.stringify(this.themeColorList)
        );
        let copyThemeColorListText = JSON.parse(
          JSON.stringify(this.themeColorListText)
        );
        let textObj = {};
        data.forEach((item, index) => {
          if (index <= 7) {
            let colorToRgb = this.hex2rgb(item.color);
            let colorToHsl = _utils.rgbToHsl(colorToRgb);
            copyThemeColorList[index] = [
              item.color,
              ..._utils.getColorList(colorToHsl),
            ];
            let text = item.name.slice(0, 1);
            if (textObj[text]) {
              textObj[text].push(1);
              if (textObj[text].length === 2) {
                copyThemeColorListText[textObj[text][0].index] += "1";
              }
              text += textObj[text].length;
            } else {
              textObj[text] = [
                {
                  index: index,
                },
              ];
            }
            copyThemeColorListText[index] = text;
          }
        });
        //this.themeColorList = copyThemeColorList;   //这里为什么重新赋值  重新赋值出现了问题 
        this.themeColorListText = copyThemeColorListText;
      }
    },
    //十六进制转rgb
    hex2rgb(hex) {
      return [
        parseInt("0x" + hex.slice(1, 3)),
        parseInt("0x" + hex.slice(3, 5)),
        parseInt("0x" + hex.slice(5, 7)),
      ];
    },
    changeLatelyColorList(val) {
      this.$emit("changeLatelyColorList", val);
    },
    saveClick() {
      let color = this.$refs[this.copyTabsSelect].getColor();
      this.$emit("confirmEvent", {
        currentColor: color,
      });
    },
    cancelClick() {
      this.$emit("cancelEvent", this.defaultColor);
    },
    styleChange(item){
      this.currentColor = item
      this.$emit("colorPreview", item);
    }
  },
};
</script>

<style lang="scss" scoped>
.colorPopup {
  width: 300px;
  background: #f3f3f3;
  // border: solid 1px #0d5da4;
  .qtTabsContainer {
    font-size: 14px;
    margin: 10px 0 15px 0;
    display: flex;
    // justify-content: center;
    width: 94%;
    margin-left: 3%;
    border-bottom: 2px solid #b8b8b8;
    .qtTabItem {
      color: #b8b8b8;
      // padding: 0 10px;
      width: 25%;
      border-bottom: 2px solid transparent;
      text-align: center;
      cursor: pointer;
      user-select: none;
    }
    .qtTabItemSelect {
      color: #125e9e;
      border-color: #125e9e;
      font-weight: bold;
    }
  }
  .qtTabsContainerForm{
    justify-content: space-around;
  }

  .colorPopupTitle {
    height: 34px;
    background: #0d5da4;
    color: #fff;
    font-weight: bold;
    font-size: 20px;
    padding-left: 10px;
    display: flex;
    align-items: center;
  }
  .colorPopupContainer {
    padding-left: 20px;
    display: flex;
    .colorPopupContainerLeft {
      width: 260px;
      height: 216px;
      margin-right: 20px;
    }
    .colorPopupContainerRight {
      margin-right: 20px;
      height: 216px;
    }
  }
  .colorPopupBtns {
    display: flex;
    margin-bottom: 10px;
    justify-content: center;
    .colorPopupBtn {
      font-size: 15px;
      border: solid 1px #8f8f8f;
      padding: 1px 20px;
      background: #e6e6e6;
      border-radius: 4px;
      cursor: pointer;
      user-select: none;
      &:first-child {
        margin-right: 10px;
      }
    }
  }
}
</style>