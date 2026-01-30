<template>
  <div class="tsbhStudioEditorObjectFiltering">
    <div class="objFilterLeftContainer">
      <div class="objFilterTitle">
        对象过滤
      </div>
      <div class="objFilterBtnList">
        <div class="objFilterBtnItem"
             v-for="(item,index) in btnList"
             :key="index"
             :title="item.title"
             v-html="item.icon">

        </div>
      </div>
      <tsbhSelect class="objFilterPlaceSelect"
                  v-model="selectCountry"
                  selectSize='mini'
                  :opacityAllow="true"
                  :selectList="selectList" />
    </div>
    <div class="objFilterRightContainer">
      <tsbhCheckbox label="视图"
                    size="mini"
                    v-model="viewSelect" />
      <tsbhCheckbox label="音频"
                    size="mini"
                    v-model="voiceSelect" />
    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

// 对象过滤
export default {
  data () {
    return {
      svgConfig,
      viewSelect: true,
      voiceSelect: true,
      selectCountry: '所有国家/地区',
      selectList: [
        { label: '标题1' },
        { label: '标题2' },
      ],
      btnList: [
        { title: '点', icon: svgConfig.broadcastingEditObjFilterPoint },
        { title: '线', icon: svgConfig.broadcastingEditObjFilterLine },
        { title: '面', icon: svgConfig.broadcastingEditObjFilterFill },
        { title: '箭头', icon: svgConfig.broadcastingEditObjFilterArrow },
        { title: '其他', icon: svgConfig.broadcastingEditObjFilterOther },
        { title: '标签', icon: svgConfig.broadcastingEditObjFilterTag },
        { title: '数据', icon: svgConfig.broadcastingEditObjFilterData },
        { title: '显隐', icon: svgConfig.broadcastingEditObjFilterExplicitImplicit },
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
.tsbhStudioEditorObjectFiltering {
  display: flex;
  align-items: center;
  justify-content: space-between;
  .objFilterLeftContainer {
    display: flex;
    .objFilterTitle {
      font-size: 14px;
      display: flex;
      align-items: center;
    }
    .objFilterBtnList {
      display: flex;
      .objFilterBtnItem {
        width: 22px;
        height: 22px;
        margin-left: 4px;
        cursor: pointer;
        user-select: none;
      }
    }
    .objFilterPlaceSelect {
      width: 120px;
      border: 1px solid #939393;
      margin-left: 8px;
      font-size: 12px;
    }
  }
  .objFilterRightContainer {
    display: flex;
    justify-content: space-between;
    width: 124px;
  }
}
</style>