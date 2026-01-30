<template>
  <div class="animationPlayStatusIcon" v-show="imageUrl">
    <img :src="imageUrl"/>
  </div>
</template>

<script>
export default {
  props: ["baseUrl","playStatus"],
  data() {
    return {
      imageUrl: "",
    };
  },
  mounted() {
    document.body.appendChild(this.$el);
  },
  beforeDestroy() {
    if (this.$el) document.body.removeChild(this.$el);
  },
  watch:{
    playStatus(val){
        switch (val) {
            case "play":
                this.imageUrl = `${this.baseUrl.publicPath || ''}/qtPlugins/images/playStatus/play.gif`
                break;
            case "pause":
                this.imageUrl = `${this.baseUrl.publicPath || ''}/qtPlugins/images/playStatus/pause.png`
                break;
            case "break":
                this.imageUrl = `${this.baseUrl.publicPath || ''}/qtPlugins/images/playStatus/break.png`
                break;
            default:
                this.imageUrl = ""
                break;
        }
    }
  }
};
</script>

<style lang="scss" scoped>
.animationPlayStatusIcon {
  z-index: 1600;
  position: fixed;
  right: 5px;
  bottom: 5px;
  width: 25px;
  height: 25px;
  img {
    width: 100%;
    height: 100%;
  }
}
</style>