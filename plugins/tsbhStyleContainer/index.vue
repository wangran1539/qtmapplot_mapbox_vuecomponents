<template>
  <div class="tsbhStyleContainer">
    <div class="tsbhStyleContainerControl">
      <div class="tsbhStyleContainerControlItem">
        <div class="tsbhStyleSuction"
             @click="suctionStyleClick">
          <span class="tsbhStyleSuctionSvg"
                v-html="svgConfig.suction"></span>
          吸取样式
        </div>
        <tsbhCheckbox label="按国家配色"
                      v-model="isColorByCountry"
                      @change="isColorByCountryChangeEvent"
                      class="tsbhStyleContainerControlCheckItem" />
      </div>
      <div class="tsbhStyleContainerControlItem">
        <tsbhCheckbox label="边线"
                      v-model="isShowLine"
                      v-if="styleCommonAttribute.controlList.includes('边线')"
                      class="tsbhStyleContainerControlCheckItem" />
        <tsbhCheckbox label="填充"
                      v-model="isShowArea"
                      v-if="styleCommonAttribute.controlList.includes('填充')"
                      class="tsbhStyleContainerControlCheckItem" />
        <tsbhCheckbox label="文字"
                      v-model="isShowText"
                      v-if="styleCommonAttribute.controlList.includes('文字')"
                      class="tsbhStyleContainerControlCheckItem" />
        <tsbhCheckbox label="注记"
                      v-model="isShowNotes"
                      v-if="styleCommonAttribute.controlList.includes('注记')"
                      class="tsbhStyleContainerControlCheckItem" />
      </div>
    </div>

    <div class="tsbhStyleContainerScroll">
      <div class="tsbhStyleTitle"
           v-if="styleDefaultItemAttribute.styleTitleList && styleDefaultItemAttribute.styleTitleList.includes('边线与填色')"
           v-show="isShowLine || isShowArea">
        边线与填色
      </div>
      <div class="tsbhStyleContainerItem"
           v-if="styleDefaultItemAttribute.lineAttribute"
           v-show="isShowLine">
        <div class="tsbhStyleContainerItemTitle">
          边线
        </div>
        <tsbhStyleContainerLine :defaultAttribute="styleDefaultItemAttribute.lineAttribute"
                                ref="lineAttribute"
                                :selectCountry="selectCountry"
                                :isColorByCountry="isColorByCountry"
                                @styleCommonEventListener="styleCommonEventListener" />
      </div>
      <div class="tsbhStyleContainerItem"
           v-if="styleDefaultItemAttribute.areaAttribute"
           v-show="isShowArea">
        <div class="tsbhStyleContainerItemTitle">
          填充
        </div>
        <tsbhStyleContainerArea :defaultAttribute="styleDefaultItemAttribute.areaAttribute"
                                ref="areaAttribute"
                                :selectCountry="selectCountry"
                                :isColorByCountry="isColorByCountry"
                                @styleCommonEventListener="styleCommonEventListener" />
      </div>
      <div class="tsbhStyleTitle"
           v-if="styleDefaultItemAttribute.styleTitleList && styleDefaultItemAttribute.styleTitleList.includes('文字注记')"
           v-show="isShowText || isShowNotes">
        文字注记
      </div>
      <div class="tsbhStyleContainerItem"
           v-if="styleDefaultItemAttribute.containerTextAttribute"
           v-show="isShowText">
        <div class="tsbhStyleContainerItemTitle">
          内部文字
        </div>
        <tsbhStyleContainerContentText :defaultAttribute="styleDefaultItemAttribute.containerTextAttribute"
                                       ref="containerTextAttribute"
                                       :selectCountry="selectCountry"
                                       :isColorByCountry="isColorByCountry"
                                       @styleCommonEventListener="styleCommonEventListener" />
      </div>
      <div class="tsbhStyleContainerItem"
           v-if="styleDefaultItemAttribute.labelTextAttribute"
           v-show="isShowNotes">
        <div class="tsbhStyleContainerItemTitle">
          注记
        </div>
        <tsbhStyleContainerOutsideText :defaultAttribute="styleDefaultItemAttribute.labelTextAttribute"
                                       ref="labelTextAttribute"
                                       :selectCountry="selectCountry"
                                       :isColorByCountry="isColorByCountry"
                                       @styleCommonEventListener="styleCommonEventListener" />
      </div>
      <div class="tsbhStyleContainerItem"
           v-if="styleDefaultItemAttribute.areaImageAttribute"
           v-show="isShowText">
        <div class="tsbhStyleContainerItemTitle">
          填充图片
        </div>
        <tsbhStyleContainerImageArea :defaultAttribute="styleDefaultItemAttribute.areaImageAttribute"
                                     ref="areaImageAttribute"
                                     @styleCommonEventListener="styleCommonEventListener" />
      </div>

      <div class="tsbhStyleContainerItem"
           v-if="styleDefaultItemAttribute.lineContainerAttribute"
           v-show="isShowText">
        <div class="tsbhStyleContainerItemTitle">
          线状标号内部文字
        </div>
        <lineContentText :defaultAttribute="styleDefaultItemAttribute.lineContainerAttribute"
                         ref="lineContainerAttribute"
                         :selectCountry="selectCountry"
                         :isColorByCountry="isColorByCountry"
                         @styleCommonEventListener="styleCommonEventListener" />
      </div>

      <div class="tsbhStyleContainerItem"
           v-if="styleDefaultItemAttribute.tagTextAttribute"
           v-show="isShowNotes">
        <div class="tsbhStyleContainerItemTitle">
          标注文字
        </div>
        <textLabelText :defaultAttribute="styleDefaultItemAttribute.tagTextAttribute"
                       ref="tagTextAttribute"
                       :selectCountry="selectCountry"
                       :isColorByCountry="isColorByCountry"
                       @styleCommonEventListener="styleCommonEventListener" />
      </div>

      <div class="tsbhStyleContainerItem"
           v-if="styleDefaultItemAttribute.multiFlagContainerTextAttribute"
           v-show="isShowText">
        <div class="tsbhStyleContainerItemTitle">
          多旗标号内部文字
        </div>
        <multiFlagContentText :defaultAttribute="styleDefaultItemAttribute.multiFlagContainerTextAttribute"
                              ref="multiFlagContainerTextAttribute"
                              :selectCountry="selectCountry"
                              :isColorByCountry="isColorByCountry"
                              @styleCommonEventListener="styleCommonEventListener" />
      </div>

      <div class="tsbhStyleContainerItem"
           v-if="styleDefaultItemAttribute.targetTagTextAttribute"
           v-show="isShowNotes">
        <div class="tsbhStyleContainerItemTitle">
          目标标注文字
        </div>
        <targetOutsideText :defaultAttribute="styleDefaultItemAttribute.targetTagTextAttribute"
                           ref="targetTagTextAttribute"
                           :selectCountry="selectCountry"
                           :isColorByCountry="isColorByCountry"
                           @styleCommonEventListener="styleCommonEventListener" />
      </div>

      <div class="tsbhStyleTitle"
           v-if="styleDefaultItemAttribute.styleTitleList && styleDefaultItemAttribute.styleTitleList.includes('标号控制')">
        标号控制
      </div>
      <div class="tsbhStyleContainerItem"
           v-if="styleDefaultItemAttribute.matchingLabelAttribute">
        <div class="tsbhStyleContainerItemTitle">
          搭配标号
        </div>
        <tsbhStyleContainerMatchLabel :defaultAttribute="styleDefaultItemAttribute.matchingLabelAttribute"
                                      ref="matchingLabelAttribute"
                                      :selectCountry="selectCountry"
                                      :isColorByCountry="isColorByCountry"
                                      @styleCommonEventListener="styleCommonEventListener" />
      </div>
      <div class="tsbhStyleContainerItem"
           v-if="styleDefaultItemAttribute.showZoomAttribute">
        <div class="tsbhStyleContainerItemTitle">
          显示层级
        </div>
        <tsbhStyleContainerShowZoom :defaultAttribute="styleDefaultItemAttribute.showZoomAttribute"
                                    ref="showZoomAttribute"
                                    @styleCommonEventListener="styleCommonEventListener" />
      </div>
      <div class="tsbhStyleContainerItem"
           v-if="styleDefaultItemAttribute.sizeRotateAttribute">
        <div class="tsbhStyleContainerItemTitle">
          大小与旋转
        </div>
        <tsbhStyleContainerSizeRotate :defaultAttribute="styleDefaultItemAttribute.sizeRotateAttribute"
                                      ref="sizeRotateAttribute"
                                      @styleCommonEventListener="styleCommonEventListener" />
      </div>
      <div class="tsbhStyleContainerItem"
           v-if="styleDefaultItemAttribute.offsetAttribute">
        <div class="tsbhStyleContainerItemTitle">
          偏移
        </div>
        <tsbhStyleContainerOffset :defaultAttribute="styleDefaultItemAttribute.offsetAttribute"
                                  ref="offsetAttribute"
                                  @styleCommonEventListener="styleCommonEventListener" />
      </div>
    </div>
    <div class="tsbhStyleContainerBtns">
      <div class="tsbhStyleContainerBtn"
           @click="styleConfirmClick"> 应用 </div>
      <div class="tsbhStyleContainerBtn"
           @click="styleCancelClick"> 取消 </div>
    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import tsbhStyleContainerLine from './line.vue'
