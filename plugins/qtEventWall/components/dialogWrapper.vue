<template>
    <div class="qtDialogWrapper" ref="qtDialogWrapper">
        <div class="qtDialogHeader" @mousedown="headerMouseDown">
            {{ dialogTitle }} <i v-if="isShowClose" v-html="svgConfig.closeBtn" class="closeBtn" @click="close"></i>
        </div>  
        <div class="qtDialogContent">
            <slot></slot>
        </div>
    </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
export default {
    props:{
        dialogTitle:{
            type:String,
            default:(()=>{
                return ''
            })
        },
        isShowClose:{
            type:Boolean,
            default:(()=>{
                return false
            })
        },
    },
    data(){
        return{
            disx:0,
            disy:0,
            svgConfig
        }
    },
    methods:{
        headerMouseDown(e){
            this.disx = e.pageX - this.$refs.qtDialogWrapper.offsetLeft;
            this.disy = e.pageY - this.$refs.qtDialogWrapper.offsetTop;
            if (e.preventDefault) {
                e.preventDefault();
            } else {
                e.returnValue = false; // 解决快速频繁拖动滞后问题
            }
            document.addEventListener('mousemove',this.headerMouseMove)
            document.addEventListener('mouseup',this.headerMouseUp)
        },
        headerMouseMove(e){
            // 鼠标位置-鼠标相对元素位置=元素位置
            let left = e.clientX - this.disx;
            let top = e.clientY - this.disy;
            // 限制拖拽范围不超出可视区
            if (left <= 0) {
                left = 5; // 设置成5,离边缘不要太近
            } else if ( left > document.documentElement.clientWidth - this.$refs.qtDialogWrapper.clientWidth ) {
                // document.documentElement.clientWidth屏幕可视区宽度
                left = document.documentElement.clientWidth - this.$refs.qtDialogWrapper.clientWidth - 5;
            }
            if (top <= 0) {
                top = 5;
            } else if ( top > document.documentElement.clientHeight - this.$refs.qtDialogWrapper.clientHeight ) {
                top = document.documentElement.clientHeight - this.$refs.qtDialogWrapper.clientHeight - 5;
            }
            this.$refs.qtDialogWrapper.style.position = 'fixed'
            this.$refs.qtDialogWrapper.style.left = `${left}px`
            this.$refs.qtDialogWrapper.style.top = `${top}px`
            this.$refs.qtDialogWrapper.style.right = `unset`
            this.$refs.qtDialogWrapper.style.bottom = `unset`
        },
        headerMouseUp(){
            document.removeEventListener('mousemove',this.headerMouseMove)
            document.removeEventListener('mouseup',this.headerMouseUp)
        },
        close(){
            this.$emit("close")
        }
    }
}
</script>

<style lang="scss" scoped>
.qtDialogWrapper{
    z-index: 100;
    display: flex;
    flex-direction: column;
    position: fixed;
    // border: 1px solid #0d5da4;
    .qtDialogHeader{
        height: 34px;
        background: #0d5da4;
        display: flex;
        align-items: center;
        color: #fff;
        font-weight: 700;
        font-size: 20px;
        padding-left: 8px;
        user-select: none;
        cursor: pointer;
        display: grid;
        grid-template-columns: 1fr auto;
        .closeBtn{
        width: 18px;
        height: 18px;
        cursor: pointer;
        user-select: none;
        margin-right: 8px;
       display: flex;
       align-items: center;
        }
    }
    .qtDialogContent{
        flex: 1;
        // background: #f3f3f3;
    }

}
</style>