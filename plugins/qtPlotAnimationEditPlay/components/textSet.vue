<template>
  <qtDialogWrapper class="textSet" dialogTitle="字幕设置" @close="close"  :isShowClose="true">
    <div class="textContainer">
        <div class="formItemContainer">
            <div class="formItem" style="height:auto">
                <label class="formItemLabel">文字</label>
                <tsbhTextArea class="tsbhTextArea" v-model="textSetData.content" @blur="changeStyleData"/>
            </div>
        </div>
        <div class="formItemContainer colunmThree">
            <div class="formItem">
                <label class="formItemLabel">字体</label>
                 <qtSelect
                    class="qtSelect"
                    v-model="textStyleData['font-family']"
                    :selectList="fontFamilyList"
                    @change="changeStyleData"
                    />
            </div>
            <div class="formItem">
                <label class="formItemLabel">大小</label>
                <qtNumberInput 
                            class="qtNumberInput"
                            :step="1"
                            :minNum='1'
                            v-model="textStyleData['font-size']"
                            @input="changeStyleData" />
            </div>
            <div class="formItem">
                <label class="formItemLabel">颜色</label>
                <qtColorEdit :http="http" :baseUrl="baseUrl" class="qtColorBox"
                            v-model="textStyleData.color"
                            @change="changeStyleData"
                            :colorPicker="true" />
            </div>
        </div>
         <div class="formItemContainer colunmThree">
            <div class="formItem">
                <label class="formItemLabel">描边</label>
                <qtNumberInput 
                        class="qtNumberInput"
                        :step="1"
                        :minNum='0'
                        @input="changeStyleData"
                        v-model="textStyleData['-webkit-text-stroke-width']" />
            </div>
            <div class="formItem">
                <label class="formItemLabel">颜色</label>
                <qtColorEdit :http="http" :baseUrl="baseUrl" class="qtColorBox"
                        v-model="textStyleData['-webkit-text-stroke-color']"
                        @change="changeStyleData"
                        :colorPicker="true" />
            </div>
            <div class="formItem">
                <qtCheckBox v-model="textStyleData.isShowBackground"
                        @change="changeStyleData"
                        label="背景颜色" />
                <qtColorEdit :http="http" :baseUrl="baseUrl" class="qtColorBox"
                        v-model="textStyleData.backgroundColor"
                        @change="changeStyleData"
                        :colorPicker="true" />
            </div>
        </div>
         <div class="formItemContainer colunmThree1">
            <div class="formItem">
                <label class="formItemLabel">对齐</label>
                <div class="textLayoutContainer">
                  <div class="textLayoutItem" v-for="(item,index) in textLayoutList" :key="index" @click="textLayoutChange(item.key)">
                    <div v-html="item.icon"></div>
                  </div>
                </div>
            </div>
            <div class="formItem">
                <label class="formItemLabel">间距</label>
                 <qtNumberInput 
                        class="qtNumberInput"
                        :step="1"
                        :minNum='0'
                        @input="changeStyleData"
                        v-model="textStyleData['letter-spacing']" />
            </div>
            <div class="formItem">
                <label class="formItemLabel">高度</label>
                <qtNumberInput 
                        class="qtNumberInput"
                        :step="1"
                        :minNum='0'
                        @input="changeStyleData"
                        v-model="textStyleData.bottom" />
            </div>
        </div>
    
    </div>
  </qtDialogWrapper>
</template>
<script>
import svgConfig from "@p/svgConfig";
import {addEditText} from "@p/js/qtSituationBroadcast";
import Enum from "@p/js/qtSimuationBroadcastEnum";
export default {
  name:"textSet",
  props: [ "http", "baseUrl","sectionId","chooseScenarioId","playTime"],
  data() {
    return {
      Enum,
      svgConfig,
      fontFamilyList:[
        {
            label:"黑体",
            value:"SimHei"
        }
      ],
      textLayoutList:[
        {
          key:"left",
          icon:svgConfig.qtSubtitleLeft,
        },
         {
          key:"center",
          icon:svgConfig.qtSubtitleCenter,
        },
         {
          key:"right",
          icon:svgConfig.qtSubtitleRight,
        },
      ],
      textStyleData:{
        "font-family":"SimHei",
        "font-size":24,
        "color":"#000",
        "-webkit-text-stroke-width":3,
        "-webkit-text-stroke-color":"#ce834a",
        "backgroundColor":"#284977",
        "letter-spacing":0,
        "bottom":30,
        "left":'center',
        "isShowBackground":false
      },
      textSetData:{
        content:""
      },
    };
  },
  methods: {
    showAddText(){
        if(!this.chooseScenarioId){
            this.$message.warning("请选择场景!")
            return
        }
        if(!this.sectionId){
            this.$message.warning("请选择章节!")
            return
        }
        this.textSetData={
            content:"",
        }
        addEditText(this.http,this.baseUrl,{chapterId:this.sectionId,scenarioId:this.chooseScenarioId,startTime:Number(this.playTime)}).then(res=>{
           if(res.data.code===200&&res.data.result){
            this.$message.success("添加成功")
            this.$parent.refreshActionList();
            this.textSetData=res.data.result;
            if(this.textSetData.subtitleConfig){
              let style=JSON.parse(this.textSetData.subtitleConfig)
              this.textStyleData=Object.assign(this.textStyleData,style)
            }
           }
        })
    },
    showEditText(item){
        this.textSetData=item
        if(this.textSetData.subtitleConfig){
          let style=JSON.parse(this.textSetData.subtitleConfig)
          this.textStyleData=Object.assign(this.textStyleData,style)
        }
    },
    textLayoutChange(val){
      this.textStyleData.left=val;
      this.changeStyleData();
    },
    changeStyleData(){
      this.textStyleData={...this.textStyleData}
      let style=JSON.stringify(this.textStyleData);
      this.textSetData.subtitleConfig=style;
      if(!this.textSetData.chapterId||!this.textSetData.scenarioId ) return 
      addEditText(this.http,this.baseUrl,this.textSetData).then(res=>{
        if(res.data.code===200){
        this.$parent.refreshActionList();
        }
      })
    },
    close(){
      this.$parent.dialogVisible="none"
    },
  }
};
</script>

<style lang="scss" scoped>
.textSet {
  width: 420px;
  .textContainer {
    padding: 20px;
    background: #f3f3f3;
    display: flex;
    flex-direction: column;
    grid-gap: 14px;
    .formItemContainer{
        .formItem {
            display: grid;
            grid-template-columns: auto 1fr;
            grid-gap: 10px;
            height: 30px;
            align-items: center;
            label {
              white-space: nowrap;
            }
            .qtColorBox{
              width: 30px;
              height: 30px;
            }
            .qtNumberInput{
              height: 100%;
            }
            .qtSelect{
              height: 100%;
            }
            .textLayoutContainer{
              display: grid;
              grid-template-columns: repeat(3,1fr);
              .textLayoutItem{
                width: 30px;
                height: 30px;
                border: 1px solid #000;
                background: #e1e0e0;
                cursor: pointer;
                user-select: none;
              }
            }
            .tsbhTextArea{
                height: 42px;
                border-radius: 6px;
                padding: 4px 6px;
                font-size: 14px;
                
            }
        }
    }
  
    .colunmThree{
        display: grid;
        grid-template-columns: 1fr 1fr auto;
        grid-gap: 10px;
    }
    .colunmThree1{
        display: grid;
        grid-template-columns: 1.5fr 1fr 1fr;
        grid-gap: 10px;
    }
  }

}
</style>