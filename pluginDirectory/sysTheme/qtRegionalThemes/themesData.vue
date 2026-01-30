<template>
    <div class="qtRegionalThemesDataWrapper">
        <div class="qtRegionalThemesDataBtnContainer">
             <div class="qtRegionalThemesDataBtn" @click="showOtherSqlList">
                <span> 从第三方库新增</span>
                <listSelectWrapper ref="listSelectWrapper" :selectList="otherSqlList" @select="selectOtherSql" title="showName"/>
            </div>
            <div class="qtRegionalThemesDataBtn" @click="openDialog('addThemesDataFromSql')">
                从数据库新增
            </div>
            <div class="qtRegionalThemesDataBtn" @click="openDialog('addThemesDataFromExcel')">
                从外部文件新增
            </div>
        </div>
        <qtFlexScrollContainer :isXScroll="true" class="regionalThemesTableContainer">
            <regionalThemesTable class="regionalThemesTable" :isShowCheck="true" :tableHeadObj="tableHeadObj" :desserts="tableData" :tableChooseList="[]" :contextMenuList="contextMenuList" @contextMenuItemClick="contextMenuItemClick"
            @changeLocation="changeLocation" :isPagination="true" :size="20"/>
        </qtFlexScrollContainer>
        <!-- <div class="regionalThemesLevelStyleContainer">
            <span class="regionalThemesLevelStyleTitle"> 专题数据层级样式</span>
            <div class="regionalThemesLevelStyleContent">
                <div class="regionalThemesLevelStyleColumn">
                   <div class="regionalThemesLevelStyleItem">
                        <label>层级分类</label>
                        <qtSelect v-model="themesLevel" class="regionalThemesLevelStyleItemSelect" :selectList="themesLevelClassifyList" @change="switchRegionalDataLayerStyle"/>
                   </div>
                    <div class="regionalThemesLevelStyleItem">
                        <label>重要程度:</label>
                        <qtRadio v-for="(item,index) in importentanceDegreeList" 
                            :key="index"
                            :label="item.label"
                            :radioKey="item.value"
                            v-model="importentanceDegree"
                            @change="switchRegionalDataLayerStyle"
                        />
                   </div>
                </div>
                 <div class="regionalThemesLevelStyleColumn">
                   <div class="regionalThemesLevelStyleItem">
                        <qtCheckBox
                            v-model="chartTextChecked"
                            @change="changeRegionalDataLayerStyle($event,'showAreaName')"
                            label="名称和数值">
                        </qtCheckBox>
                   </div>
                    <div class="regionalThemesLevelStyleItem">
                        <qtCheckBox
                            v-model="chartChecked"
                            @change="changeRegionalDataLayerStyle($event,'showStatisticChart')"
                            label="统计图表">
                        </qtCheckBox>
                   </div>
                </div>
            </div>
        </div> -->
    </div>
</template>

<script>
import regionalThemesTable from "./components/regionalThemesTable.vue"
import listSelectWrapper from "./components/listSelectWrapper.vue"
import {editOneSqlData} from "@p/http/qtRegionalThemes.js"
import {editRegionalDataLayerStyle,deleteOneSqlData,getOtherSqlList} from "@p/http/qtRegionalThemes.js"

