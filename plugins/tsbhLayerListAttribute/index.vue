<template>
  <div class="tsbhLayerListAttribute">
    <div class="layerAttributeHeader">
      <div class="layerAttributeTitle">
        图层组属性
      </div>
      <div class="layerAttributeControl">
        <div class="layerAttributeControlClose">

        </div>
      </div>
    </div>
    <div class="layerAttributeContainer">
      <tsbhCheckbox label="显示"
                    v-model="isShow" />
      <div class="layerAttributeContainerItem">
        <div class="layerAttributeContainerItemTitle">
          透明度
        </div>
        <div class="layerAttributeContainerItemRow">
          <tsbhNumberInput label="图层整体透明度"
                           class="layerTransparency"
                           ref="layerTransparency"
                           v-model="layerTransparency" />
          <div class="layerTransparencyReduce"
               @click="changeLayerTransparency(false)">
            <tsbhButtonAllow :rotateDeg="90" />
          </div>
          <tsbhSlider class="layerTransparencySlider"
                      v-model="layerTransparency" />
          <div class="layerTransparencyAdd"
               @click="changeLayerTransparency(true)">
            <tsbhButtonAllow :rotateDeg="270" />
          </div>
        </div>

      </div>

      <div class="layerAttributeContainerItem">
        <div class="layerAttributeContainerItemTitle">
          可见范围
        </div>
        <div class="layerAttributeContainerItemRow">
          <tsbhSelect class="layerAttributeMaxzoom"
                      :selectList="layerAttributeMaxzoomSelectList"
                      type="maxZoom"
                      v-model="maxZoom"
                      @change="maxZoomChange"
                      label="最大可见层级" />
          <tsbhSelect class="layerAttributeMinzoom"
                      :selectList="layerAttributeMinzoomSelectList"
                      type="minZoom"
                      v-model="minZoom"
                      @change="minZoomChange"
                      label="最小可见层级" />
        </div>
      </div>

      <div class="layerAttributeContainerItem">
        <div class="layerAttributeContainerItemTitle">
          注记显示
        </div>
        <div class="layerAttributeContainerItemRow">
          <tsbhCheckbox class="isShowLabel"
                        label="显示"
                        v-model="isShowLabel" />
          <tsbhCheckbox class="uniformStyle"
                        label="统一注记样式"
                        v-model="uniformStyle" />
        </div>
        <div class="layerAttributeContainerItemRow">
          <tsbhSelect class="layerAttributeFontSize"
                      :selectList="layerAttributeFontSizeSelectList"
                      :disabled="!isShowLabel"
                      type="fontSize"
                      v-model="layerAttributeFontSize"
                      label="字号" />

          <span :style="!isShowLabel ? 'color:#c0c4cc;cursor: not-allowed;' : ''">
            字色
          </span>
          <qtColorEdit :http="http" :baseUrl="baseUrl" class="fontColor"
                        :colorPicker="true"
                        :disabled="!isShowLabel"
                        v-model="labelTextColor" />
          <tsbhSelect class="strokeWidth"
                      :selectList="strokeWidthSelectList"
                      :disabled="!isShowLabel"
                      type="strokeWidth"
                      v-model="layerAttributeStrokeWidth"
                      label="描边" />
          <qtColorEdit :http="http" :baseUrl="baseUrl" class="strokeColor"
                        :colorPicker="true"
                        :disabled="!isShowLabel"
                        v-model="labelStrokeColor" />
        </div>
      </div>

      <div class="layerAttributeContainerItem">
        <div class="layerAttributeContainerItemTitle">
          注记可见范围
        </div>
        <div class="layerAttributeContainerItemRow">
          <tsbhCheckbox class="isSync"
                        label="可见范围与标号一致"
                        @change="isSyncChange"
                        v-model="isSync" />
        </div>

        <div class="layerAttributeContainerItemRow">
          <tsbhSelect class="layerAttributeMaxzoom"
                      :selectList="layerAttributeMaxzoomSelectList"
                      :disabled="isSync"
                      type="maxZoom"
                      v-model="labelMaxZoom"
                      @change="labelMaxZoomChange"
                      label="最大可见层级" />
          <tsbhSelect class="layerAttributeMinzoom"
                      :selectList="layerAttributeMinzoomSelectList"
                      :disabled="isSync"
                      type="minZoom"
                      v-model="labelMinZoom"
                      @change="labelMinZoomChange"
                      label="最小可见层级" />
        </div>
      </div>

    </div>
    <div class="layerAttributeControlBtns">
      <div class="layerAttributeControlBtn"
           @click="confirmClick">
        确定
      </div>
      <div class="layerAttributeControlBtn"
           @click="cancelClick">
        取消
      </div>
    </div>
  </div>
</template>

<script>

