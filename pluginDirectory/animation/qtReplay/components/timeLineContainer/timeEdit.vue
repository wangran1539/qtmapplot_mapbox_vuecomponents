<template>
    <div class="qpaepTimeEditWrapper" :class="{qpaepTimeEditWrapperHalfScreen:editType === 'halfScreen', qpaepTimeEditWrapperLeftScreen:editType === 'leftScreen'}">
        <div class="qpaepTimeEditContainer">
            <div class="qpaepTimeEditContainerBorderLine">

            </div>
            <div class="qpaepTimeEditContainerLeft">
                <qpaepTimeEditContainerLT :A="A" :E="E" :chapterInfo="chapterInfo" :toolBtnList="toolBtnList" :isPlay="isPlay" :playStatus="playStatus" :playOptionStatus="playOptionStatus"/>
                <qpaepTimeEditContainerLB :A="A" :E="E" v-if="timeLineData" :timeLineData="timeLineData" :selectTargetObjectIds="selectTargetObjectIds" :hideBranchIds="hideBranchIds" @changeHideBranchIds="changeHideBranchIds" :playTime="playTime"/>
            </div>
            <div class="qpaepTimeEditContainerRight" ref="qpaepTimeEditContainerRight">
                <qpaepTimeEditContainerRT :A="A" :E="E" 
                    :chapterInfo="chapterInfo" 
                    :lastTime="getEndTime()"
                    :astronomyTimeScale="astronomyTimeScale()"
                    :secondPx="secondPx"
                    :timeScale="timeScale"
                    :playTime="playTime"
                    @changeSecondPx="changeSecondPx"
                />
                <qpaepTimeEditContainerRB 
                    :A="A" :E="E" :lastTime="getEndTime()" 
                    v-if="timeLineData" 
                    :timeLineData="timeLineData" 
                    :secondPx="secondPx"
                    :timeScale="timeScale" 
                    :selectNodeIds="selectNodeIds"
                    :selectTargetObjectIds="selectTargetObjectIds"
                    :hideBranchIds="hideBranchIds"
                    @changeHideBranchIds="changeHideBranchIds"
                />
                <qpaepTimeEditContainerRH :chapterInfo="chapterInfo" :A="A" :E="E" v-if="timeLineData" :timeLineData="timeLineData" :playTime="playTime" :isPlay="isPlay" :secondPx="secondPx" :timeScale="timeScale" />
            </div>
            <qpaepTimeEditContainerRS :chapterInfo="chapterInfo" :A="A" :E="E" v-if="timeLineData" :timeLineData="timeLineData" />
        </div>
    </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import qpaepTimeEditContainerLT from './timeEditLT.vue'
import qpaepTimeEditContainerLB from './timeEditLB.vue'
import qpaepTimeEditContainerRT from './timeEditRT.vue'
import qpaepTimeEditContainerRB from './timeEditRB.vue'
import qpaepTimeEditContainerRS from './timeEditRS.vue'
import qpaepTimeEditContainerRH from './timeEditHand.vue'

