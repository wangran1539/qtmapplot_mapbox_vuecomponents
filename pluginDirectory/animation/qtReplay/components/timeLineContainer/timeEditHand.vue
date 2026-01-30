<template>
    <div class="qpaepTimeEditRightScrollContainer" :style="`left:${timeToPx(playTime)}px;background:${getPlayColor()};`">
        <div class="qpaepTimeEditRHT">
            <div class="qpaepTimeEditRHTItem" v-if="chapterInfo.cameras && chapterInfo.cameras.length">

            </div>
            <div v-if="chapterInfo.audioLists && chapterInfo.audioLists.length">
                <div class="qpaepTimeEditRHTItem" v-for="(alv,ali) in chapterInfo.audioLists.filter(v=>v.length)" :key="`ali${ali}`">

                </div>
            </div>
            
            <div class="qpaepTimeEditRHTItem" v-if="chapterInfo.studioSubtitles && chapterInfo.studioSubtitles.length">

            </div>
            <div class="qpaepTimeEditRHTItem"  >
                <div class="qpaepTimeEditRHTBarItem" @contextmenu.prevent="itemContextmenu($event)" @mousedown="editorTimeScaleDown">
                    <div class="qpaepTimeEditRHTBar" :style="`background: ${getPlayColor()};`"></div>
                    <div class="qpaepTimeEditRHTArrow" :style="`border-top: 10px solid ${getPlayColor()};`"></div>
                </div>
            </div>
        </div>
        <div class="qpaepTimeEditRHB" ref="qpaepTimeEditRHB" >
            <div class="qpaepTimeEditRHBBranchItem" v-for="(bv,bi) in timeLineData" :key="bi">
                <div class="qpaepTimeEditRHBItem" v-for="(item,index) in bv.children" :key="index"></div>
            </div>
        </div>
        <qtContextMenu
            :contextMenuList="contextMenuList"
            ref="qtContextMenu"
            @contextMenuItemClick="contextMenuItemClick"/>
    </div>
</template>

<script>
import timePxMixin from './js/timePxMixin'
export default {
    mixins: [timePxMixin],
    props:['timeLineData', 'A', 'chapterInfo', 'playTime', 'isPlay', 'secondPx', 'timeScale', 'E'],
    data(){
        return{
            contextMenuList:[
                [
                    {name:"后续动作整体移动..."},
                    {name:"设置为章节起始时间"},
                    {name:"设置为章节结束时间"}
                ]
            ]
        }
    },
    methods:{
        getPlayColor(){
            return this.isPlay ? 'green' : 'red'
        },
        itemContextmenu(e){
            this.$refs.qtContextMenu.itemContextmenu(e);
        },
        contextMenuItemClick(item){
            switch (item.name) {
                case "后续动作整体移动...":
                    this.E.emit('showPopup',{ item:{type:'allMove'},type:'timeLine' })
                    break;
                case "设置为章节起始时间":
                    this.updateHistoryTime(0)
                    break;
                case "设置为章节结束时间":
                    this.updateHistoryTime(1)
                    break;
            }
        },
        editorTimeScaleDown(e){
            this.E.emit('editorTimeScaleDown',{e})
        },
        updateHistoryTime(type){
            let chapterData = JSON.parse(JSON.stringify(this.chapterInfo.props))
            
            const ratio = this.playTime / chapterData.replayTime
            const historyTimeLength = chapterData.historyEndTime - chapterData.historyStartTime
            const historyTime = ratio * historyTimeLength

            // 裁剪范围外是否有动画数据
            let hasOutSide = false
            if(type === 0){
                // 设置为章节起始时间
                chapterData.historyStartTime += historyTime
                // chapterData.replayTime -= this.playTime
                this.A.U.eachTreeData({ tree:this.timeLineData || [], callback:item=>{
                     if(![undefined, null].includes(item.startTime)){
                        if(item.startTime < this.playTime) hasOutSide =true
                     }
                }})
            } else if(type === 1){
                // 设置为章节结束时间
                chapterData.historyEndTime = chapterData.historyStartTime + historyTime
                // chapterData.replayTime -= playTime
                this.A.U.eachTreeData({ tree:this.timeLineData || [], callback:item=>{
                     if(![undefined, null].includes(item.startTime)){
                        const itemTime = Number(item.startTime || 0) + Number(item.props.lapsedTime || 0) + Number(item.props.delay || 0)
                        if(itemTime > this.playTime) hasOutSide =true
                     }
                }})
            }
            let sec = chapterData.historyEndTime - chapterData.historyStartTime;
            chapterData.replayTime = sec / chapterData.replaySpeed;
            if(hasOutSide){
                this.$confirm(`设置时间范围，将裁剪调范围外的动作`, "提示", {
                    confirmButtonText: "确定",
                    cancelButtonText: "取消",
                    type: "warning",
                }).then(async() => {
                    this.cutChapter(type,chapterData)
                })
            }else{
                this.cutChapter(type,chapterData)
            }
        },
        cutChapter(type,chapterData){
            const pending = []
            pending.push(this.A.H.chapterSaveOrUpdate(chapterData)) 
            const params = {
                infoId:this.A.getInfoId(),
                chapterId:this.A.chapterId,
            }
            if(type === 0){
                params.beginTimeLine = this.playTime
            } else if(type === 1){
                params.endTimeLine = this.playTime
            }
            pending.push(this.A.H.cutChapterWithTimeLine(params))
            Promise.all(pending).then(()=>{
                this.A.refreshScenes()
                this.$message.success("设置成功！")
            }) 
        }   
    }
}
</script>

<style lang="scss" scoped>
.qpaepTimeEditRightScrollContainer{
    position: absolute;
    width: 1px;
    height: 100%;
    top: 0;
    right: -8px;
    display: flex;
    flex-direction: column;
    z-index: 10;
    user-select: none;
    .qpaepTimeEditRHT{
        .qpaepTimeEditRHTItem{
            height: 30px;
            .qpaepTimeEditRHTBarItem{
                transform: translateX(-5px);
                width: 10px;
                cursor: pointer;
                .qpaepTimeEditRHTBar{
                    height: 20px;
                }
                .qpaepTimeEditRHTArrow{
                    box-sizing: border-box;
                    height: 0;
                    border: 5px solid transparent; 
                }
            }        
        }
    }
    .qpaepTimeEditRHB{
        flex: 1;
        overflow: hidden;
        .qpaepTimeEditRHBItem{
            height: 30px;
            width: 1px;
        }
    }
}
</style>