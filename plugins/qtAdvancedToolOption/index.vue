<template>
  <div class="qtAdvancedToolOption">
    <div class="qtLocationPlot">
      <div class="qtLocationPlotTitle">定位标绘</div>
      <div class="qtLocationPlotLayout">
        <div class="qtPlaceLocation">
          <div class="qtPlaceLocationBtn">
            <span class="qtPlaceLocationTitle">地名定位</span>
            <qtCheckBox v-model="isAddPlaceLabel"
                        label="在标号上添加地名注记" />
          </div>
          <qtTextInput1 v-model="places"
                        inputPlaceholder="输入一个或多个地名,用顿号或逗号隔开" />
        </div>
        <div class="qtCoordinatesLocation">
          <div class="qtCoordinatesLocationBtn">
            <span>坐标定位</span>
            <div class="lonlatFormat">
              <qtRadio label="经度在前"
                       radioKey="经度在前"
                       v-model="lonlatFormat" />
              <qtRadio label="纬度在前"
                       radioKey="纬度在前"
                       v-model="lonlatFormat" />
            </div>
          </div>
          <qtTextInput1 v-model="coordinates"
                        inputPlaceholder="输入一个或多个坐标的经纬度,用顿号或逗号隔开" />

        </div>
        <div class="locationBtnContainer">
          <div class="btn">
            <span v-html="svgConfig.save"
                  class="btnImg"></span> 定位

          </div>
          <div class="btn">标绘当前标号</div>
        </div>
        <div class="messageTip">
          <span>信息提示:</span><br>
          <span>请在地名或坐标定位输入框中输入定位信息。</span>
        </div>
      </div>

    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
export default {
  components: {},
  name: 'qtAdvancedToolOption',
  props: [],
  data () {
    return {
      svgConfig,
      isAddPlaceLabel: false,
      places: null,
      coordinates: null,
      lonlatFormat: "经度在前"
    }
  },

  methods: {

  },
  mounted () {
  },
  beforeDestroy () {
  }
}
</script>

<style lang="scss" scoped>
.qtAdvancedToolOption {
  padding: 0 8px;
  display: flex;
  flex-direction: column;
  .qtLocationPlot {
    .qtLocationPlotTitle {
      font-size: 15px;
      color: #1b5da4;
      font-weight: bold;
    }
    .qtLocationPlotLayout {
      padding: 16px 10px 4px 30px;
      .qtPlaceLocation {
        .qtPlaceLocationBtn {
          display: flex;
          font-size: 12px;
          justify-content: space-between;
          margin-bottom: 6px;
        }
      }
      .qtCoordinatesLocation {
        margin-top: 8px;
        .qtCoordinatesLocationBtn {
          display: flex;
          font-size: 12px;
          justify-content: space-between;
          margin-bottom: 6px;
          .lonlatFormat {
            display: flex;
            grid-gap: 6px;
          }
        }
      }
      .locationBtnContainer {
        display: flex;
        justify-content: center;
        grid-gap: 40px;
        margin-top: 8px;
        .btn {
          // margin-right: 10px;
          // margin-left: 6px;
          // flex: 1;
          height: 24px;
          border: 1px solid #4d4d4d;
          background: #e6e6e6;
          border-radius: 6px;
          font-size: 12px;
          line-height: 24px;
          cursor: pointer;
          user-select: none;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 0 10px;
          .btnImg {
            font-size: 15px;
            width: 18px;
            height: 18px;
            margin-right: 6px;
          }
        }
      }
      .messageTip {
        border: 1.5px solid #adaaaa;
        margin-top: 8px;
        font-size: 12px;
        color: #cacaca;
        padding: 8px;
      }
    }
  }
}
</style>