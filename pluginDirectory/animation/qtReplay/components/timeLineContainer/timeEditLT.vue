<template>
    <div class="qpaepTimeEditContainerLT">
        <div class="qpaepTimeEditContainerLeftItem" v-if="chapterInfo.cameras && chapterInfo.cameras.length">
            <div class="qpaepTimeEditContainerLTItemName">
                相机
            </div>
            <div class="qpaepTimeEditContainerLTItemIcon" v-html="playOptionStatus.cameraPlayStatus?svgConfig.qtSceneCarmerDefault:svgConfig.qtSceneCarmerDisable" @click="playOptionSwitch('camera')"></div>
        </div>
        <div v-if="chapterInfo.audioLists && chapterInfo.audioLists.length">
            <div class="qpaepTimeEditContainerLeftItem" v-if="chapterInfo.audioLists[0].length">
                <div class="qpaepTimeEditContainerLTItemName">
                    声音1
                </div>
                <div class="qpaepTimeEditContainerLTItemIcon" v-html="playOptionStatus.audioPlayStatus?svgConfig.qtSceneAudioDefault:svgConfig.qtSceneAudioDisable"  @click="playOptionSwitch('audio')"></div>
            </div>
            <div class="qpaepTimeEditContainerLeftItem" v-if="chapterInfo.audioLists[1].length">
                <div class="qpaepTimeEditContainerLTItemName">
                    声音2
                </div>
                <div class="qpaepTimeEditContainerLTItemIcon" v-html="playOptionStatus.audio1PlayStatus?svgConfig.qtSceneAudioDefault:svgConfig.qtSceneAudioDisable" @click="playOptionSwitch('audio1')"></div>
            </div>
        </div>
        
        <div class="qpaepTimeEditContainerLeftItem" v-if="chapterInfo.studioSubtitles && chapterInfo.studioSubtitles.length">
            <div class="qpaepTimeEditContainerLTItemName">
                字幕
            </div>
            <div class="qpaepTimeEditContainerLTItemIcon" v-html="playOptionStatus.subtitlePlayStatus?svgConfig.qtSceneTextDefault:svgConfig.qtSceneTextDisable" @click="playOptionSwitch('subtitle')"></div>
        </div>
        <div class="qpaepTimeEditContainerLeftItem qpaepTimeEditContainerTool">
            <div class="qpaepTimeEditContainerLeftItemBtnList" v-for="(btnListItem,btnListIndex) in toolBtnList" :key="btnListIndex">
                <div class="qpaepTimeEditContainerLeftItemBtnItem qpaepTimeEditContainerLTItemIcon" v-for="(btnItem,btnIndex) in btnListItem" :key="btnIndex" :title="btnItem.name" v-html="svgConfig[btnItem.icon]" @click="btnClick(btnItem)">
                </div>
            </div>
            <div class="qpaepTimeEditContainerLeftItemBtnList" >
                <div class="qpaepTimeEditContainerLeftItemBtnItem qpaepTimeEditContainerLTItemIcon" v-html="svgConfig.qtPlotAnimationEditPlayTimeLineStop" title="停止复位" @click="stopPlay"></div>
                <div class="qpaepTimeEditContainerLeftItemBtnItem qpaepTimeEditContainerLTItemIcon" :title="isPlay?playStatus==='play'?'暂停':'播放':'播放'"  v-html="isPlay?playStatus==='play'?svgConfig.qtPlotAnimationEditPlayTimeLinePause:svgConfig.qtPlotAnimationEditPlayTimeLinePlay:svgConfig.qtPlotAnimationEditPlayTimeLinePlay" @click="play"></div>
            </div>
        </div>
    </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {
    props:['toolBtnList', 'A', 'chapterInfo','isPlay','playStatus','playOptionStatus', 'E'],
    data(){
        return{
            svgConfig
        }
    },
    methods:{
        btnClick(item){
            switch(item.key){
                case 'addCamera':
                    this.E.emit('showPopup',{ item, type:'camera' })
                    break
                case 'addAudio':
                    this.E.emit('showPopup',{ item, type:'audio' })
                    break
                case 'addSubtitle':
                    this.E.emit('showPopup',{ item, type:'subtitle' })
                    break
                case "addSpeedContrl":
                    this.E.emit('showPopup',{ item, type:'speedContrl' })
                    break
            }
        },
        stopPlay(){
            this.A.stopPlay()
        },  
        play(){
            if(!this.isPlay){
                this.A.playFromBeginning()
            }else{
                if(this.playStatus==='play'){
                    this.A.pausePlay()
                }else{
                    this.A.play()
                }
            }
        },
        playOptionSwitch(type){
            this.A.playOptionSwitch(type)
        }
    }
}
</script>

<style lang="scss" scoped>
.qpaepTimeEditContainerLeft{
    .qpaepTimeEditContainerLeftItem{
        height: 30px;
        box-sizing: border-box;
        border-bottom: 1px solid #808080;
        display: flex;
        align-items: center;
        padding-left: 24px;
        padding-right: 16px;

    }
    .qpaepTimeEditContainerTool{
        background: #e7eef3;
        display: flex;
        justify-content: space-between;
        .qpaepTimeEditContainerLeftItemBtnList{
            display: flex;
            .qpaepTimeEditContainerLeftItemBtnItem{
                margin: 0 4px;
            }
        }
    }
    .qpaepTimeEditContainerLT{
        .qpaepTimeEditContainerLTItemName{
            width: 64px;
        }
        .qpaepTimeEditContainerLTItemIcon{
            width: 18px;
            height: 18px;
            cursor: pointer;
            user-select: none;
            ::v-deep svg{
                width: 100%;
                height: 100%;
            }
        }
    }
    .qpaepTimeEditContainerLeftB{
        flex: 1;
    }
}
</style>