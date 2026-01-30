<template>
  <div class="tsbhStudioEditorTimelineZoom">
    <div :class="{timeLineZoomItem:true,timeLineZoomItemSvg:item.title}"
         v-for="(item,index) in timeLineZoomList"
         :key="index"
         :title="item.title"
         v-html="item.content">

    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

// 时间线缩放
export default {
  data () {
    return {
      svgConfig,
      timeLineZoomList: [
        { content: '时间线缩放' },
        { content: svgConfig.broadcastingEditTimeLineCenter, title: '居中' },
        { content: svgConfig.broadcastingEditTimeLineAmplify, title: '放大' },
        { content: svgConfig.broadcastingEditTimeLineReduce, title: '缩小' },
        { content: svgConfig.broadcastingEditTimeLineShowAll, title: '显示全部' },
        { content: '时间线节点' },
        { content: svgConfig.broadcastingEditTimePointWhole, title: '显示整个阶段' },
        { content: svgConfig.broadcastingEditTimePointLast, title: '显示上一阶段' },
        { content: svgConfig.broadcastingEditTimePointNext, title: '显示下一阶段' },
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
.tsbhStudioEditorTimelineZoom {
  display: flex;
  align-items: center;
  font-size: 14px;
  .timeLineZoomItem {
    margin-right: 10px;
  }
  .timeLineZoomItemSvg {
    width: 22px;
    height: 22px;
    cursor: pointer;
    user-select: none;
  }
}
</style>