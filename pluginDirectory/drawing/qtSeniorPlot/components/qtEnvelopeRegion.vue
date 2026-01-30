<template>
  <div class="qt-panel">
    <div class="qt-panel-title">
      <div
        class="qt-panel-title-icon"
        v-html="icon"
        :style="{ backgroundColor: !icon ? '#0D5DA4' : '' }"
      ></div>
      <span class="qt-panel-title-label">{{ label }}</span>
      <qtInfoComponent
      :infoList="descInfoArr"
      class="qt-panel-desc"
    ></qtInfoComponent>
    </div>
    <div class="qt-panel-position">
      <div class="qt-panel-position-item qt-panel-position-plot">
        <div class="qt-panel-position-plot-label">
          <span>文字注记</span>
        </div>
        <div class="qt-panel-position-plot-group">
          <tsbhTextInput
            class="tsbhTextInput"
            v-model="textVal"
            clearable
          ></tsbhTextInput>
        </div>
      </div>
      <div class="qt-panel-position-item qt-panel-position-plot">
        <div class="qt-panel-position-plot-label">
          <span>能力距离</span>
        </div>
        <div class="qt-panel-position-plot-group">
          <tsbhNumberInput
            class="tsbhNumberInput"
            v-model="radiusVal"
            :minNum="0"
            :maxNum="10000"
          />
        </div>
      </div>
      <div class="qt-panel-position-item qt-panel-position-plot">
        <div class="qt-panel-position-plot-label">
          <span>包络形式</span>
        </div>
        <div class="qt-panel-position-plot-group">
          <qtSelectImg
            class="tsbhNumberInput"
            v-model="capacityRangeTypeVal"
            :selectList="capacityRangeTypeSelectList"
            @change="onCapacityRangeTypeChange"
          />
        </div>
      </div>

      <div class="qt-panel-position-item qt-panel-position-plot">
        <div class="qt-panel-position-plot-label">
          <span>标绘组件</span>
        </div>
        <div class="qt-panel-position-plot-group">
          <div class="qt-panel-position-plot-group-item">
            <tsbhCheckbox v-model="outlineCheckVal" label="包络线" />
            <tsbhCheckbox v-model="radiuslineCheckVal" label="半径线" />
            <tsbhCheckbox v-model="textCheckVal" label="文字注记" />
          </div>
          <div class="qt-panel-position-plot-group-item">
            <tsbhCheckbox v-model="liningCheckVal" label="包络线衬色" />
            <tsbhCheckbox v-model="fillCheckVal" label="填色" />
          </div>
        </div>
      </div>

      <!-- <div class="qt-panel-position-item qt-panel-position-labelstyle">
        <div class="qt-panel-position-labelstyle-label">
          <span>标号样式</span>
        </div>
        <div
          class="qt-panel-position-labelstyle-select"
          v-html="labelStyleVal"
        ></div>
      </div> -->

      <div class="qt-panel-position-btn">
        <button @click="checkToBh">{{ btnItem }}</button>
        <button @click="removeAll">清除包络</button>
      </div>
    </div>
  </div>
</template>

<script>
import qtInfoComponent from "./qtInfoComponent.vue";

// let createRangeObjList = [];
// let interaction = undefined;
// let changeObj = undefined;
import svgConfig from "@p/svgConfig";

