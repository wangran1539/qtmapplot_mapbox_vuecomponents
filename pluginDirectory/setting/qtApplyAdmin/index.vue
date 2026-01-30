<template>
    <div class="qtApplyAdminWrapper">
        <countryColorAdmin class="qaaCountryColorAdmin" :CC='CC' :CM="CM" :http='http' :baseUrl='baseUrl'/>
        <qtMapViewManagement class="qaaQtMapViewManagement" :http="http" :baseUrl="baseUrl" />
        <div class="qaaConfigurationManagement">
            <div class="qaaConfigurationManagementTitle">其他配置管理</div>
            <div class="qaaConfigurationManagementBtnContainer">
                <div class="qaaConfigurationManagementBtn" @click="openPopup('countryManage')">国家/地区管理</div>
                <div class="qaaConfigurationManagementBtn" @click="openPopup('styleManage')">标号样式管理</div>
                <div class="qaaConfigurationManagementBtn"  @click="openPopup('mapLevel')"> 地图层级管理</div>
                <div class="qaaConfigurationManagementBtn" @click="openPopup('regionManage')" >区域管理</div>
            </div>
        </div>
        <popup ref="popupRef" :ML="ML"/>
    </div>
</template> 
 
<script> 
import pluginsManager from "@p/js/manager";
import qtMapViewManagement from './qtMapViewManagement.vue';
import countryColorAdmin from './countryColorAdmin.vue';
import popup from "./popup/index.vue"


export default {
    name: "qtApplyAdmin",
    props:['http','baseUrl'],
    components: { qtMapViewManagement, countryColorAdmin, popup },
    data(){
        return {}
    },
    created () {
        this.CC = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: 'countryColorAdmin'
        })
        this.ML = pluginsManager.addClass({ CLASS: "mapLevel"});
        this.CM = pluginsManager.addClass({ CLASS: "countryManagement"});
    },
    methods:{
        openPopup(type){
            this.$refs.popupRef.openPopup(type)
        },
    }
};
</script>

<style lang='scss' scoped>
.qtApplyAdminWrapper {
    width: 100%;
    height: 100%;
    position: relative;
    display: flex;
    flex-direction: column;
    grid-gap: 10px;
    .qaaCountryColorAdmin{
        height: 42%;
    }
    .qaaQtMapViewManagement{
        flex: 1;
        height: 42%;
    }
    .qaaConfigurationManagement {
        margin-bottom: 40px;
       
        .qaaConfigurationManagementTitle{
            color: #0d5da4;
            font-weight: bold;
        }
        .qaaConfigurationManagementBtnContainer {
            margin:10px 0px 0px 20px ;
            display: grid;
            grid-template-columns: 1fr 1fr;
            grid-gap: 10px;
            .qaaConfigurationManagementBtn {
                height: 30px;
                border: 1px solid #4d4d4d;
                background: #e6e6e6;
                border-radius: 6px;
                cursor: pointer;
                user-select: none;
                display: flex;
                justify-content: center;
                align-items: center;
                padding: 0 20px;
            }
        }
    }
}
</style>