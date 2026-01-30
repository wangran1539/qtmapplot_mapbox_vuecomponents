<template>

  <div class="actionPreviewBtns">
    <div class="mutipleSpeedContainer">
      <span>倍速</span>
      <!-- <select v-model="speed"
              @change="changeSpeed">
        <option v-for="(sitem,index) in multipleSpeedList"
                :key="index"
                :value="sitem.value">{{sitem.label}}</option>
      </select> -->
        <qtSelect class="multipleSpeedSelect"
                  v-model="speed"
                  :selectList="multipleSpeedList" 
                  @change="changeSpeed"/>
    </div>
    <span class="btnImg"
          v-for="(item,index) in getBrodcastControlList()"
          :key="index"
          v-html="item.icon"
          :title="item.name"
          @click="brodcastControlChange(item.name)"></span>
  </div>

</template>

<script>
import svgConfig from '@p/svgConfig'
export default {
  props:['isPlay'],
  components: {

  },
  data () {
    return {
      svgConfig,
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
      brodcastControlChange (control) {
        this.$emit("brodcastControlChange", control)
      }
    }
  },
  methods: {
    getBrodcastControlList(){
      return [
        {
          name: '从头播放',
          icon: svgConfig.qtActionPlanEditorPlayFromBeginning
        },
        {
          name: '选择播放',
          icon: svgConfig.qtActionPlanEditorPlayFromSelect
        },
        {
          name: '暂停',
          icon: this.isPlay ? svgConfig.qtActionPreviewPause : svgConfig.qtActionPreviewPlay
        },
        {
          name: '停止',
          icon: svgConfig.qtActionPlanEditorPlayPause
        },
      ]
    },
    changeSpeed () {
      this.$emit('changeSpeed', this.speed);
    }
  }
}
</script>

<style lang="scss" scoped>
.actionPreviewBtns {
  display: flex;
  grid-gap: 10px;
  .mutipleSpeedContainer {
    display: flex;
    grid-gap: 10px;
    align-items: center;
    .multipleSpeedSelect{
       height: 100%;
    }
  }

  .btnImg {
    width: 30px;
    height: 30px;
    cursor: pointer;
    user-select: none;
  }
}
</style>