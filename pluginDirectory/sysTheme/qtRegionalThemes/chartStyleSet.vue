<template>
    <div class="qtRegionalThemesStyleConfigWrapper">
        <div class="qtRegionalThemesDetailsConfig">
           <div class="qtRegionalThemesDetailsConfigItem">
               <div class="qtRegionalThemesDetailsConfigItemLabel">名称设置</div>
                    <div class="rowItem">
                        <qtCheckBox 
                                v-model="styleConfig.showReginalFlag"
                                label="区域旗帜/标志"
                                @change="changeStyleConfig">
                        </qtCheckBox>
                    </div>
                    <div class="rowItem">
                        <qtCheckBox 
                                v-model="styleConfig.showReginalName"
                                label="区域名称"
                                @change="changeStyleConfig">
                        </qtCheckBox>
                    </div>
                    <div class="rowItem">
                        <label >字体大小</label>
                        <qtNumberInput class="rowItemInput"
                                :step="1"
                                v-model="styleConfig.fontSize" 
                                @change="changeStyleConfig"/>
                    </div>
           </div>
            <div class="qtRegionalThemesDetailsConfigItem">
               <div class="qtRegionalThemesDetailsConfigItemLabel">图表类型</div>
                        <div class="rowItem">
                            <qtChartSelect class="rowItemChartSelect" v-model="styleConfig.iconType" :selectList="echartTemplateList"  @change="changeStyleConfig"/>
                        </div>
                        <div class="rowItem">
                            <qtCheckBox 
                                    v-model="styleConfig.showDataName"
                                    label="图表图例"
                                    @change="changeStyleConfig"
                                    >
                            </qtCheckBox>
                        </div>
                        <div class="rowItem">
                            <qtCheckBox 
                                    v-model="styleConfig.showDataValue"
                                    label="数据标签"
                                    @change="changeStyleConfig">
                            </qtCheckBox>
                        </div>
           </div>
            <div class="qtRegionalThemesDetailsConfigItem">
                <div class="rowItem" style="margin-left:78px">
                    <label >标准大小</label>
                    <qtNumberInput class="rowItemInputSmall"
                            :step="1"
                            v-model="styleConfig.standardSizeWidth" 
                            @change="changeStyleConfig"/>
                    <span style="margin: auto 10px auto 10px;">x</span>
                    <qtNumberInput class="rowItemInputSmall"
                            :step="1"
                            v-model="styleConfig.standardSizeHight"
                            @change="changeStyleConfig" />
                </div>
           </div>
            <div class="qtRegionalThemesDetailsConfigItem">
                <div class="rowItem" style="margin-left:78px">
                    <qtCheckBox 
                            v-model="styleConfig.selectedLevelDifference"
                            label="等级差异"
                            @change="changeStyleConfig">
                    </qtCheckBox>
                </div>
                <div class="rowItem">
                    <qtSelect v-model="styleConfig.levelDifference" class="rowItemInputSmall" :selectList="levelDifferenceList" @selectChange="changeStyleConfig"/>
                </div>
                <div class="rowItem">
                    <label >等级级别</label>
                    <qtNumberInput class="rowItemInputSmall"
                            :step="1"
                            v-model="styleConfig.levels" 
                            @change="changeStyleConfig"/>
                </div>
                    <div class="rowItem">
                    <label >差异程度</label>
                    <qtNumberInput class="rowItemInputSmall"
                            :step="1"
                            v-model="styleConfig.degreeDifference"
                            @change="changeStyleConfig"/>
                </div>
           </div>
          
            <div class="qtRegionalThemesDetailsConfigItem">
                <div class="qtRegionalThemesDetailsConfigItemLabel">图表配置</div>
                <qtMutipleSelect ref="qtMutipleSelect" class="rowItemInput qtMutipleSelect" v-model="chartConfig" :selectList="chartConfigItemList" @changeItem="chartConfigChange"  />
           </div>
            <div class="qtRegionalThemesDetailsConfigItem gridColumn2">
                <div class="rowItem">
                     <label >项目显示</label>
                    <qtSelect v-model="styleConfig.chartShowType" class="rowItemInput " :selectList="flagList" @selectChange="changeStyleConfig" />
                </div>
                 <div class="rowItem">
                    <label >配色模式</label>
                    <qtSelect v-model="styleConfig.chartColorType" class="rowItemInput " :selectList="chartTypeList" @selectChange="changeChartColorType"/>
                </div>
            </div>
            <div class="">
                <regionalThemesTable class="regionalThemesTable" :isShowCheck="false" :tableHeadObj="tableHeadObj" :desserts="tableData" :tableChooseList="[]" :contextMenuList="[]" @addFile="addFile" @changeColor="changeColor" @changeScope="changeScope" @deleteItem="deleteColorStyle" :colorSetType="styleConfig.chartColorType" @addItem="addNumberItem" @averageNumberLevel="averageNumberLevel"/>
            </div>

        </div>
    </div>
