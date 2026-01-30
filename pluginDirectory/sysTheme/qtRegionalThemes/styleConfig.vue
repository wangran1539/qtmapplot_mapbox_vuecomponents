<template>
    <div class="qtRegionalThemesStyleConfigWrapper">
        <div class="qtRegionalThemesDetailsConfig">
           <div class="qtRegionalThemesDetailsConfigItem">
               <div class="qtRegionalThemesDetailsConfigItemLabel">名称设置</div>
               <div class="qtRegionalThemesDetailsConfigItemContent">
                <div class="qtRegionalThemesDetailsConfigItemRow">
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
               </div>
           </div>
            <div class="qtRegionalThemesDetailsConfigItem">
               <div class="qtRegionalThemesDetailsConfigItemLabel">图表类型</div>
               <div class="qtRegionalThemesDetailsConfigItemContent">
                    <div class="qtRegionalThemesDetailsConfigItemRow">
                        <div class="rowItem">
                            <qtChartSelect class="rowItemChartSelect" v-model="styleConfig.iconType" :selectList="echartTemplateList"  @change="changeStyleConfig"/>
                        </div>
                        <div class="rowItem">
                            <qtCheckBox 
                                    v-model="styleConfig.showDataName"
                                    label="数据项名称"
                                    @change="changeStyleConfig"
                                    >
                            </qtCheckBox>
                        </div>
                        <div class="rowItem">
                            <qtCheckBox 
                                    v-model="styleConfig.showDataValue"
                                    label="数据项数值"
                                    @change="changeStyleConfig">
                            </qtCheckBox>
                        </div>
                    
                    </div>
                    <div class="qtRegionalThemesDetailsConfigItemRow">
                        <div class="rowItem">
                            <label >标准大小</label>
                            <qtNumberInput class="rowItemInputSmall"
                                    :step="1"
                                    v-model="styleConfig.standardSizeWidth" 
                                    @change="changeStyleConfig"/>
                            <span style="margin: auto 0 auto 10px;">x</span>
                            <qtNumberInput class="rowItemInputSmall"
                                    :step="1"
                                    v-model="styleConfig.standardSizeHight"
                                    @change="changeStyleConfig" />
                        </div>
                    </div>
                    <div class="qtRegionalThemesDetailsConfigItemRow">
                        <div class="rowItem">
                            <qtCheckBox 
                                    v-model="styleConfig.selectedLevelDifference"
                                    label="等级差异"
                                    @change="changeStyleConfig">
                            </qtCheckBox>
                        </div>
                        <div class="rowItem">
                            <qtSelect v-model="styleConfig.levelDifference" class="rowItemInput" :selectList="levelDifferenceList" @selectChange="changeStyleConfig"/>
                        </div>
                        <div class="rowItem">
                            <label >等级级别</label>
                            <qtNumberInput class="rowItemInput"
                                    :step="1"
                                    v-model="styleConfig.levels" 
                                    @change="changeStyleConfig"/>
                        </div>
                         <div class="rowItem">
                            <label >差异程度</label>
                            <qtNumberInput class="rowItemInput"
                                    :step="1"
                                    v-model="styleConfig.degreeDifference"
                                    @change="changeStyleConfig"/>
                        </div>
                    </div>
               </div>
           </div>
            <div class="qtRegionalThemesDetailsConfigItem">
               <div class="qtRegionalThemesDetailsConfigItemLabel">图表配置</div>
               <div class="qtRegionalThemesDetailsConfigItemContent">
                    <div class="qtRegionalThemesDetailsConfigItemRow">
                        <div class="rowItem">
                            <qtMutipleSelect ref="qtMutipleSelect" class="rowItemInput qtMutipleSelect" v-model="chartConfig" :selectList="chartConfigItemList" @changeItem="chartConfigChange"  />
                        </div>
                        <div class="rowItem">
                            <qtSelect v-model="styleConfig.chartShowType" class="rowItemInput rowItemInputWidth" :selectList="flagList" @selectChange="changeStyleConfig" />
                        </div>
                        <div class="rowItem">
                            <qtSelect v-model="styleConfig.chartColorType" class="rowItemInput rowItemInputWidth" :selectList="chartTypeList" @selectChange="changeStyleConfig"/>
                        </div>
                    </div>
                     <div class="qtRegionalThemesDetailsConfigItemRow qtRegionalThemesDetailsConfigItemRowContent">
                       <colorConfigSet ref="chartColorConfigSet" :themesData="value" :dataItemList="dataFieldItemList" :selectType="styleConfig.chartColorType" configType="chartSet" :http="http" :baseUrl="baseUrl" :numberItemList="chartConfigNumberItemList"/>
                    </div>
               </div>
           </div>
            <div class="qtRegionalThemesDetailsConfigItem">
               <div class="qtRegionalThemesDetailsConfigItemLabel">详情配置</div>
               <div class="qtRegionalThemesDetailsConfigItemContent">
                <div class="qtRegionalThemesDetailsConfigItemRow" style="justify-content: space-between;">
                        <div class="qtRegionalThemesDetailsConfigBtn" style="margin-left:14px" @click="clickAddDataFieldItemBtn">
                            新增数据栏
                            <div class="qtRegionalThemesDetailsConfigBtnArrow"></div>
                            <listSelectWrapper ref="listSelectWrapper" :selectList="dataFieldList" @select="addDataFieldItem"/>
                        </div>
                        <div class="rowItem">
                            <label >浮窗宽度</label>
                            <qtNumberInput class="rowItemInput rowItemInputWidth"
                                        :step="1"
                                        v-model="styleConfig.floatingWidth" @change="changeStyleConfig" />
                        </div>
                </div>
                 <div class="qtRegionalThemesDetailsConfigItemRow qtRegionalThemesDetailsConfigItemRowTableContainer">
                     <regionalThemesTable class="regionalThemesTable" :isShowCheck="false" :tableHeadObj="tableHeadObj" :desserts="tableData" :tableChooseList="[]" :contextMenuList="contextMenuList" @contextMenuItemClick="contextMenuItemClick"/>
                </div>
                
               </div>
           </div>
            <div class="qtRegionalThemesDetailsConfigItem">
               <div class="qtRegionalThemesDetailsConfigItemLabel">区域填色</div>
               <div class="qtRegionalThemesDetailsConfigItemContent">
                    <div class="qtRegionalThemesDetailsConfigItemRow">
                        <div class="rowItem">
                            <qtSelect v-model="areaColorDataItem" class="rowItemInput rowItemInputWidth" :selectList="chartConfigItemList" @selectChange="changeAreaColorDataItem"/>
                        </div>
                        <div class="rowItem">
                            <qtSelect v-model="styleConfig.areaColorType" class="rowItemInput rowItemInputWidth" :selectList="regionalTypeList" @selectChange="changeStyleConfig"/>
                        </div>
                    </div>
                     <div class="qtRegionalThemesDetailsConfigItemRow qtRegionalThemesDetailsConfigItemRowContent">
                       <colorConfigSet ref="areaColorConfigSet" :themesData="value" :dataItemList="areaColorTypeList" :selectType="styleConfig.areaColorType" configType="colorSet" :http="http" :baseUrl="baseUrl" :numberItemList="areaColorConfigNumberItemList" />
                    </div>
               </div>
           </div>
        
        </div>
    </div>
