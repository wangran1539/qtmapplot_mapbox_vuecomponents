<template>
  <div class="qtTextInput">
    <input class="qtTextInputContent"
           :value="value"
           :disabled="disabled"
           ref="qtTextInput"
           @input="changeData"
           @blur="inputBlur"
           spellcheck='false'
           type="text"
           @keyup.enter="doEnter"
           :placeholder="inputPlaceholder"
           :style="styleData?styleData:{}">
    <span class="qtClose"
          v-if="value && isClearable"
          @click="clearValue"
          v-html="svgConfig.inputClear"></span>
    <span class="qtSearch"
          v-if="isSearchable&&((!value&&isClearable) ||!isClearable)"
          v-html="svgConfig.suction"></span>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
export default {
  name: 'qtTextInput1',
  props: ['value', 'styleData', 'inputPlaceholder', 'disabled', 'searchable','clearable'],
  model: {
    prop: "value",
    event: "change",
  },
  data () {
    return {
      isClearable: false,
      isSearchable: false,
      svgConfig,
    }

  },
  created () {
    if (this.clearable === '') {
      this.isClearable = true
    } else {
      this.isClearable = Boolean(this.clearable)
    }
    if (this.searchable === '') {
      this.isSearchable = true
    } else {
      this.isSearchable = Boolean(this.searchable)
    }
  },
  methods: {
    changeData () {
      this.$emit('change', this.$refs.qtTextInput.value)
    },
    doEnter () {
      this.$emit('textInputEnter')
    },
    clearValue () {
      this.$emit('change', '')
      this.$emit('textInputClear')
    },
    inputBlur(){
       this.$emit("blur",this.$refs.qtTextInput.value)
    }
  }
}
</script>

<style lang="scss" scoped>
.qtTextInput {
  width: auto;
  display: flex;
  align-items: center;
  position: relative;
  .qtTextInputContent {
    border: solid 1px #747474;
    width: 100%;
    height: 100%;
    // border-radius: 6px;
    background: #fff;
    outline: none;
    padding-left: 6px;
    box-sizing: border-box;
  }
  .qtClose,
  .qtSearch {
    cursor: pointer;
    position: absolute;
    width: 18px;
    height: 18px;
    right: 5px;
  }
}
// .qtTextInputContent {
//   border: 1px solid #8e8e8e;
//   outline: none;
//   padding-left: 8px;
//   .qtClose,
//   .qtSearch {
//     cursor: pointer;
//     position: absolute;
//     width: 18px;
//     height: 18px;
//     right: 5px;
//   }
// }
</style>