<template>
  <div class="tsbhStyleContainerMatchLabel">
    <div class="matchLabelList">
      <div class="matchLabelItem"
           v-for="(item,index) in gradeList"
           :key="index">
        <div class="matchLabelItemLabel">
          {{ item.label }}
        </div>
        <div class="matchLabelItemContent">

        </div>
      </div>
    </div>
    <div class="tsbhStyleContainerMatchLabelRow">
      <tsbhCheckbox label="自定义颜色"
                    v-model="isGradeColor"
                    @change="isGradeColorChangeEvent"
                    class="isGradeColor" />
      <qtColorEdit :http="http" :baseUrl="baseUrl" class="gradeColor"
                    :disabled="!isGradeColor"
                    @colorBoxClick="gradeColorBoxClick"
                    v-model="gradeColor"
                    @change="gradeColorChangeEvent"
                    :selectCountry="selectCountry"
                    :isColorByCountry="isColorByCountry" />
      <tsbhCheckbox label="自定义线宽"
                    v-model="isLineWidth"
                    @change="isLineWidthChangeEvent"
                    class="isLineWidth" />
      <tsbhNumberInput class="lineWidth"
                       :disabled="!isLineWidth"
                       v-model="lineWidth"
                       @change="lineWidthChangeEvent" />

    </div>
  </div>
</template>

<script>
export default {//搭配标号
  props: ['selectCountry', 'isColorByCountry', 'defaultAttribute','http','baseUrl'],
  data () {
    return {
      gradeList: [
        { label: '搭配点1' },
        { label: '搭配点2' },
        { label: '搭配点3' },
        { label: '搭配点4' }
      ],
      isGradeColor: false,
      isLineWidth: false,
      gradeColor: 'rgb(255,0,0)',
      lineWidth: 1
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
    gradeColorBoxClick () {
      this.$emit('styleCommonEventListener', {
        type: 'matchLabel_gradeColorBoxClick'
      })
    },
    gradeColorChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'matchLabel_gradeColorChangeEvent',
        val
      })
    },
    isGradeColorChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'matchLabel_isGradeColorChangeEvent',
        val
      })
    },
    isLineWidthChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'matchLabel_sLineWidthChangeEvent',
        val
      })
    },
    lineWidthChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'matchLabel_lineWidthChangeEvent',
        val
      })
    },
  }
}
</script>

<style lang="scss" scoped>
.tsbhStyleContainerMatchLabel {
  padding: 16px 0px 4px 8px;
  .matchLabelList {
    display: flex;
    flex-flow: wrap;
    .matchLabelItem {
      height: 28px;
      padding-right: 20px;
      display: flex;
      margin-bottom: 4px;
      align-items: center;
      .matchLabelItemLabel {
        font-size: 15px;
        margin-right: 5px;
      }
      .matchLabelItemContent {
        width: 28px;
        height: 28px;
        box-sizing: border-box;
        border: solid 1px #747474;
      }
    }
  }
  .tsbhStyleContainerMatchLabelRow {
    display: flex;
    margin-bottom: 4px;
    height: 28px;
    align-items: center;
    .isGradeColor {
      width: 98px;
      height: 28px;
      margin-right: 5px;
    }
    .gradeColor {
      width: 28px;
      height: 28px;
      margin-right: 18px;
    }
    .isLineWidth {
      width: 100px;
      height: 28px;
      margin-right: 4px;
    }
    .lineWidth {
      width: 74px;
      height: 28px;
    }
  }
}
</style>