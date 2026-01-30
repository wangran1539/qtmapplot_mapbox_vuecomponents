<template>
  <div class="tsbhStyleContainerOutText">
    <div class="tsbhStyleContainerOutTextRow">
      <tsbhSelect type='outTextPosition'
                  v-model="outTextPosition"
                  @change="outTextPositionChangeEvent"
                  label="位置"
                  :selectList="textIndexSelectList"
                  class="textIndex" />
      <tsbhTextInput class="indexInput"
                     v-model="outTextContent"
                     @change="outTextContentChangeEvent" />
    </div>
    <div class="tsbhStyleContainerOutTextRow">
      <tsbhSelect type='fontType'
                  v-model="outTextFontType"
                  @change="outTextFontTypeChangeEvent"
                  label="字体"
                  :selectList="fontTypeSelectList"
                  class="fontType" />
      <tsbhNumberInput class="outsideTextSize"
                       v-model="outTextFontSize"
                       @change="outTextFontSizeChangeEvent" />
      <qtColorEdit :http="http" :baseUrl="baseUrl" class="outsideTextColor"
                    @colorBoxClick="outTextColorBoxClick"
                    v-model="outTextColor"
                    @change="outTextColorChangeEvent"
                    colorType="text"
                    :selectCountry="selectCountry"
                    :isColorByCountry="isColorByCountry" />
      <tsbhBoldSwitch class="outsideTextBold"
                      v-model="outTextFontIsBold"
                      @change="outTextFontIsBoldChangeEvent" />
      <tsbhItalicsSwitch class="outsideTextItalics"
                         v-model="outTextFontIsItalics"
                         @change="outTextFontIsItalicsChangeEvent" />
    </div>
    <div class="tsbhStyleContainerOutTextRow"
         v-if="windthConfig.length > 0">
      <tsbhNumberInput label="队标间隔"
                       v-if="windthConfig.includes('outTextInterval')"
                       v-model="outTextInterval"
                       @change="outTextIntervalChangeEvent"
                       class="outTextInterval" />
      <tsbhNumberInput label="字间距"
                       v-if="windthConfig.includes('outTextSpace')"
                       v-model="outTextSpace"
                       @change="outTextSpaceChangeEvent"
                       class="outTextSpace" />
      <tsbhNumberInput label="字宽"
                       v-if="windthConfig.includes('outTextWidth')"
                       :maxNum="200"
                       :minNum="50"
                       v-model="outTextWidth"
                       @change="outTextWidthChangeEvent"
                       unit="%"
                       class="outTextWidth" />
    </div>
    <div class="tsbhStyleContainerOutTextRow">
      <tsbhCheckbox label="背景"
                    v-model="outTextIsBackground"
                    @change="outTextIsBackgroundChangeEvent"
                    class="outTextIsBackground" />
      <qtColorEdit :http="http" :baseUrl="baseUrl" class="outTextBackgroundColor"
                    :disabled="!outTextIsBackground"
                    @colorBoxClick="outTextBackgroundColorBoxClick"
                    v-model="outTextBackgroundColor"
                    @change="outTextBackgroundColorChangeEvent" />
      <tsbhNumberInput class="outTextBackgroundTransparent"
                       :disabled="!outTextIsBackground"
                       unit="%"
                       v-model="outTextBackgroundTransparent"
                       @change="outTextBackgroundTransparentChangeEvent" />
      <tsbhCheckbox label="描边"
                    v-model="outTextIsStroke"
                    @change="outTextIsStrokeChangeEvent"
                    class="outTextIsStroke" />
      <qtColorEdit :http="http" :baseUrl="baseUrl" class="outTextStrokeColor"
                    :disabled="!outTextIsStroke"
                    @colorBoxClick="outTextStrokeColorBoxClick"
                    v-model="outTextStrokeColor"
                    @change="outTextStrokeColorChangeEvent" />
      <tsbhNumberInput class="outTextStrokeWidth"
                       :disabled="!outTextIsStroke"
                       v-model="outTextStrokeWidth"
                       @change="outTextStrokeWidthChangeEvent" />
    </div>
  </div>
</template>

