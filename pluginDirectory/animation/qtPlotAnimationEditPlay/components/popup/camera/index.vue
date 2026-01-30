<template>
    <qtDialogWrapper  class="qtPlotAnimationEditPlayCameraSetWrapper" ref="qtPlotAnimationEditPlayCameraSetRef" dialogTitle="相机设置" v-show="cameraItem&&cameraItem.type==='camera'">
        <div class="qtPlotAnimationEditPlayCameraSetContent">
            <div class="qtPlotAnimationEditPlayCameraSetFormItem">
                <label class="qtPlotAnimationEditPlayCameraSetFormItemLabel">开始时间</label>
                <qtTimeInput class="qtPlotAnimationEditPlayCameraSetFormItemTimeInput" v-model="cameraData.startTime" :pattern="`{h}:{i}:{s}`" />
            </div>
            <div class="qtPlotAnimationEditPlayCameraSetFormItem">
                <label class="qtPlotAnimationEditPlayCameraSetFormItemLabel">相机视图</label>
                <div class="qtPlotAnimationEditPlayCameraSetFormItemContent">
                    <div class="qtPlotAnimationEditPlayCameraSetFormItemTextDisplay">当前视图</div>
                    <div class="qtPlotAnimationEditPlayCameraSetFormItemBtn" @click="refreshView">获取当前视图</div>
                </div>
            </div>
            <div class="qtPlotAnimationEditPlayCameraSetFormItem">
                <label class="qtPlotAnimationEditPlayCameraSetFormItemLabel">地图数据</label>
                <qtSelect v-model="cameraData.mapData" :selectList="cameraMapStyleList"/>
            </div>
            <div class="qtPlotAnimationEditPlayCameraSetFormLine"></div>
            <div class="qtPlotAnimationEditPlayCameraSetFormItem">
                <label class="qtPlotAnimationEditPlayCameraSetFormItemLabel">相机切换</label>
                <qtSelect v-model="cameraData.cameraSwitch" :selectList="cameraSwitchModeList"/>
            </div>
            <div class="qtPlotAnimationEditPlayCameraSetFormItem">
                <label class="qtPlotAnimationEditPlayCameraSetFormItemLabel">切换平滑</label>
                <qtSelect v-model="cameraData.switchSmooth" :selectList="cameraSwitchSmoothList" :disabled="!cameraData.cameraSwitch"
                />
            </div>
            <div class="qtPlotAnimationEditPlayCameraSetFormItem">
                <label class="qtPlotAnimationEditPlayCameraSetFormItemLabel">相机运动</label>
                <qtSelect v-model="cameraData.cameraMovement" :selectList="cameraSwitchMoveList"/>
            </div>
            <div class="qtPlotAnimationEditPlayCameraSetFormItem qtPlotAnimationEditPlayCameraSetFormItemColumnThree">
                <label class="qtPlotAnimationEditPlayCameraSetFormItemLabel">运动关联</label>
                <div class="qtPlotAnimationEditPlayCameraSetFormItemTextDisplay">{{cameraData.correlationName}}</div>
                <div class="qtPlotAnimationEditPlayCameraSetFormItemBtn" :style="{color:cameraData.cameraMovement?'#000':'#ccc'}" @click="getRelatePlot">获取</div>
            </div>
            <div class="qtPlotAnimationEditPlayCameraSetFormItem">
                <label class="qtPlotAnimationEditPlayCameraSetFormItemLabel">动画时长</label>
                <qtTimeInput v-model="cameraData.animationDuration" :pattern="`{h}:{i}:{s}`"  :disabled="!cameraData.cameraMovement || cameraData.cameraEnd"/>
            </div>
            <div class="qtPlotAnimationEditPlayCameraSetFormItem">
                <label class="qtPlotAnimationEditPlayCameraSetFormItemLabel"></label>
                <qtCheckBox v-model="cameraData.cameraEnd" :disabled="!cameraData.cameraMovement" label="至本相机结束" />
            </div>
            <div class="qtPlotAnimationEditPlayCameraSetFormItem">
                <label class="qtPlotAnimationEditPlayCameraSetFormItemLabel">旋转圈数</label>
                <qtNumberInput :step="1" :minNum='0' :disabled="cameraData.cameraMovement!==2" v-model="cameraData.spinningSpeed"/>
            </div>
        </div>
     <div class="qtPlotAnimationEditPlayCameraSetFooter">
        <div class="qtPlotAnimationEditPlayCameraSetFooterBtn" @click="submit">确定</div>
        <div class="qtPlotAnimationEditPlayCameraSetFooterBtn" @click="close" >取消</div>
      </div>
    </qtDialogWrapper>

