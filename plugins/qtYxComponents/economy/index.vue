<!--
 * @Date: 2023-10-07 15:06:01
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-10-09 14:35:24
 * @FilePath: \qtmapts_commonmainframe_pure\src\views\politice\index.vue
-->
<template>
  <div class="economy_page" v-show="visible">
    <!-- 时间轴组件 -->
    <timeLine class="tspageTimeLine" ref="timeline" v-if="timeLineVisible" :defaultStartTime="startTime"
      :defaultEndTime="endTime" :customList="customList" :eventList="eventList" :isSpeed="false" :isPause="true"
      @change="timeChange"></timeLine>
    <!-- 态势显控组件 -->
    <economyChart ref="economyChart" :baseUrl="baseUrl"></economyChart>
    <chartsTable class="chartsTable" v-show="chartsTableVisible" @close="chartsTableVisible = false" ref="chartsTable"
      :baseUrl="baseUrl">
    </chartsTable>
  </div>
</template>
 
<script>
import { YXUtils } from '../utils';
import timeLine from "./tsbhTimeLine.vue";
import economyChart from "./economyChart/index.vue";
import chartsTable from "./economyChart/chartTable.vue";
import { friendData } from './economyChart/friend'

export default {
  props: ['baseUrl'],
  components: {
    timeLine,
    economyChart,
    chartsTable,
  },
  data () {
    return {
      visible: false,
      startTime: 1276458713752,
      endTime: 1676631513752,
      customList: [],
      eventList: [
        {
          title: "示例1",
          startTime: 1676501913752,
          endTime: 1676511933752,
          color: "red",
        },
        {
          title: "示例2",
          startTime: 1676523513752,
          endTime: 1676533533752,
          color: "blue",
        },
        {
          title: "示例3",
          startTime: 1676545113752,
          endTime: 1676555133752,
          color: "pink",
        },
        {
          title: "示例4",
          startTime: 1676566713752,
          endTime: 1676576733752,
          color: "yellow",
        },
      ],
      layerDict: [
        "world_land_polygon_zhuan_china", "world_land_polygon_zhuan_usa", "world_land_polygon_zhuan_friend"
      ],
      chartsTableVisible: false,
      friendcountry: [], //友好国家数据
      zztsData: [], //政治态势数据
      timeLineVisible: false,
    };
  },
  mounted () {
    this.getfriendCountry();
  },
  methods: {
    getTreeNodeDom () {
      return this.$refs.economyChart.getTreeNodeDom();
    },
    addToMap () {
      YXUtils.setCameraByName('全局视角')
      this.visible = true;
      this.timeLineVisible = true;
      this.$refs.economyChart.addToMap();
      YXUtils.setVisibleLayer(this.layerDict, true)
      // var node = { 临时注释
      //   id: "gjlc", children: [
      //     { id: 'gjlc_zg' }, { id: 'gjlc_zzwdgj' }, { id: 'gjlc_fdwdgj' }, { id: 'gjlc_zl' }, { id: 'gjlc_mgjmm' }
      //   ]
      // }
      // var components = window.specialMapControlObj.getRegisterByName('eventTree')
      // if (components) {
      //   components.selectNode(node, true)
      // }
    },
    remove () {
      // this.$nextTick(() => {
      if (this.$refs.economyChart) {
        this.$refs.economyChart.remove();
      }
      this.timeLineVisible = false;
      this.chartsTableVisible = false;
      this.visible = false;
      YXUtils.setVisibleLayer(this.layerDict, false)
      // var node = {   临时注释
      //   id: "gjlc", children: [
      //     { id: 'gjlc_zg' }, { id: 'gjlc_zzwdgj' }, { id: 'gjlc_fdwdgj' }, { id: 'gjlc_zl' }, { id: 'gjlc_mgjmm' }
      //   ]
      // }
      // var components = window.specialMapControlObj.getRegisterByName('eventTree')
      // if (components) {
      //   components.selectNode(node, false)
      // }
      // });
    },
    open () {
      this.addToMap();
    },
    close () {
      this.remove();
    },
    //获取友好国家数据
    getfriendCountry () {
      
      this.friendcountry = friendData.features;

    },
    //时间改变时触发
    timeChange (time) {
      if (window.map._loaded === true && this.timeLineVisible === true) {
        let year = new Date(time).getFullYear();
        //支持国家改变
        this.changeFriendCountry(year);
        //地图上echart图上图改变
        this.changeEchart(year);
        this.$refs.chartsTable.getData(this.$refs.economyChart.radio, year);
      }
    },
    //测试回调
    startCallback () {
      this.$refs.timeline.playBtnClick();
    },
    //友好国家随年份改变
    changeFriendCountry (year) {
      let friend = window.map.getLayer("world_land_polygon_zhuan_friend");
      if (friend && friend.visibility === "visible") {
        let currentYearData = this.friendcountry.find((item) => {
          return item.properties.year == year;
        });
        let filter = ["in", "name"];
        currentYearData.properties.country.forEach((item) => {
          filter.push(item);
        });
        window.map.setFilter("world_land_polygon_zhuan_friend", filter);
      }
    },
    changeEchart (year) {
      this.$refs.economyChart.remove();
      this.$refs.economyChart.addToMap(year);
    },
  },
  beforeDestroy () { },
};
</script>

<style lang="scss" scoped>
.tspageTimeLine {
  // display: flex;
  // z-index: 99;
  // position: absolute;
  // width: 66%;
  // left: 50%;
  // justify-content: center;
  // bottom: 55px;
  // margin-left: -33%;

  display: flex;
  z-index: 99;
  position: absolute;
  /* width: 66%; */
  /* left: 50%; */
  justify-content: center;
  /* bottom: 55px; */
  /* margin-left: -33%; */
  width: 1500px;
  left: 385px;
  bottom: 20px;
}

.chartsTable {
  z-index: 99;
}
</style>