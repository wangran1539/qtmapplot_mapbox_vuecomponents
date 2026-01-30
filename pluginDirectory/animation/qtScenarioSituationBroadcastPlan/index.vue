<template>
  <div class="qtScenarioSituationBroadcastPlan">
    <div class="planControlContainer">
      <div class="btn" @click="dialogVisible='plan'">
        创建
      </div>
      <div class="btn" @click="dialogVisible='planManagement'">
        打开
      </div>
      <!-- <div class="btn" @click="copyPlan">
        另存
      </div>
      <div class="btn">
        关闭
      </div> -->
    </div>
    <div class="qtBroadcastPlanName">
       <div>{{myPlanName}}</div>
    </div>
    <div class="planListContainer">
      <span class="planListHeader">计划列表</span>
      <div class="planListContent">
        <div class="planListTree">
        <qtTree v-model="planTreeList"
                @itemContextmenu="itemContextmenu"
                @itemDbclickmenu="itemDbclickmenu"
                @selectNodeChange="selectNodeChange"
                :selectNodeIndex="selectNodeIndex"
                :treeLevel="1"
                @treeRowMouseDown="treeRowMouseDown"
                @treeRowMouseMove="treeRowMouseMove"
                :isDragging="treeRowMouseDownIndexs" />
      </div>
        <qtContextMenu
          ref="qtContextMenu"
         :contextMenuList="contextMenuList"
         @contextMenuItemClick="contextMenuItemClick"
        />
       <div class="schemeControlContainer">
        <div class="btn"
             @click="addScheme">
          增加态势场景
        </div>
      </div>
      </div>
    </div>
    <div class="broadcastControlContainer">
      <span class="broadcastControlheader">播放控制</span>
      <broadcastControl class="broadcastControl"
            :playTime="playTime"
            @changeSpeed="changeSpeed"
            @changeShowEditFace="changeShowEditFace"
            @brodcastControlChange="brodcastControlChange" />
    </div>
    <schemeSet class="schemeSet"
            ref="schemeSet"
            :http="http"
            :baseUrl="baseUrl"
            :planId="myPlanId"
            v-show="dialogVisible==='scheme'"/>
    <planSet class="planSet"
            v-if="dialogVisible==='plan'"
            :http="http"
            :baseUrl="baseUrl"/>
    <planManagementDialog class="planManagementDialog"
            v-if="dialogVisible==='planManagement'"
            :http="http"
            :baseUrl="baseUrl"
            @openBroadcastPlan="openPlan"/>
    <qtSubtitle
            v-show="subtitleVisible"
            :time="playTime"
            :textList="textList"/>
    <div class="timeLine">
      <qtTimeLine v-show="isTimeLine"
                  ref="qtTimeLine"
                  @change="getTime"
                  :baseSpeed="1"
                  :PlayFromStart='false'
                  @playStatusChange="playStatusChange"
                  @playBtnClick="playBtnClick"
                  @loopFromStart="loopFromStart"
                  :defaultStartTime="startTime"
                  :defaultEndTime="endTime"
                  :handleStartTimePoints="handleStartTimePoints" />
    </div>
    <broadcastControlMenu :playStatus="playStatus" :planTreeList="planTreeList" :playTime="playTime" v-show="!isShowEditFace"/>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import {dealSectionCameras,dealSectionAudios} from "@p/js/qtScenarioSituationBroadcast.js"
