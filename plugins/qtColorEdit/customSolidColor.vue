<template>
  <div class="customSolidColor">
    <div class="customSolidColorTop">
      <tsbhColorPicker
        class="customSolidColorPicker"
        @input="currentColorChange"
        v-model="currentColor"
      />
      <div class="customSolidColorList">
        <div class="qtColorEditPopupLatelyColor">
          <div class="qtColorEditPopupLatelyColorList">
            <div 
                class="qtColorEditPopupLatelyColorTopBox"
                :style="{
                    background: originalColor,
                }"
                v-if="form === 'standColor'" ></div>
            <div
                class="qtColorEditPopupLatelyColorTopBox"
                :style="{
                    background: currentColor,
                }"
                v-if="form === 'standColor'" ></div>
            <div
              :class="{
                qtColorEditPopupLatelyColorItem: true,
                qtColorEditPopupLatelyColorItemSelect:
                  index - 1 === customColorSelect,
              }"
              :style="`background:${(latelyColorList[index - 1] && latelyColorList[index - 1].colorUsed) || '#fff'};`"
              v-for="index in (form === 'standColor'? 5 : 6)"
              :key="index"
              @click="qtColorEditPopupLatelyColorItemClick(index - 1)"
            ></div>
            <div
              class="qtColorEditPopupLatelyColorItem qtColorEditPopupLatelyColorItemControl"
              v-if="form !== 'standColor'"
              @click="addCustomColor"
            >
              +
            </div>
          </div>
          <div class="qtColorEditPopupLatelyColorList">
            <div 
                class="qtColorEditPopupLatelyColorToptext"
                v-if="form === 'standColor'"
                >原始</div>
            <div class="qtColorEditPopupLatelyColorToptext" v-if="form === 'standColor'" >新的</div>
            <div
              :class="{
                qtColorEditPopupLatelyColorItem: true,
                qtColorEditPopupLatelyColorItemSelect:
                  index + 5 === customColorSelect,
              }"
              :style="`background:${(latelyColorList[index + 5] &&      latelyColorList[index + 5].colorUsed) || '#fff'};`"
              v-for="index in (form === 'standColor'? 5 : 6)"
              :key="index"
              @click="qtColorEditPopupLatelyColorItemClick(index + 5)"
            ></div>
            <div
                class="qtColorEditPopupLatelyColorItem qtColorEditPopupLatelyColorItemControl"
                v-if="form !== 'standColor'"
                @click="removeCustomColor"
            >
              -
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="customSolidColorControl">
      <div
        class="qtColorEditPopupLatelyColorItem"
        v-html="svgConfig.suctions"
        v-if="form === 'standColor'"
      ></div>
      <qtSelect
        v-model="colorType"
        :selectList="colorTypeList"
        class="colorSelect"
        @change="selectChange"
      />
      <div class="colorTypeElse" v-if="colorType === 'Hex'">
        <qtTextInput v-model="currentColor" class="colorInput" @blur="inputBlur" />
      </div>
      <div v-else class="colorTypeElse colorTypePadding">
        <qtTextInput v-model="colorValList[0]" class="colorInput" @blur="inputBlur" @change="textInputChange"/>
        <qtTextInput v-model="colorValList[1]" class="colorInput" @blur="inputBlur" @change="textInputChange"/>
        <qtTextInput v-model="colorValList[2]" class="colorInput" @blur="inputBlur" @change="textInputChange"/>
      </div>
    </div>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";

