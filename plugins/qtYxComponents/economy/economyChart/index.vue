<template>
  <div>
    <div class="border" v-show="borderShow">
      <div class="view">
        <div class="view_head" v-drag>
          {{ title }}
        </div>
        <div class="view_body" ref="dom">
          <!-- 树结构 -->
          <!-- <div class="body_tree">
            <div class="tree_title">国家立场</div>
            <div class="tree-node" v-for="o in gjlcData" :key="o.index">
              <el-checkbox v-model="o.checked" @change="checkChange(o)"></el-checkbox>
              <div :style="`background-color:${o.color}`" style="width: 20px; height: 20px"></div>
              <span>{{ o.label }}</span>
            </div>
          </div> -->
          <!-- 饼结构 -->
          <div class="body_pie">
            <div class="pie_title">评估类型：经济</div>
            <div class="pie">
              <el-radio v-model="radio" :label="1" @input="changeRadio()">民生支持</el-radio>
              <div class="radioDiv">
                <div class="flex" v-for="(item, key) in echartsData1" :key="key">
                  <div><img class="imgClass" :src="item.image" /></div>
                  <div class="textClass">{{ item.title }}</div>
                </div>
              </div>
              <el-radio v-model="radio" :label="2" @input="changeRadio()">军事支持</el-radio>
              <div class="radioDiv">
                <div class="flex" v-for="(item, key) in echartsData2" :key="key">
                  <div><img class="imgClass" :src="item.image" /></div>
                  <div class="textClass">{{ item.title }}</div>
                </div>
              </div>
            </div>
            <div>
              <el-switch style="display: block; padding: 5px 0" v-model="zycbValue" active-text="重要国家资源储备统计"></el-switch>
              <el-switch style="display: block; padding: 5px 0" v-model="czcbValue" active-text="重要国家财政储备统计"></el-switch>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="zycbPic" v-show="zycbValue" :style="'background-image:url(' + zycbPic + ')'"></div>
    <div class="czcbPic" v-show="czcbValue" :style="'background-image:url(' + czcbPic + ')'"></div>
  </div>
</template>
 
<script>

