<!--
 * @Date: 2023-10-19 11:39:48
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-10-24 11:01:38
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\qtMapStyle\index.vue
-->
<template>
  <div class="mapstyle">
    <!-- 地图数据 -->
    <dataSet ref="dataSet" :http="http" :baseUrl="baseUrl"></dataSet>
    <!-- 地图视图 -->
    <dataImport ref="dataImport"></dataImport>
  </div>
</template>
 
<script>
import dataSet from "./dataSet.vue";
import dataImport from "./dataImport.vue";
export default {
  name: "qtMonitor",
  props: ["http", "baseUrl"],
  components: {
    dataSet,
    dataImport,
  },
  data() {
    return {};
  },
  mounted() {},
  methods: {},
  beforeDestroy() {},
};
</script>

<style scoped>
.mapstyle {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}
</style>