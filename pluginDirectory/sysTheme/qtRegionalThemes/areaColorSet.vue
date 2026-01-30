<template>
    <div class="qtRegionalThemesStyleConfigWrapper">
        <div class="qtRegionalThemesDetailsConfig">
            <div class="qtRegionalThemesDetailsConfigItem gridColumn2">
                <div class="rowItem">
                    <label >区域配色</label>
                    <qtSelect v-model="areaColorDataItem" class="rowItemInput" :selectList="chartConfigItemList" @selectChange="changeAreaColorDataItem"/>
                </div>
                <div class="rowItem">
                    <label>配色模式</label>
                    <qtSelect v-model="styleConfig.areaColorType" class="rowItemInput " :selectList="regionalTypeList" @selectChange="changeStyleConfig"/>
                </div>
            </div>
            <div class="">
                <regionalThemesTable class="regionalThemesTable" :isShowCheck="false" :tableHeadObj="tableHeadObj" :desserts="tableData" :tableChooseList="[]" :contextMenuList="[]" @changeColor="changeColor" @changeScope="changeScope" @deleteItem="deleteColorStyle" :colorSetType="styleConfig.areaColorType" @addItem="addNumberItem" @averageNumberLevel="averageNumberLevel"/>
            </div>

        </div>
    </div>
</template>

<script>

import regionalThemesTable from "./components/regionalThemesTable.vue"
import {editDataFields,editDataItemColorStyle,editRegionalStyleConfig,deleteDataFields,deleteDataItemColorStyle,averageNumberLevelAndAddNumberItem} from "@p/http/qtRegionalThemes.js"
export default {
    props:["value","http","baseUrl","echartTemplateList"],
    components:{
        regionalThemesTable,
    },
    data(){
        return{
            chartConfigItemList:[],
            styleConfig:{},
            regionalTypeList:[
                {
                    label:"按类型配色",
                    value:0
                },
                {
                    label:"按数值配色",
                    value:1
                }
            ],
            tableHeadObj: {
                id: "表头",
                isCheck: false,
                type:"areaColor",
                tableHeadList: [
                    {
                        label: "类型",
                        value: "name",
                    },
                    {
                        label: "颜色",
                        value: "color",
                    }, 
                    {
                        label: "透明度",
                        value: "transparency",
                    }, 
                    {
                        label: "操作",
                        value: "areaColorOption",
                    },         
                ],
            },
            tableData:[],
            areaColorDataItem:null,//区域填色数据项
            areaColorTypeList:[],
        }
    },
    methods:{
        //区域填色数据项更改
        changeAreaColorDataItem(val){
            let data={
                dataFields:JSON.stringify([val]),
                dataType:1,
                isChief:true,
                tableManageId:this.value.regionalTableManageVO.id,
                topicId:this.value.id
            }
            if(this.value.areaColorVO  && this.value.areaColorVO.id){
                data.id=this.value.areaColorVO.id
            }
            editDataFields(this.http,this.baseUrl,data).then(res=>{
                if(res.data.code===200){
                    this.averageNumberLevel()
                    this.$parent.refreshThemesData()
                }
            })
        },
        //更改StyleConfig
        changeStyleConfig(){
            let data=this.styleConfig;
            data.tableManageId=this.value.regionalTableManageVO.id;
            data.topicId=this.value.id
            if(this.value.regionalTopicStyle.id)data.id=this.value.regionalTopicStyle.id
            editRegionalStyleConfig(this.http,this.baseUrl,data).then(res=>{
                if(!this.value.regionalTopicStyle.id){
                    this.$parent.refreshThemesData()
                }else{
                    this.tableData=this.styleConfig.areaColorType===1?this.areaColorConfigNumberItemList:this.areaColorTypeList
                }
            })
        },
        //图表配置修改颜色
        changeColor(e,item){
           let formData=new FormData();
           formData.append("id",item.id);
           formData.append("color",e); 
           editDataItemColorStyle(this.http,this.baseUrl,formData).then(res=>{})
        },
        //删除
        deleteColorStyle(item,index){
            if(item.type==="1"){
                if(!item.id || !this.value.areaColorVO.id)return
                let data={
                    id:item.id,
                    dataColumnId:this.value.areaColorVO.id,
                    minValue:item.minValue,
                    maxValue:item.maxValue
                }
                deleteDataItemColorStyle(this.http,this.baseUrl,data).then(res=>{
                    if(res.data.code===200){
                        this.$message.success("删除成功!")
                        this.$parent.refreshThemesData(); 
                    }
                })
            }
           
        },
        //修改数值范围
        changeScope(item){
            let formData=new FormData();
            formData.append("id",item.id);
            formData.append("minValue",item.minValue); 
            formData.append("maxValue",item.maxValue); 
            formData.append("dataColumnId",item.dataColumnId); 
            editDataItemColorStyle(this.http,this.baseUrl,formData).then(res=>{
                this.$parent.refreshThemesData()
            })
        },
        //添加数值项
        addNumberItem(){
            if(!this.value.areaColorVO|| !this.value.areaColorVO.dataFields.length) return
            let data={
                ids:this.value.areaColorVO.dataFields,
                tableName:this.value.regionalTableManageVO.tableName,
                dataColumnVO:{
                    id:this.value.areaColorVO.id,
                    colorStyle:{
                        "color":"#0000ff",
                        "transparency":0.2,
                        "topicId":this.value.id,
                        "type":"1",
                        "tableManageId":this.value.regionalTableManageVO.id,
                        "dataColumnId":this.value.areaColorVO.id
                    },
                }
            }
            averageNumberLevelAndAddNumberItem(this.http,this.baseUrl,data).then(res=>{
                this.$parent.refreshThemesData();       
            })
        },
        //平均数值等级
        averageNumberLevel(){
            if(!this.value.areaColorVO|| !this.value.areaColorVO.dataFields.length) return
            let data={
                ids:this.value.areaColorVO.dataFields,
                tableName:this.value.regionalTableManageVO.tableName,
                dataColumnVO:{
                    id:this.value.areaColorVO.id,
                }
            }
            averageNumberLevelAndAddNumberItem(this.http,this.baseUrl,data).then(res=>{
                this.$parent.refreshThemesData();       
            })
        }
    },
    watch:{
        value:{
            handler(val){
                if(val.regionalTopicStyle){
                    this.styleConfig=this.value.regionalTopicStyle;
                    this.chartConfigItemList=JSON.parse(JSON.stringify(val.regionalTableManageVO.filedRelation.filter(item=>item.filedName!=="show_grede"&&item.filedName!=="location")))
                    if(this.value.areaColorVO) {
                        this.areaColorDataItem=this.value.areaColorVO.dataFields[0]
                        this.areaColorTypeList=this.value.areaColorVO.areaColorTypeList?this.value.areaColorVO.areaColorTypeList:[]
                        this.areaColorConfigNumberItemList=this.value.areaColorVO.areaColorTypeNumberList?this.value.areaColorVO.areaColorTypeNumberList:[]
                    }else{
                        this.areaColorDataItem=null
                        this.areaColorTypeList=[]
                        this.areaColorConfigNumberItemList=[]
                    }
                    this.tableData=this.styleConfig.areaColorType===1?this.areaColorConfigNumberItemList:this.areaColorTypeList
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
                    flex: 1;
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
           .qtTableMain{
            margin-left: 74px;
           }
        }
    }

}
</style>