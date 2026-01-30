<template>
  <textarea class="tsbhTextArea"
            :value="value"
            @input="tsbhTextAreaInput"
            @blur="tsbhTextAreaBlur"
            ></textarea>
</template>

<script>
export default {
  name: 'tsbhTextArea',
  props: ['value'],
  model: {
    prop: "value",
    event: "change",
  },
  methods: {
    tsbhTextAreaInput (val) {
      this.$emit('change', val.target.value)
    },
    tsbhTextAreaBlur (val) {
      this.$emit('blur', val.target.value)
    },
  }
}
</script>

<style lang="scss" scoped>
.tsbhTextArea {
  border: solid 1px #747474;
  border-radius: 6px;
  background: #fff;
  outline: none;
  padding-left: 6px;
  box-sizing: border-box;
  scrollbar-color: #c4c4c4 #dadada;
  scrollbar-width: thin;
  -ms-overflow-style: none;
   &::-webkit-scrollbar {
        background-color: #f0f0f0;
        width: 8px;
        height: 8px;
    }

    &::-webkit-scrollbar-thumb {
        background: #ccc;
        border-radius: 20px;
        &:hover {
            background: #aaa;
        }
    }
}
</style>