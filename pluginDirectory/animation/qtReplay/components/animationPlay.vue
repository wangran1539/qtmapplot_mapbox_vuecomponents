<template>
   <div class="qtPlotAnimationPlayWrapper">
        <div class="qtPlotAnimationPlayCheck">
            <qtCheckBox 
                v-model="isFullScreen"
                label="全屏/隐藏界面">
            </qtCheckBox>
            <qtCheckBox 
                v-model="isStartPause"
                label="开始时暂停"
                :disabled="!isFullScreen"
                >
            </qtCheckBox>
        </div>
        <div class="qtPlotAnimationPlayBtn">
            <div class="qtPlotAnimationPlayBtnItem"  v-html="playTime === 0?svgConfig.qtPlotAnimationEditPlayTimeLineStopGray:svgConfig.qtPlotAnimationEditPlayTimeLineStop" title="停止" @click="stopPlay"></div>
            <div class="qtPlotAnimationPlayBtnItem"  v-html="svgConfig.qtPlotAnimationEditPlayTimeLinePlayFromBegining" title="从头播放" @click="playFromBeginning"></div>
            <div class="qtPlotAnimationPlayBtnItem"  v-html="!isDisableSelectPlay?svgConfig.qtPlotAnimationPlayBtn3:svgConfig.qtPlotAnimationEditPlayTimeLinPlayGray" title="按选中播放" @click="playFromSelect"></div>
            <div class="qtPlotAnimationPlayBtnItem"  v-html="getPlayBtnStatus()" :title="isPlay?playStatus==='play'?'暂停':'播放':'暂停'" @click="pause"></div>
        </div>
   </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {
    props:['A','isDisableSelectPlay'],
    data(){
        return {
            svgConfig,
            isFullScreen:false,
            isStartPause:false,
            isPlay:false,
            playStatus:'stop',
            playTime:0
        }
    },
    mounted(){
        this.A.on('changeAnimationPlayStatus', isPlay => {
            this.isPlay = isPlay
        })
        this.A.on('changeTimePlayStatus', playStatus => {
            this.playStatus = playStatus
        })        
        this.A.on('timeChange', time => {
            this.playTime = time
        })
    },
    methods:{
        stopPlay(){
            this.A.stopPlay()
        },
        playFromBeginning(){
            if(this.isFullScreen && qtPluginsManager.refs.qtMapToolBar){
              qtPluginsManager.refs.qtMapToolBar.hidePanel();
              qtPluginsManager.refs.qtMapToolBar.fullScreen({key:'fullScreen'})
            }
            this.A.playFromBeginning()
            if(this.isFullScreen&&this.isStartPause){
                requestAnimationFrame(()=>{
                    this.A.pausePlay()
                }) 
            }
        },
        pause(){
            if(this.isPlay){
                if(this.playStatus==='play'){
                    this.A.pausePlay()
                }else{
                    if(this.isFullScreen && qtPluginsManager.refs.qtMapToolBar){
                      qtPluginsManager.refs.qtMapToolBar.hidePanel();
                      qtPluginsManager.refs.qtMapToolBar.fullScreen({key:'fullScreen'})
                    }
                    this.A.play()
                }
            }
        },
        playFromSelect(){
            if(this.isDisableSelectPlay) return;
            if(this.isFullScreen && qtPluginsManager.refs.qtMapToolBar){
              qtPluginsManager.refs.qtMapToolBar.hidePanel();
              qtPluginsManager.refs.qtMapToolBar.fullScreen({key:'fullScreen'})
            }
            this.A.playFromSelect()
            if(this.isFullScreen&&this.isStartPause){
                requestAnimationFrame(()=>{
                    this.A.pausePlay()
                }) 
            }
        },
        getPlayBtnStatus(){
            if(!this.isPlay || this.playStatus==='stop'){
                return svgConfig.qtPlotAnimationPlayBtn4
            }else{
                return this.playStatus==='play'?svgConfig.qtPlotAnimationPlayBtn7:svgConfig.qtPlotAnimationPlayBtn6
            }
        }
    }
}
</script>

<style lang='scss' scoped>
.qtPlotAnimationPlayWrapper{
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    .qtPlotAnimationPlayCheck{
        font-size: 14px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        .qtPlotAnimationPlayCheckItem{
            margin-bottom: 2px;
            display: flex;
            &:last-child{
                color: #bfbfbf;
            }
        }
    }
    .qtPlotAnimationPlayBtn{
        display: flex;
        align-items: center;
        justify-content: space-around;
        width: 200px;
        .qtPlotAnimationPlayBtnItem{
            width: 40px;
            height: 40px;
            cursor: pointer;
            user-select: none;
            ::v-deep svg{
                width: 100%;
                height: 100%;
            }
        }
    }
}
</style>
