<template>
  <div class="gradientColor">
    <div class="gradientColorTop">
      <div class="gradientColorPicker">
        <div
          v-for="(item,index) in colorData"
          :key="index"
          :style="`background: linear-gradient(90deg${getLinearGradientStyle(item)});`"
          :class="{gradientColorPickerLi:true,gradientColorPickerLiActive:index === checkIndex}"
          @click="checkListLi(index)"
        ></div>
      </div>
      <div class="gradientColorList">
        <div class="qtColorEditPopupBtn">导入</div>
        <div class="qtColorEditPopupBtn">导出</div>
        <div class="qtColorEditPopupBtn" @click="deleteItem">删除</div>
      </div>
    </div>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";

export default {
  name: "gradientColor",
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
      checkIndex:0,
      colorData: [
        [
          { color: "rgb(145,187,228)", position: 0, transparent: 100 },
          { color: "rgb(47,110,167)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(50,84,145)", position: 0, transparent: 100 },
          { color: "rgb(128,160,215)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(243,168,116)", position: 0, transparent: 100 },
          { color: "rgb(47,110,167)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(50,84,145)", position: 0, transparent: 100 },
          { color: "rgb(128,160,215)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(145,187,228)", position: 0, transparent: 100 },
          { color: "rgb(47,110,167)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(50,84,145)", position: 0, transparent: 100 },
          { color: "rgb(128,160,215)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(145,187,228)", position: 0, transparent: 100 },
          { color: "rgb(47,110,167)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(50,84,145)", position: 0, transparent: 100 },
          { color: "rgb(128,160,215)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(145,187,228)", position: 0, transparent: 100 },
          { color: "rgb(47,110,167)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(50,84,145)", position: 0, transparent: 100 },
          { color: "rgb(128,160,215)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(145,187,228)", position: 0, transparent: 100 },
          { color: "rgb(47,110,167)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(50,84,145)", position: 0, transparent: 100 },
          { color: "rgb(128,160,215)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(194,147,5)", position: 0, transparent: 100 },
          { color: "rgb(255,209,73)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(145,187,228)", position: 0, transparent: 100 },
          { color: "rgb(47,110,167)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(50,84,145)", position: 0, transparent: 100 },
          { color: "rgb(128,160,215)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(194,147,5)", position: 0, transparent: 100 },
          { color: "rgb(255,209,73)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(145,187,228)", position: 0, transparent: 100 },
          { color: "rgb(47,110,167)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(50,84,145)", position: 0, transparent: 100 },
          { color: "rgb(128,160,215)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(194,147,5)", position: 0, transparent: 100 },
          { color: "rgb(255,209,73)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(145,187,228)", position: 0, transparent: 100 },
          { color: "rgb(47,110,167)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(50,84,145)", position: 0, transparent: 100 },
          { color: "rgb(128,160,215)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(194,147,5)", position: 0, transparent: 100 },
          { color: "rgb(255,209,73)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(145,187,228)", position: 0, transparent: 100 },
          { color: "rgb(47,110,167)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(50,84,145)", position: 0, transparent: 100 },
          { color: "rgb(128,160,215)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(194,147,5)", position: 0, transparent: 100 },
          { color: "rgb(255,209,73)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(145,187,228)", position: 0, transparent: 100 },
          { color: "rgb(47,110,167)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(50,84,145)", position: 0, transparent: 100 },
          { color: "rgb(128,160,215)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(194,147,5)", position: 0, transparent: 100 },
          { color: "rgb(255,209,73)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(145,187,228)", position: 0, transparent: 100 },
          { color: "rgb(47,110,167)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(50,84,145)", position: 0, transparent: 100 },
          { color: "rgb(128,160,215)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(194,147,5)", position: 0, transparent: 100 },
          { color: "rgb(255,209,73)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(145,187,228)", position: 0, transparent: 100 },
          { color: "rgb(47,110,167)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(50,84,145)", position: 0, transparent: 100 },
          { color: "rgb(128,160,215)", position: 100, transparent: 100 },
        ],
        [
          { color: "rgb(194,147,5)", position: 0, transparent: 100 },
          { color: "rgb(255,209,73)", position: 100, transparent: 100 },
        ],
      ],
    };
  },
  mounted() {},
  methods: {
    getColor(){
      let getstr = this.getLinearGradientStyle(this.colorData[this.checkIndex])
      let str = `linear-gradient(90deg${getstr});`;
      return str
    },
    checkListLi(index) {
      this.checkIndex = index
    },
    getLinearGradientStyle (list) {//拼接渐变style字符串
      let linearGradient = ``
      let copySortList = JSON.parse(JSON.stringify(list))
      copySortList.sort((a, b) => {
        return a.position - b.position
      }).forEach(item => {
        linearGradient += `,${this.rgb2rgba(item)} ${item.position}%`
      })
      return linearGradient
    },
    rgb2rgba (item) {
      return item.color.replace('rgb', 'rgba').replace(')', ',' + item.transparent / 100 + ')')
    },
    getLinearGradient(){
      let data = this.colorData[this.checkIndex] || ''
      return data
    },
    deleteItem(){
      if(this.checkIndex){
        this.colorData.splice(this.checkIndex,1)
      }
    }
  },
};
</script>

<style lang="scss" scoped>
.gradientColor {
  margin-right: 20px;
  height: 100%;
  width: 100%;
  .gradientColorTop {
    display: flex;
    width: 100%;
    height: calc(100% - 10px);
    flex-direction: row;
    margin-bottom: 10px;
    .gradientColorPicker {
      flex: 1;
      overflow-y: auto;
      display: flex;
      flex-wrap: wrap;
      .gradientColorPickerLi {
        width: 30px;
        height: 30px;
        border: 1px solid rgba(118, 113, 113);
        margin: 0 5px 5px 0;
        box-sizing: border-box;
      }
      .gradientColorPickerLiActive{
        border: 2px solid rgb(136, 2, 2);
      }
      &::-webkit-scrollbar {
        background-color: #e5e5e5;
        width: 8px;
      }
      &::-webkit-scrollbar-thumb {
        background: #999999;
      }
    }
    .gradientColorList {
      width: 55px;
      margin-left: 10px;
      display: flex;
      flex-direction: column;
      position: relative;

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
      .qtColorEditPopupBtn:nth-child(2) {
        margin-top: 20px;
      }
      .qtColorEditPopupBtn:nth-child(3) {
        position: absolute;
        bottom: 0;
        width: 33px;
      }
    }
  }
}
</style>