export default {
  name: "qtEnvelopeRegion",
  components: {
    qtInfoComponent,
  },
  props: {
    http: null,
    baseUrl: null,
    icon: {
      type: String,
      default: () => {
        return "";
      },
    },
    label: {
      type: String,
      default: () => {
        return "";
      },
    },
    descInfoArr: {
      type: Array,
      default: () => {
        return [
          "分别以多个标号为中心，将按照设定距离绘制的圆形合并为包络区域，并可进一步提取局部包络线。距离单位：千米。",
        ];
      },
    },
  },
  data() {
    return {
      svgConfig,
      // 标号样式
      labelStyleVal: svgConfig.actionPath,
      capacityRangeTypeVal: 1,
      capacityRangeTypeSelectList: [
        { label: "完整包络范围", value: 1 },
        { label: "局部包络线", value: 2 },
      ],
      textVal: "",
      radiusVal: 1000,
      // 标绘组件
      outlineCheckVal: true,
      radiuslineCheckVal: false,
      textCheckVal: false,
      liningCheckVal: false,
      fillCheckVal: false,
      btnItem: "标绘包络",
    };
  },
  watch: {},
  methods: {
    onCapacityRangeTypeChange(e) {
      // console.log(e, this.capacityRangeTypeVal);
    },
    // 清除标绘
    removeAll() {
      QTMap.QTAdvancedMapUtils.envelopeRegionUtils.remove();
      // if (createRangeObjList && createRangeObjList.length) {
      //   createRangeObjList.forEach((item) => {
      //     if (item && item.remove) {
      //       item.remove();
      //     }
      //   });
      //   createRangeObjList = [];
      // }
    },
    checkToBh() {
      if (this.capacityRangeTypeVal === 2) {
        if (this.btnItem === "标绘包络") {
          this.addEnvelopeArea();
          this.btnItem = "截取包络";
        } else {
          this.btnItem = "标绘包络";
          QTMap.QTAdvancedMapUtils.envelopeRegionUtils.stop();
        }
      } else {
        this.addEnvelopeArea();
      }
    },
    addEnvelopeArea() {
      let _this = this;
      // try {
        if (QTMap.QTAdvancedMapUtils.envelopeRegionUtils && QTMap.QTAdvancedMapUtils.envelopeRegionUtils.create) {
          let options = {
            type: this.capacityRangeTypeVal === 1 ? 0 : 1,
            distance: this.radiusVal,
            ifEnvelopeLine: this.outlineCheckVal,
            ifEnvelopeSerifLine: this.radiuslineCheckVal,
            ifRadiusLine: this.textCheckVal,
            ifFillColor: this.liningCheckVal,
            ifLabel: this.fillCheckVal,
          };
          if (this.fillCheckVal) {
            options.label = this.textVal;
          }
          QTMap.QTAdvancedMapUtils.envelopeRegionUtils.options = options;
          QTMap.QTAdvancedMapUtils.envelopeRegionUtils.create(function (res) {
            // console.log(res)
            if (res.code === 1) {
              _this.$message.success(_this.label + "成功");
            } else {
              _this.$message.error(res.msg);
            }
          });
        } else {
          this.$message.error(this.label + "工具加载失败");
        }
      // } catch (e) {
      //   this.$message.error("高级工具加载异常，检查功能引用");
      // }
    },
  },
};
</script>

<style lang="scss" scoped>
.qt-panel {
  display: flex;
  flex-direction: column;
  margin: 0 auto;
  margin-top: 30px;
  .tsbhTextInput {
    height: 32px;
    flex: 1;

    :deep input {
      box-sizing: border-box;
      border: solid 1px #747474;
      border-radius: 6px;
    }
  }
  .tsbhNumberInput {
    height: 32px;
    flex: 1;

    :deep input {
      border-radius: 6px;
    }
  }

  .qt-panel-title {
    display: flex;
      transform: translate(-30%,-10px);
      width: fit-content;
      align-items: center;
      .qt-panel-title-icon {
      width: 22px;
      height: 22px;
    }

    .qt-panel-title-label {
      padding-left: 5px;
      line-height: 26px;
      font-family: 微软雅黑;
      font-size: 16px;
      color: rgb(13, 93, 164);
    }
  }

  .qt-panel-desc {
   margin-left: 10px;
  }

  .qt-panel-position {
    display: flex;
    flex-direction: column;

    .qt-panel-position-item {
      margin-top: 10px;
      display: flex;
      flex: 1;
      justify-content: flex-start;
      // height: 32px;
    }

    .qt-panel-position-distance {
      justify-content: space-between;
    }

    .qt-panel-label {
      line-height: 30px;
    }

    .qt-panel-btn {
      width: 128px;
      height: 32px;
      border-radius: 4px;
      border: 1px solid;
      cursor: pointer;
      background-color: #80808021;
    }

    .qt-panel-btn:hover {
      background: rgba(128, 128, 128, 0.3);
    }

    .qt-panel-position-btn {
      display: flex;
      justify-content: space-around;
      margin-top: 18px;

      button:hover {
        background: rgba(128, 128, 128, 0.3);
      }

      button {
        width: 96px;
        height: 32px;
        border-radius: 4px;
        border: 1px solid;
        cursor: pointer;
        background-color: #80808021;
      }
    }

    .qt-panel-position-plot {
      line-height: 32px;

      .qt-panel-position-plot-label {
        span {
          margin-right: 12px;
          font-size: 15px;
        }
      }

      .qt-panel-position-plot-group {
        display: flex;
        flex-direction: row;
        // width: calc(100% - 70px);
        flex: 1;

        .qt-panel-position-plot-group-item {
          display: flex;
          flex-direction: column;
          width: 50%;

          .tsbhCheckbox {
            line-height: 32px;
            height: 32px;
          }
        }
      }
    }

    .qt-panel-position-labelstyle {
      height: 100%;

      .qt-panel-position-labelstyle-label {
        span {
          margin-right: 5px;
          font-size: 15px;
        }
      }

      .qt-panel-position-labelstyle-select {
        width: 100px;
        height: 100px;
        background-color: #ffffff;
        border: 1px solid #000000;
        border-radius: 4px;
        cursor: pointer;
      }
    }
  }
}
::v-deep .tsbhCheckbox .tsbhCheckboxInput .tsbhCheckboxInputSelect {
  font-size: 0px;
}
</style>