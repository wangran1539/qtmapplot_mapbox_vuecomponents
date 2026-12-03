<template>
    <div class="qtBarWrapper" ref="qtBarWrapper">
        <div class="qtBarHeader" @mousedown="headerMouseDown">
            <div class="point"></div>
            <div class="point"></div>
            <div class="point"></div>
            <div class="point"></div>
            <div class="point"></div>
        </div>  
        <div class="qtBarContent">
           <qtPlotControlMenu  :http="http" :baseUrl="baseUrl" :isOver="isOver" :TB="tbInstance"/>
        </div>
        <div class="qtBarCloseBtn" v-html="svgConfig.qtNavTimeClose" @click="close"></div>
        <div class="qtBarFloatingSketchpad" :class="{qtBarFloatingSketchpadShort:['commonPlotList'].includes(floatingSketchpadKey)}" v-show="floatingSketchpadKey">
            <div class="qtBarFloatingSketchpadTitle" v-if="floatingSketchpadKey === 'qtPlotLibrary'">常规标绘</div>
            <div  class="treeExpandBtnBox"  @click="closeBarFloating">
                <div class="treeExpandBtn"></div>
            </div>
            <qtPlotManage v-show="floatingSketchpadKey === 'qtPlotManage'" :http="http" :baseUrl="baseUrl" form='qtBarWrapper'/>
            <qtPlotAnimationEditPlay v-if="floatingSketchpadKey === 'qtPlotAnimationEditPlay'" :http="http" :baseUrl="baseUrl" form='qtBarWrapper'/>
            <qtPlotLibrary class="qtBarFloatingSketchpadPlotLibrary"  v-if="floatingSketchpadKey === 'qtPlotLibrary'"  :http="http"  :baseUrl="baseUrl" form='qtBarWrapper'/>
            <plotLibraryList v-if="floatingSketchpadKey === 'commonPlotList'" :http="http" :baseUrl="baseUrl" layout="grid" form='qtBarWrapper'/>
            <qtPlotReplace v-show="floatingSketchpadKey === 'replace'" :http="http" :baseUrl="baseUrl"/>
            <dataTree v-show="floatingSketchpadKey === 'showTreeData_copy' || floatingSketchpadKey === 'showTreeData_cut'" :http="http" :baseUrl="baseUrl" :type="floatingSketchpadKey"></dataTree>
        </div>
    </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import pluginsManager from '@p/js/manager'
import plotLibraryList from '@pd/drawing/qtPlotLibrary/plotList.vue'
import qtPlotReplace from "./plotReplace.vue"
import dataTree from "./dataTree.vue"

