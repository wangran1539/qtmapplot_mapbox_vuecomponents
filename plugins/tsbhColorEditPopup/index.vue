<template>
  <div class="tsbhColorEditPopup">
    <!-- 标题 -->
    <div class="tsbhColorEditPopupTitle">
      颜色编辑
    </div>
    <!-- 内容 -->
    <div class="tsbhColorEditPopupContainer">
      <!-- 左侧内容 -->
      <div class="tsbhColorEditPopupContainerLeft">
        <div class="tsbhColorEditPopupThemeColor">
          <div class="tsbhColorEditPopupThemeColorTitle">
            主题颜色
          </div>
          <div class="tsbhColorEditPopupThemeColorContainer">
            <div class="themeColorCol"
                 v-for="(item,index) in themeColorList"
                 :key="index">
              <div class="themeColorItem"
                   v-for="(colorItem,colorIndex) in item"
                   :key="colorIndex"
                   :style="`background:${colorItem}`"
                   @click="currentColor = colorItem">
              </div>
            </div>
          </div>
        </div>

        <div class="tsbhColorEditPopupLatelyColor">
          <div class="tsbhColorEditPopupLatelyColorTitle">
            最近使用的颜色
          </div>
          <div class="tsbhColorEditPopupLatelyColorContainer">
            <div class="tsbhColorEditPopupLatelyColorItem"
                 :style="`background:${latelyColorList[index-1] || '#fff'}`"
                 v-for="index in 10"
                 :key="index"
                 @click="currentColor = latelyColorList[index-1] || currentColor">

            </div>
          </div>
        </div>

        <div class="tsbhColorEditPopupCustomColor">
          <div class="tsbhColorEditPopupCustomColorTitle">
            自定义颜色
          </div>
          <div class="tsbhColorEditPopupCustomContainer">
            <div class="tsbhColorEditPopupCustomColorList">
              <div :class="{tsbhColorEditPopupCustomColorItem:true,tsbhColorEditPopupCustomColorItemSelect:index-1 === customColorSelect}"
                   :style="`background:${customColorList[index-1] || '#fff'};`"
                   v-for="index in 8"
                   :key="index"
                   @click="tsbhColorEditPopupCustomColorItemClick(index-1)">

              </div>
              <div class="tsbhColorEditPopupCustomColorBtn"
                   @click="addCustomColor">
                添加
              </div>
            </div>
            <div class="tsbhColorEditPopupCustomColorList">
              <div :class="{tsbhColorEditPopupCustomColorItem:true,tsbhColorEditPopupCustomColorItemSelect:index+7 === customColorSelect}"
                   :style="`background:${customColorList[index+7] || '#fff'};`"
                   v-for="index in 8"
                   :key="index"
                   @click="tsbhColorEditPopupCustomColorItemClick(index+7)">
              </div>
              <div class="tsbhColorEditPopupCustomColorBtn"
                   @click="removeCustomColor">
                删除
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- 右侧内容 -->
      <div class="tsbhColorEditPopupContainerRight">
        <tsbhColorPicker class="tsbhColorEditPopupColorPicker"
                         @input="currentColorChange"
                         v-model="currentColor" />
        <div class="tsbhColorEditPopupColorControl">
          <div class="tsbhColorEditPopupColorControlLeft">
            <div class="tsbhColorEditPopupColorControlRgbItem">
              <tsbhSlider class="tsbhColorEditPopupColorControlRgbItemSlider"
                          v-model="currentRgb[0]"
                          maxNum='255'
                          minNum='0'
                          @sliderChange="currentRgbSliderChange"
                          label="红" />
              <tsbhNumberInput class="tsbhColorEditPopupColorControlRgbItemNumberInput"
                               :maxNum='255'
                               @input="currentRgbSliderChange"
                               v-model="currentRgb[0]" />
            </div>
            <div class="tsbhColorEditPopupColorControlRgbItem">
              <tsbhSlider class="tsbhColorEditPopupColorControlRgbItemSlider"
                          v-model="currentRgb[1]"
                          maxNum='255'
                          minNum='0'
                          @sliderChange="currentRgbSliderChange"
                          label="绿" />
              <tsbhNumberInput class="tsbhColorEditPopupColorControlRgbItemNumberInput"
                               :maxNum='255'
                               @input="currentRgbSliderChange"
                               v-model="currentRgb[1]" />
            </div>
            <div class="tsbhColorEditPopupColorControlRgbItem">
              <tsbhSlider class="tsbhColorEditPopupColorControlRgbItemSlider"
                          v-model="currentRgb[2]"
                          maxNum='255'
                          minNum='0'
                          @sliderChange="currentRgbSliderChange"
                          label="蓝" />
              <tsbhNumberInput class="tsbhColorEditPopupColorControlRgbItemNumberInput"
                               :maxNum='255'
                               @input="currentRgbSliderChange"
                               v-model="currentRgb[2]" />
            </div>
          </div>
          <div class="tsbhColorEditPopupColorControlRight">
            <input type="text"
                   v-model="currentColorText"
                   :style="`background:${currentColor};color:${getRgbLight() >= 50 ? '#000' : '#fff'}`"
                   @input="currentColorTextChange"
                   spellcheck='false'
                   class="tsbhColorEditPopupColorControlHex">
            <!-- <div class="tsbhColorEditPopupColorControlPickColor">
              <span class="tsbhColorEditPopupColorControlPickColorSvg"
                    v-html="svgConfig.suction"></span>
              拾取颜色
            </div> -->
          </div>
        </div>
      </div>
    </div>
    <!-- 操作区 -->
    <div class="tsbhColorEditPopupBtns">
      <div class="tsbhColorEditPopupBtn"
           @click="saveClick">
        确定
      </div>
      <div class="tsbhColorEditPopupBtn"
           @click="cancelClick">
        取消
      </div>
    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {
  name: 'tsbhColorEditPopup',
  props: {
    latelyColorList: {
      type: Array,
      default: () => {
        return []
      }
    },
    customColorList: {
      type: Array,
      default: () => {
        return []
      }
    },
    defaultColor: {
      type: String,
      default: () => {
        return '#409EFF'
      }
    }
  },
  data () {
    return {
      svgConfig,
      customColorSelect: '',
      currentColor: '',
      currentColorText: '',
      currentRgb: [64, 158, 255],
      themeColorList: [
        ['#d60003', '#f8beb6', '#ff736b', '#ff2223', '#a90203', '#6f0108'],
        ['#be06a3', '#febbf0', '#fb6ddd', '#ff13d6', '#b20095', '#6a015f'],
        ['#c87f00', '#fedeb8', '#fdc666', '#ffa20f', '#ae6600', '#6e4306'],
        ['#0002d4', '#b6beea', '#6f72ff', '#2f2bff', '#0000bf', '#03026e'],
        ['#0070c4', '#b5dffe', '#6abffe', '#129eff', '#005dad', '#003973'],
        ['#538138', '#d7ebc6', '#acd495', '#6ebf41', '#446b2c', '#2e4721'],
        ['#6200f3', '#dac3f8', '#b47ff8', '#842cfa', '#4603ab', '#37008a'],
        ['#827601', '#f9f6ae', '#fff460', '#d0c008', '#645904', '#454306'],
        ['#ffffff', '#f1f1f1', '#d8d8d8', '#bfbfbf', '#a5a5a5', '#7f7f7f'],
        ['#010101', '#807e7f', '#595758', '#404040', '#272727', '#0e0e0e'],
      ],
    }
  },
  mounted () {
    this.currentColor = this.defaultColor
  },
  methods: {
    saveClick () {
      this.$emit('confirmEvent', {
        currentColor: this.currentColor,
        customColorList: this.customColorList,
      })
    },
    cancelClick () {
      this.$emit('cancelEvent', {
        currentColor: this.currentColor,
        customColorList: this.customColorList,
      })
    },
    addCustomColor () {
      this.customColorList.unshift(this.currentColor)
    },
    removeCustomColor () {
      if (this.customColorSelect !== '') {
        this.customColorList.splice(this.customColorSelect, 1)
        this.customColorSelect = ''
      }
    },
    tsbhColorEditPopupCustomColorItemClick (index) {
      if (this.customColorList[index]) {
        this.currentColor = this.customColorList[index]
        if (index === this.customColorSelect) {
          this.customColorSelect = ''
        } else {
          this.customColorSelect = index
        }
      } else {
        this.customColorSelect = ''
      }
    },
    getRgbLight () {//根据rgb获取亮度
      return 0.5 * (Math.max(...this.currentRgb) + Math.min(...this.currentRgb)) / 255 * 100
    },
    currentRgbSliderChange () {//当前颜色rgb改变
      this.currentColor = this.rgb2hex(`rgb(${this.currentRgb.join(',')})`)
      this.currentColorText = this.rgb2hex(`rgb(${this.currentRgb.join(',')})`)
    },
    currentColorTextChange (val) {//当前颜色文本改变时需要同步颜色
      this.currentColorText = val.target.value.toUpperCase()
      let reg = /^#[0-9a-fA-F]{6}$/
      if (reg.test(this.currentColorText)) {
        this.currentColor = this.currentColorText
        this.currentRgb = this.hex2rgb(this.currentColor)
      }
    },
    currentColorChange () {
      this.currentColorText = this.currentColor
      this.currentRgb = this.hex2rgb(this.currentColor)
    },
    rgb2hex (sRGB) {//rgb转十六进制
      let reg = /^(RGB|rgb)\((\d+),\s*(\d+),\s*(\d+)\)$/
      if (!reg.test(sRGB)) return sRGB
      let rgbArr = sRGB.replace(reg, '$2,$3,$4').split(',')
      let resultRgbArr = rgbArr.map(item => {
        if (+item > 16) return (+item).toString(16)
        return '0' + (+item).toString(16)
      })
      return '#' + resultRgbArr.join('')
    },
    hex2rgb (hex) {
      return [parseInt('0x' + hex.slice(1, 3)), parseInt('0x' + hex.slice(3, 5)), parseInt('0x' + hex.slice(5, 7))]
    }
  }
}
</script>