</template>

<script>
import qtMutipleSelect from "./components/qtMutipleSelect/index.vue"
import regionalThemesTable from "./components/regionalThemesTable.vue"
import qtChartSelect from "./components/qtChartSelect.vue"
import listSelectWrapper from "./components/listSelectWrapper.vue"
import {editDataFields,editDataItemColorStyle,editRegionalStyleConfig,deleteDataFields,deleteDataItemColorStyle,averageNumberLevelAndAddNumberItem} from "@p/http/qtRegionalThemes.js"
export default {
    props:["value","http","baseUrl","echartTemplateList"],
    components:{
        qtMutipleSelect,
        regionalThemesTable,
        qtChartSelect,
        listSelectWrapper
    },
    data(){
        return{
            levelDifferenceList:[{label:"总和",value:"总和"}],
            chartConfigItemList:[],
            chartConfig:null,
            flagList:[
                {
                    label:"显示数据项名称",
                    value:0
                },
                {
                    label:"显示数据项图标",
                    value:1
                }
            ],
            chartTypeList:[
                {
                    label:"按数据项配色",
                    value:0
                },
                {
                    label:"按数值配色",
                    value:1
                }
            ],
            styleConfig:{},
            tableHeadObj: {
                id: "表头",
                isCheck: false,
                type:"chartStyle",
                tableHeadList: [
                    {
                        label: "数据项名称",
                        value: "name",
                    },
                    {
                        label: "图标",
                        value: "picPath",
                    },
                    {
                        label: "颜色",
                        value: "color",
                    }, 
                    {
                        label: "操作",
                        value: "chartStyleOption",
                    },         
                ],
            },
            tableData:[],
            dataFieldItemList:[],//数据项
            chartConfigNumberItemList:[],//图表配置数值范围
        }
    },
    methods:{
        //图表配置更改
        async chartConfigChange(val){
            if(this.chartConfig&&this.value.regionalTableManageVO.id){
                let data={
                    dataFields:JSON.stringify(this.chartConfig),
                    dataType:0,
                    isChief:true,
                    tableManageId:this.value.regionalTableManageVO.id,
                    topicId:this.value.id
                }
                if(this.value.dataFieldsVO  && this.value.dataFieldsVO.id){
                    data.id=this.value.dataFieldsVO.id
                }
                let res = await editDataFields(this.http,this.baseUrl,data);
                if(res.data.code!==200)return
                if(!this.value.dataFieldsVO){
                    this.value.dataFieldsVO=res.data.data
                }
                this.value.dataFieldsVO.dataFields=JSON.parse(res.data.data.dataFields)
                if(val.selected  && this.value.dataFieldsVO && ( !this.value.dataFieldsVO.colorStyleItemList ||!this.value.dataFieldsVO.colorStyleItemList.some(item=>item.dataField===val.value))){
                    let formData = new FormData()
                    formData.append("color","#0000ff")
                    formData.append("dataColumnId",this.value.dataFieldsVO.id)
                    formData.append("name",val.label)
                    formData.append("dataField",val.value)
                    formData.append("tableManageId",this.value.regionalTableManageVO.id)
                    formData.append("topicId",this.value.id)
                    formData.append("type","0")
                    // editDataItemColorStyle(this.http,this.baseUrl,formData).then(res=>{
                    //     this.$parent.refreshThemesData()
                    // })
                   let res1= await editDataItemColorStyle(this.http,this.baseUrl,formData)
                   if(res1.data.code===200){
                    if(!this.value.dataFieldsVO.colorStyleItemList)this.value.dataFieldsVO.colorStyleItemList=[]
                    this.value.dataFieldsVO.colorStyleItemList.push(res1.data.data)
                   }

                }
                else{
                    // this.value.dataFieldsVO.colorStyleItemList=this.value.dataFieldsVO.colorStyleItemList.filter(item=>this.value.dataFieldsVO.dataFields.includes(item.dataField));
                    // this.$parent.refreshThemesData()
                }
                this.dataFieldItemList=this.value.dataFieldsVO.colorStyleItemList.filter(item=>this.value.dataFieldsVO.dataFields.includes(item.dataField))
                this.tableData=this.styleConfig.chartColorType===1?[...this.dataFieldItemList,... this.chartConfigNumberItemList]:this.dataFieldItemList
                this.averageNumberLevel()
            }
        },
        changeChartColorType(){
            this.tableData=this.styleConfig.chartColorType===1?[...this.dataFieldItemList,... this.chartConfigNumberItemList]:this.dataFieldItemList;
            this.changeStyleConfig()
        },
        //更改StyleConfig
        changeStyleConfig(){
            let data=this.styleConfig;
            data.tableManageId=this.value.regionalTableManageVO.id;
            data.topicId=this.value.id
            if(this.value.regionalTopicStyle.id)data.id=this.value.regionalTopicStyle.id
            editRegionalStyleConfig(this.http,this.baseUrl,data).then(res=>{
                //rem by mahangjun 20230321
                //if(!this.value.regionalTopicStyle.id){
                if(this.value.regionalTopicStyle.id){
                    this.$parent.refreshThemesData()
                }
            })
        },
        //图表配置添加图标
        addFile(e,item){
            let file=e.target.files[0];
            let formData=new FormData();
            formData.append("id",item.id);
            formData.append("file",file); 
            editDataItemColorStyle(this.http,this.baseUrl,formData).then(res=>{
                if(res.data.code===200){
                    this.$parent.refreshThemesData();          
                }
            })
        },
        //图表配置修改颜色
        changeColor(e,item){
           let formData=new FormData();
           formData.append("id",item.id);
           formData.append("color",e); 
           editDataItemColorStyle(this.http,this.baseUrl,formData).then(res=>{
            if(res.data.code===200){
                this.$parent.refreshThemesData();          
            }
           })
        },
        //删除
        deleteColorStyle(item,index){
            if(item.type==="1"){
                if(!item.id || !this.value.dataFieldsVO.id)return
                let data={
                    id:item.id,
                    dataColumnId:this.value.dataFieldsVO.id,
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
            if(!this.value.dataFieldsVO|| !this.value.dataFieldsVO.dataFields.length) return
            let data={
                ids:this.value.dataFieldsVO.dataFields,
                tableName:this.value.regionalTableManageVO.tableName,
                dataColumnVO:{
                    id:this.value.dataFieldsVO.id,
                    colorStyle:{
                        "color":"#0000ff",
                        "transparency":0.2,
                        "topicId":this.value.id,
                        "type":"1",
                        "tableManageId":this.value.regionalTableManageVO.id,
                        "dataColumnId":this.value.dataFieldsVO.id
                    },
                }
            }
            averageNumberLevelAndAddNumberItem(this.http,this.baseUrl,data).then(res=>{
                this.$parent.refreshThemesData();       
            })
        },
        //平均数值等级
        averageNumberLevel(){
            if(!this.value.dataFieldsVO|| !this.value.dataFieldsVO.dataFields.length) return
            let data={
                ids:this.value.dataFieldsVO.dataFields,
                tableName:this.value.regionalTableManageVO.tableName,
                dataColumnVO:{
                    id:this.value.dataFieldsVO.id,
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
                    this.dataFieldItemList=[]
                    if(this.value.dataFieldsVO&&this.value.dataFieldsVO.dataFields){
                        this.chartConfigItemList.map(item=>{
                            if(this.value.dataFieldsVO.dataFields.includes(item.value)){
                                item.selected=true
                            }
                        })
                        this.dataFieldItemList=this.value.dataFieldsVO.colorStyleItemList.filter(item=>this.value.dataFieldsVO.dataFields.includes(item.dataField))
                    }
                    this.chartConfigNumberItemList=this.value.dataFieldsVO&&this.value.dataFieldsVO.colorStyleNumberItemList?this.value.dataFieldsVO.colorStyleNumberItemList:[]
                    this.tableData=this.styleConfig.chartColorType===1?[...this.dataFieldItemList,... this.chartConfigNumberItemList]:this.dataFieldItemList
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
            .qtMutipleSelect{
                flex: 1;
                max-width: 514px;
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