import tsbhStyleContainerArea from './area.vue'
import tsbhStyleContainerContentText from './contentText.vue'
import tsbhStyleContainerOutsideText from './outsideText.vue'
import tsbhStyleContainerMatchLabel from './matchLabel.vue'
import tsbhStyleContainerShowZoom from './showZoom.vue'
import tsbhStyleContainerSizeRotate from './sizeRotate.vue'
import tsbhStyleContainerOffset from './offset.vue'
import tsbhStyleContainerImageArea from './imageArea.vue'
import lineContentText from './lineContentText.vue'
import textLabelText from './textLabelText.vue'
import multiFlagContentText from './multiFlagContentText.vue'
import targetOutsideText from './targetOutsideText.vue'



export default {
  name: 'tsbhStyleContainer',
  components: {
    tsbhStyleContainerLine,
    tsbhStyleContainerArea,
    tsbhStyleContainerContentText,
    tsbhStyleContainerOutsideText,
    tsbhStyleContainerMatchLabel,
    tsbhStyleContainerShowZoom,
    tsbhStyleContainerSizeRotate,
    tsbhStyleContainerOffset,
    tsbhStyleContainerImageArea,
    lineContentText,
    textLabelText,
    multiFlagContentText,
    targetOutsideText
  },
  props: ['selectCountry', 'styleCommonAttribute', 'styleDefaultItemAttribute'],
  data () {
    return {
      svgConfig,
      isColorByCountry: true,//按国家配色
      isShowLine: true,//边线勾选
      isShowArea: true,//填充勾选
      isShowText: true,//文字勾选
      isShowNotes: true,//注记勾选
    }
  },
  created () {
    this.isColorByCountry = this.styleCommonAttribute.isColorByCountry
  },
  watch: {
    isShowLine () {
      console.log('边线勾选', this.isShowLine)
    },
    isShowArea () {
      console.log('填充勾选', this.isShowArea)
    },
    isShowText () {
      console.log('文字勾选', this.isShowText)
    },
    isShowNotes () {
      console.log('注记勾选', this.isShowNotes)
    },
  },
  methods: {
    styleConfirmClick () {//样式面板确认事件，获取所有的样式属性
      this.$emit('styleCommonEventListener', {
        type: 'styleConfirmClick',
        val: this.getStyleAttribute()
      })
    },
    getStyleAttribute () {
      let StyleAttribute = {}
      const refList = [
        "lineAttribute",
        "areaAttribute",
        "containerTextAttribute",
        "labelTextAttribute",
        "areaImageAttribute",
        "lineContainerAttribute",
        "tagTextAttribute",
        "multiFlagContainerTextAttribute",
        "targetTagTextAttribute",
        "matchingLabelAttribute",
        "showZoomAttribute",
        "sizeRotateAttribute",
        "offsetAttribute"
      ]
      refList.forEach(item => {
        if (this.$refs[item]) {
          StyleAttribute[item] = this.$refs[item].getStyleAttribute()
        }
      })
      return StyleAttribute
    },
    setStyleItemAttribute (type, key, value) {//设置单个样式类型的属性
      if (this.$refs[type]) {
        this.$refs[type].setStyleItemAttribute(key, value)
      } else if (type === 'styleCommonAttribute') {
        this[key] = value
      } else {
        console.log('面板中无此类型' + type)
      }
    },
    styleCancelClick () {
      this.$emit('styleCommonEventListener', {
        type: 'styleCancelClick',
      })

    },
    styleCommonEventListener (val) {//样式面板事件监听函数
      this.$emit('styleCommonEventListener', val)
    },
    isColorByCountryChangeEvent (val) {//按国家配色改变事件
      this.$emit('styleCommonEventListener', {
        type: 'colorByCountryChangeEvent',
        val
      })
    },
    suctionStyleClick () {
      this.$emit('styleCommonEventListener', {
        type: 'suctionStyleEvent'
      })
    },
  }
}
</script>

