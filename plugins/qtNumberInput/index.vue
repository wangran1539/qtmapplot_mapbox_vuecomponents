<template>
  <div class="tsbhNumberInput"
       :style="isDisabled ? `cursor: not-allowed;` : ''">
    <span class="tsbhNumberInputLabel"
          :style="isDisabled ? 'color:#c0c4cc;' : ''"
          v-if="label">
      {{ label }}
    </span>
    <input class="qtNumberInputContent"
        type="text"
           ref="nmberInputIndex"
           :style="isDisabled ? `cursor: not-allowed;color:#c0c4cc;` : ''"
           :disabled="isDisabled"
           :value="valueFilter()"
           @blur="changeData"
           @focus="inputFocus"
      @keydown.enter="keydownEnter"
           @input="inputChange">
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
    <!-- <div class="tsbhNumberInputUnit"
         :style="isDisabled ? 'color:#c0c4cc;' : ''"
         v-if="unit">
      {{ unit }}
    </div> -->
  </div>
</template>

<script>
export default {
  name: 'qtNumberInput',
  props: {
    step: {
      type: Number,
      default: () => {
        return 1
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
        return -Infinity
      }
    },
    label: {
      type: String
    },
    unit: {
      type: String,
      default: () => {
        return ''
      }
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
      isDisabled: false,
    }
  },
  created () {
    this.refreshDisabledStatus()
  },
  mounted(){
  },
  methods: {
    valueFilter () {
        if(this.unit !== ''){
            return  Math.round(this.value * 100) / 100 + " " +  this.unit
        }
        if(this.value === null)return ''
        return Math.round(this.value * 100) / 100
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
      const inputValue = val.target.value
      const isMinus = inputValue.includes('-')
      let filterValue = this.getSectionNum(Number(val.target.value.replace(/[^0-9.]/g, '')) * (isMinus ? -1 : 1))
      val.target.value = filterValue
      this.$emit('change', filterValue)
      this.$emit('input', filterValue)
      this.$emit('blur')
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
    inputChange (val) {
      const inputValue = val.target.value
      const isMinus = inputValue.includes('-')
      let filterValue = this.getSectionNum(Number(val.target.value.replace(/[^0-9.]/g, '')) * (isMinus ? -1 : 1))
      // val.target.value = filterValue
      //  this.$emit('change', filterValue)
      this.$emit('inputChange',filterValue)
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
    },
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
    border-top: 1px solid #000; //#000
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
  .qtNumberInputContent{
    color: inherit;
  }
}
</style>
