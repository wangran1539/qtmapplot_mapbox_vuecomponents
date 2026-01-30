<template>
  <div class="tsbhStyleContainerContentText">
    <div class="tsbhStyleContainerContentTextRow">
      <tsbhSelect type='contentTextIndex'
                  v-model="contentTextIndex"
                  @change="contentTextIndexChangeEvent"
                  label="索引"
                  :selectList="textIndexSelectList"
                  class="textIndex" />
      <tsbhTextInput class="indexInput"
                     v-model="indexTextContent"
                     @change="indexTextContentChangeEvent"
                     inputPlaceholder="输入文字内容" />
    </div>
    <div class="tsbhStyleContainerContentTextRow">
      <tsbhSelect type='fontType'
                  v-model="indexFontType"
                  @change="indexFontTypeChangeEvent"
                  label="字体"
                  :selectList="fontTypeSelectList"
                  class="fontType" />
      <tsbhNumberInput class="contentTextSize"
                       v-model="indexFontSize"
                       @change="indexFontSizeChangeEvent" />
      <qtColorEdit :http="http" :baseUrl="baseUrl" class="contentTextColor"
                    @colorBoxClick="contentTextColorBoxClick"
                    v-model="contentTextColor"
                    @change="contentTextColorChangeEvent"
                    colorType="text"
                    :selectCountry="selectCountry"
                    :isColorByCountry="isColorByCountry" />
      <tsbhBoldSwitch class="contentTextBold"
                      v-model="indexTextIsBold"
                      @change="indexTextIsBoldChangeEvent" />
      <tsbhItalicsSwitch class="contentTextItalics"
                         v-model="indexTextIsItalics"
                         @change="indexTextIsItalicsChangeEvent" />
    </div>
  </div>
</template>

<script>
export default {//内部文字
  props: ['selectCountry', 'isColorByCountry', 'defaultAttribute','http','baseUrl'],
  data () {
    return {
      contentTextIndex: '索引1',
      indexTextContent: '',//索引文字内容
      indexFontType: '黑体',//索引文字字体
      indexFontSize: 15,
      indexTextIsBold: false,
      indexTextIsItalics: false,
      contentTextColor: 'rgb(255,0,0)',
      textIndexSelectList: [],
      fontTypeSelectList: []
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
    contentTextColorBoxClick () {
      this.$emit('styleCommonEventListener', {
        type: 'contentText_contentTextColorBoxClick'
      })
    },
    contentTextColorChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'contentText_contentTextColorChangeEvent',
        val
      })
    },
    contentTextIndexChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'contentText_contentTextIndexChangeEvent',
        val
      })
    },
    indexTextContentChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'contentText_indexTextContentChangeEvent',
        val
      })
    },
    indexFontTypeChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'contentText_indexFontTypeChangeEvent',
        val
      })
    },
    indexFontSizeChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'contentText_indexFontSizeChangeEvent',
        val
      })
    },
    indexTextIsBoldChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'contentText_indexTextIsBoldChangeEvent',
        val
      })
    },
    indexTextIsItalicsChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'contentText_indexTextIsItalicsChangeEvent',
        val
      })
    },
  }
}
</script>

<style lang="scss" scoped>
.tsbhStyleContainerContentText {
  padding: 16px 0px 4px 8px;
  .tsbhStyleContainerContentTextRow {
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
    .contentTextSize {
      width: 58px;
      height: 28px;
      margin-right: 5px;
    }
    .contentTextColor {
      width: 28px;
      height: 28px;
      margin-right: 5px;
    }
    .contentTextBold {
      width: 28px;
      height: 28px;
      margin-right: 5px;
    }
    .contentTextItalics {
      width: 28px;
      height: 28px;
      margin-right: 5px;
    }
  }
}
</style>