<template>
    <div class="qtMonitoringSituationWrapper">
        <div class="qtMonitoringSituationHeader">
            <monitoringSituationHeaderVue  :http="http" :baseUrl="baseUrl" :MST="MST" :title="title"  @showDia="showDia"/>
        </div>
        <div class="qtMonitoringSituationContent">
            <monitoringSituationTreeListVue  :http="http" :baseUrl="baseUrl" :MST="MST"/>
        </div>
        <div class="qtMonitoringSituationFooter">
            <monitoringSituationFooterVue  :http="http" :baseUrl="baseUrl" :MST="MST"/>
        </div>
        <qtDialogWrapper class="qtSTSetDialog" dialogTitle="太空态势设置" :isShowClose="true"  v-show="setDialogShow"  @close="showDia">
            <div class="qtSTSetDialogItem">
                <div>显示卫星标签</div>
                 <qtSwitch v-model="tabShow" @change="satelliteTabChange($event)"/>
            </div>
            <div class="qtSTSetDialogItem">
                <div>显示独立卫星面板</div>
                 <qtSwitch v-model="statelliteTagetShow" @change="satelliteChange($event)"/>
            </div>
        </qtDialogWrapper>
        <statelliteTaget v-show="statelliteTagetShow" @DialogClose="DialogClose"/>
    </div>
</template>

<script>
import pluginsManager from '@p/js/manager'
import monitoringSituationHeaderVue from './monitoringSituationHeader.vue'
import monitoringSituationTreeListVue from './monitoringSituationTreeList.vue'
import monitoringSituationFooterVue from './monitoringSituationFooter.vue'
import statelliteTaget from '../qtStatelliteTarget/index.vue'

export default {
    props: ["http", "baseUrl", 'title'],
    name:'qtMonitoringSituation',
    components: {monitoringSituationHeaderVue,monitoringSituationTreeListVue,monitoringSituationFooterVue,statelliteTaget},
    data(){
        return{
            classRootItem:{},
            treeClass:[],
            setDialogShow:false,
            statelliteTagetShow:false,
            tabShow:true,
        }
    },
    created(){
        this.MST = pluginsManager.addClass({ CLASS:'monitoringSituation' })
        this.MST.JU.cluster.on('classTreeMapChange',e=>{
            this.classRootItem = this.MST.JU.cluster.getTreeDataByName('监控态势')
            this.treeClass = this.classRootItem.children
        })
    },
    methods:{
        showDia(){
            this.setDialogShow = !this.setDialogShow
        },
        DialogClose(){
            this.statelliteTagetShow = !this.statelliteTagetShow
        },
        satelliteChange(e){
            this.statelliteTagetShow = e
        },
        satelliteTabChange(e){
            this.tabShow = e
            this.MST.satelliteTabChange(e)
        }
    }
}
</script>

<style lang="scss" scoped>
.qtMonitoringSituationWrapper{
    height: 100%;
    .qtMonitoringSituationHeader{
        padding: 0px 20px 0 10px;
    }
    .qtMonitoringSituationContent{
        padding: 0px 20px 0 30px;
    }
    .qtMonitoringSituationFooter{
        padding: 10px 20px 0 30px;
    }
    .qtSTSetDialog{
        position: fixed;
        left: 480px;
        top: 100px;
        height: 140px;
        width: 280px;
        .qtSTSetDialogItem{
            padding: 0 20px;
            display: flex;
            justify-content: space-between;
            margin-top: 20px;
        }
    }
}
</style>