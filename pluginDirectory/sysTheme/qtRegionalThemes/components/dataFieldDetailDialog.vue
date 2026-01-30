<template>
    <div class="dataFieldDetailDialogContent">
        <div class="dataFieldDetailDialogItem">
            <label class="dataFieldDetailDialogItemlabel">详情名称</label>
            <qtTextInput
            class="dataFieldDetailDialogItemInput"
            v-model="dataFieldDetailData.name"
            :placeholder="`请输入名称`"/>
        </div>
        <div class="dataFieldDetailDialogItem" v-if="dataFieldDetailData.echartType!=='文本行'">
            <label class="dataFieldDetailDialogItemlabel">详情样式</label>
            <qtChartSelect class="dataFieldDetailDialogItemInput" v-model="dataFieldDetailData.styleId" :selectList="echartTypeTemplateList" />
        </div>
        <div class="dataFieldDetailDialogItem" v-if="dataFieldDetailData.echartType!=='文本行'">
            <label class="dataFieldDetailDialogItemlabel">数据项</label>
            <qtMutipleSelect ref="qtMutipleSelect" class="dataFieldDetailDialogItemInput" v-model="dataFieldDetailData.dataFields" :selectList="dataItemList" />
        </div>
        <div class="dataFieldDetailDialogItem">
            <label class="dataFieldDetailDialogItemlabel">高度</label>
            <qtNumberInput class="dataFieldDetailDialogItemInput"
                           :step="1"
                            v-model="dataFieldDetailData.hights"/>
        </div>
      <div class="dataFieldDetailDialogBtnContainer">
        <div class="dataFieldDetailDialogBtn" @click="addDataFieldDetail">增加数据栏</div>
      </div>
    </div>
</template>

<script>
import {editDataFields} from "@p/http/qtRegionalThemes.js"
import qtMutipleSelect from "./qtMutipleSelect/index.vue"
import qtChartSelect from "./qtChartSelect.vue"
export default {
  props: ["http", "baseUrl","regionalThemesData","dataFieldDetailData","echartTemplateList"],
  components:{
    qtMutipleSelect,qtChartSelect
  },
  data() {
    return {
        dataItemList:[],
        echartTypeTemplateList:[]

    };
  },
  methods: {
    addDataFieldDetail(){
        let data=this.dataFieldDetailData;
        data.dataFields=JSON.stringify(data.dataFields)
        editDataFields(this.http,this.baseUrl,data).then(res=>{
            if(res.data.code===200){
                this.$parent.$parent.closeDialog()
                this.$parent.$parent.$parent.refreshThemesEditingData()
            }
        })
    },
    open(){
        this.echartTypeTemplateList=this.echartTemplateList.filter(ite=>{
          return ite.name===this.dataFieldDetailData.echartType
        })
    }
  },
  watch:{
    regionalThemesData:{
        handler(newVal,oldVal){
            this.dataItemList=JSON.parse(JSON.stringify(newVal.regionalTableManageVO.filedRelation.filter(item=>newVal.dataFieldsVO.dataFields.includes(item.filedName))));
            this.dataFieldDetailData.dataFields=this.dataFieldDetailData.dataFields&&typeof this.dataFieldDetailData.dataFields==='string'?JSON.parse(this.dataFieldDetailData.dataFields):[]
            this.dataItemList.map(item=>{
                if(this.dataFieldDetailData.dataFields.includes(item.value)){
                    item.selected=true
                }
            })
        },
        immediate:true
    }, 
  }
};
</script>

<style lang="scss" scoped>
  .dataFieldDetailDialogContent{
    padding: 26px;
    display: flex;
    flex-direction: column;
    grid-gap: 10px;
    box-sizing: border-box;
    .dataFieldDetailDialogItem{
      display: flex;
      height: 30px;
      .dataFieldDetailDialogItemlabel{
        width: 86px;
      }
      .dataFieldDetailDialogItemInput{
        height: 100%;
        flex: 1;
        max-width: 220px;
      }
    }
    .dataFieldDetailDialogTextAreaItem{
      .dataFieldDetailDialogItemTextarea{
        height: 190px;
        width: 100%;
        margin-top: 10px;
      }
    }
    .dataFieldDetailDialogBtnContainer{
      display: flex;
      justify-content: center;
      .dataFieldDetailDialogBtn{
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
  }
</style>