export default {
  name: 'tsbhLayerListAttribute',
  props: {
    defaultAttribute: {
      type: Object,
      default: () => {
        return {}
      }
    },
    http: {
      type: Function,
      default: () => {
        return function () {};
      },
    },
    baseUrl: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  data () {
    return {
      isShow: true,
      layerTransparency: 100,
      maxZoom: '无上限',
      minZoom: '无下限',
      labelMaxZoom: '无上限',
      labelMinZoom: '无下限',
      isShowLabel: true,
      uniformStyle: true,
      layerAttributeFontSize: '五号',
      layerAttributeStrokeWidth: '2',
      isSync: true,
      labelTextColor: 'rgb(0,255,0)',
      labelStrokeColor: 'rgb(0,255,0)',
      layerAttributeMaxzoomSelectList: [],
      layerAttributeMinzoomSelectList: [],
      layerAttributeFontSizeSelectList: [],
      strokeWidthSelectList: [],
      layerAttributeMaxzoomSelectList: [],
      layerAttributeMinzoomSelectList: [],
    }
  },
  created () {
    for (let i in this.defaultAttribute) {
      this[i] = this.defaultAttribute[i]
    }
  },
  methods: {
    confirmClick () {
      this.$emit('layersAttributeEventListener', {
        type: 'confirmClick',
        val: {
          isShow: this.isShow,
          layerTransparency: this.layerTransparency,
          maxZoom: this.maxZoom,
          minZoom: this.minZoom,
          isShowLabel: this.isShowLabel,
          uniformStyle: this.uniformStyle,
          layerAttributeFontSize: this.layerAttributeFontSize,
          labelTextColor: this.labelTextColor,
          layerAttributeStrokeWidth: this.layerAttributeStrokeWidth,
          labelStrokeColor: this.labelStrokeColor,
          isSync: this.isSync,
          labelMaxZoom: this.labelMaxZoom,
          labelMinZoom: this.labelMinZoom,
        }
      })
    },
    cancelClick () {
      this.$emit('layersAttributeEventListener', {
        type: 'cancelClick'
      })
    },
    // 以下为“可见范围与标号一致”的同步事件
    isSyncChange (val) {
      if (val) {
        this.labelMinZoom = this.minZoom
        this.labelMaxZoom = this.maxZoom
      }
    },
    maxZoomChange (val) {
      if (this.isSync) this.labelMaxZoom = val
    },
    minZoomChange (val) {
      if (this.isSync) this.labelMinZoom = val
    },
    labelMaxZoomChange (val) {
      if (this.isSync) this.maxZoom = val
    },
    labelMinZoomChange (val) {
      if (this.isSync) this.minZoom = val
    },
    changeLayerTransparency (flag) {
      if (flag) {
        this.$refs.layerTransparency.numberInputAddClick()
      } else {
        this.$refs.layerTransparency.numberInputReduceClick()
      }
    },
  }
}
</script>

<style lang="scss" scoped>
* {
  box-sizing: border-box;
}
.tsbhLayerListAttribute {
  width: 440px;
  background: #f3f3f3;
  border: solid 1px #0d5da4;
  .layerAttributeHeader {
    height: 34px;
    width: 100%;
    background: #0d5da4;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 10px 0 16px;
    .layerAttributeTitle {
      font-size: 20px;
      font-weight: bold;
      color: #f9fff2;
    }
  }
  .layerAttributeContainer {
    width: 100%;
    padding: 20px 10px 0 10px;
    .layerAttributeContainerItem {
      border: solid 1px #737373;
      margin-top: 12px;
      position: relative;
      padding: 8px 20px 18px 20px;
      .layerAttributeContainerItemTitle {
        position: absolute;
        left: 10px;
        top: -10px;
        font-size: 15px;
        padding: 0 6px;
        background: #f3f3f3;
      }
      .layerAttributeContainerItemRow {
        display: flex;
        margin-top: 10px;
        align-items: center;
        .layerTransparency {
          width: 172px;
          height: 28px;
        }
        .layerTransparencyAdd,
        .layerTransparencyReduce {
          width: 28px;
          height: 28px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #e6e6e6;
          border: solid 2px #747474;
          cursor: pointer;
          user-select: none;
        }
        .layerTransparencyAdd {
          margin-left: 6px;
        }
        .layerTransparencyReduce {
          margin-left: 6px;
        }
        .layerTransparencySlider {
          width: 130px;
          margin-right: 6px;
        }
        .layerAttributeMaxzoom {
          width: 178px;
          margin-right: 20px;
        }
        .layerAttributeMinzoom {
          width: 178px;
        }
        .layerAttributeFontSize {
          width: 124px;
          margin-right: 12px;
        }
        .fontColor {
          width: 28px;
          height: 28px;
          margin-left: 6px;
          margin-right: 16px;
        }
        .strokeWidth {
          width: 124px;
          margin-right: 4px;
        }
        .strokeColor {
          width: 28px;
          height: 28px;
        }
        .isShowLabel {
          width: 110px;
        }
      }
    }
  }
  .layerAttributeControlBtns {
    padding: 6px 0;
    width: 100%;
    display: flex;
    margin-bottom: 6px;
    justify-content: center;
    .layerAttributeControlBtn {
      font-size: 15px;
      border: solid 1px #8f8f8f;
      padding: 4px 20px;
      background: #e6e6e6;
      border-radius: 4px;
      cursor: pointer;
      user-select: none;
      &:first-child {
        margin-right: 10px;
      }
    }
  }
}
</style>