export default {
    name:'qtBarWrapper',
    props:['http','baseUrl', 'TB'],
    components:{plotLibraryList,qtPlotReplace,dataTree},
    data(){
        return{
            disx:0,
            disy:0,
            svgConfig,
            isOver:false,
            floatingSketchpadKey:'',
            ExpandBtnShow:true,
            tbInstance:null,
        }
    },
    created(){
        // 支持独立引用：未传 TB 时兜底取全局 toolbar 单例（addClass 返回的是同一实例，与 qtToolTabs 场景共享事件总线）
        this.tbInstance = this.TB || pluginsManager.addClass({ CLASS:'toolbar' })
        this.tbInstance.on('floatingSketchpadKeyChange',e=>{ this.floatingSketchpadKey = e })
        // 事件为纯推送无重放，emit 早于本组件创建时会永久丢失，这里主动同步一次当前状态
        this.floatingSketchpadKey = this.tbInstance.floatingSketchpadKey || ''
    },
    methods:{
        headerMouseDown(e){
            // this.disx = e.pageX - this.$refs.qtBarWrapper.offsetLeft;
            // this.disy = e.pageY - this.$refs.qtBarWrapper.offsetTop;
            this.disx = e.pageX - this.getElementLeft(this.$refs.qtBarWrapper)
            this.disy = e.pageY - this.getElementTop(this.$refs.qtBarWrapper)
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
            if (left <= 35) {
                left = 35; // 设置成5,离边缘不要太近
            } else if ( left > document.documentElement.clientWidth - this.$refs.qtBarWrapper.clientWidth ) {
                // document.documentElement.clientWidth屏幕可视区宽度
                left = document.documentElement.clientWidth - this.$refs.qtBarWrapper.clientWidth - 5;
            }
            if (top <= 0) {
                top = 5;
            } else if ( top > document.documentElement.clientHeight - this.$refs.qtBarWrapper.clientHeight ) {
                top = document.documentElement.clientHeight - this.$refs.qtBarWrapper.clientHeight - 5;
            }
            if(top > 955){
              this.isOver = true
            }else{
              this.isOver = false
            }
            this.$refs.qtBarWrapper.style.position = 'fixed'
            this.$refs.qtBarWrapper.style.left = `${left}px`
            this.$refs.qtBarWrapper.style.top = `${top}px`
            this.$refs.qtBarWrapper.style.right = `unset`
            this.$refs.qtBarWrapper.style.bottom = `unset`
        },
        headerMouseUp(){
            document.removeEventListener('mousemove',this.headerMouseMove)
            document.removeEventListener('mouseup',this.headerMouseUp)
        },
        close(){
           this.$emit('closeBtnClick')
        },
        getElementTop(elem){
            var elemTop=elem.offsetTop;
            elem=elem.offsetParent;
            while(elem!=null){
                elemTop+=elem.offsetTop
                elem=elem.offsetParent
            }
            return elemTop
        },
         getElementLeft(elem){
            var elemLeft=elem.offsetLeft;
            elem=elem.offsetParent;
            while(elem!=null){
                elemLeft+=elem.offsetLeft
                elem=elem.offsetParent
            }
            return elemLeft
        },
        closeBarFloating(){
              this.tbInstance.setFloatingSketchpadKey('')
        }
    }
}
</script>

<style lang="scss" scoped>
.qtBarWrapper{
    display: flex;
    border: 1px solid #172c51;
    position: relative;
    .qtBarHeader{
        // height: 70px;
        // height: 50px;
        width: 16px;
        background: #0d5da4;
        display: flex;
        flex-direction: column;
        justify-content: space-around;
        align-items: center;
        padding: 6px 0;
        box-sizing: border-box;
        cursor: pointer;
        user-select: none;
        .point{
            width: 3px;
            height: 3px;
            border-radius: 50%;
            background: #ccc;
        }
    }
    .qtBarContent{
        flex: 1;
        background: #f3f3f3;
        // padding: 0 5px;
        display: flex;
        align-items: center;
        // width: 344px;
    }
    .qtBarCloseBtn{
        position: absolute;
        right:-24px;
        top: 1px;
        cursor: pointer;
        user-select: none;
        width: 20px;
        height: 20px;
        ::v-deep svg{
            width: 100%;
            height: 100%;
        }
    }
    .qtBarFloatingSketchpad{
        width: calc(100% + 2px);
        height: 740px;
        position: absolute;
        top: 44px;
        left: -1px;
        background: #f3f3f3;
        padding: 20px 20px 18px 20px;
        box-sizing: border-box;
        border: 1px solid #172c51;
        border-top: 0;
        .qtBarFloatingSketchpadPlotLibrary{
            height: 95%;
            // margin-left: 20px;
        }
        .qtBarFloatingSketchpadTitle{
            margin-bottom:10px ;
            font-weight: 600;
        }
        .treeExpandBtnBox{
            width: 20px;
            height: 20px;
            display: flex;
            align-items: center;
            position: absolute;
            right: 10px;
            top: 10px;
            cursor: pointer;
            .treeExpandBtn{
                width: 10px;
                height: 10px;
                border-left: 1px solid #303030;
                border-top: 1px solid #303030;
                transform: rotate(45deg);
                
            }
        }
    }
    .qtBarFloatingSketchpadShort{
        height: auto;
        padding: 0;
    }
}
</style>