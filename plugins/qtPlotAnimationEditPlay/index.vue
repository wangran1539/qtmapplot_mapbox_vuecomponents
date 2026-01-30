<template>
  <div class="qtPlotAnimationEditPlay">
    <div class="actionWrapper" style="flex: 1">
      <span class="actionHeader"
        >行动编辑 <i v-html="svgConfig.qtActionPlanSeparationPanel"></i
      ></span>
      <div class="actionContent">
        <div class="actionContainer">
          <span>动作</span>
          <actionSelect
            class="actionSelect"
            ref="actionSelect"
            :http="http"
            :baseUrl="baseUrl"
            @commonActionSelect="actionSelect"
            @actionSelect="actionSelect"
          />
        </div>
        <div class="actionListContainer">
            <actionList
              v-show="listVisible==='action'"
              ref="actionList"
              :http="http"
              :baseUrl="baseUrl"
              :chooseScenarioId="chooseScenarioId"
              :playTime="playTime"
              @qtActionPlanEditorEvent="qtActionPlanEditorEvent"
              @selectNodeItemChange="selectNodeItemChange"
              @actionListChange="actionListChange"
              @timeLineEvent="timeLineEvent"
              :sectionNodeId="sectionNodeId"
            />
            <sectionList
               v-show="listVisible==='section'"
               ref="sectionList"
              :http="http"
              :baseUrl="baseUrl"
              :chooseScenarioId="chooseScenarioId"
              @selectNodeItemChange="sectionNodeChange"
              @sectionListChange="sectionListChange"
            />
        </div>
      </div>
      <div class="actionWrapper" style="margin-top: 20px; margin-bottom: 40px">
        <span class="actionHeader">行动预览</span>
        <div class="actionContent">
          <actionPreview
            class="actionPreview"
            :isPlay="isPlay"
            @changeSpeed="changeSpeed"
            @brodcastControlChange="brodcastControlChange"
          />
        </div>
      </div>
    </div>
    <div
      class="timeEditmain"
      :class="{
        timeEditmainBottom: timeEditmainVisible === 'bottom',
        timeEditmainHalfBottom: timeEditmainVisible === 'halfBottom',
        timeEditmainLeft: timeEditmainVisible === 'left',
      }"
      v-if="timeEditmainVisible !== 'close'"
    >
      <tsbhTimeLineEditor
        class="tsbhTimeLineEditor"
        ref="tsbhTimeLineEditor"
        :http="http"
        :baseUrl="baseUrl"
        :sectionNode="sectionNode"
        :timeLineData="timeLineData"
        :subtitleVisible="subtitleVisible"
        @timeLineEvent="timeLineEvent"
        @refreshTimeLineData="refreshActionList"
      />
    </div>
    <sectionSet
      class="sectionSet"
      ref="sectionSet"
      v-show="dialogVisible === 'section'"
      :baseUrl="baseUrl"
      :http="http"
      :chooseScenarioId="chooseScenarioId"
    />
    <actionPopup
      class="actionPopup"
      ref="actionPopup"
      v-show="dialogVisible === 'action'"
      :baseUrl="baseUrl"
      :http="http"
      :chooseScenarioId="chooseScenarioId"
      :sectionNodeId="sectionNodeId"
      :playTime="playTime"
    />
    <cameraSet
      class="cameraSet"
      ref="cameraSet"
      v-show="dialogVisible === 'camera'"
      :baseUrl="baseUrl"
      :http="http"
      :sectionId="sectionNodeId"
      :playTime="playTime"
    />
    <textSet
      class="textSet"
      ref="textSet"
      v-show="dialogVisible === 'text'"
      :baseUrl="baseUrl"
      :http="http"
      :sectionId="sectionNodeId"
      :chooseScenarioId="chooseScenarioId"
      :playTime="playTime"
    />
    <audioSet
      class="audioSet"
      ref="audioSet"
      v-show="dialogVisible === 'audio'"
      :baseUrl="baseUrl"
      :http="http"
      :sectionId="sectionNodeId"
      :playTime="playTime"
    />
    <qtSubtitle
      v-show="subtitleVisible"
      :time="playTime"
      :textList="textList"
    />
    <div class="timeLine">
      <qtTimeLine
        v-show="isTimeLine && timeEditmainVisible === 'close'"
        ref="qtTimeLine"
        @change="getTime"
        :baseSpeed="1"
        :PlayFromStart="false"
        @playStatusChange="playStatusChange"
        @isPlayChange="isPlayChange"
        @playBtnClick="playBtnClick"
        @loopFromStart="loopFromStart"
        :defaultStartTime="startTime"
        :defaultEndTime="endTime"
        :handleStartTimePoints="handleStartTimePoints"
      />
    </div>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import {dealSectionCameras,dealSectionAudios,getHandleStartTimePoints,recoverSnapshot} from "@p/js/qtScenarioSituationBroadcast.js"
