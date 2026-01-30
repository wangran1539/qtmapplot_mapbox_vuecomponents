<template>
  <div class="qtActionPlanEditorWrapper">
    <div class="actionWrapper"
         style="flex:1">
      <span class="actionHeader" >行动编辑 <i v-html="svgConfig.qtActionPlanSeparationPanel"></i></span>
      <div class="actionContent">
        <div class="nodeContainer">
          <span>节点</span>
           <!-- @click="openStageSet" -->
          <div class="btn"
              style="color:#ccc">
            <span v-html="svgConfig.qtActionPlanStage"
                  class="btnImg"></span>
                  <span>增加章节</span>
          </div>
          <!-- @click="audioSetVisible=!audioSetVisible" -->
          <div class="btn"
               style="color:#ccc">
            <span v-html="svgConfig.qtActionPlanEditorImportAudio"
                  class="btnImg"></span> 
                  <span>增加声音</span>          
          </div>
        </div>
        <div class="actionContainer">
          <span>动作</span>
          <actionSelect class="actionSelect"
                        ref="actionSelect"
                        :commonActionList="commonActionList"
                        @commonActionSelect="commonActionSelect"
                        @actionSelect="actionSelect" />
        </div>
        <div class="editChooseMain" v-if="isShowTimeEditChoose">
          <qtRadio label="列表编辑器"
            radioKey="列表编辑器"
            v-model="lonlatFormat" />
        </div>
        <div class="editChooseMain" v-if="isShowTimeEditChoose">
          <qtRadio label="时间线编辑器"
            radioKey="时间线编辑器"
            v-model="lonlatFormat" />
          <div class="viewChooseMain" v-show="lonlatFormat==='时间线编辑器'">
            <div class="viewChooseMainTitle">显示模式</div>
            <div class="viewChooseMainBtnList">
              <div class="viewChooseMainBtn" v-for="(item,index) in viewChooseMainBtnList" :key="index" :title="item.name" @click="handleViewChooseMainBtn(item)">
                <span v-html="item.icon"
                    class="btnImg"></span>
              </div>
            </div>
          </div>
        </div>
        <div class="actionListContainer">
          <div class="actionListTree">
            <qtTree v-model="actionTreeList"
                    ref="actionListTree"
                    @handleItemClick="handleItemClick"
                    @itemContextmenu="itemContextmenu"
                    @itemDbclickmenu="itemDbclickmenu"
                    @selectNodeChange="selectNodeChange"
                    @endRenaming="endRenaming"
                    @treeRowMouseDown="treeRowMouseDown"
                    @treeRowMouseMove="treeRowMouseMove"
                    @treeRowMouseOut="treeRowMouseOut"
                    @qtActionPlanEditorEvent="qtActionPlanEditorEvent"
                    :selectNodeIndex="selectNodeIndex"
                    :selectPlotId="selectPlotId"
                    :renameNodeIndex="renameNodeIndex"
                    :rename="rename"
                    :isDragging="treeRowMouseDownIndexs" />
          </div>
          <div class="treeRightMenu"
               v-show="isShowTreeRightMenu"
               :style="`top:${treeRightMenu.top}px;left:${treeRightMenu.left}px;`">
            <div v-for="(item,index) in treeRightMenuList[treeRightMenu.listIndex]"
                 :key="index"
                 @mousedown="treeRightMenuItemClick(item)"
                 :class="`treeRightMenuRow${item.type || ''}`"
                 :style="{'color':item.disabled?'#ccc':'#000000'}">
              <span v-html="item.icon"
                    class="btnImg"></span>
              {{ item.name || ''}}
            </div>
          </div>
          <!-- 隐藏input用于实现失焦 -->
          <input class="treeRightMenuHideInput"
                 ref="treeRightMenuHideInput"
                 @blur="closeMenu"
                 @focus="openMenu"
                 type="text">
        </div>
      </div>
    </div>
    <div class="actionWrapper"
         style="margin-top:20px;margin-bottom:40px">
      <span class="actionHeader">行动预览</span>
      <div class="actionContent">
        <actionPreview class="actionPreview"
                       @changeSpeed="changeSpeed"
                       @brodcastControlChange="brodcastControlChange" />
      </div>

    </div>
    <stageSet class="stageSet"
              v-if="dialogVisible==='stage'"
              :baseUrl="baseUrl"
              :http="http"
              :stageData="stageData"
              @close="dialogVisible='none';stageData={}"
              :chooseMapId="chooseMapId"
              @submit="stageSubmit" />
    <audioSet class="audioSet"
              :baseUrl="baseUrl"
              :http="http"
              @close="audioSetVisible=false"
              v-if="audioSetVisible" />
    <actionPopup class="actionPopup"
                 v-if="dialogVisible==='action'"
                  :baseUrl="baseUrl"
                  :http="http"
                 :defaultConfig="actionConfig"
                 :defaultData="actionDefaultData"
                 @close="closeActionPopup"
                 @submitData="addAnimation"
                 @editData="editAnimation" />
    <div class="timeLine">
      <qtTimeLine v-show="isTimeLine && lonlatFormat !== '时间线编辑器'"
                  ref="qtTimeLine"
                  @change="getTime"
                  :baseSpeed="1"
                  :PlayFromStart='false'
                  @playStatusChange="playStatusChange"
                  @playBtnClick="playBtnClick"
                  :defaultStartTime="startTime"
                  :defaultEndTime="endTime"
                  :handleStartTimePoints="handleStartTimePoints" />
    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import actionSelect from './components/actionSelect.vue'
