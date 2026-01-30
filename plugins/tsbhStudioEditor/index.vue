<template>
  <div class="tsbhStudioEditor">
    <div class="defaultUi"
         v-if="uiType === 'default'">
      <div class="defaultUiLeftContainer">
        <tsbhStudioEditorTitle :studioData="studioData"
                               class="tsbhStudioEditorTitle" />
        <tsbhStudioEditorAction :studioData="studioData"
                                class="tsbhStudioEditorAction" />
        <tsbhStudioEditorObjectActionManagement :studioData="studioData"
                                                class="tsbhStudioEditorObjectActionManagement" />
      </div>
      <div class="defaultUiRightContainer">
        <div class="defaultUiRightContainerTop">
          <tsbhStudioEditorObjectFiltering :studioData="studioData"
                                           class="tsbhStudioEditorObjectFiltering" />
          <tsbhStudioEditorTimelineZoom :studioData="studioData"
                                        class="tsbhStudioEditorTimelineZoom" />
        </div>
        <tsbhStudioEditorEditor :studioData="studioData"
                                class="tsbhStudioEditorEditor" />
      </div>
    </div>
    <div class="heightUi"
         v-if="uiType === 'heightUi'">
      <tsbhStudioEditorTitle :studioData="studioData"
                             class="tsbhStudioEditorTitle" />
      <tsbhStudioEditorObjectFiltering :studioData="studioData"
                                       class="tsbhStudioEditorObjectFiltering" />
      <tsbhStudioEditorTimelineZoom :studioData="studioData"
                                    class="tsbhStudioEditorTimelineZoom" />
      <tsbhStudioEditorEditor :studioData="studioData"
                              class="tsbhStudioEditorEditor" />
      <div class="heightUiBottomContainer">
        <tsbhStudioEditorAction :studioData="studioData"
                                class="tsbhStudioEditorAction" />
        <tsbhStudioEditorObjectActionManagement :studioData="studioData"
                                                class="tsbhStudioEditorObjectActionManagement" />
      </div>
    </div>
    <div class="heightWidthUi"
         v-if="uiType === 'heightWidthUi'">
      <tsbhStudioEditorTitle :studioData="studioData"
                             class="tsbhStudioEditorTitle" />
      <div class="heightWidthUiTopContainer">
        <tsbhStudioEditorObjectFiltering :studioData="studioData"
                                         class="tsbhStudioEditorObjectFiltering" />
        <tsbhStudioEditorTimelineZoom :studioData="studioData"
                                      class="tsbhStudioEditorTimelineZoom" />
      </div>
      <tsbhStudioEditorEditor :studioData="studioData"
                              class="tsbhStudioEditorEditor" />
      <div class="heightWidthUiBottomContainer">
        <tsbhStudioEditorAction :studioData="studioData"
                                class="tsbhStudioEditorAction" />
        <tsbhStudioEditorObjectActionManagement :studioData="studioData"
                                                class="tsbhStudioEditorObjectActionManagement" />
      </div>
    </div>
  </div>
</template>

<script>
import tsbhStudioEditorAction from './action.vue'
import tsbhStudioEditorEditor from './editor.vue'
import tsbhStudioEditorObjectActionManagement from './objectActionManagement.vue'
import tsbhStudioEditorObjectFiltering from './objectFiltering.vue'
import tsbhStudioEditorTimelineZoom from './timelineZoom.vue'
import tsbhStudioEditorTitle from './title.vue'

export default {
  // 演播编辑
  name: 'tsbhStudioEditor',
  components: {
    tsbhStudioEditorAction,
    tsbhStudioEditorEditor,
    tsbhStudioEditorObjectActionManagement,
    tsbhStudioEditorObjectFiltering,
    tsbhStudioEditorTimelineZoom,
    tsbhStudioEditorTitle
  },
  props: {
    uiType: {
      type: String,
      default: () => {
        // 默认布局：default
        // 高度占满布局：heightUi
        // 高度占满宽度加宽布局：heightWidthUi
        return 'default'
      }
    },
    studioData: {
      type: Object,
      require: true
    }
  }
}
</script>

<style lang="scss" scoped>
.tsbhStudioEditor {
  background: #f3f3f3;
  .defaultUi {
    display: flex;
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    .defaultUiLeftContainer {
      padding: 16px 18px 22px 30px;
      display: flex;
      flex-direction: column;
      width: 304px;
      .tsbhStudioEditorTitle {
        height: 24px;
        margin-bottom: 8px;
      }
      .tsbhStudioEditorAction {
        height: 112px;
        margin-bottom: 12px;
      }
      .tsbhStudioEditorObjectActionManagement {
        flex: 1;
      }
    }
    .defaultUiRightContainer {
      flex: 1;
      padding: 16px 26px 14px 0;
      display: flex;
      flex-direction: column;
      .defaultUiRightContainerTop {
        display: flex;
        height: 24px;
        margin-bottom: 8px;
        .tsbhStudioEditorObjectFiltering {
          width: 564px;
          margin-right: 54px;
        }
      }
      .tsbhStudioEditorEditor {
        flex: 1;
      }
    }
    &::after {
      content: "";
      height: 15px;
      width: 100%;
      position: absolute;
      left: 0;
      top: -15px;
      background: linear-gradient(0deg, rgba(0, 0, 0, 0.4), transparent);
    }
  }
  .heightUi {
    width: 100%;
    height: 100%;
    padding: 68px 24px 30px 30px;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    .tsbhStudioEditorTitle {
      height: 26px;
      margin-bottom: 9px;
    }
    .tsbhStudioEditorObjectFiltering {
      height: 26px;
      margin-bottom: 6px;
    }
    .tsbhStudioEditorTimelineZoom {
      height: 26px;
      margin-bottom: 14px;
    }
    .tsbhStudioEditorEditor {
      flex: 1;
      margin-bottom: 30px;
    }
    .heightUiBottomContainer {
      display: flex;
      height: 314px;
      justify-content: space-between;
      .tsbhStudioEditorAction {
        height: 100%;
        width: 342px;
      }
      .tsbhStudioEditorObjectActionManagement {
        width: 342px;
        height: 100%;
      }
    }
    &::after {
      content: "";
      height: 100%;
      width: 15px;
      position: absolute;
      top: 0;
      right: -15px;
      background: linear-gradient(90deg, rgba(0, 0, 0, 0.4), transparent);
    }
  }
  .heightWidthUi {
    width: 100%;
    height: 100%;
    padding: 68px 22px 28px 24px;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    .tsbhStudioEditorTitle {
      height: 24px;
      margin-bottom: 10px;
    }
    .heightWidthUiTopContainer {
      height: 24px;
      margin-bottom: 10px;
      display: flex;
      .tsbhStudioEditorObjectFiltering {
        width: 560px;
        margin-right: 52px;
      }
    }
    .tsbhStudioEditorEditor {
      flex: 1;
      margin-bottom: 36px;
    }
    .heightWidthUiBottomContainer {
      display: flex;
      height: 314px;
      display: flex;
      .tsbhStudioEditorAction {
        width: 556px;
        height: 100%;
      }
      .tsbhStudioEditorObjectActionManagement {
        width: 342px;
        height: 100%;
      }
    }
    &::after {
      content: "";
      height: 100%;
      width: 15px;
      position: absolute;
      top: 0;
      right: -15px;
      background: linear-gradient(90deg, rgba(0, 0, 0, 0.4), transparent);
    }
  }
}
</style>