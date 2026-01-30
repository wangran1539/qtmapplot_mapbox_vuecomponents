<template>
    <qtDialogWrapper class="qtPlotAnimationEditPlaySubtitleSetWrapper" dialogTitle="字幕设置" @close="close"  :isShowClose="true"  v-if="subtitleItem&&subtitleItem.type==='subtitle'">
        <div class="qtPlotAnimationEditPlaySubtitleSetContent">
            <div class="qtPlotAnimationEditPlaySubtitleSetFormItemContainer">
                <div class="qtPlotAnimationEditPlaySubtitleSetFormItem" style="height:auto;flex:1">
                    <label class="qtPlotAnimationEditPlaySubtitleSetFormItemLabel" style="align-self: flex-start;margin-top:8px;">文字</label>
                    <tsbhTextArea class="qtPlotAnimationEditPlaySubtitleSetFormItemTextArea" v-model="subtitleData.content" @blur="changeSubtitleSet"/>
                </div>
            </div>
             <div class="qtPlotAnimationEditPlaySubtitleSetFormItemContainer">
               <div class="qtPlotAnimationEditPlaySubtitleSetFormItemBtn" @click="splitSubtitle">按照段落将字幕进行拆分</div>
            </div>
            <div class="qtPlotAnimationEditPlaySubtitleSetFormItemContainer">
               <div class="qtPlotAnimationEditPlaySubtitleSetFormItem" >
                    <label class="qtPlotAnimationEditPlaySubtitleSetFormItemLabel" >字体</label>
                    <qtSelect class="qtPlotAnimationEditPlaySubtitleSetFormItemSelect" v-model="subtitleStyleData['font-family']" :selectList="fontFamilyList" @change="changeSubtitleSet"/>
                </div>
                <div class="qtPlotAnimationEditPlaySubtitleSetFormItem">
                    <label class="qtPlotAnimationEditPlaySubtitleSetFormItemLabel" >大小</label>
                    <qtNumberInput class="qtPlotAnimationEditPlaySubtitleSetFormItemNumberInput" v-model="subtitleStyleData['font-size']" :step="1"  :minNum='1' @input="changeSubtitleSet"/>
                </div>
                  <div class="qtPlotAnimationEditPlaySubtitleSetFormItem">
                    <label class="qtPlotAnimationEditPlaySubtitleSetFormItemLabel" >颜色</label>
                    <qtColorEdit class="qtPlotAnimationEditPlaySubtitleSetFormItemColorbox" :http="A.R" :baseUrl="A.UC" v-model="subtitleStyleData['color']" :colorPicker="true" @change="changeSubtitleSet"/>
                </div>
            </div>
            <div class="qtPlotAnimationEditPlaySubtitleSetFormItemContainer2">
                <div class="qtPlotAnimationEditPlaySubtitleSetFormItem">
                    <label class="qtPlotAnimationEditPlaySubtitleSetFormItemLabel" >描边</label>
                    <qtNumberInput class="qtPlotAnimationEditPlaySubtitleSetFormItemNumberInput" v-model="subtitleStyleData['-webkit-text-stroke-width']"  :step="1"  :minNum='0'  @input="changeSubtitleSet"/>
                </div>
                 <div class="qtPlotAnimationEditPlaySubtitleSetFormItem">
                    <label class="qtPlotAnimationEditPlaySubtitleSetFormItemLabel" >颜色</label>
                    <qtColorEdit class="qtPlotAnimationEditPlaySubtitleSetFormItemColorbox" :http="A.R" :baseUrl="A.UC" v-model="subtitleStyleData['-webkit-text-stroke-color']" :colorPicker="true" @change="changeSubtitleSet"/>
                </div>
               <div class="qtPlotAnimationEditPlaySubtitleSetFormItem3" >
                    <qtCheckBox v-model="subtitleStyleData.isShowBackground"  label="背景"  @change="changeSubtitleSet"/>
                    <qtColorEdit class="qtPlotAnimationEditPlaySubtitleSetFormItemColorbox" :http="A.R" :baseUrl="A.UC"  v-model="subtitleStyleData['backgroundColor']"  :colorPicker="true" @change="changeSubtitleSet"/>
                    <qtNumberInput class="qtPlotAnimationEditPlaySubtitleSetFormItemNumberInput" v-model="subtitleStyleData['bacgroundOpacity']"  :step="0.1"  :minNum='0' :maxNum='1' @input="changeSubtitleSet"/>
                </div>
            </div>
             <div class="qtPlotAnimationEditPlaySubtitleSetFormItemContainer">
                <div class="qtPlotAnimationEditPlaySubtitleSetFormItem" >
                    <label class="qtPlotAnimationEditPlaySubtitleSetFormItemLabel" >对齐</label>
                    <div class="qtPlotAnimationEditPlaySubtitleSetFormItemLayout">
                        <div class="qtPlotAnimationEditPlaySubtitleSetFormItemLayoutItem" v-for="(item,index) in subtitleLayoutList" :key="index" v-html="svgConfig[item.icon]" @click="subtitleLayoutChange(item.key)"></div>
                    </div>
                  </div>
                <div class="qtPlotAnimationEditPlaySubtitleSetFormItem">
                    <label class="qtPlotAnimationEditPlaySubtitleSetFormItemLabel" >间距</label>
                     <qtNumberInput class="qtPlotAnimationEditPlaySubtitleSetFormItemNumberInput" v-model="subtitleStyleData['letter-spacing']"  :step="1"  :minNum='0' @input="changeSubtitleSet"/>
                </div>
                <div class="qtPlotAnimationEditPlaySubtitleSetFormItem">
                    <label class="qtPlotAnimationEditPlaySubtitleSetFormItemLabel" >高度</label>
                    <qtNumberInput class="qtPlotAnimationEditPlaySubtitleSetFormItemNumberInput" v-model="subtitleStyleData['bottom']"  :step="1"  :minNum='0' @input="changeSubtitleSet"/>
                </div>
            </div>
        </div>
    </qtDialogWrapper>
