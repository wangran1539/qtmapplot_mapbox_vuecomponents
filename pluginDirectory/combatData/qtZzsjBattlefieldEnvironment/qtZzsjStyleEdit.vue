<template>
  <div class="qtZzsjStyleEdit" v-if="styleData">
    <div class="qtZzsjStyleEditHeader">
      <div class="qtZzsjStyleEditHeaderTitle">标号属性</div>
      <div class="qtZzsjStyleEditHeaderControl">
        <!-- 收起控制按钮 -->
        <div
          class="qtZzsjStyleEditHeaderControlToggle"
          :style="
            isShowqtZzsjStyleEditContainer ? '' : `transform: rotate(180deg);`
          "
          @click="toggleExpandCollapse"
          v-html="svgConfig.tsbhsvgtoggleOpen"
        ></div>
        <!-- 关闭控制按钮 -->
        <div
          class="qtZzsjStyleEditHeaderControlClose"
          @click="closeLabelAttribute"
          v-html="svgConfig.closeBtn"
        ></div>
      </div>
    </div>
    <div
      class="qtZzsjStyleEditContainer"
      v-show="isShowqtZzsjStyleEditContainer"
    >
      <div class="qtZzsjStyleEditContainer_control">
        <div class="qtZzsjStyleEditContainer_control_name">
          <label>标号名称</label>
          <qtTextInput class="qtSelect" value="asdasd" />
        </div>
        <div class="qtZzsjStyleEditContainer_control_name">
          <div class="tsbhStyleSuction qt-button">
            <span class="tsbhStyleSuctionSvg" v-html="svgConfig.suction"></span>
            吸取
          </div>
        </div>
        <div class="qtZzsjStyleEditContainer_control_name">
          <div class="tsbhStyleSuction qt-button">
            <span
              class="tsbhStyleSuctionSvg"
              v-html="svgConfig.styleLibrary"
            ></span>
            样式库
          </div>
          <div class="tsbhStyleContainerControlItem">
            <tsbhCheckbox
              label="边线"
              v-model="isShowLine"
              class="tsbhStyleContainerControlCheckItem"
            />
            <tsbhCheckbox
              label="填充"
              v-model="isShowArea"
              class="tsbhStyleContainerControlCheckItem"
            />
            <tsbhCheckbox
              label="文字"
              v-model="isShowText"
              class="tsbhStyleContainerControlCheckItem"
            />
            <tsbhCheckbox
              label="注记"
              v-model="isShowNotes"
              class="tsbhStyleContainerControlCheckItem"
            />
            <!-- v-if="styleCommonAttribute.controlList.includes('边线')" -->
          </div>
        </div>
      </div>
      <div class="qtZzsjStyleEditContainer_content">
        <div class="qtZzsjStyleEditContainer_content_li">
          <div class="qtZzsjStyleEditContainer_content_li_title">
            边线区域元素
          </div>
          <div class="qtZzsjStyleEditContainer_content_li_content">
            <div class="tsbhStyleContainerLineRow">
              <label>线色</label>
              <qtColorEdit :http="http" :baseUrl="baseUrl"
                class="lineColorBox"
                v-model="styleData['line-color']"
                :colorPicker='true'
                @change="changeStyleFun($event, 'line-color')"
              />
              <tsbhSlider
                class="colorTransparent"
                :maxNum='100'
                :minNum='0'
                v-model="styleData['line-opacity']"
                label="透明度"
                @change="changeStyleFun($event, 'line-opacity')"
              />
              <qtNumberInput
                class="colorTransparentInput"
                :disabled="false"
                :maxNum='100'
                :minNum='0'
                unit='%'
                v-model="styleData['line-opacity']"
                @change="changeStyleFun($event, 'line-opacity')"
              />
            </div>
            <div class="tsbhStyleContainerLineRow">
              <div class="tsbhStyleContainerLineRow_li">
                <label>线宽</label>
                <qtNumberInput
                  :maxNum='100'
                  :minNum='0'
                  unit='%'
                  class="colorTransparentInput"
                  :disabled="false"
                  v-model="styleData['line-width']"
                  @change="changeStyleFun($event, 'line-width')"
                />
              </div>
              <div class="tsbhStyleContainerLineRow_li">
                <label>线型</label>
                <qtSelect
                  v-model="styleData['line-dasharray']"
                  :selectList="selectList"
                  class="transparentItemSliderPosition"
                  @change="changeStyleFun($event, 'line-dasharray')"
                >
                </qtSelect>
              </div>
            </div>
            <div class="tsbhStyleContainerLineRow">
              <label>填色</label>
              <qtColorEdit :http="http" :baseUrl="baseUrl"
                class="lineColorBox"
                v-model="styleData['fill-color']"
                :colorPicker='true'
                @change="changeStyleFun($event, 'fill-color')"
              />
              <tsbhSlider
                class="colorTransparent"
                v-model="styleData['fill-opacity']"
                label="透明度"
                @change="changeStyleFun($event, 'fill-opacity')"
              />
              <qtNumberInput
                class="colorTransparentInput"
                :disabled="false"
                :maxNum='100'
                :minNum='0'
                unit='%'
                v-model="styleData['fill-opacity']"
                @change="changeStyleFun($event, 'fill-opacity')"
              />
            </div>
          </div>
        </div>
        <div class="qtZzsjStyleEditContainer_content_li" v-if="isShowTextEdit">
          <div class="qtZzsjStyleEditContainer_content_li_title">
            文字注记元素
          </div>
          <div class="qtZzsjStyleEditContainer_content_li_content">
            <div class="tsbhStyleContainerLineRow">
              <label>文字</label>
              <qtTextInput
                class="qtSelect"
                :value="styleData['text']"
                @change="changeStyleFun($event, 'text')"
              />
            </div>
            <div class="tsbhStyleContainerLineRow">
              <div class="tsbhStyleContainerLineRow_li">
                <label>颜色</label>
                <qtColorEdit :http="http" :baseUrl="baseUrl"
                  class="lineColorBox"
                  :colorPicker='true'
                  v-model="styleData['label-color']"
                  @change="changeStyleFun($event, 'label-color')"
                />
              </div>
              <div class="tsbhStyleContainerLineRow_li">
                <label>字号</label>
                <qtNumberInput
                  class="colorTransparentInput"
                  :disabled="false"
                  v-model="styleData['label-size']"
                  @change="changeStyleFun($event, 'label-size')"
                />
              </div>
            </div>
            <div class="tsbhStyleContainerLineRow">
              <div class="tsbhStyleContainerLineRow_li">
                <label>位置</label>
                <qtSelect
                  v-model="value"
                  :selectList="selectList"
                  @change="selectChange"
                  class="transparentItemSliderPosition"
                >
                </qtSelect>
              </div>
              <div class="tsbhStyleContainerLineRow_li">
                <label>偏移</label>
                <qtNumberInput
                  class="colorTransparentInput"
                  :disabled="false"
                  v-model="valueNum"
                  @change="positionChange"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