import actionSelect from "./components/actionSelect.vue";
import actionList from "./components/actionList.vue";
import sectionList from "./components/sectionList.vue";
import sectionSet from "./components/sectionSet.vue";
import cameraSet from "./components/cameraSet.vue";
import textSet from "./components/textSet.vue";
import audioSet from "./components/audioSet.vue";
import actionPreview from "./components/actionPreview.vue";
import actionPopup from "./components/actionPopup.vue";
import Enum from "../js/qtSimuationBroadcastEnum";
import pluginsManager from '@p/js/manager'
import audioPlayManager from "@p/js/audioPlayManager.js"
import mapStyleCamera from "@p/js/mapStyleCamera.js"

export default {
  name: "qtPlotAnimationEditPlay",
  components: {
    actionSelect,
    sectionSet,
    cameraSet,
    textSet,
    actionPreview,
    actionPopup,
    actionList,
    sectionList,
    audioSet
  },
  props: ["http", "baseUrl", "chooseScenarioId"],
  data() {
    return {
      svgConfig,
      actionTreeList: [], //行动列表树数据
      isPlay:false,
      handleStartTimePoints: [],
      dialogVisible: "none", //none 关闭 action 效果选项 section 章节
      listVisible:"section",//action 动画 section 章节
      startTime: 0, //动画播放开始时间
      endTime: 0, //动画播放结束时间
      isTimeLine: false,
      playStatus: "stop", //播放状态 stop 停止
      playTime: 0,
      timeEditmainVisible: "close",
      timeLineData: [], //时间线动画数据
      //#region 动画参数
      actionList:[],
      actionNode: null, //行动列表选择节点
      //#endregion

      //#region  章节参数
      sectionList: [],//章节列表
      sectionNodeId:null,//选中章节
      sectionNodeIndex:[],//选中章节Index
      sectionActionList:[],//场景的章节动画树
      sectionNode:null,
      //#endregion 
      //#region 字幕
      textList:[],
      subtitleVisible:true,
      //#endregion
      
    };
  },
  created() {
    pluginsManager.add(this)
  },
  beforeDestroy(){
    pluginsManager.remove(this)
  },
  methods: {
    isPlayChange(val){
      this.isPlay = val
    },
    spreadTimeLine(){
      this.$nextTick(()=>{
        if(this.$refs.tsbhTimeLineEditor)this.$refs.tsbhTimeLineEditor.spreadTimeLine()
      })
    },
    //切换章节动画列表
    switchSectionAction(type){
      this.listVisible=type;
      if(this.listVisible==='action'){
        this.$refs.actionList.readyPlay()
      }else{
        this.timeEditmainVisible="close"
        this.subtitleVisible=true
      }
    },
    //#region  章节
      //刷新章节列表
      refreshSectionList(){
         this.$refs.sectionList.getSectionList();
      },
      //选择章节节点改变
      sectionNodeChange(item,index){
         this.sectionNodeId=item.id;
         this.sectionNodeIndex=index;
      },
      //章节列表树改变
      sectionListChange(list){
       this.sectionActionList=list?list:[];
      },
      //视图配置
      setSection(section){
        if(section&&section.props){
          this.dialogVisible="section";
          // this.$refs.sectionSet.showEditSection(section);
          this.$refs.sectionSet.showAddSection();
        }
      },
    //#endregion
    //#region 动画列表
    //刷新动画列表
     refreshActionList(){
      this.$refs.actionList.getActionListBySectionId()
     },
     actionListChange(actionList){
      this.sectionNode=actionList
      this.actionList=[actionList];
     },
     selectNodeItemChange(actionNode) {
      this.actionNode = actionNode;
     },
     editActionPopup(dialogVisible, actionConfig, actionDefaultData) {
      this.dialogVisible = dialogVisible;
      this.$refs.actionPopup.showEditAction(actionConfig,actionDefaultData)
     },
    //#endregion
    timeLineEvent(param) {
      if (["timeLineKeyClick", "timeLineKeyDblclick"].includes(param.type)) {
        this.$refs.actionList.$refs.actionListTree.timeLineEvent(param);
      }
      if (["changeNowTime"].includes(param.type)) {
        this.$refs.qtTimeLine.timeLineEvent(param);
      }
    },
    qtActionPlanEditorEvent(param) {
      if(this.$refs.tsbhTimeLineEditor)this.$refs.tsbhTimeLineEditor.qtActionPlanEditorEvent(param);
    },
    //动作效果选择 （通用）
    actionSelect(item) {
      if(!this.sectionNodeId){
        this.$message.warning("请选择章节!")
        return
      }
      if (
        window.QTMap.mapSDK._selectSet.objectArray &&
        window.QTMap.mapSDK._selectSet.objectArray.length > 0
      ) {
        // if(Enum.isShowActionPopupConfig.includes(item.type)){
          this.dialogVisible = "action";
        // }
        this.$refs.actionPopup.showAddAction(item);
      } else {
        this.$message.warning("请选择标号!");
        return;
      }
    },
    //#region 
    //播放预览中播放控制
    brodcastControlChange(control) {
      switch (control) {
        case "从头播放":
          this.playFromBeginning();
          break;
        case "暂停":
          this.$refs.qtTimeLine.pausePlay();
          break;
        case "选择播放":
          this.playFromSelect();
          break;
        case "停止":
          if(window.audioPlay)window.audioPlay.removeAll();
          if(window.audioPlay1)window.audioPlay1.removeAll();
          this.$refs.qtTimeLine.stopBtnClick();
          if (
            mapSDK &&
            mapSDK.animationExtension &&
            mapSDK.animationExtension.offAnimation
          ) {
            mapSDK.animationExtension.offAnimation();
            if(this.listVisible==='action'){
              this.$refs.actionList.readyPlay(true)
              setTimeout(() => {
                this.getTime(0)
              }, 0);
            }else{
              recoverSnapshot();
            }
          }
          this.isTimeLine = false;
          break;
      }
    },
    loopFromStart(){
      // setTimeout(() => {
      //    this.playFromBeginning();
      // }, 0);
    }, 
    //更改播放倍速
    changeSpeed(speed) {
      this.$refs.qtTimeLine.changeSpeed(speed);
    },
    //准备播放数据
    readyPlay(startTime,isplay=true) {
      let list=[]
      let cameraAnimationList=[]
      this.textList=[];
      let audioList=[];
      let audioList1=[]
      if(this.listVisible==='section'){
        //章节有相机，则本章节视图配置失效，视图动画全部通过相机操作，所以去掉sectionActionList中tsStudioView
        list=JSON.parse(JSON.stringify(this.sectionActionList));
        list=list.map(item=>{
          item.props.tsStudioView=null
          return item
        })
        this.sectionActionList.forEach(item=>{
          cameraAnimationList.push(...dealSectionCameras(item))
          //字幕
          if(item.studioSubtitles&&item.studioSubtitles.length){
            this.textList.push(...item.studioSubtitles)
          }
          //声音
          if(item.audioLists && item.audioLists.length){
            audioList.push(...dealSectionAudios(item,0))
            audioList1.push(...dealSectionAudios(item,1))
          }
        })  
      }else{
        list=this.actionList
        cameraAnimationList=dealSectionCameras(list[0])
        this.textList=list.length&&list[0].studioSubtitles?list[0].studioSubtitles:[]
        audioList=list.length&&list[0].audioLists&&list[0].audioLists[0]?list[0].audioLists[0]:[]
        audioList1=list.length&&list[0].audioLists&&list[0].audioLists[1]?list[0].audioLists[1]:[]
      }
      if(list&&list.length>0){
        this.handleStartTimePoints=getHandleStartTimePoints(list);
        this.endTime = list[list.length-1].endTime;
        this.startTime = startTime;
        this.closeBbox();
        if (mapSDK && mapSDK.animationExtension && mapSDK.animationExtension.createAnimation && mapSDK.animationExtension.offAnimation) {
          try {
            mapSDK.animationExtension.offAnimation();
            recoverSnapshot();
            mapSDK.animationExtension.createAnimation(list);
            if(!mbCamera) {
              var mbCamera = new qtmap.QT2DCamera(mapSDK)
              window.mbCamera = mbCamera
            }
            if(!window.msCamera){
              var msCamera = new mapStyleCamera()
              window.msCamera = msCamera
            }
            mbCamera.initAnimationData(cameraAnimationList)
            window.msCamera.init(cameraAnimationList,qtPluginsManager.refs.qtMapStyle&&qtPluginsManager.refs.qtMapStyle.getUserStyleData.styleId,qtPluginsManager.refs.qtMapStyle&&qtPluginsManager.refs.qtMapStyle.mapStyleOption)
            if(!window.audioPlay){
              var audioPlay=new audioPlayManager()
              window.audioPlay=audioPlay
            }
            if(!window.audioPlay1){
              var audioPlay1=new audioPlayManager()
              window.audioPlay1=audioPlay1
            }
            window.audioPlay.init(audioList)
            window.audioPlay1.init(audioList1)
          } catch (error) {
            console.error("动画报错")
          }
          if(isplay){
            this.isTimeLine = true;
            setTimeout(() => {
              this.$refs.qtTimeLine.initAndBeginRAF();
            }, 0);
          }
        } else {
          console.error("动画数据设置失败");
        }
      } 
    },
    playStatusChange(e) {
      this.playStatus = e;
      if (this.playStatus === "pause") {
        Enum.playControlList[5].disabled = false;
        this.$refs.actionList.contextMenuList[1][6].disabled = false;
      } else {
        Enum.playControlList[5].disabled = true;
        this.$refs.actionList.contextMenuList[1][6].disabled = true;
      }
      if(this.playStatus!=='play'){
        if(window.audioPlay)window.audioPlay.pause()
        if(window.audioPlay1)window.audioPlay1.pause()
      }
    },
    playBtnClick() {
      if (this.playStatus === "stop") {
        this.playFromBeginning();
      } else {
        this.$refs.qtTimeLine.pausePlay();
      }
    },
    //从头播放
    playFromBeginning() { 
      if(!this.chooseScenarioId) return
      this.readyPlay(0)   
    },
    //选择播放
    async playFromSelect() {
      let selectNode
      if(this.listVisible==='section'){
        selectNode=this.sectionActionList[this.sectionNodeIndex[0]];
      }else if(this.listVisible==='action'){
        selectNode=this.actionNode;
      }
      if (!selectNode) {
        this.$message.warning("请选择播放节点!");
        return;
      }
      let startTime = 0;
      if (selectNode.type === 4) {
        startTime =selectNode.startTime
      }else if(selectNode.type===2){
        startTime =selectNode.props.startTime;
      }
      this.readyPlay(startTime);
    },
    getTime(e) {
      // console.log("getTime" + e);
      this.playTime = e;
      if (mapSDK && mapSDK.animationExtension && mapSDK.animationExtension.onAnimation) {
        try {
          mapSDK.animationExtension.onAnimation(e, function (e) {});
          if(mbCamera){
            mbCamera.setAnimationTime(e)
          } 
          if(window.msCamera){
            window.msCamera.setTime(e)
          } 
          if(window.audioPlay){
            if(this.playStatus==='play') window.audioPlay.setTime(e)
          } 
          if(window.audioPlay1){
            if(this.playStatus==='play') window.audioPlay1.setTime(e)
          } 
          if(qtPluginsManager.refs.qtPlotManageTree.treeData[5].children&&qtPluginsManager.refs.qtPlotManageTree.treeData[5].children[0]&&qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.includes(qtPluginsManager.refs.qtPlotManageTree.treeData[5].children[0].id)){
            qtPluginsManager.refs.qtEventThemes.setTime(e)
          }
        } catch (error) {
          console.error("监听动画报错!")
        }
        if(this.$refs.tsbhTimeLineEditor)this.$refs.tsbhTimeLineEditor.setNowTime(e)
      } else {
        console.error("更新动画时间失败");
      }
      this.$emit("nowChange", e);
    },
    closeBbox() {
      if (
        mapSDK &&
        mapSDK._interactionManager &&
        mapSDK._interactionManager.framework &&
        mapSDK._interactionManager.framework.plotExtension &&
        mapSDK._interactionManager.framework.plotExtension._plotEditTool &&
        mapSDK._interactionManager.framework.plotExtension._plotEditTool
          .plotDraw.deactivate
      ) {
        mapSDK._interactionManager.framework.plotExtension._plotEditTool.plotDraw.deactivate();
      }
      QTMap.mapSDK._selectSet.removeAll();
    },
    //#endregion
    
    //#region 相机
    showCameraSet(flag="add",item){
      this.dialogVisible="camera"
      if(flag==="add"){
        this.$refs.cameraSet.showAddCamera();
      }else{
        this.$refs.cameraSet.showEditCamera(item); 
      }
    },
    //#endregion

    //#region 字幕
    showTextSet(flag="add",item){
      if(flag==="add"){
        this.dialogVisible="text"
        this.$refs.textSet.showAddText();
      }else if(flag==='edit'){
        this.dialogVisible="text"
        this.$refs.textSet.showEditText(item); 
      }else if('changeContent'){
        this.$refs.textSet.showEditText(item); 
      }
    },
    //#endregion
    
    //#region 声音
    showAudioSet(flag="add"){
      if(flag==="add"){
        this.dialogVisible="audio";
        this.$refs.audioSet.showAddAudio();
      }
    },

    //#endregion
  },
  watch: {},
  beforeDestroy() {},
};
</script>

