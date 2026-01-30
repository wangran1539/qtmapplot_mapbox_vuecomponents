<template>
    <div class="qtPlotAnimationEditPlayWrapper">
        <div class="qtPlotAnimationTitle">
            复盘编辑 <i v-html="svgConfig.qtActionPlanSeparationPanel"></i>
        </div>
        <div class="qtPlotAnimationEditPlayContainer">
            <div class="qtPlotAnimationEditPlayActionSelectContainer">
                <span>动作</span>
                <actionSelect class="qtPlotAnimationEditPlayActionSelectContent" :A="R" :E="E" :form='form'/>
            </div>
            <replayAnimationList ref="animationList" :R="R" :E="E" :selectNodeIds="selectNodeIds" :playTime="playTime" :isPlay="isPlay" :form="form" @sectionItem="sectionItem"/>
        </div>
        <div class="qtPlotAnimationTitle" v-if="form !== 'qtBarWrapper'">
          态势复盘
        </div>
        <animationPlay ref="animationPlay" class="qtPlotAnimationEditPlayFlooterContainer" v-if="form !== 'qtBarWrapper'" :A="R" :E="E" :isDisableSelectPlay="!selectNodeIds.length"/>
        <popupContainer ref="popupContainer" :A="R" :E="E" :playTime="playTime"/>
        <timeLineContainer ref="timeLineContainer" class="qtPlotAnimationEditPlayTimeLineContainer" :A="R" :E="E" :playTime="playTime" :isPlay="isPlay" :playStatus="playStatus" :selectNodeIds="selectNodeIds" :playOptionStatus="playOptionStatus"/>
        <animationPlayToolMenu ref="animationPlayToolMenu"  :A="R" :E="E" :playTime="playTime"  :isPlay="isPlay" :playStatus="playStatus" :playOptionStatus="playOptionStatus" v-show="playToolMenuVisible && isPlay"/>
        <animationSubtitle :A="R" :E="E" :playTime="playTime" :playOptionStatus="playOptionStatus"/>
    </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import popupContainer from './components/popup'
import timeLineContainer from './components/timeLineContainer/index.vue'
import actionSelect from './components/actionSelect.vue'
import replayAnimationList from './components/animationList/replayIndex.vue'
import animationPlay from './components/animationPlay.vue'
import animationPlayToolMenu from './components/animationPlayToolMenu/index.vue'
import animationSubtitle from './components/animationSubtitle/index.vue'
import pluginsManager from '@p/js/manager'
import eventEmitter from '@p/js/class/eventEmitter'
export default {
    name: "qtSituationReplay",
    props: ["http", "baseUrl",'form',"chooseScenarioId", 'replayData'],
    components:{ popupContainer, timeLineContainer, actionSelect, replayAnimationList, animationPlay, animationPlayToolMenu, animationSubtitle },
    data(){
        return{
            svgConfig,
            playToolMenuVisible:false,
            playTime:0,
            isPlay:false,//演播状态
            playStatus:'stop',//演播时间状态（stop,play,pause）
            selectNodeIds:[],
            playOptionStatus:{
                cameraPlayStatus:true, subtitlePlayStatus:true, audioPlayStatus:true, audio1PlayStatus:true
            }
        }
    },
    watch:{
        replayData(newV, oldV){
            // 设置对应章节复盘数据数据
            if(Array.isArray(newV)){
                newV.forEach(v=>this.R.setSectionData(v))
            }else if(newV){
                this.R.setSectionData(newV)
            }
        }
    },
    created(){
        this.E = new eventEmitter
        pluginsManager.add(this);
        this.R = pluginsManager.addClass({ 
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'replayEdit'
        })
        this.R.onSelectSetChange()
        this.R.on('timeChange', time => {
            this.playTime = time
        })
        this.R.on('changeAnimationPlayStatus', isPlay => {
            this.isPlay = isPlay
        })
        this.R.on('changeTimePlayStatus', playStatus => {
            this.playStatus = playStatus
        })
        this.R.on('selectNodeIdsChange', (selectNodeIds) => {
            this.selectNodeIds = selectNodeIds
        })
        this.R.on('playOptionSwitch', (playOptionStatus) => {
            this.playOptionStatus = playOptionStatus
        })
        this.R.on('setParentQtMenuTabsEmit', () => {
            this.setParentQtMenuTabs()
        })
    },
    methods:{
        sectionItem(item){
            this.$emit('sectionItem', item)
        },
        setParentQtMenuTabs(){
          this.$emit('setQtMenuTabs');
        }
    },
    beforeDestroy() {
        this.R.offSelectChange()
        pluginsManager.remove(this);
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