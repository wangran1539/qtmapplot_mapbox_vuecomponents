<template>
  <div class="qt-senior-plot-panel">
    <p>工具分类</p>
    <div v-for="(item,index) in menuConfig" :key="index" class="qt-senior-plot-panel-list">
      <div v-if="item.type === 9" :class="item.direction==='v'?'qt-split-v':'qt-split-h'"></div>
      <div v-else-if="item.type === 0" class="qt-senior-plot-tools">
        <div class="qt-senior-plot-label-list">
          <div class="qt-senior-plot-label " v-if="(typeof item.label) === 'string'">{{ item.label }}</div>
          <div class="qt-senior-plot-label " v-else v-for="(l,i) in item.label" :key="i">{{ l }}</div>
        </div>
        <div class="qt-senior-plot-tools-panel">
          <div  v-for="(citem,cindex) in item.children" :key="cindex"
               class="qt-senior-plot-icon-panel" @click="handleMenuClick(citem,$event)">
                <div v-if="item.children" v-html="citem.icon" class="qt-senior-plot-icon"
                 :style="{ backgroundColor: !citem.icon ? '#0D5DA4' : '' }" :title="citem.label"></div>
          </div>
        </div>
      </div>
    </div>
    <qtPlaceNamePositioning :http="http" :baseUrl="baseUrl"
                            v-if="menuSelected && menuSelected.key === 1"
                            :icon="menuSelected ? menuSelected.icon:null"
                            :label="menuSelected ? menuSelected.label:null"/>
    <qtCoordinatePositioning :http="http" :baseUrl="baseUrl"
                             v-if="menuSelected && menuSelected.key === 2"
                             :icon="menuSelected ? menuSelected.icon:null"
                             :label="menuSelected ? menuSelected.label:null"/>
    <qtRelationshipConnections :http="http" :baseUrl="baseUrl"
                               v-if="menuSelected && menuSelected.key === 3"
                               :icon="menuSelected ? menuSelected.icon:null"
                               :label="menuSelected ? menuSelected.label:null"/>
    <qtCapacityRange :http="http" :baseUrl="baseUrl"
                     v-if="menuSelected && menuSelected.key === 4"
                     :icon="menuSelected ? menuSelected.icon:null"
                     :label="menuSelected ? menuSelected.label:null"
                     :abilityData="abilityData"
    />
    <qtEnvelopeRegion :http="http" :baseUrl="baseUrl"
                      v-if="menuSelected && menuSelected.key === 5"
                      :icon="menuSelected ? menuSelected.icon:null"
                      :label="menuSelected ? menuSelected.label:null"/>
    <qtLineSegmentTruncation :http="http" :baseUrl="baseUrl"
                             v-if="menuSelected && menuSelected.key === 6"
                             :icon="menuSelected ? menuSelected.icon:null"
                             :label="menuSelected ? menuSelected.label:null"/>
    <qtJoinLine :http="http" :baseUrl="baseUrl"
                v-if="menuSelected && menuSelected.key === 7"
                :icon="menuSelected ? menuSelected.icon:null"
                :label="menuSelected ? menuSelected.label:null"/>
    <qtShapeCombination :http="http" :baseUrl="baseUrl"
                        v-if="menuSelected && menuSelected.key === 8"
                        :icon="menuSelected ? menuSelected.icon:null"
                        :label="menuSelected ? menuSelected.label:null"/>
    <qtLocation class="qtLocation" :http="http" :baseUrl="baseUrl" @close="menuSelected=null"
                v-if="menuSelected && menuSelected.key === 11"/>
    <qtAreaSplit :http="http" :baseUrl="baseUrl"
                 v-if="menuSelected && menuSelected.key === 9"
                 :icon="menuSelected ? menuSelected.icon:null"
                 :label="menuSelected ? menuSelected.label:null"/>
    <qtBuffer :http="http" :baseUrl="baseUrl"
                 v-if="menuSelected && menuSelected.key === 10"
                 :icon="menuSelected ? menuSelected.icon:null"
                 :label="menuSelected ? menuSelected.label:null"/>
    <qtOccupationArea :http="http" :baseUrl="baseUrl"
              v-if="menuSelected && menuSelected.key === 30"
              :icon="menuSelected ? menuSelected.icon:null"
              :label="menuSelected ? menuSelected.label:null"/>
  </div>
