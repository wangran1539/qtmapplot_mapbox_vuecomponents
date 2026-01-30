<template>
  <div class="gradientSliderPopupContainer">
    <div class="gradientSliderSlider">
      <div class="gradientSliderSliderRow">
        <div
          class="gradientEditSliderContainer"
          ref="gradientEditSlider"
          :style="`background-image:url(${getTransparentBackground()});`"
        >
          <div
            class="gradientBackground"
            :style="`background-image: linear-gradient(90deg${this.getLinearGradientStyle()});`"
          ></div>
          <!-- 循环展示所有的渐变颜色节点 -->
          <div
            :class="{
              gradientSliderSliderNode: true,
              gradientSliderSliderNodeSelect: index === selectIndex,
            }"
            v-for="(item, index) in value"
            :key="index"
            :style="`left:${item.position}%;background:${item.color};`"
            @mousedown="dragSliderNode($event, item, index)"
          >
            <div
              class="gradientSliderSliderNodeBottom"
              :style="`background:${item.color};`"
            ></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";

export default {
  name: "tsbhEditGradientPopup",
  model: {
    prop: "value",
    event: "change",
  },
  props: {
    value: {
      type: Array,
      default: () => {
        return [
          { color: "rgb(0,0,0)", position: 0, transparent: 100 },
          { color: "rgb(255,255,255)", position: 100, transparent: 100 },
        ];
      },
    },
  },
  data() {
    return {
      svgConfig,
      selectIndex: 0,
    };
  },
  methods: {
    currentColorChange(val) {
      this.$emit("change", this.value);
    },
    transparentChange() {
      this.$emit("change", this.value);
    },
    positionChange() {
      this.$emit("change", this.value);
    },
    addSliderNode() {
      //添加颜色节点
      let returnList = JSON.parse(JSON.stringify(this.value));
      let copySortList = JSON.parse(JSON.stringify(this.value));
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
      this.$emit("change", returnList);
    },
    removeSliderNode() {
      //删除颜色节点
      if (this.value.length <= 2) {
        console.log("渐变色最少由两个节点组成");
        return;
      }
      const removeItem = this.value[this.selectIndex];
      if (removeItem.position === 0 || removeItem.position === 100) {
        //首尾节点特殊处理
        let copySortList = JSON.parse(JSON.stringify(this.value));
        copySortList.splice(this.selectIndex, 1); //删除
        copySortList.sort((a, b) => {
          //按定位位置排序
          return a.position - b.position;
        });
        if (removeItem.position === 0) {
          //因为首尾颜色被删除，所有把最相近的节点补充过去
          copySortList[0].position = 0;
        }
        if (removeItem.position === 100) {
          copySortList[copySortList.length - 1].position = 100;
        }
        this.$emit("change", copySortList);
      } else {
        let returnList = JSON.parse(JSON.stringify(this.value));
        returnList.splice(this.selectIndex, 1);
        this.$emit("change", returnList);
      }
      if (!this.value[this.selectIndex]) {
        //如果删除后选中下标超出节点列表则选中下标为0的节点
        this.selectIndex = 0;
      }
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
    dragSliderNode(event, item, index) {
      this.selectIndex = index;
      this.$emit("changeIndex", index);
      if (item.position === 0 || item.position === 100) {
        if (
          this.value.filter((v) => v.position === item.position).length <= 1
        ) {
          console.log("头尾节点禁止拖动");
          return;
        }
      }
      document.addEventListener("mousemove", this.moveSliderNode);
      document.addEventListener("mouseup", this.clearDragSliderNodeEvent);
    },
    moveSliderNode(e) {
      const slideWidth = this.$refs.gradientEditSlider.clientWidth;
      const clientX = this.$refs.gradientEditSlider.getBoundingClientRect().x;
      let slideX = e.clientX - clientX;
      if (slideX < 0) slideX = 0;
      if (slideX > slideWidth) slideX = slideWidth;
      const slideLeft = Math.ceil((slideX / slideWidth) * 100);
      let returnList = JSON.parse(JSON.stringify(this.value));
      returnList[this.selectIndex].position = slideLeft;
      this.$emit("change", returnList);
    },
    clearDragSliderNodeEvent() {
      document.removeEventListener("mousemove", this.moveSliderNode);
      document.removeEventListener("mouseup", this.clearDragSliderNodeEvent);
    },
    getTransparentBackground() {
      return `data:image/svg+xml;base64,${window.btoa(
        this.svgConfig.transparentBackground
      )}`;
    },
    getLinearGradientStyle() {
      //拼接渐变style字符串
      let linearGradient = ``;
      let copySortList = JSON.parse(JSON.stringify(this.value));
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
      if (!item.color.includes("rgb")) {
        item.color = this.hex2rgb(item.color);
      }
      return item.color
        .replace("rgb", "rgba")
        .replace(")", "," + item.transparent / 100 + ")");
    },
    hex2rgb(hex) {
      let str = `${parseInt("0x" + hex.slice(1, 3))},${parseInt(
        "0x" + hex.slice(3, 5)
      )},${parseInt("0x" + hex.slice(5, 7))}`;
      return `rgb(${str})`;
    },
  },
};
</script>

<style lang="scss" scoped>
.gradientSliderPopupContainer {
  // padding-left: 10px;
  // width: 200px;
  width: 100%;
  .gradientSliderSlider {
    .gradientSliderSliderRow {
      margin-bottom: 12px;
      display: flex;
      align-items: center;
      &:last-child {
        margin-bottom: 0;
      }
      .gradientEditSliderContainer {
        height: 18px;
        margin-right: 8px;
        background-size: 12px;
        border: 1px solid #727272;
        position: relative;
        user-select: none;
        flex: 1;
        .gradientBackground {
          width: 100%;
          height: 100%;
        }
        .gradientSliderSliderNode {
          width: 8px;
          height: 22px;
          border: solid 1px #000;
          position: absolute;
          left: 0;
          top: -4px;
          border-bottom: 0;
          transform: translateX(-50%);
          background: #fff;
          cursor: pointer;
          .gradientSliderSliderNodeBottom {
            background: #fff;
            width: 7px;
            height: 7px;
            transform: translateY(50%) translateX(-50%) rotate(45deg);
            position: absolute;
            left: 50%;
            bottom: 0;
            box-sizing: border-box;
            border-bottom: solid 1px #000;
            border-right: solid 1px #000;
          }
        }
        .gradientSliderSliderNodeSelect {
          border-color: #c00002;
          border-width: 2px;
          .gradientSliderSliderNodeBottom {
            border-color: #c00002;
            border-width: 2px;
          }
        }
      }
      .gradientEditSlideritemColor {
        width: 32px;
        height: 32px;
        margin-left: 4px;
        margin-right: 24px;
        position: relative;
        cursor: pointer;
      }
      .transparentItemSlider {
        flex: 1;
        margin-right: 10px;
      }
      .transparentItemSliderInput {
        width: 70px;
        height: 30px;
      }
      .transparentItemSliderPosition {
        width: 95px;
        height: 30px;
        margin-right: 20px;
      }
      .transparentItemSliderLight {
        width: 84px;
        margin-right: 11px;
      }
      .transparentItemSliderLightInput {
        width: 70px;
        height: 24px;
      }
      .gradientEditSliderBtn {
        width: 30px;
        height: 30px;
        padding-left: 10px;
        cursor: pointer;
        user-select: none;
      }
    }
  }
}
</style>