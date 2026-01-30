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
      <div class="qt-panel-position-item qt-panel-position-distance">
        <span class="qt-panel-label">能力距离设置</span>
        <!-- <button class="qt-panel-btn" @click="onGetCapacitiesFromDB">
          从数据库获取
        </button> -->
      </div>
      <div class="qt-panel-position-item qt-panel-position-plot">
        <div class="qt-panel-position-plot-label">
          <span>敌我样式</span>
        </div>
        <div class="qt-panel-position-plot-group">
          <qtSelectImg
            class="qt-panel-position-plot-group-items"
            v-model="usAndEnemyTypeVal"
            :selectList="usAndEnemyTypeSelectList"
          />
        </div>
      </div>
      <qtTable3
        class="qt-panel-capacity-setting-content-table qt-setting-table"
        style="margin-top: 10px"
        :tableHead="capacityDistanceTableHeadVal"
        :tableData="capacityDistanceTableDataVal"
        editable
        addable
        isAddBtn
        ref="tableRef"
      />
      <div class="qt-panel-position-item qt-panel-position-plot">
        <div class="qt-panel-position-plot-label">
          <span>能力范围</span>
        </div>
        <div class="qt-panel-position-plot-group">
          <qtSelectImg
            class="qt-panel-position-plot-group-items"
            v-model="capacityRangeTypeVal"
            :selectList="capacityRangeTypeSelectList"
          />
        </div>
      </div>
      <div class="qt-panel-position-item qt-panel-position-plot" v-if="capacityRangeTypeVal === 2">
        <div class="qt-panel-position-plot-label">
          <span>角度范围</span>
        </div>
        <div class="qt-panel-position-plot-group">
          <qtNumberInput
            class="qtNumberInput"
            v-model="capStartAngle"
          />°- 
          <qtNumberInput
            class="qtNumberInput"
            v-model="capEndAngle"
          />°
        </div>
      </div>
      <div class="qt-panel-position-item qt-panel-position-plot">
        <div class="qt-panel-position-plot-label">
          <span>标绘组件</span>
        </div>
        <div class="qt-panel-position-plot-group">
          <div class="qt-panel-position-plot-group-item">
            <tsbhCheckbox v-model="arcCheckVal" label="弧线" />
            <tsbhCheckbox v-model="anglelineCheckVal" label="夹角线" />
            <tsbhCheckbox v-model="fillCheckVal" label="填色" />
          </div>
          <div class="qt-panel-position-plot-group-item">
            <tsbhCheckbox v-model="arcliningCheckVal" label="弧线衬色" />
            <tsbhCheckbox v-model="radiuslineCheckVal" label="半径线" />
            <tsbhCheckbox v-model="textCheckVal" label="文字注记" />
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
        <button @click="removeAll">清除能力范围</button>
      </div>
    </div>
    <!--  能力设置  -->
    <div v-if="capacityTableVisible" class="qt-panel-capacity-setting" v-drag>
      <div class="qt-panel-capacity-setting-title">
        <span>能力设置</span>
      </div>
      <div class="qt-panel-capacity-setting-content">
        <qtSelectImg
          v-model="capacityTypeVal"
          label="能力类型"
          :selectList="capacityTypeSelectList"
          :showLabel="false"
          @change="onCapacityTypeChange"
        />
        <div class="qt-panel-capacity-setting-content-search">
          <span>搜索</span>
          <qtTextInput
            class="qtTextInput"
            v-model="capacityKeywordVal"
            @keydownEnter="onCapacityKeywordKeydownEnter($event, true)"
            placeholder="关键字"
          />
          <div
            class="plotSearchInputBtn"
            v-html="
              searching ? svgConfig.inputClear : svgConfig.qtPlotLibrarySearch
            "
            @click="onCapacityKeywordKeydownEnter"
          ></div>
        </div>
        <div
          class="qt-panel-capacity-setting-content-search"
          v-if="capacityTypeVal === '武器弹药'"
        >
          <span>类型</span>
          <tsbhRadio
            v-for="(item, index) in checkTypeData"
            :key="index"
            :label="item.text"
            v-model="checkType"
            :radioKey="item.type"
            @change="changeType"
            class="control_list_radio"
          />
        </div>
        <qtTable3
          class="qt-panel-capacity-setting-content-table"
          :tableHead="capacityTableHeadVal"
          :tableData="capacityTableDataVal"
          @checkBoxFun="checkBoxFun"
          checkbox
          ref="capacityTableRef"
        />
        <div class="qt-panel-capacity-setting-btn">
          <button @click="onCapacitiesSubmit">确定</button>
          <button @click="capacityTableVisible = false">取消</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import qtInfoComponent from "./qtInfoComponent.vue";
import svgConfig from "@p/svgConfig";
import { zzsjGetDefaultList } from "@p/http/qtZzsj.js";

