<template>
  <qtDialogWrapper ref="cameraSetDialogRef" class="cameraSet" dialogTitle="相机设置">
    <div class="cameraContainer">
       <div class="formItem">
        <label class="formItemLabel">开始时间</label>
        <tsbhTimeInput v-model="cameraSetData.startTime" :pattern="`{h}:{i}:{s}`"/>
      </div>
      <div class="formItem FormItemColumnThree">
         <label class="formItemLabel">相机视图</label>
         <div class="formItemTextDisplay">当前视图</div>
         <div class="formItemBtn" @click="refreshView">刷新</div>
      </div>
      <div class="formItem">
        <label class="formItemLabel">相机切换</label>
        <qtSelect
          v-model="cameraSetData.cameraSwitch"
          :selectList="Enum.cameraSwitchModeList"
        />
      </div>
      <div class="formItem">
        <label class="formItemLabel">切换平滑</label>
        <qtSelect
          v-model="cameraSetData.switchSmooth"
          :selectList="Enum.cameraSwitchSmoothList"
          :disabled="!cameraSetData.cameraSwitch"
        />
      </div>
      <div class="formItem">
        <label class="formItemLabel">相机运动</label>
         <qtSelect
          v-model="cameraSetData.cameraMovement"
          :selectList="Enum.cameraSwitchMoveList"
        />
      </div>
      <div class="formItem FormItemColumnThree">
         <label class="formItemLabel">运动关联</label>
         <div class="formItemTextDisplay">{{cameraSetData.correlationName}}</div>
         <div class="formItemBtn" @click="getRelatePlot">获取</div>
      </div>
      <div class="formItem">
        <label class="formItemLabel">动画时长</label>
        <tsbhTimeInput v-model="cameraSetData.animationDuration" :pattern="`{h}:{i}:{s}`"  :disabled="!cameraSetData.cameraMovement || cameraSetData.cameraEnd"/>
      </div>
      <div class="formItem">
        <label class="formItemLabel"></label>
        <qtCheckBox v-model="cameraSetData.cameraEnd"
                        :disabled="!cameraSetData.cameraMovement"
                        label="至本相机结束" />
      </div>
      <div class="formItem">
        <label class="formItemLabel">旋转圈数</label>
        <qtNumberInput 
                             :step="0.1"
                             :minNum='0'
                             :disabled="cameraSetData.cameraMovement!==2"
                             v-model="cameraSetData.spinningSpeed" />
      </div>
    </div>
     <div class="cameraFooter">
        <div class="cameraBtn" @click="submit">确定</div>
        <div class="cameraBtn" @click="close" >取消</div>
      </div>
  </qtDialogWrapper>