import qtTree from './components/qtTree.vue'
import stageSet from './components/stageSet.vue'
import audioSet from './components/audioSet.vue'
import actionPreview from './components/actionPreview.vue'
import actionPopup from './components/actionPopup.vue'
import Enum from '../js/qtSimuationBroadcastEnum'
import { addAnimation, addEditStage, deleteStage, lowerStageGrade, upStageGrade, getActionList, getAnimationEndTime, getStartAndEndTime, deleteAnimation, editAnimation, dragNode, getCommonActionList , getTimeLineDataByInfoId , getCountryList , getStageList , getCommonList} from '@p/js/qtSituationBroadcast'
export default {
  name: 'qtActionPlanEditor',
  components: {
    actionSelect,
    qtTree,
    stageSet,
    audioSet,
    actionPreview,
    actionPopup
  },
  props: ['http', 'baseUrl', 'chooseMapId', 'isShowTimeEditChoose','studioDataNum'],
  data () {
    return {
      svgConfig,
      actionList: [],//动作列表
      actionTreeList: [],//行动列表树数据
      commonActionList: [],//常用动画列表
      selectNodeItem: null,//行动列表选择节点
      selectNodeIndex: [],//行动列表选择节点index
      renameNodeIndex: [],//行动列表重命名Index
      rename: "",
      isFromRowClick:false,//true 列表点击选择 false 地图选择
      // 鼠标落下准备拖拽的下标
      treeRowMouseDownIndexs: [],
      treeRowMouseDownItem: null,
      // 鼠标移动时划过的下标
      treeRowMouseMoveIndexs: [],
      treeRowMouseMoveItem: null,
      isShowTreeRightMenu: false,//行动列表右键菜单
      treeRightMenu: { top: 100, left: 100, index: [], listIndex: 0 },
      treeRightMenuList: [
        [//阶段
          { name: '重命名...' },
          { name: '视图设置...', icon: svgConfig.qtActionPlanEditorCamera },
          { type: 'Dashline' },
          { name: '提升阶段级别' },
          { name: '降低阶段级别' },
          { type: 'Dashline' },
          // { name: '选中阶段内所有对象' },
          { name: '删除' },
        ],
        [//声音
          { name: '重命名...' },
          { name: '声音设置...' },
          { name: '删除' },
        ],
        [//动作
          { name: '手动开始', icon: svgConfig.qtActionPlanEditorPlayControl1 },
          { name: '与上一项同时' },
          { name: '上一项结束后开始' },
          { name: '上一声音结束后开始', icon: svgConfig.qtActionPlanEditorPlayControl3, disabled: true },
          { name: '从声音书签开始...', icon: svgConfig.qtActionPlanEditorPlayControl3, disabled: true },
          { name: '设定时间开始...', icon: svgConfig.qtActionPlanEditorPlayControl2 },
          { name: '当前演播时刻', disabled: true },
          { type: 'Dashline' },
          { name: '效果选项...' },
          { name: '删除行动' },
        ],
      ],
      handleStartTimePoints: [],
      dialogVisible:"none",//none 关闭 action 效果选项 stage 阶段
      stageData: {},
      audioSetVisible: false,//声音配置显隐
      actionConfig: {},//效果配置项,
      actionDefaultData: {},//效果数据
      startTime: 0,//动画播放开始时间
      endTime: 0,//动画播放结束时间
      isTimeLine: false,
      playStatus: 'stop',//播放状态 stop 停止
      playTime: 0,
      lonlatFormat: "列表编辑器",
      viewChooseMainBtnList: [
        { name: '屏幕下方展示', icon: svgConfig.qtTimeEditShowBottom},
        { name: '半屏展示', icon: svgConfig.qtTimeEditShowHarf},
        { name: '左屏展示', icon: svgConfig.qtTimeEditShowLeft},
      ],
      getNum:0,
      isShowTimeEdit:false,
      countries:[],
      plotTypes:[],
      stageVOS:[],
      orders:0,
      stageList:[],
      selectSetInterval:null
    }
  },
  created () {
    this.plotSelectItem = null
    this.getCommonActionList();
  },
  mounted () {
    this.selectActionListNodeByPlot();
    this.$bus.$on('changeCountries',this.changeCountries);
    this.$bus.$on('changePlotTypes',this.changePlotTypes);
    this.$bus.$on('changeStageVOS',this.changeStageVOS);
    this.$bus.$on('changeOrders',this.changeOrders);
  },
  methods: {
    qtActionPlanEditorEvent(param){
      this.$emit('qtActionPlanEditorEvent',param)
    },
    timeLineEvent(param){
      if(['timeLineKeyClick','timeLineKeyDblclick'].includes(param.type)){
        this.$refs.actionListTree.timeLineEvent(param)
      }
      if(['changeNowTime'].includes(param.type)){
        this.$refs.qtTimeLine.timeLineEvent(param)
      }
    },
    /**
     * 获取行动列表
     * type 1 阶段 2动画
     */

    getActionList () {
      getActionList(this.http, this.baseUrl, this.chooseMapId).then(res => {
        if (res.data && res.data.code === 200) {
          this.actionTreeList = res.data.result ? res.data.result : [];
          this.$emit('getStudioData',{data:this.actionTreeList,getNum:this.getNum++})
          getCountryList(this.http, this.baseUrl, this.chooseMapId).then(res => {
            let selectCountryList = []
            res.data.result.forEach(item => {
              selectCountryList.push({label: item})
            });
            this.$emit('getSelectCountryList',selectCountryList)
          })
          getStageList(this.http, this.baseUrl, this.chooseMapId).then(res => {
            let selectStageList = []
            this.stageList = res.data.result
            res.data.result.forEach(item => {
              selectStageList.push({label: item.name , id:item.id})
            });
            this.$emit('getSelectStageList',selectStageList)
          })
          getCommonList(this.http, this.baseUrl, this.chooseMapId).then(res => {
            let selectTypeList = []
            res.data.result.forEach(item => {
              selectTypeList.push({label: item.name})
            });
            this.$emit('getSelectTypeList',selectTypeList)
          })
          getTimeLineDataByInfoId(this.http, this.baseUrl, {
            id:this.chooseMapId,
            countries:this.countries,
            plotTypes:this.plotTypes,
            stageVOS:this.stageVOS,
          }).then(res => {
            if (res.data && res.data.code === 200){
              this.$emit('getPlotData',{data:res.data.result,getNum:this.getNum++})
            }
          })
          this.handleStartTimePoints = this.getHandleStartTimePoints(this.actionTreeList);
          this.handleStartTimePoints = [...new Set(this.handleStartTimePoints)]
          this.handleStartTimePoints = this.handleStartTimePoints.sort((a, b) => {
            return a - b
          })
          // console.log(555555555,this.actionTreeList)
        }
      })
    },
    //获取常用动画列表
    getCommonActionList () {
      getCommonActionList(this.http, this.baseUrl).then(res => {
        if (res.data.code === 200) {
          let list = res.data.result ? res.data.result : [];
          this.commonActionList = Enum.actionList.filter(item => list.includes(item.type))
        }
      })
    },
    // 动画标号查询
    getTimeLineDataByInfoId(){
      getTimeLineDataByInfoId(this.http, this.baseUrl, {
        id:this.chooseMapId,
        countries:this.countries,
        plotTypes:this.plotTypes,
        stageVOS:this.stageVOS,
        orders:this.orders
      }).then(res => {
        if (res.data && res.data.code === 200){
          this.$emit('getPlotData',{data:res.data.result,getNum:this.getNum++})
        }
      })
    },
    // 修改国家查询条件
    changeCountries(val){
      this.countries = val
      this.getTimeLineDataByInfoId()
    },
    // 修改类型查询条件
    changePlotTypes(val){
      this.plotTypes = val
      this.getTimeLineDataByInfoId()
    },
    // 修改阶段查询条件
    changeStageVOS(val){
      this.stageVOS = []
      this.stageList.forEach(item => {
        if(val.indexOf(item.name) !== -1){
          this.stageVOS.push(item)
        }
      })
      this.getTimeLineDataByInfoId()
    },
    // 修改排序查询条件
    changeOrders(val){
      this.orders = val
      this.getTimeLineDataByInfoId()
    },
    //行动列表节点选择
    selectNodeChange (index, item) {
      this.$emit('plotActionPlanEventListener', {
        type: 'selectNodeChange',
        val: item
      })
      this.selectNodeIndex = []
      this.selectNodeIndex.push(index);
      this.selectNodeItem = item;
      this.$emit('selectNodeItem',this.selectNodeItem)
    },
    selectActionListNodeByPlot () {
       this.selectSetInterval= setInterval(()=>{
        if(window.mapSDK._selectSet){
          clearInterval(this.selectSetInterval)
          window.mapSDK._selectSet.EventSelectSetChanged.addEventHandler(((...param)=>{//select选择集更改后
            if(param[1].objectArray.length===1){
              this.setActionEnable(param[1].objectArray[0])
            }else{
              this.setActionEnable({})
            }
            if(!this.isFromRowClick){
                let selectIds = []
                param[1].objectArray.forEach(v=>{
                    if(v && v.id){
                        selectIds.push(v.id)
                    }
                })
              this.$refs.actionListTree.selectPlotIds=selectIds;
              this.selectNodeIndex=[];
              //当选中多个动画时 selectNodeItem 为列表最上面哪一个
              let actionSelectList=  this.actionTreeList.filter(item=>{
                    return item.type===2&&selectIds.includes(item.props.targetObjectId)
                })
              actionSelectList=  actionSelectList.sort((a,b)=>{
                  return a.orders-b.orders
              })
              this.selectNodeItem=actionSelectList[0]; 
            }
            this.isFromRowClick = false;
          }));
        }
      }, 400); 
    },
    //设置动作不可操作项置灰
    setActionEnable (plot) {
      if (!plot) {
        Enum.actionList = Enum.actionList.map(item => {
          item.enable = true;
          return item
        })
      } else {
        if(plot.rtti === 'QTObjectManagementGroup'){
          // console.error('此处点击到了组(QTObjectManagementGroup)需要进行特殊处理plugins/qtActionPlanEditor/index.vue')
          return
        }
        let animateAllow
        if (plot._options && plot._options.attributes && plot._options.attributes.plotVerCode) {
          if (PlotDict && mapSDK.getDataFromPlotDict(plot._options.attributes.plotVerCode) && mapSDK.getDataFromPlotDict(plot._options.attributes.plotVerCode).animateAllow) {
            animateAllow = mapSDK.getDataFromPlotDict(plot._options.attributes.plotVerCode).animateAllow
          } else {
            animateAllow = plot._options.animateAllow
          }
        } else if(plot._options&& plot._options.animateAllow) {
          animateAllow = plot._options.animateAllow
        }
        if (animateAllow) {
          let enableTypes = animateAllow.split(',');
          Enum.actionList = Enum.actionList.map(item => {
            if (enableTypes.includes(item.type)) {
              item.enable = true
            } else {
              item.enable = false
            }
            return item
          })
        }
        else {
          Enum.actionList = Enum.actionList.map(item => {
            item.enable = false;
            return item
          })
        }
      }
    },
    //行动列表点击操作
    handleItemClick (index, key, treeItem) {
    },
    //行动列表右键菜单
    itemContextmenu (e, item, index) {//树结构右键菜单项点击事件
      let listIndex = [1, 'audio', 2].indexOf(item.type) //1阶段 2 动作
      this.treeRightMenu.listIndex = listIndex
      this.treeRightMenu.item = item
      this.treeRightMenu.index = index
      this.treeRightMenu.top = e.clientY
      this.treeRightMenu.left = e.clientX
      this.$refs.treeRightMenuHideInput.focus();
    },
    //行动列表双击操作
    itemDbclickmenu (e, item, index) {
      if (item.type === 1) {
        this.dialogVisible = 'stage';
        this.stageData = JSON.parse(JSON.stringify(item.props))
      } else if (item.type === 2) {
        this.actionConfig = Enum.actionList.find(ite => ite.type === item.props.type);
        this.actionDefaultData = JSON.parse(JSON.stringify(item.props));
        this.dialogVisible = 'action'
      }
      this.qtActionPlanEditorEvent({type:'qtActionPlanEditorDblclick',val:item})
    },
    //树拖动
    treeRowMouseDown (item, indexs) {
      this.treeRowMouseDownIndexs = indexs
      this.treeRowMouseDownItem = item;
      document.addEventListener('mouseup', this.dragOver)
    },
    treeRowMouseMove (item, indexs) {
      if (this.treeRowMouseDownIndexs.length && this.treeRowMouseDownIndexs.join(',') !== indexs.join(',')) {
        this.treeRowMouseMoveItem = item;
        this.treeRowMouseMoveIndexs = indexs;
      }
    },
    dragOver () {
      document.removeEventListener('mouseup', this.dragOver)
      if (this.treeRowMouseDownItem && this.treeRowMouseMoveItem) {
        let data = [this.treeRowMouseDownItem, this.treeRowMouseMoveItem]
        if (this.treeRowMouseMoveItem === 'dragout') {
          data = [this.treeRowMouseDownItem]
        }
        dragNode(this.http, this.baseUrl, data).then(res => {
          if (res.data.code === 200) {
            this.$message.success("拖拽成功!")
            this.getActionList();
          } else {
            console.error(res)
          }
        }).catch(res => {
          console.error(res)
        })
      }
      this.treeRowMouseDownItem = null;
      this.treeRowMouseMoveItem = null;
      this.treeRowMouseDownIndexs = []
      this.treeRowMouseMoveIndexs = []
    },
    treeRowMouseOut (val) {
      this.treeRowMouseMoveItem = val;
      this.treeRowMouseMoveIndexs = [];
    },
    //删除动作动画
    deleteAnimation () {
      let id = this.treeRightMenu.item.id;
      id && deleteAnimation(this.http, this.baseUrl, id).then(res => {
        if (res.data && res.data.success) {
          this.$message.success("删除动画成功!");
          this.getActionList();
        } else {

        }
      }).catch(res => {
        console.error("删除动画失败")
      })
    },
    //树结构右键菜单项点击事件
    treeRightMenuItemClick (item) {
      if (this.treeRightMenu.item.type === 1) {//阶段
        switch (item.name) {
          case '重命名...':
            this.renameNodeIndex = this.treeRightMenu.index;
            this.rename = this.treeRightMenu.item.name
            break
          case '删除':
            this.treeRightMenu.item.id && this.deleteStage(this.treeRightMenu.item.id);
            break
          case '视图设置...':
            this.dialogVisible = 'stage';
            this.stageData = JSON.parse(JSON.stringify(this.treeRightMenu.item.props))
            break
          case '提升阶段级别':
            this.treeRightMenu.item.id && this.upStageGrade(this.treeRightMenu.item.id)
            break
          case '降低阶段级别':
            this.treeRightMenu.item.id && this.lowerStageGrade(this.treeRightMenu.item.id)
            break
        }
      } else if (this.treeRightMenu.item.type === 2) {//动作
        switch (item.name) {
          case '删除行动':
            this.deleteAnimation();
            break
          case '与上一项同时':
            this.treeRightMenu.item.props.playControl = 1
            this.editAnimation(this.treeRightMenu.item.props);
            break
          case '上一项结束后开始':
            this.treeRightMenu.item.props.playControl = 2
            this.editAnimation(this.treeRightMenu.item.props);
            break
          case '上一声音结束后开始':
            // this.treeRightMenu.item.props.playControl = 3
            // this.editAnimation(this.treeRightMenu.item.props);
            break
          case '设定时间开始...':
            this.actionConfig = {
              title: '设定时间开始', type: 'setStartTime', icon: svgConfig.broadcastingEditFadeIn, options: [
                {
                  name: "开始时间",
                  type: "timeInput",
                  key: "startTime",
                },
              ]
            };
            this.dialogVisible = 'action'
            this.actionDefaultData = {
              id: this.treeRightMenu.item.props.id,
              objId: this.treeRightMenu.item.props.objId,
              playControl: 4,
              startTime: this.treeRightMenu.item.props.startTime || 0
            }
            break
          case '当前演播时刻':
            this.treeRightMenu.item.props.playControl = 5
            this.treeRightMenu.item.props.startTime = Math.round(Number(this.playTime))
            this.editAnimation(this.treeRightMenu.item.props);
            break
          case '手动开始':
            this.treeRightMenu.item.props.playControl = 0
            this.editAnimation(this.treeRightMenu.item.props);
            break
          case '效果选项...':
            this.actionConfig = Enum.actionList.find(ite => ite.type === this.treeRightMenu.item.props.type);
            this.dialogVisible = 'action'
            this.actionDefaultData = JSON.parse(JSON.stringify(this.treeRightMenu.item.props));
            break
        }
      }
    },
    //结束保存重命名
    endRenaming (rename) {
      this.renameNodeIndex = [];
      this.treeRightMenu.item.id && this.renameStage(rename, this.treeRightMenu.item.id);
    },
    closeMenu () {
      this.isShowTreeRightMenu = false
    },
    openMenu () {
      this.isShowTreeRightMenu = true
    },
    hideInputBlur () {
      this.$refs.treeRightMenuHideInput.blur()
    },
    //动作效果选择 （常用）
    commonActionSelect (item) {
      if (window.QTMap.mapSDK._selectSet.objectArray && window.QTMap.mapSDK._selectSet.objectArray.length > 0) {
        this.plotSelectItem = window.QTMap.mapSDK._selectSet.objectArray[0]
        this.actionConfig = item
        this.dialogVisible = 'action'
      } else {
        this.$message.warning("请选择标号!")
        return
      }
    },
    //动作效果选择 （通用）
    actionSelect (item) {
      if (window.QTMap.mapSDK._selectSet.objectArray && window.QTMap.mapSDK._selectSet.objectArray.length > 0) {
        this.plotSelectItem = window.QTMap.mapSDK._selectSet.objectArray[0]
        this.actionConfig = item
        this.dialogVisible = 'action'
      } else {
        this.$message.warning("请选择标号!")
        return
      }
    },
    // 生成动画参数对象
    animationData (data) {
      let returnData = {
        "infoId": this.chooseMapId,
        "animation": {
          "type": this.actionConfig.type,
        }
      }
      returnData["targetObjectId"] = this.plotSelectItem.id
      returnData["plotTreeId"] = this.plotSelectItem.qtPlotManageTreeId
      returnData["targetName"] = this.plotSelectItem._options.attributes.plotName || this.plotSelectItem.name || this.plotSelectItem.text || "";
      returnData["animation"]["targetObjectId"] = this.plotSelectItem.id
      returnData["animation"]["plotTreeId"] = this.plotSelectItem.qtPlotManageTreeId
      if(mapSDK._objectMap[this.plotSelectItem.id]._styleNodeManager.rootNode.childNodes[0].lineColor){
        returnData["color"] = mapSDK._objectMap[this.plotSelectItem.id]._styleNodeManager.rootNode.childNodes[0].lineColor
      }
      mapSDK._objectMap[this.plotSelectItem.id]._options.styles.forEach(j => {
        if(j.rtti === "QTSymbolStyle"){
          returnData["color"] = j.options.color
        }
      })
      returnData["country"] = mapSDK._objectMap[this.plotSelectItem.id]._options.attributes.country
      returnData["plotType"] = mapSDK.getDataFromPlotDict(mapSDK._objectMap[this.plotSelectItem.id]._options.attributes.plotVerCode).geomType
      this.actionConfig.options.forEach((item) => {
        returnData["animation"][item.key] = data[item.key]
        if (item.key1) returnData["animation"][item.key1] = data[item.key1]
        if (item.list && item.list.length > 0) {
          item.list.forEach(ite => {
            returnData["animation"][ite.key] = data[ite.key]
          })
        }
      })
      if (returnData.animation.playControl && returnData.animation.playControl === 5) {
        returnData.animation.startTime = Math.round(Number(this.playTime));
      }
      return returnData
    },
    // 添加动画
    addAnimation (data) {
      console.log(data,'data《===============');
      addAnimation(this.http, this.baseUrl, this.animationData(data)).then(res => {
        if (res.data.success) {
          this.$message.success('添加成功!')
          this.getActionList();
          this.getCommonActionList()
          this.closeActionPopup();
        }
        this.plotSelectItem = null
      }).catch((res) => {
        console.error(res)
      })
    },
    //修改动画
    editAnimation (data) {
      console.log(data,'<========datraa');
      editAnimation(this.http, this.baseUrl, data).then(res => {
        if (res.data.success) {
          this.$message.success('修改成功!')
          this.getActionList();
          this.closeActionPopup();
        }
        this.plotSelectItem = null
      }).catch(res => {
        console.error(res)
      })
    },
    closeActionPopup () {
      this.dialogVisible = 'none'
      this.actionDefaultData = {}
    },
    //打开阶段添加框
    openStageSet () {
         this.dialogVisible='stage'
    },
    //阶段提交
    stageSubmit (data) {
      addEditStage(this.http, this.baseUrl, data).then(res => {
        if (res.data.success) {
          this.$message.success("添加或修改阶段成功!")
          this.dialogVisible = 'none';
          this.stageData = {}
          this.getActionList();
        } else {
          console.error(res)
        }
      }).catch(res => {
        console.error(res)
      })
    },
    //阶段重命名
    renameStage (rename, id) {
      let data = {
        id: id,
        name: rename
      }
      addEditStage(this.http, this.baseUrl, data).then(res => {
        if (res.data.success) {
          this.$message.success("重命名成功!")
          this.treeRightMenu.item.name = rename;
          this.treeRightMenu.item.props.name = rename;
        } else {
          console.error(res)
        }
      }).catch(res => {
        console.error(res)
      })
    },
    //阶段删除
    deleteStage (id) {
      deleteStage(this.http, this.baseUrl, id).then(res => {
        if (res.data.code === 200) {
          this.$message.success("阶段删除成功!")
          this.getActionList();
        } else {
          console.error(res)
        }
      }).catch(res => {
        console.error(res)
      })
    },
    //降低阶段级别
    lowerStageGrade (id) {
      lowerStageGrade(this.http, this.baseUrl, id).then(res => {
        if (res.data.code === 200) {
          this.getActionList();
        } else {
          console.error(res)
        }
      }).catch(res => {
        console.error(res)
      })
    },
    //提升阶段级别
    upStageGrade (id) {
      upStageGrade(this.http, this.baseUrl, id).then(res => {
        if (res.data.code === 200) {
          this.getActionList();
        } else {
          console.error(res)
        }
      }).catch(res => {
        console.error(res)
      })
    },
    //声音
    audioManage (data) {
      console.error('此处需要放到http里面，不要直接请求')
      if (data.type === 'upload') {
        this.$http.post(baseUrl.baseUrl + 'audio/saveOrUpdateForAudio', data.val, { headers: { 'Content-Type': 'multipart/form-data' } }).then(res => {
          if (res.data.success) {
            this.getAudioList()
          }
        })
      } else if (data.type === 'deleteCheck') {
        if (data.val && data.val.length > 0) {
          for (let index = 0; index < data.val.length; index++) {
            this.$http.post(baseUrl.baseUrl + 'audio/delete', { id: data.val[index].id }).then(res => {
              if (res.data.success) {
                this.getAudioList()
              }
            })
          }
        }
      } else if (data.type === 'close') {
        this.audioManageFlag = false
      }
    },
    //播放预览中播放控制
    brodcastControlChange (control) {
      switch (control) {
        case "从头播放":
          // if(this.isShowTimeEdit){
          //   this.$emit('changPlayType','playFromBeginning')
          // }else{
            this.playFromBeginning();
          // }
          break;
        case "选择播放":
          // if(this.isShowTimeEdit){
          //   this.$emit('changPlayType','playFromSelect')
          // }else{
            this.playFromSelect();
          // }
          break;
        case "范围播放":
          // if(this.isShowTimeEdit){
          //   this.$emit('changPlayType','playFromScope')
          // }else{
            this.playFromScope();
          // }
          break;
        case "停止":
          // if(this.isShowTimeEdit){
          //   this.$emit('changPlayType','stopBtnClick')
          //   if (mapSDK && mapSDK.animationExtension && mapSDK.animationExtension.offAnimation) {
          //     mapSDK.animationExtension.offAnimation();
          //   }
          // }else{
            this.$refs.qtTimeLine.stopBtnClick();
            if (mapSDK && mapSDK.animationExtension && mapSDK.animationExtension.offAnimation) {
              mapSDK.animationExtension.offAnimation();
            }
            this.isTimeLine = false;
          // }
          break;
      }
    },
    //更改播放倍速
    changeSpeed (speed) {
      if(this.isShowTimeEdit){
        this.$emit('changPlaySpeed',speed)
      }else{
        this.$refs.qtTimeLine.changeSpeed(speed);
      }
    },
    //准备播放数据
    readyPlay () {
      if (mapSDK && mapSDK.animationExtension && mapSDK.animationExtension.createAnimation && mapSDK.animationExtension.offAnimation) {
        mapSDK.animationExtension.offAnimation(true);
        mapSDK.animationExtension.createAnimation(this.actionTreeList);
        setTimeout(() => {
          this.$refs.qtTimeLine.initAndBeginRAF();
        }, 0);
      } else {
        console.error('动画数据设置失败')
      }
    },
    playStatusChange (e) {
      this.playStatus = e
      if (this.playStatus === 'pause') {
        Enum.playControlList[5].disabled = false
        this.treeRightMenuList[2][6].disabled = false
      } else {
        Enum.playControlList[5].disabled = true
        this.treeRightMenuList[2][6].disabled = true
      }
    },
    playBtnClick () {
      if (this.playStatus === "stop") {
        this.playFromBeginning();
      } else {
        this.$refs.qtTimeLine.pausePlay();
      }
    },
    //从头播放
    playFromBeginning () {
      getAnimationEndTime(this.http, this.baseUrl, this.chooseMapId, "schame").then(res => {
        if (res.data && res.data.success) {
          this.isTimeLine = true
          let endTime = res.data.result;
          this.startTime = 0;
          this.endTime = endTime + this.startTime;
           this.closeBbox();
          this.readyPlay();
        } else {
          console.error("获取动画结束时间失败")
        }
      }).catch(res => {
        console.error(res);
      })
    },
    //选择播放
    async playFromSelect () {
      if (!this.selectNodeItem) {
        this.$message.warning("请选择播放节点!");
        return
      }
      let startTime = 0
      if (this.selectNodeItem.type === 1) {//获取所选阶段开始时间
        try {
          let res = await getStartAndEndTime(this.http, this.baseUrl, this.selectNodeItem);
          if (res.data.code === 200 && res.data.result) {
            startTime = res.data.result.startTime
          }
        } catch (res) {
          console.error(res)
        }
      }
      getAnimationEndTime(this.http, this.baseUrl, this.chooseMapId, "schame").then(res => {//获取整个行动列表结束时间
        if (res.data && res.data.success) {
          this.isTimeLine = true
          let endTime = res.data.result;
          this.startTime = this.selectNodeItem.type === 1 ? startTime : Number(this.selectNodeItem.props.startTime);
          this.endTime = endTime;
          this.closeBbox();
          this.readyPlay()
        } else {
          console.error("获取动画结束时间失败")
        }
      }).catch(res => {
        console.error(res);
      })
    },
    //范围播放
    playFromScope () {
      if (!this.selectNodeItem) {
        this.$message.warning("请选择播放节点!");
        return
      }
      getStartAndEndTime(this.http, this.baseUrl, this.selectNodeItem).then(res => {
        if (res.data.code === 200 && res.data.result) {
          this.isTimeLine = true
          this.startTime = Number(res.data.result.startTime);
          this.endTime = Number(res.data.result.endTime);
          this.closeBbox();
          this.readyPlay()
        } else {
          console.error(res)
        }
      }).catch(res => {
        console.error(res)
      })
    },
    //获取手动开始时间点
    getHandleStartTimePoints (data) {
      let handleStartTimePoints = []
      for (let i = 0; i < data.length; i++) {
        if (data[i].children && data[i].children.length > 0) {
          handleStartTimePoints = handleStartTimePoints.concat(this.getHandleStartTimePoints(data[i].children))
        }
        if (data[i].props.playControl === 0) {
          data[i].props.startTime && handleStartTimePoints.push(Number(data[i].props.startTime))
        }
      }
      return handleStartTimePoints
    },
    getTime (e) {
      // console.log("getTime" + e);
      this.playTime = e;
      if (mapSDK && mapSDK.animationExtension && mapSDK.animationExtension.onAnimation) {
        mapSDK.animationExtension.onAnimation(e, function (e) {
        })
      } else {
        console.error('更新动画时间失败')
      }
      this.$emit('nowChange',e)
    },
    closeBbox () {
      if (mapSDK && mapSDK._interactionManager && mapSDK._interactionManager.framework && mapSDK._interactionManager.framework.plotExtension && mapSDK._interactionManager.framework.plotExtension._plotEditTool && mapSDK._interactionManager.framework.plotExtension._plotEditTool.plotDraw.deactivate) {
        mapSDK._interactionManager.framework.plotExtension._plotEditTool.plotDraw.deactivate()
      }
      QTMap.mapSDK._selectSet.removeAll()
    },
    handleViewChooseMainBtn (data) {
      switch (data.name) {
        case "屏幕下方展示":
          this.$emit("timeEditShowWidth",'100%')
          this.$emit("timeEditShowHeight",'30%')
          this.$emit("changeIsShowTimeEditTabelType",true)
          break;
        case "半屏展示":
          this.$emit("timeEditShowWidth",'100%')
          this.$emit("timeEditShowHeight",'50%')
          this.$emit("changeIsShowTimeEditTabelType",true)
          break;
        case "左屏展示":
          this.$emit("timeEditShowWidth",'50%')
          this.$emit("timeEditShowHeight",'100%')
          this.$emit("changeIsShowTimeEditTabelType",false)
          break;
      }
    }
  },
  watch: {
    chooseMapId: {
      handler (newValue, oldValue) {
        this.getActionList();
        if (window.mapSDK && window.mapSDK._commandManager) {
          mapSDK._commandManager.on('CommandManagerChanged', (...param) => {
            if (param[2] && param[2].cmd && param[2].cmd._rtti === 'QTCommandRemove') {
              this.getActionList()
            }
          })
        }
      },
      immediate: true
    },
    lonlatFormat: {
      handler (newValue, oldValue) {
        if(newValue === '时间线编辑器'){
          this.$emit('isShowTimeEdit',true)
          this.isShowTimeEdit = true
        }else{
          this.$emit('isShowTimeEdit',false)
          this.isShowTimeEdit = false
        }
      },
    },
    studioDataNum: {
      handler (newValue, oldValue) {
        this.getActionList()
      },
    }
  },
  beforeDestroy(){
      this.$bus.$off('changeCountries',this.changeCountries);
      this.$bus.$off('changePlotTypes',this.changePlotTypes);
      this.$bus.$off('changeStageVOS',this.changeStageVOS);
      this.$bus.$off('changeOrders',this.changeOrders);
  }
}
</script>

