<template>
   <qtFlexScrollContainer class="qtPlotAnimationOutListWrapper">
        <div class="qtPlotAnimationOutListContainer">
            <div :class="{
                    qtPlotAnimationOutListItem:true,
                    qtPlotAnimationOutListItemSelect:selectNodeIds.includes(item.id),
                    qtPlotAnimationOutListItemDragTop:draggingNodeId === item.id && isDragging && !bottomFlag,
                    qtPlotAnimationOutListItemDragBottom:draggingNodeId === item.id && isDragging && bottomFlag
                }"
                v-for="(item,index) in outList"
                :key="index"
                @dblclick="itemDblclick(item)"
                @click="itemClick(item)"
                @contextmenu.prevent="itemContextmenu($event,item,index)"
                @mousedown="dragStart(item)"
                @mousemove="itemMouseMove($event,item)"
            >
                <div class="qtPlotAnimationOutListItemIcon" v-html="svgConfig['qtPlotAnimationEditPlaySection']">

                </div>
                <div class="qtPlotAnimationOutListItemName">
                    {{ item.name }}
                </div>
                <div class="qtPlotAnimationOutListItemTime">
                    {{ A.getTimeStr(item.endTime - item.startTime) }}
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
            outList:[],
            isDragging:false,
            dragTargetId:undefined, // 鼠标落下的节点
            draggingNodeId:'', // 鼠标抬起的节点
            bottomFlag:false, // true移动到节点下，false移动到节点上
        }
    },
    mounted(){
        this.initOutList()
        this.A.on('refreshOutList',list=>{
            this.outList = list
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
            this.A.dealPlotMapIdsDataShow(item)
            this.A.changeOutListSelectNodeId([item.id])
        },
        itemClick(item){
            let ids = [item.id]
            this.A.setSelectNodeIds(ids)
        },
        itemContextmenu(e, item, index) {
            this.$refs.outListContextMenu.itemContextmenu(e, item, index);
        },
        showChapterPopup(item){
            this.E.emit('showPopup',{ item, type:'chapter' })
        },
        dragStart(item){
            this.isDragging = true
            this.dragTargetId = item.id

            this.A.U.mouseDown(e=>{},()=>{
                this.isDragging = false
                if(this.draggingNodeId){
                    const option = {
                        chapter_id:item.id,
                        to_chapter_id:this.outList.find(c=>c.id === this.draggingNodeId)?.id,
                        isBehind:Number(!this.bottomFlag)
                    }
                    this.A.H.moveChapter(option).then(res=>{
                        this.A.refreshOutList()
                    })
                }
            })
        },
        itemMouseMove(event,item){
            this.bottomFlag = event.layerY >= event.target.clientHeight / 2
            if(this.dragTargetId !== item.id && this.isDragging){
                this.draggingNodeId = item.id
            }else{
                this.draggingNodeId = ''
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
        position: relative;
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
        .qtPlotAnimationOutListItemDragBottom{
            border-bottom: 4px solid #0d5da4;
        }
        .qtPlotAnimationOutListItemDragTop{
            border-top: 4px solid #0d5da4;
        }
    }
}
</style>