import qtTree from './components/qtTree.vue'
import broadcastControl from './components/broadcostControl.vue'
import broadcastControlMenu from './components/broadcastControlMenu.vue'
import schemeSet from './components/schemeSet.vue'
import planSet from './components/planSet.vue'
import planManagementDialog from './components/planManagementDialog.vue'
import {getScenarioPlanTreeList,copyPlan, deleteScenarioFromPlan} from '@p/js/qtSituationBroadcast'
import {tsScenesScenarioGetScenarioById } from '@p/http/qtPlotManage.js'
import {eachTreeDataAndSet,filterMaxMinZoom} from "@p/utils.js"
import mapStyleCamera from "@p/js/mapStyleCamera.js"
import audioPlayManager from "@p/js/audioPlayManager.js"
export default {
  name: 'qtScenarioSituationBroadcastPlan',
  components: {
    broadcastControl,
    broadcastControlMenu,
    schemeSet,
    planSet,
    planManagementDialog,
    qtTree
  },
  props: ['http', 'baseUrl'],
  data () {
    return {
      svgConfig,
      dialogVisible:'none',//none 关闭 plan 计划配置 planManagement 打开计划 scheme 方案场景设置
      myPlanId: null,
      myPlanName:null,
      planTreeList: [],//计划树列表
      cameraAnimationList:[],//相机列表
      textList:[],//字幕
      audioList:[],
      audioList1:[],
      handleStartTimePoints: [],
      selectNodeIndex: [],//行动列表选择节点index
      selectNodeItem: null,//行动列表选择节点
      contextMenuList: [
        [//方案
          { name: '切换设置...',icon: "qtActionPlanEditorCamera" },
          { name: '删除' },
        ],
      ],
      // 鼠标落下准备拖拽的下标
      treeRowMouseDownIndexs: [],
      treeRowMouseDownItem: null,
      // 鼠标移动时划过的下标
      treeRowMouseMoveIndexs: [],
      treeRowMouseMoveItem: null,
      startTime: 0,//动画播放开始时间
      endTime: 0,//动画播放结束时间
      isTimeLine: false,
      playTime: 0,
      playStatus: 'stop',//播放状态 stop 停止
      isShowScenarioFlag:null,
      subtitleVisible:false,
      isShowEditFace:true
    }
  },
  created () {
    this.$bus.$on('newopenBroadcastPlan',this.openPlan)
  },
  mounted () {},
  methods: {
    openPlan(item){
      this.myPlanId=item.id
      this.myPlanName=item.name
      this.getPlanTreeList();
    },
    addScheme(){
      this.dialogVisible="scheme"
      this.$refs.schemeSet.showAddScheme();
    },
    //复制（另存）计划
    copyPlan () {
      if (!this.myPlanId) {
        this.$message.warning("请选择计划!");
        return
      }
      // copyPlan(this.http, this.baseUrl, this.myPlanId).then(res => {
      //   if (res.data.success) {
      //     this.$message.success("复制计划成功!")
      //   } else {
      //     console.error(res)
      //   }
      // }).catch(res => {
      //   console.error(res)
      // })
    },
    //删除态势行动方案
    deleteSchemeFromPlan (id) {
        deleteScenarioFromPlan(this.http, this.baseUrl, id).then(res => {
            if (res.data.code === 200) {
                this.$message.success("删除态势行动方案成功！")
                this.getPlanTreeList();
            } else {
                console.error(res);
            }
        }).catch(res => {
            console.error(res);
        })
    },
    //获取我的计划下所有方案列表
    getPlanTreeList () {
      if (this.myPlanId)
        getScenarioPlanTreeList(this.http, this.baseUrl, this.myPlanId).then(res => {
          if (res.data.code === 200 && res.data.result) {
            this.planTreeList = res.data.result;
            for(let i=1;i<this.planTreeList.length;i++){
             if(this.planTreeList[i].children&&this.planTreeList[i].children.length>0) this.dealAnimationData(this.planTreeList[i].children,this.planTreeList[i].startTime)
            }
            //章节有相机，则本章节视图配置失效，视图动画全部通过相机操作，所以去掉sectionActionList中tsStudioView
            this.cameraAnimationList=[]
            this.textList=[];
            this.planTreeList.forEach(scheme=>{
              scheme.children.forEach(item=>{
                //相机 
                this.cameraAnimationList.push(...dealSectionCameras(item))
                //字幕
                if(item.studioSubtitles&&item.studioSubtitles.length){
                  this.textList.push(...item.studioSubtitles)
                }

                if(item.audioLists && item.audioLists.length){
                  this.audioList.push(...dealSectionAudios(item,0))
                  this.audioList1.push(...dealSectionAudios(item,1))
                }
              })
            })
            this.planTreeList.forEach(item=>{
              item.props.tsStudioView=null
            })  
            this.timeNodeScenarioShows= this.getTimeNodeScenarioShows();
            // console.log("1111111111111getPlanTreeList",this.planTreeList,this.timeNodeScenarioShows,this.cameraAnimationList)
            // this.handleStartTimePoints = this.getHandleStartTimePoints(this.planTreeList)
            // this.handleStartTimePoints=[...new Set(this.handleStartTimePoints)]
          }
        }).catch(res => {
          console.error(res)
        })
    },
    dealAnimationData (data, addTime) {
      for (let i = 0; i < data.length; i++) {
        if (data[i].type === 4 ) {//4章节 2动画
          data[i].startTime+=addTime;
          data[i].endTime+=addTime;
          if(data[i].children&&data[i].children.length>0)
          this.dealAnimationData(data[i].children, addTime)
          if(data[i].cameras&&data[i].cameras.length){
            data[i].cameras.forEach(ite=>{
              ite.startTime+=data[i].startTime
            })
          }
          if(data[i].studioSubtitles&&data[i].studioSubtitles.length){
            data[i].studioSubtitles.forEach(ite=>{
              ite.startTime+=data[i].startTime
              ite.endTime+=data[i].startTime
            })
          }
        } else if (data[i].type === 2) {
          data[i].startTime+=addTime;
          data[i].props.startTime += addTime
        }
      }
    },
    //行动列表节点选择
    selectNodeChange (index, item) {
      this.selectNodeIndex = index
      this.selectNodeItem = item;
    },
    //行动列表右键菜单
    itemContextmenu (e, item, index) {//树结构右键菜单项点击事件
      if (item.type !== 0) {
        return
      }
      this.$refs.qtContextMenu.itemContextmenu(e, item, index);
    },
    //树结构右键菜单项点击事件
    contextMenuItemClick(item,contextMenu) {
      switch (item.name) {
        case '切换设置...':
          this.dialogVisible = 'scheme';
          this.$refs.schemeSet.showEditScheme(contextMenu.item.props)
          break
        case '删除':
          contextMenu.item.id && this.deleteSchemeFromPlan(contextMenu.item.id);
          break
      }
    },
    //行动列表双击操作
    itemDbclickmenu (e, item, index) {
      if (item.type === 0) {
        this.dialogVisible = 'scheme';
        this.$refs.schemeSet.showEditScheme(item.props)
      }
    },
    //树拖动
    treeRowMouseDown (item, indexs) {
      if (indexs && indexs.length === 1) {
        this.treeRowMouseDownIndexs = indexs
        this.treeRowMouseDownItem = item;
        document.addEventListener('mouseup', this.dragOver)
      }
    },
    treeRowMouseMove (item, indexs) {
      if (this.treeRowMouseDownIndexs.length && this.treeRowMouseDownIndexs.join(',') !== indexs.join(',') && indexs && indexs.length === 1) {
        this.treeRowMouseMoveItem = item;
        this.treeRowMouseMoveIndexs = indexs;
      }
    },
    dragOver () {
    //   document.removeEventListener('mouseup', this.dragOver)
    //   if (this.treeRowMouseDownItem && this.treeRowMouseMoveItem) {
    //     let removeIndexs = JSON.parse(JSON.stringify(this.treeRowMouseDownIndexs))
    //     let addIndexs = JSON.parse(JSON.stringify(this.treeRowMouseMoveIndexs))
    //     const removeItemIndex = removeIndexs.splice(removeIndexs.length - 1, 1);
    //     let addItem = this.planTreeList.splice(removeItemIndex[0], 1)
    //     const addItemIndex = addIndexs.splice(addIndexs.length - 1, 1)
    //     this.planTreeList.splice(addItemIndex[0], 0, addItem[0]);
    //     let orderList = this.planTreeList.map(item => item.props);
    //     planSchemeDragSort(this.http, this.baseUrl, orderList).then(res => {
    //       if (res.data.code === 200) {
    //         // this.getPlanTreeAnimationList()
    //       } else {
    //         console.error(res)
    //       }
    //     }).catch(res => {
    //       console.error(res)
    //     })
    //   }
    //   this.treeRowMouseDownItem = null;
    //   this.treeRowMouseMoveItem = null;
    //   this.treeRowMouseDownIndexs = []
    //   this.treeRowMouseMoveIndexs = []
    },
    getTime (e) {
        //不同时间点加载不同场景
        for(let i in this.timeNodeScenarioShows){
            if(e>this.timeNodeScenarioShows[i].startTime && e<=this.timeNodeScenarioShows[i].endTime&&this.isShowScenarioFlag!==this.timeNodeScenarioShows[i].startTime){
                this.isShowScenarioFlag=this.timeNodeScenarioShows[i].startTime
                for(let j in this.scenarioPlotObjData ){
                    let visible=false;
                    if(this.timeNodeScenarioShows[i].scenarioIds.includes(j)) visible=true;
                    this.scenarioPlotObjData[j].forEach(item=>{
                        item.visible=visible;
                    })
                }
            }
        }
        this.playTime = e
        if (mapSDK && mapSDK.animationExtension && mapSDK.animationExtension.onAnimation) {
          try {
            mapSDK.animationExtension.onAnimation(e, function (e) {})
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
          } catch (error) {
            console.error("监听动画报错!")
          }
        } else {
            console.error('更新动画时间失败')
        }
    },
    //获取手动开始时间点
    getHandleStartTimePoints (data) {
        let handleStartTimePoints = []
        data.forEach(item => {
            if (item.props.switchControll === 0) {
                item.props.startTime && handleStartTimePoints.push(Number(item.props.startTime))
            }
        })
        handleStartTimePoints = handleStartTimePoints.sort((a, b) => {
            return a - b
        })
        return handleStartTimePoints
    },
    //准备播放
    async readyPlay (startTime) {
        if(this.planTreeList&&this.planTreeList.length>0){
          if(!this.scenarioPlotObjData||Object.keys(this.scenarioPlotObjData).length===0){
              this.setScenario(false);
              await this.getScenarioPlotDataByScenarioId();
              if (mapSDK && mapSDK.animationExtension && mapSDK.animationExtension.createAnimation && mapSDK.animationExtension.offAnimation) {
                try {
                  mapSDK.animationExtension.createAnimation(this.planTreeList);
                  if(!mbCamera) {
                    var mbCamera = new qtmap.QT2DCamera(mapSDK)
                    window.mbCamera = mbCamera
                  }
                  mbCamera.initAnimationData(this.cameraAnimationList)
                  if(!window.msCamera){
                    var msCamera = new mapStyleCamera()
                    window.msCamera = msCamera
                  }
                  window.msCamera.init(this.cameraAnimationList,qtPluginsManager.refs.qtMapStyle&&qtPluginsManager.refs.qtMapStyle.getUserStyleData.styleId,qtPluginsManager.refs.qtMapStyle&&qtPluginsManager.refs.qtMapStyle.mapStyleOption)
                  if(!window.audioPlay){
                    var audioPlay=new audioPlayManager()
                    window.audioPlay=audioPlay
                  }
                  if(!window.audioPlay1){
                    var audioPlay1=new audioPlayManager()
                    window.audioPlay1=audioPlay1
                  }
                  window.audioPlay.init(this.audioList)
                  window.audioPlay1.init(this.audioList1)
                  
                } catch (error) {
                  console.error("动画报错!")
                }
              }
          }
        }
        this.subtitleVisible=true
        this.isTimeLine = true
        this.endTime = this.planTreeList[this.planTreeList.length-1].endTime;
        this.startTime = startTime;
        this.closeBbox()
        setTimeout(() => {
          this.$refs.qtTimeLine.initAndBeginRAF();
        }, 0);
    },
    closeBbox () {
        if (mapSDK && mapSDK._interactionManager && mapSDK._interactionManager.framework && mapSDK._interactionManager.framework.plotExtension && mapSDK._interactionManager.framework.plotExtension._plotEditTool && mapSDK.           _interactionManager.framework.plotExtension._plotEditTool.plotDraw.deactivate) {
            mapSDK._interactionManager.framework.plotExtension._plotEditTool.plotDraw.deactivate()
        }
        QTMap.mapSDK._selectSet.removeAll()
    },
    playStatusChange (e) {
      this.playStatus = e
      if(this.playStatus!=='play'){
        if(window.audioPlay)window.audioPlay.pause()
        if(window.audioPlay1)window.audioPlay1.pause()
      }
    },
    playBtnClick () {
      if (this.playStatus === "stop") {
        this.playFromBeginning();
      } else {
        this.$refs.qtTimeLine.pausePlay();
      }
    },
    //停止播放
    stopPlay(){
      if(this.scenarioPlotObjData && Object.keys(this.scenarioPlotObjData).length>0){
          this.$refs.qtTimeLine.stopBtnClick();
          if (mapSDK && mapSDK.animationExtension && mapSDK.animationExtension.offAnimation) {
              mapSDK.animationExtension.offAnimation();
          }
          this.removeScenarioPlotData();
          this.setScenario(true)
          this.isShowScenarioFlag=null;
          this.isTimeLine = false;
          this.subtitleVisible=false
          if(window.audioPlay)window.audioPlay.removeAll();
          if(window.audioPlay1)window.audioPlay1.removeAll();
      }
    },
    //播放控制
    brodcastControlChange (control) {
      switch (control) {
        case "从头播放":
            this.playFromBeginning();
            break;
        case "选择播放":
            this.playFromSelect();
            break;
        case "停止":
            this.stopPlay()
            break;
      }
    },
    //从头播放
    async  playFromBeginning () {
      if (!this.myPlanId) {
        this.$message.warning("请选择我的演播计划!");
        return
      }
      this.readyPlay(0);
    },
    loopFromStart(){
      // setTimeout(() => {
      //    this.playFromBeginning();
      // }, 0);
    }, 
    //选择播放
    async playFromSelect () {
      if (!this.selectNodeItem) {
          this.$message.warning("请选择播放节点!");
          return
      }
      if (!this.myPlanId) {
          this.$message.warning("请选择我的演播计划!");
          return
      }
      let startTime = Number(this.selectNodeItem.startTime);
      this.readyPlay(startTime)
    },
    //设置态势场景
    async setScenario(visible){
      if(
          window.qtPluginsManager.refs.qtPlotManageTree.treeData[0].children &&
          window.qtPluginsManager.refs.qtPlotManageTree.treeData[0].children.length>0
      ){
          let plotScenarioId=window.qtPluginsManager.refs.qtPlotManage.scenesInfo.id;
          let findIndex=this.planTreeList.findIndex(item=>item.props.scenarioId===plotScenarioId);
          let isHavePlotScenarioId=findIndex===-1?false:true;
          let tsSecnarioPlotMapList=window.qtPluginsManager.refs.qtPlotManageTree.treeData[0].children
          await eachTreeDataAndSet(tsSecnarioPlotMapList,(callbackItem)=>{
              return new Promise(async resolve=>{
                      let plotObject=qtPluginsManager.plots[callbackItem.id]
                      if(isHavePlotScenarioId){
                        if(plotObject){
                          if(!visible){
                            plotObject.remove();
                          }else{
                            plotObject.addToMap()
                          }
                        }
                      }else{
                        if(plotObject){
                          if(!visible){
                              plotObject.visible = false
                          }else{
                              plotObject.visible=qtPluginsManager.refs.qtPlotManageTree._data.controls.treeNodeShowIds.includes(callbackItem.id)
                          }                              
                        }
                      }
                  resolve()
              })
          })
      }
    },
    //获取场景标会数据
    async getScenarioPlotDataByScenarioId(){
        this.isShowScenarioFlag=null
        this.removeScenarioPlotData();
        for(let i=0;i<this.planTreeList.length;i++){
            let id=this.planTreeList[i].props.scenarioId
            if(!id) break
            let res= await tsScenesScenarioGetScenarioById(this.http,this.baseUrl,id)
            if(this.scenarioPlotData){
              this.scenarioPlotData[id]=res.treeData
            }else{
              this.scenarioPlotData={};
              this.scenarioPlotData[id]=res.treeData
            }
            if(this.scenarioPlotObjData){
              this.scenarioPlotObjData[id]=[]
            }else{
              this.scenarioPlotObjData={};
              this.scenarioPlotObjData[id]=[]
            }
              await eachTreeDataAndSet(res.treeData,(callbackItem,callbackIndex,callbackIndexs,callbackZoomInfo)=>{
                return new Promise(async resolve=>{
                  if(callbackItem.style){
                    const itemStyle = JSON.parse(callbackItem.style)
                    itemStyle.properties.dataSourceName = undefined
                    let itemPlotObject = new window.qtmap.QTMapObject(window.mapSDK, itemStyle.properties)
                    itemPlotObject.visible = false
                    if(callbackZoomInfo.baseZoom !== '' && callbackZoomInfo.baseZoom !== undefined){
                      itemPlotObject.baseZoom = callbackZoomInfo.baseZoom
                    }else{
                      itemPlotObject.baseZoom = mapSDK.baseZoom
                    }
                    itemPlotObject.minzoom = filterMaxMinZoom(callbackZoomInfo.minZoom)
                    itemPlotObject.maxzoom = filterMaxMinZoom(callbackZoomInfo.maxZoom)
                    itemPlotObject.addToMap()  
                    this.scenarioPlotObjData[id].push(itemPlotObject);
                  }
                  resolve()
                })
              })
            }
    },
    removeScenarioPlotData(){
        for(let key in this.scenarioPlotObjData){
            this.scenarioPlotObjData[key].forEach(item=>{
                if(item.remove) item.remove()
            })
        }
        this.scenarioPlotObjData={};
        this.scenarioPlotData={}
    },
    hideScenarioPlotData(){
        for(let key in this.scenarioPlotObjData){
            this.scenarioPlotObjData[key].forEach(item=>{
                item.visible=false
            })
        }
    },
    //获取时间节点显示场景
    getTimeNodeScenarioShows(){
        let scenarioShows={}
        for(let i=0;i<this.planTreeList.length;i++){
          scenarioShows[this.planTreeList[i].startTime]={
            scenarioIds:[],
            startTime:this.planTreeList[i].startTime,
            endTime:this.planTreeList[i].endTime
          };
          scenarioShows[this.planTreeList[i].startTime].scenarioIds=[this.planTreeList[i].props.scenarioId]
          if(i>0){
            if(this.planTreeList[i].props.switchReveal){
                for(let j=i-1;j>=0;j--){
                    scenarioShows[this.planTreeList[i].startTime].scenarioIds.push(this.planTreeList[j].props.scenarioId)
                    if(!this.planTreeList[j].props.switchReveal){
                        break
                    }
                }
                
            }
          }
        }
        return scenarioShows;
    },
    //更改播放倍速
    changeSpeed (speed) {
      this.$refs.qtTimeLine.changeSpeed(speed);
    },
    //界面显隐
    changeShowEditFace (visible) {
      this.isShowEditFace=visible
    },
  },
}
</script>

