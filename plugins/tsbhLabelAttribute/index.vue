<template>
  <div class="tsbhLabelAttribute">
    <!-- 头部 -->
    <div class="tsbhLabelAttributeHeader">
      <div class="tsbhLabelAttributeHeaderTitle">
        标号属性
      </div>
      <div class="tsbhLabelAttributeHeaderControl">
        <!-- 收起控制按钮 -->
        <div class="tsbhLabelAttributeHeaderControlToggle"
             :style="isShowTsbhLabelAttributeContainer ? '' : `transform: rotate(180deg);`"
             @click="toggleExpandCollapse"
             v-html="svgConfig.tsbhsvgtoggleOpen">
        </div>
        <!-- 关闭控制按钮 -->
        <div class="tsbhLabelAttributeHeaderControlClose"
             @click="closeLabelAttribute"
             v-html="svgConfig.closeBtn">
        </div>
      </div>
    </div>
    <div class="tsbhLabelAttributeContainer"
         v-show="isShowTsbhLabelAttributeContainer">
      <!-- 公共区 -->
      <div class="tsbhLabelAttributeContainerCommon">
        <div class="tsbhLabelAttributeContainerCommonTitle">名称</div>
        <tsbhTextInput class="tsbhLabelAttributeContainerCommonNameInput"
                       :disabled="true"
                       v-model="gradeName" />
        <tsbhSelect class="tsbhLabelAttributeContainerCommonNameSelect"
                    type="country"
                    @change="countryChangeEvent"
                    v-model="selectCountry" />
        <div class="tsbhLabelAttributeContainerCommonPosition"
             @click="tsbhLabelAttributeContainerCommonPositionClick">
          <span class="tsbhLabelAttributeContainerCommonPositionSvg"
                v-html="svgConfig.position"></span>
          控制点
        </div>
      </div>

      <div class="tsbhLabelAttributeContainerTabs">
        <div :class="{tsbhLabelAttributeContainerTabsItem:true,tsbhLabelAttributeContainerTabsItemSelect:tsbhLabelAttributeSelectTab === item}"
             v-for="(item,index) in tsbhLabelAttributeTabList"
             :key="index"
             @click="tsbhLabelAttributeContainerTabClick(item)">
          {{ item }}
        </div>
      </div>
      <!-- 样式面板 -->
      <tsbhStyleContainer v-show="tsbhLabelAttributeSelectTab === '样式'"
                          ref="tsbhStyleContainer"
                          :selectCountry="selectCountry"
                          :styleCommonAttribute="styleCommonAttribute"
                          :styleDefaultItemAttribute="styleDefaultItemAttribute"
                          @styleCommonEventListener="styleCommonEventListener" />
      <!-- 性能参数面板 -->
      <tsbhPerformanceParameter v-show="tsbhLabelAttributeSelectTab === '性能参数'"
                                :weaponPerformanceList="weaponPerformanceList"
                                @performanceParameterEventListener="performanceParameterEventListener"
                                @getAttribute="getAttribute" />
    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {
  name: 'tsbhLabelAttribute',
  props: ['commonAttribute', 'styleCommonAttribute', 'styleDefaultItemAttribute', "weaponPerformanceList"],
  data () {
    return {
      gradeName: '标号属性',//标号属性名称
      selectCountry: '中国',//国别选择器
      svgConfig: svgConfig,
      tsbhLabelAttributeSelectTab: '样式',//面板中当前选中的tab
      tsbhLabelAttributeTabList: ['样式', '性能参数'],//面板tabs列表
      isShowTsbhLabelAttributeContainer: true,
    }
  },
  created () {
    this.gradeName = this.commonAttribute.name
    this.selectCountry = this.commonAttribute.country
  },
  methods: {
    setCommonAttribute (key, value) {
      this[key] = value
    },
    getStyleAttribute () {
      return this.$refs.tsbhStyleContainer.getStyleAttribute()
    },
    toggleExpandCollapse () {//切换面板展开收起状态
      this.isShowTsbhLabelAttributeContainer = !this.isShowTsbhLabelAttributeContainer
      this.$emit('commonEventListener', {
        type: 'toggleExpandCollapse',
        val: this.isShowTsbhLabelAttributeContainer
      })
    },
    closeLabelAttribute () {//关闭弹框
      this.$emit('commonEventListener', {
        type: 'closeLabelAttribute',
      })
    },
    setStyleItemAttribute (type, key, value) {//设置样式面板中的参数
      this.$refs.tsbhStyleContainer.setStyleItemAttribute(type, key, value)
    },
    performanceParameterEventListener (val) {
      this.$emit("performanceParameterEventListener", val)
    },
    styleCommonEventListener (val) {//样式面板事件监听事件{type：类型，val：值}
      this.$emit('styleCommonEventListener', val)
    },
    countryChangeEvent (val) {
      this.$emit('commonEventListener', {
        type: 'countryChangeEvent',
        val
      })
    },
    tsbhLabelAttributeContainerCommonPositionClick () {
      this.$emit('commonEventListener', {
        type: 'positionControlPointEvent'
      })
    },
    tsbhLabelAttributeContainerTabClick (item) {
      this.tsbhLabelAttributeSelectTab = item
      console.log('标号属性tab切换', item)
    },
    getAttribute (data) {
      this.$emit('getAttribute', data);
    }
  }
}
</script>

