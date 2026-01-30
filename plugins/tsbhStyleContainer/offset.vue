<template>
  <div class="tsbhStyleContainerOffset">
    <div class="tsbhStyleContainerOffsetRow">
      <tsbhCheckbox label="标号偏移"
                    v-model="isGradeOffset"
                    @change="isGradeOffsetChangeEvent"
                    class="gradeOffset" />
      <tsbhRadio label="直线"
                 radioKey="straightLine"
                 v-model="gradeOffsetType"
                 class="straightLine" />
      <tsbhRadio label="折线"
                 radioKey="brokenLine"
                 v-model="gradeOffsetType"
                 class="brokenLine" />
      <tsbhCheckbox label="宽度渐变"
                    v-model="isWidthGradient"
                    @change="isWidthGradientChangeEvent"
                    class="widthGradient" />
    </div>
  </div>
</template>

<script>
export default {
  props: ['defaultAttribute'],
  data () {
    return {
      isGradeOffset: false,
      gradeOffsetType: 'straightLine',
      isWidthGradient: true,
    }
  },
  created () {
    for (let i in this.defaultAttribute) {
      this[i] = this.defaultAttribute[i]
    }
  },
  watch: {
    gradeOffsetType (val) {
      this.$emit('styleCommonEventListener', {
        type: 'offset_gradeOffsetTypeChangeEvent',
        val
      })
    },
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
    isGradeOffsetChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'offset_isGradeOffsetChangeEvent',
        val
      })
    },

    isWidthGradientChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'offset_isWidthGradientChangeEvent',
        val
      })
    },
  }
}
</script>

<style lang="scss" scoped>
.tsbhStyleContainerOffset {
  padding: 16px 0px 4px 8px;
  .tsbhStyleContainerOffsetRow {
    display: flex;
    margin-bottom: 4px;
    height: 28px;
    align-items: center;
    .gradeOffset {
      width: 100px;
      height: 28px;
    }
    .straightLine {
      width: 52px;
      height: 28px;
      margin-right: 10px;
    }
    .brokenLine {
      width: 52px;
      height: 28px;
      margin-right: 20px;
    }
    .widthGradient {
      width: 84px;
      height: 28px;
    }
  }
}
</style>