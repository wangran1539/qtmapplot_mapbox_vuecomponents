<template>
  <div class="tsbhStyleContainerZoom">
    <div class="tsbhStyleContainerZoomRow">
      <tsbhCheckbox label="随地图缩放"
                    v-model="isZoom"
                    @change="isZoomChangeEvent"
                    class="isZoom" />
      <tsbhNumberInput label="最小"
                       :maxNum="24"
                       :minNum="1"
                       v-model="minZoom"
                       @change="minZoomChangeEvent"
                       class="minZoom" />
      <tsbhNumberInput label="最大"
                       :maxNum="24"
                       :minNum="1"
                       v-model="maxZoom"
                       @change="maxZoomChangeEvent"
                       class="maxZoom" />
    </div>
  </div>
</template>

<script>
export default {//显示层级
  props: ['defaultAttribute'],
  data () {
    return {
      isZoom: true,
      minZoom: 1,
      maxZoom: 20
    }
  },
  created () {
    for (let i in this.defaultAttribute) {
      this[i] = this.defaultAttribute[i]
    }
  },
  methods: {
    setStyleItemAttribute (key, value) {
      this[key] = value
    },
    getStyleAttribute () {
      let styleData = {}
      for (let i in this.$data) {
        if (i !== 'svgConfig') {
          styleData[i] = this.$data[i]
        }
      }
      return styleData
    },
    isZoomChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'showZoom_isZoomChangeEvent',
        val
      })
    },
    minZoomChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'showZoom_minZoomChangeEvent',
        val
      })
    },
    maxZoomChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'showZoom_maxZoomChangeEvent',
        val
      })
    },
  }
}
</script>

<style lang="scss" scoped>
.tsbhStyleContainerZoom {
  padding: 16px 0px 4px 8px;
  .tsbhStyleContainerZoomRow {
    display: flex;
    margin-bottom: 4px;
    height: 28px;
    align-items: center;
    .isZoom {
      width: 124px;
      height: 28px;
    }
    .minZoom {
      width: 90px;
      height: 28px;
      margin-right: 13px;
    }
    .maxZoom {
      width: 90px;
      height: 28px;
    }
  }
}
</style>