<style lang="scss" scoped>
.tsbhStyleContainer {
  padding-top: 6px;
  flex: 1;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  .tsbhStyleContainerControl {
    padding-left: 12px;
    .tsbhStyleContainerControlItem {
      display: flex;
      .tsbhStyleSuction {
        display: flex;
        border: solid 1px #000;
        width: 100px;
        height: 28px;
        justify-content: center;
        align-items: center;
        background: #e6e6e6;
        font-size: 15px;
        cursor: pointer;
        user-select: none;
        box-sizing: border-box;
        &:active {
          background: #d6d6d6;
          padding-top: 1px;
        }
        .tsbhStyleSuctionSvg {
          width: 18px;
          height: 18px;
          margin-right: 6px;
        }
      }
      .tsbhStyleContainerControlCheckItem {
        margin-left: 8px;
        margin-top: 10px;
      }
    }
  }

  .tsbhStyleContainerScroll {
    flex: 1;
    overflow-y: auto;
    padding: 0 10px;
    margin-right: 5px;
    scrollbar-color: #c4c4c4 #dadada;
    scrollbar-width: thin;
    -ms-overflow-style: none;
    &::-webkit-scrollbar {
      background-color: #dadada;
      width: 5px;
      height: 2px;
    }
    &::-webkit-scrollbar-thumb {
      background: #c4c4c4;
    }
    .tsbhStyleTitle {
      margin-top: 6px;
      height: 24px;
      font-size: 15px;
      color: #fff;
      background: #80a8cb;
      padding-left: 6px;
      display: flex;
      align-items: center;
    }
    .tsbhStyleContainerItem {
      border: solid 1px #737373;
      margin-top: 12px;
      position: relative;
      .tsbhStyleContainerItemTitle {
        position: absolute;
        background: #f3f3f3;
        left: 10px;
        top: -10px;
        font-size: 15px;
        padding: 0 6px;
      }
    }
  }
  .tsbhStyleContainerBtns {
    display: flex;
    justify-content: center;
    margin-top: 10px;
    .tsbhStyleContainerBtn {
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