<style lang="scss" scoped>
.qtPlotAnimationEditPlay {
  width: 100%;
  height: 100%;
  background: #f3f3f3;
  display: flex;
  flex-direction: column;
  .actionWrapper {
    display: flex;
    flex-direction: column;
    .actionHeader {
      color: #3074b0;
      font-weight: bold;
      display: flex;
      align-items: center;
      i {
        width: 18px;
        height: 18px;
        display: inline-block;
        margin-left: 10px;
        cursor: pointer;
        user-select: none;
      }
    }
    .actionContent {
      flex: 1;
      padding: 10px 10px 0 20px;
      display: flex;
      flex-direction: column;
    }
  }
  .actionPreview {
    padding-left: 30px;
    display: flex;
    justify-content: space-between;
  }
  .timeLine {
    position: fixed;
    left: calc(50% + 194px);
    transform: translateX(-50%);
    bottom: 60px;
    width: 1400px;
  }
  .actionContainer {
    display: flex;
    align-items: center;
    margin-top: 10px;
    .actionSelect {
      flex: 1;
      margin-left: 10px;
    }
  }
  .actionListContainer {
    flex: 1;
    display: flex;
    flex-direction: column;
    margin-top: 10px;
   
    .treeRightMenu {
      position: fixed;
      background: #fff;
      border: solid 1px #7f7f7f;
      padding: 6px;
      z-index: 1;
      display: flex;
      flex-direction: column;
      grid-gap: 4px;
      .treeRightMenuRow {
        display: flex;
        cursor: pointer;
        user-select: none;
        padding: 2px;
        align-items: center;
        &:hover {
          background: #ffe699;
        }
      }
      .treeRightMenuRowDashline {
        height: 1px;
        border-bottom: 1px solid #d9d9d9;
      }
    }
    .treeRightMenuHideInput {
      position: fixed;
      width: 0px;
      height: 0px;
      overflow: hidden;
      max-width: 0px;
      max-height: 0px;
      border: 0;
      left: -100%;
      top: -100%;
    }
  }
  .timeEditmain {
    position: fixed;
    bottom: 0;
    background-color: #f3f3f3;
    border: 1px solid #ccc;
    padding-top: 10px;
    padding-right: 10px;
    &::after {
      content: "";
      height: 100%;
      width: 15px;
      position: absolute;
      top: 0;
      right: -15px;
      background: linear-gradient(90deg, rgba(0, 0, 0, 0.4), transparent);
    }
  }
  .timeEditmainBottom {
    left: 470px;
    width: calc(100% - 482px);
    height: 30%;
  }
  .timeEditmainHalfBottom {
    left: 470px;
    width: calc(100% - 482px);
    height: 50%;
  }
  .timeEditmainLeft {
    width: calc(50% - 480px);
    height: 100%;
    left: 470px;
  }
  .audioSet,
  .actionPopup,
  .cameraSet,
  .textSet,
  .sectionSet {
    position: absolute;
    left: 420px;
    top: 10px;
  }
}
</style>