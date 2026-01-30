<!-- 地图层级管理 -->
<template>
  <div class="qtLevelManagement">
    <!-- <div class="qtLevelManagement-head">
      <span>{{ title }}</span>
    </div> -->
    <div class="qtLevelManagement-body" v-stopdrag>
      <div class="qtLevelManagement-contnet">
        <div class="contentLeft">
          <qtTextInput
            class="inputLabel"
            v-for="(item, index) in data"
            :key="index + '5555'"
            v-model="item.name"
            :step="0.1"
            :id="'inputLabel' + index"
          />
        </div>
        <div class="contentRight">
          <qtNumberInput
            class="inputValue"
            v-for="(item, index) in data"
            :key="index + '5555'"
            v-model="item.startValue"
            :step="0.1"
            :id="'inputValue' + index"
          />
          <qtNumberInput
            v-if="data.length !== 0"
            class="inputValue"
            v-model="data[data.length - 1].endValue"
            :step="0.1"
            :id="'inputValue' + data.length"
          />
        </div>
        <div class="control">
          <div
            class="controlItem"
            v-for="(item, index) in data"
            :key="index + '444'"
          >
            <div @click="addLevel(index)">+</div>
            <div @click="removeLevel(index)">-</div>
          </div>
        </div>
      </div>
      <div class="button">
        <div class="btn" @click="confirm">确定</div>
        <div class="btn" @click="cancel">取消</div>
      </div>
    </div>
  </div>
</template>
  <script>
export default {
  props: {
    title: {
      type: String,
      default: "地图层级管理",
    },
    // visble: {
    //   type: Boolean,
    //   default: true,
    // },
    levelList: {
      type: Array,
      default: function () {
        return [
          {
            name: "全球视野层级",
            startValue: 0,
            endValue: 5.6,
          },
          {
            name: "国家周边层级",
            startValue: 5.6,
            endValue: 8.9,
          },
          {
            name: "重要方向层级",
            startValue: 8.9,
            endValue: 12.7,
          },
          {
            name: "局部区域层级",
            startValue: 12.7,
            endValue: 18,
          },
        ];
      },
    },
  },
  data() {
    return {
      data: JSON.parse(JSON.stringify(this.levelList)),
    };
  },
  created() {},
  //   watch: {
  //     levelList(val) {
  //       if (val) {
  //         this.data = JSON.parse(JSON.stringify(val));
  //       }
  //     },
  //   },
  methods: {
    // focus(index, value) {
    //   document.getElementById(value + index).focus();
    // },
    confirm() {
      this.$emit("confirm", this.data);
      //   this.visble = false;
    },
    cancel() {
      this.$emit("cancel");
    },
    removeLevel(index) {
      if (this.data.length == 1) {
        return;
      }
      if (index === 0) {
        this.data[index + 1].startValue = 0;
      } else if (index === this.data.length - 1) {
        this.data[index - 1].endValue = 18;
      }
      this.data.splice(index, 1);
    },
    addLevel(index) {
      let endValue = "";
      if (index == this.data.length - 1) {
        endValue = 18;
      } else {
        endValue = JSON.parse(JSON.stringify(this.data[index + 1].startValue));
      }
      this.data.splice(index + 1, 0, {
        name: "未命名",
        startValue: 0,
        endValue,
      });
    },
  },
};
</script>
  <style lang="scss" scoped>
.qtLevelManagement {
  .qtLevelManagement-head {
    width: 100%;
    height: 25px;
    background-color: #284977;
    padding: 4px 30px;
    color: #fff;
    line-height: 25px;
    font-size: 14px;

    span {
      padding-left: 5px;
    }
  }

  .qtLevelManagement-body {
    width: calc(100% - 20px);
    // height: calc(100% - 45px);
    background-color: #f3f3f3;
    padding: 10px;
    .qtLevelManagement-contnet {
      width: 100%;
      // height: calc(100% - 40px);
      display: flex;
      justify-content: space-between;
      // overflow: auto;
      margin-bottom: 40px;

      .contentLeft {
        width: 120px;
        padding: 17px 0;
        box-sizing: border-box;

        .inputLabel {
          display: flex;
          height: 32px;
          justify-content: center;
          align-items: center;
          width: 100%;
          margin: 10px 0;
        }
      }
      .contentRight {
        width: 90px;
        box-sizing: border-box;

        .inputValue {
          display: flex;
          height: 32px;
          justify-content: center;
          align-items: center;
          width: 100%;
          margin: 10px 0;
        }
      }
      .control {
        width: 60px;
        padding: 17px 0;
        box-sizing: border-box;

        .controlItem {
          width: 100%;
          height: 32px;
          display: flex;
          justify-content: space-around;
          align-items: center;
          margin: 10px 0;
          cursor: pointer;
          div {
            width: 20px;
            height: 20px;
            border: 1px solid #000;
            border-radius: 50%;
            // text-align: center;
            line-height: 20px;
            display: flex;
            justify-content: center;
            // align-items: center;
          }
        }
      }
    }
    .button {
      width: 100%;
      height: 40px;
      display: flex;
      justify-content: space-around;
      align-items: center;
      position: absolute;
      bottom: 10px;
      left: 0;

      .btn {
        background: #e6e6e6;
        width: 90px;
        height: 32px;
        border: 1px solid rgba(0, 0, 0, 0.8);
        border-radius: 4px;
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
      }
    }
  }

  // ::-webkit-scrollbar {
  //   width: 0px;
  //   //    height: 12px;
  // }
  // ::-webkit-scrollbar-track-piece {
  //   background-color: transparent;
  //   -webkit-border-radius: 2px;
  // }
  // ::-webkit-scrollbar-thumb:vertical {
  //   height: 12px;
  //   background: transparent;
  //   -webkit-border-radius: 2px;
  // }
  // ::-webkit-scrollbar-thumb:horizontal {
  //   //   background: #bdbdbd;
  //   background: transparent;
  //   -webkit-border-radius: 2px;
  // }
}
</style>