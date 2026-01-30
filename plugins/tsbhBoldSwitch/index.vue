<template>
  <div :class="{tsbhBoldSwitch:true,tsbhBoldSwitchOpen:value}"
       @click="switchClick">
    B
  </div>
</template>

<script>
export default {
  name: 'tsbhBoldSwitch',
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
.tsbhBoldSwitch {
  display: flex;
  align-items: center;
  justify-content: center;
  border: solid 1px #747474;
  box-sizing: border-box;
  cursor: pointer;
  user-select: none;
  background: #f3f3f3;
}
.tsbhBoldSwitchOpen {
  background: #dde2e6;
  font-weight: bolder;
}
</style>