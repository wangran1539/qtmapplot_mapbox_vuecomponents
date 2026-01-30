<template>
  <div
    class="qtColorEdit"
    @mouseover="colorPickerOver"
    @mouseout="colorPickerOut"
    :style="`background-image:url(${getTransparentBackground()});${
      isDisabled || isColorByCountry ? 'cursor: not-allowed;' : ''
    }`"
  >
    <div @click="qtColorEditClick" class="qtColorEditName" v-if="name">{{name}}</div>
    <!-- 默认的颜色选择器 -->
    <div
      ref="transparentBackground"
      class="transparentBackground"
      :style="`background:${getBackground()};color:${
        getRgbLight() >= 50 ? '#000' : '#fff'
      };`"
      @click="qtColorEditClick"
    >
      {{ isColorByCountry ? colorConfig[selectCountry].abbreviation : "" }}
    </div>
    <!-- <qtTextInput v-model="currentColor" class="colorInput" /> -->
    <colorPopup
      ref="colorPopup"
      v-if="!isColorByCountry && colorPicker && isShowColorPicker"
      :latelyColorList="latelyColorList"
      :customColorList="customColorList"
      :defaultColor="value"
      :gradientColor="gradientColor"
      class="qtColorEditColorPicker"
      @confirmEvent="colorEditConfirmEvent"
      @cancelEvent="colorEditCancelEvent"
      @changeLatelyColorList="changeLatelyColorList"
      @colorPreview='colorPreview'
      :style="{ top: qtSelectListTop + 'px' }"
      :tabsSelect="tabsSelect"
      :http="http"
      :baseUrl="baseUrl"
      :form='form'
      :originalColor="originalColor"
    />
    <!-- 隐藏的input用来实现失焦关闭 -->
    <input
      class="qtColorEditHideInput"
      ref="qtColorEditHideInput"
      @blur="closePicker"
      @focus="openPicker"
      type="text"
    />
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import colorPopup from "./colorPopup.vue";
import {
  getColorList,
  addColorItem,
  removeColorItem,
} from "../http/qtUserUseColor";

export default {
  name: "qtColorEdit",
  components: { colorPopup },
  props: {
    colorType: {
      type: String,
      default: () => {
        return "color";
      },
    },
    color: {
      type: String,
      default: () => {
        return "blue";
      },
    },
    selectCountry: {
      type: String,
    },
    isColorByCountry: {
      type: Boolean,
    },
    value: {
      type: String,
      default: () => {
        return "rgb(0,0,255)";
      },
    },
    disabled: {},
    colorPicker: {
      type: Boolean,
      default: () => {
        return false;
      },
    },
    gradientColor: {
      type: Boolean,
      default: () => {
        return false;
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
    tabsSelect: {
      type: String,
      default: () => {
        return "solidColor";
      },
    },
    name: {
      type: String,
    },
    form: {
      type: String,
    },
    originalColor:{
        type: String,
    },//原始颜色
  },
  model: {
    prop: "value",
    event: "change",
  },
  data() {
    return {
      latelyColorList: [
        // "#feb908",
        // "#00afff",
        // "#0b6db2",
        // "#95cd56",
        // "#00b34d",
        // "#f40403",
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
      isShowColorPicker: false,
      isDisabled: false,
      isOnFocus: false,
      currentColor: "",
      svgConfig,
      colorConfig: {
        中国: {
          color: "rgb(210,0,0)",
          gradient:
            "linear-gradient(90deg, rgba(210, 0, 0, 0), rgba(210, 0, 0, 0.5))",
          text: "#000",
          abbreviation: "中",
        },
        俄罗斯: {
          color: "rgb(200, 0, 167)",
          gradient:
            "linear-gradient(90deg, rgba(200, 0, 167, 0), rgba(200, 0, 167, 0.5))",
          text: "#000",
          abbreviation: "俄",
        },
        朝鲜: {
          color: "rgba(200, 124, 0, 1)",
          gradient:
            "linear-gradient(90deg, rgba(200, 124, 0, 0), rgba(200, 124, 0, 0.5))",
          text: "#000",
          abbreviation: "朝",
        },
        美国: {
          color: "rgb(0, 0, 220)",
          gradient:
            "linear-gradient(90deg, rgba(0, 0, 220, 0), rgba(0, 0, 220, 0.5))",
          text: "rgb(0, 0, 220)",
          abbreviation: "美",
        },
        印度: {
          color: "rgb(0, 112, 192)",
          gradient:
            "linear-gradient(90deg, rgba(0, 112, 192, 0), rgba(0, 112, 192, 0.5))",
          text: "rgb(0, 112, 192)",
          abbreviation: "印",
        },
        日本: {
          color: "rgb(84, 130, 53)",
          gradient:
            "linear-gradient(90deg, rgba(84, 130, 53, 0), rgba(84, 130, 53, 0.5))",
          text: "rgb(84, 130, 53)",
          abbreviation: "日",
        },
        英国: {
          color: "rgb(93, 0, 230)",
          gradient:
            "linear-gradient(90deg, rgba(93, 0, 230, 0), rgba(93, 0, 230, 0.5))",
          text: "rgb(93, 0, 230)",
          abbreviation: "英",
        },
        澳大利亚: {
          color: "rgb(93, 0, 230)",
          gradient:
            "linear-gradient(90deg, rgba(93, 0, 230, 0), rgba(93, 0, 230, 0.5))",
          text: "rgb(93, 0, 230)",
          abbreviation: "澳",
        },
        加拿大: {
          color: "rgb(93, 0, 230)",
          gradient:
            "linear-gradient(90deg, rgba(93, 0, 230, 0), rgba(93, 0, 230, 0.5))",
          text: "rgb(93, 0, 230)",
          abbreviation: "加",
        },
        越南: {
          color: "rgb(128, 119, 0)",
          gradient:
            "linear-gradient(90deg, rgba(128, 119, 0, 0), rgba(128, 119, 0, 0.5))",
          text: "rgb(128, 119, 0)",
          abbreviation: "越",
        },
        蒙古: {
          color: "rgb(118, 113, 113)",
          gradient:
            "linear-gradient(90deg, rgba(118, 113, 113, 0), rgba(118, 113, 113, 0.5))",
          text: "rgb(118, 113, 113)",
          abbreviation: "蒙",
        },
      },
      qtSelectListTop: 0,
    };
  },
  created() {
    this.updateDisabled();
  },
  watch: {
    disabled() {
      this.updateDisabled();
    },
  },
  methods: {
    getColorListByUser() {
      if (this.http && this.http.get)
        getColorList(this.http, this.baseUrl).then((res) => {
          if (res.data.code === 200) {
            this.latelyColorList = res.data.result;
          }
        });
    },
    changeLatelyColorList(val) {
      if (val.type === "add") {
        // this.latelyColorList = [val.val, ...this.latelyColorList];
        this.addColor(val.val);
      } else if (val.type === "remove") {
        // this.latelyColorList.splice(val.val, 1);
        this.removeColor(val.val);
      }
    },
    addColor(item) {
      if (this.http && this.http.post)
        addColorItem(this.http, this.baseUrl, { colorUsed: item })
          .then((res) => {
            this.getColorListByUser();
          })
          .catch((error) => {
            console.error(error);
          });
    },
    removeColor(item) {
      if (this.http && this.http.post)
        removeColorItem(this.http, this.baseUrl, { id: item })
          .then((res) => {
            this.getColorListByUser();
          })
          .catch((error) => {
            console.error(error);
          });
    },
    //确定
    colorEditConfirmEvent(param) {
      this.$emit("change", param.currentColor);
      if (
        this.$refs.colorPopup.tabsSelect === "customSolidColor" ||
        this.$refs.colorPopup.tabsSelect === "solidColor"
      ) {
        // this.latelyColorList = [param.currentColor, ...this.latelyColorList];
        this.addColor(param.currentColor);
      }
      this.isShowColorPicker = false;
      this.isOnFocus = false;
      this.$refs.qtColorEditHideInput.blur();
    },
    colorEditCancelEvent(param) {
        this.isShowColorPicker = false;
        this.isOnFocus = false;
        this.$refs.qtColorEditHideInput.blur();
        this.$emit("colorPreview", param);
    },
    //选择预览标号颜色
    colorPreview(param){
        this.$emit("colorPreview", param);
    },
    getTransparentBackground() {
      return `data:image/svg+xml;base64,${window.btoa(
        this.svgConfig.transparentBackground
      )}`;
    },
    closePicker() {
      //判断鼠标是否在弹框内
      if (this.isOnFocus) {
        //在：不关闭弹框并使input再次聚焦
        // this.$refs.qtColorEditHideInput.focus();
      } else {
        //不在：关闭弹框
        this.isShowColorPicker = false;
      }
    },
    openPicker() {
      if (this.isOnFocus) {
        this.isShowColorPicker = true;
      } else {
        this.$refs.qtColorEditHideInput.blur();
        this.closePicker();
      }
    },
    colorPickerOver() {
      //设置移入移出状态
      this.isOnFocus = true;
    },
    colorPickerOut() {
      //设置移入移出状态
      this.isOnFocus = false;
    },
    updateDisabled() {
      if (this.disabled === "") {
        this.isDisabled = true;
      } else {
        this.isDisabled = Boolean(this.disabled);
      }
    },
    currentColorChange(val) {
      this.$emit("change", val);
    },
    qtColorEditClick(e) {
       
      if (this.isDisabled || this.isColorByCountry) return;
      this.getColorListByUser();
      let getBoundingClientRect =
        this.$refs.transparentBackground.getBoundingClientRect();
      this.qtSelectListTop =
        getBoundingClientRect.top + getBoundingClientRect.height;
        // const windowHeight = window.innerHeight
        // if((this.qtSelectListTop+350 )> windowHeight){
        //     this.qtSelectListTop = windowHeight-350
        // }
      if (!this.isColorByCountry) {
        setTimeout(() => {
          this.$refs.qtColorEditHideInput.focus();
        });
        if (this.colorType !== "gradient") {
          this.currentColor = this.value;
        }
      }
      this.$emit("colorBoxClick");
    },
    getBackground() {
      //判断是否按国家配色
      if (this.isColorByCountry) {
        if (
          this.colorConfig &&
          this.selectCountry
        ) {
          let list = this.colorConfig[this.selectCountry];
          if (list && list[this.colorType]) {
            return list[this.colorType];
          } else {
            return this.value;
          }
        } else {
          return this.value;
        }
        // return this.colorConfig[this.selectCountry][this.colorType];
      } else {
        return this.value;
      }
    },
    getRgbLight() {
      //根据颜色计算亮度
      if (this.colorConfig && this.colorConfig[this.selectCountry]) {
        const currentRgb = this.hex2rgb(
          this.colorConfig[this.selectCountry].color
        );
        return (
          ((0.5 * (Math.max(...currentRgb) + Math.min(...currentRgb))) / 255) *
          100
        );
      }
    },
    hex2rgb(hex) {
      //十六进制转rgb
      return [
        parseInt("0x" + hex.slice(1, 3)),
        parseInt("0x" + hex.slice(3, 5)),
        parseInt("0x" + hex.slice(5, 7)),
      ];
    },
  },
};
</script>

<style lang="scss" scoped>
.qtColorEdit {
  cursor: pointer;
  user-select: none;
  font-size: 15px;
  position: relative;
  background-size: 12px;
  .transparentBackground {
    width: 100%;
    height: 100%;
    z-index: 1;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .qtColorEditColorPicker {
    background: #f3f3f3;
    position: fixed;
    z-index: 800;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.4);
    cursor: default;
  }
  .qtColorEditName{
    position: absolute;
    color: #fff;
    top: 0;
    left: 0;
    width: 100%;
    text-align: center;
    line-height: 20px;
  }
}

.qtColorEditHideInput {
  position: fixed;
  width: 0px;
  height: 0px;
  overflow: hidden;
  max-width: 0px;
  max-height: 0px;
  border: 0;
  left: -100%;
  top: -100%;
}
</style>