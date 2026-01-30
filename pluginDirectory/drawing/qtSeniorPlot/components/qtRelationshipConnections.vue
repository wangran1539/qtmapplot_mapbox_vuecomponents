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
      <div class="qt-panel-position-wiretype qt-panel-position-item">
        <div class="qt-panel-position-plot-label">
          <span>连接方式</span>
        </div>
        <qtSelectImg
            class="tsbhNumberInput"
            v-model="connectionVal"
            :selectList="connectionSelectList"
            @change="onConnectionChange"
        />
      </div>
      <div class="qt-panel-position-wiretype qt-panel-position-item">
        <div class="qt-panel-position-plot-label">
          <span>连线线型</span>
        </div>
        <qtSelectImg
            class="tsbhNumberInput"
            v-model="wireTypeVal"
            :selectList="wireTypeSelectList"
            :showLabel="false"
            @change="onWireTypeChange"
        />
        <!-- <tsbhCheckbox label="流动" v-model="ifFlow" /> -->
      </div>
      <div class="qt-panel-position-shape qt-panel-position-item">
        <div class="qt-panel-position-plot-label">
          <span>头尾形状</span>
        </div>
        <div class="qtSelectImg-group">
          <qtSelectImg
              v-model="headShapeVal"
              selectListType="labelSvg"
              :selectList="headShapeSelectList"
              :showLabel="false"
              @change="onHeadShapeChange"
          />
          <qtSelectImg
              v-model="tailShapeVal"
              selectListType="labelSvg"
              :selectList="tailShapeSelectList"
              :showLabel="false"
              @change="onTailShapeChange"
          />
          <qtSelectImg
              v-model="shapeVal"
              selectListType="labelSvg"
              :selectList="shapeSelectList"
              :showLabel="false"
              @change="onShapeChange"
          />
        </div>
      </div>
      <div class="qt-panel-position-item">
        <!-- <qtSelectImg
          v-model="wiringStyleVal"
          label="连线样式"
          selectListType="labelSvg"
          :selectList="wiringStyleValSelectList"
          :showLabel="false"
          @change="onWiringStyleValChange"
        /> -->
        <div class="qt-panel-position-plot-label">
          <span>连接线宽</span>
        </div>
        <tsbhNumberInput
            class="tsbhNumberInput"
            v-model="lineWidth"
            :minNum="0"
            :maxNum="100"
        />
      </div>
      <div class="qt-panel-position-item">
        <div class="qt-panel-position-plot-label">
          <span>连接线色</span>
        </div>
        <qtColorEdit :http="http" :baseUrl="baseUrl"
            class="tsbhNumberInput"
            v-model="lineColor"
            :colorPicker="true"
        />
      </div>
      <!-- <div class="qt-panel-position-item">
        <tsbhNumberInput
          class="tsbhNumberInput"
          v-model="aerialArcsVal"
          :minNum="0"
          :maxNum="10000"
          label="空中弧线"
        />
      </div> -->
      <div class="qt-panel-position-item qt-panel-position-relation">
        <tsbhCheckbox
            label="关系名称"
            v-model="ifRelationShipName"
            class="tsbhCheckbox"
        />
        <tsbhTextInput
            class="tsbhTextInput"
            v-model="relationShipNameVal"
            clearable
        ></tsbhTextInput>
      </div>

      <div class="qt-panel-position-btn">
        <button @click="checkToBh">标绘</button>
        <button @click="removeAll">清除连线</button>
      </div>
    </div>
  </div>
</template>

<script>
// let createRangeObjList = [];
import qtInfoComponent from "./qtInfoComponent.vue";
import svgConfig from "@p/svgConfig";