export default {
  name: "qtZzsjStyleEdit",
  props: ["plotStyleData","styleOption", 'http','baseUrl'],
  data() {
    return {
      svgConfig,
      isShowqtZzsjStyleEditContainer: true,
      isShowLine: true, //边线勾选
      isShowArea: true, //填充勾选
      isShowText: true, //文字勾选
      isShowNotes: true, //注记勾选
      lineColor: "rgba(255,0,0)",
      fillColor: "rgba(248,203,173)",
      selectList: [{
        value:[1, 1],
        label:"虚线"
      },{
        value:[1, 0],
        label:"实线"
      }],
      colorTransparent: 0,
      valueNum: 0,
      value: "",
      styleData: {},
      isShowTextEdit: false,
    };
  },
  created() {
    this.changeStyleData(this.styleOption)
  },
  mounted() {},
  methods: {
    toggleExpandCollapse() {
      //切换面板展开收起状态
      this.isShowqtZzsjStyleEditContainer =
        !this.isShowqtZzsjStyleEditContainer;
    },
    closeLabelAttribute() {
      //关闭弹框
      this.$emit('closeLabelAttribute')
    },
    positionChange() {},
    selectChange() {},
    changeStyleFun(val, type) {
      if(type === 'line-opacity' || type === 'fill-opacity'){
        val = val/100
      }
      this.styleOption.forEach((item) => {
        if (item.options && item.options[type]) {
          item.options[type] = val;
        }
      });
      this.$emit("changePlotStyleFun", type, val);
    },
    changeStyleData(val) {
      if (val) {
        let data = JSON.parse(JSON.stringify(val));
        data.forEach(item => {
          if(item.rtti === "QTAlongLineLabelStyle" || item.rtti === "QTTreeLabelStyle"){
            this.isShowTextEdit = true
          }
        })
        this.styleData = {};
        data.forEach((r) => {
          if(r.options['line-opacity']){
            r.options['line-opacity'] = r.options['line-opacity']*100
          }
          if(r.options['fill-opacity']){
            r.options['fill-opacity'] = r.options['fill-opacity']*100
          }
          this.styleData = { ...this.styleData, ...r.options };
        });
      }
    },
  },
  watch: {
    plotStyleData: {
      deep: true,
      handler(val, a) {
        // console.log(val, "asd4a");
        this.changeStyleData(val);
      },
    },
  },
};
</script>

