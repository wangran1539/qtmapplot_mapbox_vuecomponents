<template>
    <div class="qtDialogWrapper" ref="qtDialogWrapper">
        <!-- 卫星目标这个顶部比较特殊 所以单的的处理一下 -->
        <div class="qtDialogStatelliteTarget" v-if="dialogTitle === '卫星目标'">
            <div class="qtDialogStatelliteTargetHeader" @mousedown="headerMouseDown">
                <div class="dialogTitleHeaderleft"></div>
                <div class="dialogTitleHeader">{{ dialogTitle }}</div>
            </div>  
            <div class="dialogTitleRightBox"></div>
        </div>
        <div class="qtDialogHeader" @mousedown="headerMouseDown" v-else>
            {{ dialogTitle }}
            <div class="qtDialogHeaderBtns">
                <i class="qtDialogHeaderBtnItem"
                    v-if="hideBtn" 
                    v-html="svgConfig.tsbhsvgtoggleOpen" 
                    @click="isHide = !isHide" 
                    :style="isHide ? '' : `transform: rotate(180deg);`"
                ></i>
                <i class="qtDialogHeaderBtnItem" v-if="isShowClose" v-html="svgConfig.closeBtn"  @click="close"></i>
            </div>
        </div>  
        <div class="qtDialogContent" v-show="!isHide">
            <slot></slot>
        </div>
    </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {
    name:'qtDialogWrapper',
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
        isChangeView:{
            type:Boolean,
        },
        hideBtn:{
            type:Boolean,
            default:(()=>{
                return false
            })
        }

    },
    data(){
        return{
            disx:0,
            disy:0,
            svgConfig,
            isHide:false
        }
    },
    mounted(){
        this.styleHeight()
        window.addEventListener("resize",this.handleWindowResize)
    },
    unmounted() {
        window.removeEventListener("resize",this.handleWindowResize)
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
            // 限制拖拽范围不超出可视区  因为两个地方用到了这个弹框 所以分别计算
            if(!this.isChangeView){
                if (left <= 0) {
                    left = 5; // 设置成5,离边缘不要太近
                } else if ( left > document.documentElement.clientWidth - this.$refs.qtDialogWrapper.clientWidth ) {
                    // document.documentElement.clientWidth屏幕可视区宽度
                    left = document.documentElement.clientWidth - this.$refs.qtDialogWrapper.clientWidth - 5;
                }
            }else{
                if (left > -418) {
                    left = -418; // 设置成5,离边缘不要太近
                } else if ( left > document.documentElement.clientWidth - this.$refs.qtDialogWrapper.clientWidth ) {
                    // document.documentElement.clientWidth屏幕可视区宽度
                    left = document.documentElement.clientWidth - this.$refs.qtDialogWrapper.clientWidth - 5;
                }
            }
            if (top > document.documentElement.clientHeight - this.$refs.qtDialogWrapper.clientHeight ) {
                top = document.documentElement.clientHeight - this.$refs.qtDialogWrapper.clientHeight - 5;
            }
            if (top <= 0) {
                top = 5;
            }  
            // this.$refs.qtDialogWrapper.style.position = 'fixed'
            this.$refs.qtDialogWrapper.style.left = `${left}px`
            this.$refs.qtDialogWrapper.style.top = `${top}px`
        },
        headerMouseUp(){
            document.removeEventListener('mousemove',this.headerMouseMove)
            document.removeEventListener('mouseup',this.headerMouseUp)
        },
        handleWindowResize(){
            let timer = null;
            if(timer){
                clearTimeout(timer)
            }
            timer = setTimeout(()=>{
                const el = this.$refs.qtDialogWrapper
                if(!el)return
                const rect = el.getBoundingClientRect()
                if(rect.right > document.documentElement.clientWidth - this.$refs.qtDialogWrapper.clientWidth){
                    const left =  document.documentElement.clientWidth - this.$refs.qtDialogWrapper.clientWidth - 5;
                    if(left <= 0){
                        left = 5
                    }
                    this.$refs.qtDialogWrapper.style.left = `${left}px`
                }
                if (rect.top > document.documentElement.clientHeight - this.$refs.qtDialogWrapper.clientHeight) {
                    let top = document.documentElement.clientHeight - this.$refs.qtDialogWrapper.clientHeight - 5;
                    if(top <= 0){
                        top = 5
                    }
                    this.$refs.qtDialogWrapper.style.top = `${top}px`
                }
                timer = null
            },100)
        },
        close(){
            this.$emit("close")
        },
        styleHeight(){
            const windowHeight = window.innerHeight
            let qtDialogWrapper = this.$refs.qtDialogWrapper
            let styleTop = Number(qtDialogWrapper.style.top.replace("px",""))
            if((styleTop + qtDialogWrapper.offsetHeight ) > windowHeight){
                // this.qtSelectListTop = windowHeight-350
                qtDialogWrapper.style.top = (windowHeight-qtDialogWrapper.offsetHeight + "px")
            }
        }
    }
}
</script>

<style lang="scss" scoped>
.qtDialogWrapper{
    display: flex;
    flex-direction: column;
    border: 1px solid #284977;
    z-index: 100;
    position: relative;
    .qtDialogHeader{
        height: 34px;
        background: #284977;
        display: flex;
        align-items: center;
        color: #fff;
        font-weight: 700;
        font-size: 20px;
        padding-left: 8px;
        user-select: none;
        cursor: pointer;
        justify-content: space-between;
        .qtDialogHeaderBtns{
            display: flex;
            .qtDialogHeaderBtnItem{
                width: 18px;
                height: 18px;
                cursor: pointer;
                user-select: none;
                margin-right: 8px;
                display: flex;
                align-items: center;
            }
        }
    }
    .qtDialogStatelliteTarget{
        position: absolute;
        top: -40px;
        left: 0px;
        width: 100%;
        height: 34px;
        line-height: 34px;
        user-select: none;
        cursor: pointer;
        .qtDialogStatelliteTargetHeader{
            background: #f4f5f6;
            width: 60%;
            font-size: 20px;
            font-weight: 600;
            clip-path: polygon(0 0, calc(100% - 34px) 0, 100% 100%, 0 100%);
            border: 3px solid rgba(35, 63, 116, 0.8);
            display: flex;
            align-items: center;
            .dialogTitleHeader{
                margin-left: 15%;
            }
            .dialogTitleHeaderleft{
                height: 34px;
                border-left: 5px solid #ed7d31; 
            }
        
        }
        .dialogTitleRightBox{
            background: rgba(244,245,246,0.6);
            border: 3px solid rgba(35, 63, 116, 0.8);
            width: 15px;
            height: 35px;
            position: absolute;
            left: 52%;
            top: 0px;
            transform: skewX(40deg);
            transform-origin:  top right;
        }
    }
    .qtDialogContent{
        flex: 1;
        background: #f3f3f3;
    }

}
</style>