<template>
    <div class="eagleEyeMapWrapper" 
        ref="eagleEyeMapWrapper" 
        @mouseover="titleIsShow=true" 
        @mouseleave="mouseout()" 
        >
        <div class="eagleEyeMapContainer">
            <div class="eagleEyeMapContainerTitle"  v-show="titleIsShow"  @mousedown="headerMouseDown">
                <div class="eagleEyeMapContainerTitleIcon" v-html="svgConfig.toolBarEagleEyeSet" @click="showDialog = !showDialog"></div>
                <div class="eagleEyeMapContainerTitleIcon" v-html="svgConfig.toolBarEagleEyeClose" @click="close"></div>
            </div>
            <div class="eagleEyeMapContainerSetDia" v-show="showDialog && titleIsShow" >
                <div class="eagleEyeMapContainerSetDiaItem">
                    大小控制
                    <qtSelect class="eagleEyeMapContainerSetDiaSelect" v-model="mapStyle.sizeControl" :selectList="optionSelectList.sizeControl" @change="SelectInputerChange"/>
                </div>
                <div class="eagleEyeMapContainerSetDiaItem">
                    长宽方向
                    <qtSelect class="eagleEyeMapContainerSetDiaSelect" v-model="mapStyle.lengthWidthDirection" :selectList="optionSelectList.lengthWidthDirection" @change="SelectInputerChange"/>
                </div>
                <div class="eagleEyeMapContainerSetDiaItem">
                    态势内容
                    <qtSelect class="eagleEyeMapContainerSetDiaSelect" v-model="mapStyle.situationContent" :selectList="optionSelectList.situationContent" @change="SelectInputerChange"/>
                </div>
                <div class="eagleEyeMapContainerSetDiaItem">
                    默认范围
                    <div class="eagleEyeMapContainerSetDiaSvg" v-html="svgConfig.toolBarEagleEyeGetMap" @click="getMiniMapBounds(true)"></div>
                </div>
            </div>
            <!-- 这里放鹰眼地图 -->
            <ContainerMap 
                ref="ContainerMap"
                :http="http" 
                :baseUrl="baseUrl" 
                :TB ="TB" 
                :E='E'
                :eagleEyeMapStyle='eagleEyeMapStyle' 
                :mapStyle='mapStyle'/>
        </div>
    </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import ContainerMap from './eagleEyeMapContainerMap.vue'

export default {
    props: ["http", "baseUrl", 'TB','E'],
    components:{ContainerMap },
    data () {
        return { 
            svgConfig,
            disx:0,
            disy:0,
            minLeft:-2440,
            maxLeft:-453,
            optionSelectList:{
                sizeControl:[
                    {
                        label: "小",
                        value:1,
                    },
                    {
                        label: "中",
                        value:2,
                    },
                    {
                        label: "大",
                        value:3,
                    },
                ],
                lengthWidthDirection:[
                    {
                        label: "横向",
                        value:1,
                    },
                    {
                        label: "正方形",
                        value:2,
                    },
                    {
                        label: "纵向",
                        value:3,
                    },
                ],
                situationContent:[
                    {
                        label: "有",
                        value:1,
                    },
                    {
                        label: "无",
                        value:2,
                    },
                ],
            },
            mapStyle:{
                sizeControl:1,
                lengthWidthDirection:1,
                situationContent:1,
                defaultScope:"",
            },
            showDialog:false,
            titleIsShow:false,
            eagleEyeMapStyle:null,
            inMap:false,
        };
    },
    created(){  
        this.TB.on('getUserMapSet',e=>{ 
            this.mapStyle  = e
        })
        this.TB.on('getMaxLeft',e=>{ 
            this.maxLeft  = e
        })
    },
    mounted(){
        this.eagleEyeMapStyle = this.$refs.eagleEyeMapWrapper
    },
    methods: { 
        //这里直接把移动方法复制过来用
        headerMouseDown(e){
            this.disx = e.pageX - this.$refs.eagleEyeMapWrapper.offsetLeft;
            this.disy = e.pageY - this.$refs.eagleEyeMapWrapper.offsetTop;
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
            if (left > this.maxLeft) {
                left = this.maxLeft; 
            } else if ( left > document.documentElement.clientWidth - this.$refs.eagleEyeMapWrapper.clientWidth ) {
                left = document.documentElement.clientWidth - this.$refs.eagleEyeMapWrapper.clientWidth - 5;
            }else if(left < this.minLeft){
                left = this.minLeft
            }
            if (top <= 0) {
                top = 0;
            } else if ( top > document.documentElement.clientHeight - this.$refs.eagleEyeMapWrapper.clientHeight ) {
                top = document.documentElement.clientHeight - this.$refs.eagleEyeMapWrapper.clientHeight - 5;
            }
            this.$refs.eagleEyeMapWrapper.style.left = `${left}px`
            this.$refs.eagleEyeMapWrapper.style.top = `${top}px`
        },
        headerMouseUp(){
            document.removeEventListener('mousemove',this.headerMouseMove)
            document.removeEventListener('mouseup',this.headerMouseUp)
        },
        close(){
            this.$emit('closeBtnClick')
        },
        SelectInputerChange(){
            const widthOrHeght = {
                big:["600px","333px"],
                small:['400px','225px'],
                middle:['500px','279px']
            }
            this.showDialog = false
            this.TB.SelectInputerChange(this.mapStyle,this.eagleEyeMapStyle,widthOrHeght)
            // this.$refs.ContainerMap.loadUserMapStyle()
            this.$nextTick(()=>{
                this.E.emit('minimapResize')
             })
        },
        getMiniMapBounds(val){
            this.showDialog = false
            this.E.emit('getMiniMapBounds',val)
        },
        mouseout(){
            this.titleIsShow =false 
            this.showDialog = false
        }
   },
};
</script>

<style lang="scss" scoped>
.eagleEyeMapWrapper {
    width: 400px;
    height: 225px;
    border: 2px solid #666;
    position: relative;
    .eagleEyeMapContainer{
        width: 100%;
        height: 100%;
    }
    .eagleEyeMapContainerTitle{
        background: #666;
        opacity: 0.4;
        padding: 0px 10px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        position: absolute;
        z-index: 2;
        width: calc(100% - 20px);
        .eagleEyeMapContainerTitleIcon{
            cursor: pointer;
        }
    }
    .eagleEyeMapContainerSetDia{
        // width: 150px;
        padding: 10px;
        background: #f3f3f3;
        position: absolute;
        left: 40px;
        top: 8px;
        z-index: 2;
        .eagleEyeMapContainerSetDiaItem{
            display: flex;
            align-items: center;
            margin-top: 10px;
            font-size: 14px;
            .eagleEyeMapContainerSetDiaSelect{
                margin-left: 20px;
                flex: 1;
            }
            .eagleEyeMapContainerSetDiaSvg{
                margin: 2px 0 0 20px;
                cursor: pointer;
                ::v-deep svg{
                    width: 50%;
                    height: 50%;
                    background: #333;
                }
            }
        }
    }
}
</style>