export default {
    props:['editType', 'A', 'E', 'playTime', 'isPlay', 'playStatus','selectNodeIds','playOptionStatus'],
    components:{ qpaepTimeEditContainerLT, qpaepTimeEditContainerLB, qpaepTimeEditContainerRT, qpaepTimeEditContainerRB, qpaepTimeEditContainerRS, qpaepTimeEditContainerRH },
    mounted(){
        this.A.on('timeLineDataChange',e=>{
            this.timeLineData = e
        })
        this.A.on('selectChapterChange',e=>{
            this.chapterInfo = e
        })
        this.A.on('selectTargetObjectIdsChange',e=>{
            this.selectTargetObjectIds = e
        })
    },
    data(){
        return {
            svgConfig,
            secondPx: 10,//一秒多少像素
            timeScale: 1000,//时间缩放比例-多少毫秒等于  1secondPx
            chapterInfo:{},
            hideBranchIds:[],
            toolBtnList:[
                [
                    { name:'添加相机', icon:'qtSceneCarmerAdd', key:'addCamera' },
                    { name:'添加声音', icon:'qtSceneAudioAdd', key:'addAudio' },
                    { name:'添加字幕', icon:'qtSceneTextAdd', key:'addSubtitle' },
                    { name:'添加倍速控制', icon:'speedAdd', key:'addSpeedContrl' },
                ]
            ],
            timeLineData:null,
            selectTargetObjectIds:[],
        }
    },
    methods:{
        changeHideBranchIds(val){
            this.hideBranchIds = val
        },
        changeSecondPx(val){
            this.secondPx = val
        },
        getEndTime(){
            let endTime = 1000
            if(this.chapterInfo.props&&this.chapterInfo.props.replayTime){
                endTime = this.chapterInfo.props.replayTime
            }else{
                this.A.U.eachTreeData({ tree:this.timeLineData || [], callback:item=>{
                    const itemTime = Number(item.startTime || 0) + Number(item.props.lapsedTime || 0) + Number(item.props.delay || 0)
                    if(itemTime > endTime)endTime = itemTime
                    endTime = Math.max(endTime,itemTime)
                }})
                endTime = Math.max(
                    endTime,
                    Math.max(...(this.chapterInfo.studioSubtitles || []).map(v=>v.endTime)),
                    Math.max(...(this.chapterInfo.cameras || []).map(v=>v.startTime + v.animationDuration)),
                )
                const audioLists = this.chapterInfo.audioLists || []
                audioLists.forEach(item=>{
                    endTime = Math.max(
                        endTime,
                        Math.max(...(item || []).map(v=>v.startTime + v.duration)),
                    )
                })        
            }

            const oneMinute = 1000 * 60
            return Math.ceil(endTime / oneMinute) * oneMinute / this.timeScale
        },
        astronomyTimeScale(){//多少天文时间等于 1secondPx 
            if(this.chapterInfo.props&&this.chapterInfo.props.astronomyLapsedTime){
                let astronomyTime= this.chapterInfo.props.astronomyEndTime-this.chapterInfo.props.astronomyStartTime;
                return astronomyTime/this.chapterInfo.props.astronomyLapsedTime*this.timeScale
            }else{
                return 1000
            }
        }


    }
}
</script>

<style lang="scss" scoped>
.qpaepTimeEditWrapper{
    position: fixed;
    background: #f3f3f3;
    left: 470px;
    right: 0;
    height: 30%;
    bottom: 0;
    display: flex;
    padding: 14px 24px 22px 32px;
    box-sizing: border-box;
    &::after{
        content: "";
        height: 15px;
        width: 100%;
        position: absolute;
        top: -15px;
        right: 0;
        background: linear-gradient(0deg, rgba(0, 0, 0, 0.4), transparent);
    }
    &::before{
        content: "";
        height: 100%;
        width: 15px;
        position: absolute;
        top: 0;
        left: 0;
        background: linear-gradient(90deg, rgba(0, 0, 0, 0.4), transparent);
    }
    .qpaepTimeEditContainer{
        flex: 1;
        display: flex;
        box-sizing: border-box;
        border-top: 1px solid #808080;
        position: relative;
        .qpaepTimeEditContainerBorderLine{
            width: 100%;
            height: 1px;
            background: #808080;
            position: absolute;
            left: 0;
            bottom: 0;
        }
        .qpaepTimeEditContainerLeft{
            width: 242px;
            background: #fff;
            display: flex;
            flex-direction: column;
        }
        .qpaepTimeEditContainerRight{
            flex: 1;
            height: calc(100% + 8px);
            width: 0;
            display: flex;
            flex-direction: column;
            overflow-x: scroll;
            overflow-y: hidden;
            scrollbar-color: #c4c4c4 #dadada;
            scrollbar-width: thin;
            -ms-overflow-style: none;
            position: relative;
            &::-webkit-scrollbar {
                background-color: #dadada;
                height: 8px;
            }
            &::-webkit-scrollbar-thumb {
                background: #c4c4c4;
            }
        }
        
    }
}
.qpaepTimeEditWrapperHalfScreen{
    height: 50%;
}
.qpaepTimeEditWrapperLeftScreen{
    right: 50%;
    height: 100%;
    padding: 82px 20px 20px 32px;
    &::after{
        content: "";
        height: 100%;
        width: 15px;
        position: absolute;
        top: 0;
        right: -15px;
        background: linear-gradient(90deg, rgba(0, 0, 0, 0.4), transparent);
    }
}
</style>