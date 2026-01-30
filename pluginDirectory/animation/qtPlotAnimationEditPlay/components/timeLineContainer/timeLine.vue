<template>
    <div class="qtPlotAnimationEditPlayTimeLine" v-drag>
        <div class="playControlBtnContainer" v-stopdrag>
            <div class="qtPlotAnimationEditPlayTimeLineIcon" v-html="svgConfig.qtPlotAnimationEditPlayTimeLineStop" title="停止复位" @click="stopPlay"></div>
            <div class="qtPlotAnimationEditPlayTimeLineIcon" v-html="svgConfig.qtPlotAnimationEditPlayTimeLinePlayFromBegining" title="从头播放" @click="playFromBeginning"></div>
            <div class="qtPlotAnimationEditPlayTimeLineIcon" v-html="isPlay?playStatus==='play'?svgConfig.qtPlotAnimationEditPlayTimeLinePause:svgConfig.qtPlotAnimationEditPlayTimeLinePlay:svgConfig.qtPlotAnimationEditPlayTimeLinePlay" :title="isPlay?playStatus==='play'?'暂停':'播放':'播放'" @click="play"></div>

        </div>
        <div class="playSpeedContainer" v-stopdrag>
            <qtSelectInput v-model="speed" @change="changeSpeed" class="playSpeedSelect" :selectList="multipleSpeedList" />
        </div>
        <div class="playTimeLineContainer">
            <div class="playTimeLineBarContainer" v-stopdrag>
                <div class="playTimeLineBar" ref="playTimeLineBar" @click="sliderMousemove">
                    <div class="playTimeLineBarLine" ></div>
                    <div class="playTimeLineBarNowTime" :style="{width:(((playTime-startTime)/(endTime-startTime)*100)>100?100:((playTime-startTime)/(endTime-startTime)*100))+'%'}">
                        <div class="playTimeLineBarNowTimeSlider" @mousedown="moveSlider" :style="`background: ${getPlayColor()};`"></div>
                    </div>
                    <div class="playTimeLineBarTrick" v-for="(item,index) in timeTricks" :key="index" :style="{left:item.left + 'px'}">
                        <span class="playTimeLineBarTrickText">{{item.label}}</span>
                    </div>
                    <div class="playTimeLineBarChapterBackgroundContainer" >
                        <div v-for="(item) in animationData" :key="item.id" :style="{width:(item.endTime - item.startTime)/(endTime - startTime)*100+'%',left:item.startTime/(endTime - startTime)*100+'%'}" class="playTimeLineBarChapterBackground"></div>
                    </div>
                </div>    
            </div>
        </div>
        <div class="playTimeLineNowTimeContainer">{{msToTime(playTime)}}</div>
        <div class="qtPlotAnimationEditPlayTimeLineCloseBtn" v-html="svgConfig.qtPlotAnimationTimeLineCloseControl" @click="close"></div>
    </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import { parseTime } from '@p/utils'
