<template>
  <div class="svgShow">
    <div v-for="(item,index) in svgConfig"
         :key="index"
         class="svgItem">
      <div v-html="item"
           class="svgItemImg">

      </div>
      <div class="svgName">
        {{ index }}
      </div>
    </div>
  </div>
</template>

<script>
import svgConfig from '../../plugins/svgConfig'
export default {
  data () {
    return {
      svgConfig
    }
  },
  mounted () {
    console.log(this.svgConfig)
  }
}
</script>

<style lang="scss" scoped>
.svgShow {
  background: pink;
  .svgItem {
    margin: 10px;
    padding: 10px;
    border: 3px solid #000;
    display: inline-block;
    .svgItemImg {
      width: 100px;
      height: 100px;
    }
  }
}
</style>