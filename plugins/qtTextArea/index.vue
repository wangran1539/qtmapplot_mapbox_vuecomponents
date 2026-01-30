<template>
  <textarea class="qtTextArea"
            :value="value"
            @input="qtTextAreaInput"
            @blur="qtTextAreaBlur"
            ></textarea>
</template>

<script>
export default {
  name: 'qtTextArea',
  props: ['value'],
  model: {
    prop: "value",
    event: "change",
  },
  methods: {
    qtTextAreaInput (val) {
      this.$emit('change', val.target.value)
    },
    qtTextAreaBlur (val) {
      this.$emit('blur', val.target.value)
    },
  }
}
</script>

<style lang="scss" scoped>
.qtTextArea {
  border: solid 1px #747474;
  border-radius: 6px;
  background: #fff;
  outline: none;
  padding-left: 6px;
  box-sizing: border-box;
  scrollbar-color: #c4c4c4 #dadada;
  scrollbar-width: thin;
  -ms-overflow-style: none;
  font-size: 16px;
  font-family: unset;
  &::-webkit-scrollbar {
    background-color: #dadada;
    width: 5px;
    height: 2px;
  }
  &::-webkit-scrollbar-thumb {
    background: #c4c4c4;
  }
}
</style>