export default {
  name: "qtCapacityRange",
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
          "以标号为中心，按照距离设定能力区域。也可调用武器装备性能数据。距离单位：千米。",
        ];
      },
    },
    abilityData: null,
  },
  data() {
    return {
      svgConfig,
      capacityTypeVal: "武器弹药",
      capacityTypeSelectList: [
        { label: "打击能力", value: "武器弹药" },
        { label: "探测能力", value: "探测平台" },
      ],
      capStartAngle: 45.0,
      capEndAngle: 135.0,
      capacityKeywordVal: "",
      searching: false,
      usAndEnemyStyle: [
        { label: "我方", value: 1 },
        { label: "敌方", value: 2 },
      ],
      capacityDistanceTableHeadVal: [
        {
          key: "capType",
          name: "能力类型",
          textAlign: "center",
          placeholder: "点击选择类型",
          isSelect: true,
          selList:  [
            { label: "对空探测", value: 1 },
            { label: "对海探测", value: 2 },
            { label: "对潜探测", value: 3 },
            { label: "对陆探测", value: 4 },
            { label: "对空打击", value: 5 },
            { label: "对海打击", value: 6 },
            { label: "对潜打击", value: 7 },
            { label: "对陆打击", value: 8 },
          ],
        },
        {
          key: "label",
          name: "型号名称",
          textAlign: "center",
          placeholder: "点击型号名称",
          isSelect: false,
        },
        {
          key: "maxDistance",
          name: "最远距离（公里）",
          textAlign: "center",
          type: "number",
          placeholder: "点击输入最远距离",
          isSelect: false,
        },
        {
          key: "minDistance",
          name: "最小距离（公里）",
          textAlign: "center",
          type: "number",
          placeholder: "点击输入最小距离",
          isSelect: false,
        },
      ],
      capacityDistanceTableDataVal: [],
      // 能力设置
      capacityTableVisible: false,
      capacityTableHeadVal: [
        { key: "name", name: "侦察装备型号" },
        { key: "radius", name: "半径（公里）", textAlign: "center" },
      ],
      capacityTableDataVal: [],
      capacityTableChooseList: [],
      // 敌我样式
      usAndEnemyTypeVal: 1,
      usAndEnemyTypeSelectList: [
        { label: "我方", value: 1 },
        { label: "敌方", value: 2 },
      ],
      // 能力范围
      capacityRangeTypeVal: 1,
      capacityRangeTypeSelectList: [
        { label: "圆形", value: 1 },
        { label: "扇形", value: 2 },
        // {label: "方形", value: 3},
      ],
      // 标绘组件
      arcCheckVal: true,
      arcliningCheckVal: false,
      anglelineCheckVal: false,
      radiuslineCheckVal: false,
      fillCheckVal: false,
      textCheckVal: false,
      // 标号样式
      labelStyleVal: svgConfig.actionPath,
      checkValData: [],
      checkType: "dk",
      copyCapacityTableDataVal: [],
      checkTypeData: [
        { type: "dk", text: "对空" },
        { type: "dj", text: "对舰" },
        { type: "dd", text: "对地" },
        { type: "dq", text: "对潜" },
      ],
    };
  },
  watch: {},
  methods: {
    // 清除标绘
    removeAll() {
      QTMap.QTAdvancedMapUtils.capacityRangeUtils.remove();
    },
    // 标绘
    checkToBh() {
      let _this = this;
      // try {
        if (
          QTMap.QTAdvancedMapUtils.capacityRangeUtils &&
          QTMap.QTAdvancedMapUtils.capacityRangeUtils.create
        ) {
          let options = {
            data: this.$refs.tableRef.getTableData(),
            startAngle: 0,
            endAngle: 360,
            ifArc: this.arcCheckVal,
            ifArcSerifLine: this.arcliningCheckVal,
            ifAngularLine: this.anglelineCheckVal,
            ifRadiusLine: this.radiuslineCheckVal,
            ifFillColor: this.fillCheckVal,
            ifLabel: this.textCheckVal,
            usAndEnemyType: this.usAndEnemyTypeVal,
          };
          if (this.capacityRangeTypeVal === 2) {
            options.startAngle = this.capStartAngle;
            options.endAngle = this.capEndAngle;
          }
          QTMap.QTAdvancedMapUtils.capacityRangeUtils.options = options;
          QTMap.QTAdvancedMapUtils.capacityRangeUtils.create(function (res) {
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
    // 表格勾选数据
    checkBoxFun(val) {
      this.checkValData = val;
    },
    // 从数据库获取
    onGetCapacitiesFromDB() {
      this.capacityTableVisible = !this.capacityTableVisible;
    },
    // 能力设置 确定
    onCapacitiesSubmit() {
      let getData = this.$refs.tableRef.getTableData();
      this.capacityDistanceTableDataVal = getData;
      if (this.checkValData && this.checkValData.length) {
        this.checkValData.forEach((item) => {
          item.label = item.name;
          item.maxDistance = item[this.checkType + "Max"] || item.radius || 0;
          item.minDistance = item[this.checkType + "Min"] || 0;
          this.capacityDistanceTableDataVal.push(item);
        });
      }
      this.capacityTableVisible = false;
    },
    changeType() {
      this.capacityTableDataVal = JSON.parse(
        JSON.stringify(this.copyCapacityTableDataVal)
      );
      this.capacityTableDataVal = this.capacityTableDataVal.filter((r) => {
        return r[this.checkType + "Max"] !== 0;
      });
      this.capacityTableHeadVal[1].key = this.checkType + "Max";
    },
    onCapacityTypeChange(v) {
      // console.log(v);
      if (this.capacityTypeVal === "探测平台") {
        this.checkType = 'tc'
      }else {
        this.checkType = 'dk'
      }
      let result = this.abilityData.find((r) => r.name === v);
      if (result) {
        let data = {
          countries: [],
          currentPage: 1,
          dataSetIds: [result.id],
          pageSize: 60,
          customOrderParams: [{ customCol: "country", customOrderMode: 1 }],
        };
        zzsjGetDefaultList(this.http, this.baseUrl, data).then((res) => {
          this.capacityTableDataVal = [];
          if (
            res.data &&
            res.data.code === 200 &&
            res.data.result &&
            res.data.result.length > 0
          ) {
            res.data.result.forEach((item) => {
              let ite = {
                id: item.id,
                name: item.name,
              };
              if (this.capacityTypeVal === "武器弹药") {
                ite = {
                  ...ite,
                  dkMin: parseInt(
                    item.feature[
                      item.featureField.find(
                        (r) => r.fieldAlias === "对空最小射程(公里)"
                      ).fieldName
                    ]
                  ),
                  dkMax: parseInt(
                    item.feature[
                      item.featureField.find(
                        (r) => r.fieldAlias === "对空最大射程(公里)"
                      ).fieldName
                    ]
                  ),
                  djMin: parseInt(
                    item.feature[
                      item.featureField.find(
                        (r) => r.fieldAlias === "对舰最小射程(公里)"
                      ).fieldName
                    ]
                  ),
                  djMax: parseInt(
                    item.feature[
                      item.featureField.find(
                        (r) => r.fieldAlias === "对舰最大射程(公里)"
                      ).fieldName
                    ]
                  ),
                  ddMin: parseInt(
                    item.feature[
                      item.featureField.find(
                        (r) => r.fieldAlias === "对地最小射程(公里)"
                      ).fieldName
                    ]
                  ),
                  ddMax: parseInt(
                    item.feature[
                      item.featureField.find(
                        (r) => r.fieldAlias === "对地最大射程(公里)"
                      ).fieldName
                    ]
                  ),
                  dqMin: parseInt(
                    item.feature[
                      item.featureField.find(
                        (r) => r.fieldAlias === "对潜最小射程(公里)"
                      ).fieldName
                    ]
                  ),
                  dqMax: parseInt(
                    item.feature[
                      item.featureField.find(
                        (r) => r.fieldAlias === "对潜最大射程(公里)"
                      ).fieldName
                    ]
                  ),
                };
              } else if (this.capacityTypeVal === "探测平台") {
                ite = {
                  ...ite,
                  tcMin: parseInt(
                    item.feature[
                      item.featureField.find(
                        (r) => r.fieldAlias === "最小作用距离（公里）"
                      ).fieldName
                    ]
                  ),
                  tcMax: parseInt(
                    item.feature[
                      item.featureField.find(
                        (r) => r.fieldAlias === "最大作用距离（公里）"
                      ).fieldName
                    ]
                  ),
                };
              }
              this.capacityTableDataVal.push(ite);
            });
            this.copyCapacityTableDataVal = JSON.parse(
              JSON.stringify(this.capacityTableDataVal)
            );
            this.changeType();
          }
        });
      }
    },
    onCapacityKeywordKeydownEnter(e, v) {
      if (v) {
        this.capacityKeywordVal = e;
        if (this.capacityKeywordVal) {
          this.startSearch();
        } else {
          this.endSearch();
        }
      } else {
        if (this.searching) {
          this.endSearch();
        } else {
          this.startSearch();
        }
      }
    },
    startSearch() {
      this.searching = true;
    },
    endSearch() {
      this.searching = false;
      this.capacityKeywordVal = "";
    },
  },
  created() {
    this.onCapacityTypeChange(this.capacityTypeVal);
    this.capacityTableHeadVal[1].key = this.checkType + "Max";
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

        .qt-panel-position-plot-group-items {
          height: 32px;
          flex: 1;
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
        max-height: 460px;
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
.qt-setting-table ::v-deep{
    position: relative;
        .tsbhSelect{
        .qtSelectContainer {
            border: none;
            background-color: transparent;
        }
    }
}
</style>