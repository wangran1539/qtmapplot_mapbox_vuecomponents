<template>
  <div class="qtPlotControlMenuToolbar" v-show="toolbar" v-drag>
    <div class="toolbarTile"></div>
    <div class="toolbarContainer">
      <qtPlotControlMenu :isNotAddEvent="true" class="qtPlotControlMenu" />
      <qtSeniorPlot class="qtSeniorPlot" @location="location" />
    </div>
    <div class="close" v-html="toolbarClose" @click="close"></div>
  </div>
</template>
<script>
import svgConfig from '@p/svgConfig'
export default {
  name: "qtPlotControlMenuToolbar",
  props: {
    toolbar: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      toolbarClose: svgConfig.toolbarClose
    }
  },
  methods: {
    close() {
      this.$emit("close", false)
    },
    location(row) {
      this.$emit("location", row)
    }
  }
}
</script>
<style lang="scss" scoped>
.qtPlotControlMenuToolbar {
  position: fixed;
  // width: 600px;
  height: 55px;
  width: 680px;
  z-index: 5;
  right: 100px;
  top: 100px;
  background-color: #fff;
  border: 1px solid #ccc;
  border-radius: 6px;
  box-shadow: 2px 2px 3px #cccccc;
  padding: 2px 15px 2px 5px;
  display: flex;
  align-items: center;

  .toolbarTile {
    width: 22px;
    height: 49px;
    background: url("./工具栏.png") 100% 100%;
    background-repeat: no-repeat;
  }

  .toolbarContainer {
    display: flex;
  }

  .qtSeniorPlot {
    margin-top: 15px;
    border-left: 1px solid #ccc;
  }

  .qtPlotControlMenu {
    margin-top: 18px;
  }

  .close {
    position: absolute;
    width: 15px;
    height: 15px;
    top: 2px;
    right: 2px;
    cursor: pointer;
  }
}
</style>