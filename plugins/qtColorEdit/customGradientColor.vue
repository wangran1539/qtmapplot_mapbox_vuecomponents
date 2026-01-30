<template>
  <div class="customGradientColor">
    <div class="customGradientColorTop">
      <gradientSlider
        class="grande"
        v-model="defaultGradientColor"
        @changeIndex="changeIndex"
      />
      <tsbhColorPicker
        class="customGradientColorPicker"
        @input="currentColorChange"
        v-model="currentColor"
      />
    </div>
    <div class="customGradientColorList">
      <div class="customGradientColorListControl">
        位置{{ defaultGradientColor.length - 1 }}{{ changeInd }}
        <qtNumberInput
          class="treeItemHandleItem"
          v-model="defaultGradientColor[changeInd].position"
          unit="%"
          :disabled="
            changeInd === 0 || changeInd === defaultGradientColor.length - 1
          "
          :step="1"
          @blur="inputBlur"
        />
      </div>
      <div class="customGradientColorListControl">
        亮度
        <qtNumberInput
          class="treeItemHandleItem"
          v-model="defaultGradientColor[changeInd].lights"
          unit="%"
          :step="1"
          @blur="inputBlur"
        />
      </div>
      <div class="customGradientColorListControl">
        透明度
        <qtNumberInput
          class="treeItemHandleItem"
          v-model="defaultGradientColor[changeInd].transparent"
          unit="%"
          :step="1"
          @blur="inputBlur"
        />
      </div>
      <div class="qtColorEditPopupBtn" @click="addSliderNode">添加</div>
    </div>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import gradientSlider from "./gradientSlider.vue";
export default {
  name: "customGradientColor",
  components: { gradientSlider },
  props: {
    // customColorList: {
    //   type: Array,
    //   default: () => {
    //     return [];
    //   },
    // },
  },
  data() {
    return {
      svgConfig,
      numVal: 65,
      currentColor: "#fff",
      defaultGradientColor: [
        { color: "rgb(0,0,0)", position: 0, transparent: 100 },
        { color: "rgb(0,0,255)", position: 75, transparent: 100 },
        { color: "rgb(0,255,255)", position: 100, transparent: 100 },
      ],
      changeInd: 0,
    };
  },
  mounted() {},
  methods: {
    inputBlur(){
      this.$parent.$parent.$parent.$refs.qtColorEditHideInput.focus();
    },
    getColor(){
      let getstr = this.getLinearGradientStyle(this.defaultGradientColor);
      let str = `linear-gradient(90deg${getstr});`;
      return str
    },
    currentColorChange() {
      this.defaultGradientColor[this.changeInd].color = this.currentColor;
      this.getRgbLight();
    },
    getLinearGradientStyle(list) {
      //拼接渐变style字符串
      let linearGradient = ``;
      let copySortList = JSON.parse(JSON.stringify(list));
      copySortList
        .sort((a, b) => {
          return a.position - b.position;
        })
        .forEach((item) => {
          linearGradient += `,${this.rgb2rgba(item)} ${item.position}%`;
        });
      return linearGradient;
    },
    rgb2rgba(item) {
      return item.color
        .replace("rgb", "rgba")
        .replace(")", "," + item.transparent / 100 + ")");
    },
    getRgbLight() {
      //根据颜色计算亮度
      if (
        this.defaultGradientColor &&
        this.defaultGradientColor[this.changeInd]
      ) {
        const currentRgb = this.hex2rgb(
          this.defaultGradientColor[this.changeInd].color
        );
        this.defaultGradientColor[this.changeInd]["lights"] =
          ((0.5 * (Math.max(...currentRgb) + Math.min(...currentRgb))) / 255) *
          100;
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
    changeIndex(val) {
      this.changeInd = val;
      this.getRgbLight();
    },
    addSliderNode() {
      //添加颜色节点
      let returnList = JSON.parse(JSON.stringify(this.defaultGradientColor));
      let copySortList = JSON.parse(JSON.stringify(this.defaultGradientColor));
      let maxLength = 0;
      let addColor = "rgb(0,0,0)";
      let addPosition = 0;
      copySortList.sort((a, b) => {
        return a.position - b.position;
      });
      //计算添加位置
      for (let i = 0; i < copySortList.length - 1; i++) {
        let item = copySortList[i];
        let nextItem = copySortList[i + 1];
        //在节点间隔最大的地方添加节点，并获取间隔左右的颜色取平均色值
        if (nextItem.position - item.position > maxLength) {
          maxLength = nextItem.position - item.position;
          addColor = this.getNeutralColor(nextItem.color, item.color);
          addPosition = Math.round(maxLength / 2 + item.position);
        }
      }
      returnList.push({
        //添加颜色节点
        color: addColor, //颜色
        position: addPosition, //位置
        transparent: 100, //透明度
      });
      returnList.sort((a, b) => {
        return a.position - b.position;
      });
      this.defaultGradientColor = returnList;
    },
    getNeutralColor(...colorParam) {
      //计算两个颜色的中间色
      let colorList = [];
      colorParam = colorParam.map((item, index) => {
        return item
          .replace("rgb(", "")
          .replace(")", "")
          .split(",")
          .map((v) => +v);
      });
      for (let i = 0; i < 3; i++) {
        colorList.push(Math.floor((colorParam[0][i] + colorParam[1][i]) / 2));
      }
      return `rgb(${colorList.join(",")})`;
    },
  },
};
</script>

<style lang="scss" scoped>
.customGradientColor {
  margin-right: 20px;
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: row;
  .gradientSlider {
    position: absolute;
    top: 500px;
    // border: 1px solid red;
  }
  .customGradientColorTop {
    width: calc(100% - 65px);
    height: calc(100% - 10px);
    margin-bottom: 10px;
    .customGradientColorPicker {
      height: calc(100% - 35px);
    }
    .grande {
      height: 20px;
      margin-bottom: 15px;
      width: calc(100% - 10px);
    }
  }
  .customGradientColorList {
    width: 55px;
    margin-left: 10px;
    height: calc(100% - 10px);
    margin-bottom: 10px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    .qtColorEditPopupBtn {
      font-size: 15px;
      border: solid 1px #8f8f8f;
      height: 20px;
      padding: 1px 10px;
      background: #e6e6e6;
      border-radius: 4px;
      cursor: pointer;
      user-select: none;
    }
    .customGradientColorListControl {
      font-size: 12px;
      .treeItemHandleItem {
        height: 26px;
        margin-top: 3px;
      }
    }
  }
}
</style>