<!--
 * @Date: 2023-10-19 11:39:48
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-10-24 11:01:38
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\qtMapStyle\index.vue
-->
<template>
    <div class="mapstyle">
        <!-- 地图样式 -->
        <mapStyle ref="mapStyle" :http="http" :baseUrl="baseUrl" :mapStyleOption='mapStyleOption' @savaMapStatus='savaMapStatus' :getUserStyleData='getUserStyleData'></mapStyle>
        <!-- 地图投影 -->
        <mapProMode ref="mapProMode" :http="http" :baseUrl="baseUrl" @savaMapStatus='savaMapStatus' :getUserStyleData='getUserStyleData'></mapProMode>
        <!-- 地图数据 -->
        <!-- <qtMapStyleMapData ref="mapData" :http="http" :baseUrl="baseUrl"></qtMapStyleMapData> -->
        <!-- 地图视图 -->
        <mapView ref="mapView" :http="http" :baseUrl="baseUrl"></mapView>
        <!-- 地图图层管理 -->
        <qtMapLevelManagement ref="mapView" :http="http" :baseUrl="baseUrl"></qtMapLevelManagement>
    </div>
</template>
 
<script>
import mapProMode from './mapProMode.vue';
import mapStyle from './mapStyle';
import qtMapStyleMapData from './qtMapStyleMapData';
import mapView from './mapView';
import qtMapLevelManagement from '../qtMapLevelManagement/index.vue'
import {saveMapData,getMapStyleByUser,styleGetMapStyle} from '../http/qtMapManage'
import pluginsManager from "@p/js/manager";

export default {
    name: "qtMapStyle",
    props:['http','baseUrl'],
    components:{
        mapProMode,
        mapStyle,
        qtMapStyleMapData,
        mapView,
        qtMapLevelManagement
    },
    data() {
        return {
            getUserStyleData:{
                "projectionMode": '墨卡托',
                "styleId": '',
            },
            mapStyleOption:[]
        };
    },
    mounted() {
        this.styleGetMapStyleFun()
    },
    created(){
        pluginsManager.add(this,'qtMapStyle');
    },
    beforeDestroy(){
        pluginsManager.remove(this,'qtMapStyle');
    },
    methods: {
        styleGetMapStyleFun(){
            styleGetMapStyle(this.http, this.baseUrl).then((res) => {
                this.mapStyleOption = res.data.result || [];
                this.getMapStyleByUserFun()
            })
        },
        savaMapStatus(data){
            this.getUserStyleData = {...this.getUserStyleData, ...data}
            saveMapData(this.http, this.baseUrl,{...this.getUserStyleData,...data}).then((res) => {
                qtPluginsManager.refs.qtMapToolBar && qtPluginsManager.refs.qtMapToolBar.refreshUserMapState()
            });
        },
        getMapStyleByUserFun(){
            getMapStyleByUser(this.http, this.baseUrl).then((res) => {
                if(res.data.code === 200){
                    let classType = this.mapStyleOption[0].classType
                    if(res.data.result){
                        this.getUserStyleData = res.data.result
                        let data = this.mapStyleOption.find(r=> r.id === this.getUserStyleData.styleId)
                        if(data){
                            classType = data.classType
                        }
                    }else{
                        this.getUserStyleData = { styleId: this.mapStyleOption[0].id }
                    }
                    this.$refs.mapData.getData(classType);
                }
            });
        }
    },
    beforeDestroy() {},
};
</script>

<style scoped>
.mapstyle{
    width: 100%;
    height: 100%;
    /* display: flex;
    flex-direction: column; */
    /* overflow: auto; */
    /* overflow-x: hidden; */
}

</style>