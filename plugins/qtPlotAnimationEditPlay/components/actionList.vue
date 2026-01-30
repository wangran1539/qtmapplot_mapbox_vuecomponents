<template>
  <div class="actionList">
    <div class="actionListTree">
      <div class="sectionNode">
        <i  v-html="svgConfig.qtPlotAnimationEditPlayBack" @click="toSectionList"></i>
        <span>{{sectionItem?sectionItem.name:""}}&nbsp;&nbsp;<span v-html="getSectionLapsedTime(sectionItem)"></span></span>
      </div>
      <qtTree
        v-model="actionList"
        ref="actionListTree"
        @handleItemClick="handleItemClick"
        @itemContextmenu="itemContextmenu"
        @itemDbclickmenu="itemDbclickmenu"
        @selectNodeChange="selectNodeChange"
        @treeRowMouseDown="treeRowMouseDown"
        @treeRowMouseMove="treeRowMouseMove"
        @qtActionPlanEditorEvent="qtActionPlanEditorEvent"
        :selectNodeIndex="selectNodeIndex"
        :isDragging="treeRowMouseDownIndexs"
        treePadding="8px 14px"
      />
      <qtContextMenu
        :contextMenuList="contextMenuList"
        :contextMenuTypeConfig="contextMenuTypeConfig"
        ref="qtContextMenu"
        @contextMenuItemClick="contextMenuItemClick"
      />
    </div>
    <div class="actionListBtns">
      <div class="actionListBtnsItem" @click="actionListBtnsItemClick('addCamera')">增加相机</div>
      <div class="actionListBtnsItem" @click="actionListBtnsItemClick('addText')">增加字幕</div>
      <div class="actionListBtnsItem" @click="actionListBtnsItemClick('addAudio')">增加声音</div>
    </div>
    <div class="viewChooseMain">
      <span>时间线编辑器</span>
      <div class="viewChooseMainBtnList">
        <div
          class="viewChooseMainBtn"
          :class="{viewChooseMainBtnChecked:$parent.timeEditmainVisible === item.key}"
            v-for="(item, index) in viewChooseMainBtnList"
          :key="index"
          :title="item.name"
          @click="viewChooseMainBtnClick(item)">
          <span v-html="item.icon" class="viewChooseMainImg"></span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import Enum from "@p/js/qtSimuationBroadcastEnum";
import {dealSectionCameras,getHandleStartTimePoints,recoverSnapshot,createSnapshot} from "../../js/qtScenarioSituationBroadcast.js"
import {
  getActionListBySectionId,
  deleteAnimation,
  editAnimation,
  dragNode,
  getTimeLineDataByInfoId
} from "@p/js/qtSituationBroadcast";
import {parseTime} from "../../utils"
import { sdkLoaded } from '../../utils'
import audioPlayManager from '../../js/audioPlayManager';
import mapStyleCamera from '../../js/mapStyleCamera';


