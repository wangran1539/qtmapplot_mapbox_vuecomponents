<template>
  <div class="tsbhStyleContainerSizeRotate">
    <div class="tsbhStyleContainerSizeRotateRow">
      <tsbhNumberInput label="宽度"
                       :maxNum="9999"
                       v-model="gradeWidth"
                       @change="gradeWidthChangeEvent"
                       class="gradeWidth" />
      <div class="aspectRatio"
           :style="isWHProportionDisabled ? 'cursor:not-allowed;' : ''"
           @click="changeIsWHProportion"
           v-html="isWHProportion ? svgConfig.aspectRatioLock : svgConfig.aspectRatioUnLock"></div>
      <tsbhNumberInput label="高度"
                       :maxNum="9999"
                       v-model="gradeHeight"
                       @change="gradeHeightChangeEvent"
                       class="gradeHeight" />
      <tsbhNumberInput label="角度"
                       :maxNum="360"
                       v-model="gradeRotate"
                       @change="gradeRotateChangeEvent"
                       class="gradeRotate" />

    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {//大小与旋转
  props: ['defaultAttribute'],
  data () {
    return {
      svgConfig,
      gradeWidth: 20,
      gradeHeight: 15,
      gradeRotate: 180,
      isWHProportion: true,//是否长宽比
      WHProportion: [4, 3],
      isWHProportionDisabled: false,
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
    changeIsWHProportion () {
      if (this.isWHProportionDisabled) return
      this.isWHProportion = !this.isWHProportion
      if (this.isWHProportion) {
        this.WHProportion = [this.gradeWidth, this.gradeHeight]
      }
      this.$emit('styleCommonEventListener', {
        type: 'gradeWHProportionChangeEvent',
        val: { isWHProportion: this.isWHProportion, WHProportion: this.WHProportion }
      })
    },
    gradeWidthChangeEvent (val) {
      if (this.isWHProportion) {
        this.gradeHeight = Math.round(val / this.WHProportion[0] * this.WHProportion[1])
        this.$emit('styleCommonEventListener', {
          type: 'gradeHeightChangeEvent',
          val: this.gradeHeight
        })
      }
      this.$emit('styleCommonEventListener', {
        type: 'gradeWidthChangeEvent',
        val
      })
    },
    gradeHeightChangeEvent (val) {
      if (this.isWHProportion) {
        this.gradeWidth = Math.round(val / this.WHProportion[1] * this.WHProportion[0])
        this.$emit('styleCommonEventListener', {
          type: 'gradeWidthChangeEvent',
          val: this.gradeWidth
        })
      }
      this.$emit('styleCommonEventListener', {
        type: 'gradeHeightChangeEvent',
        val
      })
    },
    gradeRotateChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'gradeRotateChangeEvent',
        val
      })
    },
  }
}
</script>

<style lang="scss" scoped>
.tsbhStyleContainerSizeRotate {
  padding: 16px 0px 4px 8px;
  display: flex;
  .tsbhStyleContainerSizeRotateRow {
    display: flex;
    margin-bottom: 4px;
    height: 28px;
    align-items: center;
    .gradeWidth {
      width: 90px;
      height: 28px;
      margin-right: 4px;
    }
    .aspectRatio {
      width: 28px;
      height: 28px;
      margin-right: 3px;
      cursor: pointer;
      user-select: none;
    }
    .gradeHeight {
      width: 90px;
      height: 28px;
      margin-right: 12px;
    }
    .gradeRotate {
      width: 90px;
      height: 28px;
    }
  }
}
</style>