<style lang="scss" scoped>
.qtScenarioSituationBroadcastPlan {
  width: 100%;
  height: 100%;
  background: #f3f3f3;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  .timeLine {
    position: fixed;
    left: 50%;
    transform: translateX(-50%);
    bottom: 60px;
    width: 1400px;
  }
  .btn {
    height: 30px;
    border: 1px solid #4d4d4d;
    background: #e6e6e6;
    border-radius: 6px;
    line-height: 24px;
    cursor: pointer;
    user-select: none;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0 20px;
  }
   .btnImg {
      width: 18px;
      height: 18px;
      margin-right: 6px;
    }

  .qtBroadcastPlanName {
    height: 30px;
    background: #fff;
    border: 1px solid #878383;
    display: flex;
    align-items: center;
    padding-left: 6px;
    margin: 10px 10px 10px 20px;
    box-sizing: border-box;
  }
  .planControlContainer {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    grid-gap: 10px;
    padding: 0 10px 0 20px;
  }
  .planListContainer {
    flex: 1;
    display: flex;
    flex-direction: column;
    margin-top: 20px;
    .planListHeader {
      color: #3074b0;
      font-weight: bold;
      display: flex;
      align-items: center;
    }
    .planListContent{
    flex: 1;
    padding: 10px 10px 0 20px;
    display: flex;
    flex-direction: column;
    grid-gap: 10px;
      .schemeControlContainer {
      display: grid;
      justify-content: center;
    }
    .planListTree {
      background: #fff;
      border: 1px solid #a8a8a8;
      flex: 1;
      padding: 4px 0 4px 4px;
    }
    }
   
  }
  .broadcastControlContainer {
    margin-top: 20px;
    margin-bottom: 30px;

    .broadcastControlheader {
      color: #3074b0;
      font-weight: bold;
      display: block;
    }
    .broadcastControl {
      padding: 10px 10px 0 20px;
    }
  }
  .planManagementDialog,
  .schemeSet,
  .planSet
  {
    position: absolute;
    top: 10px;
    left: 420px;
  }
}
</style>