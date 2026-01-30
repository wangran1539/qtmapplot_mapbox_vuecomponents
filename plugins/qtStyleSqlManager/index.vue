<!--
 * @Date: 2023-10-21 18:23:55
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-11-10 15:17:06
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\qtStyleSqlManager\index.vue
-->
<template>
  <div class="styleManager">
    <!-- <imOrEx :http="http" :baseUrl="baseUrl"></imOrEx> -->
    <sysStyleSql :http="http" :baseUrl="baseUrl"></sysStyleSql>
    <abilityStyle></abilityStyle>
  </div>
</template>
 
<script>
import imOrEx from './importExport.vue';
import sysStyleSql from './sysStyleSql';
import abilityStyle from './abilityStyle.vue';
export default {
    props:['http','baseUrl'],
    name:'qtStyleSqlManager',
    components:{
        imOrEx,
        sysStyleSql,
        abilityStyle
    },
    data(){
        return{

        }
    },
    mounted(){

    },
    methods:{

    },
    beforeDestroy(){
        
    }
}
</script>

<style scoped>

</style>