export default {
  name: "actionList",
  props: ["http", "baseUrl", "chooseScenarioId", "playTime","sectionNodeId"],
  data() {
    return {
      svgConfig,
      actionList: [],
      contextMenuTypeConfig: ["audio", 2],
      contextMenuList: [
        [
          //声音
          { name: "重命名..." },
          { name: "声音设置..." },
          { name: "删除" },
        ],
        [
          //动作
          { name: "手动开始", icon: svgConfig.qtActionPlanEditorPlayControl1 },
          { name: "与上一项同时" },
          { name: "上一项结束后开始" },
          {
            name: "上一声音结束后开始",
            icon: svgConfig.qtActionPlanEditorPlayControl3,
            disabled: true,
          },
          {
            name: "从声音书签开始...",
            icon: svgConfig.qtActionPlanEditorPlayControl3,
            disabled: true,
          },
          {
            name: "设定时间开始...",
            icon: svgConfig.qtActionPlanEditorPlayControl2,
          },
          { name: "当前演播时刻", disabled: true },
          { type: "Dashline" },
          { name: "效果选项..." },
          { name: "删除行动" },
        ],
      ],
      viewChooseMainBtnList: [
        { name: "关闭", icon: svgConfig.qtColorDeleteBtn, key: "close" },
        {
          name: "屏幕下方展示",
          icon: svgConfig.qtTimeEditShowBottom,
          key: "bottom",
        },
        {
          name: "半屏展示",
          icon: svgConfig.qtTimeEditShowHarf,
          key: "halfBottom",
        },
        { name: "左屏展示", icon: svgConfig.qtTimeEditShowLeft, key: "left" },
      ],
      selectNodeIndex: [], //行动列表选择节点index
      selectNodeItem: null, //行动列表选择节点
      // 鼠标落下准备拖拽的下标
      treeRowMouseDownIndexs: [],
      treeRowMouseDownItem: null,
      // 鼠标移动时划过的下标
      treeRowMouseMoveIndexs: [],
      treeRowMouseMoveItem: null,
      isFromRowClick: false, //true 列表点击选择 false 地图选择
      sectionItem:null
    };
  },
  mounted() {
    this.selectActionListNodeByPlot();
  },
  methods: {
    viewChooseMainBtnClick(item){
      this.$parent.timeEditmainVisible = item.key
      this.$parent.spreadTimeLine()
    },
    actionListBtnsItemClick(methodKey){
      this[methodKey]()
      if(methodKey !== 'addCamera'){
        if(qtPluginsManager.refs.qtMapToolBar)qtPluginsManager.refs.qtMapToolBar.showPanel({keyCode:27})
      }
    },
    toSectionList(){
       this.$parent.switchSectionAction('section')
    },
    getSectionLapsedTime(sectionItem){
      let timeStr="(00:00)";
      if(sectionItem){
        let time=Number(sectionItem.endTime)-Number(sectionItem.startTime)+57600000
        let lapsedTime=time>=61200000?parseTime(time,'{h}:{i}:{s}'):parseTime(time,'{i}:{s}')
        timeStr=`(${lapsedTime?lapsedTime:'00:00'})`
      }
      return timeStr
    },
    getActionListBySectionId(callback) {
      if(!this.sectionNodeId){
        this.$parent.refreshSectionList();
      }else{
        Promise.all([
          new Promise(resolve=>{
            getActionListBySectionId(this.http, this.baseUrl, this.sectionNodeId).then((res) => {
              if (res.data && res.data.code === 200) {
                this.sectionItem=res.data.result;
                this.readyPlay();
                this.actionList = res.data.result.children ? res.data.result.children : [];
                this.$emit("actionListChange",res.data.result);
                this.$parent.refreshSectionList();
              }
              resolve()
            })
          }),
          new Promise(resolve=>{
            getTimeLineDataByInfoId(this.http, this.baseUrl, {
              id:this.chooseScenarioId,
              chapterId:this.sectionNodeId
            }).then(res=>{
              this.$parent.timeLineData = res.data.result
              resolve()
            })
          })
        ]).then(()=>{
          if(callback)callback()
        })
      }
    },
    //准备播放数据
    readyPlay(isStop) {
      let list=[]
      let cameraAnimationList=[]
      let audioList=[]
      let audioList1=[]
      this.$parent.textList=[];
      list=[this.sectionItem]
      cameraAnimationList=dealSectionCameras(this.sectionItem)
      audioList=this.sectionItem.audioLists&&this.sectionItem.audioLists[0]?this.sectionItem.audioLists[0]:[]
      audioList1=this.sectionItem.audioLists&&this.sectionItem.audioLists[1]?this.sectionItem.audioLists[1]:[]
      this.$parent.textList=list.length&&list[0]&&list[0].studioSubtitles?list[0].studioSubtitles:[]
      if(list&&list.length>0){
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
              mbCamera.initAnimationData(cameraAnimationList);
              window.msCamera.init(cameraAnimationList,qtPluginsManager.refs.qtMapStyle&&qtPluginsManager.refs.qtMapStyle.getUserStyleData.styleId,qtPluginsManager.refs.qtMapStyle&&qtPluginsManager.refs.qtMapStyle.mapStyleOption)
              if(!window.audioPlay) {
                var audioPlay = new audioPlayManager()
                window.audioPlay = audioPlay
              }
              window.audioPlay.init(audioList);
              if(!window.audioPlay1) {
                var audioPlay1 = new audioPlayManager()
                window.audioPlay1 = audioPlay1
              }
              window.audioPlay1.init(audioList1);
            } catch (error) {
              console.error("动画报错!")
            }  
            // this.$emit('timeLineEvent',{type:'changeNowTime',val:time})
            if(!isStop) this.$parent.getTime(this.playTime)
          } else {
            console.error("动画数据设置失败");
          }
      } 
    },
    //行动列表点击操作
    handleItemClick(index, key, treeItem) {},
    //行动列表右键菜单
    itemContextmenu(e, item, index) {
      //树结构右键菜单项点击事件
      this.$refs.qtContextMenu.itemContextmenu(e, item, index);
    },
    //树结构右键菜单项点击事件
    contextMenuItemClick(item, contextMenu) {
      if (contextMenu.item.type === 2) {
        //动作
        switch (item.name) {
          case "删除行动":
            this.deleteAnimation(contextMenu);
            break;
          case "与上一项同时":
            contextMenu.item.props.playControl = 1;
            this.editAnimation(contextMenu.item.props);
            break;
          case "上一项结束后开始":
            contextMenu.item.props.playControl = 2;
            this.editAnimation(contextMenu.item.props);
            break;
          case "上一声音结束后开始":
            break;
          case "设定时间开始...":
            let actionConfig = {
              title: "设定时间开始",
              type: "setStartTime",
              icon: svgConfig.broadcastingEditFadeIn,
              options: [
                {
                  name: "开始时间",
                  type: "timeInput",
                  key: "startTime",
                },
              ],
            };
            let dialogVisible = "action";
            let actionDefaultData = {
              id: contextMenu.item.props.id,
              objId: contextMenu.item.props.objId,
              playControl: 4,
              startTime: contextMenu.item.props.startTime || 0,
              type:contextMenu.item.props.type,
              chapterId:contextMenu.item.props.chapterId
            };
            this.$parent.editActionPopup(
              dialogVisible,
              actionConfig,
              actionDefaultData
            );
            break;
          case "当前演播时刻":
            contextMenu.item.props.playControl = 5;
            contextMenu.item.props.startTime = Math.round(
              Number(this.playTime)
            );
            this.editAnimation(contextMenu.item.props);
            break;
          case "手动开始":
            contextMenu.item.props.playControl = 0;
            this.editAnimation(contextMenu.item.props);
            break;
          case "效果选项...":
            let actionConfig1 = Enum.actionList.find(
              (ite) => ite.type === contextMenu.item.props.type
            );
            let dialogVisible1 = "action";
            let actionDefaultData1 = JSON.parse(
              JSON.stringify(contextMenu.item.props)
            );
            this.$parent.editActionPopup(
              dialogVisible1,
              actionConfig1,
              actionDefaultData1
            );
            break;
        }
      }
    },
    //行动列表双击操作
    itemDbclickmenu(e, item, index) {
      if (item.type === 2) {
        let actionConfig = Enum.actionList.find(
          (ite) => ite.type === item.props.type
        );
        let actionDefaultData = JSON.parse(JSON.stringify(item.props));
        let dialogVisible = "action";
        this.$parent.editActionPopup(
          dialogVisible,
          actionConfig,
          actionDefaultData
        );
      }
      this.qtActionPlanEditorEvent({
        type: "qtActionPlanEditorDblclick",
        val: item,
      });
    },
    qtActionPlanEditorEvent(param) {
      this.$parent.qtActionPlanEditorEvent(param);
    },
    //行动列表节点选择
    selectNodeChange(index, item) {
      this.selectNodeIndex = [];
      this.selectNodeIndex.push(index);
      this.selectNodeItem = item;
    },
    //树拖动
    treeRowMouseDown(item, indexs) {
      this.treeRowMouseDownIndexs = indexs;
      this.treeRowMouseDownItem = item;
      document.addEventListener("mouseup", this.dragOver);
    },
    treeRowMouseMove(item, indexs) {
      if (
        this.treeRowMouseDownIndexs.length &&
        this.treeRowMouseDownIndexs.join(",") !== indexs.join(",")
      ) {
        this.treeRowMouseMoveItem = item;
        this.treeRowMouseMoveIndexs = indexs;
      }
    },
    dragOver() {
      document.removeEventListener("mouseup", this.dragOver);
      if (this.treeRowMouseDownItem && this.treeRowMouseMoveItem) {
        let data = [this.treeRowMouseDownItem, this.treeRowMouseMoveItem];
        dragNode(this.http, this.baseUrl, data)
          .then((res) => {
            if (res.data.code === 200) {
              this.$message.success("拖拽成功!");
              this.getActionListBySectionId();
            } else {
              console.error(res);
            }
          })
          .catch((res) => {
            console.error(res);
          });
      }
      this.treeRowMouseDownItem = null;
      this.treeRowMouseMoveItem = null;
      this.treeRowMouseDownIndexs = [];
      this.treeRowMouseMoveIndexs = [];
    },
    //删除动作动画
    deleteAnimation(contextMenu) {
      let id = contextMenu.item.id;
      id &&
        deleteAnimation(this.http, this.baseUrl, id)
          .then((res) => {
            if (res.data && res.data.success) {
              this.$message.success("删除动画成功!");
              this.getActionListBySectionId();
            } else {
            }
          })
          .catch((res) => {
            console.error("删除动画失败");
          });
    },
    //修改动画
    editAnimation(data) {
      editAnimation(this.http, this.baseUrl, data)
        .then((res) => {
          if (res.data.success) {
            this.$message.success("修改成功!");
            this.getActionListBySectionId();
          }
        })
        .catch((res) => {
          console.error(res);
        });
    },
    selectActionListNodeByPlot() {
      sdkLoaded(()=>{
        if (window.mapSDK && window.mapSDK._commandManager) {//监听标号删除
            mapSDK._commandManager.on('CommandManagerChanged', (...param) => {
            createSnapshot()
          })
        }
        window.mapSDK._selectSet.EventSelectSetChanged.addEventHandler(
          (...param) => {
            //select选择集更改后
            if (param[1].objectArray.length === 1) {
              this.setActionEnable(param[1].objectArray[0]);
            } else {
              this.setActionEnable({});
            }
            if (!this.isFromRowClick) {
              let selectIds = [];
              param[1].objectArray.forEach((v) => {
                if (v && v.id) {
                  selectIds.push(v.id);
                }
              });
              this.$refs.actionListTree.selectPlotIds = selectIds;
              this.selectNodeIndex = [];
              //当选中多个动画时 selectNodeItem 为列表最上面哪一个
              let actionSelectList = this.actionList.filter((item) => {
                return (
                  item.type === 2 &&
                  selectIds.includes(item.props.targetObjectId)
                );
              });
              actionSelectList = actionSelectList.sort((a, b) => {
                return a.orders - b.orders;
              });
              this.selectNodeItem = actionSelectList[0];
            }
            this.isFromRowClick = false;
          }
        );
      })
    },
    //设置动作不可操作项置灰
    setActionEnable(plot) {
      if (!plot) {
        Enum.actionList = Enum.actionList.map((item) => {
          item.enable = true;
          return item;
        });
      } else {
        if (plot.rtti === "QTObjectManagementGroup") {
          // console.error(
          //   "此处点击到了组(QTObjectManagementGroup)需要进行特殊处理plugins/qtActionPlanEditor/index.vue"
          // );
          Enum.actionList = Enum.actionList.map((item) => {
            if(Enum.objectGroupActionList.includes(item.type)){
              item.enable=true
            }else{
              item.enable=false
            }
            return item;
          });
          return;
        }
        let animateAllow;
        if (
          plot._options &&
          plot._options.attributes &&
          plot._options.attributes.plotVerCode
        ) {
          if (
            PlotDict &&
            mapSDK.getDataFromPlotDict(plot._options.attributes.plotVerCode) &&
            mapSDK.getDataFromPlotDict(plot._options.attributes.plotVerCode).animateAllow
          ) {
            animateAllow =
              mapSDK.getDataFromPlotDict(plot._options.attributes.plotVerCode).animateAllow;
          } else {
            animateAllow = plot._options.animateAllow;
          }
        } else if (plot._options && plot._options.animateAllow) {
          animateAllow = plot._options.animateAllow;
        }
        if (animateAllow) {
          let enableTypes = animateAllow.split(",");
          Enum.actionList = Enum.actionList.map((item) => {
            if (enableTypes.includes(item.type)) {
              item.enable = true;
            } else {
              item.enable = false;
            }
            return item;
          });
        } else {
          Enum.actionList = Enum.actionList.map((item) => {
            item.enable = false;
            return item;
          });
        }
      }
    },
    //#region  相机
    addCamera(){
      this.$parent.showCameraSet()
    },
    //#endregion

    //#region 字幕
    addText(){
      this.$parent.showTextSet();
    },
    //#endregion

    //#region 声音
    addAudio(){
      this.$parent.showAudioSet();
    }
    //#endregion
  },
  watch: {
    sectionNodeId: {
      handler(newValue, oldValue) {
        this.getActionListBySectionId(()=>{
          this.$parent.spreadTimeLine()
        });
        this.selectNodeIndex=[];
        this.selectNodeItem=null;
      },
    },
    selectNodeItem: {
      handler(newValue, oldValue) {
        this.$emit("selectNodeItemChange", newValue);
      },
    }
  },
};
</script>