import echartsConfig from "./config";
import { jjts, gjczcb, GFYZData } from "./jjts";
let yearChange;
export default {
  props: {
    title: {
      type: String,
      default: "态势显控",
    },
    baseUrl: {
      type: Object,
      default: {}
    }
  },
  data () {
    return {
      // 国家立场
      gjlcData: GFYZData.gjlcData,
      mszc: ["foodstuff", "minerals", "finance", "rese_force"],
      jszc: [
        "war_force",
        "reso_force",
        "tech_force",
        "fina_force",
        "tran_force",
        "steel",
      ],
      colorMszc: ["#76bd07", "#702ff5", "#d46e00", "#545454"],
      colorJszc: [
        "#008886",
        "#de5e00",
        "#6db428",
        "#8b0480",
        "#2a48fe",
        "#43bfd5",
      ],
      echartsData1: [
        { title: "粮食", image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/a1.png` },
        { title: "矿产", image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/a2.png` },
        { title: "金融", image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/a3.png` },
        { title: "钢铁", image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/a4.png` },
      ],
      echartsData2: [
        { title: "后备力", image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/a5.png` },
        { title: "军工力", image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/a6.png` },
        { title: "资源力", image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/a7.png` },
        { title: "科技力", image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/a8.png` },
        { title: "财政力", image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/a9.png` },
        { title: "运输力", image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/a10.png` },
      ],
      radio: 1,
      zycbValue: false,
      czcbValue: false,
      borderShow: false,
      zycbPic: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/23.png`,
      czcbPic: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jjzt/33.png`,
    };
  },
  mounted () {
    // pubsub.subscribe("loadComplete", (res, data) => {
    //   this.addToMap();
    // });
  },
  methods: {
    getTreeNodeDom () {
      return this.$refs.dom;
    },
    // 添加柱状图
    addToMap (year) {
      let echartJjts = this.optionJjsj(year);
      echartsConfig.initJSZCData(echartJjts);
    },
    //删除柱状图
    remove () {
      echartsConfig.clearJSZC();
      this.borderShow = false;
    },

    //评估类型切换
    changeRadio () {
      this.remove();
      this.addToMap(yearChange);
      this.$parent.$refs.chartsTable.getData(this.radio, yearChange)
    },
    //国家立场显隐
    checkChange (option) {
      let check = option.checked;
      let id = option.layerIds;
      switch (check) {
        case true:
          window.map.setLayoutProperty(id, "visibility", "visible");
          break;
        case false:
          window.map.setLayoutProperty(id, "visibility", "none");
          break;
        default:
          break;
      }
    },
    //echar图的option
    optionJjsj (year) {
      let mszc = null;
      let color = null;
      //勾选确认柱状图显示哪些数据
      if (this.radio == "1") {
        mszc = this.mszc;
        color = this.colorMszc;
      } else {
        mszc = this.jszc;
        color = this.colorJszc;
      }
      let mapData = [];
      //遍历geogson数据给echart赋值
      for (let item of jjts.features) {
        //echart的series数据
        let series = this.organJjsj(item.properties, mszc, color, year);

        let temp = {
          index: 156,
          country: item.properties.coun_name,
          coordinates: item.geometry.coordinates,
          icon: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/guoqi/${item.properties.coun_name}.svg`,
          style: { width: "130px", height: "90px" },
          option: {
            animation: false,
            xAxis: {
              type: "category",
              data: ["1"],
              axisLine: {
                show: false,
              },
              axisTick: {
                show: false,
              },
              axisLabel: {
                formatter: function (value) {
                  return "{" + value + "| }    " + item.properties.coun_name;
                },
                rich: {
                  1: {
                    backgroundColor: {
                      image: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/guoqi/${item.properties.coun_name}.svg`

                    },
                    height: 16,
                  },
                },
                backgroundColor: "rgb(227,227,227)",
                borderColor: "#ffffff",
                borderWidth: 1,
                width: 100,
                height: 30,
                margin: 1,
              },
            },
            yAxis: {
              type: "value",
              show: false,
            },
            grid: {
              left: "1%",
              right: "1%",
              bottom: "1%",
              top: "5%",
              containLabel: true,
            },
            series: series,
            attributes: {
              country: item.properties.coun_name,
              type: "economy"
            }
          },
        };
        mapData.push(temp);
      }
      return mapData;
    },

    //组织series数据
    organJjsj (feature, mszc, color, year) {
      let series = [];
      yearChange = year;
      year = year > 2009 ? year - 2010 : 0;
      for (let item in mszc) {
        let obj = {
          data: [
            {
              value: feature[mszc[item]][year],
              itemStyle: {
                color: {
                  colorStops: [
                    {
                      offset: 0,
                      color: color[item],
                    },
                    {
                      offset: 1,
                      color: color[item],
                    },
                  ],
                  x: 0,
                  y: 0,
                  x2: 0,
                  y2: 1,
                  type: "linear",
                  global: false,
                },
                borderWidth: 2,
                borderColor: "rgb(255,255,255)",
              },
            },
          ],
          type: "bar",
          background: true,
          backgroundStyle: {
            color: "rgba(180, 180, 180, 0.2)",
          },
          barCategotyGap: 60,
        };
        series.push(obj);
      }
      return series;
    },
  },
  beforeDestroy () { },
};
</script>

<style lang="scss" scoped>
.border {
  user-select: none;
  border-radius: 10px;
  background-color: rgba(255, 255, 255, 0.5);
  padding: 10px;
  position: absolute;
  right: 2rem;
  top: 4rem;
  width: 15rem;
  height: 40rem;
  z-index: 99;

  .view {
    border: 1px solid black;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;

    .view_head {
      display: flex;
      flex-direction: row;
      justify-content: space-evenly;
      align-items: center;
      border-bottom: 1px solid black;
      background-color: white;
      width: 100%;
      height: 2rem;
    }


  }
}

.view_body {
  width: 100%;
  height: calc(100% - 2rem);
  background-color: aliceblue;
  display: flex;
  flex-direction: column;
  font-size: 16px;

  .body_tree {
    width: 80%;
    margin: 3% 7%;

    .tree_title {
      margin-bottom: 3%;
    }

    .tree-node {
      display: flex;
      padding-bottom: 5px;
      padding-left: 15px;

      div {
        margin-left: 5px;
      }

      img {
        margin-left: 5px;
      }

      span {
        margin-left: 5px;
      }
    }
  }

  .body_pie {
    width: 80%;
    margin-left: 7%;

    .pie_title {
      margin-bottom: 3%;
    }

    .pie {
      .el-radio {
        padding-left: 15px;
        font-weight: 600;

        .el-radio__label {
          font-size: 16px;
        }
      }

      .radioDiv {
        width: 100%;
        padding: 10px 20px;

        .flex {
          display: flex;

          .imgClass {
            width: 20px;
            padding-left: 30px;
          }

          .textClass {
            padding-left: 10px;
          }
        }
      }
    }
  }
}

.zycbPic {
  position: absolute;
  left: 15px;
  bottom: 9rem;
  z-index: 10;
  width: 26rem;
  height: 36rem;
  background-size: 100% 100%;
}

.czcbPic {
  position: absolute;
  left: 28rem;
  bottom: 9rem;
  z-index: 10;
  width: 25rem;
  height: 36rem;
  background-size: 100% 100%;
}
</style>