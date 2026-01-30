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
        <label for="name">数据名称：</label>
        <input class="ipt" type="text" id="name" /><br />
        <label for="type1">数据类型：</label>
        <select name="" id="type1" class="slt">
          <option value="开源数据" selected>开源数据</option>
          <option value="内部数据">内部数据</option></select
        ><br />
        <input type="button" class="btn" value="导入监控态势数据" />
      </form>
    </div>
  </div>
</template>
 
<script>
import svgConfig from "@p/svgConfig.js";
import { mapViewOption } from "./options.js";

export default {
  props: ["http", "baseUrl"],
  data() {
    return {
      form: {
        name: "",
        region: "",
        date1: "",
        date2: "",
        delivery: false,
        type: [],
        resource: "",
        desc: "",
      },
      mapViewOption: mapViewOption,
      svgConfig,
    };
  },
  mounted() {},
  methods: {},
  beforeDestroy() {},
};
</script>

<style lang="scss" scoped>
.ipt {
  font-size: 15px;
  padding: 5px;
  padding-right: 33px;
}

.slt {
  margin-top: 10px;
  font-size: 20px;
  padding: 5px;
  padding-right: 120px;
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
    padding: 10px 10px 40px 20px;
    box-sizing: border-box;
  }
}
</style>