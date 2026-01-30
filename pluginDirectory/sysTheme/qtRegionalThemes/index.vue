<template>
    <div class="qtRegionalThemesWrapper">
        <qtRegionalThemesList ref="qtRegionalThemesList" :http="http" :baseUrl="baseUrl" :themesLevelClassifyList="themesLevelClassifyList"/>
        <div class="qtRegionalThemesEditingContainer">
            <qtRegionalThemesEditing class="qtRegionalThemesEditing" ref="qtRegionalThemesEditing" :http="http" :baseUrl="baseUrl" v-show="isShowEditing" :themesLevelClassifyList="themesLevelClassifyList" :echartTemplateList="echartTemplateList"/>
            <qtRegionalThemesDialog  ref="qtRegionalThemesDialog" class="qtRegionalThemesDialog" :http="http" :baseUrl="baseUrl" :echartTemplateList="echartTemplateList" />
        </div>
    </div>
</template>

<script>
import qtRegionalThemesList from './list.vue'
import qtRegionalThemesDialog from './dialog.vue'
import qtRegionalThemesEditing from './editing.vue'
import {getLevelList} from "@p/http/qtMapLevelManage.js"
import {getEchartTemplateList} from "@p/http/qtRegionalThemes"
import pluginsManager from '@p/js/manager'

// 组件之间的引入关系是
// index
//     list
//     editing
//         themesData
//         styleConfig
//     dialog

