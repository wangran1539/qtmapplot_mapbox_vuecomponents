<template>
  <div class="broadcastControl">
    <div v-for="(item,index) in broadcastControlList"
         :key="index"
         :title="item.name">
      <span v-if="(playStatus==='stop'||playStatus==='pause')&&item.name==='播放'"
            @click="playControl(item)"
            class="btnImg"
            v-html="item.icon"></span>
      <span v-if="playStatus==='play'&&item.name==='暂停'"
            @click="playControl(item)"
            class="btnImg"
            v-html="item.icon"></span>
      <span v-if="item.name!=='播放'&&item.name!=='暂停'"
            @click="playControl(item)"
            class="btnImg"
            v-html="item.icon"></span>
    </div>

    <div class="timeLine">
      <qtTimeLine ref="qtTimeLine"
                  @change="getTime"
                  @playStatusChange="playStatusChange"
                  :baseSpeed="1"
                  :PlayFromStart='false'
                  :defaultStartTime="startTime"
                  :defaultEndTime="endTime"
                  :handleStartTimePoints="handleStartTimePoints" />
    </div>

    <div class="qtHorizontalTree"
         v-show="planTreeListVisible">
      <qtHorizontalTree v-model="planTreeList"
                        @selectNodeChange="selectNodeChange"
                        :selectNodeIndex="selectNodeIndex" />
    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import { getPlanTreeList, getAnimationEndTime } from '@p/js/qtSituationBroadcast'
