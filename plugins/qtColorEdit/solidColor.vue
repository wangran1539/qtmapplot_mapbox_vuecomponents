<template>
  <div class="solidColors">
    <div class="solidColor">
      <div class="solidColorContainer">
        <div
          class="themeColorCol themeColorColText"
          v-for="(item, index) in themeColorListText"
          :key="index"
        >
          {{ item }}
        </div>
      </div>
      <div class="solidColorContainer">
        <div
          class="themeColorCol"
          v-for="(item, index) in themeColorList"
          :key="index"
        >
          <div
            :class="{
              themeColorItem: true,
              qtColorEditPopupLatelyColorItemActive: colorItem === currentColor,
            }"
            v-for="(colorItem, colorIndex) in item"
            :key="colorIndex"
            :style="`background:${colorItem}`"
            @click="checkItemFun(colorItem)"
          ></div>
        </div>
      </div>
    </div>

    <div class="qtColorEditPopupLatelyColor">
      <div class="qtColorEditPopupLatelyColorTitle">最近使用的颜色</div>
      <div class="qtColorEditPopupLatelyColorContainer">
        <div
          class="qtColorEditPopupLatelyColorItem qtColorEditPopupXG"
          v-html="svgConfig.suctions"
          v-if="form === 'standColor'"
        ></div>
        <div
          :class="{
            qtColorEditPopupLatelyColorItem: true,
            qtColorEditPopupLatelyColorItemActive:
              (latelyColorList[index - 1] && latelyColorList[index - 1].colorUsed) === currentColor,
          }"
          :style="`background:${(latelyColorList[index - 1] && latelyColorList[index - 1].colorUsed) || '#fff'}`"
          v-for="index in 10"
          :key="index"
          @click="checkItemFun('', index)"
        ></div>
      </div>
    </div>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";

export default {
  name: "solidColor",
  props: {
    latelyColorList: {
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
    // customColorList: {
    //   type: Array,
    //   default: () => {
    //     return [];
    //   },
    // },
    themeColorList:{
      type: Array,
      default: () => {
        return [];
      },
    },
    themeColorListText:{
      type: Array,
      default: () => {
        return [];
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
  },
  data() {
    return {
      svgConfig,
      currentColor: "",
      currentColorText: "",
      currentRgb: [64, 158, 255],
      // themeColorList: [
      //   ["#d60003", "#f8beb6", "#ff736b", "#ff2223", "#a90203", "#6f0108"],
      //   ["#be06a3", "#febbf0", "#fb6ddd", "#ff13d6", "#b20095", "#6a015f"],
      //   ["#c87f00", "#fedeb8", "#fdc666", "#ffa20f", "#ae6600", "#6e4306"],
      //   ["#0002d4", "#b6beea", "#6f72ff", "#2f2bff", "#0000bf", "#03026e"],
      //   ["#0070c4", "#b5dffe", "#6abffe", "#129eff", "#005dad", "#003973"],
      //   ["#538138", "#d7ebc6", "#acd495", "#6ebf41", "#446b2c", "#2e4721"],
      //   ["#6200f3", "#dac3f8", "#b47ff8", "#842cfa", "#4603ab", "#37008a"],
      //   ["#827601", "#f9f6ae", "#fff460", "#d0c008", "#645904", "#454306"],
      //   ["#ffffff", "#f1f1f1", "#d8d8d8", "#bfbfbf", "#a5a5a5", "#7f7f7f"],
      //   ["#010101", "#807e7f", "#595758", "#404040", "#272727", "#0e0e0e"],
      // ],
      // themeColorListText: [
      //   "我",
      //   "友1",
      //   "友2",
      //   "敌1",
      //   "敌2",
      //   "敌3",
      //   "敌4",
      //   "它",
      //   "白",
      //   "黑",
      // ],
    };
  },

  mounted() {
    this.currentColor = this.defaultColor;
  },
  methods: {
    getColor(){
      return this.currentColor
    },
    checkItemFun(item, index) {
      if (item) {
        this.currentColor = item;
      }
      if (index) {
        if(this.latelyColorList[index - 1] && this.latelyColorList[index - 1].colorUsed){
          this.currentColor = this.latelyColorList[index - 1].colorUsed || currentColor;
        }else{
          this.currentColor = ''
        }
      }
      this.$emit('styleChange',this.currentColor)
    },
  },
};
</script>

<style lang="scss" scoped>
.solidColors {
  // width: 100%;
  .solidColor {
    margin-bottom: 18px;
    .solidColorTitle {
      font-size: 15px;
      text-align: center;
      margin-bottom: 5px;
    }
    .solidColorContainer {
      display: flex;
      justify-content: space-between;
      .themeColorCol {
        .themeColorItem {
          width: 18px;
          height: 18px;
          border: solid 1px #8f8f8f;
          border-bottom-width: 0;
          box-sizing: border-box;
          cursor: pointer;
          &:first-child {
            margin-bottom: 3px;
            border-bottom-width: 1px;
          }
          &:last-child {
            border-bottom-width: 1px;
          }
        }
        .qtColorEditPopupLatelyColorItemActive {
          border: 2px solid rgb(136, 2, 2);
        }
      }
      .themeColorColText {
        font-size: 12px;
        width: 20px;
        height: 20px;
        text-align: center;
      }
    }
  }
  .qtColorEditPopupLatelyColor {
    margin-bottom: 14px;
    .qtColorEditPopupLatelyColorTitle {
      font-size: 15px;
      text-align: center;
      margin-bottom: 5px;
    }
    .qtColorEditPopupLatelyColorContainer {
      display: flex;
      justify-content: space-between;
      .qtColorEditPopupLatelyColorItem {
        width: 18px;
        height: 18px;
        border: solid 1px #8f8f8f;
        box-sizing: border-box;
        cursor: pointer;
      }
      .qtColorEditPopupLatelyColorItemActive {
        border: 2px solid rgb(136, 2, 2);
      }
      .qtColorEditPopupXG {
        border: none;
      }
    }
    .tsbhColorEditPopupCustomColorItemSelect {
      border: solid 2px #c00002;
    }
  }
}
</style>