<template>
  <div class="tsbhSliderContent"
       ref="tsbhSliderContent"
       @click="tsbhSliderLineClick"
       >
    <div class="tsbhSliderLine"
         :style="isDisabled ? `cursor: not-allowed;` : ''"
         >
    </div>
    <div class="tsbhSliderSlide"
         :style="isDisabled ? `cursor: not-allowed;` : ''"
         ref="tsbhSliderSlide"
         @mousedown="tsbhSliderSlideDown">
    </div>
  </div>
</template>

<script>
export default {
  props: ['value', 'maxNum', 'minNum', 'isDisabled'],
  model: {
    prop: "value",
    event: "change",
  },
  data () {
    return {
      sliderTop: 0
    }
  },
  mounted () {
    this.updateSlideTop()
  },
  watch: {
    value () {
      this.updateSlideTop()
    }
  },
  methods: {
    //整个滑块条可以理解为0%~100%  下面两个函数为根据最大最小值和百分比计算出当前滑块的值
    top2val (topNum) {
      const baseNum = this.maxNum - this.minNum
      return Math.round((topNum / 100 * baseNum + this.minNum)*100)/100
    },
    val2top (valNum) {
      const baseNum = this.maxNum - this.minNum
      return Math.round((valNum - this.minNum) * 100 / baseNum)
    },
    updateSlideTop () {
      this.$refs.tsbhSliderSlide.style.top = this.val2top(this.value) + '%'
    },
    tsbhSliderSlideDown () {
        if (this.isDisabled) return
        document.addEventListener('mousemove', this.tsbhSliderSlideMove)
        document.addEventListener('mouseup', this.tsbhSliderSlideUp)
    },
    tsbhSliderSlideMove (e) {
      const slideHeight = this.$refs.tsbhSliderContent.clientHeight 
      const clientY = this.$refs.tsbhSliderContent.getBoundingClientRect().y
      let slideY = e.clientY - clientY
      //避免滑块移出滑块条
      if (slideY < 0) slideY = 0
      if (slideY > slideHeight) slideY = slideHeight
      const tsbhSliderSlideTop = Math.ceil(slideY / slideHeight * 100)
      this.$emit('change', this.top2val(tsbhSliderSlideTop))
      this.$emit('sliderChange', this.top2val(tsbhSliderSlideTop))
    },
    tsbhSliderSlideUp () {
      document.removeEventListener('mousemove', this.tsbhSliderSlideMove)
      document.removeEventListener('mouseup', this.tsbhSliderSlideUp)
    },
    tsbhSliderLineClick (e) {
      if (this.isDisabled) return
      const tsbhSliderSlideTop = Math.ceil(e.offsetY / (this.$refs.tsbhSliderContent.clientHeight ) * 100)
      this.$emit('change', this.top2val(tsbhSliderSlideTop))
      this.$emit('sliderChange', this.top2val(tsbhSliderSlideTop))
    },
  }
}
</script>

<style lang="scss" scoped>
.tsbhSliderContent {
    position: relative;
    display: flex;
    align-items: center;
    height: 100%;
    width: 3px;
    padding: 10px 0 ;
    cursor: pointer;
    .tsbhSliderLine {
        width: 3px;
        height: 100%;
        background: #4c73aa;
        cursor: pointer;
        user-select: none;
        position: absolute;
    }
    .tsbhSliderSlide {
        width: 8px;
        height: 8px;
        border: 1px solid #4c73aa;
        background: #ffe2a6;
        position: absolute;
        border-radius: 50%;
        cursor: pointer;
        user-select: none;
        left: -3px;
    }
}
</style>