export default {
  name: "customSolidColor",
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
        return "#000";
      },
    },
    // customColorList: {
    //   type: Array,
    //   default: () => {
    //     return [];
    //   },
    // },
    form: {
      type: String,
    },
    originalColor:{
        type: String,
    },//原始颜色
  },
  data() {
    return {
      svgConfig,
      currentColor: "",
      currentColorText: "",
      customColorSelect: "",
      currentRgb: [64, 158, 255],
      colorVal: "#fff",
      rgbColor: 255,
      colorType: "Hex",
      colorTypeList: [
        {
          label: "Hex",
          value: "Hex",
        },
        {
          label: "RGB",
          value: "RGB",
        },
        // {
        //   label: "HSB",
        //   value: "HSB",
        // },
      ],
      colorValList: [],
      colorChange:false,  //因为defaultColor传递进来有一个默认值 会触发currentColorChange事件自动修改标号颜色 加一个变量进行判断
    };
  },
  mounted() {
    this.currentColor = this.defaultColor;
    this.selectChange();
    setTimeout(() => {
        this.colorChange = true
    }, 0);
  },
  methods: {
    textInputChange(){
        this.currentColor = this.rgb2hex(`rgb(${this.colorValList.join(",")})`);
    },
    inputBlur(){
        this.$parent.$parent.$parent.$refs.qtColorEditHideInput.focus();
        this.$emit('styleChange',this.currentColor)
    },
    getColor(){
        return this.currentColor
    },
    qtColorEditPopupLatelyColorItemClick(index) {
        this.customColorSelect = index
        if(this.latelyColorList[index] && this.latelyColorList[index].colorUsed){
            this.currentColor = this.latelyColorList[index].colorUsed
        }else{
            this.currentColor = "#f00";
        }
        this.$emit('styleChange',this.currentColor)
        this.selectChange();
    },
    selectChange() {
        this.currentRgb = this.hex2rgb(this.currentColor);
        if (this.colorType === "RGB") {
            this.colorValList = this.currentRgb;
        } else {
            // this.colorValList = this.currentRgb
        }
    },
    addCustomColor() {
        // this.customColorList.unshift(this.currentColor);
        this.$emit('changeLatelyColorList',{type:"add",val:this.currentColor})
    },
    removeCustomColor() {
        if (this.customColorSelect !== "") {
            // this.customColorList.splice(this.customColorSelect, 1);
            this.$emit('changeLatelyColorList',{type:"remove",val:this.latelyColorList[this.customColorSelect].id})
            this.customColorSelect = "";
        }
    },
    currentRgbSliderChange() {
        //当前颜色rgb改变
        this.currentColor = this.rgb2hex(`rgb(${this.currentRgb.join(",")})`);
        this.currentColorText = this.rgb2hex(`rgb(${this.currentRgb.join(",")})`);
    },
    getRgbLight() {
        //根据rgb获取亮度
        return (
            ((0.5 * (Math.max(...this.currentRgb) + Math.min(...this.currentRgb))) /
            255) *
            100
        );
    },
    hex2rgb(hex) {
        return [
            parseInt("0x" + hex.slice(1, 3)),
            parseInt("0x" + hex.slice(3, 5)),
            parseInt("0x" + hex.slice(5, 7)),
        ];
    },
    currentColorTextChange(val) {
        //当前颜色文本改变时需要同步颜色
        this.currentColorText = val.target.value.toUpperCase();
        let reg = /^#[0-9a-fA-F]{6}$/;
        if (reg.test(this.currentColorText)) {
            this.currentColor = this.currentColorText;
            this.currentRgb = this.hex2rgb(this.currentColor);
        }
    },
    currentColorChange() {
        if(this.colorChange){
            this.$emit('styleChange',this.currentColor)
        }
        this.currentRgb = this.hex2rgb(this.currentColor);
        if (this.colorType === "RGB") {
            this.colorValList = this.currentRgb;
        } else {
            // this.colorValList = this.currentRgb
        }
    },
    rgb2hex(sRGB) {
        //rgb转十六进制
        let reg = /^(RGB|rgb)\((\d+),\s*(\d+),\s*(\d+)\)$/;
        if (!reg.test(sRGB)) return sRGB;
        let rgbArr = sRGB.replace(reg, "$2,$3,$4").split(",");
        let resultRgbArr = rgbArr.map((item) => {
            if (+item > 16) return (+item).toString(16);
            return "0" + (+item).toString(16);
        });
        return "#" + resultRgbArr.join("");
    },
  },
};
</script>

<style lang="scss" scoped>
.customSolidColor {
  margin-right: 20px;
  width: 100%;
  .customSolidColorTop {
    display: flex;
    width: 100%;
    flex-direction: row;
    .customSolidColorPicker {
      flex: 1;
      height: 164px;
      margin-top: 4px;
      margin-bottom: 10px;
    }
    .customSolidColorList {
      width: 50px;
      height: 164px;
      margin-top: 4px;
      margin-left: 10px;
      .qtColorEditPopupLatelyColor {
        display: flex;
        justify-content: space-between;
        height: 100%;

        .qtColorEditPopupLatelyColorList {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          .qtColorEditPopupLatelyColorItem {
            width: 18px;
            height: 18px;
            border: solid 1px #8f8f8f;
            cursor: pointer;
          }
            .qtColorEditPopupLatelyColorTopBox{
                width: 18px;
                height: 18px;
                border: solid 1px #8f8f8f;
            }
            .qtColorEditPopupLatelyColorToptext{
                width: 190%;
                font-size: 12px;
                height: 20px;
                line-height: 20px;
            }
          .qtColorEditPopupLatelyColorItemSelect {
            border: 2px solid rgb(136, 2, 2);
          }
          .qtColorEditPopupLatelyColorItemControl {
            border-radius: 5px;
            line-height: 18px;
            background: rgba(230, 230, 230);
            text-align: center;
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
  }
  .customSolidColorControl {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
    .qtColorEditPopupLatelyColorItem {
      width: 18px;
      height: 18px;
      cursor: pointer;
      margin-right: 10px;
    }
    .colorSelect {
      margin: 0 5px 0 0;
      height: 26px;
      width: 80px;
    }
    .colorInput {
      height: 26px;
      line-height: 26px;
    }
    .colorTypeElse {
      flex: 1;
      display: flex;
      flex-direction: row;
      font-size: 15px;
    }
    .colorTypePadding {
      .colorInput {
        margin-right: 5px;
      }
      .colorInput:last-child {
        margin-right: 0;
      }
    }
  }
}
</style>