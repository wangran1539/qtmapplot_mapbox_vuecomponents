<template>
  <div class="qtButtonAllow"
       :style="`transform: rotate(${rotateDeg}deg);`">
  </div>
</template>

<script>
export default {//三角箭头，可以通过传入旋转角度控制
  name: 'qtButtonAllow',
  props: ['rotateDeg']
}
</script>

<style lang="scss" scoped>
.qtButtonAllow {
  box-sizing: unset;
  width: 0;
  height: 0;
  border-top: solid 6px #000;
  border-right: solid 4px transparent;
  border-bottom: solid 0px transparent;
  border-left: solid 5px transparent;
  transition: all 0.4s;
}
</style>