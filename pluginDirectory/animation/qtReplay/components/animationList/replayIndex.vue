<template>
   <div class="qtPlotAnimationListWrapper">
        <qtPlotAnimationInList 
            v-show="isInSection"
            :chapterInfo="sectionInfo" 
            :A="R"
            :E="E"
            :playTime="playTime"
            :isPlay="isPlay"
            :selectNodeIds="selectNodeIds"
            @backToOut="backToOut" />
        <qtPlotAnimationOutList 
            ref="qtPlotAnimationOutList"
            v-show="!isInSection"
            :A="R"
            :E="E"
            :selectNodeIds="selectNodeIds"
            @sectionItem="sectionItem"
            />
        <div class="qtPlotAnimationListBtnContainer" >
            <div class="qtPlotAnimationListBtn" @click="newBranchClick" v-if="isInSection">
                新增复盘分支
            </div>
            <div class="qtPlotAnimationListBtn" @click="openReplayPanel" v-else style="justify-self: left">
                新增复盘章节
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
    props:['R','selectNodeIds','playTime','isPlay','E','form'],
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
            loading:false,
        }
    },
    mounted(){
        this.R.on('selectChapterChange',e=>{
            this.sectionInfo = e
        })
        this.R.on('isInsectionStatusChange',e=>{
            this.isInSection = e
        })
    },
    methods:{
        backToOut(){
            this.loading = true
            //返回章节 刷新章节列表数据 
            this.R.changeSectionStatus(false)
            this.R.refreshOutList().finally(()=>{
                this.loading = false
            })
            if(['defaultScreen','halfScreen','leftScreen'].includes(this.timeLineControlStataus)){
                this.timeLineControlStatausChange('close')
            }
        },
        newBranchClick(){
            this.R.H.branchSaveOrUpdate().then(res=>{
                this.R.refreshChapter()
            })
        },
        //新增复盘章节
        newChapterClick(){
            //todo 后台写好，再对一遍字段
            let addChapterData = {
                review_id:this.R.reviewInfo.id,
                astronomy:false,//是否天文时间
                astronomy_start_time:new Date(new Date(new Date().setDate(new Date().getDate()-1)).setHours(0,0,0)).getTime(),//起始时间
                astronomy_end_time:new Date(new Date().setHours(24,0,0)).getTime(),//结束时间
                astronomy_lapsed_time:0,
                time_scale:1,
            }
            const ext_info = {switchControl:2,switchMode: 0,switchTime: 0,}
            addChapterData.ext_info = ext_info
            this.R.H.chapterSave(addChapterData).then(res=>{
                this.R.refreshOutList()
            })
        },
        openReplayPanel(){
            // 点击新增复盘章节打开面板
            let lastItem = this.$refs.qtPlotAnimationOutList.getLastItem();
            if(lastItem){
                let props = JSON.parse(JSON.stringify(lastItem.props));
                let startTime = new Date(props.historyStartTime).getTime();
                let endTime = new Date(props.historyEndTime).getTime();
                props.historyStartTime = startTime +7200000;
                props.historyEndTime = endTime + 7200000;
                let item = {
                    props:{
                        historyStartTime: props.historyStartTime,
                        historyEndTime: props.historyEndTime,
                        studioShowProperties: props.studioShowProperties,
                        replayTime: 1440000
                    }
                }
                this.E.emit("showPopup", {item, type: 'replay'});
            }else{
                this.E.emit('showPopup',{type:'replay' })
            }
            
        },
        timeLineControlStatausChange(key){
            this.timeLineControlStataus = key;
            this.$parent.$refs.timeLineContainer.showType = key
        },
        sectionItem(item){
            this.$emit('sectionItem', item)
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
