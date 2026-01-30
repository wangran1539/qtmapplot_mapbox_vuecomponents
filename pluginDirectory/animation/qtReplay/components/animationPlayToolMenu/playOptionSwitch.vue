<template>
    <div class="playOptionSwitchWrapper">
            <qtCheckBox class="playOptionSwitchItem" v-model="cameraPlayStatus" label="相机" @change="playOptionSwitch('camera')"></qtCheckBox>
            <qtCheckBox class="playOptionSwitchItem" v-model="audioPlayStatus" label="声音1" @change="playOptionSwitch('audio')"></qtCheckBox>
            <qtCheckBox class="playOptionSwitchItem" v-model="audio1PlayStatus" label="声音2" @change="playOptionSwitch('audio1')"></qtCheckBox>
            <qtCheckBox class="playOptionSwitchItem" v-model="subtitlePlayStatus" label="字幕" @change="playOptionSwitch('subtitle')"></qtCheckBox>
            <qtCheckBox class="playOptionSwitchItem" v-model="isLoopPlay" label="循环播放" @change="changeIsLoopPlay()"></qtCheckBox>
    </div>
</template>

<script>
export default {
    props:['playOptionStatus','A'],
    data(){
        return {
            isLoopPlay:false,
            cameraPlayStatus:true,
            subtitlePlayStatus:true,
            audioPlayStatus:true,
            audio1PlayStatus:true
            
        }
    },
    methods:{
        playOptionSwitch(type){
            this.A.playOptionSwitch(type)
        },
        changeIsLoopPlay(){
            this.A.changeLoop(this.isLoopPlay)
        }
    },
    watch:{
        playOptionStatus(val){
            this.cameraPlayStatus = val.cameraPlayStatus;
            this.subtitlePlayStatus = val.subtitlePlayStatus;
            this.audioPlayStatus = val.audioPlayStatus;
            this.audio1PlayStatus = val.audio1PlayStataus;
        }     
    },
}
</script>

<style lang='scss' scoped>
    .playOptionSwitchWrapper{
        width: 120px;
        border: 1px solid #7f7f7f;
        background: #fff;
        padding: 10px;
        box-sizing: border-box;
        .playOptionSwitchItem{
            height: 30px;
        }
    }
</style>