<script>
export default {//注记
  props: ['selectCountry', 'isColorByCountry', 'defaultAttribute','http','baseUrl'],
  data () {
    return {
      outTextPosition: '下',
      outTextContent: '战斗机',
      outTextFontType: '黑体',
      outTextFontSize: 15,
      outTextFontIsBold: false,
      outTextFontIsItalics: false,
      outTextInterval: 0,
      outTextSpace: 0,
      outTextWidth: 100,
      outTextIsBackground: false,
      outTextBackgroundTransparent: 0,
      outTextIsStroke: false,
      outTextStrokeWidth: 3,
      outTextColor: 'rgb(255,0,0)',
      outTextBackgroundColor: 'rgb(255,0,0)',
      outTextStrokeColor: 'rgb(255,0,0)',
      textIndexSelectList: [],
      fontTypeSelectList: [],
      windthConfig: ['outTextInterval', 'outTextSpace', 'outTextWidth'],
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
    outTextColorBoxClick () {
      this.$emit('styleCommonEventListener', {
        type: 'outsideText_outTextColorBoxClick'
      })
    },
    outTextBackgroundColorBoxClick () {
      this.$emit('styleCommonEventListener', {
        type: 'outsideText_outTextBackgroundColorBoxClick'
      })
    },
    outTextStrokeColorBoxClick () {
      this.$emit('styleCommonEventListener', {
        type: 'outsideText_outTextStrokeColorBoxClick'
      })
    },
    outTextColorChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'outsideText_outTextColorChangeEvent',
        val
      })
    },
    outTextBackgroundColorChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'outsideText_outTextBackgroundColorChangeEvent',
        val
      })
    },
    outTextStrokeColorChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'outsideText_outTextStrokeColorChangeEvent',
        val
      })
    },
    outTextPositionChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'outsideText_outTextPositionChangeEvent',
        val
      })
    },
    outTextContentChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'outsideText_outTextContentChangeEvent',
        val
      })
    },
    outTextFontTypeChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'outsideText_outTextFontTypeChangeEvent',
        val
      })
    },
    outTextFontSizeChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'outsideText_outTextFontSizeChangeEvent',
        val
      })
    },
    outTextFontIsBoldChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'outsideText_outTextFontIsBoldChangeEvent',
        val
      })
    },
    outTextFontIsItalicsChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'outsideText_outTextFontIsItalicsChangeEvent',
        val
      })
    },
    outTextIntervalChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'outsideText_outTextIntervalChangeEvent',
        val
      })
    },
    outTextSpaceChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'outsideText_outTextSpaceChangeEvent',
        val
      })
    },
    outTextWidthChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'outsideText_outTextWidthChangeEvent',
        val
      })
    },
    outTextIsBackgroundChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'outsideText_outTextIsBackgroundChangeEvent',
        val
      })
    },
    outTextBackgroundTransparentChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'outsideText_outTextBackgroundTransparentChangeEvent',
        val
      })
    },
    outTextIsStrokeChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'outsideText_outTextIsStrokeChangeEvent',
        val
      })
    },
    outTextStrokeWidthChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'outsideText_outTextStrokeWidthChangeEvent',
        val
      })
    },

  }
}
</script>

<style lang="scss" scoped>
.tsbhStyleContainerOutText {
  padding: 16px 0px 4px 8px;
  .tsbhStyleContainerOutTextRow {
    display: flex;
    margin-bottom: 4px;
    height: 28px;
    align-items: center;
    .textIndex {
      width: 110px;
      height: 28px;
      margin-right: 10px;
    }
    .indexInput {
      width: 197px;
      height: 28px;
    }
    .fontType {
      width: 152px;
      height: 28px;
      margin-right: 8px;
    }
    .outsideTextSize {
      width: 58px;
      height: 28px;
      margin-right: 5px;
    }
    .outsideTextColor {
      width: 28px;
      height: 28px;
      margin-right: 5px;
    }
    .outsideTextBold {
      width: 28px;
      height: 28px;
      margin-right: 5px;
    }
    .outsideTextItalics {
      width: 28px;
      height: 28px;
      margin-right: 5px;
    }
    .outTextInterval {
      width: 109px;
      height: 28px;
      margin-right: 3px;
    }
    .outTextSpace {
      width: 108px;
      height: 28px;
      margin-right: 3px;
    }
    .outTextWidth {
      width: 94px;
      height: 28px;
    }
    .outTextIsBackground {
      margin-right: 3px;
    }
    .outTextBackgroundColor {
      width: 28px;
      height: 28px;
      margin-right: 5px;
    }
    .outTextBackgroundTransparent {
      width: 70px;
      height: 28px;
      margin-right: 15px;
    }
    .outTextIsStroke {
      margin-right: 5px;
    }
    .outTextStrokeColor {
      width: 28px;
      height: 28px;
      margin-right: 5px;
    }
    .outTextStrokeWidth {
      width: 58px;
      height: 28px;
    }
  }
}
</style>