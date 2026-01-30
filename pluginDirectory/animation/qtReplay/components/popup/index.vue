<template>
    <div class="qtPlotAnimationEditPlayPopupWrapper">
        <qtPlotAnimationEditPlayActionPopup class="qtPlotAnimationEditPlayPopup" :actionItem="popupInfo" :popupData="popupData" :A="A" :E="E" :playTime="playTime" @close="close" />
        <qtPlotAnimationEditPlayCameraPopup :cameraItem="popupInfo" :popupData="popupData" :A="A" :E="E" :playTime="playTime" @close="close"/>
        <qtPlotAnimationEditPlayChapterPopup class="qtPlotAnimationEditPlayPopup" :chapterItem="popupInfo" :A="A" :E="E" @close="close"/>
        <qtPlotAnimationEditPlaySubtitlePopup class="qtPlotAnimationEditPlayPopup" :subtitleItem="popupInfo" :A="A" :E="E" :playTime="playTime" :popupData="popupData" @close="close"/>
        <qtPlotAnimationEditPlayAudioPopup class="qtPlotAnimationEditPlayPopup" :audioItem="popupInfo" :A="A" :E="E" :playTime="playTime" @close="close"/>
        <allAnimationMovementTimeLinePopup class="qtPlotAnimationEditPlayTimeLinePopup" :timeLineItem="popupInfo"  :A="A" :E="E" @close="close" :playTime="playTime" />
        <qtPlotAnimationEditPlayReplayPopup class="qtPlotAnimationEditPlayPopup" :replayItem="popupInfo" :A="A" :E="E" @close="close" />
        <qtReplayBQPanel class="qtPlotAnimationEditPlayPopup" :sectionData="popupInfo" :A="A" :E="E" @close="close"/>
        <qtPlotAnimationEditPlaySpeedPopup class="qtPlotAnimationEditPlayPopup" :speedItem="popupInfo" :A="A" :E="E" :playTime="playTime" :popupData="popupData" @close="close"/>
    </div>
</template>

<script>
import qtPlotAnimationEditPlayActionPopup from './action'
import qtPlotAnimationEditPlayChapterPopup from './chapter'
import qtPlotAnimationEditPlaySubtitlePopup from './subtitle'
import qtPlotAnimationEditPlayCameraPopup from './camera'
import qtPlotAnimationEditPlayAudioPopup from './audio'
import allAnimationMovementTimeLinePopup from './timeLinePopup/allAnimationMovement.vue'
import qtPlotAnimationEditPlayReplayPopup from "./chapter/replaySettingPanel.vue"
import qtReplayBQPanel from "./bqDataPanel.vue"
import qtPlotAnimationEditPlaySpeedPopup from './speed'
export default {
    props:['A','playTime','E'],
    components:{qtReplayBQPanel,qtPlotAnimationEditPlaySpeedPopup, qtPlotAnimationEditPlayActionPopup, qtPlotAnimationEditPlayChapterPopup, qtPlotAnimationEditPlaySubtitlePopup, qtPlotAnimationEditPlayCameraPopup, qtPlotAnimationEditPlayAudioPopup, qtPlotAnimationEditPlayReplayPopup, allAnimationMovementTimeLinePopup },
    data(){
        return{
            popupInfo:null,
            popupData:null
        }
    },
    inject:{
      handlePopupInfo:{
        default :()=>{}
      }
    },
    created(){
        this.E.on('showPopup',({item,type,data = null})=>{
            this.showPopup(item,type,data)
        })
        this.E.on('close',()=>{
            this.close();
        })
    },
    methods:{
        showPopup(item,type,data){
            // 弹出弹框
            switch(type){
                case 'action':
                    this.showActionPopup(item,data);
                    break;
                case 'chapter':
                    this.showChapterPopup(item);
                    break;
                case 'subtitle':
                    this.showSubtitlePopup(item,data);
                    break;
                case 'camera':
                    this.showCameraPopup(item,data);
                    break;
                case 'audio':
                    this.showAudioPopup(item);
                    break;
                case 'timeLine':
                    this.showTimeLinePopup(item);
                    break;
                case "replay":
                    this.showReplayPopup(item);
                    break;
                case 'replayBQPanel':
                    this.showReplayBQPanel(item)
                    break;
                case "speedContrl":
                    this.showSpeedPopup(item,data);
                    break;
            }
        },
        showActionPopup(actionItem,data){
            this.close()
            this.popupData = data
            this.popupInfo = actionItem
        },
        showChapterPopup(chapterItem){
            this.close()
            chapterItem.type = 'chapter'
            this.popupInfo = chapterItem
        },
        showSubtitlePopup(subtitleItem,data){
            this.close()
            this.popupData = data
            subtitleItem.type = 'subtitle'
            this.popupInfo = subtitleItem
        },
        showCameraPopup(cameraItem,data){
            this.close()
            this.popupData = data
            cameraItem.type = 'camera'
            this.popupInfo = cameraItem
        },
        showAudioPopup(audioItem){
            this.close()
            audioItem.type = 'audio'
            this.popupInfo = audioItem
        },
        showTimeLinePopup(timeLineItem){
            this.close()
            timeLineItem.type = timeLineItem.type? timeLineItem.type:'timeLine'
            this.popupInfo = timeLineItem
        },
        showReplayPopup(item){
            this.close();
            this.popupInfo = item ? {...item, type:"replay"} : {type: "replay"}
            this.handlePopupInfo && this.handlePopupInfo(this.popupInfo)
        },
        showReplayBQPanel(item){
            this.close();
            this.popupInfo = item;
        },
        showSpeedPopup(item,data){
          this.close();
          this.popupData = data
          this.popupInfo = item ? {...item, type:"speed"} : {type: "speed"}
        },
        close(){
            this.popupData = null;
            this.popupInfo = null;
        }
    }
}
</script>

<style lang="scss" scoped>
.qtPlotAnimationEditPlayPopupWrapper{
    .qtPlotAnimationEditPlayPopup{
        position: fixed;
        left: 480px;
        top: 10px;
    }
    .qtPlotAnimationEditPlayTimeLinePopup{
        position: fixed;
        left: 480px;
        top: 10px;
    }
}
</style>