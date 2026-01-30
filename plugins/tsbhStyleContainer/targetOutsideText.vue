<template>
  <div class="tsbhContentTextTargetOutside">
    <tsbhLabelTable class="targetOutsideLabelTable"
                    v-model="targetOutsideLabelTableData"
                    @change="targetOutsideLabelTableDataChangeEvent"
                    type="targetOutside" />
    <div class="tsbhContentTextTargetOutsideRow">
      <tsbhSelect type='fontType'
                  v-model="indexFontType"
                  @change="indexFontTypeChangeEvent"
                  :selectList="targetOutsideFontTypeSelectList"
                  class="targetOutsideFontType" />
      <tsbhNumberInput class="targetOutsideFontSize"
                       v-model="indexFontSize"
                       @change="indexFontSizeChangeEvent" />
      <qtColorEdit :http="http" :baseUrl="baseUrl" class="targetOutsideFontColor"
                    @colorBoxClick="targetOutsideFontColorBoxClick"
                    v-model="targetOutsideFontColor"
                    @change="targetOutsideFontColorChangeEvent"
                    colorType="text"
                    :selectCountry="selectCountry"
                    :isColorByCountry="isColorByCountry" />
      <tsbhBoldSwitch class="targetOutsideFontBold"
                      v-model="indexTextIsBold"
                      @change="indexTextIsBoldChangeEvent" />
      <tsbhItalicsSwitch class="targetOutsideFontItalics"
                         v-model="indexTextIsItalics"
                         @change="indexTextIsItalicsChangeEvent" />
      <tsbhUnderlineSwitch class="targetOutsideFontUnderline"
                           v-model="indexTextFontUnderline"
                           @change="indexTextFontUnderlineChangeEvent" />
    </div>

    <div class="tsbhContentTextTargetOutsideRow">
      <tsbhNumberInput class="targetOutsideFontSpace"
                       label="字距"
                       v-model="targetOutsideFontSpace"
                       @change="targetOutsideFontSpaceChangeEvent" />
      <tsbhNumberInput class="targetOutsideFontWidth"
                       label="字宽"
                       :maxNum="200"
                       :minNum="50"
                       v-model="targetOutsideFontWidth"
                       @change="targetOutsideFontWidthChangeEvent" />
      <tsbhCheckbox label="描边"
                    v-model="targetOutsideFontStroke"
                    @change="targetOutsideFontStrokeChangeEvent"
                    class="targetOutsideFontStroke" />
      <qtColorEdit :http="http" :baseUrl="baseUrl" class="targetOutsideFontStrokeColor"
                    :disabled="!targetOutsideFontStroke"
                    @colorBoxClick="targetOutsideFontStrokeColorBoxClick"
                    v-model="targetOutsideFontStrokeColor"
                    @change="targetOutsideFontStrokeColorChangeEvent" />
      <tsbhNumberInput class="targetOutsideFontStrokeWidth"
                       :disabled="!targetOutsideFontStroke"
                       v-model="targetOutsideFontStrokeWidth"
                       @change="targetOutsideFontStrokeWidthChangeEvent" />
    </div>

    <div class="tsbhContentTextContentSplitLine"></div>

    <div class="tsbhContentTextTargetOutsideRow">
      <tsbhNumberInput class="targetOutsideRowSpace"
                       label="行距"
                       v-model="targetOutsideRowSpace"
                       @change="targetOutsideRowSpaceChangeEvent" />
      <tsbhSelect type='alignment'
                  v-model="targetOutsideFlat"
                  @change="targetOutsideFlatChangeEvent"
                  label="水平"
                  :selectList="targetOutsideFlatSelectList"
                  class="targetOutsideFlat" />
      <tsbhSelect type='alignment'
                  v-model="targetOutsideVertical"
                  @change="targetOutsideVerticalChangeEvent"
                  label="垂直"
                  :selectList="targetOutsideVerticalSelectList"
                  class="targetOutsideVertical" />
    </div>

    <div class="tsbhContentTextTargetOutsideRow">
      <tsbhNumberInput class="targetOutsideLeftSpace"
                       label="边距：左"
                       v-model="targetOutsideLeftSpace"
                       @change="targetOutsideLeftSpaceChangeEvent" />
      <tsbhNumberInput class="targetOutsideRightSpace"
                       label="右"
                       v-model="targetOutsideRightSpace"
                       @change="targetOutsideRightSpaceChangeEvent" />
      <tsbhNumberInput class="targetOutsideTopSpace"
                       label="上"
                       v-model="targetOutsideTopSpace"
                       @change="targetOutsideTopSpaceChangeEvent" />
      <tsbhNumberInput class="targetOutsideBottomSpace"
                       label="下"
                       v-model="targetOutsideBottomSpace"
                       @change="targetOutsideBottomSpaceChangeEvent" />
    </div>
  </div>
</template>

