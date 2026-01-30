<template>
  <div :class="{tsbhUnderlineSwitch:true,tsbhUnderlineSwitchOpen:value}"
       @click="switchClick">
    U
  </div>
</template>

<script>
export default {
  name: 'tsbhUnderlineSwitch',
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
.tsbhUnderlineSwitch {
  display: flex;
  align-items: center;
  justify-content: center;
  border: solid 1px #747474;
  box-sizing: border-box;
  cursor: pointer;
  user-select: none;
  background: #f3f3f3;
}
.tsbhUnderlineSwitchOpen {
  background: #dde2e6;
  text-decoration: underline;
}
</style>