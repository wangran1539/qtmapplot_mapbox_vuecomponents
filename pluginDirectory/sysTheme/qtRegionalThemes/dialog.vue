<template>
    <!-- <div class="qtRegionalThemesDialogWrapper">
        <addRegionalThemesDialog/>
    </div> -->
    <qtDialogWrapper
        class="qtRegionalThemesDialogWrapper"
        v-if="dialogKey"
        :dialogTitle="dialogTitle[dialogKey]"
        :isShowClose="true"
        @close="closeDialog">
        <addRegionalThemesDialog v-if="dialogKey === 'addRegionalThemes'" class="addRegionalThemesDialog" :http="http" :baseUrl="baseUrl"  />
        <addThemesDataDialog class="addRegionalThemesDialog" :http="http" :baseUrl="baseUrl" v-if="dialogKey === 'addThemesDataFromSql' || dialogKey === 'addThemesDataFromExcel' || dialogKey === 'addThemesDataFromOtherSql'" :dialogKey="dialogKey"  :regionalThemesId="regionalThemesId" :otherSql="otherSql"/>
        <dataFieldDetailDialog v-if="dialogKey === 'addDataFieldDetailDialog'" class="addRegionalThemesDialog" ref="addDataFieldDetailDialog" :http="http" :baseUrl="baseUrl"  :dataFieldDetailData="dataFieldDetailData" :regionalThemesData="regionalThemesData" :echartTemplateList="echartTemplateList"/>
        <addDataFromHttp v-if="dialogKey === 'addDataFromHttp'"/>
  </qtDialogWrapper>
</template>

<script>
import addRegionalThemesDialog from './components/addRegionalThemesDialog.vue'
import addThemesDataDialog from "./components/addThemesDataDialog.vue"
import dataFieldDetailDialog from "./components/dataFieldDetailDialog.vue"
import addDataFromHttp from "./components/addDataFromHttp.vue"
export default {
    props:["http","baseUrl","echartTemplateList"],
    components:{
        addRegionalThemesDialog,
        addThemesDataDialog,
        dataFieldDetailDialog,
        addDataFromHttp
    },
    data(){
        return{
            dialogKey:'',
            dialogTitle:{
                "addRegionalThemes":"新建专题",
                "addThemesDataFromOtherSql":"从第三方库新增",
                "addDataFromHttp":"从HTTP新增",
                "addThemesDataFromSql":"从数据库新增",
                "addThemesDataFromExcel":"从外部文件新增",
                "addDataFieldDetailDialog":"数据栏配置"
            },
            regionalThemesId:"",
            otherSql:null,
            dataFieldDetailData:{},
            regionalThemesData:{}
        }
    },
    methods:{
        openDialog(key,param,param1){
            // 先处理param再赋值key
            this.dialogKey = key
            switch(key){
                case "addThemesDataFromSql":
                case "addThemesDataFromExcel":
                    this.regionalThemesId=param.regionalThemesId
                    break
                case "addDataFieldDetailDialog":
                    this.dataFieldDetailData=param
                    this.regionalThemesData=param1
                    this.$nextTick(()=>{
                        this.$refs.addDataFieldDetailDialog.open()
                    })
                    break
                case "addThemesDataFromOtherSql":
                    this.regionalThemesId=param.regionalThemesId
                    this.otherSql=param
                    break
                case "addDataFromHttp":
                    
                    break
            }
        },
        closeDialog(){
            this.dialogKey=""
        }
    }
}
</script>

<style lang="scss" scoped>
.qtRegionalThemesDialogWrapper{
    position: absolute;
    .addRegionalThemesDialog{
        width: 360px;
    }
}
</style>