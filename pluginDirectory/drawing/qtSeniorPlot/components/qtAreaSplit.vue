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
          <span>原始形状</span>
        </div>
        <div class="qt-panel-position-plot-group">
          <tsbhCheckbox v-model="ifSave" label="保留"/>
        </div>
      </div>
      <div class="qt-panel-position-btn">
        <button @click="onAreaSplitClick">分割区域</button>
      </div>
    </div>
  </div>
</template>

<script>
import qtInfoComponent from "./qtInfoComponent.vue";
import svgConfig from "@p/svgConfig";

export default {
  name: "qtAreaSplit",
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
        return ["选择一个区域面和多条线段，使用这些线段，将该区域面分割为若干个独立区域。"];
      },
    },
  },
  data() {
    return {
      svgConfig,
      controlVal: 2,
      ifSave: false,
    };
  },
  watch: {},
  methods: {
    onAreaSplitClick() {
      let _this = this;
      // try {
        if (QTMap.QTAdvancedMapUtils.areaSplitUtils && QTMap.QTAdvancedMapUtils.areaSplitUtils.create) {
          QTMap.QTAdvancedMapUtils.areaSplitUtils.keep = this.ifSave;
          QTMap.QTAdvancedMapUtils.areaSplitUtils.create(res => {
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
  }
}
::v-deep .tsbhCheckbox .tsbhCheckboxInput .tsbhCheckboxInputSelect {
  font-size: 0px;
}
</style>