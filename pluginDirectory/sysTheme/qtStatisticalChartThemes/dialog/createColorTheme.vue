<template>
    <qtDialogWrapper class="createColorThemeWrapper" dialogTitle="自定义配色主题" v-if="isShow">
        <div class="createColorThemeContainer">
            <div class="createColorThemeItem" style="width:50%">
                <label class="createColorThemeItemlabel">主题名称:</label>
                <qtTextInput class="createColorThemeItemInput" v-model="themeData.name" :placeholder="`请输入主题名称`" />
            </div>
            <div class="createColorThemeItem">
                <label class="createColorThemeItemlabel">主题颜色及字体大小:</label>
            </div>
            <div class="createColorThemeContent" v-for="(setList,index) in colorThemeSetList" :key="index">
                <div class="createColorThemeItem" v-for="(item,i) in setList" :key="i">
                    <label class="createColorThemeItemlabel">{{item.label}}</label>
                    <qtNumberInput v-if="item.type === 'numberInput'" class="createColorThemeItemInput" v-model="themeData[item.code]"  :minNum="0" />
                    <qtColorEdit v-if="item.type === 'color'" class="createColorThemeItemInput"  v-model="themeData[item.code]" :colorPicker="true" :http="SCT.R" :baseUrl="SCT.UC"/>
                </div>
            </div>
            <div class="createColorThemePreView">
                <div class="createColorThemeColorList">
                    <div class="createColorThemeColorItem" v-for="(item,index) in colorThemeColorList" :key="index">
                        <qtColorEdit  class="createColorThemeItemInput" v-if="themeData.color_list" v-model="themeData.color_list[index]" :colorPicker="true" />
                    </div>
                </div>
                <div class="createColorThemeChartContent">
                    <chartPreview ref="createColorThemeChartPreview" :SCT="SCT" :chartData="chartData" />
                </div>
            </div>
            <div class="createColorThemeBtnContainer">
                <div class="createColorThemeBtn" @click="save">确定</div>
                <div class="createColorThemeBtn" @click="close">取消</div>
            </div>
        </div>
    </qtDialogWrapper>
</template>
  
<script>
import { colorThemeSetList, colorThemeColorList,colorThemeAttributeList } from "../js/chartEnum"
import chartPreview from '../components/chartPreview.vue'


export default {
    props: ["SCT"],
    components: { chartPreview },
    data() {
        return {
            isShow:false,
            themeData: {
                color_list:["#9dc3e6","#8497b0","#00b0f0","#c9c9c9","#ffe699","#ff99ff","#8faadc","#a9d18e","#ffd966","#ed7d31","#9999ff","#ccff33"]
            },
            chartData: {},
            colorThemeSetList,
            colorThemeColorList,
            type:"add",
        };
    },
    methods: {
        open(chartData,type) {
            this.type = type;
            if(type === 'edit'){
                if(!chartData.color_theme_id){
                    this.$message("请先选择配色主题!")
                    return
                }
                this.themeData = JSON.parse(JSON.stringify(this.SCT.D.themeDataMap[chartData.color_theme_id]));
            }else{
                let obj = {}
                if(chartData.color_theme_id&& this.SCT.D.themeDataMap[chartData.color_theme_id]){
                    obj = JSON.parse(JSON.stringify(this.SCT.D.themeDataMap[chartData.color_theme_id]));
                    delete obj.name;
                    delete obj.id
                }else{
                    for(let item of colorThemeAttributeList){
                        obj[item.code]=item.default
                    }
                    obj.color_list = JSON.parse(JSON.stringify(colorThemeColorList))
                }
                this.themeData=obj
            }
            this.isShow = true;
            this.$nextTick(() => {
                this.$refs.createColorThemeChartPreview.init(this.themeData);
                this.chartData = chartData;
            })
        },
        save() {
            const method = this.type === "edit"?"themeUpdate":"themeSave"
            this.SCT.D[method](this.themeData).then(res => {
                if(res.data.result && method === 'themeSave'){
                    this.chartData.color_theme_id = res.data.result;
                    this.SCT.D.chartUpdate(this.chartData)
                } 
                this.close()
            })
        },
        close(){
            this.isShow = false
        }
    },
};
</script>
  
<style lang="scss" scoped>
.createColorThemeWrapper {
    .createColorThemeContainer {
        padding: 20px;
        display: flex;
        flex-direction: column;
        grid-gap: 14px;
        .createColorThemeItem{
            display: flex;
            height: 30px;
            align-items: center;
            grid-gap: 10px;
            .createColorThemeItemlabel{
                white-space: nowrap;
            }
        }
        .createColorThemeContent{
            display: grid;
            padding-left: 10px;
            grid-template-columns: 1fr 1fr 1fr 1fr;
            grid-gap: 10px;
        }
        .createColorThemeItemInput{
            height: 100%;
            flex: 1;
        }
        .createColorThemePreView{
            height: 300px;
            display: flex;
            border: 1px solid #7f7f7f;
            margin-left: 10px;
            margin-top: 10px;
            background: #fff;
            .createColorThemeColorList{
                display: grid;
                grid-template-columns: 1fr 1fr;
                grid-gap: 8px;
                padding: 20px 10px;
                box-sizing: border-box;
                border-right: 1px solid #7f7f7f;
                .createColorThemeColorItem{
                    width: 66px;
                    height: 30px;
                }
            }
            .createColorThemeChartContent{
                flex: 1;
                padding: 20px;
            }
        }
        
        .createColorThemeBtnContainer {
            display: flex;
            justify-content: center;
            grid-gap: 30px;
            margin-top: 14px;
            .createColorThemeBtn {
                text-align: center;
                padding: 6px 70px;
                cursor: pointer;
                background: #e6e6e6;
                user-select: none;
                border: 1px solid grey;
                border-radius: 8px;
            }
        }
    
    }
}
</style>