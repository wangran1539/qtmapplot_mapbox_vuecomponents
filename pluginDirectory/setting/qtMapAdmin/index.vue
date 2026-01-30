<template>
    <div class="qtMapAdmiWrapper">
        <!-- 地图样式 -->
        <mapStyle ref="mapStyle" :MA="MA" :baseUrl="baseUrl"  />
        <!-- 地图投影 -->
        <mapProMode ref="mapProMode" :MA="MA" />
        <!-- 地图数据 -->
        <mapData :MA="MA" />
    </div>
</template>
 
<script>
import pluginsManager from "@p/js/manager";
import mapStyle from './mapStyle.vue';
import mapProMode from './mapProMode.vue';
import mapData from './mapData.vue';

export default {
    name: "qtMapAdmin",
    props: ['http', 'baseUrl'],
    components: {
        mapStyle,mapProMode,mapData
    },
    created () {
        this.MA = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: 'mapAdmin'
        })
       
    },
};
</script>

<style scoped>
.qtMapAdmiWrapper {
  width: 100%;
  height: 100%;
}
</style>