</template>

<script>
import qtMutipleSelect from "./components/qtMutipleSelect/index.vue"
import colorConfigSet from "./components/colorConfigSet.vue"
import regionalThemesTable from "./components/regionalThemesTable.vue"
import qtChartSelect from "./components/qtChartSelect.vue"
import listSelectWrapper from "./components/listSelectWrapper.vue"
import {editDataFields,editDataItemColorStyle,editRegionalStyleConfig,deleteDataFields} from "@p/http/qtRegionalThemes.js"
export default {
    props:["value","http","baseUrl","echartTemplateList"],
    components:{
        qtMutipleSelect,
        colorConfigSet,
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
                    label:"名称",
                    value:0
                },
                {
                    label:"图标",
                    value:1
                }
            ],
            chartTypeList:[
                {
                    label:"按数据项",
                    value:0
                },
                {
                    label:"按数值",
                    value:1
                }
            ],
            regionalTypeList:[
                {
                    label:"按类型",
                    value:0
                },
                {
                    label:"按数值",
                    value:1
                }
            ],
            styleConfig:{},
            tableHeadObj: {
                id: "表头",
                isCheck: false,
                tableHeadList: [
                    {
                        label: "详情名称",
                        value: "name",
                    },
                    {
                        label: "类型",
                        value: "echartType",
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
            dataFieldItemList:[],//数据项
            chartConfigNumberItemList:[],//图表配置数值范围
            areaColorConfigNumberItemList:[],//区域填色数值范围
            contextMenuList: [
                [
                    // { name: "修改名称"},
                    { name: "编辑" },
                    { name: "删除" },
                ],
            ],
            areaColorDataItem:null,//区域填色数据项
            // areaColorDataItemList:[],//区域填色数据项
            areaColorTypeList:[],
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
                if(val.selected  && (!this.value.dataFieldsVO ||!this.value.dataFieldsVO.colorStyleItemList||!this.value.dataFieldsVO.colorStyleItemList.some(item=>item.dataField===val.value))){
                    let formData=new FormData()
                    formData.append("color","#0000ff")
                    formData.append("dataColumnId",res.data.data.id)
                    formData.append("name",val.label)
                    formData.append("dataField",val.value)
                    formData.append("tableManageId",this.value.regionalTableManageVO.id)
                    formData.append("topicId",this.value.id)
                    formData.append("type","0");
                    editDataItemColorStyle(this.http,this.baseUrl,formData).then(res=>{
                        this.$parent.refreshThemesData()
                    })                
                }else{
                    this.$parent.refreshThemesData()
                }
                this.$refs.chartColorConfigSet.averageNumberLevel()
            
            }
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
                }
            })
        },
        //点击添加数据栏项
        clickAddDataFieldItemBtn(){
            this.$refs.listSelectWrapper.open()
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
                }
            }) 
        },
        contextMenuItemClick(item,contextMenu,e){
          switch(item.name){
            case "修改名称":
                break;
            case "编辑":
                this.$parent.openDialog("addDataFieldDetailDialog",contextMenu.item,this.value)
                break;
            case "删除":
                this.deleteDataFields(contextMenu.item.id,contextMenu.index)
                break;
          }
        },
        //删除数据栏数据
        deleteDataFields(id,index){
            if(!id)return
            deleteDataFields(this.http,this.baseUrl,id).then(res=>{
                if(res.data.code===200){
                    this.tableData.splice(index,1)
                    this.$message("删除成功!")
                }
            })
        },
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
                    this.$refs.areaColorConfigSet.averageNumberLevel()
                    this.$parent.refreshThemesData()
                }
            })
        },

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
                        // this.areaColorDataItemList=this.chartConfigItemList.filter(item=>item.selected)
                        this.dataFieldItemList=this.value.dataFieldsVO.colorStyleItemList.filter(item=>this.value.dataFieldsVO.dataFields.includes(item.dataField))
                    }
                    this.chartConfigNumberItemList=this.value.dataFieldsVO&&this.value.dataFieldsVO.colorStyleNumberItemList?this.value.dataFieldsVO.colorStyleNumberItemList:[]
                    this.tableData=this.value.dataFieldsVOList?this.value.dataFieldsVOList:[];
                    if(this.value.areaColorVO) {
                        this.areaColorDataItem=this.value.areaColorVO.dataFields[0]
                        this.areaColorTypeList=this.value.areaColorVO.areaColorTypeList?this.value.areaColorVO.areaColorTypeList:[]
                        this.areaColorConfigNumberItemList=this.value.areaColorVO.areaColorTypeNumberList?this.value.areaColorVO.areaColorTypeNumberList:[]
                    }else{
                        this.areaColorDataItem=null
                        this.areaColorTypeList=[]
                        this.areaColorConfigNumberItemList=[]
                    }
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
        .qtRegionalThemesDetailsConfigBtn{
            height: 30px;
            border: 1px solid #4d4d4d;
            background: #e6e6e6;
            border-radius: 6px;
            line-height: 24px;
            cursor: pointer;
            user-select: none;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 0 20px;
            position: relative;
            width: 140px;
            position: relative;
            .qtRegionalThemesDetailsConfigBtnArrow{
                box-sizing: unset;
                width: 6px;
                height: 6px;
                border-top: 1px solid #000;
                border-left: 1px solid #000;
                transition: all 0.4s;
                position: absolute;
                right: 8px;
                cursor: pointer;
                user-select: none;
                transform: rotate(135deg);
            }
        }
        .qtRegionalThemesDetailsConfigItem{
            display: flex;
            align-items: center;
            .qtRegionalThemesDetailsConfigItemLabel{
                white-space: nowrap;
                align-self: flex-start;
            }
            .qtRegionalThemesDetailsConfigItemContent{
                display: flex;
                flex-direction: column;
                grid-gap: 10px;
                flex: 1;
                position: relative;
                .qtRegionalThemesDetailsConfigItemRow{
                    display: flex;
                    height: 30px;
                    align-items: center;
                    .rowItem{
                        display: flex;
                        margin-left: 14px;
                        height: 100%;
                        align-items: center;
                        label{
                            white-space: nowrap;
                        }
                        .rowItemInput{
                            margin-left: 10px;
                            height: 100%;
                        }
                        .rowItemInputWidth{
                            width: 100px;
                        }
                        .qtMutipleSelect{
                            width: 200px;
                        }
                        .rowItemInputSmall{
                            margin-left: 10px;
                            height: 100%;
                            width: 80px;
                        }
                        .rowItemChartSelect{
                            min-width: 200px;
                        }
                    }
                }
                .qtRegionalThemesDetailsConfigItemRowContent{
                    height: auto;
                    margin-left: 14px;
                    background: #fff;
                    border: 1px solid #000;
                    width: 100%;
                    padding: 10px;
                    box-sizing: border-box;
                    max-width: 526px;
                    overflow-x: auto;
                    min-height: 114px;
                    &::-webkit-scrollbar {
                        background-color: #dadada;
                        width: 5px;
                        height: 5px;
                    }

                    &::-webkit-scrollbar-thumb {
                        background: #c4c4c4;
                    }
                }
                .qtRegionalThemesDetailsConfigItemRowTableContainer{
                    height: auto;
                    margin-left: 14px;
                }
            }
        }
    }

}
</style>