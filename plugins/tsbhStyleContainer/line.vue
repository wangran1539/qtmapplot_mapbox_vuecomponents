<template>
  <div class="tsbhStyleContainerLine">
    <div class="tsbhStyleContainerLineRow">
      <tsbhNumberInput class="lineWidth"
                       v-model="lineWidth"
                       @change="lineWidthChangeEvent"
                       label="宽度" />
      <tsbhSelect type='lineType'
                  v-model="lineType"
                  @change="lineTypeChangeEvent"
                  label="线型"
                  class="lineType" />
      <tsbhSelect type='lineStyle'
                  v-model="lineStyle"
                  @change="lineStyleChangeEvent"
                  class="lineStyle" />
    </div>

    <div class="tsbhStyleContainerLineRow">
      <tsbhSelect type='lineBeforeArrow'
                  label="线段箭头"
                  showLabel="头部"
                  v-model="lineBeforeArrow"
                  @change="lineBeforeArrowChangeEvent"
                  class="lineBeforeArrow" />
      <tsbhSelect type='lineAfterArrow'
                  showLabel="尾部"
                  v-model="lineAfterArrow"
                  @change="lineAfterArrowChangeEvent"
                  class="lineAfterArrow" />
      <tsbhSelect type='lineArrowSize'
                  showLabel="大小"
                  v-model="lineArrowSize"
                  @change="lineArrowSizeChangeEvent"
                  class="lineArrowSize" />
    </div>

    <div class="tsbhStyleContainerLineRow">
      <tsbhRadio label="颜色"
                 v-model="lineColorType"
                 radioKey="color"
                 class="lineColor" />
      <qtColorEdit :http="http" :baseUrl="baseUrl" class="lineColorBox"
                    :disabled="lineColorType !== 'color'"
                    v-model="lineColor"
                    @colorBoxClick="lineColorBoxClick"
                    @change="lineColorChangeEvent"
                    :selectCountry="selectCountry"
                    :isColorByCountry="isColorByCountry" />
      <tsbhSlider class="colorTransparent"
                  :disabled="lineColorType !== 'color'"
                  v-model="colorTransparent"
                  label="透明度" />
      <tsbhNumberInput class="colorTransparentInput"
                       :disabled="lineColorType !== 'color'"
                       unit="%"
                       v-model="colorTransparent" />
    </div>

    <div class="tsbhStyleContainerLineRow">
      <tsbhRadio label="渐变"
                 v-model="lineColorType"
                 radioKey="gradient"
                 class="lineColor" />
      <qtColorEdit :http="http" :baseUrl="baseUrl" class="lineGradientBox"
                    :disabled="lineColorType !== 'gradient'"
                    v-model="lineGradienColor"
                    @colorBoxClick="lineGradienColorBoxClick"
                    @change="lineGradienColorChangeEvent"
                    colorType="gradient"
                    :selectCountry="selectCountry"
                    :isColorByCountry="isColorByCountry" />
    </div>

    <div class="tsbhStyleContainerLineRow">
      <tsbhCheckbox label="衬线"
                    v-model="isSerif"
                    @change="isSerifChangeEvent"
                    class="lineColor" />
      <qtColorEdit :http="http" :baseUrl="baseUrl" class="lineColorBox"
                    :disabled="!isSerif"
                    @colorBoxClick="serifLineColorBoxClick"
                    v-model="serifLineColor"
                    @change="serifLineColorChangeEvent" />
      <tsbhNumberInput label="宽度"
                       :disabled="!isSerif"
                       v-model="serifWidth"
                       @change="serifWidthChangeEvent"
                       class="lineSerifWidth" />
      <tsbhSelect type='serifType'
                  :disabled="!isSerif"
                  v-model="serifType"
                  @change="serifTypeChangeEvent"
                  :selectList="lineSerifTypeSelectList"
                  class="lineSerifType" />
    </div>

  </div>
</template>

<script>
export default {//边线
  data () {
    return {
      lineWidth: 1,//线宽
      lineType: '1',//线型
      lineStyle: '1',//线段
      lineBeforeArrow: '1',//头部箭头
      lineAfterArrow: '1',//尾部箭头
      lineArrowSize: '1',//箭头大小
      lineColorType: 'color',//颜色、渐变二选一
      lineColor: 'rgb(255,0,0)',
      lineGradienColor: 'rgb(255,0,0)',
      serifLineColor: 'rgb(255,0,0)',
      colorTransparent: 0,//颜色透明度
      isSerif: true,//是否衬线
      serifWidth: 1,//衬线宽度
      serifType: '内衬',//衬线类型
      lineSerifTypeSelectList: [],//衬线线型下拉列表
    }
  },
  props: ['selectCountry', 'isColorByCountry', 'defaultAttribute','http','baseUrl'],
  created () {
    for (let i in this.defaultAttribute) {
      this[i] = this.defaultAttribute[i]
    }
  },
  methods: {
    setStyleItemAttribute (key, value) {
      this[key] = value
    },
    getStyleAttribute () {
      let styleData = {}
      for (let i in this.$data) {
        if (i !== 'svgConfig') {
          styleData[i] = this.$data[i]
        }
      }
      return styleData
    },
    serifLineColorBoxClick () {
      this.$emit('styleCommonEventListener', {
        type: 'line_serifLineColorBoxClick'
      })
    },
    lineGradienColorBoxClick () {
      this.$emit('styleCommonEventListener', {
        type: 'line_lineGradienColorBoxClick'
      })
    },
    lineColorBoxClick () {
      this.$emit('styleCommonEventListener', {
        type: 'line_lineColorBoxClick'
      })
    },
    serifLineColorChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'line_serifLineColorChangeEvent',
        val
      })
    },
    lineGradienColorChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'line_lineGradienColorChangeEvent',
        val
      })
    },
    lineColorChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'line_lineColorChangeEvent',
        val
      })
    },
    lineWidthChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'line_lineWidthChangeEvent',
        val
      })
    },
    lineTypeChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'line_lineTypeChangeEvent',
        val
      })
    },
    lineStyleChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'line_lineStyleChangeEvent',
        val
      })
    },
    lineBeforeArrowChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'line_lineBeforeArrowChangeEvent',
        val
      })
    },
    lineAfterArrowChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'line_lineAfterArrowChangeEvent',
        val
      })
    },
    lineArrowSizeChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'line_lineArrowSizeChangeEvent',
        val
      })
    },
    isSerifChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'line_isSerifChangeEvent',
        val
      })
    },
    serifWidthChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'line_serifWidthChangeEvent',
        val
      })
    },
    serifTypeChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'line_serifTypeChangeEvent',
        val
      })
    },
  },
  watch: {
    lineColorType (val) {
      console.log(val)
      this.$emit('styleCommonEventListener', {
        type: 'line_lineColorTypeChangeEvent',
        val
      })
    },
    colorTransparent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'line_colorTransparentChangeEvent',
        val
      })
    }
  },
}
</script>

<style lang="scss" scoped>
.tsbhStyleContainerLine {
  padding: 16px 0px 4px 8px;
  .tsbhStyleContainerLineRow {
    display: flex;
    margin-bottom: 4px;
    height: 28px;
    align-items: center;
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
      width: 26px;
      height: 26px;
      margin-right: 34px;
    }
    .colorTransparent {
      width: 120px;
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
</style>