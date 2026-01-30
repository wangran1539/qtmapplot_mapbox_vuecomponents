<!--
 * @Date: 2023-10-19 14:45:34
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-10-23 19:59:17
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\qtMapStyle\mapView.vue
-->
<template>
  <!-- 地图视图 -->
  <div class="smallMode">
    <div class="smallMode_head">数据导入</div>
    <div class="smallMode_body">
      <form>
        <label for="type1" style="float: left; padding-top: 5px">数据</label>
        <qtSelect v-model="defaultZoom" :selectList="options" class="slt0">
        </qtSelect>
        <label for="type1">时间</label>
        <select name="" id="type1" class="slt">
          <option value="开源数据" selected>2023/12/12 08:00</option>
          <option value="数据">数据</option>
          <option value="数据">数据</option></select
        ><br />
        <label for="name">搜索</label>
        <input class="ipt" value="关键词" type="text" id="name" /><br />
        <label for="type1"></label>
        <select name="" id="type1" class="slt1">
          <option value="开源数据" selected>所有类型</option>
          <option value="数据">数据</option>
          <option value="数据">数据</option>
        </select>
        <select name="" id="type1" class="slt1">
          <option value="开源数据" selected>所有区域</option>
          <option value="数据">数据</option>
          <option value="数据">数据</option>
        </select>
        <select name="" id="type1" class="slt1">
          <option value="开源数据" selected>所有国家</option>
          <option value="数据">数据</option>
          <option value="数据">数据</option>
        </select>
      </form>
    </div>
  </div>
</template>
 
<script>
import svgConfig from "@p/svgConfig.js";
import * as mapStyleApi from "@p/http/qtMapStyleApi";
export default {
  props: ["http", "baseUrl"],
  data() {
    return {
      val: "",
      defaultZoom: "Product_Real_AirPlace",
      options: [],
      form: {
        options: [],
        name: "",
        region: "",
        date1: "",
        date2: "",
        delivery: false,
        type: [],
        resource: "",
        desc: "",
      },
      svgConfig,
    };
  },
  mounted() {
    this.getData();
  },
  watch: {
    defaultZoom(item1) {
      this.$emit("updateVal", item1);
    },
  },
  methods: {
    getData() {
      const rr = mapStyleApi.getMonitorList(this.http, this.baseUrl);
      const option = this.options;
      rr.then((res) => {
        if (res.data && res.data.code == "200" && res.data.data) {
          res.data.data.forEach((item, index) => {
            if (index === 0) {
              this.defaultZoom = item.channelId;
            }
            option.push({
              value: item.channelId,
              label: item.channelName,
            });
          });
        }
      });
    },
  },
  beforeDestroy() {},
};
</script>

<style lang="scss" scoped>
.ipt {
  font-size: 20px;
  padding: 5px;
  padding-right: 32px;
  margin-top: 10px;
  margin-left: 5px;
}

.slt0 {
  height: 30px;
  padding: 5px;
  margin-top: 10px;
  margin-left: 5px;
  font-size: 20px;
  padding-right: 0px;
}
.slt {
  margin-top: 10px;
  margin-left: 5px;
  font-size: 20px;
  padding: 5px;
  padding-right: 98px;
}

.slt1 {
  margin-top: 10px;
  font-size: 17px;
  padding: 5px;
  margin-right: 6px;
  padding-right: 5px;
}
.btn {
  text-align: center;
  padding-left: 10px;
  padding-right: 10px;
  margin-left: 100px;
  font-size: 15px;
  margin-top: 10px;
  padding-top: 5px;
  padding-bottom: 5px;
}
.smallMode {
  width: 100%;
  display: flex;
  flex-direction: column;
  margin-top: 20px;
  font-size: 20px;
  .smallMode_head {
    color: #3074b0;
    font-weight: bold;
  }
  .smallMode_body {
    padding: 10px 10px 20px 20px;
    box-sizing: border-box;
  }
}
</style>