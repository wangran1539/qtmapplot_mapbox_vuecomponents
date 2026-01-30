<template>
    <div class="qtPlotAnimationEditPlayWrapper">
        <div class="qtPlotAnimationTitle" v-if="form !== 'qtBarWrapper'">
            行动编辑 <i v-html="svgConfig.qtActionPlanSeparationPanel"></i>
        </div>
        <div class="qtPlotAnimationTitles" v-else>态势演播</div>
        <div class="qtPlotAnimationEditPlayContainer">
            <div class="qtPlotAnimationEditPlayActionSelectContainer">
                <span>动作</span>
                <actionSelect class="qtPlotAnimationEditPlayActionSelectContent" :A="A" :E="E" :form='form'/>
            </div>
            <animationList ref="animationList" :A="A" :E="E" :selectNodeIds="selectNodeIds" :playTime="playTime" :isPlay="isPlay" :form="form" />
        </div>
        <div class="qtPlotAnimationTitle" v-if="form !== 'qtBarWrapper'">
            态势演播
        </div>
        <animationPlay ref="animationPlay" class="qtPlotAnimationEditPlayFlooterContainer" v-if="form !== 'qtBarWrapper'" :A="A" :E="E" :isDisableSelectPlay="!selectNodeIds.length"/>
        <popupContainer ref="popupContainer" :A="A" :E="E" :playTime="playTime"/>
        <timeLineContainer ref="timeLineContainer" class="qtPlotAnimationEditPlayTimeLineContainer" :A="A" :E="E" :playTime="playTime" :isPlay="isPlay" :playStatus="playStatus" :selectNodeIds="selectNodeIds" :playOptionStatus="playOptionStatus"/>
        <animationPlayToolMenu ref="animationPlayToolMenu"  :A="A" :E="E" :playTime="playTime"  :isPlay="isPlay" :playStatus="playStatus" :playOptionStatus="playOptionStatus" v-show="playToolMenuVisible && isPlay"/>
        <animationSubtitle :A="A" :E="E" :playTime="playTime" :playOptionStatus="playOptionStatus"/>
        <playStatusIcon :playStatus="playStatus" :baseUrl="baseUrl"/>
    </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import popupContainer from './components/popup'
import timeLineContainer from './components/timeLineContainer/index.vue'
import actionSelect from './components/actionSelect.vue'
import animationList from './components/animationList/index.vue'
import animationPlay from './components/animationPlay.vue'
import animationPlayToolMenu from './components/animationPlayToolMenu/index.vue'
import animationSubtitle from './components/animationSubtitle/index.vue'
import playStatusIcon from './components/playStatusIcon.vue'
import pluginsManager from '@p/js/manager'
import eventEmitter from '@p/js/class/eventEmitter'

export default {
    name: "qtPlotAnimationEditPlay",
    components:{ popupContainer, timeLineContainer, actionSelect, animationList, animationPlay, animationPlayToolMenu, animationSubtitle ,playStatusIcon},
    props: ["http", "baseUrl",'chooseScenarioId','form'],
    data(){
        return {
            svgConfig,
            playToolMenuVisible:false,
            playTime:0,
            isPlay:false,//演播状态
            playStatus:'stop',//演播时间状态（stop,play,pause,break）
            selectNodeIds:[],
            playOptionStatus:{
                cameraPlayStatus:true, subtitlePlayStatus:true, audioPlayStatus:true, audio1PlayStatus:true
            }
        }
    },
    created(){
        this.E = new eventEmitter
        pluginsManager.add(this);
        this.A = pluginsManager.addClass({ 
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'animationEditPlay'
        })
        this.A.onSelectSetChange()
        this.A.on('timeChange', time => {
            this.playTime = time
        })
        this.A.on('changeAnimationPlayStatus', isPlay => {
            this.isPlay = isPlay
        })
        this.A.on('changeTimePlayStatus', playStatus => {
            this.playStatus = playStatus
        })
        this.A.on('selectNodeIdsChange', (selectNodeIds) => {
            this.selectNodeIds = selectNodeIds
        })
        this.A.on('playOptionSwitch', (playOptionStatus) => {
            this.playOptionStatus = playOptionStatus
        })
        window.addEventListener("keydown",this.fullScreenPlay)
    },
    methods: {
      fullScreenPlay(e){
        if(e.altKey && (e.key === 'f' || e.keyCode === 70)){
          if(qtPluginsManager.refs.qtMapToolBar){
            qtPluginsManager.refs.qtMapToolBar.hidePanel();
            qtPluginsManager.refs.qtMapToolBar.fullScreen({key:'fullScreen'})
          }
          this.A.playFromBeginning()
        }
      }
    },
    beforeDestroy() {
        this.A.offSelectChange()
        pluginsManager.remove(this);
        window.removeEventListener("keydown",this.fullScreenPlay)
    },
}
</script>

<style lang="scss" scoped>
.qtPlotAnimationEditPlayWrapper{
    width: 100%;
    height: 100%;
    background: #f3f3f3;
    display: flex;
    flex-direction: column;
    padding-bottom: 10px;
    position: relative;
    .qtPlotAnimationTitle {
        color: #3074b0;
        font-weight: bold;
        display: flex;
        align-items: center;
        i {
            width: 18px;
            height: 18px;
            display: inline-block;
            margin-left: 10px;
            cursor: pointer;
            user-select: none;
        }
    }
    .qtPlotAnimationTitles{
        font-weight: 600;
    }
    .qtPlotAnimationEditPlayContainer{
        flex: 1;
        padding: 10px 10px 0 20px;
        display: flex;
        flex-direction: column;
        .qtPlotAnimationEditPlayActionSelectContainer {
            display: flex;
            align-items: center;
            margin-top: 10px;
            .qtPlotAnimationEditPlayActionSelectContent {
                flex: 1;
                margin-left: 10px;
            }
        }
    }
    .qtPlotAnimationEditPlayFlooterContainer{
        padding: 10px 10px 0 20px;
    }
    // .qtPlotAnimationEditPlayTimeLineContainer{
    // }
}
</style>