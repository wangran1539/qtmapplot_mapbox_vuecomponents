<template>
  <div class="multiFlagContentText">
    <tsbhLabelTable class="multiFlagLabelTable"
                    v-model="multiFlagLabelTableData"
                    @change="multiFlagLabelTableDataChangeEvent"
                    type="multiFlag" />
    <div class="multiFlagContentTextRow">
      <tsbhSelect type='fontType'
                  v-model="multiFlagFontType"
                  @change="multiFlagFontTypeChangeEvent"
                  label="字体"
                  :selectList="multiFlagFontTypeSelectList"
                  class="multiFlagFontType" />
      <tsbhNumberInput class="multiFlagTextSize"
                       v-model="multiFlagTextSize"
                       @change="multiFlagTextSizeChangeEvent" />
      <qtColorEdit :http="http" :baseUrl="baseUrl" class="multiFlagTextColor"
                    @colorBoxClick="multiFlagTextColorBoxClick"
                    v-model="multiFlagTextColor"
                    @change="multiFlagTextColorChangeEvent"
                    colorType="text"
                    :selectCountry="selectCountry"
                    :isColorByCountry="isColorByCountry" />
      <tsbhBoldSwitch class="multiFlagTextBold"
                      v-model="multiFlagTextBold"
                      @change="multiFlagTextBoldChangeEvent" />
      <tsbhItalicsSwitch class="multiFlagTextItalics"
                         v-model="multiFlagTextItalics"
                         @change="multiFlagTextItalicsChangeEvent" />
    </div>
  </div>
</template>

<script>
export default {//多旗标号内部文字
  props: ['selectCountry', 'isColorByCountry', 'defaultAttribute','http','baseUrl'],
  data () {
    return {
      multiFlagFontType: '黑体',
      multiFlagTextSize: 0,
      multiFlagTextBold: '',
      multiFlagTextItalics: '',
      multiFlagTextColor: 'rgb(255,0,0)',
      multiFlagLabelTableData: [
        { type: '1', text: '2' },
        { type: '3', text: '4' },
        { type: '1', text: '1' }
      ],
      multiFlagFontTypeSelectList: []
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
    multiFlagTextColorBoxClick () {
      this.$emit('styleCommonEventListener', {
        type: 'multiFlag_multiFlagTextColorBoxClick'
      })
    },
    multiFlagLabelTableDataChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'multiFlag_multiFlagLabelTableDataChangeEvent',
        val
      })
    },
    multiFlagTextColorChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'multiFlag_multiFlagTextColorChangeEvent',
        val
      })
    },
    multiFlagFontTypeChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'multiFlag_multiFlagFontTypeChangeEvent',
        val
      })
    },
    multiFlagTextSizeChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'multiFlag_multiFlagTextSizeChangeEvent',
        val
      })
    },
    multiFlagTextBoldChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'multiFlag_multiFlagTextBoldChangeEvent',
        val
      })
    },
    multiFlagTextItalicsChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'multiFlag_multiFlagTextItalicsChangeEvent',
        val
      })
    },
  }
}
</script>

<style lang="scss" scoped>
.multiFlagContentText {
  padding: 16px 0px 4px 8px;
  .multiFlagLabelTable {
    margin-bottom: 4px;
    height: 120px;
    width: 324px;
  }
  .multiFlagContentTextRow {
    display: flex;
    margin-bottom: 4px;
    height: 28px;
    align-items: center;
    .multiFlagFontType {
      width: 156px;
      margin-right: 6px;
    }

    .multiFlagTextSize {
      width: 60px;
      height: 100%;
      margin-right: 6px;
    }
    .multiFlagTextColor,
    .multiFlagTextBold,
    .multiFlagTextItalics {
      width: 28px;
      height: 28px;
      margin-right: 6px;
    }
    .multiFlagTextItalics {
      margin-right: 0;
    }
  }
}
</style>