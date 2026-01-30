<template>
    <div class="mapLevelManagePopupWrapper">
        <mapLevelManagePopup  class="mapLevelManagePopup" v-show="showType==='mapLevel'" :ML="ML" @close="close"/>
    </div>
</template>

<script>
import mapLevelManagePopup from "./mapLevelManage.vue"

export default {
    components:{mapLevelManagePopup, },
    props:["ML"],
    data(){
        return{
            showType:"none"//
        }
    },
    methods:{
        openMapLevelManagePopup (){
            this.showType = 'mapLevel'
        },
        close(){
            this.showType = "none"
        }
        
    }
}
</script>

<style lang='scss' scoped>
.mapLevelManagePopupWrapper{
    .mapLevelManagePopup{
        position: fixed;
        left: 480px;
        top: 10px;
    }
}


</style>
