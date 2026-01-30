<template>
  <div class="lrLineTitleWrapper">
    <img
      class="lrLineTitleLine"
      :src="`${baseUrl.publicPath || ''}/qtPlugins/images/mapToolBar/titleLineSmall_l.png`"
      alt=""
    />
    <slot></slot>
    <img
      class="lrLineTitleLine"
      :src="`${baseUrl.publicPath || ''}/qtPlugins/images/mapToolBar/titleLineSmall_r.png`"
      alt=""
    />
  </div>
</template>

<script>
export default {
  props: ["baseUrl"],
};
</script>

<style lang="scss" scoped>
.lrLineTitleWrapper {
  display: flex;
  align-items: center;
  font-size: 25px;
  color: #3074b0;
  font-weight: bold;
  justify-content: center;
  .lrLineTitleLine {
    padding: 0 6px;
    height: 100%;
  }
}
</style>