</template>

<script>
import {cameraSwitchModeList, cameraSwitchMoveList} from '../../../js/config/enum'

export default {
    props:['cameraItem','A','playTime','popupData'],
    data(){
        return{
            cameraData:{},
            cameraSwitchModeList:cameraSwitchModeList,
            cameraSwitchMoveList:cameraSwitchMoveList,
            //相机切换平滑
            cameraSwitchSmoothList : [
                { label: "无平滑", value: 0 },
                { label: "自动平滑", value: 1 }
            ],
            //相机地图数据记录
            cameraMapStyleList : [
                { label: "无变化", value: "0" },
                { label: "地图数据", value: "1" },
            ]
        }
    },
    watch:{
        cameraItem(val){
            if(val&&val.type === 'camera'){
                if(this.popupData){
                    this.showEditCamera(this.popupData)
                }else{
                    this.showAddCamera()
                }
            }    
        }
    },
    mounted(){
        document.body.appendChild(this.$refs.qtPlotAnimationEditPlayCameraSetRef.$el)
    },
    methods:{
        refreshView(){
            let mapData = {};
            if (this.A.MS._extension.solar && this.A.MS._extension.solar.engine && this.A.MS._extension.solar.engine._isEnterEarth === false){
                // 宇宙视角
                mapData = this.A.MS._extension.solar.engine.currentPosition;
                mapData["earth"] = false;
            }else{
                let projectionModeName = this.A.M.getProjection().name
                mapData = {
                    center: [
                        this.A.MS._coreMap._mapboxMap.getCenter().lng,
                        this.A.MS._coreMap._mapboxMap.getCenter().lat,
                    ],
                    pitch: this.A.MS._coreMap._mapboxMap.getPitch(),
                    zoom: this.A.MS._coreMap._mapboxMap.getZoom(),
                    bearing: this.A.MS._coreMap._mapboxMap.getBearing(),
                    earth: true,
                    styleId:this.A.AMSC.playMapStyleId?this.A.AMSC.playMapStyleId:this.A.DATAPASSAGE("mapAdmin", "getUserStyleData").styleId?this.A.DATAPASSAGE("mapAdmin", "getUserStyleData").styleId:'',
                    projectionMode:projectionModeName?projectionModeName:''
                };
                if (qtPluginsManager.refs["qtMapToolBar"]?.ueScene && qtPluginsManager.refs["qtMapToolBar"]?.ueScene?._isEnter){
                    mapData["ue"] = true;
                }
            }
            this.cameraData.cameraView=JSON.stringify(mapData);
            this.$message.success("获取当前视图成功!")
        },
        getRelatePlot(){
            if(!this.cameraData.cameraMovement) return
            let plot=this.A.MS._selectSet.objectArray[0];
            if(!plot||!PlotUtils.checkIsPoint(plot)){
                this.$message.warning("请选择点标号!")
                return
            }
            this.cameraData.correlationName=plot._options.attributes.plotName;
            this.cameraData.movementCorrelation=plot.id;
        },

        hidePanel(){
            if(qtPluginsManager.refs.qtMapToolBar){
                qtPluginsManager.refs.qtMapToolBar.hidePanel(undefined,true)
            }
        },
        showPanel(){
            if(qtPluginsManager.refs.qtMapToolBar)qtPluginsManager.refs.qtMapToolBar.showPanel({keyCode:27})
        },
        showAddCamera(){
            let chapterId = this.A.chapterId
            if(!chapterId){
                this.$message.warning("请选择章节!")
                return
            }
            this.cameraData={
                cameraSwitch:0,
                switchSmooth:0,
                cameraMovement:0,
                animationDuration:0,
                startTime:this.playTime,
                spinningSpeed:0,
                movementCorrelation:"",
                correlationName:"",
                cameraEnd:false,
                mapData:'0',
                chapterId:chapterId
            }
            this.refreshView();
            this.hidePanel()
        },
        showEditCamera(item){
            this.cameraData=JSON.parse(JSON.stringify(item))
            let cameraView = JSON.parse(this.cameraData.cameraView)
            this.A.M.jumpTo(JSON.parse(this.cameraData.cameraView))
            if(this.cameraData.mapData === '1' && this.A.AP.isPlay){//记录相机数据变化
                this.A.AMSC.changeMapStyle(cameraView.styleId)
                this.A.AMSC.switchProjection(cameraView.projectionMode)
            }
            this.hidePanel()
        },
        submit(){
            let data=JSON.parse(JSON.stringify(this.cameraData));
            if(data.cameraMovement===0)data.animationDuration=0
            data.isTimeLine=false;
            if(data.mapData === "1"){
                const cameraView = JSON.parse(data.cameraView)
                const projectionModeName = this.A.M.getProjection().name
                cameraView.styleId=this.A.AMSC.playMapStyleId?this.A.AMSC.playMapStyleId:this.A.DATAPASSAGE("mapAdmin", "getUserStyleData").styleId?this.A.DATAPASSAGE("mapAdmin", "getUserStyleData").styleId:'',
                cameraView.projectionMode=projectionModeName?projectionModeName:''
                data.cameraView = JSON.stringify(cameraView) 
            }
            this.A.H.addEditCamera(data).then(res=>{
                if(res.data.code===200){
                    this.$message.success("添加或修改相机成功!")
                    this.close();
                    this.A.refreshChapter()
                    this.showPanel()
                }
            })
        },
        close(){
            this.showPanel()
            this.$emit("close")
        }
    }

}
</script>

