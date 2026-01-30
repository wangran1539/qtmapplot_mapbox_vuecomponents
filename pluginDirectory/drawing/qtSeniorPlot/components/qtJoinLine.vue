<template>
  <div class="qt-panel">
    <div class="qt-panel-title">
      <div
          class="qt-panel-title-icon"
          v-html="icon"
          :style="{ backgroundColor: !icon ? '#0D5DA4' : '' }"
      ></div>
      <span class="qt-panel-title-label">{{ label }}</span>
    <qtInfoComponent :infoList="descInfoArr" class="qt-panel-desc"></qtInfoComponent>
    </div>
    <div class="qt-panel-position">
      <div class="qt-panel-position-item qt-panel-position-plot">
        <div class="qt-panel-position-plot-label">
          <span>边界提取（可选）</span>
        </div>
      </div>
      <div class="qt-panel-position-item qt-panel-position-plot">
        <div class="qt-panel-position-btn" style="margin-top: 0px;margin-left: 20px;width: calc(70%);padding-right: 6px;">
          <button style="width: 100%" @click="onGeoClick">提取地理边界（可多选）</button>
        </div>
      </div>
      <div
          class="qt-panel-position-item qt-panel-position-plot qt-panel-position-relation"
      >
        <div class="qt-panel-position-plot-label">
          <span>原始线段</span>
        </div>
        <div class="qt-panel-position-plot-group">
          <tsbhCheckbox v-model="ifKeep" label="保留"/>
        </div>
      </div>
      <div class="qt-panel-position-btn">
        <button @click="onJoinLineClick">连接线段</button>
      </div>
    </div>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import qtInfoComponent from "./qtInfoComponent.vue";

export default {
  name: "qtJoinLine",
  components: {
    qtInfoComponent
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
        return ["连接选取的多个非闭合线段。"];
      },
    },
  },
  data() {
    return {
      svgConfig,
      controlVal: 2,
      capacityRangeTypeVal: 1,
      capacityRangeTypeSelectList: [
        {label: "合并就近端点", value: 1},
        {label: "连接就近端点", value: 2},
      ],
      ifKeep: false,
    };
  },
  watch: {},
  methods: {
    // 地理边界提取
    onGeoClick(t) {
      let _this = this;
      // try {
        if (QTMap.QTAdvancedMapUtils.geoBoundaryUtils && QTMap.QTAdvancedMapUtils.geoBoundaryUtils.create) {
          QTMap.QTAdvancedMapUtils.geoBoundaryUtils.create(function (res) {
            if (res.code === 1) {
              _this.$message.info(res.msg);
            } else {
              _this.$message.error(res.msg);
            }
          });
        } else {
          this.$message.error("地理边界提取工具加载失败");
        }
      // } catch (e) {
      //   this.$message.error("高级工具加载异常，检查功能引用");
      // }
    },
    onJoinLineClick() {
      let _this = this;
      // try {
        if (QTMap.QTAdvancedMapUtils.geoBoundaryUtils && QTMap.QTAdvancedMapUtils.geoBoundaryUtils.stop) {
          QTMap.QTAdvancedMapUtils.geoBoundaryUtils.stop()
        }
        if (QTMap.QTAdvancedMapUtils.joinLineUtils && QTMap.QTAdvancedMapUtils.joinLineUtils.create) {
          QTMap.QTAdvancedMapUtils.joinLineUtils.keep = this.ifKeep;
          QTMap.QTAdvancedMapUtils.joinLineUtils.create(function (res) {
            if (res.code === 1) {
              _this.$message.success(_this.label + "成功");
            } else {
              _this.$message.error(res.msg);
            }
          },{keep: this.ifKeep});
        } else {
          this.$message.error(this.label + "工具加载失败");
        }
      // } catch (e) {
      //   this.$message.error("高级工具加载异常，检查功能引用");
      // }
    }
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

  .qt-panel-position {
    display: flex;
    flex-direction: column;

    .qt-panel-position-relation {
      display: flex;
      flex: 1;

      .tsbhCheckbox {
        width: 100px;
        align-items: center;
        height: 100%;
      }

      .tsbhTextInput {
        height: 32px;
        width: 50%;

        :deep input {
          box-sizing: border-box;
          border: solid 1px #747474;
          border-radius: 6px;
        }
      }
    }

    .qt-panel-position-item {
      margin-top: 10px;
      display: flex;
      flex: 1;
      justify-content: flex-start;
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
  }
}
::v-deep .tsbhCheckbox .tsbhCheckboxInput .tsbhCheckboxInputSelect {
  font-size: 0px;
}
</style>