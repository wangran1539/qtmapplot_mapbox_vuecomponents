<template>
  <div class="tsbhNumberInput"
       :style="isDisabled ? `cursor: not-allowed;` : ''">
    <span class="tsbhNumberInputLabel"
          :style="isDisabled ? 'color:#c0c4cc;' : `color:${labelColor}`"
          v-if="label">
      {{ label }}
    </span>
    <input type="text"
           :style="`${isDisabled ? 'cursor: not-allowed;color:#c0c4cc;' : ''}border-color:${borderColor}`"
           ref="qtTextInput"
           :disabled="isDisabled"
           @keydown.enter="keydownEnter"
           :value="value"
           @input="changeData">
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
    <div class="tsbhNumberInputUnit"
         :style="isDisabled ? 'color:#c0c4cc;' : ''"
         v-if="unit">
      {{ unit }}
    </div>
  </div>
</template>

<script>
export default {
  name: 'tsbhNumberInput',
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
        return 100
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
    unit: {
      type: String
    },
    disabled: {

    },
    borderColor: {
      type: String,
      default: () => {
        return '#747474'
      }
    },
    labelColor: {
      type: String,
      default: () => {
        return ''
      }
    }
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
    changeData (val) {
      const inputValue = val.target.value
      const isMinus = inputValue.includes('-')
      let filterValue = this.getSectionNum(Number(val.target.value.replace(/[^0-9.]/g, '')) * (isMinus ? -1 : 1))

      val.target.value = filterValue
      this.$emit('change', filterValue)
      this.$emit('input', filterValue)
    },
    getSectionNum (filterValue) {
      if (filterValue > this.maxNum) return this.maxNum
      if (filterValue < this.minNum) return this.minNum
      return filterValue
    },
    countNum (num, minus) {
      if (num.toString().includes('.')) {
        const numLength = num.toString().split(".")[1].length
        const numTimes = Math.pow(10, numLength)
        const returnNum = (num * numTimes + (this.step * numTimes * minus)) / numTimes
        return this.getSectionNum(returnNum)
      } else {
        return this.getSectionNum(this.value + (this.step * minus))
      }
    },
    keydownEnter() {
      this.$emit("keydownEnter", this.$refs.qtTextInput.value);
      this.$emit('change', this.$refs.qtTextInput.value)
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
        border: solid 1px #747474;
        border-radius: 0;
        background: #fff;
        outline: none;
        padding-left: 6px;
        box-sizing: border-box;
    }
    .tsbhNumberInputAdd,
    .tsbhNumberInputReduce {
        box-sizing: unset;
        width: 0;
        height: 0;
        border-top: solid 6px #838383;
        border-right: solid 6px transparent;
        border-bottom: solid 0px transparent;
        border-left: solid 6px transparent;
        transition: all 0.4s;
        position: absolute;
        right: 4px;
        cursor: pointer;
        user-select: none;
    }
    .tsbhNumberInputAdd {
        top: 4px;
        transform: rotate(180deg);
    }
    .tsbhNumberInputReduce {
        bottom: 4px;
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