<style lang="scss" scoped>
.tsbhColorEditPopup {
  width: 600px;
  background: #f3f3f3;
  border: solid 1px #0d5da4;
  .tsbhColorEditPopupTitle {
    height: 34px;
    background: #0d5da4;
    color: #fff;
    font-weight: bold;
    font-size: 20px;
    padding-left: 6px;
    display: flex;
    align-items: center;
  }
  .tsbhColorEditPopupContainer {
    padding-top: 6px;
    padding-left: 6px;
    display: flex;
    .tsbhColorEditPopupContainerLeft {
      width: 260px;
      margin-right: 22px;
      .tsbhColorEditPopupThemeColor {
        margin-bottom: 18px;
        .tsbhColorEditPopupThemeColorTitle {
          font-size: 15px;
          text-align: center;
          margin-bottom: 5px;
        }
        .tsbhColorEditPopupThemeColorContainer {
          display: flex;
          justify-content: space-between;
          .themeColorCol {
            .themeColorItem {
              width: 18px;
              height: 18px;
              border: solid 1px #8f8f8f;
              border-bottom-width: 0;
              cursor: pointer;
              &:first-child {
                margin-bottom: 3px;
                border-bottom-width: 1px;
              }
              &:last-child {
                border-bottom-width: 1px;
              }
            }
          }
        }
      }
      .tsbhColorEditPopupLatelyColor {
        margin-bottom: 14px;
        .tsbhColorEditPopupLatelyColorTitle {
          font-size: 15px;
          text-align: center;
          margin-bottom: 5px;
        }
        .tsbhColorEditPopupLatelyColorContainer {
          display: flex;
          justify-content: space-between;
          .tsbhColorEditPopupLatelyColorItem {
            width: 18px;
            height: 18px;
            border: solid 1px #8f8f8f;
            cursor: pointer;
          }
        }
      }
      .tsbhColorEditPopupCustomColor {
        margin-bottom: 14px;
        .tsbhColorEditPopupCustomColorTitle {
          font-size: 15px;
          text-align: center;
          margin-bottom: 5px;
        }
        .tsbhColorEditPopupCustomContainer {
          .tsbhColorEditPopupCustomColorList {
            display: flex;
            justify-content: space-between;
            margin-bottom: 6px;
            .tsbhColorEditPopupCustomColorItem {
              width: 20px;
              height: 20px;
              border: solid 1px #8f8f8f;
              cursor: pointer;
              box-sizing: border-box;
            }
            .tsbhColorEditPopupCustomColorItemSelect {
              border: solid 2px #c00002;
            }
            .tsbhColorEditPopupCustomColorBtn {
              height: 18px;
              border: solid 1px #8f8f8f;
              cursor: pointer;
              font-size: 14px;
              width: 45px;
              text-align: center;
              background: #e1e1e1;
            }
          }
        }
      }
    }
    .tsbhColorEditPopupContainerRight {
      margin-right: 24px;
      .tsbhColorEditPopupColorPicker {
        width: 280px;
        height: 190px;
        margin-top: 4px;
        margin-bottom: 16px;
      }
      .tsbhColorEditPopupColorControl {
        display: flex;
        .tsbhColorEditPopupColorControlLeft {
          margin-right: 6px;
          .tsbhColorEditPopupColorControlRgbItem {
            display: flex;
            margin-bottom: 6px;
            .tsbhColorEditPopupColorControlRgbItemSlider {
              width: 82px;
              margin-right: 12px;
            }
            .tsbhColorEditPopupColorControlRgbItemNumberInput {
              width: 70px;
              height: 24px;
            }
          }
        }
        .tsbhColorEditPopupColorControlRight {
          .tsbhColorEditPopupColorControlHex,
          .tsbhColorEditPopupColorControlPickColor {
            height: 38px;
            width: 112px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 16px;
            box-sizing: border-box;
          }
          .tsbhColorEditPopupColorControlHex {
            border: solid 1px #747474;
            margin-bottom: 8px;
            border-radius: 0;
            outline: none;
            padding-left: 8px;
          }
          .tsbhColorEditPopupColorControlPickColor {
            background: #e7e6e0;
            border: solid 1px #000;
            cursor: pointer;
            user-select: none;
            .tsbhColorEditPopupColorControlPickColorSvg {
              width: 26px;
              height: 26px;
              margin-right: 6px;
            }
          }
        }
      }
    }
  }
  .tsbhColorEditPopupBtns {
    display: flex;
    margin-bottom: 6px;
    justify-content: center;
    .tsbhColorEditPopupBtn {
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