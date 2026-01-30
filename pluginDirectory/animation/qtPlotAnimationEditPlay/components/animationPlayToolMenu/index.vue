<template>
   <div class="qtPlotAnimationPlayToolMenuWrapper"   @mouseenter="playToolMenuShow" @mouseleave="playToolMenuHidden">
        <div class="qtPlotAnimationPlayToolMenuContainer" v-show="playToolMenuVisible">
            <div class="qtPlotAnimationPlayToolMenuBtn" v-for="(item,index) in btnList" :key="index" :title="item.title" v-html="svgConfig[item.icon]"  @click="item.eventType==='click' && btnItemClick(item)"
            @mouseenter="btnItemMouseenter(item)"></div>
            <div class="qtPlotAnimationPlayToolMenuBtn" :title="playStatus==='play'?'暂停':'播放'" v-html="playStatus==='play'?svgConfig.broadcastControlPause:svgConfig.broadcastControlPlay" @click="pause" @mouseenter="btnItemMouseenter({key:'pause'})"></div>
            <chapterSelectList class="chapterSelectList" :chapterList="A.animationData" :A="A" :E="E" v-show="popupVisible==='chapterSelect'"/>
            <playOptionSwitch class="playOptionSwitch" :playOptionStatus="playOptionStatus" :A="A" :E="E" v-show="popupVisible==='optionSwitch'"/>
        </div>
   </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import chapterSelectList from './chapterSelectList.vue'
import playOptionSwitch from './playOptionSwitch.vue'
export default {
    props:['A','playTime','isPlay','playStatus','playOptionStatus','E'],
    components:{ chapterSelectList, playOptionSwitch },
    data(){
        return{
            svgConfig,
            playToolMenuVisible:false,
            popupVisible:'none',
            hoverTimeOut:null,
            popupHoverTimeOut:null,
            hoverTime:1000,
            playChapterIndex:0,//正在播放的章节index
            timeLineStataus:false,
            btnList:[
                { title: "停止", icon: "broadcastControlPlayStop",  eventType:'click', key:"stopPlay"},
                { title: "章节选择", icon: "broadcastControlPlayDetail", eventType:'mouseenter', key:"chapterSelect"},
                { title: "上一章节", icon: "broadcastControlPlayPrev", eventType:'click', key:"preChapter"},
                { title: "下一章节", icon: "broadcastControlPlayNext", eventType:'click', key:"nextChapter"},
                { title: "演播控制器开关", icon: "broadcastControlTimelineSwitch", eventType:'click', key:"switchTimeLine"},
                { title: "选项开关", icon: "broadcastControlOptionSwitch", eventType:'mouseenter', key:"optionSwitch"},
            ]
        } 
    },
    mounted(){
        document.body.appendChild(this.$el)
    },
    watch:{
        playTime(val){
            let chapterList = this.A.animationData;
            for(let i=0;i<chapterList.length;i++){
                if(chapterList[i].startTime<=val && val<=chapterList[i].endTime){
                    this.playChapterIndex = i
                }
            }
        }
    },
    methods:{
        btnItemClick(item){
            this[item.key]()
        },
        btnItemMouseenter(item){
            this.clearPopupHoverTimeOut()
            this.popupVisible = item.key
        },
        playToolMenuShow(){
            clearTimeout(this.hoverTimeOut)
            this.playToolMenuVisible = true
            this.clearPopupHoverTimeOut()
        },
        playToolMenuHidden(){
            clearTimeout(this.hoverTimeOut)
            this.hoverTimeOut = setTimeout(()=>{
                 this.playToolMenuVisible = false
            },this.hoverTime)
            this.clearPopupHoverTimeOut()
            this.popupHoverTimeOut = setTimeout(()=>{
                this.popupVisible  = 'none'
            },500)
        },
        clearPopupHoverTimeOut(){
            clearInterval(this.popupHoverTimeOut)
            this.popupHoverTimeOut = null
        },
        stopPlay(){
            this.A.stopPlay()
            if(qtPluginsManager.refs.qtMapToolBar) qtPluginsManager.refs.qtMapToolBar.showPanel({keyCode:27});
        },
        preChapter(){
            if(!this.playChapterIndex) return
            this.playChapterIndex--
            if(!this.A.animationData || !this.A.animationData[this.playChapterIndex]) return
            this.A.setTimePlay(this.A.animationData[this.playChapterIndex].startTime)

        },
        nextChapter(){
            if(!this.A.animationData || this.playChapterIndex>=this.A.animationData.length-1) return
            this.playChapterIndex++
            if(!this.A.animationData[this.playChapterIndex]) return
            this.A.setTimePlay(this.A.animationData[this.playChapterIndex].startTime)
        },
        pause(){
            if(this.isPlay){
                if(this.playStatus==='play'){
                    this.A.pausePlay()
                }else{
                    this.A.play()
                }
            }
        },
        switchTimeLine(){
            this.timeLineStataus = !this.timeLineStataus
            if(this.timeLineStataus && this.$parent.$refs.timeLineContainer.showType!=='bottom'){
                this.$parent.$refs.timeLineContainer.showType = 'bottom'
                this.$parent.$refs.animationList.timeLineControlStataus = 'bottom'
            }
            if(this.timeLineStataus){
                this.$parent.$refs.timeLineContainer.$refs.qtPlotAnimationEditPlayTimeLineRef.$el.style.zIndex=1501
            }else{
                this.$parent.$refs.timeLineContainer.$refs.qtPlotAnimationEditPlayTimeLineRef.$el.style.zIndex=1
            }
        }
    },
    
}
</script>

<style lang='scss' scoped>
    .qtPlotAnimationPlayToolMenuWrapper{
        position: fixed;
        bottom: 10px;
        left: 20px;
        z-index: 1501;
        width: 270px;
        height: 30px;
        .qtPlotAnimationPlayToolMenuContainer{
            display: flex;
            grid-gap: 10px;
            
            .qtPlotAnimationPlayToolMenuBtn{
                width: 30px;
                height: 30px;
                cursor: pointer;
            }
            .chapterSelectList{
                position: absolute;
                bottom: calc(100% + 10px);
                left:-10px
            }
            .playOptionSwitch{
                position: absolute;
                bottom: calc(100% + 10px);
                left:160px
            }
        }
       
        

        
    }

</style>