</template>
<script>
import svgConfig from "@p/svgConfig";
import {addEditCamera } from "@p/js/qtSituationBroadcast";
import Enum from "@p/js/qtSimuationBroadcastEnum";
import pluginsManager from "../../js/manager.js"
export default {
  name:"cameraSet",
  props: [ "http", "baseUrl","sectionId","playTime"],
  data() {
    return {
      Enum,
      svgConfig,
      cameraSetData:{
        cameraSwitch:0,
        switchSmooth:0,
        cameraMovement:0,
        animationDuration:new Date(57600000),
        startTime:new Date(57600000),
        spinningSpeed:0,
        movementCorrelation:"",
        correlationName:"",
        cameraEnd:false
      },
    };
  },
  mounted(){
    document.body.appendChild(this.$refs.cameraSetDialogRef.$el)
  },
  methods: {
    hidePanel(){
      if(qtPluginsManager.refs.qtMapToolBar)qtPluginsManager.refs.qtMapToolBar.hidePanel()
    },
    showPanel(){
      if(qtPluginsManager.refs.qtMapToolBar)qtPluginsManager.refs.qtMapToolBar.showPanel({keyCode:27})
    },
    showAddCamera(){
      this.cameraSetData={
        cameraSwitch:0,
        switchSmooth:0,
        cameraMovement:0,
        animationDuration:new Date(57600000),
        startTime:new Date(57600000+this.playTime),
        spinningSpeed:0,
        movementCorrelation:"",
        correlationName:"",
        cameraEnd:false
      }
      this.refreshView();
      this.hidePanel()
    },
    showEditCamera(item){
      let data=JSON.parse(JSON.stringify(item))
      data.animationDuration =new Date(57600000 + Number(data.animationDuration))
      data.startTime =new Date(57600000 + Number(data.startTime))
      this.cameraSetData=data;
      this.hidePanel()
    },
    refreshView(){
      let mapData = {};
      if (mapSDK._extension.solar && mapSDK._extension.solar.engine && mapSDK._extension.solar.engine._isEnterEarth === false){
        // 宇宙视角
        mapData = mapSDK._extension.solar.engine.currentPosition;
        mapData["earth"] = false;
      }else{
        mapData = {
          center: [
            mapSDK._coreMap._mapboxMap.getCenter().lng,
            mapSDK._coreMap._mapboxMap.getCenter().lat,
          ],
          pitch: mapSDK._coreMap._mapboxMap.getPitch(),
          zoom: mapSDK._coreMap._mapboxMap.getZoom(),
          bearing: mapSDK._coreMap._mapboxMap.getBearing(),
          earth: true,
          styleId:qtPluginsManager.refs.qtMapStyle&&qtPluginsManager.refs.qtMapStyle.getUserStyleData.styleId?qtPluginsManager.refs.qtMapStyle.getUserStyleData.styleId:'',
          projectionMode:qtPluginsManager.refs.qtMapStyle&&qtPluginsManager.refs.qtMapStyle.getUserStyleData.projectionMode?qtPluginsManager.refs.qtMapStyle.getUserStyleData.projectionMode:''
        };
        if (qtPluginsManager.refs["qtMapToolBar"].ueScene && qtPluginsManager.refs["qtMapToolBar"].ueScene._isEnter){
          mapData["ue"] = true;
        }
      }
      this.cameraSetData.cameraView=JSON.stringify(mapData);
      this.$message.success("获取当前视图成功!")
    },
    getRelatePlot(){
      if(!this.cameraSetData.cameraMovement) return
      let plot=window.QTMap.mapSDK._selectSet.objectArray[0];
      if(!plot||!PlotUtils.checkIsPoint(plot)){
        this.$message.warning("请选择点标号!")
        return
      }
      this.cameraSetData.correlationName=plot._options.attributes.plotName;
      this.cameraSetData.movementCorrelation=plot.id;
    },
    submit(){
      let data=JSON.parse(JSON.stringify(this.cameraSetData));
      data.chapterId=this.sectionId;
      if(data.cameraMovement===0)data.animationDuration=0
      if (data.animationDuration)data.animationDuration = this.cameraSetData.animationDuration.getTime() - 57600000;
      if (data.startTime)data.startTime = this.cameraSetData.startTime.getTime() - 57600000;
      data.isTimeLine=false;
      addEditCamera(this.http,this.baseUrl,data).then(res=>{
        if(res.data.code===200){
          this.$message.success("添加或修改相机成功!")
          this.$parent.dialogVisible="none"
          this.$parent.refreshActionList()
          this.showPanel()
        }
      })
    },
    close(){
      this.$parent.dialogVisible="none"
      this.showPanel()
    },

  },
};
</script>

<style lang="scss" scoped>
.cameraSet {
  width: 360px;
  position: fixed;
  left: 420px;
  top: 10px;
  z-index: 1700;
  .cameraContainer {
    padding: 20px 20px 0 20px;
    background: #f3f3f3;
    display: flex;
    flex-direction: column;
    grid-gap: 14px;
    ::v-deep .formItem {
      display: grid;
      grid-template-columns: auto 1fr;
      grid-gap: 10px;
      height: 30px;
      label {
        width: 66px;
      }
      .timeContent {
        border-radius: 6px;
      }
      .formItemTextDisplay{
        background: #fff;
        border: 1px solid #8e8e8e;
        border-radius: 6px;
        line-height: 30px;
        padding-left: 6px;
      }
      .formItemBtn{
        border: 1px solid #8e8e8e;
        border-radius: 6px;
        width: 40px;
        text-align: center;
        line-height: 30px;
        cursor: pointer;
        user-select: none;
      }
    }
    .FormItemColumnThree{
        grid-template-columns: auto 1fr auto;
    }
  }
  .cameraFooter {
    display: flex;
    justify-content: center;
    grid-gap: 30px;
    margin: 20px 0;
    .cameraBtn {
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