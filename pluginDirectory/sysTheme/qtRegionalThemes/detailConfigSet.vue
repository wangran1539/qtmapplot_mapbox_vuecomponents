<template>
    <div class="qtRegionalThemesStyleConfigWrapper">
        <div class="qtRegionalThemesDetailsConfig">
            <div class="qtRegionalThemesDetailsConfigItem gridColumn2">
                <div class="rowItem">
                    <label>浮窗宽度</label>
                    <qtNumberInput class="rowItemInput rowItemInputWidth"
                                :step="1"
                                v-model="styleConfig.floatingWidth" @change="changeStyleConfig" />
                </div>
            </div>
            <!-- <div class=""> -->
                <regionalThemesTable class="regionalThemesTable" :isShowCheck="false" :tableHeadObj="tableHeadObj" :desserts="tableData" :colorSetType="2" :tableChooseList="[]" :contextMenuList="[]" :wrapperList="dataFieldList"  @deleteItem="deleteDataFields" @addItem="addDataFieldItem" @editItem="editItem"/>
            <!-- </div> -->
            <div class="qtRegionalThemesDetailsConfigBorder"></div>
            <dataFieldDetailPanel ref="dataFieldDetailPanel" :http="http" :baseUrl="baseUrl" :echartTemplateList="echartTemplateList" :regionalThemesData="value"/>

        </div>
    </div>
</template>

<script>

import regionalThemesTable from "./components/regionalThemesTable.vue"
import dataFieldDetailPanel from "./components/dataFieldDetailPanel.vue"
import {editDataFields,editRegionalStyleConfig,deleteDataFields,} from "@p/http/qtRegionalThemes.js"
export default {
    props:["value","http","baseUrl","echartTemplateList"],
    components:{regionalThemesTable,dataFieldDetailPanel},
    data(){
        return{
            styleConfig:{},
            dataFieldItemSelectedId:"",
            tableHeadObj: {
                id: "表头",
                isCheck: false,
                type:"detailConfig",
                tableHeadList: [
                    {
                        label: "详情名称",
                        value: "name",
                    },
                    {
                        label: "类型",
                        value: "echartType",
                    }, 
                    {
                        label: "操作",
                        value: "detailConfigOption",
                    },         
                ],
            },
            tableData:[],
            dataFieldList:[
                {
                    label:"文本行",
                    value:"0"
                },
                {
                    label:"饼图",
                    value:"1"
                },
                {
                    label:"雷达图",
                    value:"2"
                },
                {
                    label:"柱状图",
                    value:"3"
                },
                {
                    label:"折线图",
                    value:"4"
                }
            ],
        }
    },
    methods:{
        //更改StyleConfig
        changeStyleConfig(){
            let data=this.styleConfig;
            data.tableManageId=this.value.regionalTableManageVO.id;
            data.topicId=this.value.id
            if(this.value.regionalTopicStyle.id)data.id=this.value.regionalTopicStyle.id
            editRegionalStyleConfig(this.http,this.baseUrl,data).then(res=>{
                if(!this.value.regionalTopicStyle.id){
                    this.$parent.refreshThemesData()
                }
            })
        },
        //删除数据栏数据
        deleteDataFields(item,index){
            if(!item.id)return
            deleteDataFields(this.http,this.baseUrl,item.id).then(res=>{
                if(res.data.code===200){
                    this.tableData.splice(index,1)
                    this.$message("删除成功!")
                }
            })
        },
        //添加数据栏项
        addDataFieldItem(item){
            let data={
                dataType:0,
                name:item.value==='0'?"区域名称":"专题名称",
                echartType:item.label,
                isChief:false,
                tableManageId:this.value.regionalTableManageVO.id,
                topicId:this.value.id
            }
            editDataFields(this.http,this.baseUrl,data).then(res=>{
                if(res.data.code===200 &&res.data.data){
                    this.tableData.push(res.data.data)
                    this.editItem(res.data.data)
                }
            }) 
        },
        editItem(item,index){
            this.$refs.dataFieldDetailPanel.editDataFieldDetail(item)
            this.dataFieldItemSelectedId=item.id
        },
    },
    watch:{
        value:{
            handler(val){
                if(val.regionalTopicStyle){
                    this.styleConfig=this.value.regionalTopicStyle;
                    this.tableData=this.value.dataFieldsVOList?this.value.dataFieldsVOList:[];
                }
            },
        }
    }
}
</script>

<style lang="scss" scoped>
.qtRegionalThemesStyleConfigWrapper{
    flex: 1;
    display: flex;
    flex-direction: column;
    .qtRegionalThemesDetailsConfig{
        flex: 1;
        display: flex;
        flex-direction: column;
        max-width: 100%;
        grid-gap: 20px;
        .qtRegionalThemesDetailsConfigItem{
            display: flex;
            align-items: center;
            line-height: 30px;
            grid-gap: 14px;
            .qtRegionalThemesDetailsConfigItemLabel{
                white-space: nowrap;
                align-self: flex-start;
            }
            .rowItem{
                display: flex;
                height: 100%;
                align-items: center;
                label{
                    white-space: nowrap;
                    margin-right: 10px;
                }
                .rowItemInput{
                    height: 100%;
                    // flex: 1;
                }
                .rowItemInputWidth{
                    width: 100px;
                }
                .rowItemInputSmall{
                    height: 100%;
                    width: 80px;
                }
                .rowItemChartSelect{
                    min-width: 200px;
                }
            }
        }
        .gridColumn2{
            display: grid;
            grid-template-columns: 1fr 1fr;
        }
        ::v-deep .regionalThemesTable{
            height: 280px;
           .qtTableMain{
            margin-left: 74px;
           }
        }
        .qtRegionalThemesDetailsConfigBorder{
            border-top: 1px solid #a4a4a4;
            margin-left: 74px;
        }
    }

}
</style>