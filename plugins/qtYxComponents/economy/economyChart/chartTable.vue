<template>
  <div class="border" :style="{ left: clientX, top: clientY }">
    <div class="support">
      <div class="head">
        <img style="width: 25px;  margin-right: 5px;border: 1px #000 solid;" :src="src" />
        {{ country }}
        <div class="close" @click="closeWindow" :style="'background-image:url(' + closeImage + ')'"></div>
      </div>
      <div class="body">
        <div class="echart_arr">
          <div class="echarts_item" style="margin-top: 10px">
            <div class="echartsTitle" style="width: 15rem; margin-left: 12px">
              类型总图
            </div>
            <div class="echartsBody" ref="bar">
              <barChart :xData="xData" :yData="yData" :symbolArr="symbolArr" :color="color"></barChart>
            </div>
          </div>
          <div class="echarts_item" v-for="(item, key) in echartsData" :key="key">
            <div class="echartsTitle" :style="{ background: item.color }">
              {{ item.title }}
            </div>
            <div class="echartsBody">
              <img style="width: 100%; height: 130px" :src="item.image" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
 
<script>
import { YXUtils } from '../../utils';
import { jjts } from "./jjts";
import barChart from "./bar.vue";

let yearChange;
let radioChange;
let clickObj = null;
export default {
  components: {
    barChart,
  },
  props: ['baseUrl'],
  data () {
    return {
      echartsData: [],
      mszcArr: [
        {
          label: "粮食指标变化情况",
          value: "politics",
          color: "#007f7f",
          image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/chart4.png`
        },
        {
          label: "石油指标变化情况",
          value: "public_sup",
          color: "#8b0481",
          image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/chart5.png`
        },
        {
          label: "钢铁指标变化情况",
          value: "security",
          color: "#0000e6 ",
          image:`${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/chart6.png`
        },
      ],
      jszcArr: [
        {
          label: "后备兵力变化情况",
          value: "politics",
          color: "#007f7f",
          image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/chart1.png`
        },
        {
          label: "财政力变化情况",
          value: "public_sup",
          color: "#8b0481",
          image:`${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/chart2.png`
        },
        {
          label: "科技力变化情况",
          value: "security",
          color: "#0000e6",
          image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/chart3.png`
        },
      ],
      mszc: ["foodstuff", "minerals", "finance", "rese_force"],
      jszc: [
        "war_force",
        "reso_force",
        "tech_force",
        "fina_force",
        "tran_force",
        "steel",
      ],
      echartsData1: [
        { title: "粮食", image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/b1.png`, color: "#76bd07" },
        { title: "矿产", image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/b2.png`, color: "#702ff5" },
        { title: "金融", image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/b3.png`, color: "#d46e00" },
        { title: "钢铁", image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/b4.png`, color: "#545454" },
      ],
      echartsData2: [
        { title: "后备力", image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/b5.png`, color: "#008886" },
        { title: "军工力", image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/b6.png`, color: "#de5e00" },
        { title: "资源力", image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/b7.png`, color: "#6db428" },
        { title: "科技力", image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/b8.png`, color: "#dc00ca" },
        { title: "财政力", image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/b9.png`, color: "#2a48fe" },
        { title: "运输力", image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/b10.png`, color: "#43bfd5" },
      ],
      yData: [],
      xData: [],
      country: "美国",
      symbolArr: [],
      color: [],
      src: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/guoqi/美国.svg`,
      closeImage:`${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/close.png`,
      clientX: "30rem",
      clientY: "10rem",
    };
  },
  mounted () {
    YXUtils._judgeIfMapRenderComplete('loadComplete', (e) => {
      if (e) {
        window.mapSDK.on("click", (s, o, c) => {

          if (o.length > 0) {
            clickObj = o
            document.addEventListener("click", this.setOffect)
          }
          if (o.length > 0 && !o[0]._options.attributes && o[0]._options.styles[0].options.option.attributes.type == "economy") {
            this.$parent.chartsTableVisible = true;
            this.country =
              o[0]._options.styles[0].options.option.attributes.country; //国家名称
            this.src = configUrl.staticUrl + "/images/ZZWJ/guoqi/" + this.country + ".svg";
            this.getData(radioChange, yearChange);
          }
        });
      }
    })

  },
  methods: {
    setOffect (e) {
      if (clickObj && Array.isArray(clickObj)) {
        if (clickObj.length > 0 && !clickObj[0]._options.attributes && clickObj[0]._options.styles[0].options.option.attributes.type == "economy") {
          this.clientX = e.clientX + 100 + "px";
          this.clientY = e.clientY - 100 + "px";
          clickObj = null;
        }
      }

    },
    getData (radio, year) {
      let nameArr = null;
      this.echartsData = []; //柱状图echart图数据
      yearChange = year;
      radioChange = radio;
      year = year > 2009 ? year - 2010 : 0; //年份
      this.yData = []; //柱状图y轴数据
      this.xData = []; //柱状图x轴数据
      this.color = []; //柱状图颜色
      let countryObj = jjts.features.find(
        (r) => r.properties.coun_name == this.country
      );
      if (radio == "2") {
        //echart列表
        nameArr = this.jszcArr;
        //x轴分类值
        this.echartsData2.forEach((r, index) => {
          this.xData.push(r.title);
          //图标
          this.symbolArr.push({
            xAxis: index,
            yAxis: 0,
            symbol: "image://" + r.image,
          });
          //颜色
          this.color.push(r.color);
        });
        //y轴值
        for (let temp in this.jszc) {
          this.yData.push(countryObj.properties[this.jszc[temp]][year]);
        }
      } else {
        //echart列表
        nameArr = this.mszcArr;
        //x轴分类值
        this.echartsData1.forEach((r, index) => {
          this.xData.push(r.title);
          //图标
          this.symbolArr.push({
            xAxis: index,
            yAxis: 0,
            symbol: "image://" + r.image,
          });
          //颜色
          this.color.push(r.color);
        });
        //y轴值
        for (let temp in this.mszc) {
          this.yData.push(countryObj.properties[this.mszc[temp]][year]);
        }
      }

      nameArr.forEach((item) => {
        this.echartsData.push({
          title: item.label,
          color: item.color,
          image: item.image,
          //   xData: xData,
          //   yData: data[item.value],
        });
      });
      //   this.tableEchart();
    },
    closeWindow () {
      this.$emit("close");
    },

    //构建弹框里的echart柱状图
    tableEchart () {
      let echarts = window.echarts;
      let chartDom = this.$refs.bar;
     
      this.myChart = echarts.init(chartDom);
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
              return this.color[params.dataIndex];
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
  beforeDestroy () { },
};
</script>

<style lang='scss' scoped>
.border {
  width: 17rem;
  height: 46rem;
  padding: 10px;
  user-select: none;
  background: rgba(255, 255, 255, 0.6);
  position: absolute;
  right: 30rem;
  top: 10rem;
  border-radius: 10px;

  .support {
    width: calc(100% - 4px);
    height: calc(100% - 4px);
    border: 2px solid rgba(69, 162, 166, 1);
    display: flex;
    flex-direction: column;

    .head {
      font-size: 18px;
      font-weight: 600;
      height: 2rem;
      display: flex;
      background: rgba(255, 255, 255, 1);
      justify-content: center;
      align-items: center;
      border-bottom: 2px solid rgba(69, 162, 166, 1);

      .close {
        width: 20px;
        height: 20px;
        // background-image: url("/images/jjzt/close.png");
        background-size: 100% 100%;
        position: absolute;
        right: 25px;
        cursor: pointer;
      }
    }

    .body {
      height: calc(100% - 2rem);
      overflow-y: auto;
      overflow-x: hidden;
      background: rgba(235, 240, 243, 0.9);

      .support_view {
        width: 90%;
        margin: 2% 5%;
        height: 5rem;
        border-spacing: 0;
        border-collapse: collapse;
        border: 2px solid rgba(82, 98, 119, 1);

        .table_head {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-evenly;
        }
      }

      .echart_arr {
        width: 100%;

        .echarts_item {
          width: 100%;
          height: 170px;

          .echartsTitle {
            width: 10rem;
            font-size: 16px;
            height: 20px;
            border: 2px solid rgba(92, 110, 133, 1);
            background: rgba(132, 151, 176, 1);
            color: white;
            margin-left: 1rem;
            border-radius: 5px;
            display: flex;
            justify-content: space-evenly;
            align-items: center;
          }

          .echartsBody {
            height: 130px;
            width: 92%;
            padding: 4%;

            .barChart {
              width: 246px;
              height: 130px;
            }
          }
        }
      }
    }
  }
}
</style>