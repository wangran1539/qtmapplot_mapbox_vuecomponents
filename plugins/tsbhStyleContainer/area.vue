<template>
  <div class="tsbhStyleContainerArea">
    <div class="tsbhStyleContainerAreaRow">
      <tsbhRadio label="颜色"
                 v-model="areaColorType"
                 radioKey="color"
                 class="areaColor" />
      <qtColorEdit :http="http" :baseUrl="baseUrl" class="areaColorBox"
                    :disabled="areaColorType !== 'color'"
                    @colorBoxClick="areaColorBoxClick"
                    v-model="areaColor"
                    @change="areaColorChangeEvent"
                    :selectCountry="selectCountry"
                    :isColorByCountry="isColorByCountry" />
      <tsbhSlider class="colorTransparent"
                  :disabled="areaColorType !== 'color'"
                  v-model="colorTransparent"
                  label="透明度" />
      <tsbhNumberInput class="colorTransparentInput"
                       :disabled="areaColorType !== 'color'"
                       unit="%"
                       v-model="colorTransparent" />
    </div>

    <div class="tsbhStyleContainerAreaRow">
      <tsbhRadio label="渐变"
                 v-model="areaColorType"
                 radioKey="gradient"
                 class="areaColor" />
      <qtColorEdit :http="http" :baseUrl="baseUrl" class="areaGradientBox"
                    :disabled="areaColorType !== 'gradient'"
                    @colorBoxClick="areaGradientColorBoxClick"
                    v-model="areaGradientColor"
                    @change="areaGradientColorChangeEvent"
                    colorType="gradient"
                    :selectCountry="selectCountry"
                    :isColorByCountry="isColorByCountry" />
    </div>
  </div>
</template>

<script>
export default {//填充
  props: ['selectCountry', 'isColorByCountry', 'defaultAttribute','http','baseUrl'],
  data () {
    return {
      colorTransparent: 0,
      areaColorType: 'color',
      areaColor: 'rgb(255,0,0)',
      areaGradientColor: 'rgb(255,0,0)',
    }
  },
  created () {
    for (let i in this.defaultAttribute) {
      this[i] = this.defaultAttribute[i]
    }
  },
  watch: {
    colorTransparent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'area_areaColorTransparentChangeEvent',
        val
      })
    },
    areaColorType (val) {
      this.$emit('styleCommonEventListener', {
        type: 'area_areaColorTypeChangeEvent',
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
    areaGradientColorBoxClick () {
      this.$emit('styleCommonEventListener', {
        type: 'area_areaGradientColorBoxClick'
      })
    },
    areaColorBoxClick () {
      this.$emit('styleCommonEventListener', {
        type: 'area_areaColorBoxClick'
      })
    },
    areaColorChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'area_areaColorChangeEvent',
        val
      })
    },
    areaGradientColorChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'area_areaGradientColorChangeEvent',
        val
      })
    },
  }
}
</script>

<style lang="scss" scoped>
.tsbhStyleContainerArea {
  padding: 16px 0px 4px 8px;
  .tsbhStyleContainerAreaRow {
    display: flex;
    margin-bottom: 4px;
    height: 28px;
    align-items: center;
    .areaColor {
      width: 52px;
      margin-right: 13px;
    }
    .areaColorBox {
      width: 26px;
      height: 26px;
      margin-right: 34px;
    }
    .colorTransparent {
      width: 120px;
      margin-right: 13px;
    }
    .colorTransparentInput {
      width: 72px;
      height: 28px;
    }
    .areaGradientBox {
      width: 70px;
      height: 26px;
      margin-right: 22px;
    }
  }
}
</style>