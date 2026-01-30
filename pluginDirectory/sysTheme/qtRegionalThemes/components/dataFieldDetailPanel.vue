<template>
    <div class="dataFieldDetailDialogContent">
        <div class="dataFieldDetailDialogItem">
            <label class="dataFieldDetailDialogItemlabel">详情名称</label>
            <qtTextInput
            class="dataFieldDetailDialogItemInput"
            v-model="dataFieldDetailData.name"
            :placeholder="`请输入名称`"
            @change="saveDataFieldDetail"
            />
        </div>
        <div class="dataFieldDetailDialogItem" v-if="dataFieldDetailData.echartType!=='文本行'">
            <label class="dataFieldDetailDialogItemlabel">详情样式</label>
            <qtChartSelect class="dataFieldDetailDialogItemInput" v-model="dataFieldDetailData.styleId" :selectList="echartTypeTemplateList" @change="saveDataFieldDetail"/>
        </div>
        <div class="dataFieldDetailDialogItem" v-if="dataFieldDetailData.echartType!=='文本行'">
            <label class="dataFieldDetailDialogItemlabel">数据项</label>
            <qtMutipleSelect ref="qtMutipleSelect" class="dataFieldDetailDialogItemInput" v-model="dataFieldDetailData.dataJsonFields" :selectList="dataItemList" @changeItem="saveDataFieldDetail"/>
        </div>
        <div class="dataFieldDetailDialogItem">
            <label class="dataFieldDetailDialogItemlabel">高度</label>
            <qtNumberInput class="dataFieldDetailDialogItemInput"
                           :step="1"
                            v-model="dataFieldDetailData.hights"
                            @change="saveDataFieldDetail"/>
        </div>
    </div>
</template>

<script>
import {editDataFields} from "@p/http/qtRegionalThemes.js"
import qtMutipleSelect from "./qtMutipleSelect/index.vue"
import qtChartSelect from "./qtChartSelect.vue"
export default {
  props: ["http", "baseUrl","regionalThemesData","echartTemplateList"],
  components:{
    qtMutipleSelect,qtChartSelect
  },
  data() {
    return {
        dataItemList:[],
        echartTypeTemplateList:[],
        dataFieldDetailData:{}

    };
  },
  methods: {
    editDataFieldDetail(param){
        this.dataFieldDetailData=param
        this.echartTypeTemplateList=this.echartTemplateList.filter(ite=>{
          return ite.name===this.dataFieldDetailData.echartType
        })
        this.dataItemList=JSON.parse(JSON.stringify(this.regionalThemesData.regionalTableManageVO.filedRelation.filter(item=>item.filedName!=="show_grede"&&item.filedName!=="location")))
        this.dataFieldDetailData.dataJsonFields=typeof this.dataFieldDetailData.dataFields==='string'?JSON.parse(this.dataFieldDetailData.dataFields):[]
        this.dataItemList=this.dataItemList.map(item=>{
            if(this.dataFieldDetailData.dataJsonFields.includes(item.value)){
                item.selected=true
            }
            return item
        })
    },
    saveDataFieldDetail(){
        let data=this.dataFieldDetailData;
        data.dataFields=JSON.stringify(data.dataJsonFields)
        editDataFields(this.http,this.baseUrl,data).then(res=>{
            if(res.data.code===200){
                this.$parent.$parent.refreshThemesData()
            }
        })
    },
  }
};
</script>

<style lang="scss" scoped>
  .dataFieldDetailDialogContent{
    margin-left: 74px;
    display: flex;
    flex-direction: column;
    grid-gap: 14px;
    box-sizing: border-box;
    .dataFieldDetailDialogItem{
      display: flex;
      height: 30px;
      grid-gap: 10px;
      .dataFieldDetailDialogItemlabel{
        width: 64px;
        text-align: end;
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