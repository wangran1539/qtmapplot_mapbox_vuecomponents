<template>
    <qtDialogWrapper class="qtPlotAnimationEditPlayChapterSetWrapper" dialogTitle="复盘章节设置" v-if="replayItem&&replayItem.type==='replay'">
        <div class="qtPlotAnimationEditPlayChapterSetContent">
            <div class="qtPlotAnimationEditPlayChapterSetFormItem">
                <label class="qtPlotAnimationEditPlayChapterSetFormItemLabel">章节名称</label>
                <qtTextInput class="qtPlotManageSearchInput" v-model="replayTitle" placeholder="请输入复盘章节名称" />
            </div>
            <div class="qtPlotAnimationReplayTitle">演播控制</div>
            <div class="qtPlotAnimationEditPlayChapterSetFormItem">
                <label class="qtPlotAnimationEditPlayChapterSetFormItemLabel">起止时间</label>
                <el-date-picker class="qtPlotReplayDateTimePicker" v-model="dateTimeRange" type="datetimerange" size="small" range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期" format="dd日 HH:mm" @change="timeChange"/>
            </div>
            <div class="qtPlotAnimationEditPlayChapterSetFormItem">
                <label class="qtPlotAnimationEditPlayChapterSetFormItemLabel">演播步长</label>
                 <qtNumberInput
                            class="qtPlotAnimationLengthInput"
                            v-model="lengthMode"
                            :step="1"
                            :min="0"
                            @change="lengthChange"
                        />
            </div>
            <div class="qtPlotAnimationEditPlayChapterSetFormItem">
                <label class="qtPlotAnimationEditPlayChapterSetFormItemLabel">演播时长</label>
                <qtTimeInput class="qtPlotAnimationEditPlayChapterSetFormItemInput" v-model="switchTime" :pattern="`{h}:{i}:{s}`" @change="replayTimeChange"/>
            </div>
            <div class="qtPlotAnimationReplayTitle">态势图显隐</div>
            <div class="qtPlotAnimationEditPlayChapterSetPlotTreeContent">
                <chapterTree v-model="chapterTreeData"/>
            </div>
        </div> 
        <div class="qtPlotAnimationEditPlayChapterSetFooter">
            <div class="qtPlotAnimationEditPlayChapterSetBtn" @click="submit">确定</div>
            <div class="qtPlotAnimationEditPlayChapterSetBtn" @click="close">取消</div>
        </div>
    </qtDialogWrapper>
