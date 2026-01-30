<template>
    <div class="addThemesDataDialogContent">
        <label v-if="dialogKey==='addThemesDataFromExcel'" for="addThemesDataFromExcelBtn" class="addThemesDataDialogBtn" >选择Excel文件</label>
        <input type="file" id="addThemesDataFromExcelBtn" style="display:none" accept=".csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel" @change="importDataFromExcel">
        <div class="addThemesDataDialogBtnContainer">
          <div v-if="dialogKey==='addThemesDataFromSql'" class="addThemesDataDialogBtn" @click="getSqlList">选择数据库</div>
          <div v-if="dialogKey==='addThemesDataFromOtherSql'" class="addThemesDataDialogBtn" @click="getOtherSqlTableList">选择表数据</div>
          <listSelectWrapper ref="listSelectWrapper" :selectList="sqlTableList" @select="importDataFromSql" title="name"/>
        </div>
        <div class="dataSourceNameContainer">
            <div class="dataSourceName" :title="fileName">{{fileName}}</div>
            <div class="dataSourceNameBtn" v-html="svgConfig.inputClear" @click="clearDataSource"></div>
        </div>
        <div class="areaDataItem">
            <label class="areaDataItemlabel">区域数据</label>
            <qtSelect v-model="areaItemdata" class="areaDataItemSelect" :selectList="itemDataList" @change="changeAreaItem"/>             
        </div>
        <regionalThemesTable class="regionalThemesTable" :isShowCheck="true" :tableHeadObj="tableHeadObj" :desserts="tableData" :tableChooseList="[]" />
        <div class="areaDataItem">
            <label class="areaDataItemlabel" >统计数据</label>
            <qtMutipleSelect ref="qtMutipleSelect" class="areaDataItemSelect" v-model="statisticItemData" :selectList="itemDataList" />
        </div>
        <div class="addThemesDataDialogBtn" style=" margin: auto;" @click="addThemesData">增加数据项</div>
    </div>
</template>

<script>
import svgConfig from "@p/svgConfig"
import regionalThemesTable from "./regionalThemesTable.vue"
import listSelectWrapper from "./listSelectWrapper.vue"
import qtMutipleSelect from "./qtMutipleSelect/index.vue"
import {parseExcelAndSave,addThemesData,getSqlList,importDataFromSql,getOtherSqlTableList,selectOtherSqlTable} from "@p/http/qtRegionalThemes.js"
export default {
  components:{
    regionalThemesTable,
    qtMutipleSelect,
    listSelectWrapper

  },
  props: ["http", "baseUrl","dialogKey","regionalThemesId","otherSql"],
  data() {
    return {
        svgConfig,
        fileName:"",
        areaItemdata:"",
        itemDataList:[],
        statisticItemData:[],
        tableHeadObj: {
            id: "表头",
            isCheck: false,
            tableHeadList: [],
        },
        tableData:[],
        themesData:null,
        sqlTableList:[],
        
    };
  },
  methods: {
    //导入数据
    importDataFromSql(item){
      if(this.dialogKey==='addThemesDataFromSql'){
        if(!item.id) return
        importDataFromSql(this.http,this.baseUrl,{id:item.id}).then(res=>{
          if(res.data.code===200){
              let data=res.data.data;
              this.initData(data)
            }
          })
        }else if(this.dialogKey==='addThemesDataFromOtherSql'){
          if(!this.otherSql ||!this.otherSql.id ||!this.regionalThemesId) return
          let data={
            baseInfo:{
              id:this.otherSql.id,
              tableName:item.name
            },
            topicId:this.regionalThemesId
          }
          selectOtherSqlTable(this.http,this.baseUrl,data).then(res=>{
            if(res.data.code===200){
              let data=res.data.data;
              this.initData(data)
            }
          })
        }
     
    },
    importDataFromExcel(files){
      let file=files.target.files[0]
      if(file&&this.regionalThemesId){
        let formData=new FormData()
        formData.append("file",file)
        formData.append("topicId",this.regionalThemesId)
        parseExcelAndSave(this.http,this.baseUrl,formData).then(res=>{
          if(res.data.code===200){
            let data=res.data.data;
            this.initData(data)
          }
        })
      }
    },
    initData(data){
        this.themesData=data;
        this.fileName=data.name
        let filedRelation=JSON.parse(data.filedRelation)
        this.itemDataList=filedRelation.filter(item=>item.filedName!=="show_grede"&&item.filedName!=="selected" &&item.filedName!=="location").map(item=>{
            item.label=item.filedAlias
            item.value=item.filedName
            return item
        })
        this.tableData=data.list
    },
    //更改区域数据项
    changeAreaItem(val){
      this.tableHeadObj.tableHeadList=[]
      let item= this.itemDataList.find(item=>item.value===val)
      this.tableHeadObj.tableHeadList.push({
        label:item.label,
        value:val
      })
    },
    addThemesData(){
      let data=this.themesData;
      let ids=this.tableData.filter(item=>item.selected).map(item=>{
          return item.id
      })
      data.selectFields=JSON.stringify(this.statisticItemData);
      data.ids=ids;
      data.nameField=this.areaItemdata;
      delete data.list
      addThemesData(this.http,this.baseUrl,data).then(res=>{
        if(res.data.code===200){
            this.$parent.$parent.closeDialog()
            this.$parent.$parent.$parent.refreshThemesEditingData()
        }
      })
    },
    getSqlList(){
      if(this.regionalThemesId){
        this.$refs.listSelectWrapper.open();
        getSqlList(this.http,this.baseUrl,this.regionalThemesId).then(res=>{
          if(res.data.code===200){
            this.sqlTableList=res.data.data?res.data.data:[]
          }
        })
      }
    },
    getOtherSqlTableList(){
      if(this.otherSql&&this.otherSql.id){
        this.$refs.listSelectWrapper.open();
        getOtherSqlTableList(this.http,this.baseUrl,this.otherSql.id).then(res=>{
          if(res.data.code===200){
            this.sqlTableList=res.data.data?res.data.data.map(item=>{
              let obj={}
              obj.name=item
              return obj
            }):[]
          }
        })
      }
      
    },
    clearDataSource(){

    },
  },
};
</script>

<style lang="scss" scoped>
  .addThemesDataDialogContent{
    padding: 26px;
    display: flex;
    flex-direction: column;
    grid-gap: 10px;
    box-sizing: border-box;
    position: relative;
    .dataSourceNameContainer{
        height: 30px;
        position: relative;
        .dataSourceName{
            height: 100%;
            border: 1px solid #8e8e8e;
            border-radius: 6px;
            background: #fff;
            padding-left: 8px;
            line-height: 30px;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
            padding-right: 30px;

        }
        .dataSourceNameBtn{
            position: absolute;
            right: 10px;
            top: 50%;
            width: 18px;
            height: 18px;
            transform: translateY(-50%);
            cursor: pointer;
            user-select: none;
        }
    }
    .areaDataItem{
      display: flex;
      height: 30px;
      .areaDataItemlabel{
        margin-right: 10px;
      }
      .areaDataItemSelect{
        width: 222px;
        height: 100%;
        flex: 1;
      }
    }
    .regionalThemesTable{
      max-height: 600px;
      overflow-y: auto;
    }
    .addThemesDataDialogBtnContainer{
      position: relative;
      width: 151px;
    }
    .addThemesDataDialogBtn{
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
        width: 110px;
    }
    
  }
</style>