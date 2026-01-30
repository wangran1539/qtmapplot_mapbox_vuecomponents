<template>
  <div class="tsbhStudioEditorAction">
    <div class="tsbhStudioEditorActionTitle">
      动作
    </div>
    <div class="tsbhStudioEditorActionContainer">
      <div class="actionList">
        <div class="actionItem"
             v-for="(item,index) in defaultList"
             :key="index">
          <div class="actionItemSvg"
               v-html="item.icon">

          </div>
          <div class="actionItemTitle">
            {{ item.title }}
          </div>
        </div>
      </div>
      <div class="actionListBtn"
           @mousedown="setClickFlag"
           @mouseup="actionListBtnClick">
        <i class="el-icon-caret-top"></i>
      </div>
    </div>
    <div class="actionDevelopList"
         @mouseover="colorPickerOver"
         @mouseout="colorPickerOut"
         v-show="isShowColorPicker">
      <div class="actionDevelopListRow"
           v-for="(list,name) in developList"
           :key="name">
        <div class="actionDevelopName">
          {{ name }}
        </div>
        <div class="actionDevelopItem"
             v-for="(item,index) in list"
             :key="index">
          <div class="actionDevelopItemSvg"
               v-html="item.icon">

          </div>
          <div class="actionDevelopItemTitle">
            {{ item.title }}
          </div>
        </div>
      </div>
    </div>
    <input class="tsbhStudioEditorActionHideInput"
           ref="tsbhStudioEditorActionHideInput"
           @blur="closePicker"
           @focus="openPicker"
           type="text">
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

// 动作
export default {
  data () {
    return {
      svgConfig,
      isOnFocus: false,
      isShowColorPicker: false,
      clickFlag: false,
      defaultList: [//默认显示列表
        { title: '出现', icon: svgConfig.broadcastingEditAppear },
        { title: '淡入', icon: svgConfig.broadcastingEditFadeIn },
        { title: '生长', icon: svgConfig.broadcastingEditGrow },
        { title: '范围', icon: svgConfig.broadcastingEditScope },
        { title: '闪烁', icon: svgConfig.broadcastingEditTwinkle },
      ],
      developList: {//展开列表
        '进入': [
          { title: '名称', icon: svgConfig.plotTreeItemStar },
          { title: '名称', icon: svgConfig.plotTreeItemStar },
          { title: '名称', icon: svgConfig.plotTreeItemStar },
        ],
        '退出': [
          { title: '名称', icon: svgConfig.plotTreeItemStar },
          { title: '名称', icon: svgConfig.plotTreeItemStar },
          { title: '名称', icon: svgConfig.plotTreeItemStar },
          { title: '名称', icon: svgConfig.plotTreeItemStar },
          { title: '名称', icon: svgConfig.plotTreeItemStar },
        ],
      }

    }
  },
  methods: {
    setClickFlag () {
      this.clickFlag = !this.isShowColorPicker
    },
    actionListBtnClick () {
      if (this.clickFlag) {
        this.clickFlag = false
        if (this.isShowColorPicker) {
          this.isShowColorPicker = false
        } else {
          this.$refs.tsbhStudioEditorActionHideInput.focus()
        }
      }
    },
    closePicker () {
      //判断鼠标是否在弹框内
      if (this.isOnFocus) {//在：不关闭弹框并使input再次聚焦
        this.$refs.tsbhStudioEditorActionHideInput.focus()
      } else {//不在：关闭弹框
        this.isShowColorPicker = false
      }
    },
    openPicker () {
      this.isShowColorPicker = true
    },
    colorPickerOver () {//设置移入移出状态
      this.isOnFocus = true
    },
    colorPickerOut () {//设置移入移出状态
      this.isOnFocus = false
    },
  }
}
</script>

<style lang="scss" scoped>
.tsbhStudioEditorAction {
  border: 1px solid #86817c;
  display: flex;
  flex-direction: column;
  position: relative;
  .tsbhStudioEditorActionTitle {
    height: 30px;
    background: #7fa8cb;
    border-bottom: 1px solid #86817c;
    color: #fff;
    font-size: 20px;
    font-weight: bold;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .tsbhStudioEditorActionContainer {
    flex: 1;
    position: relative;
    background: #fff;
    padding-right: 15px;
    display: flex;
    justify-content: center;
    .actionList {
      display: flex;
      .actionItem {
        width: 54px;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        user-select: none;
        .actionItemSvg {
          width: 40px;
          height: 40px;
        }
        .actionItemTitle {
          font-size: 14px;
        }
      }
    }
    .actionListBtn {
      position: absolute;
      width: 15px;
      height: 100%;
      right: 0;
      top: 0;
      background: #ececec;
      display: flex;
      justify-content: center;
      align-items: center;
      cursor: pointer;
      user-select: none;
    }
  }
  .actionDevelopList {
    position: absolute;
    bottom: calc(100% - 30px);
    left: -1px;
    width: calc(100% + 2px);
    background: #fff;
    border: 1px solid #86817c;
    border-bottom: 0;
    z-index: 120;
    padding: 0 10px;
    box-sizing: border-box;
    .actionDevelopListRow {
      display: flex;
      width: 100%;
      height: 80px;
      border-bottom: 1px solid #d9d9d9;
      &:last-child {
        border: 0;
      }
      .actionDevelopName {
        font-size: 16px;
        width: 40px;
        padding-top: 20px;
      }
      .actionDevelopItem {
        width: 48px;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        user-select: none;
        .actionDevelopItemSvg {
          width: 40px;
          height: 40px;
        }
        .actionDevelopItemTitle {
          font-size: 14px;
        }
      }
    }
  }
  .tsbhStudioEditorActionHideInput {
    position: fixed;
    width: 0px;
    height: 0px;
    overflow: hidden;
    max-width: 0px;
    max-height: 0px;
    border: 0;
    left: -100%;
    top: -100%;
  }
}
</style>