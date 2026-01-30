<template>
  <div class="tsbhSlider"
       :style="isDisabled ? `cursor: not-allowed;` : ''">
    <span class="tsbhSliderLabel"
          v-if="label"
          :style="isDisabled ? 'color:#c0c4cc;' : ''">
      {{label}}
    </span>
    <slider class="sliderContainer"
            v-show="direction!=='vertical'"
            @sliderChange="sliderChange"
            @upChange="upChange"
            :maxNum="+maxNum || 100"
            :minNum="+minNum || 0"
            :isDisabled="isDisabled"
            v-model="copyValue" />
    <verticalSlider class="sliderContainer"
            v-show="direction==='vertical'"
            @sliderChange="sliderChange"
            :maxNum="+maxNum || 100"
            :minNum="+minNum || 0"
            :isDisabled="isDisabled"
            v-model="copyValue" />
  </div>
</template>

<script>
import slider from './slider.vue'
import verticalSlider from './verticalSlider.vue'

export default {
  name: 'tsbhSlider',
  props: ['label', 'value', 'maxNum', 'minNum', 'disabled','direction'],
  model: {
    prop: "value",
    event: "change",
  },
  components: {
    slider,
    verticalSlider
  },
  watch: {
    copyValue () {
      this.$emit('change', this.copyValue)
    },
    value () {
      this.copyValue = this.value
    },
    disabled () {
      this.updateDisabled()
    },
  },
  created () {
    this.updateDisabled()
  },
  data () {
    return {
      copyValue: this.value,
      isDisabled: false
    }
  },
  methods: {
    updateDisabled () {
      if (this.disabled === '') {
        this.isDisabled = true
      } else {
        this.isDisabled = Boolean(this.disabled)
      }
    },
    sliderChange (val) {
      this.$emit('sliderChange', val)
    },
    upChange (val) {
      this.$emit('upChange', val)
    },
  }
}
</script>

<style lang="scss" scoped>
.tsbhSlider {
  display: flex;
  align-items: center;
  .tsbhSliderLabel {
    font-size: 15px;
    margin-right: 5px;
  }
  .sliderContainer {
    flex: 1;
  }
}
</style>