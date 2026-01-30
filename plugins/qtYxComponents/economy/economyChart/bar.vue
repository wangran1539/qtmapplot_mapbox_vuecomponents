<template>
  <div class="barChart" ref="bar"></div>
</template>
 
<script>
export default {
  props: {
    xData: {
      type: Array,
      default: () => {
        return [2013, 2014, 2015, 2016, 2017, 2018];
      },
    },
    yData: {
      type: Array,
      default: () => {
        return [5, 6, 9, 4, 3, 7, 6];
      },
    },
    symbolArr: { 
      type: Array,
       default: () => {
        return [];
      },
    },
    color: {
      type: Array,
      default: () => {
        return [
          "#008886",
          "#de5e00",
          "#6db428",
          "#dc00ca",
          "#2a48fe",
          "#43bfd5",
        ];
      },
    },
  },
  watch: {
    xData() {
      this.init();
    },
  },
  data() {
    return {
      myChart: undefined,
    };
  },
  mounted() {},
  methods: {
    init() {
      let echarts = window.echarts;
      let chartDom = this.$refs.bar;
      this.myChart = echarts.init(chartDom);
      let that = this;
      let option = {
        xAxis: {
          type: "category",
          data: this.xData,
        },
        yAxis: {
          type: "value",
        },
        grid: {
          left: "10%",
          top: 30,
          bottom: 20,
        },
        series: [],
      };
      //柱状图样式
      let barSeries = {
        data: this.yData,
        type: "bar",
        label: {
          normal: {
            show: true,
            position: "top",
            textStyle: {
              color: "#fff",
            },
            offset: [0, 25],
          },
        },
        itemStyle: {
          normal: {
            color: function (params) {
              return that.color[params.dataIndex];
            },
            borderWidth: 2,
            borderColor: "#fff",
          },
        },
        markPoint: {
          data: this.symbolArr,
          symbolSize: [12, 12],
          symbolOffset: [0, -100],
          lable: {
            show: false,
          },
        },
      };
      option.series.push(barSeries);
      option && this.myChart.setOption(option, true);
    },
  },
  beforeDestroy() {
    this.myChart.dispose();
  },
};
</script>

<style lang="scss" scoped>
.barChart {
  width: 100%;
  height: 100%;
}
</style>