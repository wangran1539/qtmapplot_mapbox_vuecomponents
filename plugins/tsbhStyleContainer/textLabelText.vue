<template>
  <div class="tsbhContentTextLabelText">
    <div class="tsbhContentTextLabelTextRow">
      <tsbhSelect label="索引"
                  v-model="labelTextIndex"
                  @change="labelTextIndexChangeEvent"
                  type="contentTextIndex"
                  :selectList="labelTextIndexSelectList"
                  class="labelTextIndex" />
      <tsbhSelect label="文字方向"
                  type="textDirection"
                  v-model="labelTextdirection"
                  @change="labelTextdirectionChangeEvent"
                  :selectList="labelTextdirectionSelectList"
                  class="labelTextdirection" />
    </div>

    <tsbhTextArea class="labelTextArea"
                  v-model="labelTextArea"
                  @change="labelTextAreaChangeEvent" />

    <div class="tsbhContentTextLabelTextRow">
      <tsbhSelect type='fontType'
                  v-model="indexFontType"
                  @change="indexFontTypeChangeEvent"
                  :selectList="labelTextFontTypeSelectList"
                  class="labelTextFontType" />
      <tsbhNumberInput class="labelTextFontSize"
                       v-model="indexFontSize"
                       @change="indexFontSizeChangeEvent" />
      <qtColorEdit :http="http" :baseUrl="baseUrl" class="labelTextFontColor"
                    @colorBoxClick="labelTextFontColorBoxClick"
                    v-model="labelTextFontColor"
                    @change="labelTextFontColorChangeEvent"
                    colorType="text"
                    :selectCountry="selectCountry"
                    :isColorByCountry="isColorByCountry" />
      <tsbhBoldSwitch class="labelTextFontBold"
                      v-model="indexTextIsBold"
                      @change="indexTextIsBoldChangeEvent" />
      <tsbhItalicsSwitch class="labelTextFontItalics"
                         v-model="indexTextIsItalics"
                         @change="indexTextIsItalicsChangeEvent" />
      <tsbhUnderlineSwitch class="labelTextFontUnderline"
                           v-model="indexTextFontUnderline"
                           @change="indexTextFontUnderlineChangeEvent" />
    </div>

    <div class="tsbhContentTextLabelTextRow">
      <tsbhNumberInput class="labelTextFontSpace"
                       label="字距"
                       v-model="labelTextFontSpace"
                       @change="labelTextFontSpaceChangeEvent" />
      <tsbhNumberInput class="labelTextFontWidth"
                       label="字宽"
                       :maxNum="200"
                       :minNum="50"
                       v-model="labelTextFontWidth"
                       @change="labelTextFontWidthChangeEvent" />
      <tsbhCheckbox label="描边"
                    v-model="labelTextFontStroke"
                    @change="labelTextFontStrokeChangeEvent"
                    class="labelTextFontStroke" />
      <qtColorEdit :http="http" :baseUrl="baseUrl" class="labelTextFontStrokeColor"
                    :disabled="!labelTextFontStroke"
                    @colorBoxClick="labelTextFontStrokeColorBoxClick"
                    v-model="labelTextFontStrokeColor"
                    @change="labelTextFontStrokeColorChangeEvent" />
      <tsbhNumberInput class="labelTextFontStrokeWidth"
                       :disabled="!labelTextFontStroke"
                       v-model="labelTextFontStrokeWidth"
                       @change="labelTextFontStrokeWidthChangeEvent" />
    </div>

    <div class="tsbhContentTextContentSplitLine"></div>

    <div class="tsbhContentTextLabelTextRow">
      <tsbhNumberInput class="labelTextRowSpace"
                       label="行距"
                       v-model="labelTextRowSpace"
                       @change="labelTextRowSpaceChangeEvent" />
      <tsbhSelect type='alignment'
                  v-model="labelTextFlat"
                  @change="labelTextFlatChangeEvent"
                  label="水平"
                  :selectList="labelTextFlatSelectList"
                  class="labelTextFlat" />
      <tsbhSelect type='alignment'
                  v-model="labelTextVertical"
                  @change="labelTextVerticalChangeEvent"
                  label="垂直"
                  :selectList="labelTextVerticalSelectList"
                  class="labelTextVertical" />
    </div>

    <div class="tsbhContentTextLabelTextRow">
      <tsbhNumberInput class="labelTextLeftSpace"
                       label="边距：左"
                       v-model="labelTextLeftSpace"
                       @change="labelTextLeftSpaceChangeEvent" />
      <tsbhNumberInput class="labelTextRightSpace"
                       label="右"
                       v-model="labelTextRightSpace"
                       @change="labelTextRightSpaceChangeEvent" />
      <tsbhNumberInput class="labelTextTopSpace"
                       label="上"
                       v-model="labelTextTopSpace"
                       @change="labelTextTopSpaceChangeEvent" />
      <tsbhNumberInput class="labelTextBottomSpace"
                       label="下"
                       v-model="labelTextBottomSpace"
                       @change="labelTextBottomSpaceChangeEvent" />
    </div>
  </div>
