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
      sliderLeft: 0,
      clickStop:false
    }
  },
  mounted () {
    this.updateSlideLeft()
  },
  watch: {
    value () {
        this.updateSlideLeft()
    }
  },
  methods: {
    //整个滑块条可以理解为0%~100%  下面两个函数为根据最大最小值和百分比计算出当前滑块的值
    left2val (leftNum) {
      const baseNum = this.maxNum - this.minNum
      return Math.round((leftNum / 100 * baseNum + this.minNum)*100)/100
    },
    val2left (valNum) {
      const baseNum = this.maxNum - this.minNum
      return Math.round((valNum - this.minNum) * 100 / baseNum)
    },
    updateSlideLeft () {
      this.$refs.tsbhSliderSlide.style.left = this.val2left(this.value) + '%'
    },
    tsbhSliderSlideDown () {
      if (this.isDisabled) return
      document.addEventListener('mousemove', this.tsbhSliderSlideMove)
      document.addEventListener('mouseup', this.tsbhSliderSlideUp)
    },
    tsbhSliderSlideMove (e) {
        const slideWidth = this.$refs.tsbhSliderContent.clientWidth + 6
        const clientX = this.$refs.tsbhSliderContent.getBoundingClientRect().x
        let slideX = e.clientX - clientX
        //避免滑块移出滑块条
        if (slideX < 0) slideX = 0
        if (slideX > slideWidth) slideX = slideWidth
        const tsbhSliderSlideLeft = Math.ceil(slideX / slideWidth * 100)
        this.$emit('change', this.left2val(tsbhSliderSlideLeft))
        this.$emit('sliderChange', this.left2val(tsbhSliderSlideLeft))
    },
    tsbhSliderSlideUp (e) {
        //preventDefault
        this.clickStop = true  //这里这个鼠标移动按起的时候会触发他的click事件 会再次调用一下点击事件 改变value的值  所以加一层判断限定即可 
        setTimeout(() =>{
            this.clickStop = false
        },100)
        document.removeEventListener('mousemove', this.tsbhSliderSlideMove)
        document.removeEventListener('mouseup', this.tsbhSliderSlideUp)
        this.$emit('upChange', this.value)
    },
    tsbhSliderLineClick (e) {
        if (this.isDisabled) return
        if (this.clickStop) return
        const tsbhSliderSlideLeft = Math.ceil(e.offsetX / (this.$refs.tsbhSliderContent.clientWidth + 6) * 100)
        this.$emit('change', this.left2val(tsbhSliderSlideLeft))
        this.$emit('sliderChange', this.left2val(tsbhSliderSlideLeft))
        this.$emit('upChange', this.left2val(tsbhSliderSlideLeft))
    },
  }
}
</script>

<style lang="scss" scoped>
.tsbhSliderContent {
    position: relative;
    display: flex;
    align-items: center;
    min-height: 12px;
    padding: 10px 0;
    cursor: pointer;
    .tsbhSliderLine {
        width: calc(100% + 6px);
        height: 3px;
        background: #cfcfcf;
        cursor: pointer;
        user-select: none;
        position: absolute;
    }
    .tsbhSliderSlide {
        width: 6px;
        height: 12px;
        background: #7d7d7d;
        position: absolute;
        cursor: pointer;
        user-select: none;
        left: 0%;
    }
}
</style>