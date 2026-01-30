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
      <div class="qt-panel-position-item">
        <div class="qt-panel-position-plot-label">
          <span>边界提取（可选）</span>
        </div>
      </div>
      <div class="qt-panel-position-item qt-panel-position-plot">
        <div class="qt-panel-position-btn"
             style="margin-top: 0px;margin-left: 20px;width: calc(70%);padding-right: 6px;">
          <button style="width: 100%" @click="onGeoClick">提取地理边界（可多选）</button>
        </div>
      </div>
      <div class="qt-panel-position-item qt-panel-position-distance">
        <span class="qt-panel-label">能力距离设置</span>
      </div>
      <qtTable3
          class="qt-panel-capacity-setting-content-table"
          style="margin-top: 10px"
          :tableHead="capacityDistanceTableHeadVal"
          :tableData="capacityDistanceTableDataVal"
          editable
          addable
          ref="tableRef"
      />
      <qtSelectImg
          class="qt-panel-position-item"
          v-model="directionVal"
          label="绘制方向"
          :selectList="capacityRangeTypeSelectList"
      />
      <div class="qt-panel-position-item qt-panel-position-plot">
        <div class="qt-panel-position-plot-label">
          <span>标绘组件</span>
        </div>
        <div class="qt-panel-position-plot-group">
          <div class="qt-panel-position-plot-group-item">
            <tsbhCheckbox v-model="ifBufferLine" label="缓冲线"/>
            <tsbhCheckbox v-model="ifRadiusLine" label="半径线"/>
            <tsbhCheckbox v-model="ifLabel" label="文字注记"/>
          </div>
          <div class="qt-panel-position-plot-group-item">
            <tsbhCheckbox v-model="ifBufferSerifLineColor" label="缓冲线衬色"/>
            <tsbhCheckbox v-model="ifFillColor" label="填色"/>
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
        <button @click="checkToBh">标绘</button>
        <button @click="removeAll">清除缓冲区</button>
      </div>
    </div>
  </div>
</template>

<script>
let createRangeObjList = [];
import qtInfoComponent from "./qtInfoComponent.vue";
import svgConfig from "@p/svgConfig";

export default {
  name: "qtBuffer",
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
        return [
          "以非闭合线段或闭合线为基础，按照设定的缓冲距离，绘制缓冲区域。距离单位：千米。",
        ];
      },
    },
  },
  data() {
    return {
      svgConfig,
      capacityTypeVal: 1,
      capacityTypeSelectList: [
        {label: "打击能力", value: 1},
        {label: "探测能力", value: 2},
      ],
      capacityKeywordVal: "",
      searching: false,
      capacityDistanceTableHeadVal: [
        {key: "label", name: "文字注记", textAlign: "center", placeholder: "点击输入文字注记"},
        {
          key: "bufferDistance",
          name: "缓冲距离（公里）",
          type: "number",
          textAlign: "center",
          placeholder: "点击输入缓冲距离"
        },
      ],
      capacityDistanceTableDataVal: [],
      // 方向
      directionVal: 1,
      capacityRangeTypeSelectList: [
        {label: "正向", value: 1},
        {label: "反向", value: 0},
        {label: "双向", value: 2},
      ],
      // 标绘组件
      ifBufferLine: true,
      ifBufferSerifLineColor: false,
      ifRadiusLine: false,
      ifLabel: false,
      ifFillColor: false,
      // 标号样式
      labelStyleVal: svgConfig.actionPath,
      checkValData: [],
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
        this.$message.error(this.label + "工具加载失败");
      }
      // } catch (e) {
      //   this.$message.error("高级工具加载异常，检查功能引用");
      // }
    },
    // 清除标绘
    removeAll() {
      QTMap.QTAdvancedMapUtils.bufferUtils.remove();
    },
    // 标绘
    checkToBh() {
      let _this = this;
      // try {
      if (QTMap.QTAdvancedMapUtils.geoBoundaryUtils && QTMap.QTAdvancedMapUtils.geoBoundaryUtils.stop) {
        QTMap.QTAdvancedMapUtils.geoBoundaryUtils.stop()
      }
      if (QTMap.QTAdvancedMapUtils.bufferUtils && QTMap.QTAdvancedMapUtils.bufferUtils.create) {
        let options = {
          data: this.$refs.tableRef.getTableData(),
          direction: this.directionVal,
          ifBufferLine: this.ifBufferLine,
          ifBufferSerifLineColor: this.ifBufferSerifLineColor,
          ifRadiusLine: this.ifRadiusLine,
          ifFillColor: this.ifFillColor,
          ifLabel: this.ifLabel,
        }
        QTMap.QTAdvancedMapUtils.bufferUtils.options = options;
        QTMap.QTAdvancedMapUtils.bufferUtils.create(function (res) {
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
      height: 32px;
      line-height: 32px;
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
      height: 100%;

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

  .qt-panel-capacity-setting {
    position: absolute;
    z-index: 100;
    left: calc(100% + 20px);
    top: 60px;
    width: 90%;
    background-color: #f1f1f1;
    box-shadow: 0 0 10px #0000006b;

    .qt-panel-capacity-setting-title {
      background-color: rgb(40, 73, 119);
      height: 36px;
      padding-left: 10px;

      span {
        color: #ffffff;
        line-height: 36px;
        font-family: 微软雅黑;
        font-weight: bold;
        font-size: 14px;
      }
    }

    .qt-panel-capacity-setting-content {
      padding: 20px;

      .tsbhSelect {
        height: 32px;
      }

      .qtTextInput {
        height: 32px;
        width: calc(100% - 60px);
      }

      .qt-panel-capacity-setting-content-search {
        display: flex;
        margin-top: 10px;
        position: relative;

        span {
          width: 60px;
          text-align: right;
          margin-right: 5px;
          line-height: 30px;
        }

        .plotSearchInputBtn {
          position: absolute;
          right: 3px;
          top: 16px;
          width: 18px;
          height: 18px;
          transform: translateY(-50%);
          cursor: pointer;
          user-select: none;
        }
      }

      .qt-panel-capacity-setting-content-table {
        margin-top: 10px;
      }

      .qt-panel-capacity-setting-btn {
        display: flex;
        justify-content: space-around;
        margin-top: 12px;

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
}

::v-deep .tsbhCheckbox .tsbhCheckboxInput .tsbhCheckboxInputSelect {
  font-size: 0px;
}
</style>