import qtHorizontalTree from "./components/qtHorizontalTree.vue"
export default {
  name: "qtSitumitionPlanBroadcastControl",
  components: {
    qtHorizontalTree
  },
  props: ["http", "baseUrl", "planId"],
  data () {
    return {
      svgConfig,
      broadcastControlList: [
        {
          name: "暂停",
          icon: svgConfig.broadcastControlPause
        },
        {
          name: "播放",
          icon: svgConfig.broadcastControlPlay
        },
        {
          name: "停止",
          icon: svgConfig.broadcastControlPlayStop
        },
        {
          name: "上一阶段",
          icon: svgConfig.broadcastControlPlayPrev
        },
        {
          name: "下一阶段",
          icon: svgConfig.broadcastControlPlayNext
        },
        {
          name: "计划导航列表",
          icon: svgConfig.broadcastControlPlayDetail
        },
        {
          name: "显示",
          icon: svgConfig.broadcastControlPlayCloseEye
        },

      ],
      startTime: 0,
      endTime: 0,
      playStatus: 'stop',
      planTreeList: [],
      planTreeAnimationList: [],
      handleStartTimePoints: [],
      selectNodeIndex: [],//行动列表选择节点index
      planTreeListVisible: false,
      playTime: 0

    }
  },
  methods: {
    playControl (control) {
      switch (control.name) {
        case '播放':
          if (this.playStatus === "stop") {
            this.playFromBeginning();
          } else if (this.playStatus === "pause") {
            this.$refs.qtTimeLine.pausePlay();
          }
          break;
        case '暂停':
          if (this.playStatus === "play") {
            this.$refs.qtTimeLine.pausePlay();
          }
          break;
        case '停止':
          this.$refs.qtTimeLine.stopBtnClick();
          if (mapSDK && mapSDK.animationExtension && mapSDK.animationExtension.offAnimation) {
            mapSDK.animationExtension.offAnimation();
          }
          break;
        case '上一阶段':
          let stage = this.findPlayStage(this.planTreeList, this.playTime, 'pre');
          if (stage) this.$refs.qtTimeLine.setProgessPlay(Number(stage.props.startTime));
          break;
        case '下一阶段':
          let stage1 = this.findPlayStage(this.planTreeList, this.playTime, 'next');
          if (stage1) this.$refs.qtTimeLine.setProgessPlay(Number(stage1.props.startTime));
          break;
        case '计划导航列表':
          this.planTreeListVisible = !this.planTreeListVisible
          break;
        case '显示':
          this.$emit("changeShowEditFace", true);
          this.exitScreen()
          break;
      }
    },
    //退出全屏
    exitScreen () {
      let domElm = document.documentElement;
      if (domElm.exitFullscreen) {
        domElm.exitFullscreen();
      } else if (domElm.mozCancelFullScreen) {//FireFox
        domElm.mozCancelFullScreen()
      } else if (domElm.webkitCancelFullscreen) {//Chorme等
        domElm.webkitCancelFullscreen()
      } else if (domElm.msExitFullscreen) {//IE11
        domElm.msExitFullscreen()
      }
    },
    //获取我的计划下所有方案列表
    getPlanTreeList () {
      getPlanTreeList(this.http, this.baseUrl, this.planId, 0).then(res => {
        if (res.data.code === 200 && res.data.result) {
          this.planTreeList = res.data.result;
          this.handleStartTimePoints = this.getHandleStartTimePoints(this.planTreeList)
        }
      }).catch(res => {
        console.error(res)
      })
      this.getPlanTreeAnimationList();
    },
    //获取我的计划下所有方案列表(带动画)
    getPlanTreeAnimationList () {
      getPlanTreeList(this.http, this.baseUrl, this.planId, 1).then(res => {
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
    //寻找上一阶段 下一阶段
    findPlayStage (planTreeList, time, type) {
      let stageList = planTreeList.reduce((pre, cur) => {
        if (cur.children && cur.children.length > 0) {
          pre = pre.concat(cur.children)
        }
        return pre
      }, []);
      let stageIndex = stageList.findIndex(item => {
        if (item.props.startTime < time && time < item.props.endTime) {
          return true
        } else {
          return false;
        }
      });
      if (stageIndex === -1) return null
      if (type === 'next') {
        if (stageIndex < stageList.length - 1) {
          stageIndex++
        }
      } else if (type === 'pre') {
        if (stageIndex > 0) {
          stageIndex--
        }
      }
      return stageList[stageIndex]
    },
    //准备播放
    readyPlay () {
      if (mapSDK && mapSDK.animationExtension && mapSDK.animationExtension.createAnimation && mapSDK.animationExtension.offAnimation) {
        try {
          mapSDK.animationExtension.offAnimation();
          mapSDK.animationExtension.createAnimation(this.planTreeAnimationList);
        } catch (error) {
          console.error("动画报错!")
        }
        setTimeout(() => {
          this.$refs.qtTimeLine.initAndBeginRAF();
        }, 0);
      } else {
        console.error('动画数据设置失败')
      }
    },
    //从头播放
    playFromBeginning () {
      if (!this.planId) {
        this.$message.warning("请选择我的演播计划!");
        return
      }
      this.closeBbox();
      getAnimationEndTime(this.http, this.baseUrl, this.planId, "plan").then(res => {
        if (res.data && res.data.success && res.data.result) {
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
    getTime (e) {
      // console.log("getTime" + e);
      this.playTime = Number(e);
      if (mapSDK && mapSDK.animationExtension && mapSDK.animationExtension.onAnimation) {
        try {
          mapSDK.animationExtension.onAnimation(e, function (e) {})
        } catch (error) {
          console.error("监听动画报错!")
        }
      } else {
        console.error('更新动画时间失败')
      }
    },
    playStatusChange (e) {
      this.playStatus = e
    },
    closeBbox () {
      if (mapSDK && mapSDK._interactionManager && mapSDK._interactionManager.framework && mapSDK._interactionManager.framework.plotExtension && mapSDK._interactionManager.framework.plotExtension._plotEditTool && mapSDK._interactionManager.framework.plotExtension._plotEditTool.plotDraw.deactivate) {
        mapSDK._interactionManager.framework.plotExtension._plotEditTool.plotDraw.deactivate()
      }
      QTMap.mapSDK._selectSet.removeAll()
    },
    //行动列表节点选择
    selectNodeChange (index, item) {
      this.selectNodeIndex = index;
      this.selectNodeItem = item;
    },
  },
  watch: {
    planId: {
      handler (newValue, oldValue) {
        if (newValue) {
          this.getPlanTreeList()
        }
      },
      immediate: true
    }
  }
}
</script>

<style lang="scss" scoped>
.broadcastControl {
  display: flex;
  grid-gap: 10px;
  .btnImg {
    font-size: 15px;
    width: 40px;
    height: 40px;
    display: block;
    cursor: pointer;
  }
  .timeLine {
    display: none;
  }
  .qtHorizontalTree {
    position: absolute;
    right: 0px;
    bottom: 50px;
  }
}
</style>