<style lang="scss" scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
.tsbhLabelAttribute {
  width: 380px;
  display: flex;
  flex-direction: column;
  .tsbhLabelAttributeHeader {
    height: 34px;
    width: 100%;
    background: #0d5da4;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 10px 0 16px;
    .tsbhLabelAttributeHeaderTitle {
      font-size: 20px;
      font-weight: bold;
      color: #f9fff2;
      line-height: 34px;
    }
    .tsbhLabelAttributeHeaderControl {
      display: flex;
      .tsbhLabelAttributeHeaderControlToggle,
      .tsbhLabelAttributeHeaderControlClose {
        width: 18px;
        height: 18px;
        cursor: pointer;
        user-select: none;
      }
      .tsbhLabelAttributeHeaderControlToggle {
        margin-right: 6px;
      }
    }
  }
  .tsbhLabelAttributeContainer {
    flex: 1;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    width: 100%;
    border: solid 1px #0d5da4;
    background: #f3f3f3;
    padding-bottom: 10px;
    .tsbhLabelAttributeContainerCommon {
      height: 40px;
      width: 100%;
      display: flex;
      align-items: center;
      padding-left: 12px;
      font-size: 15px;
      color: #000;
      .tsbhLabelAttributeContainerCommonTitle {
        line-height: 40px;
      }
      .tsbhLabelAttributeContainerCommonNameInput {
        width: 128px;
        height: 28px;
        margin-left: 7px;
      }
      .tsbhLabelAttributeContainerCommonNameSelect {
        width: 98px;
        height: 28px;
        margin-left: 4px;
      }
      .tsbhLabelAttributeContainerCommonPosition {
        display: flex;
        width: 84px;
        height: 28px;
        align-items: center;
        border: solid 1px #676562;
        margin-left: 6px;
        box-sizing: border-box;
        font-size: 15px;
        color: #000;
        cursor: pointer;
        user-select: none;
        .tsbhLabelAttributeContainerCommonPositionSvg {
          width: 19px;
          height: 19px;
          margin: 0 2px 0 3px;
        }
      }
    }
    .tsbhLabelAttributeContainerTabs {
      display: flex;
      border-bottom: solid 2px #1b5a8f;
      .tsbhLabelAttributeContainerTabsItem {
        font-size: 15px;
        width: 110px;
        text-align: center;
        height: 24px;
        border: solid 2px #1b5a8f;
        border-radius: 8px 8px 0 0;
        border-bottom: 0;
        border-left-width: 1px;
        position: relative;
        cursor: pointer;
        user-select: none;
        display: flex;
        justify-content: center;
        align-items: center;
      }
      :first-child {
        border-right-width: 1px;
      }
      .tsbhLabelAttributeContainerTabsItemSelect::before {
        content: "";
        width: 100%;
        height: 2px;
        background: #f3f3f3;
        position: absolute;
        bottom: -2px;
        left: 0;
      }
    }
  }
}

.styleTitle {
  background: #80a8cb;
  height: 20px;
  color: #fff;
  margin: 0 8px;
  font-size: 14px;
  padding-left: 8px;
}
</style>