<template>
    <div>
        <div class="qtAggregationEditingWrapper" v-if="!['none','ZZGX','BDGXManagement'].includes(type)">
            <div class="qtAggregationEditingTitleContainer">
                <div class="qtAggregationEditingTitle">
                    <span>{{title}}</span>   
                    <div class="qtAggregationEditingClose" v-html="svgConfig.qtToolBarCloseGray" @click="closeEditing"></div>
                </div>
                <div class="qtAggregationEditingTitleTab">
                    <div class="qtAggregationEditingTitleTabValue"> {{titleTab}}</div>
                    <div class="qtAggregationEditingTitleTabLine"></div>
                </div>
            </div>
            <div class="qtAggregationEditingContainer">
                <ZCHJZoomLevelEditing v-if="type==='ZCHJZoomLevel'" :AE="AE"/>
                <GDMBSSZoomLevelEditing v-if="type==='GDMBSSZoomLevel'" :AE="AE"/>
                <DTMBLLZoomLevelEditing v-if="type==='DTMBLLZoomLevel'" :AE="AE"/>
                <DTMBLLPlotTypeEditing v-if="type==='DTMBLLPlotType'" :AE="AE"/>
                <GDMBSSPlotTypeEditing v-if="type==='GDMBSSPlotType'" :AE="AE"/>
                <ZZGXZoomLevelEditing v-if="type==='ZZGXZoomLevel'" :AE="AE"/>
                <BDGXFormationEditing v-if="type==='BDGXZoomLevel'" :AE="AE"/>
            </div>
            <div class="qtAggregationEditingBtn" @click="apply">应用</div>
        </div>
        <organizationRelationDiaVue 
            v-if="['ZZGX','BDGXManagement'].includes(type)"
            class="qtAggregationORDialog"
            :AE="AE"
            :title="title"
            :titleList="titleList" 
            @close="closeEditing"/>
    </div>
  
</template>

<script>
import svgConfig from '@p//svgConfig'
import ZCHJZoomLevelEditing from './ZCHJZoomLevelEditing.vue'
import GDMBSSZoomLevelEditing from './GDMBSSZoomLevelEditing.vue'
import DTMBLLZoomLevelEditing from './DTMBLLZoomLevelEditing.vue'
import DTMBLLPlotTypeEditing from './DTMBLLPlotTypeEditing.vue'
import GDMBSSPlotTypeEditing from './GDMBSSPlotTypeEditing.vue'
import ZZGXZoomLevelEditing from './ZZGXZoomLevelEditing.vue'
import BDGXFormationEditing from './BDGXFormationEditing.vue'
import organizationRelationDiaVue from '../organizationRelationDia.vue';



export default {
    components:{ ZCHJZoomLevelEditing,GDMBSSZoomLevelEditing,DTMBLLZoomLevelEditing,DTMBLLPlotTypeEditing,GDMBSSPlotTypeEditing,ZZGXZoomLevelEditing,BDGXFormationEditing,organizationRelationDiaVue },
    props:["AE"],
    data(){
        return{
            svgConfig,
            title:"",
            titleTab:"",
            type:"none",
            titleList:[],
            debounceFlag:true,
            timer:null
        }
    },
    methods:{
        openEditing(pitem,item){
            const editingDict = {
                "战场环境":{"分层分级聚合样式":"ZCHJZoomLevel"},
                "固定目标与设施":{"分层分级聚合样式":"GDMBSSZoomLevel","分类标号样式":"GDMBSSPlotType"},
                "动态目标与力量":{"分层分级聚合样式":"DTMBLLZoomLevel","分类标号样式":"DTMBLLPlotType","组织关系聚合样式":"ZZGXZoomLevel","组织关系":"ZZGX","编队关系聚合样式":"BDGXZoomLevel","编队关系管理":"BDGXManagement"},
            }
            this.title = pitem.name;
            this.titleTab = item.name; 
            this.type = editingDict[this.title][this,this.titleTab]
            this.type==="ZZGX"?this.titleList=["组织关系"]:this.type==="BDGXManagement"?this.titleList=["单目标","编队关系"]:[];


        },
        closeEditing(){
            this.title = "";
            this.titleTab = ""; 
            this.type = "none";
            this.titleList=[];
        },
        apply(){
            clearTimeout(this.timer)
            if(this.debounceFlag){
                this.AE.ZE.setPlotState()
                this.debounceFlag=false
            }
            this.timer=setTimeout(() => {
                this.debounceFlag=true
            }, 1000);
        }
    }

}
</script>

<style lang='scss' scoped>
.qtAggregationEditingWrapper{
    position: absolute;
    left: 100%;
    top: 0;
    width: 680px;
    height: 100%;
    background: #f3f3f3;
    padding: 46px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    grid-gap: 24px;
    &::before{
        content: "";
        height: 100%;
        width: 15px;
        position: absolute;
        top: 0;
        left: 0;
        background: linear-gradient(90deg, rgba(0, 0, 0, 0.4), transparent);
    }
    .qtAggregationEditingTitleContainer{

        .qtAggregationEditingTitle{
            font-size: 26px;
            display: flex;
            align-items: center;
            .qtAggregationEditingClose{
                width: 30px;
                height: 30px;
                margin-left: 10px;
                cursor: pointer;
            }

        }
       
        .qtAggregationEditingTitleTab{
            font-size: 20px;
            color: #0d5da4;
            font-weight: 600;
            margin-top: 46px;
            position: relative;
            .qtAggregationEditingTitleTabValue{
                position: absolute;
                padding-left: 30px;
                padding-right: 30px;
                border-bottom: 3px solid #0d5da4;
                top: -26px;

            }
            .qtAggregationEditingTitleTabLine{
                height: 0;
                border-bottom: 2px solid #848484;
            }

        }

    }
    .qtAggregationEditingContainer{
        flex: 1;
        margin-right: 10px;
        height: 0;
    }
    .qtAggregationEditingBtn{
        color: #444444;
        border: 1px solid #434343;
        border-radius: 6px;
        cursor: pointer;
        user-select: none;
        background: #e6e6e6;
        padding:4px 20px;
        width: 60px;
        text-align: center;
        margin-left: auto;
        margin-right: 10px;
        
    }
}
.qtAggregationORDialog{
    position: absolute;
    top: 20%;
    left: calc(100% + 10px);
    width: 380px;
    height: 70%;
}

</style>
