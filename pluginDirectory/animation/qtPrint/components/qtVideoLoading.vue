<template>
  <div v-if="visible" class="qtVideoLoadingWrapper">
    <div class="qtVideoLoadingContainer">
      <el-progress type="circle" :percentage="Number(progress.toFixed(2))"></el-progress>
      <p>{{message}}</p>
      <el-button type="text" @click="close">关 闭</el-button>
    </div>
  </div>
</template>

<script>
export default {
  name: "qtVideoLoading",
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    message: {
      type: String,
      default: '视频生成中...'
    },
    progress: {
      type: Number,
      default: 0
    }
  },
  mounted() {
    document.body.appendChild(this.$el)
  },
  beforeDestroy() {
    if(this.$el.parentNode) {
      this.$el.parentNode.removeChild(this.$el)
    }
  },
  methods: {
    close() {
      this.$emit('close')
    }
  }
}
</script>

<style lang='scss' scoped>
.qtVideoLoadingWrapper {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
  .qtVideoLoadingContainer {
    text-align: center;
    color: #3498db;
    .qtVideoLoadingAnimate {
      width: 50px;
      height: 50px;
      border: 5px solid #3498db;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin-bottom: 10px;
    }
  }
}
</style>