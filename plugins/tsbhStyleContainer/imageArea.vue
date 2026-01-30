<template>
  <div class="tsbhStyleContainerimageArea">
    <div class="tsbhStyleContainerimageAreaRow">
      <tsbhUploadInput class="imageAreaUpload"
                       @change="imageAreaChangeEvent" />
    </div>

    <div class="tsbhStyleContainerimageAreaRow">
      <tsbhSelect type='isMirrorFlip'
                  label="镜像"
                  v-model="imageMirrorFlip"
                  @change="imageMirrorFlipChangeEvent"
                  :selectList="imageMirrorFlipSelectList"
                  class="imageMirrorFlip" />
      <tsbhSlider class="imageTransparent"
                  v-model="imageTransparent"
                  label="透明度" />
      <tsbhNumberInput class="imageTransparentInput"
                       unit="%"
                       v-model="imageTransparent" />
    </div>

    <div class="tsbhStyleContainerimageAreaRow">
      <tsbhCheckbox label="自适应"
                    v-model="isAutoSize"
                    @change="isAutoSizeChangeEvent"
                    class="imageAutoSize" />
      <tsbhNumberInput class="imageOffsetX"
                       :disabled="isAutoSize"
                       label="偏移：X"
                       unit="%"
                       v-model="offsetX"
                       @change="offsetXChangeEvent" />
      <tsbhNumberInput class="imageOffsetY"
                       :disabled="isAutoSize"
                       label="Y"
                       unit="%"
                       v-model="offsetY"
                       @change="offsetYChangeEvent" />
    </div>

    <div class="tsbhStyleContainerimageAreaRow">
      <tsbhNumberInput class="imageZoomX"
                       :disabled="isAutoSize"
                       label="缩放：X"
                       unit="%"
                       v-model="zoomX"
                       @change="zoomXChangeEvent" />
      <tsbhNumberInput class="imageZoomY"
                       :disabled="isAutoSize"
                       label="Y"
                       unit="%"
                       v-model="zoomY"
                       @change="zoomYChangeEvent" />
    </div>
  </div>
</template>

<script>
export default {//填充图片
  props: ['defaultAttribute'],
  data () {
    return {
      imageMirrorFlip: '无',
      imageTransparent: 0,
      isAutoSize: true,
      offsetX: 5,
      offsetY: 10,
      zoomX: 100,
      zoomY: 100,
      imageMirrorFlipSelectList: [],
    }
  },
  created () {
    for (let i in this.defaultAttribute) {
      this[i] = this.defaultAttribute[i]
    }
  },
  watch: {
    imageTransparent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'imageArea_imageTransparentChangeEvent',
        val
      })
    },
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
    imageAreaChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'imageArea_imageAreaChangeEvent',
        val
      })
    },
    imageMirrorFlipChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'imageArea_imageMirrorFlipChangeEvent',
        val
      })
    },
    isAutoSizeChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'imageArea_isAutoSizeChangeEvent',
        val
      })
    },
    offsetXChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'imageArea_offsetXChangeEvent',
        val
      })
    },
    offsetYChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'imageArea_offsetYChangeEvent',
        val
      })
    },
    zoomXChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'imageArea_zoomXChangeEvent',
        val
      })
    },
    zoomYChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'imageArea_zoomYChangeEvent',
        val
      })
    },
  }
}
</script>

<style lang="scss" scoped>
.tsbhStyleContainerimageArea {
  padding: 16px 0px 4px 8px;
  .tsbhStyleContainerimageAreaRow {
    display: flex;
    margin-bottom: 4px;
    height: 28px;
    align-items: center;
    .imageAreaUpload {
      width: 332px;
      height: 28px;
    }
    .imageMirrorFlip {
      width: 116px;
      margin-right: 12px;
    }
    .imageTransparent {
      width: 120px;
      margin-right: 10px;
    }
    .imageTransparentInput {
      width: 74px;
      height: 100%;
    }
    .imageAutoSize {
      width: 110px;
    }
    .imageOffsetX {
      width: 126px;
      height: 100%;
      margin-right: 6px;
    }
    .imageOffsetY {
      width: 90px;
      height: 100%;
    }
    .imageZoomX {
      margin-left: 110px;
      width: 126px;
      height: 100%;
      margin-right: 6px;
    }
    .imageZoomY {
      width: 90px;
      height: 100%;
    }
  }
}
</style>