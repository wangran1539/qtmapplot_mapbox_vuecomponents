<template>
  <div class="systemTimeWrapper">
    <lrLineTitle :baseUrl="baseUrl" class="systemTimeTitle"
      >速度控制</lrLineTitle
    >
    <div class="controlFun">
      <div
        :class="{ timeAdvance: true, timeAdvanceActive: systemFlowDirection }"
        @click="systemFlowDirection = true"
      >
        <template v-if="systemFlowDirection">
          <div class="controlIcon" v-html="svgConfig.timeRewindsAfter"></div>
          <span>向前中</span>
        </template>
        <template v-else>
          <div class="controlIcon" v-html="svgConfig.timeRewindsBefore"></div>
          <span>向前</span>
        </template>
      </div>
      <!-- <div class="controlMain">
            <div class="controlSelect">
                {{ controlValue }}
                <i class="el-icon-arrow-down" style="float:right;line-height:30px;margin-right:10px" v-show="!isControl"></i>
                <i class="el-icon-arrow-up" style="float:right;line-height:30px;margin-right:10px" v-show="isControl"></i>
            </div>
            <div class="controloption" v-show="isControl">
                <div class="controlItem" v-for="(item,index) in systemFlowRate" :key="index">
                    {{ item }} 
                </div>
            </div>
        </div> -->
      <qtSelect
        class="systemFlowRateSelect"
        v-model="systemFlowRate"
        :selectList="systemFlowRateList"
      />
      <div
        :class="{ timeAdvance: true, timeAdvanceActive: !systemFlowDirection }"
        @click="systemFlowDirection = false"
      >
        <template v-if="systemFlowDirection">
          <div
            class="controlIcon"
            v-html="svgConfig.timeAcceleratesBefore"
          ></div>
          <span>向后</span>
        </template>
        <template v-else>
          <div
            class="controlIcon"
            v-html="svgConfig.timeAcceleratesAfter"
          ></div>
          <span>向后中</span>
        </template>
      </div>
    </div>
    <div class="stopAndstart">
      <div class="stopControl" @click="stopControl = !stopControl">
        <div
          class="controlIcon"
          v-html="
            stopControl ? svgConfig.systemTimeStart : svgConfig.systemTimeStop
          "
        ></div>
      </div>
    </div>
    <lrLineTitle :baseUrl="baseUrl" class="systemTimeTitle"
      >系统时间</lrLineTitle
    >
    <div class="timeLine">
      <div class="timeLineText">{{ timeLine }}</div>
      <div class="returnNow" @click="backToLocalTime">
        <div class="controlIcon" v-html="svgConfig.systemTimeDial"></div>
        回到当前时间
      </div>
    </div>
    <div class="showTimeLineBtn">
      <el-switch
        v-model="showTimeLineControl"
        @change="showTimeLineControlChange"
        active-color="#13ce66"
        inactive-color="#C1C1C1"
        style="margin-top: 4px"
      ></el-switch>
      <span @click="changeTime">开启时间显示框</span>
    </div>
    <div class="systemTimeTail"></div>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import lrLineTitle from "./lrLineTitle.vue";

export default {
  props: ["baseUrl", "http"],
  components: { lrLineTitle },
  data() {
    return {
      svgConfig,
      systemFlowRateList: [
        {
          label: "6月/秒",
          value: 15552000000,
        },
        {
          label: "1月/秒",
          value: 2592000000,
        },
        {
          label: "1周/秒",
          value: 604800000,
        },
        {
          label: "1天/秒",
          value: 86400000,
        },
        {
          label: "6小时/秒",
          value: 21600000,
        },
        {
          label: "1小时/秒",
          value: 3600000,
        },
        {
          label: "10分钟/秒",
          value: 600000,
        },
        {
          label: "1分钟/秒",
          value: 60000,
        },
        {
          label: "10秒/秒",
          value: 10000,
        },
        {
          label: "1秒/秒",
          value: 1000,
        },
      ],
      systemFlowRate: 1000,
      systemFlowDirection: true, //true 向前 false 向后
      showTimeLineControl: false,
      stopControl: false, //false 继续 true 暂停
      timeLine: "",
      timeInterval: null,
      // isControl:false,
    };
  },
  created() {
    this.changeTime();
  },
  watch: {
    timeLine(value) {
      this.$emit("timeChange", value);
    },
  },
  beforeDestroy() {
    if (this.timeInterval) clearInterval(this.timeInterval);
  },
  methods: {
    changeTime() {
      this.backToLocalTime();
      this.timeInterval = setInterval(() => {
        if (!this.stopControl) {
          let timestamp;
          if (this.systemFlowDirection) {
            timestamp = new Date(this.timeLine).getTime() + this.systemFlowRate;
          } else {
            timestamp = new Date(this.timeLine).getTime() - this.systemFlowRate;
          }
          this.timeLine = this.dateToTimeLine(new Date(timestamp));
        }
      }, 1000);
    },
    backToLocalTime() {
      let localTime = new Date();
      this.timeLine = this.dateToTimeLine(localTime);
    },
    dateToTimeLine(date) {
      let timeLine = `${date.getFullYear()}/${
        date.getMonth() + 1
      }/${date.getDate()}  ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`;
      return timeLine;
    },
    showTimeLineControlChange(val) {
      this.$emit("showTimeLineControlChange", this.showTimeLineControl);
    },
  },
};
</script>