</template>

<script>
export default {//标注文字
  props: ['selectCountry', 'isColorByCountry', 'defaultAttribute','http','baseUrl'],
  data () {
    return {
      labelTextIndex: '索引1',
      labelTextdirection: '横排',
      labelTextArea: '123',
      indexFontType: '黑体',
      indexFontSize: 0,
      indexTextIsBold: '',
      indexTextIsItalics: '',
      indexTextFontUnderline: '',
      labelTextFontSpace: 0,
      labelTextFontWidth: 0,
      labelTextFontStroke: '',
      labelTextFontStrokeColor: 'rgb(255,0,0)',
      labelTextFontColor: 'rgb(255,0,0)',
      labelTextFontStrokeWidth: 0,
      labelTextRowSpace: 0,
      labelTextFlat: '居中',
      labelTextVertical: '居中',
      labelTextLeftSpace: 0,
      labelTextRightSpace: 0,
      labelTextTopSpace: 0,
      labelTextBottomSpace: 0,
      labelTextIndexSelectList: [],
      labelTextdirectionSelectList: [],
      labelTextFontTypeSelectList: [],
      labelTextFlatSelectList: [],
      labelTextVerticalSelectList: [],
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
    labelTextFontColorBoxClick () {
      this.$emit('styleCommonEventListener', {
        type: 'textLabelText_labelTextFontColorBoxClick'
      })
    },
    labelTextFontStrokeColorBoxClick () {
      this.$emit('styleCommonEventListener', {
        type: 'textLabelText_labelTextFontStrokeColorBoxClick'
      })
    },
    labelTextFontColorChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'textLabelText_labelTextFontColorChangeEvent',
        val
      })
    },
    labelTextFontStrokeColorChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'textLabelText_labelTextFontStrokeColorChangeEvent',
        val
      })
    },
    labelTextIndexChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'textLabelText_labelTextIndexChangeEvent',
        val
      })
    },
    labelTextdirectionChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'textLabelText_labelTextdirectionChangeEvent',
        val
      })
    },
    labelTextAreaChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'textLabelText_labelTextAreaChangeEvent',
        val
      })
    },
    indexFontTypeChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'textLabelText_indexFontTypeChangeEvent',
        val
      })
    },
    indexFontSizeChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'textLabelText_indexFontSizeChangeEvent',
        val
      })
    },
    indexTextIsBoldChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'textLabelText_indexTextIsBoldChangeEvent',
        val
      })
    },
    indexTextIsItalicsChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'textLabelText_indexTextIsItalicsChangeEvent',
        val
      })
    },
    indexTextFontUnderlineChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'textLabelText_indexTextFontUnderlineChangeEvent',
        val
      })
    },
    labelTextFontSpaceChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'textLabelText_labelTextFontSpaceChangeEvent',
        val
      })
    },
    labelTextFontWidthChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'textLabelText_labelTextFontWidthChangeEvent',
        val
      })
    },
    labelTextFontStrokeChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'textLabelText_labelTextFontStrokeChangeEvent',
        val
      })
    },
    labelTextFontStrokeColorChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'textLabelText_labelTextFontStrokeColorChangeEvent',
        val
      })
    },
    labelTextFontStrokeWidthChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'textLabelText_labelTextFontStrokeWidthChangeEvent',
        val
      })
    },
    labelTextRowSpaceChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'textLabelText_labelTextRowSpaceChangeEvent',
        val
      })
    },
    labelTextFlatChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'textLabelText_labelTextFlatChangeEvent',
        val
      })
    },
    labelTextVerticalChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'textLabelText_labelTextVerticalChangeEvent',
        val
      })
    },
    labelTextLeftSpaceChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'textLabelText_labelTextLeftSpaceChangeEvent',
        val
      })
    },
    labelTextRightSpaceChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'textLabelText_labelTextRightSpaceChangeEvent',
        val
      })
    },
    labelTextTopSpaceChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'textLabelText_labelTextTopSpaceChangeEvent',
        val
      })
    },
    labelTextBottomSpaceChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'textLabelText_labelTextBottomSpaceChangeEvent',
        val
      })
    },
  }
}
</script>

