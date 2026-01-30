<template>
  <qtDialogWrapper class="qtPlotAnimationEditPlayAudioSetWrapper" dialogTitle="播放倍速控制" v-if="speedItem&&speedItem.type==='speed'">
      <div class="qtPlotAnimationEditPlayAudioSetContainer">
          <div class="qtPlotAnimationEditPlayAudioSetPathContainer">
              <label class="qtPlotAnimationEditPlayAudioSetPathLabel">播放倍速</label> 
                <qtNumberInput class="qtPlotAnimationEditPlaySubtitleSetFormItemNumberInput" v-model="speed"  :step="1"  :minNum='0.1'/>
                <!-- @input="changeSubtitleSet" -->
          </div>

          <label>是否对声音控制倍速</label>
          <div class="qtPlotAnimationEditPlayAudioSetPathContainer">
            <label>轨道1</label>
            <qtSwitch v-model="audio0"/>

            <label>轨道2</label>
            <qtSwitch v-model="audio1"/>
          </div>

          <div class="qtPlotAnimationEditPlayAudioSetBtnContainer">
              <div class="qtPlotAnimationEditPlayAudioSetBtn" @click="save">确定</div>
              <div class="qtPlotAnimationEditPlayAudioSetBtn" @click="close">取消</div> 
          </div>
      </div>
  </qtDialogWrapper>
</template>

<script>
export default {
  props:['speedItem', 'popupData', 'A', 'playTime'],
  data(){
      return{
          speed:1,
          audio0:true,
          audio1:true
      }
  },
  watch:{
    speedItem(val){
        if(val && val.type === "speed"){
            if(this.popupData){
                this.speed = this.popupData.speed
                this.audio0 = this.popupData.audio0
                this.audio1 = this.popupData.audio1
            }else{
                this.speed = 1
            }
        }
    }
  },
  methods:{
      save(){
          if(this.popupData){
            // 编辑
            const param = {
                ...this.popupData,
                speed: this.speed,
                audio0: this.audio0,
                audio1: this.audio1
            }
            this.A.updateSpeedControl(param).then(()=>{
                this.close()
            })
          }else{
            const param = {
                speed: this.speed,
                audio0: this.audio0,
                audio1: this.audio1
            }
            // 新增
            this.A.createSpeedControl(param).then(()=>{
                this.close()
            })
          }
      },
      close(){
          this.$emit("close")
      }
  }
}
</script>

<style lang='scss' scoped>
  .qtPlotAnimationEditPlayAudioSetWrapper{
      width: 250px;
      .qtPlotAnimationEditPlayAudioSetContainer{
          padding: 20px;
          background: #f3f3f3;
          display: flex;
          flex-direction: column;
          grid-gap: 14px;
          .qtPlotAnimationEditPlayAudioSetUploadFileContainer{
              .qtPlotAnimationEditPlayAudioSetUploadFilesLabel{
                  text-align: center;
                  padding: 6px 0px;
                  cursor: pointer;
                  background: #e6e6e6;
                  user-select: none;
                  border: 1px solid grey;
                  border-radius: 8px;
                  display: block;

              }
          }
          .qtPlotAnimationEditPlayAudioSetFileListContainer{
              height: 300px;
              background: #fff;
              border: 1px solid #767171;
              display: flex;
              flex-direction: column;
              overflow-y: auto;
              padding: 14px 4px;
              .qtPlotAnimationEditPlayAudioSetFileItem{
                  height: 30px;
                  line-height: 30px;
                  padding-left: 14px;
                  cursor: pointer;
                  &:hover{
                      background: #ffe699;
                  }
    } 
          }
          .qtPlotAnimationEditPlayAudioSetPathContainer{
              display: flex;
              grid-gap: 10px;
              .qtPlotAnimationEditPlayAudioSetPathLabel{
                  line-height: 30px;
              }
              .qtPlotAnimationEditPlaySubtitleSetFormItemNumberInput{
                width: 90px;
              }
          }
          .qtPlotAnimationEditPlayAudioSetBtnContainer {
              display: flex;
              justify-content: center;
              grid-gap: 30px;
              .qtPlotAnimationEditPlayAudioSetBtn {
                  text-align: center;
                  padding: 6px 16px;
                  cursor: pointer;
                  background: #e6e6e6;
                  user-select: none;
                  border: 1px solid grey;
                  border-radius: 8px;
              }
          }
      }
  }

</style>
