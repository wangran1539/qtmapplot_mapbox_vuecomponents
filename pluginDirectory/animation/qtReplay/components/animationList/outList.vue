<template>
   <qtFlexScrollContainer class="qtPlotAnimationOutListWrapper">
        <div class="qtPlotAnimationOutListContainer">
            <div :class="{qtPlotAnimationOutListItem:true,qtPlotAnimationOutListItemSelect:selectNodeIds.includes(item.id)}"
                v-for="(item,index) in outList"
                :key="index"
                @dblclick="itemDblclick(item)"
                @click="itemClick(item)"
                @contextmenu.prevent="itemContextmenu($event,item,index)"

            >
                <div class="qtPlotAnimationOutListItemIcon" v-html="svgConfig['qtPlotAnimationEditPlaySection']">

                </div>
                <div class="qtPlotAnimationOutListItemName">
                    {{ item.name }}
                </div>
                <div class="qtPlotAnimationOutListItemTime">
                    {{ A.calculatePlayTime(item) }}
                </div>
                <div class="qtPlotAnimationOutListItemSetting" v-html="svgConfig['qtPlotAnimationEditPlaySectionConfig']" @click="showChapterPopup(item)">

                </div>
            </div>
        </div>
        <outListContextMenu ref="outListContextMenu" :A="A" :E="E"/>
   </qtFlexScrollContainer>
</template>

<script>
import svgConfig from '@p/svgConfig'
import outListContextMenu from './outListContextMenu.vue'

export default {
    props:['A','selectNodeIds','E'],
    components:{ outListContextMenu },
    data(){
        return{
            svgConfig,
            outList:[]
        }
    },
    created(){
        this.A.on('sectionItem', params=>{
            this.$emit('sectionItem', params);
        })
    },
    mounted(){
        this.initOutList()
        this.$bus.$on('updateReplayItem', (item)=>{
            this.outList.push(item);
        })
        this.A.on('refreshOutList',list=>{
            this.outList = list
            this.outList.forEach((item, index)=>{
                //追加复盘需要的元素
                if(!item.props.historyStartTime){
                    if(index === 0){
                        let today = new Date();
                        let startTime = new Date(today)
                        startTime.setHours(8,0,0,0);
                        let endTime = new Date(today);
                        endTime.setHours(10,0,0,0);
                        item.props.historyStartTime = startTime.getTime();
                        item.props.historyEndTime = endTime.getTime();
                    }else{
                       let prevStartTime = this.outList[index - 1].props.historyStartTime;
                       let prevEndTime = this.outList[index - 1].props.historyEndTime;
                       item.props.historyStartTime = prevStartTime + 7200 * 1000;
                       item.props.historyEndTime = prevEndTime + 7200 * 1000; 
                    }
                    
                    item.props.replaySpeed = 5;
                    item.props.replayTime = (item.props.historyEndTime - item.props.historyStartTime) / item.props.replaySpeed;
                }
            })
        })
    },
    methods:{
        updateOutListChildren(){
            console.log(this.outList)
        },
        initOutList(){
            if(this.A.getScenesId()){
                this.A.refreshOutList()
            }else{
                setTimeout(this.initOutList,200)
            }
        },
        itemDblclick(item){
            this.A.changeSectionStatus(true)
            this.A.setSelectChapter(item)
            this.A.showSelectEcharts(item)
            this.A.setEventPanelData(item)
            this.A.dealPlotMapIdsDataShow(item)
        },
        itemClick(item){
            let ids = [item.id]
            this.A.setSelectNodeIds(ids)
        },
        itemContextmenu(e, item, index) {
            this.$refs.outListContextMenu.itemContextmenu(e, item, index);
        },
        showChapterPopup(item){
            this.E.emit('showPopup',{ item, type:'replay' })
        },
        getLastItem(){
            if(this.outList.length === 0){
                return null;
            }else {
                return this.outList[this.outList.length - 1]
            }
        }
    }
}
</script>

<style lang='scss' scoped>
.qtPlotAnimationOutListWrapper{
    background: #fff;
    border: 1px solid #a8a8a8;
    flex: 1;
    .qtPlotAnimationOutListContainer{
        padding: 10px 4px 10px 10px;
        .qtPlotAnimationOutListItem{
            height: 30px;
            width: 100%;
            display: flex;
            align-items: center;
            cursor: pointer;
            user-select: none;
            .qtPlotAnimationOutListItemIcon,.qtPlotAnimationOutListItemSetting{
                width: 24px;
                height: 24px;
                cursor: pointer;
                user-select: none;
                ::v-deep svg{
                    width: 100%;
                    height: 100%;
                }
            }
            .qtPlotAnimationOutListItemName{
                flex: 1;
                padding-left: 6px;
                overflow: hidden;
                white-space: nowrap;
                text-overflow: ellipsis;
            }
            .qtPlotAnimationOutListItemIcon{
                padding-left: 4px;
            }
            .qtPlotAnimationOutListItemSetting{
                padding-left: 10px;
                padding-right: 6px;
            }
        }
        .qtPlotAnimationOutListItemSelect{
            background: #ffe699;
        }
    }
}
</style>