<style lang="scss" scoped>
.tsbhContentTextLabelText {
  padding: 16px 0px 4px 8px;
  .tsbhContentTextLabelTextRow {
    display: flex;
    margin-bottom: 4px;
    height: 28px;
    align-items: center;
  }
  .labelTextArea {
    width: 324px;
    height: 90px;
  }
  .tsbhContentTextContentSplitLine {
    height: 1px;
    background: #737373;
    margin: 2px 0 6px 0;
    width: 324px;
  }
  .labelTextIndex {
    width: 114px;
    margin-right: 58px;
  }
  .labelTextdirection {
    width: 152px;
  }
  .labelTextFontType {
    width: 120px;
    margin-right: 8px;
  }
  .labelTextFontSize {
    width: 60px;
    height: 100%;
    margin-right: 6px;
  }
  .labelTextFontColor {
    width: 28px;
    height: 28px;
    margin-right: 6px;
  }
  .labelTextFontBold {
    width: 28px;
    height: 28px;
    margin-right: 6px;
  }
  .labelTextFontItalics {
    width: 28px;
    height: 28px;
    margin-right: 6px;
  }
  .labelTextFontUnderline {
    width: 28px;
    height: 28px;
    margin-right: 6px;
  }
  .labelTextFontSpace {
    width: 78px;
    height: 100%;
    margin-right: 8px;
  }
  .labelTextFontWidth {
    width: 96px;
    height: 100%;
    margin-right: 8px;
  }
  .labelTextFontStroke {
    width: 52px;
    margin-right: 1px;
  }
  .labelTextFontStrokeColor {
    width: 28px;
    height: 28px;
    margin-right: 3px;
  }
  .labelTextFontStrokeWidth {
    width: 50px;
    height: 100%;
  }
  .labelTextRowSpace {
    width: 78px;
    height: 100%;
    margin-right: 10px;
  }
  .labelTextFlat {
    width: 108px;
    height: 100%;
    margin-right: 20px;
  }
  .labelTextVertical {
    width: 108px;
    height: 100%;
  }
  .labelTextLeftSpace {
    width: 114px;
    margin-right: 6px;
    height: 100%;
  }
  .labelTextRightSpace {
    width: 64px;
    height: 100%;
    margin-right: 6px;
  }
  .labelTextTopSpace {
    width: 64px;
    height: 100%;
    margin-right: 6px;
  }
  .labelTextBottomSpace {
    width: 64px;
    height: 100%;
  }
}
</style>