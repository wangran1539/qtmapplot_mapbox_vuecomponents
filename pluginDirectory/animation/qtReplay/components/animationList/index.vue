<template>
   <div class="qtPlotAnimationListWrapper" v-loading="loading">
        <qtPlotAnimationInList 
            v-show="isInSection"
            :chapterInfo="sectionInfo" 
            :A="A"
            :E="E"
            :playTime="playTime"
            :isPlay="isPlay"
            :selectNodeIds="selectNodeIds"
            @backToOut="backToOut" />
        <qtPlotAnimationOutList 
            ref="qtPlotAnimationOutList"
            v-show="!isInSection"
            :A="A"
            :E="E"
            :selectNodeIds="selectNodeIds"/>
        <div class="qtPlotAnimationListBtnContainer" >
            <div class="qtPlotAnimationListBtn" @click="newBranchClick" v-if="isInSection">
                新增分支
            </div>
            <div class="qtPlotAnimationListBtn" @click="newChapterClick" v-else style="justify-self: left">
                新增章节
            </div>
        </div>
        <div>

        </div>

        <div class="qtPlotAnimationListTimeLineControlBtnContainer" v-if="form !== 'qtBarWrapper'">
            <div>甘特图/演播控制器</div>
            <div class="qtPlotAnimationListTimeLineControlBtn" v-for="(item,index) in timeLineControlBtnList" :key="index">
                <div class="qtPlotAnimationListTimeLineControlBtn" v-if="!(['defaultScreen','halfScreen','leftScreen'].includes(item.key) && !isInSection)" v-html="timeLineControlStataus===item.key?svgConfig[item.icon]:svgConfig[item.iconGray]" @click="timeLineControlStatausChange(item.key)" ></div>
            </div>
        </div>

   </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import qtPlotAnimationInList from './inList.vue'
import qtPlotAnimationOutList from './outList.vue'
export default {
    components:{ qtPlotAnimationInList, qtPlotAnimationOutList },
    props:['A','selectNodeIds','playTime','isPlay','E','form'],
    data(){
        return {
            svgConfig:svgConfig,
            timeLineControlStataus:'close',
            // 是否在章节内
            isInSection:false,
            sectionInfo:{},
            timeLineControlBtnList:[
                {name: "关闭", icon: "qtPlotAnimationTimeLineCloseControl", iconGray:"qtPlotAnimationTimeLineCloseControlGray",key: "close" },
                {name: "演播控制器",icon: "qtPlotAnimationTimeLineBottom0Control",iconGray:"qtPlotAnimationTimeLineBottom0ControlGray",key: "bottom",},
                {name: "屏幕下方展示",icon: "qtPlotAnimationTimeLineBottom1Control",iconGray:"qtPlotAnimationTimeLineBottom1ControlGray",key: "defaultScreen",},
                {name: "半屏展示",icon: "qtPlotAnimationTimeLineBottom2Control",iconGray:"qtPlotAnimationTimeLineBottom2ControlGray",key: "halfScreen",},
                {name: "左屏展示", icon: "qtPlotAnimationTimeLineLeftControl",iconGray:"qtPlotAnimationTimeLineLeftControlGray", key: "leftScreen"},
            ],
            loading:false
        }
    },
    mounted(){
        this.A.on('selectChapterChange',e=>{
            this.sectionInfo = e
        })
        this.A.on('isInsectionStatusChange',e=>{
            this.isInSection = e
        })
    },
    methods:{
        backToOut(){
            this.loading = true
            //返回章节 刷新章节列表数据 
            this.A.changeSectionStatus(false)
            this.A.refreshOutList().finally(()=>{
                this.loading = false
            })
            if(['defaultScreen','halfScreen','leftScreen'].includes(this.timeLineControlStataus)){
                this.timeLineControlStatausChange('close')
            }
            //恢复标绘的显隐
            this.A.METHODPASSAGE("plotManage", "changeTreeNodeShowIds", this.A.treeNodeShowIds,true,true,true)
            this.A.METHODPASSAGE("plotManage", "refreshTreeDataPlot",true)
        },
        newBranchClick(){
            this.A.H.branchSaveOrUpdate().then(res=>{
                this.A.refreshChapter()
            })
        },
        //新增章节
        newChapterClick(){
            let chapterData={
                infoId: this.A.getScenesId(),
                scenarioId:this.A.getScenesId(),
                switchControl:2,//切换控制
                switchMode: 0,//切换模式
                switchTime: 0,//切换时长
                isAstronomy:false,//是否天文
                astronomyStartTime:new Date(new Date(new Date().setDate(new Date().getDate()-1)).setHours(0,0,0)).getTime(),//起始时间
                astronomyEndTime:new Date(new Date().setHours(24,0,0)).getTime(),//结束时间
                timeControl:0,//时间控制0倍数控制 1时长控制
                speed:1,//倍数步长
                astronomyLapsedTime:0,//演播时长
            }
            this.A.H.chapterSaveOrUpdate(chapterData).then(res=>{
                this.A.refreshOutList()
            })
        },
        timeLineControlStatausChange(key){
            this.timeLineControlStataus = key;
            this.$parent.$refs.timeLineContainer.showType = key
        }
    },
}
</script>

<style lang='scss' scoped>
.qtPlotAnimationListWrapper{
    flex: 1;
    display: flex;
    flex-direction: column;
    margin-top: 10px;
    box-sizing: border-box;
    margin-bottom: 20px;

    .qtPlotAnimationListContent{
        background: #fff;
        border: 1px solid #a8a8a8;
        flex: 1;
    }
    .qtPlotAnimationListBtnContainer{
        display: grid;
        margin-top: 6px;
        .qtPlotAnimationListBtn{
            color: #444444;
            border: 1px solid #434343;
            border-radius: 6px;
            cursor: pointer;
            user-select: none;
            background: #e6e6e6;
            padding:4px 20px;
            justify-self: right;
        }
    }
    .qtPlotAnimationListTimeLineControlBtnContainer{
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-right: 20px;
        margin-top: 20px;
        .qtPlotAnimationListTimeLineControlBtn{
            width: 26px;
            height: 26px;
            cursor: pointer;
        }
    }

}
</style>
