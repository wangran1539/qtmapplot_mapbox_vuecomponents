<template>
  <div class="broadcastControlMenu" ref="broadcastControlMenuRef">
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
    <div class="qtHorizontalTree"
         v-show="planTreeListVisible">
      <qtHorizontalTree v-model="planTreeListClone"
                        @selectNodeChange="selectNodeChange"
                        :selectNodeIndex="selectNodeIndex" />
    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import qtHorizontalTree from "./qtHorizontalTree.vue"
export default {
  name: "qtSitumitionPlanBroadcastControl",
  components: {
    qtHorizontalTree
  },
  props: ["playStatus","planTreeList","playTime"],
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
          name: "上一章节",
          icon: svgConfig.broadcastControlPlayPrev
        },
        {
          name: "下一章节",
          icon: svgConfig.broadcastControlPlayNext
        },
        {
          name: "计划导航列表",
          icon: svgConfig.broadcastControlPlayDetail
        },
      ],
      selectNodeIndex: [],//行动列表选择节点index
      planTreeListVisible: false,
      planTreeListClone:[]
    }
  },
  mounted(){
    this.$nextTick(()=>{
        document.body.appendChild(this.$refs.broadcastControlMenuRef)
    })
  },
  methods: {
    playControl (control) {
      switch (control.name) {
        case '播放':
            this.$parent.playBtnClick();
            break;
        case '暂停':
            this.$parent.playBtnClick();
            break;
        case '停止':
            this.$parent.stopPlay()
            break;
        case '上一章节':
          let section = this.findPlaysection(this.planTreeList, this.playTime, 'pre');
          if (section) this.$parent.$refs.qtTimeLine.setProgessPlay(Number(section.startTime));
          break;
        case '下一章节':
          let section1 = this.findPlaysection(this.planTreeList, this.playTime, 'next');
          if (section1) this.$parent.$refs.qtTimeLine.setProgessPlay(Number(section1.startTime));
          break;
        case '计划导航列表':
          this.planTreeListVisible = !this.planTreeListVisible
          break;
      }
    },
    findPlaysection (planTreeList, time, type) {
      let sectionList = planTreeList.reduce((pre, cur) => {
        if (cur.children && cur.children.length > 0) {
          pre = pre.concat(cur.children)
        }
        return pre
      }, []);
      let sectionIndex = sectionList.findIndex(item => {
        if (item.startTime < time && time < item.endTime) {
          return true
        } else {
          return false;
        }
      });
      
      if (sectionIndex === -1) return null
      if (type === 'next') {
        if (sectionIndex < sectionList.length - 1) {
          sectionIndex++
        }
      } else if (type === 'pre') {
        if (sectionIndex > 0) {
          sectionIndex--
        }
      }
      return sectionList[sectionIndex]
    },
   
    //行动列表节点选择
    selectNodeChange (index, item) {
      this.selectNodeIndex = index;
      this.selectNodeItem = item;
    },
  },
  watch:{
    planTreeList:{
        handler(){
            this.planTreeListClone=this.planTreeList
        },
        immediate:true
    }
  }
}
</script>

<style lang="scss" scoped>
.broadcastControlMenu {
    display: flex;
    grid-gap: 10px;
    position: fixed;
    bottom: 10px;
    left: 10px;
    z-index: 1700;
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