export default {
    name:'qtRegionalThemes',
    components:{ qtRegionalThemesList, qtRegionalThemesDialog, qtRegionalThemesEditing },
    props:['http','baseUrl'],
    data(){
        return{
            isShowEditing:false,
            themesLevelClassifyList:[],
            echartTemplateList:[],
        }
    },
    created(){
        pluginsManager.add(this)
        this.getLevelList()
        this.getEchartTemplateList()
    },
    beforeDestroy () {
        pluginsManager.remove(this)
    },
    methods:{
        // 每个子组件想要调用其他子组件的方法的话可以像这样放在index.vue中，这样比较好找
        openDialog(key,param,param1){
            this.$refs.qtRegionalThemesDialog.openDialog(key,param,param1)
        },
        closeEditing(){
            this.isShowEditing=false
        },
        openEditing(param){
            if(param)this.$refs.qtRegionalThemesEditing.showEditing(param)
            this.isShowEditing=true
        },
        refreshThemesList(){
            this.$refs.qtRegionalThemesList.refreshThemesList()
        },
        refreshThemesEditingData(){
            this.$refs.qtRegionalThemesEditing.refreshThemesData()
        },
         //获取层级分类
        getLevelList(){
            getLevelList(this.http,this.baseUrl).then(res=>{
                if(res.data.code===200){
                    this.themesLevelClassifyList=res.data.result.map(item=>{
                        item.label=item.name;
                        item.value=item.id;
                        return item
                    })
                }
            })
        },
        //获取echart 模板列表
        getEchartTemplateList(){
            let enumObj={
                    1:"饼图",
                    2:"雷达图",
                    3:"折线图",
                    4:"柱状图",
            }
            getEchartTemplateList(this.http,this.baseUrl).then(res=>{
                if(res.data.code===200){
                    let list=res.data.data;
                    this.echartTemplateList=[]
                    for(let key in enumObj){
                        let obj={
                            name:enumObj[key],
                            type:key,
                            children:list.filter(item=>{
                                return item.type===Number(key)
                            })
                        }
                        this.echartTemplateList.push(obj)
                    }}
                })
            // this.echartTemplateList=[
            //     {
            //         "name": "饼图",
            //         "type": "1",
            //         "children": [
            //             {
            //                 "id": "2",
            //                 "type": 1,
            //                 "contents":'{"chart-type":"pie","chart-data":{"labels":[],"datasets":[{"data":[],"datalabels":{"align":"center","anchor":"center"},"backgroundColor":[],"borderJoinStyle":"round","borderRadius":15}]},"chart-options":{"responsive":true,"scales":{},"plugins":{"datalabels":{},"title":{"text":"","position":"top","align":"start","font":{}},"legend":{"display":false},"canvas_bg_color":{"color":"transparent"}}}}',
            //                 "picPath": "http://192.168.3.11:9000/data/echartPic/bing1.png"
            //             },
            //             {
            //                 "id": "1",
            //                 "type": 1,
            //                 "contents":'{"chart-type":"doughnut","chart-data":{"labels":[],"datasets":[{"data":[],"datalabels":{"align":"center","anchor":"center"},"backgroundColor":[],"borderJoinStyle":"round","borderRadius":15}]},"chart-options":{"responsive":true,"scales":{},"plugins":{"datalabels":{},"title":{"text":"","position":"top","align":"start","font":{}},"legend":{"display":false},"canvas_bg_color":{"color":"transparent"}}}}',
            //                 "picPath": "http://192.168.3.11:9000/data/echartPic/bing2.png"
            //             }
            //         ]
            //     },
            //     {
            //         "name": "雷达图",
            //         "type": "2",
            //         "children": [
            //             {
            //                 "id": "5",
            //                 "type": 2,
            //                 "contents":'{"chart-type":"radar","chart-data":{"labels":[],"datasets":[{"data":[],"datalabels":{"align":"end","anchor":"end"},"backgroundColor":"transparent","borderColor":"blue","fill":false}]},"chart-options":{"responsive":true,"scales":{"r":{"pointLabels":{}}},"plugins":{"datalabels":{},"title":{"text":"","position":"top","align":"start","font":{}},"legend":{"display":false},"canvas_bg_color":{"color":"transparent"}}}}',
            //                 "picPath": "http://192.168.3.11:9000/data/echartPic/lei1.png"
            //             },
            //             {
            //                 "id": "4",
            //                 "type": 2,
            //                 "contents":'{"chart-type":"radar","chart-data":{"labels":[],"datasets":[{"data":[],"datalabels":{"align":"end","anchor":"end"},"backgroundColor":"transparent","borderColor":"blue","fill":true}]},"chart-options":{"responsive":true,"scales":{"r":{"pointLabels":{}}},"plugins":{"datalabels":{},"title":{"text":"","position":"top","align":"start","font":{}},"legend":{"display":false},"canvas_bg_color":{"color":"transparent"}}}}',
            //                 "picPath": "http://192.168.3.11:9000/data/echartPic/lei2.png"
            //             }
            //         ]
            //     },
            //     {
            //         "name": "折线图",
            //         "type": "3",
            //         "children": [
            //             {
            //                 "id": "8",
            //                 "type": 3,
            //                 "contents": '{"chart-type":"line","chart-data":{"labels":[],"datasets":[{"data":[],"datalabels":{"align":"end","anchor":"end"},"backgroundColor":"transparent","borderColor":"blue","fill":false,"tension":0.1}]},"chart-options":{"responsive":true,"scales":{"x":{"grid":{"display":false}},"y":{"grid":{"display":false}}},"plugins":{"datalabels":{},"title":{"text":"","position":"top","align":"start","font":{}},"legend":{"display":false},"canvas_bg_color":{"color":"transparent"}}}}',
            //                 "picPath": "http://192.168.3.11:9000/data/echartPic/zhe1.png"
            //             },
            //             {
            //                 "id": "6",
            //                 "type": 3,
            //                 "contents": '{"chart-type":"line","chart-data":{"labels":[],"datasets":[{"data":[],"datalabels":{"align":"end","anchor":"end"},"backgroundColor":"transparent","borderColor":"blue","fill":true,"tension":0.1}]},"chart-options":{"responsive":true,"scales":{"x":{"grid":{"display":false}},"y":{"grid":{"display":false}}},"plugins":{"datalabels":{},"title":{"text":"","position":"top","align":"start","font":{}},"legend":{"display":false},"canvas_bg_color":{"color":"transparent"}}}}',
            //                 "picPath": "http://192.168.3.11:9000/data/echartPic/zhe3.png"
            //             },
            //         ]
            //     },
            //     {
            //         "name": "柱状图",
            //         "type": "4",
            //         "children": [
            //             {
            //                 "id": "9",
            //                 "type": 4,
            //                 "contents": '{"chart-type":"bar","chart-data":{"labels":[],"datasets":[{"data":[],"datalabels":{"align":"end","anchor":"end"},"backgroundColor":"blue","borderColor":"blue","borderWidth":1}]},"chart-options":{"responsive":true,"scales":{"x":{"grid":{"display":false}},"y":{"grid":{"display":false},"beginAtZero":true}},"plugins":{"datalabels":{},"title":{"text":"","position":"top","align":"start","font":{}},"legend":{"display":false},"canvas_bg_color":{"color":"transparent"}}}}',
            //                 "picPath": "http://192.168.3.11:9000/data/echartPic/zhu1.png"
            //             },
            //             {
            //                 "id": "10",
            //                 "type": 4,
            //                 "contents": '{"chart-type":"bar","chart-data":{"labels":[],"datasets":[{"data":[],"datalabels":{"align":"end","anchor":"end"},"backgroundColor":"blue","borderColor":"blue","borderWidth":1}]},"chart-options":{"responsive":true,"indexAxis":"y","scales":{"x":{"grid":{"display":false},"beginAtZero":true},"y":{"grid":{"display":false}}},"plugins":{"datalabels":{},"title":{"text":"","position":"top","align":"start","font":{}},"legend":{"display":false},"canvas_bg_color":{"color":"transparent"}}}}',
            //                 "picPath": "http://192.168.3.11:9000/data/echartPic/zhu2.png"
            //             },
            //         ]
            //     }
            // ]
        }
}
    }
</script>

<style lang="scss" scoped>
.qtRegionalThemesWrapper{
    flex: 1;
    background: #ccc;
    display: flex;
    flex-direction: column;
    position: relative;
    .qtRegionalThemesEditingContainer{
        position: fixed;
        left: 470px;
        top: 0;
        height: 100%;
        .qtRegionalThemesDialog{
            position: absolute;
            left: 100%;
            top: 0;
        }
    }
}
</style>