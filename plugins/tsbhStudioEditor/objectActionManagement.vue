<template>
  <div class="tsbhStudioEditorObjectActionManagement">
    <div class="actionManagementTitle">
      对象动作管理
    </div>
    <div class="actionManagementTable">
      <div class="actionManagementTableHeader">
        <div class="actionTableActionName">
          动作名称
        </div>
        <div class="actionTableTime">
          时间
        </div>
        <div class="actionTableActionTime">
          持续
        </div>
        <div class="actionTableOptions">
          选项
        </div>
        <div class="actionTableEdit">

        </div>
      </div>
      <div class="actionManagementTableContent">
        <div class="actionManagementTableList">
          <div class="actionManagementTableItem"
               v-for="(item,index) in actionList"
               :key="index">
            <div class="actionTableActionName">
              <div class="actionTableActionNameIcon"
                   v-html="item.icon"></div>
              {{ item.name }}
            </div>
            <div class="actionTableTime">
              {{ timeToStr(item.time) }}
            </div>
            <div class="actionTableActionTime">
              {{ timeToStr(item.actionTime) }}
            </div>
            <div class="actionTableOptions">
              <div :class="`actionTableOptionsContent optionsType${item.optionsType}`"
                   v-html="item.options"></div>
            </div>
            <div class="actionTableEdit">
              <div class="actionTableEditor"
                   v-html="svgConfig.broadcastingEditEdit"></div>
              <div class="actionTableDel"
                   v-html="svgConfig.broadcastingEditDel"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import { parseTime } from '../commonUtils'

// 对象动作管理
export default {
  data () {
    return {
      svgConfig,
      actionList: [
        { icon: svgConfig.broadcastingEditAppear, name: '名称', time: 0, actionTime: 0, options: '10次' },
        { icon: svgConfig.broadcastingEditZoom, name: '名称', time: 0, actionTime: 0, options: svgConfig.broadcastingEditZoomIn, optionsType: 'svg' },
        { icon: svgConfig.broadcastingEditUndulate, name: '名称', time: 0, actionTime: 0, options: '' },
        { icon: svgConfig.broadcastingEditScope, name: '名称', time: 0, actionTime: 0, options: '' },
        { icon: svgConfig.plotTreeItemStar, name: '名称', time: 0, actionTime: 0, options: '' },
        { icon: svgConfig.plotTreeItemStar, name: '名称', time: 0, actionTime: 0, options: '' },
        { icon: svgConfig.plotTreeItemStar, name: '名称', time: 0, actionTime: 0, options: '' },
        { icon: svgConfig.plotTreeItemStar, name: '名称', time: 0, actionTime: 0, options: '' },
        { icon: svgConfig.plotTreeItemStar, name: '名称', time: 0, actionTime: 0, options: '' },
      ]
    }
  },
  methods: {
    timeToStr (time) {
      const zeroTime = (new Date).setHours(0, 0, 0, 0)
      return parseTime(zeroTime + time, '{i}:{s}')
    }
  }

}
</script>

<style lang="scss" scoped>
.tsbhStudioEditorObjectActionManagement {
  border: 1px solid #86817c;
  display: flex;
  flex-direction: column;
  background: #fff;
  .actionManagementTitle {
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
  .actionManagementTable {
    flex: 1;
    display: flex;
    flex-direction: column;
    border-left: 1px solid #fff;
    .actionManagementTableHeader {
      background: #f2f2f2;
      font-size: 16px;
    }
    .actionManagementTableContent {
      flex: 1;
      overflow-y: scroll;
      position: relative;
      scrollbar-color: #c4c4c4 #dadada;
      scrollbar-width: thin;
      -ms-overflow-style: none;
      &::-webkit-scrollbar {
        background-color: #dadada;
        width: 8px;
        height: 2px;
      }
      &::-webkit-scrollbar-thumb {
        background: #c4c4c4;
      }
      .actionManagementTableList {
        position: absolute;
        width: 100%;
        .actionManagementTableItem {
          font-size: 14px;
          .actionTableActionName {
            .actionTableActionNameIcon {
              width: 22px;
              height: 22px;
            }
          }
        }
      }
    }
  }
}

.actionManagementTableHeader,
.actionManagementTableItem {
  display: flex;
  align-content: center;
  height: 30px;
  .actionTableActionName {
    width: 74px;
  }
  .actionTableTime {
    width: 56px;
  }

  .actionTableActionTime {
    width: 56px;
  }
  .actionTableOptions {
    width: 40px;
    .optionsTypesvg {
      width: 22px;
      height: 22px;
    }
  }
  .actionTableEdit {
    flex: 1;
    display: flex;
    justify-content: space-around;
    border-right: 1px solid #fff;
    border-top: 1px solid #fff;
    display: flex;
    align-items: center;
    .actionTableEditor,
    .actionTableDel {
      width: 22px;
      height: 22px;
      cursor: pointer;
      user-select: none;
    }
  }
  .actionTableActionName,
  .actionTableTime,
  .actionTableActionTime,
  .actionTableOptions {
    border-right: 1px solid #fff;
    border-top: 1px solid #fff;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>