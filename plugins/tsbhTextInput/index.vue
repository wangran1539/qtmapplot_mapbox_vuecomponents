<template>
  <div class="tsbhTextInput">
    <input type="text"
           class="tsbhTextInputConent"
           :disabled="disabled"
           :value="value"
           :placeholder="inputPlaceholder"
           spellcheck='false'
           @input="changeData">
    <span class="tsbhClose"
          v-if="value && isClearable"
          @click="clearValue"
          v-html="svgConfig.inputClear"></span>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
export default {
  name: 'tsbhTextInput',
  data () {
    return {
      svgConfig,
      isClearable: false
    }
  },
  props: ['value', 'disabled', 'inputPlaceholder', 'clearable'],
  model: {
    prop: "value",
    event: "change",
  },
  created () {
    if (this.clearable === '') {
      this.isClearable = true
    } else {
      this.isClearable = Boolean(this.clearable)
    }
  },
  methods: {
    changeData (val) {
      this.$emit('change', val.target.value)
    },
    clearValue () {
      this.$emit('change', '')
      this.$emit('textInputClear')
    }
  },
}
</script>

<style lang="scss" scoped>
.tsbhTextInput {
  width: auto;
  display: flex;
  align-items: center;
  position: relative;
  .tsbhTextInputConent {
    border: solid 1px #747474;
    width: 100%;
    height: 100%;
    border-radius: 0;
    background: #fff;
    outline: none;
    padding-left: 6px;
    box-sizing: border-box;
  }
  .tsbhClose {
    cursor: pointer;
    position: absolute;
    width: 18px;
    height: 18px;
    right: 5px;
  }
}
</style>