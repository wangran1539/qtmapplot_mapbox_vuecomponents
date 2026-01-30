<template>
  <div class="tsbhContentLineContentText">
    <div class="tsbhContentLineContentTextRow">
      <tsbhTextInput inputPlaceholder="输入文字内容"
                     v-model="lineContentText"
                     @change="lineContentTextChangeEvent"
                     class="lineContentTextInput" />
    </div>

    <div class="tsbhContentLineContentTextRow">
      <tsbhSelect type='fontType'
                  v-model="lineFontType"
                  @change="lineFontTypeChangeEvent"
                  label="字体"
                  :selectList="lineTextfontTypeSelectList"
                  class="lineTextfontType" />
      <tsbhNumberInput class="contentTextSize"
                       v-model="lineFontSize"
                       @change="lineFontSizeChangeEvent" />
      <qtColorEdit :http="http" :baseUrl="baseUrl" class="lineTextColor"
                    @colorBoxClick="lineTextColorBoxClick"
                    v-model="lineTextColor"
                    @change="lineTextColorChangeEvent"
                    colorType="text"
                    :selectCountry="selectCountry"
                    :isColorByCountry="isColorByCountry" />
      <tsbhBoldSwitch class="lineTextBold"
                      v-model="lineTextIsBold"
                      @change="lineTextIsBoldChangeEvent" />
      <tsbhItalicsSwitch class="lineTextItalics"
                         v-model="lineTextIsItalics"
                         @change="lineTextIsItalicsChangeEvent" />
    </div>

    <div class="tsbhContentLineContentTextRow">
      <tsbhSelect type='fontType'
                  v-model="textPositon"
                  @change="textPositonChangeEvent"
                  label="位置"
                  :selectList="textPositonSelectList"
                  class="textPositon" />
      <tsbhCheckbox label="描边"
                    v-model="isStroke"
                    @change="isStrokeChangeEvent"
                    class="lineisStroke" />
      <qtColorEdit :http="http" :baseUrl="baseUrl" class="lineStrokeColor"
                    :disabled="!isStroke"
                    @colorBoxClick="lineStrokeColorBoxClick"
                    v-model="lineStrokeColor"
                    @change="lineStrokeColorChangeEvent" />
      <tsbhNumberInput class="lineStrokeWidth"
                       :disabled="!isStroke"
                       v-model="lineStrokeWidth"
                       @change="lineStrokeWidthChangeEvent" />
    </div>
  </div>
</template>

<script>
export default {//线状标号内部文字
  props: ['selectCountry', 'isColorByCountry', 'defaultAttribute','http','baseUrl'],
  data () {
    return {
      lineContentText: '',
      lineFontType: '黑体',//索引文字字体
      lineFontSize: 15,
      lineTextIsBold: false,
      lineTextIsItalics: false,
      textPositon: '线上',
      isStroke: false,
      lineStrokeWidth: 3,
      lineTextColor: 'rgb(255,0,0)',
      lineStrokeColor: 'rgb(255,0,0)',
      lineTextfontTypeSelectList: [],
      textPositonSelectList: [],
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
    lineTextColorBoxClick () {
      this.$emit('styleCommonEventListener', {
        type: 'lineContentText_lineTextColorBoxClick'
      })
    },
    lineStrokeColorBoxClick () {
      this.$emit('styleCommonEventListener', {
        type: 'lineContentText_lineStrokeColorBoxClick'
      })
    },
    lineContentTextChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'lineContentText_lineContentTextChangeEvent',
        val
      })
    },
    lineTextColorChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'lineContentText_lineTextColorChangeEvent',
        val
      })
    },
    lineStrokeColorChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'lineContentText_lineStrokeColorChangeEvent',
        val
      })
    },
    lineFontTypeChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'lineContentText_lineFontTypeChangeEvent',
        val
      })
    },
    lineFontSizeChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'lineContentText_lineFontSizeChangeEvent',
        val
      })
    },
    lineTextIsBoldChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'lineContentText_lineTextIsBoldChangeEvent',
        val
      })
    },
    lineTextIsItalicsChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'lineContentText_lineTextIsItalicsChangeEvent',
        val
      })
    },
    textPositonChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'lineContentText_textPositonChangeEvent',
        val
      })
    },
    isStrokeChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'lineContentText_isStrokeChangeEvent',
        val
      })
    },
    lineStrokeWidthChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'lineContentText_lineStrokeWidthChangeEvent',
        val
      })
    },
  }
}
</script>

<style lang="scss" scoped>
.tsbhContentLineContentText {
  padding: 16px 0px 4px 8px;
  .tsbhContentLineContentTextRow {
    display: flex;
    margin-bottom: 4px;
    height: 28px;
    align-items: center;
  }
  .lineContentTextInput {
    width: 326px;
    height: 100%;
  }
  .lineTextfontType {
    width: 157px;
    margin-right: 7px;
  }
  .contentTextSize {
    width: 60px;
    height: 100%;
    margin-right: 6px;
  }
  .lineTextColor {
    width: 28px;
    height: 28px;
    margin-right: 6px;
  }
  .lineTextBold {
    width: 28px;
    height: 28px;
    margin-right: 6px;
  }
  .lineTextItalics {
    width: 28px;
    height: 28px;
  }
  .textPositon {
    width: 114px;
    margin-right: 56px;
  }
  .lineisStroke {
    width: 60px;
  }
  .lineStrokeColor {
    width: 28px;
    height: 28px;
    margin-right: 6px;
  }
  .lineStrokeWidth {
    width: 62px;
    height: 100%;
  }
}
</style>