</template>
<script>
import { getDataSet } from "@p/http/qtZzsj.js";
import svgConfig from '@p/svgConfig'
import qtPlaceNamePositioning from "./components/qtPlaceNamePositioning.vue";
import qtCoordinatePositioning from "./components/qtCoordinatePositioning.vue";
import qtRelationshipConnections from "./components/qtRelationshipConnections.vue";
import qtCapacityRange from "./components/qtCapacityRange.vue";
import qtEnvelopeRegion from "./components/qtEnvelopeRegion.vue";
import qtLineSegmentTruncation from "./components/qtLineSegmentTruncation.vue";
import qtJoinLine from "./components/qtJoinLine.vue";
import qtShapeCombination from "./components/qtShapeCombination.vue";
import qtAreaSplit from "./components/qtAreaSplit.vue";
import qtBuffer from "./components/qtBuffer.vue";
import qtOccupationArea from "./components/qtOccupationArea.vue";
export default {
  name: 'qtSeniorPlot',
  props: ["http", "baseUrl"],
  components: {
    qtPlaceNamePositioning,
    qtCoordinatePositioning,
    qtRelationshipConnections,
    qtCapacityRange,
    qtEnvelopeRegion,
    qtLineSegmentTruncation,
    qtJoinLine,
    qtShapeCombination,
    qtAreaSplit,
    qtBuffer,
    qtOccupationArea
  },
  data() {
    return {
      menuConfig: [
        {
          id: 2,
          label: "标注类",
          type: 0,
          icon: null,
          children: [
            {id: 12, label: "地名定位", icon: svgConfig.qtPlaceNamePositioningSvg, type: 2, disable: false, key: 1},
            {id: 13, label: "坐标定位", icon: svgConfig.qtCoordinatePositioningSvg, type: 2, disable: false, key: 2},
            // {id: 19, label: "定位标绘", icon: null, type: 2, disable: false, key: 11},
          ]
        },
        
        {
          id: 6,
          label: "线面类",
          type: 0,
          icon: null,
          children: [
            {id: 22, label: "线段截取", icon: svgConfig.qtLineSegmentTruncationSvg, type: 2, disable: false, key: 6},
            {id: 23, label: "线段连线", icon: svgConfig.qtJoinLineSvg, type: 2, disable: false, key: 7},
            {id: 24, label: "形状组合", icon: svgConfig.qtShapeCombinationSvg, type: 2, disable: false, key: 8},
            {id: 25, label: "区域分割", icon: svgConfig.qtAreaSplitSvg, type: 2, disable: false, key: 9},
            {id: 27, label: "占领区", icon: svgConfig.qtOccupationAreaSvg, type: 2, disable: false, key: 30},
            {id: 26, label: "缓冲区", icon: svgConfig.qtBufferSvg, type: 2, disable: false, key: 10},
          ]
        },
        {
          id: 4,
          label: ["关系", "能力类"],
          type: 0,
          icon: null,
          children: [
            {id: 16, label: "关系连线", icon: svgConfig.qtRelationshipConnectionsSvg, type: 2, disable: false, key: 3},
            {id: 17, label: "能力范围", icon: svgConfig.qtCapacityRangeSvg, type: 2, disable: false, key: 4},
            {id: 18, label: "包络区域/线", icon: svgConfig.qtEnvelopeRegionSvg, type: 2, disable: false, key: 5},
          ]
        },
      ],
      menuSelected: null,
      abilityData: []
    };
  },
  created() {
    this.getData();
  },
  mounted() {
    this.menuSelected = {id: 12, label: "地名定位", icon: svgConfig.qtPlaceNamePositioningSvg, type: 2, disable: false, key: 1}
  },
  methods: {
    // 获取装备列表集合
    getData() {
      getDataSet(this.http, this.baseUrl, 0, true, "", true).then((res) => {
        if (
          res.data &&
          res.data.code === 200 &&
          res.data.result &&
          res.data.result.length > 0
        ) {
          let result = res.data.result.find((r) => r.name === "装备平台");
          if (result && result.id) {
            getDataSet(this.http, this.baseUrl, result.id, true, "", true).then(
              (res) => {
                if (
                  res.data &&
                  res.data.code === 200 &&
                  res.data.result &&
                  res.data.result.length > 0
                ) {
                  this.abilityData = res.data.result;
                }
              }
            );
          }
        }
      });
    },
    handleMenuClick(item) {
      if (item.disable && !item.key) return;
      this.menuSelected = item;
      try {
        if (!QTMap || !QTMap.QTAdvancedMapUtils) {
          console.warn("高级工具未加载")
        }
        if (!QTMap.QTAdvancedMapUtils.status) {
          console.warn("高级工具未初始化")
        }
      } catch (e) {
        console.error("高级工具加载异常，检查功能引用")
      }
    },
  }
}
</script>
<style lang="scss" scoped>
.qt-senior-plot-panel {
  width: 85%;
  height: 100%;
  position: relative;
    margin: 10px auto;
    p{
      width: fit-content;
      font-size: 16px;
      color: rgb(13, 93, 164);
      transform: translate(-50%,-10px);
    }
  .qt-senior-plot-panel-list {
    width: 100%;
    display: flex;
    flex-direction: column;
    .qt-senior-plot-tools {
      display: flex;
      flex-direction: row;
      height: 50px;
      background-color: #fff;
      border-top: #252525 solid 1px;
      align-items: center;
      .qt-senior-plot-label-list {
        text-align: center;
        width: 60px;
        display: inline-grid;
        align-content: center;
        height: 100%;
        background-color: #dfdfdf;
        box-sizing: border-box;
        padding: 0 2px;
        .qt-senior-plot-label {
          font-size: 14px;
          width: 100%;
          height: 100%;
        }
      }

      .qt-senior-plot-tools-panel {
        display: flex;
        flex-direction: row;

        .qt-senior-plot-icon-panel {
          margin-left: 5px;
        }
      }
    }
  }
}

.qt-senior-plot-icon {
  width: 30px;
  height: 30px;
  cursor: pointer;
  margin-right: 6px;
}

.qt-split-h {
  height: 0.1px;
  background-color: gray;
  width: 100%;
  margin: 12px 0px;
}

.qt-split-v {
  width: 0.1px;
  background-color: gray;
  height: 100%;
  margin-top: 10px;
}
</style>