</template>
<script>
import chapterTree from './chapterTree'
export default {
    props:['replayItem','A'],
    components:{chapterTree},
    data() {
       return{
        replayTitle: "",
        dateTimeRange:[],
        lengthMode: 5,
        switchTime: 0,
        chapterTreeData:[],
        currentReplayItem: null,
       } 
    },
    created() {
      this.chapterTreeData = this.A.DATAPASSAGE('plotManage','treeData');
    },
    methods:{
        submit(){
            if(this.replayTitle.trim().length === 0){
                this.$message.error('章节名称不能为空');
                return;
            }
            if(this.dateTimeRange.length === 0){
                this.$message.error('起止时间不能为空');
                return;
            }
            if(this.switchTime === 0){
                this.$message.error('演播时常不能为空');
                return;
            }
            let replayItem = null;
            // 获取树勾选状态
            let plotMapShowNodes=this.chapterTreeData.reduce((pre,cur)=>{
                    if(cur.children){
                        cur.children.forEach(item => {
                            if(item.select){
                                let treeData  = {type:cur.type,id:item.id, name:item.name, url: item.url || "", postData: item.postData || "", dataType: item.bind_source || ""}
                                // todo 验证后需要删除
                                if(treeData.name === '兵棋数据'){
                                    treeData.url = "http://192.168.3.25:9901/execute/review_obj"
                                }
                                pre.push(treeData)
                            }
                        });
                    }
                    return pre 
                },[])
            if(this.currentReplayItem && this.currentReplayItem.props && this.currentReplayItem.props.id){
                replayItem = {...this.currentReplayItem.props};
                replayItem.historyStartTime = this.dateTimeRange[0].getTime();
                replayItem.historyEndTime = this.dateTimeRange[1].getTime();
                replayItem.name = this.replayTitle;
                replayItem.replaySpeed = this.lengthMode;
                replayItem.replayTime = this.switchTime;
                replayItem.studioShowProperties = plotMapShowNodes ? JSON.stringify(plotMapShowNodes) : `[]`;
            }else{
                 replayItem = {
                    astronomyEndTime: null,
                    astronomyLapsedTime: null,
                    astronomyStartTime: null,
                    describe: null,
                    endTime: null,
                    name: this.replayTitle,
                    historyStartTime: this.dateTimeRange[0].getTime(),
                    historyEndTime: this.dateTimeRange[1].getTime(),
                    infoId: this.A.getInfoId(),
                    scenarioId: this.A.getScenesId(),
                    speed: null,
                    startTime: null,
                    replaySpeed: this.lengthMode,
                    replayTime: this.switchTime,
                    studioShowProperties: plotMapShowNodes ? JSON.stringify(plotMapShowNodes) : `[]`,
                    switchControl: null,
                    switchMode: null,
                    switchTime: null,
                    timeControl: null,
                    tsStudioView: null,
                    viewId: null
                }
            }
            this.A.H.chapterSaveOrUpdate(replayItem).then(res=>{
                this.A.refreshScenes()
                if(res.data.code===200){
                    this.$emit("close")
                }
            })
            // console.log("replayItem=============", replayItem)
            // this.$bus.$emit('updateReplayItem', replayItem);
            // this.close();
            //显示选中的图表
            this.A.showSelectEcharts(replayItem)
        },
        close(){
            this.replayTitle = "";
            this.dateTimeRange = [];
            this.lengthMode = 5;
            this.switchTime = 0;
            this.chapterTreeData = [];
            this.$emit('close');
        },
        lengthChange(num){
            if(num <= 1){
                this.lengthMode = 1;
            }
            if(this.dateTimeRange){
                let startTime = this.dateTimeRange[0].getTime();
                let endTime = this.dateTimeRange[1].getTime();
                let ms = endTime - startTime;
                let tempNum = num;
                if(num <= 1){
                    tempNum = this.lengthMode;
                }
                this.switchTime = ms / tempNum;
            }
        },
        timeChange(currentValue){
            let startTime = currentValue[0].getTime();
            let endTime = currentValue[1].getTime();
            if(endTime - startTime === 0){
                this.$message.error('开始时间和结束时间不能相等');
                this.dateTimeRange = [];
                return;
            }

            let sec = endTime - startTime;
            this.switchTime = sec / this.lengthMode;
        },
        replayTimeChange(time){
            if(isNaN(time)){
                this.lengthMode = 5;
                this.switchTime = 0;
                return;
            }
            if(time === 0){
                this.lengthMode = 5;
                return
            }
            if(this.dateTimeRange){
                let startTime = this.dateTimeRange[0].getTime();
                let endTime = this.dateTimeRange[1].getTime();
                let ms = endTime - startTime;
                this.lengthMode = ms / time;
            }
        }
    },
    watch:{
        replayItem(newV, oldV){
            this.currentReplayItem = newV;
            this.replayTitle = "";
            if(newV && newV.props && newV.props.historyStartTime){
                this.replayTitle = newV.props.name ? newV.props.name : "";
                let startTime = new Date(newV.props.historyStartTime);
                let endTime = new Date(newV.props.historyEndTime);
                this.dateTimeRange = [startTime, endTime];
                this.lengthMode = newV.props.replaySpeed ? newV.props.replaySpeed : 5;
                this.switchTime = newV.props.replayTime ? newV.props.replayTime : 0;
                 this.chapterTreeData = JSON.parse(JSON.stringify(qtPluginsManager.refs.qtPlotManageTree.treeData));
                // if(Array.isArray(treeData)){
                //     this.chapterTreeData = treeData.filter((item)=> item.id !== 'biaohuiid')
                // }
                let studioShowProperties = newV.props.studioShowProperties?JSON.parse(newV.props.studioShowProperties):[]
                if(studioShowProperties.length)this.chapterTreeData=this.chapterTreeData.map((cur)=>{
                    if(cur.children && cur.children.length){
                        cur.children.forEach(item => {
                            if(studioShowProperties.find(ite=>ite.id === item.id)){
                                item.select = true
                            }
                        });
                        if(!cur.children.some(item=>!item.select)){
                            cur.select = true
                        }
                    }
                    return cur 
                })
            }
        }
    }
}
</script>
<style lang="scss">
    .qtPlotReplayDateTimePicker{
        position: relative;
        width: 100% !important;
        border: 1px solid #717171;
        border-radius: 8px;
        input{
            font-size: 16px !important;
            color: #000 !important;
        }
        i{
            color: #000 !important;
        }
    }
</style>
<style lang='scss' scoped>
    .qtPlotAnimationEditPlayChapterSetWrapper{
        width: 360px;
        .qtPlotAnimationEditPlayChapterSetContent{
            padding: 20px 20px 0 20px;
            background: #f3f3f3;
            display: flex;
            flex-direction: column;
            grid-gap: 10px;
            .qtPlotAnimationEditPlayChapterSetFormItem {
                display: grid;
                grid-template-columns: auto 1fr;
                grid-gap: 10px;
                height: 30px;
                align-items: center;
                label {
                    width: 66px;
                }
                .qtPlotAnimationEditPlayChapterSetFormItemInput{
                    height: 100%;
                }
                .timeContent {
                    border-radius: 6px;
                }
                .qtPlotAnimationLengthInput{
                    height: 30px;
                    &::before{
                        content: "x";
                        position: absolute;
                        left: 10px;
                        top: 2px;
                    }
                    :deep(.qtNumberInputContent){
                        padding-left: 24px;
                    }
                }
                .qtPlotManageSearchInput{
                    height: 30px;
                    text-overflow: ellipsis;
                    overflow: hidden;
                    white-space: nowrap;                   
                }
            }
            .qtPlotAnimationEditPlayChapterSetPlotTreeContent{
                height: 300px;
                background: #fff;
                border: 1px solid #7f7f7f;
                padding: 14px;
                box-sizing: border-box;
                overflow-y: auto;
                &::-webkit-scrollbar{
                    width: 6px;
                }
                &::-webkit-scrollbar-thumb{
                    background: #999999;
                }
            }
            .qtPlotAnimationReplayTitle{
                position: relative;
                color: #3074b0;
                font-weight: bold;
            }
        }
        .qtPlotAnimationEditPlayChapterSetFooter{
            display: flex;
            justify-content: center;
            grid-gap: 30px;
            margin: 20px 0;
            .qtPlotAnimationEditPlayChapterSetBtn{
                text-align: center;
                padding: 6px 36px;
                cursor: pointer;
                background: #e6e6e6;
                user-select: none;
                border: 1px solid grey;
                border-radius: 8px;
            }
        }

    }

</style>