export default {
    props:["value","http","baseUrl","themesLevelClassifyList"],
    model: {
        prop: "value",
        event: "change",
    },
    components:{
      regionalThemesTable,
      listSelectWrapper  
    },
    data(){
        return{
            tableHeadObj: {
                id: "表头",
                selected: false,
                tableHeadList: [],
            },
            tableData:[],
            themesLevel:"",
            importentanceDegreeList:[
                {
                    label:"一级",
                    value:"1"
                },
                {
                    label:"二级",
                    value:"2"
                },
                {
                    label:"三级",
                    value:"3"
                },
                {
                    label:"四级",
                    value:"4"
                },
            ],
            importentanceDegree:"1",
            chartTextChecked:false,
            chartChecked:false,
            contextMenuList: [
                [
                    { name: "编辑数据项"},
                    { type: "Dashline" },
                    { name: "显示等级一" },
                    { name: "显示等级二" },
                    { name: "显示等级三" },
                    { name: "显示等级四" },
                    { type: "Dashline" },
                    { name: "删除" },
                ],
            ],
            otherSqlList:[]
        }
    },
    created(){
        this.getOtherSqlList()
    },
    methods:{
        init(){
            this.themesLevel=this.themesLevelClassifyList[0].id
            this.switchRegionalDataLayerStyle();
        },
        //获取第三方数据库列表
        getOtherSqlList(){
            getOtherSqlList(this.http,this.baseUrl).then(res=>{
                this.otherSqlList=res.data.data?res.data.data:[]
            })
        },
        //显示第三方数据库列表
        showOtherSqlList(){
            this.$refs.listSelectWrapper.open()
        },
        //选择第三方数据库
        selectOtherSql(item){
            if(item.id)
            this.openDialog("addThemesDataFromOtherSql",item)
        },
        openDialog(type,item){
            let param=item?item:{}
            this.$parent.openDialog(type,param)
        },
        contextMenuItemClick(item,contextMenu,e){
          switch(item.name){
            case "显示等级一":
                this.editOneSqlData(contextMenu.item,1)
                break;
            case "显示等级二":
                this.editOneSqlData(contextMenu.item,2)
                break;
            case "显示等级三":
                this.editOneSqlData(contextMenu.item,3)
                break;
            case "显示等级四":
                this.editOneSqlData(contextMenu.item,4)
                break;
            case "删除":
                this.deleteOneSqlData(contextMenu.item,contextMenu.index)
                break;
            case "编辑数据项":
                this.openDialog('addThemesDataFromSql')
                break;
          }
        },
        editOneSqlData(item,val,coor){
            let data={
                id:this.value.regionalTableManageVO.id,
                tableName:this.value.regionalTableManageVO.tableName,
                topicId:this.value.id,
                oneData:{
                    id:item.id,
                    "show_grede":val,
                }
            }
            if(coor){
                if(!item.location)item.location={}
                if(!item.location.location)item.loacation.location={}
                item.location.location.coordinates=coor
                data.oneData.location=item.location
            }else{
                item.show_grede=val
            }
            editOneSqlData(this.http,this.baseUrl,data).then(res=>{
                // console.log(22222222222,this.value)
                // this.$parent.refreshThemesData()
            })
        },
        deleteOneSqlData(item,index){
            if(!item.id)return
            let data={
                id:this.value.regionalTableManageVO.id,
                tableName:this.value.regionalTableManageVO.tableName,
                topicId:this.value.id,
                oneData:{
                    id:item.id,
                }
            }
            deleteOneSqlData(this.http,this.baseUrl,data).then(res=>{
                if(res.data.code===200){
                    this.tableData.splice(index,1)
                }
            })
        },
        changeLocation(coor,item){
            this.editOneSqlData(item,item["show_grede"],coor)
        },
        //更改专题数据层级样式
        changeRegionalDataLayerStyle(val,type){
            let data={
                "hierarchyId":this.themesLevel,
                "topicId": this.value.id,
                "importance":this.importentanceDegree,
            }
            data[type]=val
            if(this.value.layStyleMap&&this.value.layStyleMap[this.themesLevel]&&this.value.layStyleMap[this.themesLevel][this.importentanceDegree]&&this.value.layStyleMap[this.themesLevel][this.importentanceDegree][0]){
                data["id"]=this.value.layStyleMap[this.themesLevel][this.importentanceDegree][0].id
            }
            editRegionalDataLayerStyle(this.http,this.baseUrl,data).then(res=>{
                this.$parent.refreshThemesData()
            })
        },
        switchRegionalDataLayerStyle(){
            if(this.value.layStyleMap&&this.value.layStyleMap[this.themesLevel]&&this.value.layStyleMap[this.themesLevel][this.importentanceDegree]&&this.value.layStyleMap[this.themesLevel][this.importentanceDegree][0]){
                this.chartTextChecked= this.value.layStyleMap[this.themesLevel][this.importentanceDegree][0].showAreaName;
                this.chartChecked= this.value.layStyleMap[this.themesLevel][this.importentanceDegree][0].showStatisticChart;
            }else{
                this.chartTextChecked=false
                this.chartChecked=false
            }
        }
    },
    watch:{
        value:{
            handler(val){
                this.tableHeadObj.tableHeadList= this.value.regionalTableManageVO.filedRelation;
                this.tableData=this.value.regionalTableManageVO.list?this.value.regionalTableManageVO.list:[];
            }
        },
    }

}
</script>

<style lang="scss" scoped>
.qtRegionalThemesDataWrapper{
    flex: 1;
    display: flex;
    flex-direction: column;
    .qtRegionalThemesDataBtnContainer{
        display: flex;
        grid-gap: 10px;
        .qtRegionalThemesDataBtn{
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
            width: 120px;
            position: relative;
        }
         
    }
    .regionalThemesTableContainer{
        margin-top: 16px;
        position: relative;
    }
    .regionalThemesLevelStyleContainer{
       .regionalThemesLevelStyleTitle {
        color: #3074b0;
        font-weight: bold;
        display: flex;
        align-items: center;
       }
       .regionalThemesLevelStyleContent{
        display: grid;
        grid-template-columns: 1.5fr 1fr;
        margin: 10px 0 0 20px;
        .regionalThemesLevelStyleColumn{
            display: flex;
            flex-direction: column;
            grid-gap: 10px;
            &:first-child{
                border-right: 1px solid #cfcfcf;
            }
            &:nth-of-type(2){
                margin-left: 20px;
            }

            .regionalThemesLevelStyleItem {
                display: flex;
                height: 30px;
                align-items: center;
                label{
                    margin-right: 10px;
                }
                .regionalThemesLevelStyleItemSelect{
                    height: 100%;
                    width: 40%;
                }
            }
        }
       }
    }
}

</style>