<template>

  <div class="broadcastControl">
    <div class="broadcastControlRow gridColumnThree">
      <div class="btn"
           v-for="(item,index) in brodcastControlList"
           :key="index">
        <span class="btnImg"
              @click="brodcastControlChange(item.name)"
              v-html="item.icon"></span>
        <span class="btnName">{{item.name}}</span>
      </div>
    </div>
    <div class="broadcastControlRow gridColumnAutoTwo">
      <label>播放界面</label>
      <qtSelect v-model="isShowEditFace" @change="changeFace" class="broadcastControlSelect" :selectList="interfacelist" />
    </div>
    <div class="broadcastControlRow gridColumnAutoTwo">
      <label>播放时间</label>
      <tsbhTimeInput class="tsbhTimeInput"
                     v-model="playDateTime"
                     :pattern="`{h}:{i}:{s}`"
                     :disabled="true" />
    </div>
    <div class="mutipleSpeedContainer">
      <div class="mutipleSpeed">
        <span>倍速</span>
        <qtSelect v-model="speed" @change="changeSpeed" class="broadcastControlSelect" :selectList="multipleSpeedList" />
      </div>
      <span class="smallbtnImg"
            v-html="svgConfig.qtBroadcastSlower"
            @click="slower"></span>
      <span class="smallbtnImg"
            v-html="svgConfig.qtActionPlanEditorMutipleSpeed"
            @click="oneMutiple"></span>
      <span class="smallbtnImg"
            v-html="svgConfig.qtActionPlanEditorFaster"
            @click="faster"></span>
    </div>

  </div>

</template>

<script>
import svgConfig from '@p/svgConfig'
import pluginsManager from '@p/js/manager'
export default {
  components: {
  },
  props: {
    playTime: {
      type: Number,
      dafault: () => {
        return 0
      }
    }
  },
  data () {
    return {
      svgConfig,
      playDateTime:new Date(57600000),
      isShowEditFace: true,
      interfacelist: [
        {
          label: "显示编辑界面",
          value: true
        },
        {
          label: "隐藏编辑界面",
          value: false
        }
      ],
      brodcastControlList: [
        {
          name: '从头播放',
          icon: svgConfig.qtActionPlanEditorPlayFromBeginning
        },
        {
          name: '选择播放',
          icon: svgConfig.qtActionPlanEditorPlayFromSelect
        },
        {
          name: '停止',
          icon: svgConfig.qtActionPlanEditorPlayPause
        },
      ],
      speed: 1,
      multipleSpeedList: [
        {
          label: `x 0.5`,
          value: 0.5
        },
        {
          label: `x 1`,
          value: 1
        },
        {
          label: `x 2` ,
          value: 2
        },
        {
          label: `x 3`,
          value: 3
        },
        {
          label: `x 4`,
          value: 4
        },
        {
          label: `x 5`,
          value: 5
        },
        {
          label: `x 6`,
          value: 6
        }
      ],

    }
  },
  created() {
    pluginsManager.add(this)
  },
  beforeDestroy(){
    pluginsManager.remove(this)
  },
  methods: {
    brodcastControlChange (control) {
      this.$emit("brodcastControlChange", control)
    },
    changeSpeed () {
      this.$emit('changeSpeed', this.speed);
    },
    slower () {
      if (this.speed >= 2) {
        this.speed = this.speed - 1
        this.changeSpeed()
      }
    },
    faster () {
      if (this.speed <= 5) {
        this.speed = this.speed + 1
        this.changeSpeed()
      }
    },
    oneMutiple () {
        this.speed = 1
        this.changeSpeed() 
    },
    changeFace (val,notControlPanel) {
      this.isShowEditFace=val
      this.$emit('changeShowEditFace', this.isShowEditFace);
      if(!notControlPanel){
        if(!this.isShowEditFace){
          this.hidePanel()
        }else{
          this.showPanel()
        }
      }
    },
    hidePanel(){
      if(qtPluginsManager.refs.qtMapToolBar)qtPluginsManager.refs.qtMapToolBar.hidePanel()
    },
    showPanel(){
      if(qtPluginsManager.refs.qtMapToolBar)qtPluginsManager.refs.qtMapToolBar.showPanel({keyCode:27})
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

  },
  watch:{
    playTime(e){
      this.playDateTime=new Date(57600000 + Math.round(e))
    }
  }
}
</script>

<style lang="scss" scoped>
.broadcastControl {
  display: flex;
  flex-direction: column;
  grid-gap: 10px;
  .tsbhTimeInput {
    height: 100%;
  }

  .broadcastControlRow {
  }
  .broadcastControlSelect{
    height: 100%;
    width: 100%;
  }
  .gridColumnAutoTwo {
    display: grid;
    grid-template-columns: auto 1fr;
    grid-gap: 10px;
    align-items: center;
    height: 30px;
  }
  .gridColumnThree {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr ;
    grid-gap: 10px;
  }
  .gridColumnAutoFour {
    display: grid;
    grid-template-columns: auto 1fr 1fr 1fr;
    grid-gap: 10px;
  }
  .mutipleSpeedContainer {
    display: flex;
    grid-gap: 10px;
    align-items: center;
    height: 30px;
    .mutipleSpeed{      
    display: grid;
    grid-template-columns: auto 1fr;
    grid-gap: 10px;
    height: 100%;
    align-items: center;
    flex: 1;
    }
  }
  .btn {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
     user-select: none;
    cursor: pointer;
    .btnImg {
      width: 40px;
      height: 40px;
      margin-right: 6px;
      display: block;
    }
    .btnName {
      color: #9f9f9f;
      font-weight: 600;
      font-size: 15px;
    }
  }
  .smallbtnImg {
    width: 30px;
    height: 30px;
    display: block;
    user-select: none;
    cursor: pointer;
  }
}
</style>