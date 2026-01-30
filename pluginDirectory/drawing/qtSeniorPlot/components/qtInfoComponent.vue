<template>
  <div class="qt-info">
    <div v-html="svgConfig.qtInfoSvg" class="qt-info-icon"></div>
    <div class="qt-info-panel">
      <ul>
        <li v-for="(o, i) in infoList" :key="i">
          {{ o }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";

export default {
  name: "qtInfoComponent",
  props: {
    infoList: {
      type: Array,
      default: () => {
        return [""];
      },
    },
  },
  data() {
    return {
      svgConfig
    }
  }
}
</script>

<style lang="scss" scoped>

.qt-info {
  width: 20px;
  height: 20px;
  cursor: pointer;

  &:hover .qt-info-panel {
    display: flex;
  }

  .qt-info-panel {
    font-size: 16px;
    color: rgb(88 102 122);
    font-family: 微软雅黑;
    display: none;
    flex-direction: column;
    position: absolute;
    z-index: 10;
    top: 0px;
    left: 30px;
    width: 300px;
    border: 1px solid #767171;
    border-radius: 5px;
    background-color: #FFFFFF;

    ul {
      padding-inline-start: 30px;

      li {
        line-height: 20px;
        list-style-type: disc;
      }

      li::marker {
      }
    }
  }
}


</style>