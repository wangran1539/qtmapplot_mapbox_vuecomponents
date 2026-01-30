<template>
  <div :class="{tsbhItalicsSwitch:true,tsbhItalicsSwitchOpen:value}"
       @click="switchClick">
    I
  </div>
</template>

<script>
export default {
  name: 'tsbhItalicsSwitch',
  props: ['value'],
  model: {
    prop: "value",
    event: "change",
  },
  methods: {
    switchClick () {
      this.$emit('change', !this.value)
    }
  }
}
</script>

<style lang="scss" scoped>
.tsbhItalicsSwitch {
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: fangsong;
  border: solid 1px #747474;
  box-sizing: border-box;
  cursor: pointer;
  user-select: none;
  background: #f3f3f3;
}
.tsbhItalicsSwitchOpen {
  background: #dde2e6;
  font-style: italic;
}
</style>