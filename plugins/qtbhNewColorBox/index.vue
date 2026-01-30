<template>
  <div
    class="qtColorBox"
    @mouseover="colorPickerOver"
    @mouseout="colorPickerOut"
    :style="`background-image:url(${getTransparentBackground()});${
      isDisabled || isColorByCountry ? 'cursor: not-allowed;' : ''
    }`"
  >
    <!-- 默认的颜色选择器 -->
    <div
      class="transparentBackground"
      :style="`background:${getBackground()};color:${
        getRgbLight() >= 50 ? '#000' : '#fff'
      };`"
      @mousedown="qtColorBoxClick"
    >
      {{ isColorByCountry ? selectCountry.abbreviation : "" }}
    </div>
    <!-- <qtColorPicker v-model="currentColor"
                     @input="currentColorChange"
                     v-if="(!isColorByCountry) && colorPicker"
                     v-show="isShowColorPicker"
                     color-format="rgb"
                     :style="`top:${qtColorBoxColorPickerTop}px;left:${qtColorBoxColorPickerLeft}px;`"
                     class="qtColorBoxColorPicker" /> -->
    <tsbhColorEditPopup
      :latelyColorList="latelyColorList"
      v-if="!isColorByCountry && colorPicker && isShowColorPicker"
      :customColorList="customColorList"
      :defaultColor="value"
      class="qtColorBoxColorPicker"
      :style="`top:${qtColorBoxColorPickerTop}px;left:${qtColorBoxColorPickerLeft}px;`"
      @confirmEvent="colorEditConfirmEvent"
      @cancelEvent="colorEditCancelEvent"
    />
    <!-- 隐藏的input用来实现失焦关闭 -->
    <input
      class="qtColorBoxHideInput"
      ref="qtColorBoxHideInput"
      @blur="closePicker"
      @focus="openPicker"
      type="text"
    />
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";

export default {
  name: "qtNewColorBox",
  props: {
    colorType: {
      type: String,
      default: () => {
        //color gradient text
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
      type: Object,
      default: () => {
        return {
          country: "中国",
          color: "rgb(210,0,0)",
          //gradient:
          //  "linear-gradient(90deg, rgba(210, 0, 0, 0), rgba(210, 0, 0, 0.5))",
          text: "#000",
          abbreviation: "中",
        };
      },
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
  },
  model: {
    prop: "value",
    event: "change",
  },
  data() {
    return {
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
      isShowColorPicker: false,
      isDisabled: false,
      isOnFocus: false,
      currentColor: "",
      qtColorBoxColorPickerTop: 0,
      qtColorBoxColorPickerLeft: 0,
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
    colorEditConfirmEvent(param) {
      console.log(param);
      this.$emit("change", param.currentColor);
      this.isOnFocus = false;
      this.$refs.qtColorBoxHideInput.blur();
    },
    colorEditCancelEvent(param) {
      this.isOnFocus = false;
      this.$refs.qtColorBoxHideInput.blur();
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
        this.$refs.qtColorBoxHideInput.focus();
      } else {
        //不在：关闭弹框
        this.isShowColorPicker = false;
      }
    },
    openPicker() {
      this.isShowColorPicker = true;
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
    qtColorBoxClick(e) {
      if (this.isDisabled || this.isColorByCountry) return;
      if (!this.isColorByCountry) {
        this.$refs.qtColorBoxHideInput.focus();
        if (this.colorType !== "gradient") {
          this.currentColor = this.value;
        }
      }
      this.qtColorBoxColorPickerTop = e.clientY;
      this.qtColorBoxColorPickerLeft = e.clientX + 24;
      this.$emit("colorBoxClick");
    },
    getBackground() {
      //判断是否按国家配色
      if (this.isColorByCountry) {
        return this.selectCountry[this.colorType];
      } else {
        return this.value;
      }
    },
    getRgbLight() {
      //根据颜色计算亮度
      if (this.colorConfig && this.selectCountry) {
        const currentRgb = this.hex2rgb(this.selectCountry.color);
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
.qtColorBox {
  cursor: pointer;
  user-select: none;
  font-size: 15px;
  position: relative;
  background-size: 12px;
  z-index: 2;
  .transparentBackground {
    position: absolute;
    width: 100%;
    height: 100%;
    z-index: 1;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .qtColorBoxColorPicker {
    position: fixed;
    left: 38px;
    background: #f3f3f3;
    z-index: 800;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.4);
    transform: translateY(-50%);
    top: 50%;
    cursor: default;
  }
}

.qtColorBoxHideInput {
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