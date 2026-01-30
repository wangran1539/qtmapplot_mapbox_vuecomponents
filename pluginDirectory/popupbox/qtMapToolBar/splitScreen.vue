<template>
    <div class="splitScreenWrapper">
        <div class="splitScreenList">
            <div class="splitScreenItem"  v-for="(item,index) in btnList1"  :key="index" @click="itemClick(item)">
                <div class="splitScreenItemIcon" :class="{splitScreenItemIconActive:recordState[item.key]}"  v-html="svgConfig[item.icon]"> </div>
                <div class="splitScreenItemLabel"> {{ item.label }} </div>
            </div>
        </div>
        <div  class="splitScreenList">
            <div class="splitScreenItem"  v-for="(item,index) in btnList2"  :key="index" @click="splitScreenItemClick(item)">
                <div class="splitScreenItemIcon" :class="{splitScreenItemIconActive:screenType===item.path}"  v-html="svgConfig[item.icon]"> </div>
                <div class="splitScreenItemLabel"> {{ item.label }} </div>
            </div>
        </div>
        <div class="splitScreenTail" v-html="svgConfig.mapMeasureRight">
        </div>
        <div class="splitScreenList">
            <div class="splitScreenItem"  v-for="(item,index) in btnList3"  :key="index" @click="itemClick(item)">
                <div class="splitScreenItemIcon" :class="{splitScreenItemIconActive:recordState[item.key]}"  v-html="svgConfig[item.icon]"> </div>
                <div class="splitScreenItemLabel"> {{ item.label }} </div>
            </div>
        </div>
    </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {
    data() {
        return {
        svgConfig,
        screenType:'/',
        btnList1:[
            {label: '鹰眼', icon: 'toolBarEagleEye', key: 'eagleEyeMap' },
            {label: '开窗', icon: 'openWindow', key: 'openWindow'},
            {label: '时间', icon: 'qtSystemTime', key: 'systemTimeDisplayFrame' },
        ],
        btnList2: [
            {label: '一屏', icon: 'qtSplitScreen1', path: '/' },
            {label: '双屏', icon: 'qtSplitScreen2', path: '/twoScreen' },
            {label: '三屏', icon: 'qtSplitScreen3', path: '/threeScreen' },
            {label: '四屏', icon: 'qtSplitScreen', path: '/fourScreen' },
        ],
        btnList3: [
            {label: '全屏', icon: 'mapFullScreenBtnIcon', key: 'fullScreen' },
            {label: '隐藏', icon: 'mapHidePanelBtnIcon', key: 'hidePanel' },
        ],
        recordState:{},
        }
    },
    created(){
            this.btnList2.forEach(item=>{
                if(window.top.location.href.includes(item.path))this.screenType = item.path
            })
    },
    methods: {
        splitScreenItemClick(item) {
            window.top.location.hash = '#' + item.path
            window.location.reload()
        },
        itemClick(item){
            this.changeRecordState(item);
            this.$parent[item.key]&&this.$parent[item.key](item)
        },
        changeRecordState(key,trueCB,falseCb){
            if(this.recordState[key]){
                this.recordState[key] = false
                trueCB && trueCB()
            }else{
                this.recordState[key] = true
                falseCb && falseCb()
            }
            this.$forceUpdate()
        },
    }
}
</script>

<style lang="scss" scoped>
.splitScreenWrapper {
    background: #f3f7f9;
    border-radius: 6px;
    box-shadow: 0 2px 2px rgb(0 0 0 / 22%);
    padding: 4px 10px;
    display: flex;
    flex-direction: column;
    .splitScreenList {
        display: flex;
        justify-content: center;
        .splitScreenItem {
            padding: 8px;
            display: flex;
            flex-direction: column;
            align-items: center;
            .splitScreenItemIcon, .splitScreenItemLabel {
                cursor: pointer;
                user-select: none;
            }
            .splitScreenItemIcon {
                width: 50px;
                height: 50px;
                padding: 10px;
                box-sizing: border-box;
                display: flex;
                justify-content: center;
                align-items: center;
                background: #e5e8ea;
                border: 1px solid #b6bec4;
                border-radius: 10px;
            }
            .splitScreenItemIconActive{
                background: #cbeaff;
                border-color: #0c60f9;
            }
            .splitScreenItemLabel{
                margin-top: 6px;
            }
        }
        .line{
            height: 75px;
            border-left: 1px solid #0c60f9;
            margin: 8px;
        }
    }
    .splitScreenTail{
        position: absolute;
        right: -25px;
        top: 0px;
    }
}
</style>