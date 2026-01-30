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
      <div class="qt-panel-position-plot qt-panel-position-relation">
        <div class="qt-panel-position-plot-label">
          <span>原始线段</span>
        </div>
        <div class="qt-panel-position-plot-group">
          <tsbhCheckbox v-model="ifKeep" label="保留"/>
        </div>
      </div>
      <div class="qt-panel-position-plot">
        <div class="qt-tools-panel">
          <div v-for="(t,i) in toolList" :key="i" class="qt-tools-panel-content" @click="onShapeCombinationClick(t)">
            <div class="qt-tools-panel-content-icon"
                 v-html="t.icon"
                 :style="{ backgroundColor: !t.icon ? '#0D5DA4' : '' }"
            ></div>
            <span class="qt-tools-panel-content-label">{{ t.label }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import qtInfoComponent from "./qtInfoComponent.vue";
import svgConfig from "@p/svgConfig";

export default {
  name: "qtShapeCombination",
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
        return ["将选择的多个区域进行联、减、交、差集的组合。"];
      },
    },
  },
  data() {
    return {
      svgConfig,
      controlVal: 2,
      ifKeep: false,
      toolList: [
        {label: "联集", icon: svgConfig.qtShapeCombination1Svg, key: 1},
        {label: "减集", icon: svgConfig.qtShapeCombination2Svg, key: 2},
        {label: "交集", icon: svgConfig.qtShapeCombination3Svg, key: 3},
        {label: "差集", icon: svgConfig.qtShapeCombination4Svg, key: 4},
      ]
    };
  },
  watch: {},
  methods: {
    onShapeCombinationClick(t) {
      let _this = this;
      // try {
        if (QTMap.QTAdvancedMapUtils.shapeCombinationUtils && QTMap.QTAdvancedMapUtils.shapeCombinationUtils.create) {
          QTMap.QTAdvancedMapUtils.shapeCombinationUtils.keep = this.ifKeep;
          QTMap.QTAdvancedMapUtils.shapeCombinationUtils.type = t.key || 1;
          QTMap.QTAdvancedMapUtils.shapeCombinationUtils.create(function (res) {
            if (res.code === 1) {
              _this.$message.success(_this.label + "成功");
            } else {
              _this.$message.error(res.msg);
            }
          }, {keep: this.ifKeep});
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

    .qt-panel-position-relation {
      display: flex;
      flex: 1;

      .tsbhCheckbox {
        width: 100px;
        align-items: center;
        height: 100%;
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

      .qt-tools-panel {
        display: flex;

        .qt-tools-panel-content:hover {
          background-color: rgba(117, 117, 117, 0.5);
        }

        .qt-tools-panel-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 4px 12px;
          margin-right: 10px;
          border: 1px solid #000000;
          box-sizing: border-box;
          border-radius: 5px;
          background-color: #e6e6e6;
          cursor: pointer;
          margin-top: 20px;

          .qt-tools-panel-content-icon {
            width: 22px;
            height: 22px;
          }

          .qt-tools-panel-content-label {
            font-size: 12px;
            color: #0b0b0b;
            font-family: 微软雅黑;
            line-height: 18px;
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