<style lang="scss" scoped>
.systemTimeWrapper {
  top: 500px;
  width: 395px;
  font-size: 20px;
  height: 274px;
  background: #f3f7f9;
  padding: 20px 10px 16px 10px;
  border-radius: 8px;
  box-shadow: 0 3px 20px rgb(0 0 0 / 22%);
  //   transform: translateY(calc(-50% + 10px));
  .systemTimeTitle {
    margin-bottom: 12px;
  }
  .controlFun {
    display: flex;
    justify-content: center;
    grid-gap: 10px;

    .controlMain {
      .controlSelect {
        border: 1px solid #d4d5d5;
        background-color: #fff;
        width: 100px;
        height: 30px;
        line-height: 30px;
        padding-left: 10px;
        border-radius: 5px;
      }
      .controloption {
        position: fixed;
        margin-top: -300px;
        background-color: #ebf1f5;
        border: 1px solid #cbd2d8;
        width: 100px;
        padding-left: 5px;
        padding-right: 5px;
        border-radius: 5px;
        margin-left: 20px;
        &:hover {
          background: #8bdc6d;
          cursor: pointer;
        }
        .controlItem {
          margin-bottom: 5px;
          margin-top: 5px;
          padding-left: 2px;
          &:hover {
            background-color: #c0def9;
          }
        }
      }
    }
    .flowRate {
      width: 100px;
      height: 20px;
      border: 1px solid #fff;
      &:hover {
        cursor: pointer;
      }
    }
    .systemFlowRateSelect {
      width: 160px;
    }
    .timeAdvance {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 103px;
      height: 35px;
      line-height: 30px;
      border: 1px solid #cbd2d8;
      background-color: #d3d7d9;
      border-radius: 6px;
      background-image: linear-gradient(to bottom, #e2e6e8, #d1d6d8);
      cursor: pointer;
      .controlIcon {
        width: 24px;
        height: 24px;
        margin-right: 10px;
      }
    }
    .timeAdvanceActive {
      background: linear-gradient(to top, #8ddd70, #aef0a3);
    }
  }
  .stopAndstart {
    display: flex;
    justify-content: center;
    margin-bottom: 20px;
    margin-top: 20px;
    .stopControl {
      display: flex;
      padding-top: 4px;
      justify-content: center;
      align-items: center;
      border: 1px solid #4f8ccc;
      width: 67px;
      height: 28px;
      border-radius: 8px;
      background-image: linear-gradient(to bottom, #6d9fce, #2a80cd);
      color: #fff;
      cursor: pointer;
      .controlIcon {
        width: 20px;
      }
    }
  }
  .timeLine {
    display: flex;
    justify-content: space-around;
    margin-top: 20px;
    .timeLineText {
      font-family: "arial";
    }
    .returnNow {
      display: flex;
      color: #5f7e8e;
      align-items: center;
      height: 24px;
      line-height: 24px;
      cursor: pointer;
      .controlIcon {
        width: 24px;
        height: 24px;
        margin-right: 6px;
      }
    }
  }
  .showTimeLineBtn {
    display: flex;
    justify-content: center;
    grid-gap: 10px;
    margin-top: 20px;
    margin-bottom: 20px;
  }
  .systemTimeTail {
    width: 20px;
    height: 20px;
    position: absolute;
    right: -10px;
    top: 50%;
    background: #f3f7f9;
    transform: rotate(45deg);
  }
}
</style>