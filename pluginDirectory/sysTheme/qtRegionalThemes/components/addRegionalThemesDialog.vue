<template>
    <div class="addRegionalThemesDialogContent">
      <div class="addRegionalThemesDialogItem">
        <label class="addRegionalThemesDialogItemlabel">专题名称</label>
        <qtTextInput
          class="addRegionalThemesDialogItemInput"
          v-model="themesData.name"
          :placeholder="`请输入名称`"/>
      </div>
      <div class="addRegionalThemesDialogItem">
        <label class="addRegionalThemesDialogItemlabel">国家/地区</label>
        <qtSelectInput
          class="addRegionalThemesDialogItemInput"
          v-model="themesData.area"
          :selectList="regionalThemesAreaList"
          :placeholder="`请输入或选择国家地区`"
        />
      </div>
      <div class="addRegionalThemesDialogItem">
        <label class="addRegionalThemesDialogItemlabel">专题分类</label>
        <qtSelectInput
          class="addRegionalThemesDialogItemInput"
          v-model="themesData.classify"
          :selectList="regionalThemesClassifyList"
          :placeholder="`请输入或选择分类`"
        />
      </div>
      <div class="addRegionalThemesDialogTextAreaItem">
        <label class="addRegionalThemesDialogItemlabel">专题概述</label>
        <tsbhTextArea  v-model="themesData.describes" class="addRegionalThemesDialogItemTextarea"/>
      </div>

      <div class="addRegionalThemesDialogBtnContainer">
        <div class="addRegionalThemesDialogBtn" @click="addRegionalThemes">新建</div>
      </div>
    </div>
</template>

<script>
import {addOrUpdateRegionalThemes} from "@p/http/qtRegionalThemes.js"
import regionalThemesMixin from '../mixin/index.js'
export default {
  mixins:[regionalThemesMixin],
  props: ["http", "baseUrl"],
  data() {
    return {
      themesData: {
        name:"",
        area:{},
        classify:{},
        describes:""
      },
      regionalThemesAreaList:[],
      regionalThemesClassifyList:[]
    };
  },
  mounted(){
    this.getRegionalThemesClassifyList()
    this.getRegionalThemesAreaList()
  },
  methods: {
    addRegionalThemes(){
      let data={
        name:this.themesData.name,
        describes:this.themesData.describes,
        regionalData:{},
        regionalTopicClassify:{}
      }
      if(this.themesData.area.type==='input'){
        let area=this.regionalThemesAreaList.find(item=>item.label===this.themesData.area.value)
        if(area){
          data.regionId=area.value
          data.regionalInsert=false
        }else{
          data.regionalData.name=this.themesData.area.value
          data.regionalInsert=true
        }
      }else if(this.themesData.area.type==='select'){
        data.regionId=this.themesData.area.value
        data.regionalInsert=false
      }

      if(this.themesData.classify.type==='input'){
        let classify=this.regionalThemesClassifyList.find(item=>item.label===this.themesData.classify.value)
        if(classify){
          data.classifyId=classify.value
          data.classifyInsert=false
        }else{
          data.regionalTopicClassify.name=this.themesData.classify.value
          data.classifyInsert=true
        }
      }else if(this.themesData.classify.type==='select'){
        data.classifyId=this.themesData.classify.value
        data.classifyInsert=false
      }
      addOrUpdateRegionalThemes(this.http,this.baseUrl,data).then(res=>{
        if(res.data.code===200){
          this.$message.success("添加成功!")
          this.$parent.$parent.closeDialog()
          this.$parent.$parent.$parent.openEditing(res.data.data)
          this.$parent.$parent.$parent.refreshThemesList()
        }
      })
    }
  },
};
</script>

<style lang="scss" scoped>
  .addRegionalThemesDialogContent{
    padding: 26px;
    display: flex;
    flex-direction: column;
    grid-gap: 10px;
    box-sizing: border-box;
    .addRegionalThemesDialogItem{
      display: flex;
      height: 30px;
      .addRegionalThemesDialogItemlabel{
        width: 86px;
      }
      .addRegionalThemesDialogItemInput{
        height: 100%;
        flex: 1;
      }
    }
    .addRegionalThemesDialogTextAreaItem{
      .addRegionalThemesDialogItemTextarea{
        height: 190px;
        width: 100%;
        margin-top: 10px;
      }
    }
    .addRegionalThemesDialogBtnContainer{
      display: flex;
      justify-content: center;
      .addRegionalThemesDialogBtn{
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