</template>

<script>
import svgConfig from '@p/svgConfig'
export default {
    props:["subtitleItem","popupData","A","playTime"],
    watch:{
        subtitleItem(val){
            if(val && val.type === 'subtitle'){
                if(this.popupData){
                    this.showEditSubtitle(this.popupData)
                }else{
                    this.addSubtitle()
                }
            }
        }
    },
    data(){
        return {
            svgConfig:svgConfig,
            subtitleData:{},
            subtitleStyleData:{
                "font-family":"SimHei",
                "font-size":50,
                "color":"#000000",
                "-webkit-text-stroke-width":5,
                "-webkit-text-stroke-color":"#ffffff",
                "isShowBackground":false,
                "backgroundColor":"#b4c7e7",
                "bacgroundOpacity":0.5,
                "left":'center',
                "letter-spacing":0,
                "bottom":20, 
            },
            fontFamilyList:[{label:"黑体",value:"SimHei"}],
            subtitleLayoutList:[
                {key:"left",icon:"qtSubtitleLeft",},
                {key:"center",icon:"qtSubtitleCenter",},
                {key:"right",icon:"qtSubtitleRight",},
            ],
        }
    },
    methods:{
        close(){
            this.$emit("close")
        },
        addSubtitle(){
            let scenarioId = this.A.getScenesId()
            let chapterId = this.A.chapterId;
            if(!scenarioId){
                this.$message.warning("请选择场景!")
                return
            }
            if(!chapterId){
                this.$message.warning("请选择章节!")
                return
            }
            this.subtitleData={content:"",}
            this.A.H.addEditSubtitle({chapterId:chapterId,scenarioId:scenarioId,startTime:Number(this.playTime)}).then(res=>{
                if(res.data.code===200&&res.data.result){
                    this.$message.success("添加成功")
                    this.A.refreshChapter()
                    this.subtitleData=res.data.result;
                    if(this.subtitleData.subtitleConfig){
                        let style=JSON.parse(this.subtitleData.subtitleConfig)
                        this.subtitleStyleData=Object.assign(this.subtitleStyleData,style)
                    }
                }
            })
        },
        showEditSubtitle(item){
            this.subtitleData=item
            if(this.subtitleData.subtitleConfig){
                let style=JSON.parse(this.subtitleData.subtitleConfig)
                this.subtitleStyleData=Object.assign(this.subtitleStyleData,style)
            }
        },
        subtitleLayoutChange(val){
            this.subtitleStyleData.left=val;
            this.changeSubtitleSet();
        },
        changeSubtitleSet(){
            let style=JSON.stringify(this.subtitleStyleData);
            this.subtitleData.subtitleConfig=style;
            if(!this.subtitleData.chapterId||!this.subtitleData.scenarioId ) return 
            this.A.H.addEditSubtitle(this.subtitleData).then(res=>{
                if(res.data.code===200){
                    this.A.refreshChapter()
                }
            })
        },
        splitSubtitle(){
            if(!this.subtitleData.chapterId||!this.subtitleData.scenarioId ) return 
            this.A.H.splitSubtitle(this.subtitleData).then(res=>{
                if(res.data.code===200){
                    this.A.refreshChapter()
                    this.subtitleData=res.data.result;
                    if(this.subtitleData.subtitleConfig){
                        let style=JSON.parse(this.subtitleData.subtitleConfig)
                        this.subtitleStyleData=Object.assign(this.subtitleStyleData,style)
                    }
                }
            })
        }
    }

}
</script>

