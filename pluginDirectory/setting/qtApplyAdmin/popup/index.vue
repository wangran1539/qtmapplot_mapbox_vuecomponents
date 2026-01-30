<template>
    <div class="applyAdminManagePopupWrapper">
        <mapLevelManagePopup  class="applyAdminManagePopup" v-show="showType==='mapLevel'" :ML="ML" @close="close"/>
        <countryManagePopup   class="applyAdminManagePopup" v-show="showType==='countryManage'" @closeCountryDialog='close' />
        <regionManagePopup class="applyAdminManagePopup" ref="qtRegionManageDialog" v-if="showType==='regionManage'"  @close="close"/>
        <qtDialogWrapper class="qtStyleLibraryDialog" v-show="showType==='styleManage'" dialogTitle="标号样式管理"  :isShowClose="true" @close="close">
            <qtStyleLibraryManger :http='ML.R' :baseUrl='ML.UC' form="qtApplyAdmin"/>
        </qtDialogWrapper>
    </div>
</template>

<script>
import mapLevelManagePopup from "./mapLevelManage/index.vue"
import countryManagePopup from './countryManage/index.vue';
import regionManagePopup from './regionManage/index.vue'

export default {
    components:{mapLevelManagePopup, countryManagePopup,regionManagePopup},
    props:["ML"],
    data(){
        return{
            showType:"none"//
        }
    },
    methods:{
        openPopup (type){
            this.showType = type
        },
        close(){
            this.showType = "none"
        }
        
    }
}
</script>

<style lang='scss' scoped>
.applyAdminManagePopupWrapper{
    .applyAdminManagePopup{
        position: fixed;
        left: 480px;
        top: 10px;
    }
    .qtStyleLibraryDialog{
        position: fixed;
        left: 480px;
        top: 10px;
        height: 700px;
        width: 360px;
    }
}


</style>
