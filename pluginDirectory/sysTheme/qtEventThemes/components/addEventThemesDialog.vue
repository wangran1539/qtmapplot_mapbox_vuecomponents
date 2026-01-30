<template>
    <div class="addEventThemesDialogContent">
      <div class="addEventThemesDialogItem">
        <label class="addEventThemesDialogItemlabel">专题名称</label>
        <qtTextInput
          class="addEventThemesDialogItemInput"
          v-model="themesData.name"
          :placeholder="`请输入名称`"/>
      </div>
      <div class="addEventThemesDialogItem">
        <label class="addEventThemesDialogItemlabel">国家/地区</label>
        <qtSelectInput
          class="addEventThemesDialogItemInput"
          v-model="themesData.area"
          :selectList="eventThemesAreaList"
          :placeholder="`请输入或选择国家地区`"
        />
      </div>
      <div class="addEventThemesDialogItem">
        <label class="addEventThemesDialogItemlabel">专题分类</label>
        <qtSelectInput
          class="addEventThemesDialogItemInput"
          v-model="themesData.classify"
          :selectList="eventThemesClassifyList"
          :placeholder="`请输入或选择分类`"
        />
      </div>
      <div class="addEventThemesDialogTextAreaItem">
        <label class="addEventThemesDialogItemlabel">专题概述</label>
        <tsbhTextArea  v-model="themesData.describes" class="addEventThemesDialogItemTextarea"/>
      </div>

      <div class="addEventThemesDialogBtnContainer">
        <div class="addEventThemesDialogBtn" @click="addEventThemes">新建</div>
      </div>
    </div>
</template>

<script>
export default {
  props: ["http", "baseUrl"],
  data() {
    return {
      themesData: {
        name:"",
        area:{},
        classify:{},
        describes:""
      },
      eventThemesAreaList:[],
      eventThemesClassifyList:[]
    };
  },
  mounted(){
    this.getEventThemesClassifyList()
    this.getEventThemesAreaList()
  },
  methods: {
    addEventThemes(){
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