<style lang='scss' scoped>
    .qtPlotAnimationEditPlayCameraSetWrapper{
        width: 360px;
        position: fixed;
        left: 420px;
        top: 10px;
        z-index: 1501;
        .qtPlotAnimationEditPlayCameraSetContent{
            padding: 20px 20px 0 20px;
            background: #f3f3f3;
            display: flex;
            flex-direction: column;
            grid-gap: 14px;
            .qtPlotAnimationEditPlayCameraSetFormItem{
                display: grid;
                grid-template-columns: auto 1fr;
                grid-gap: 10px;
                height: 30px;
                .qtPlotAnimationEditPlayCameraSetFormItemLabel{
                    white-space: nowrap;
                    line-height: 30px;
                    width: 64px;
                }
                .qtPlotAnimationEditPlayCameraSetFormItemContent{
                    display: grid;
                    grid-template-columns: 1fr auto;
                    grid-gap: 10px;
                    height: 100%;
                }
                .qtPlotAnimationEditPlayCameraSetFormItemTextDisplay{
                    border: 1px solid #8e8e8e;
                    border-radius: 6px;
                    line-height: 30px;
                    text-align: center;
                }
                .qtPlotAnimationEditPlayCameraSetFormItemBtn{
                    border: 1px solid #8e8e8e;
                    border-radius: 6px;
                    padding: 0 10px;
                    text-align: center;
                    line-height: 30px;
                    cursor: pointer;
                    user-select: none;
                    background: #e6e6e6;
                }
            }
            .qtPlotAnimationEditPlayCameraSetFormLine{
                height: 0;
                border-top: 1px solid #c3c3c3;

            }
            .qtPlotAnimationEditPlayCameraSetFormItemColumnThree{
                 grid-template-columns: auto 1fr auto;
            }
        }
        .qtPlotAnimationEditPlayCameraSetFooter{
            display: flex;
            justify-content: center;
            grid-gap: 30px;
            margin: 20px 0;
            .qtPlotAnimationEditPlayCameraSetFooterBtn {
                text-align: center;
                padding: 6px 36px;
                cursor: pointer;
                background: #e6e6e6;
                user-select: none;
                border: 1px solid grey;
                border-radius: 8px;
            }
        }
    }

</style>