<style lang="scss" scoped>
.qtActionPlanEditorWrapper {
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
      i{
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
    left: 50%;
    transform: translateX(-50%);
    bottom: 60px;
    width: 1400px;
  }
  .btnImg {
    width: 18px;
    height: 18px;
    margin-right: 6px;
  }
  .nodeContainer {
    display: grid;
    grid-gap: 10px;
    align-items: center;
    grid-template-columns: auto 1fr 1fr;
    .btn {
      height: 30px;
      border: 1px solid #4d4d4d;
      background: #e6e6e6;
      border-radius: 6px;
      cursor: pointer;
      user-select: none;
      display: flex;
      justify-content: center;
      align-items: center;
    }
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
  .editChooseMain{
    width: 100%;
    padding-top: 10px;
    display: flex;
    .viewChooseMain{
      width: 50%;
      margin-left: calc(50% - 114px);
      display: flex;
      .viewChooseMainTitle{
        // font-size: 14px;
      }
      .viewChooseMainBtnList{
        display: flex;
        .viewChooseMainBtn{
          width: 20px;
          height: 20px;
          border: 1px solid #000;
          margin-left: 10px;
          cursor: pointer;
          box-sizing: border-box;
        }
      }
    }
  }
  .actionListContainer {
    flex: 1;
    display: flex;
    flex-direction: column;
    margin-top: 10px;
    .actionListTree {
      background: #fff;
      border: 1px solid #a8a8a8;
      flex: 1;
      overflow-y: auto;
      &::-webkit-scrollbar {
        background-color: #e5e5e5;
        width: 8px;
      }
      &::-webkit-scrollbar-thumb {
        background: #999999;
      }
    }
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

  .actionPopup {
    position: absolute;
    top: 10px;
    left: 420px;
  }
  .stageSet {
    position: absolute;
    left: 420px;
    top: 10px;
  }

  .audioSet {
    position: absolute;
    top: 282px;
    left: 420px;
  }
}
</style>