export default {
  name: "qtRelationshipConnections",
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
        return ["对两个以上的点标号，设定连接线。", "可通过右侧面板框选模式进行多选或按快捷键ctrl+鼠标单击进行多选。"];
      },
    },
  },
  data() {
    return {
      // 连接方式
      connectionVal: "seq",
      connectionSelectList: [
        {label: "顺序连线", value: "seq"},
        {label: "辐射连线", value: "radiation"},
        {label: "网状连线", value: "net"},
        {label: "随机连线", value: "random"},
      ],
      // 连线线性
      wireTypeVal: "solid",
      wireTypeSelectList: [
        {label: "实线", value: "solid"},
        {label: "方点线", value: "dot"}, // 点
        {label: "短划线", value: "shortdash"}, // 短虚线
        {label: "点划线", value: "dashdot"}, // 点划线
        {label: "双点线", value: "dashdotdot"}, // 双点划线
        {label: "常规虚线1", value: "longdash"}, // 长虚线
        {label: "虚线", value: "dash"},
        {label: "长点划线", value: "longdashdot"},
      ],
      ifFlow: false,
      headShapeVal: 1,
      headShapeSelectList: [
        {label: 1, svg: svgConfig.lineType1},
        {label: 2, svg: svgConfig.lineType2},
        {label: 3, svg: svgConfig.lineType3},
      ],
      tailShapeVal: 1,
      tailShapeSelectList: [
        {label: 1, svg: svgConfig.lineType1},
        {label: 2, svg: svgConfig.lineType2},
        {label: 3, svg: svgConfig.lineType3},
      ],
      shapeVal: 1,
      shapeSelectList: [
        {label: 1, svg: svgConfig.lineType1},
        {label: 2, svg: svgConfig.lineType2},
        {label: 3, svg: svgConfig.lineType3},
      ],
      // 连线样式
      wiringStyleVal: 1,
      wiringStyleValSelectList: [
        {label: 1, svg: svgConfig.lineType1},
        {label: 2, svg: svgConfig.lineType2},
        {label: 3, svg: svgConfig.lineType3},
      ],
      // 空中弧线
      aerialArcsVal: 0,
      // 关系名称
      ifRelationShipName: true,
      relationShipNameVal: "关系连线",
      // 线宽
      lineWidth: 1,
      // 线色
      lineColor: "rgba(255,0,0,1)",
    };
  },
  watch: {},
  methods: {
    removeAll() {
      QTMap.QTAdvancedMapUtils.relationConnectionsUtils.remove();
    },
    checkToBh() {
      let _this = this;
      // try {
      if (
          QTMap.QTAdvancedMapUtils.relationConnectionsUtils &&
          QTMap.QTAdvancedMapUtils.relationConnectionsUtils.create
      ) {
        let options = {
          type: this.connectionVal,
          "line-color": this.lineColor,
          "line-width": this.lineWidth,
          "line-dashtype": this.wireTypeVal,
        };
        if (this.ifRelationShipName) {
          options.relation = this.relationShipNameVal || '关系连线';
        }
        QTMap.QTAdvancedMapUtils.relationConnectionsUtils.options = options;
        QTMap.QTAdvancedMapUtils.relationConnectionsUtils.create(function (
            res
        ) {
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
    onConnectionChange(v) {
      console.log(v);
    },
    onWireTypeChange(v) {
      console.log(v);
    },
    onHeadShapeChange(v) {
      console.log(v);
    },
    onTailShapeChange(v) {
      console.log(v);
    },
    onShapeChange(v) {
      console.log(v);
    },
    onWiringStyleValChange(v) {
      console.log(v);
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

    .tsbhSelect {
      height: 32px;
    }

    .qt-panel-position-item {
      margin-top: 10px;
      display: flex;
      flex: 1;
      justify-content: flex-start;

      .qt-panel-position-plot-label {
        span {
          line-height: 32px;
          margin-right: 12px;
          font-size: 15px;
        }
      }

      .tsbhCheckbox {
        line-height: 32px;
      }
    }

    .qt-panel-position-wiretype {
      display: flex;
      width: 100%;
      justify-content: space-between;

      .tsbhSelect {
        width: calc(100% - 70px);
      }

      .tsbhCheckbox {
        height: 32px;
        padding: 0px 6px;
      }
    }

    .qt-panel-position-shape {
      display: flex;
      justify-content: space-between;

      .qtSelectImg-group {
        width: 100%;
        display: flex;
        justify-content: space-between;
        flex: 1;

        .tsbhSelect {
          padding-right: 10px;

          &:last-child {
            padding-right: 0px;
          }
        }
      }
    }

    .tsbhNumberInput {
      height: 32px;
      flex: 1;

      :deep input {
        border-radius: 6px;
      }
    }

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