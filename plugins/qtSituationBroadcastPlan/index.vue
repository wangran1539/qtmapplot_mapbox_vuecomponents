<template>
  <div class="qtSituationBroadcastPlan">
    <div class="planControlContainer">
      <div class="btn"
           @click="dialogVisible='plan'">
        新建计划
      </div>
      <div class="btn"
           @click="copyPlan">
        另存计划
      </div>
    </div>
    <div class="qtBroadcastPlanName">
      <label for="">我的演播计划</label>
     <qtSelect class="qtBroadcastPlanSelect" v-model="myPlanId" @change="selectPlan()"  :selectList="planList" />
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
                @treeRowMouseDown="treeRowMouseDown"
                @treeRowMouseMove="treeRowMouseMove"
                :isDragging="treeRowMouseDownIndexs" />
      </div>
      <div class="treeRightMenu"
           v-show="isShowTreeRightMenu"
           :style="`top:${treeRightMenu.top}px;left:${treeRightMenu.left}px;`">
        <div v-for="(item,index) in treeRightMenuList[treeRightMenu.listIndex]"
             :key="index"
             @mousedown="treeRightMenuItemClick(item)"
             :class="`treeRightMenuRow${item.type || ''}`">
             <span v-html="item.icon"
                    class="btnImg"></span>
          {{ item.name || ''}}
        </div>
      </div>
      <input class="treeRightMenuHideInput"
             ref="treeRightMenuHideInput"
             @blur="closeMenu"
             @focus="openMenu"
             type="text">
       <div class="schemeControlContainer">
        <div class="btn"
             @click="dialogVisible='scheme'">
          增加态势场景
        </div>
        <!-- <div class="btn"
             @click="deleteScheme">
          删除方案
        </div> -->
      </div>
      </div>
    </div>
    <div class="broadcastControlContainer">
      <span class="broadcastControlheader">播放控制</span>
      <broadcastControl class="broadcastControl"
                        :playTime="playTime"
                        @changeSpeed="changeSpeed"
                        @changeFace="changeFace"
                        @brodcastControlChange="brodcastControlChange" />
    </div>
    <schemeSet class="schemeSet"
               :http="http"
               :baseUrl="baseUrl"
               :planId="myPlanId"
               :schemeData="schemeData"
               v-if="dialogVisible==='scheme'"
               @close="dialogVisible='none';schemeData={}"
               @submit="addSchemeToPlan" />
    <planSet class="planSet"
             v-if="dialogVisible==='plan'"
             @close="dialogVisible='none'"
             @submit="addPlan"
             :http="http"
             :baseUrl="baseUrl"/>

    <div class="timeLine">
      <qtTimeLine v-show="isTimeLine"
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
import qtTree from './components/qtTree.vue'
import broadcastControl from './components/broadcostControl.vue'
import schemeSet from './components/schemeSet.vue'
import planSet from './components/planSet.vue'
import { getPlanList, addEditPlan, copyPlan, addEditSchemeToPlan, getPlanTreeList, deleteSchemeFromPlan, planSchemeDragSort, getAnimationEndTime } from '@p/js/qtSituationBroadcast'
export default {
  name: 'qtSituationBroadcastPlan',
  components: {
    broadcastControl,
    schemeSet,
    planSet,
    qtTree
  },
  props: ['http', 'baseUrl'],
  data () {
    return {
      svgConfig,
      dialogVisible:'none',//none 关闭 plan 计划配置 scheme 方案场景设置
      planList: [],//计划列表（所有计划）
      // myPlan: null,//我的计划
      myPlanId: null,
      planTreeList: [],//计划树列表
      planTreeAnimationList: [],
      handleStartTimePoints: [],
      selectNodeIndex: [],//行动列表选择节点index
      selectNodeItem: null,//行动列表选择节点
      isShowTreeRightMenu: false,//行动列表右键菜单
      treeRightMenu: { top: 100, left: 100, index: [], listIndex: 0 },
      treeRightMenuList: [
        [//方案
          { name: '切换设置...',icon: svgConfig.qtActionPlanEditorCamera },
          { name: '删除' },
        ],
      ],
      // 鼠标落下准备拖拽的下标
      treeRowMouseDownIndexs: [],
      treeRowMouseDownItem: null,
      // 鼠标移动时划过的下标
      treeRowMouseMoveIndexs: [],
      treeRowMouseMoveItem: null,
      schemeData: {},
      startTime: 0,//动画播放开始时间
      endTime: 0,//动画播放结束时间
      isTimeLine: false,
      playTime: new Date(57600000),
      playStatus: 'stop',//播放状态 stop 停止
    }
  },
  created () {
  },
  mounted () {
    this.getPlanList();
  },
  methods: {
    //获取计划列表
    getPlanList () {
      getPlanList(this.http, this.baseUrl).then(res => {
        if (res.data.code === 200 && res.data.result) {
          this.planList = res.data.result?res.data.result.map(item=>{
            item.value=item.id;
            item.label=item.name;
            return item;
          }):[];
        } else {
          console.error(res)
        }
      }).catch(res => {
        console.error(res)
      })
    },
    //添加计划
    addPlan (plan) {
      addEditPlan(this.http, this.baseUrl, plan).then(res => {
        if (res.data.success) {
          this.$message.success("添加计划成功!")
          this.dialogVisible = 'none'
          this.getPlanList()
        } else {
          console.error(res)
        }
      }).catch(res => {
        console.error(res)
      })
    },
    //复制（另存）计划
    copyPlan () {
      if (!this.myPlanId) {
        this.$message.warning("请选择计划!");
        return
      }
      copyPlan(this.http, this.baseUrl, this.myPlanId).then(res => {
        if (res.data.success) {
          this.$message.success("复制计划成功!")
          this.getPlanList()
        } else {
          console.error(res)
        }
      }).catch(res => {
        console.error(res)
      })
    },
    //增加态势行动方案
    addSchemeToPlan (scheme) {
      addEditSchemeToPlan(this.http, this.baseUrl, scheme).then(res => {
        if (res.data.code === 200) {
          this.$message.success("添加态势行动方案成功！");
          this.dialogVisible = 'none';
          this.schemeData = {};
          this.getPlanTreeList();
        } else {
          console.error(res)
        }
      }).catch(res => {
        console, error(res)
      })
    },
    //删除态势行动方案
    deleteSchemeFromPlan (id) {
      deleteSchemeFromPlan(this.http, this.baseUrl, id).then(res => {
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
    // deleteScheme () {
    //   if (this.selectNodeItem && this.selectNodeItem.type === 0 && this.selectNodeItem.props.id) {
    //     this.deleteSchemeFromPlan(this.selectNodeItem.props.id)
    //   }
    // },
    //获取我的计划下所有方案列表
    getPlanTreeList () {
      if (this.myPlanId)
        getPlanTreeList(this.http, this.baseUrl, this.myPlanId, 0).then(res => {
          if (res.data.code === 200 && res.data.result) {
            this.planTreeList = res.data.result;
            this.handleStartTimePoints = this.getHandleStartTimePoints(this.planTreeList)
            this.handleStartTimePoints=[...new Set(this.handleStartTimePoints)]
          }
        }).catch(res => {
          console.error(res)
        })
      this.getPlanTreeAnimationList();
    },
    //获取我的计划下所有方案列表(带动画)
    getPlanTreeAnimationList () {
      getPlanTreeList(this.http, this.baseUrl, this.myPlanId, 1).then(res => {
        if (res.data.code === 200 && res.data.result) {
          let planTreeAnimationList = res.data.result;
          for (let i = 1; i < planTreeAnimationList.length; i++) {
            if (planTreeAnimationList[i].children && planTreeAnimationList[i].children.length > 0) this.dealAnimationData(planTreeAnimationList[i].children, Number(planTreeAnimationList[i].props.startTime))
          }
          this.planTreeAnimationList = planTreeAnimationList;
        }
      }).catch(res => {
        console.error(res)
      })
    },
    //选择计划
    selectPlan () {
      this.$emit("changePlanId", this.myPlanId)
      this.getPlanTreeList();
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
      this.treeRightMenu.listIndex = 0
      this.treeRightMenu.item = item
      this.treeRightMenu.index = index
      this.treeRightMenu.top = e.clientY
      this.treeRightMenu.left = e.clientX
      this.$refs.treeRightMenuHideInput.focus()
    },
    //树结构右键菜单项点击事件
    treeRightMenuItemClick (item) {
      switch (item.name) {
        case '切换设置...':
          this.dialogVisible = 'scheme';
          this.schemeData = this.treeRightMenu.item;
          break
        case '删除':
          this.treeRightMenu.item.props.id && this.deleteSchemeFromPlan(this.treeRightMenu.item.props.id);
          break
      }
    },
    //行动列表双击操作
    itemDbclickmenu (e, item, index) {
      if (item.type === 0) {
        this.dialogVisible = 'scheme';
        this.schemeData = item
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
      document.removeEventListener('mouseup', this.dragOver)
      if (this.treeRowMouseDownItem && this.treeRowMouseMoveItem) {
        let removeIndexs = JSON.parse(JSON.stringify(this.treeRowMouseDownIndexs))
        let addIndexs = JSON.parse(JSON.stringify(this.treeRowMouseMoveIndexs))
        const removeItemIndex = removeIndexs.splice(removeIndexs.length - 1, 1);
        let addItem = this.planTreeList.splice(removeItemIndex[0], 1)
        const addItemIndex = addIndexs.splice(addIndexs.length - 1, 1)
        this.planTreeList.splice(addItemIndex[0], 0, addItem[0]);
        let orderList = this.planTreeList.map(item => item.props);
        planSchemeDragSort(this.http, this.baseUrl, orderList).then(res => {
          if (res.data.code === 200) {
            this.getPlanTreeAnimationList()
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
    closeMenu () {
      this.isShowTreeRightMenu = false
    },
    openMenu () {
      this.isShowTreeRightMenu = true
    },
    hideInputBlur () {
      this.$refs.treeRightMenuHideInput.blur()
    },
    getTime (e) {
      // console.log("getTime" + e);
      this.playTime = new Date(57600000 + Math.round(e))
      if (mapSDK && mapSDK.animationExtension && mapSDK.animationExtension.onAnimation) {
        mapSDK.animationExtension.onAnimation(e, function (e) {
        })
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
    dealAnimationData (data, addTime) {
      for (let i = 0; i < data.length; i++) {
        if (data[i].type !== 2 && data[i].type === 1 && data[i].children && data[i].children.length > 0) {
          this.dealAnimationData(data[i].children, addTime)
        } else if (data[i].type === 2) {
          data[i].props.startTime += addTime
        }
      }
    },
    //准备播放
    readyPlay () {
      if (mapSDK && mapSDK.animationExtension && mapSDK.animationExtension.createAnimation && mapSDK.animationExtension.offAnimation) {
        mapSDK.animationExtension.offAnimation();
        mapSDK.animationExtension.createAnimation(this.planTreeAnimationList);
        setTimeout(() => {
          this.$refs.qtTimeLine.initAndBeginRAF();
        }, 0);
      } else {
        console.error('动画数据设置失败')
      }
    },
     playStatusChange (e) {
      this.playStatus = e
    },
    playBtnClick () {
      if (this.playStatus === "stop") {
        this.playFromBeginning();
      } else {
        this.$refs.qtTimeLine.pausePlay();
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
        case "范围播放":
          this.playFromScope();
          break;
        case "停止":
          this.$refs.qtTimeLine.stopBtnClick();
          if (mapSDK && mapSDK.animationExtension && mapSDK.animationExtension.offAnimation) {
            mapSDK.animationExtension.offAnimation();
          }
          this.isTimeLine = false;
          break;
      }
    },
    //从头播放
    playFromBeginning () {
      if (!this.myPlanId) {
        this.$message.warning("请选择我的演播计划!");
        return
      }
      this.closeBbox();
      getAnimationEndTime(this.http, this.baseUrl, this.myPlanId, "plan").then(res => {
        if (res.data && res.data.success && res.data.result) {
          this.isTimeLine = true
          let endTime = res.data.result;
          this.startTime = 0;
          this.endTime = endTime + this.startTime;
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
      if (!this.myPlanId) {
        this.$message.warning("请选择我的演播计划!");
        return
      }
      this.closeBbox();
      getAnimationEndTime(this.http, this.baseUrl, this.myPlanId, "plan").then(res => {//获取整个计划列表结束时间
        if (res.data && res.data.success && res.data.result) {
          this.isTimeLine = true
          let endTime = res.data.result;
          this.startTime = Number(this.selectNodeItem.props.startTime);
          this.endTime = endTime;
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
      if (!this.myPlanId) {
        this.$message.warning("请选择我的演播计划!");
        return
      }
      if (!this.selectNodeItem) {
        this.$message.warning("请选择播放节点!");
        return
      }
      this.closeBbox();
      this.isTimeLine = true
      this.startTime = Number(this.selectNodeItem.props.startTime);
      this.endTime = Number(this.selectNodeItem.props.endTime);
      this.readyPlay()
    },
    //更改播放倍速
    changeSpeed (speed) {
      this.$refs.qtTimeLine.changeSpeed(speed);
    },
    //全屏
    fullScreen () {
      let domElm = document.documentElement;
      // W3C
      if (domElm.requestFullscreen) {
        domElm.requestFullscreen();
      } else if (domElm.mozRequestFullScreen) {//FireFox
        domElm.mozRequestFullScreen()
      } else if (domElm.webkitRequestFullScreen) {//Chorme等
        domElm.webkitRequestFullScreen()
      } else if (domElm.msRequestFullScreen) {//IE11
        domElm.msRequestFullScreen()
      }
    },
    //界面显隐
    changeFace (visible) {
      if (!visible) {
        this.fullScreen();
      }
      this.$emit("changeShowEditFace", visible);
    },
    closeBbox () {
      if (mapSDK && mapSDK._interactionManager && mapSDK._interactionManager.framework && mapSDK._interactionManager.framework.plotExtension && mapSDK._interactionManager.framework.plotExtension._plotEditTool && mapSDK._interactionManager.framework.plotExtension._plotEditTool.plotDraw.deactivate) {
        mapSDK._interactionManager.framework.plotExtension._plotEditTool.plotDraw.deactivate()
      }
      QTMap.mapSDK._selectSet.removeAll()
    },
  },
  watch: {
  }
}
</script>

<style lang="scss" scoped>
.qtSituationBroadcastPlan {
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
    display: grid;
    align-items: center;
    grid-gap: 10px;
    grid-template-columns: auto 1fr;
    height: 30px;
    padding: 0 10px 0 20px;
    margin-top: 10px;
    .qtBroadcastPlanSelect {
      height: 100%;
      width: 100%;
    }
  }
  .planControlContainer {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    grid-gap: 20px;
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
      // grid-template-columns: 1fr 1fr;
      // grid-gap: 20px;
    }
    .planListTree {
      background: #fff;
      border: 1px solid #a8a8a8;
      flex: 1;
      padding: 4px 0 4px 4px;
    }

    .treeRightMenu {
      position: fixed;
      background: #fff;
      border: solid 1px #7f7f7f;
      padding: 6px;
      z-index: 1;
      display: flex;
      flex-direction: column;
      grid-gap: 10px;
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

  .schemeSet,
  .planSet
   {
    position: absolute;
    top: 10px;
    left: 420px;
  }
}
</style>