<style lang='scss' scoped>
.qtPlotAnimationEditPlaySubtitleSetWrapper{
    width: 420px;
    .qtPlotAnimationEditPlaySubtitleSetContent{
        padding: 20px;
        background: #f3f3f3;
        display: flex;
        flex-direction: column;
        grid-gap: 14px;
        .qtPlotAnimationEditPlaySubtitleSetFormItemContainer{
            display: flex;
            grid-gap: 20px; 
        }
        .qtPlotAnimationEditPlaySubtitleSetFormItemContainer2{
            display: flex;
            grid-gap: 24px; 
        }
        .qtPlotAnimationEditPlaySubtitleSetFormItemBtn{
            margin-left: 40px;
            border: 1px solid #000000;
            background: #e6e6e6;
            border-radius: 6px;
            height: 30px;
            text-align: center;
            line-height: 30px;
            cursor: pointer;
            flex:1;
            margin-top:-8px

        }
        .qtPlotAnimationEditPlaySubtitleSetFormItem3{
            display: flex;
            grid-gap: 6px;
            height: 30px;
            align-items: center;
        }
        .qtPlotAnimationEditPlaySubtitleSetFormItem {
            display: flex;
            grid-gap: 10px;
            height: 30px;
            align-items: center;
        }
        .qtPlotAnimationEditPlaySubtitleSetFormItemNumberInput{
            height: 100%;
            width: 60px;
        }
        .qtPlotAnimationEditPlaySubtitleSetFormItemLayout{
            display: flex;
            grid-gap: 2px;
            .qtPlotAnimationEditPlaySubtitleSetFormItemLayoutItem{
                box-sizing: border-box;
                width: 30px;
                height: 30px;
                border: 1px solid #000;
                background: #e1e0e0;
                cursor: pointer;

            }
        }
        .qtPlotAnimationEditPlaySubtitleSetFormItemColorbox{
            width: 30px;
            height: 30px;
        }
        .qtPlotAnimationEditPlaySubtitleSetFormItemLabel {
            white-space: nowrap;
        }
        .qtPlotAnimationEditPlaySubtitleSetFormItemSelect{
            width: 120px;
            height: 100%;
        }
        .qtPlotAnimationEditPlaySubtitleSetFormItemTextArea{
            flex:1;
            height: 90px;
        }
           
    }

}

</style>