<style lang="scss" scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
.qtZzsjStyleEdit {
  width: 380px;
  display: flex;
  // border: 1px solid red;
  flex-direction: column;
  .qtZzsjStyleEditContainer {
    // border: 1px solid rgb(0, 255, 8);
    background: rgba(243, 243, 243);
    padding: 16px;
    .qtZzsjStyleEditContainer_content {
      margin-top: 20px;
      .qtZzsjStyleEditContainer_content_li {
        .qtZzsjStyleEditContainer_content_li_title {
          color: #0d5da4;
          margin-bottom: 10px;
        }
        .qtZzsjStyleEditContainer_content_li_content {
          padding-left: 20px;
          .tsbhStyleContainerLineRow {
            .transparentItemSliderPosition {
              // width: 124px;
              height: 30px;
              margin-left: 5px;
            }
            label {
              margin-right: 5px;
            }
            .tsbhStyleContainerLineRow_li:nth-child(2) {
              margin-left: 14px;
            }
            .tsbhStyleContainerLineRow_li {
              display: flex;
              width: calc(50% - 7px);
              flex: 1;
              align-items: center;
              .transparentItemSliderPosition,
              .colorTransparentInput {
                flex: 1;
              }
            }
            display: flex;
            align-items: center;
            margin-bottom: 10px;
            justify-content: space-between;
            .qtSelect {
              flex: 1;
              height: 30px;
            }
            .lineWidth {
              width: 112px;
              height: 28px;
              margin-right: 12px;
            }
            .lineType {
              width: 112px;
              margin-right: 18px;
            }
            .lineStyle {
              width: 76px;
            }
            .lineBeforeArrow {
              width: 143px;
              margin-right: 16px;
            }
            .lineAfterArrow {
              width: 77px;
              margin-right: 18px;
            }
            .lineArrowSize {
              width: 76px;
            }
            .lineColor {
              width: 52px;
              margin-right: 13px;
            }
            .lineColorBox {
              width: 52px;
              height: 26px;
              margin-right: 14px;
            }
            .colorTransparent {
              width: 110px;
              margin-right: 13px;
            }
            .colorTransparentInput {
              width: 72px;
              height: 28px;
            }
            .lineGradientBox {
              width: 70px;
              height: 26px;
              margin-right: 22px;
            }
            .lineSerifWidth {
              width: 111px;
              height: 28px;
              margin-right: 20px;
            }
            .lineSerifType {
              width: 74px;
              height: 28px;
            }
          }
        }
      }
    }
    .qtZzsjStyleEditContainer_control {
      border-bottom: 3px solid rgba(191, 191, 191);
      .qtZzsjStyleEditContainer_control_name {
        width: 100%;
        display: flex;
        flex-direction: row;
        margin-bottom: 15px;
        height: 36px;
        align-items: center;

        .tsbhStyleContainerControlItem {
          display: flex;
          flex: 1;
          justify-content: flex-end;
          .tsbhStyleSuction {
            display: flex;
            border: solid 1px #000;
            width: 100px;
            height: 36px;
            justify-content: center;
            align-items: center;
            background: #e6e6e6;
            font-size: 15px;
            cursor: pointer;
            user-select: none;
            box-sizing: border-box;
            &:active {
              background: #d6d6d6;
              padding-top: 1px;
            }
            .tsbhStyleSuctionSvg {
              width: 18px;
              height: 18px;
              margin-right: 6px;
            }
          }
          .tsbhStyleContainerControlCheckItem {
            margin-left: 8px;
          }
        }
        .tsbhStyleSuction {
          display: flex;
          border: solid 1px #000;
          width: 100px;
          height: 36px;
          justify-content: center;
          align-items: center;
          background: #e6e6e6;
          font-size: 15px;
          cursor: pointer;
          user-select: none;
          box-sizing: border-box;
          &:active {
            background: #d6d6d6;
            padding-top: 1px;
          }
          .tsbhStyleSuctionSvg {
            width: 18px;
            height: 18px;
            margin-right: 6px;
          }
        }
        label {
          display: flex;
          align-items: center;
          margin-right: 8px;
        }
        .qtSelect {
          height: 36px;
          flex: 1;
        }
      }
    }
  }
  .qtZzsjStyleEditHeader {
    height: 34px;
    width: 100%;
    background: #0d5da4;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 10px 0 16px;
    .qtZzsjStyleEditHeaderTitle {
      font-size: 20px;
      font-weight: bold;
      color: #f9fff2;
      line-height: 34px;
    }
    .qtZzsjStyleEditHeaderControl {
      display: flex;
      .qtZzsjStyleEditHeaderControlToggle,
      .qtZzsjStyleEditHeaderControlClose {
        width: 18px;
        height: 18px;
        cursor: pointer;
        user-select: none;
      }
      .qtZzsjStyleEditHeaderControlToggle {
        margin-right: 6px;
      }
    }
  }
}
</style>