<template>
  <div class="tsbhNumberInput"
       :style="isDisabled ? `cursor: not-allowed;` : ''">
    <span class="tsbhNumberInputLabel"
          :style="isDisabled ? 'color:#c0c4cc;' : ''"
          v-if="label">
      {{ label }}
    </span>
    <input type="text"
           ref="nmberInputIndex"
           :style="isDisabled ? `cursor: not-allowed;color:#c0c4cc;` : ''"
           :disabled="isDisabled"
           :value="msToTime()"
      @keydown.enter="keydownEnter"
           @blur="changeData"
           @focus="inputFocus">
    <div class="tsbhNumberInputAddBox" @click="numberInputAddClick"></div>
    <div class="tsbhNumberInputAdd"
        v-show="btnVisible"
        :style="isDisabled ? `cursor: not-allowed;` : ''"
        @click="numberInputAddClick"
        ></div>
    <div class="tsbhNumberInputReduceBox" @click="numberInputReduceClick"></div>
    <div class="tsbhNumberInputReduce" 
         v-show="btnVisible"
         :style="isDisabled ? `cursor: not-allowed;` : ''"
         @click="numberInputReduceClick"
         ></div>
  </div>
</template>

<script>
export default {
  name: 'qtTimeInput',
  props: {
    step: {
      type: Number,
      default: () => {
        return 1000
      }
    },
    value: {
      type: Number,
      default: () => {
        return 0
      }
    },
    maxNum: {
      type: Number,
      default: () => {
        return Infinity
      }
    },
    minNum: {
      type: Number,
      default: () => {
        return 0
      }
    },
    label: {
      type: String
    },
    disabled: {

    },
    btnVisible: {
      type: Boolean,
      default: true
    },

  },
  model: {
    prop: "value",
    event: "change",
  },
  watch: {
    disabled () {
      this.refreshDisabledStatus()
    }
  },
  data () {
    return {
      isDisabled: false
    }
  },
  created () {
    this.refreshDisabledStatus()
  },
  methods: {
    valueFilter () {
      return Math.round(this.value * 100) / 100
    },
    msToTime(){
      var seconds = parseInt((this.value/1000)%60)
      var minutes = parseInt((this.value/(1000*60))%60)
      var hours = parseInt((this.value/(1000*60*60)))
      hours = (hours < 10) ? '0' + hours : hours
      minutes = (minutes < 10) ? '0' + minutes : minutes
      seconds = (seconds < 10) ? '0' + seconds : seconds
      return hours + ':' + minutes + ':' + seconds
    },
    timeToMs(hours,minutes,seconds){
      return seconds * 1000 + minutes * 60 * 1000 + hours * 60 * 60 * 1000
    },
    refreshDisabledStatus () {
      if (this.disabled === '') {
        this.isDisabled = true
      } else {
        this.isDisabled = Boolean(this.disabled)
      }
    },

    numberInputAddClick () {
      if (this.isDisabled) return
      this.$emit('change', this.countNum(this.value, 1))
      this.$emit('input', this.countNum(this.value, 1))
    },
    numberInputReduceClick () {
      if (this.isDisabled) return
      this.$emit('change', this.countNum(this.value, -1))
      this.$emit('input', this.countNum(this.value, -1))
    },
    keydownEnter() {
      this.$emit("keydownEnter", this.$refs.nmberInputIndex.value);
      this.changeData({target:{value:this.$refs.nmberInputIndex.value}})
    },
    changeData (val) {
      let filterValue;
      if(val.target.value.includes(':')){
        const inputValue = val.target.value.split(':')
        if(inputValue.length === 2){
          var seconds = Number(inputValue[1])
          var minutes = Number(inputValue[0])
          var hours = 0
        }else{
          var seconds = Number(inputValue[2])
          var minutes = Number(inputValue[1])
          var hours = Number(inputValue[0])
        }
        filterValue = this.timeToMs(hours,minutes,seconds)
      }else{
        filterValue = val.target.value * 1000
      }
      if(filterValue < 0){
        filterValue = 0
      }
      val.target.value = filterValue
      this.$emit('change', filterValue)
      this.$emit('input', filterValue)
      this.$emit('blur')
      this.$forceUpdate()
      this.$refs.nmberInputIndex.removeEventListener('mousewheel',this.changeScoFn)
    },
    inputFocus(){
      this.$emit('focus')
      this.$refs.nmberInputIndex.addEventListener('mousewheel',this.changeScoFn)
    },
    changeScoFn(e){
      if(e.wheelDelta > 0){
        this.numberInputAddClick()
      }else{
        this.numberInputReduceClick()
      }
    },
    getSectionNum (filterValue) {
      if (filterValue > this.maxNum) return this.maxNum
      if (filterValue < this.minNum) return this.minNum
      return filterValue
    },
    countNum (num, minus) {
      if(!num) num=0;                                   
      if (num.toString().includes('.')) {
        const numLength = num.toString().split(".")[1].length
        const numTimes = Math.pow(10, numLength)
        const returnNum = (num * numTimes + (this.step * numTimes * minus)) / numTimes
        return this.getSectionNum(returnNum)
      } else {
        return this.getSectionNum(this.value + (this.step * minus))
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.tsbhNumberInput {
    position: relative;
    display: flex;
    align-items: center;
    .tsbhNumberInputLabel {
        font-size: 15px;
        white-space: nowrap;
        margin-right: 5px;
    }
    input {
        width: 100%;
        height: 100%;
        border: 1px solid #8e8e8e;
        border-radius: 6px;
        background: #fff;
        outline: none;
        padding-left: 6px;
        box-sizing: border-box;
        font-size: unset;
    }
    .tsbhNumberInputAdd,
    .tsbhNumberInputReduce {
        box-sizing: unset;
        width: 6px;
        height: 6px;
        border-top: 1px solid #000;
        border-left: 1px solid #000;
        transition: all 0.4s;
        position: absolute;
        right: 8px;
        cursor: pointer;
        user-select: none;
    }
    .tsbhNumberInputAdd {
        top: 24%;
        transform: rotate(45deg);
    }
    .tsbhNumberInputReduce {
        bottom: 24%;
        transform: rotate(225deg);
    }
    .tsbhNumberInputUnit {
        position: absolute;
        right: 17px;
        font-size: 15px;
    }
    .tsbhNumberInputAddBox{
    // padding: 10px;
    position: absolute;
    width: 25px;
    height: 50%;
    top: 0px;
    right:0px;
    cursor: pointer;
    }
    .tsbhNumberInputReduceBox{
    position: absolute;
    width: 25px;
    height: 50%;
    bottom: 0px;
    right:0px;
    cursor: pointer;
    }
}
</style>