<script>
export default {//目标标注文字
  props: ['selectCountry', 'isColorByCountry', 'defaultAttribute','http','baseUrl'],
  data () {
    return {
      indexFontType: '黑体',
      indexFontSize: 0,
      indexTextIsBold: '',
      indexTextIsItalics: '',
      indexTextFontUnderline: '',
      targetOutsideFontSpace: 0,
      targetOutsideFontWidth: 0,
      targetOutsideFontStroke: '',
      targetOutsideFontStrokeColor: '',
      targetOutsideFontStrokeWidth: 0,
      targetOutsideRowSpace: 0,
      targetOutsideFlat: '居中',
      targetOutsideVertical: '居中',
      targetOutsideLeftSpace: 0,
      targetOutsideRightSpace: 0,
      targetOutsideTopSpace: 0,
      targetOutsideBottomSpace: 0,
      targetOutsideFontColor: 'rgb(255,0,0)',
      targetOutsideLabelTableData: [
        { type: '1', text: '1', size: '1' },
        { type: '1', text: '3', size: '1' },
        { type: '1', text: '4', size: '1' },
      ],
      targetOutsideFontTypeSelectList: [],
      targetOutsideFlatSelectList: [],
      targetOutsideVerticalSelectList: []
    }
  },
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
    targetOutsideFontColorBoxClick () {
      this.$emit('styleCommonEventListener', {
        type: 'target_targetOutsideFontColorBoxClick'
      })
    },
    targetOutsideFontStrokeColorBoxClick () {
      this.$emit('styleCommonEventListener', {
        type: 'target_targetOutsideFontStrokeColorBoxClick'
      })
    },
    targetOutsideLabelTableDataChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'target_targetOutsideLabelTableDataChangeEvent',
        val
      })
    },
    targetOutsideFontColorChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'target_targetOutsideFontColorChangeEvent',
        val
      })
    },
    indexFontTypeChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'target_indexFontTypeChangeEvent',
        val
      })
    },
    indexFontSizeChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'target_indexFontSizeChangeEvent',
        val
      })
    },
    indexTextIsBoldChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'target_indexTextIsBoldChangeEvent',
        val
      })
    },
    indexTextIsItalicsChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'target_indexTextIsItalicsChangeEvent',
        val
      })
    },
    indexTextFontUnderlineChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'target_indexTextFontUnderlineChangeEvent',
        val
      })
    },
    targetOutsideFontSpaceChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'target_targetOutsideFontSpaceChangeEvent',
        val
      })
    },
    targetOutsideFontWidthChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'target_targetOutsideFontWidthChangeEvent',
        val
      })
    },
    targetOutsideFontStrokeChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'target_targetOutsideFontStrokeChangeEvent',
        val
      })
    },
    targetOutsideFontStrokeColorChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'target_targetOutsideFontStrokeColorChangeEvent',
        val
      })
    },
    targetOutsideFontStrokeWidthChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'target_targetOutsideFontStrokeWidthChangeEvent',
        val
      })
    },
    targetOutsideRowSpaceChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'target_targetOutsideRowSpaceChangeEvent',
        val
      })
    },
    targetOutsideFlatChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'target_targetOutsideFlatChangeEvent',
        val
      })
    },
    targetOutsideVerticalChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'target_targetOutsideVerticalChangeEvent',
        val
      })
    },
    targetOutsideLeftSpaceChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'target_targetOutsideLeftSpaceChangeEvent',
        val
      })
    },
    targetOutsideRightSpaceChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'target_targetOutsideRightSpaceChangeEvent',
        val
      })
    },
    targetOutsideTopSpaceChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'target_targetOutsideTopSpaceChangeEvent',
        val
      })
    },
    targetOutsideBottomSpaceChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'target_targetOutsideBottomSpaceChangeEvent',
        val
      })
    },
  }
}
</script>

<style lang="scss" scoped>
.tsbhContentTextTargetOutside {
  padding: 16px 0px 4px 8px;
  .tsbhContentTextTargetOutsideRow {
    display: flex;
    margin-bottom: 4px;
    height: 28px;
    align-items: center;
  }
  .targetOutsideLabelTable {
    margin-bottom: 4px;
    height: 120px;
    width: 324px;
  }
  .targetOutsideArea {
    width: 324px;
    height: 90px;
  }
  .tsbhContentTextContentSplitLine {
    height: 1px;
    background: #737373;
    margin: 2px 0 6px 0;
    width: 324px;
  }
  .targetOutsideIndex {
    width: 114px;
    margin-right: 58px;
  }
  .targetOutsidedirection {
    width: 152px;
  }
  .targetOutsideFontType {
    width: 120px;
    margin-right: 8px;
  }
  .targetOutsideFontSize {
    width: 60px;
    height: 100%;
    margin-right: 6px;
  }
  .targetOutsideFontColor {
    width: 28px;
    height: 28px;
    margin-right: 6px;
  }
  .targetOutsideFontBold {
    width: 28px;
    height: 28px;
    margin-right: 6px;
  }
  .targetOutsideFontItalics {
    width: 28px;
    height: 28px;
    margin-right: 6px;
  }
  .targetOutsideFontUnderline {
    width: 28px;
    height: 28px;
    margin-right: 6px;
  }
  .targetOutsideFontSpace {
    width: 78px;
    height: 100%;
    margin-right: 8px;
  }
  .targetOutsideFontWidth {
    width: 96px;
    height: 100%;
    margin-right: 8px;
  }
  .targetOutsideFontStroke {
    width: 52px;
    margin-right: 1px;
  }
  .targetOutsideFontStrokeColor {
    width: 28px;
    height: 28px;
    margin-right: 3px;
  }
  .targetOutsideFontStrokeWidth {
    width: 50px;
    height: 100%;
  }
  .targetOutsideRowSpace {
    width: 78px;
    height: 100%;
    margin-right: 10px;
  }
  .targetOutsideFlat {
    width: 108px;
    height: 100%;
    margin-right: 20px;
  }
  .targetOutsideVertical {
    width: 108px;
    height: 100%;
  }
  .targetOutsideLeftSpace {
    width: 114px;
    margin-right: 6px;
    height: 100%;
  }
  .targetOutsideRightSpace {
    width: 64px;
    height: 100%;
    margin-right: 6px;
  }
  .targetOutsideTopSpace {
    width: 64px;
    height: 100%;
    margin-right: 6px;
  }
  .targetOutsideBottomSpace {
    width: 64px;
    height: 100%;
  }
}
</style>