export default {
    props:{
        startTime:{
            type:Number,
            default:0
        },
        endTime:{
            type:Number,
            default:4000
        },
        playTime:{
            type:Number,
            default:0
        },
        maxSpacingNumber:{
            type:Number,
            default:20
        },
        A:{
            type:Object,
            default:()=>{
                return {}
            }
        },
        isPlay:{
            type:Boolean,
            default:false
        },
        playStatus:{
            type:String,
            default:'stop'
        },
        animationData:{
            type:Array,
            default:()=>{
                return []
            }
        }
    },
    data(){
        return{
            svgConfig,
            cameraVisible:true,
            audioVisible:true,
            subtitleVisible:true,
            speed:1,
            multipleSpeedList: [
                {label: `0.5`, value: 0.5},
                {label: `1`,   value: 1  },
                {label: `2` ,  value: 2  },
                {label: `3`,   value: 3  },
                {label: `4`,   value: 4  },
                {label: `5`,   value: 5  },
                {label: `6`,   value: 6  }
            ],
            timeSpacingList:[
                1000,//1s
                5000,//5s
                10000,//10s
                30000,//30s
                60000,//1min
                300000,//5min
                600000,//10min
                1800000,//30min
                3600000,//1h
                21600000,//6h
                43200000,//12h
                86400000,//1天
            ],
            isMounted:false
        }
    },
    mounted(){
        this.isMounted = true;
        document.body.appendChild(this.$el)
    },
    beforeDestroy(){
        if(this.$el)document.body.removeChild(this.$el)
    },
    computed:{
        timeTricks(){
            let tricks=[]
            if(this.isMounted){
                let clientWidth = this.$refs.playTimeLineBar.clientWidth?this.$refs.playTimeLineBar.clientWidth:946;
                const totalTime=this.endTime-this.startTime;
                let spacingNumber
                let spacingNumberRest
                let timeSpacing
                let distanceSpacing
                let pattarn = "{i}:{s}"
                for(let i=0;i<this.timeSpacingList.length;i++){
                    spacingNumber=Math.floor(totalTime / this.timeSpacingList[i]);
                    spacingNumberRest=totalTime % this.timeSpacingList[i];
                    if(spacingNumber<=this.maxSpacingNumber){
                        timeSpacing=this.timeSpacingList[i]
                        if(timeSpacing >=300000){
                            pattarn="{h}:{i}"
                        }
                        distanceSpacing=clientWidth/(totalTime / this.timeSpacingList[i])
                        break
                    }
                }
                if(spacingNumber){
                    for(let i=0;i<=spacingNumber;i++){
                        let left = i*distanceSpacing;
                        let trickItem={
                            label:(!spacingNumberRest&&i===spacingNumber?'总长':'')+parseTime(this.startTime+i*timeSpacing,pattarn),
                            value:this.startTime+i*timeSpacing,
                            left:left
                        }
                        if(spacingNumberRest && i===spacingNumber || !spacingNumberRest && i===spacingNumber-1){
                            if(clientWidth - left<60){trickItem.label=''}
                        }
                        tricks.push(trickItem)
                    }
                    if(spacingNumberRest){
                        tricks.push({
                            label:'总长'+parseTime(this.endTime,pattarn),
                            value:this.endTime,
                            left:spacingNumber*distanceSpacing+spacingNumberRest/timeSpacing*distanceSpacing ,
                        })
                    }
                }
            }
            return tricks
        },
    },
    methods:{
        
        getPlayColor(){
            return this.isPlay ? '#00A44A' : 'red'
        },
        changeSpeed(val){
            this.A.changeSpeed(Number(val.value))
        },
        // 注册滑动和取消事件
        moveSlider(){
            document.addEventListener('mousemove', this.sliderMousemove)
            document.addEventListener('mouseup', this.sliderMouseup)
        },
        // 点击时间条或移动滑块时更新滑块位置和当前时间
        sliderMousemove (e) {
            const slideWidth = this.$refs.playTimeLineBar.clientWidth
            const clientX = this.$refs.playTimeLineBar.getBoundingClientRect().x
            let slideX = e.clientX - clientX
            //避免滑块移出滑块条
            if (slideX < 0) slideX = 0
            if (slideX > slideWidth) slideX = slideWidth
            let playTime=this.startTime + (this.endTime - this.startTime) * slideX / slideWidth;
            this.A.setTimePlay(playTime)

        },
        // 滑块取消滑动时
        sliderMouseup () {
            document.removeEventListener('mousemove', this.sliderMousemove)
            document.removeEventListener('mouseup', this.sliderMouseup)
        }, 
        stopPlay(){
            this.A.stopPlay()
        },  
        playFromBeginning(){
            this.A.playFromBeginning()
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
        close(){
            this.$emit('close')
        },
        msToTime(val){
            let seconds = parseInt((val/1000)%60)
            let minutes = parseInt((val/(1000*60))%60)
            let hours = parseInt((val/(1000*60*60)))
            minutes = (minutes < 10) ? '0' + minutes : minutes
            seconds = (seconds < 10) ? '0' + seconds : seconds
            if(hours>1){
                hours = (hours < 10) ? '0' + hours : hours
                return hours + ':' + minutes + ':' + seconds
            }else{
                return minutes + ':' + seconds
            }
        },

    }
    
}
</script>

<style lang='scss' scoped>
    .qtPlotAnimationEditPlayTimeLine{
        width: 1300px;
        height: 50px;
        border: 1px solid #172c51;
        border-radius: 25px;
        display: flex;
        align-items: center;
        position: fixed;
        left: calc(50% - 730px);
        bottom: 20px;
        background: #f3f3f3;
        padding: 0 20px;
        grid-gap: 10px;
        .qtPlotAnimationEditPlayTimeLineIcon{
            width: 30px;
            height: 30px;
            display: block;
            cursor: pointer;
        }
        .playControlBtnContainer{
            display: flex;
            grid-gap: 10px;
        }
        .playSpeedContainer{
            width: 80px;
            height: 36px;
            .playSpeedSelect{
                height: 100%;
            }
        }
        .playTimeLineContainer{
            flex: 1;
            height: 100%;
            .playTimeLineBarContainer{
                padding: 0px 16px;
                background: #d2e5f9;
                height:20px ;
                box-sizing: border-box;
                margin-top: 8px;
                .playTimeLineBar{
                    
                    width: 100%;
                    height: 20px;
                    position: relative;
                    cursor: pointer;
                    .playTimeLineBarLine{
                        height: 0;
                        width: 100%;
                        border-top:1px solid #6c92d3 ;
                        position: absolute;
                        top: 50%;
                    }
                    .playTimeLineBarTrick{
                        position: absolute;
                        top: 0;
                        width: 4px;
                        height: 100%;
                        background: #4472c4;
                        z-index: 1;
                        .playTimeLineBarTrickText{
                            position: absolute;
                            top: 90%;
                            // transform: translateX(-44%);
                            transform: translateX(-60%);
                            user-select: none;
                            font-size: 14px;
                            white-space: nowrap;
                        }
                    }
                    .playTimeLineBarTrick:last-of-type{
                        .playTimeLineBarTrickText{
                            transform: translateX(-72%);
                        }
                    }
                    .playTimeLineBarChapterBackgroundContainer{
                        position:absolute;
                        width:100%;
                        height:100%;
                        .playTimeLineBarChapterBackground{
                            height: 100%;
                            position: absolute;
                        }
                        .playTimeLineBarChapterBackground:nth-of-type(odd){
                            background: transparent; 
                        }
                        .playTimeLineBarChapterBackground:nth-of-type(even){
                            background: #cacdf2
                        }
                    }
                    .playTimeLineBarNowTime{
                        position: absolute;
                        background: #B2DAA4;
                        height: 50%;
                        .playTimeLineBarNowTimeSlider{
                            position: relative;
                            left: calc(100% - 13px);
                            width: 13px;
                            height: 13px;
                            border-radius: 50%;
                            border: 2px solid #fff;
                            // background: #00A44A;
                            cursor: pointer;
                            z-index: 2;
                            

                        }
                    }
                }
            }
           
            
        }
        .playTimeLineNowTimeContainer{
            width: 100px;
            background: #fff;
            height: 30px;
            border: 1px solid #000;
            border-radius: 8px;
            font-size: 22px;
            font-weight: 600;
            text-align: center;
            line-height: 32px;
        }
        .qtPlotAnimationEditPlayTimeLineCloseBtn{
            width: 24px;
            height: 24px;
            position: absolute;
            left: 100%;
            top: 0;
            cursor: pointer;
        }
    }

</style>
