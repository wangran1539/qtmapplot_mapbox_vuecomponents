<template>
    <div class="qtPlotAnimationEditPlayTimeLineWrapper">
        <timeLine class="qtPlotAnimationEditPlayTimeLine" ref="qtPlotAnimationEditPlayTimeLineRef" :A="A" :E="E" v-if="showType==='bottom'" @close="close" :startTime="startTime" :endTime="endTime" :playTime="playTime" :isPlay="isPlay" :playStatus="playStatus" :animationData="animationData"/>
        <timeEdit :playTime="playTime" :isPlay="isPlay" :editType="showType" :A="A" :E="E" :playStatus="playStatus" :selectNodeIds="selectNodeIds" :playOptionStatus="playOptionStatus"  v-show="['defaultScreen','halfScreen','leftScreen'].includes(showType)" />
    </div>
</template>

<script>
import timeLine from "./timeLine.vue"
import timeEdit from './timeEdit.vue'

export default {
    props:["A",'playTime','isPlay','playStatus','selectNodeIds','playOptionStatus','E'],
    components:{ timeLine, timeEdit },
    data(){
        return{
            showType:'close',
            startTime:0,
            endTime:0,
            animationData:[]
        }
    },
    mounted(){
        this.A.on('changeAnimationData',animationData=>{
            if(animationData && animationData.length){
                this.startTime = animationData[0].startTime;
                this.endTime = animationData[animationData.length-1].endTime;
                this.animationData = animationData
            }
        })
    },
    methods:{
        changeShowType(type){
            this.showType = type
            this.$parent.$refs.animationList.timeLineControlStataus = type
        },
        close(){
            this.changeShowType('close')
        }
    }
}
</script>

<style lang="scss" scoped>
.qtPlotAnimationEditPlayTimeLineWrapper{
    .qtPlotAnimationEditPlayTimeLine{
        
    }
    
}
</style>