<style lang="scss" scoped>
.actionList {
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
   .actionListTree {
      background: #fff;
      border: 1px solid #a8a8a8;
      flex: 1;
      overflow-y: auto;
      .sectionNode{
          background: #def0d8;
          display: grid;
          grid-template-columns: auto 1fr;
          align-items: center;
          height: 30px;
          margin: 4px;
        i{
          width: 18px;
          height: 18px;
          cursor: pointer;
          user-select: none;
         }
         span{
          text-align: center;
         }
      }
      
      &::-webkit-scrollbar {
        background-color: #e5e5e5;
        width: 8px;
      }
      &::-webkit-scrollbar-thumb {
        background: #999999;
      }
    }
    .actionListBtns{
      margin-top: 4px;
      display: flex;
      justify-content: space-between;
     .actionListBtnsItem {
        text-align: center;
        padding: 6px 20px;
        cursor: pointer;
        background: #e6e6e6;
        user-select: none;
        border: 1px solid grey;
        border-radius: 8px;
      }
    }
    .viewChooseMain {
      width: 100%;
      margin-top: 10px;
      display: grid;
      grid-template-columns: auto 1fr;
      .viewChooseMainBtnList {
        display: flex;
        .viewChooseMainBtn {
          width: 24px;
          height: 24px;
          margin-left: 10px;
          cursor: pointer;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #e6e6e6;
          .viewChooseMainImg{
            width: 20px;
            height: 20px;
          }
        }
        .viewChooseMainBtnChecked{
          border: 1px solid #000;
        }
      }
  }
}
</style>