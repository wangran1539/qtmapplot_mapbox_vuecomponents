<template>
  <div class="viceManager">
    <voice-input-button 
      v-model="voiceResult" 
      @record="showResult" 
      @record-start="recordStart" 
      @record-stop="recordStop"
      @record-blank="recordNoResult" 
      @record-failed="recordFailed" 
      @record-ready="recordReady"
      @record-complete="recordComplete" 
      interactiveMode="touch" 
      color="#144F9F" 
      tipPosition="top"
      >
      <template slot="no-speak">没听清您说的什么</template>
    </voice-input-button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      voiceResult:'',
      timer:null,
      isThrottle:true
    }
  },
  methods: {
    recordReady() {
      // console.log('得到的数据',this.voiceResult);
      console.info("按钮就绪!");
    },
    recordStart() {
      // console.log('得到的数据',this.voiceResult);
      console.info("录音开始");
    },
    showResult(text) {
      // console.log('得到的数据',this.voiceResult);
      console.info("收到识别结果：", text);
    },
    recordStop() {
      // console.log('得到的数据',this.voiceResult);
      // 节流
      if(this.isThrottle){
        this.$emit("voiceResult",this.voiceResult)
        this.voiceResult = ''
        this.isThrottle = false
        this.timer = setTimeout(()=>{
          this.isThrottle = true
        },5000)
      }
      console.info("录音结束");
    },
    recordNoResult() {
      console.log('得到的数据',this.voiceResult);
      console.info("没有录到什么，请重试");
    },
    recordComplete(text) {
      console.log('得到的数据',this.voiceResult);
      console.info("识别完成! 最终结果：", text);
    },
    recordFailed(error) {
      console.log('得到的数据',this.voiceResult);
      console.info("识别失败，错误栈：", error);
    },
  },
  destroyed(){
    clearTimeout(this.timer)
    this.timer = null    
  }
}
</script>

<style lang='scss' scoped>
.viceManager{
  z-index: 100;
}
</style>
