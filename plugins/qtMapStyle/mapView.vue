<!--
 * @Date: 2023-10-19 14:45:34
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-10-23 19:59:17
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\qtMapStyle\mapView.vue
-->
<template>
  <!-- 地图视图 -->
  <div class="smallMode mapView">
    <div class="smallMode_head">地图视图</div>
    <!-- <div class="smallMode_body">
                <div class="button_view" v-for="(item, key) in mapViewOption" :key="key">
                    <div class="bgdiv" v-html="svgConfig[item.url]"> </div>
                    <label>{{ item.label }}</label>
                </div>
                
            </div> -->
    <div class="smallMode_body">
      <qtMapManage :http="http"
                   :baseUrl="baseUrl"></qtMapManage>
    </div>

  </div>
</template>
 
<script>
import svgConfig from '../svgConfig.js';
import { mapViewOption } from './options.js';

export default {
  props: ['http', 'baseUrl'],
  data () {
    return {
      mapViewOption: mapViewOption,
      svgConfig,
    }
  },
  mounted () {

  },
  methods: {

  },
  beforeDestroy () {

  }
}
</script>

<style lang="scss" scoped>
.smallMode {
  width: 100%;
  display: flex;
  flex-direction: column;
  margin-top: 20px;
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