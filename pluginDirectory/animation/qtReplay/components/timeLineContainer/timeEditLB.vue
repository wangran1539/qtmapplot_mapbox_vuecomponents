<template>
    <div class="qpaepTimeEditContainerLB" ref="qpaepTimeEditContainerLB">
        <DynamicScroller class="recycle-scroller" ref="recycleScrollerRef" :items="timeLineData" :min-item-size="60" key-field="id"  @scroll.native="scrollHandle">
            <template v-slot="{item, index, active}">
                <DynamicScrollerItem :item="item" :active="active" :data-index="index">
                    <div class="qpaepTimeEditContainerLBBranchItem" >
                        <div class="qpaepTimeEditContainerLBBranchItemName qpaepTimeEditContainerLBBranchItemNameHB" v-if="hideBranchIds.includes(item.id)" @contextmenu.prevent="itemContextmenu($event,{id:item.id,type:7})">
                            {{ item.name }}
                        </div>
                        <div class="qpaepTimeEditContainerLBBranchItemName" v-else v-show="timeLineData.length > 1"  @contextmenu.prevent="itemContextmenu($event,item)">
                            <div class="qpaepTimeEditContainerLBBranchItemNameContent">
                                <div class="qpaepTimeEditContainerLBBranchItemNameContentItem" v-for="(bvnv,bvni) in item.name" :key="bvni">
                                    {{ bvnv }}
                                </div>
                            </div>
                        </div>
                        <div class="qpaepTimeEditContainerLBBranchItemContainer" v-show="!hideBranchIds.includes(item.id)" >
                            <div :class="{
                                    qpaepTimeEditContainerLBItem:true,
                                    qpaepTimeEditContainerLBItemBorderBottom:draggingNodeId === tItem.id && isDragging && bottomFlag && dragTargetBranchId === item.id,
                                    qpaepTimeEditContainerLBItemBorderTop:draggingNodeId === tItem.id && isDragging && !bottomFlag && dragTargetBranchId === item.id,
                                    qpaepTimeEditContainerLBItemSelected:(tItem.props && selectTargetObjectIds.includes(tItem.props.targetObjectId))
                                }"
                                :title="tItem.name"
                                v-for="(tItem,index) in getBranchChildren(item)" :key="index" 
                                @click="plotObjClick($event,tItem,item)"
                                @contextmenu.prevent="itemContextmenu($event,tItem,index,item)"
                                @mousemove="qpaepTimeEditContainerLBItemMousemove($event, tItem, item)"
                                @mousedown="qpaepTimeEditContainerLBItemMousedown(tItem, item)"
                            >
                                {{ tItem.name }}
                            </div>
                        </div>
                    </div>
                </DynamicScrollerItem>
            </template>
        </DynamicScroller>
         <qtContextMenu
            :contextMenuList="contextMenuList"
            :contextMenuTypeConfig="[6,3,7]"
            ref="qtContextMenu"
            @contextMenuItemClick="contextMenuItemClick"/>
        
    </div>
</template>

<script>
import { DynamicScroller } from "../../../../sysTheme/qtEventTopic/vue-virtual-scroller.umd";
import { DynamicScrollerItem } from "../../../../sysTheme/qtEventTopic/vue-virtual-scroller.umd";
import "../../../../sysTheme/qtEventTopic/vue-virtual-scroller.css"
export default {
    props:['timeLineData', 'A','selectTargetObjectIds', 'hideBranchIds','playTime', 'E'],
    components:{DynamicScroller, DynamicScrollerItem},
    mounted(){
        this.E.on('timeEditScrollChange',e=>{
            if(['main','right'].includes(e.type)){
                this.$refs.recycleScrollerRef.$el.scrollTop = e.top
            }
        })
    },
    data(){
        return {
            contextMenuBranchInfo:{},
            // 鼠标落下的节点
            dragTargetId:'',
            dragTargetBranchId:'',
            isDragging:false,
            // 鼠标抬起的节点
            draggingNodeId:'',
            // true移动到节点下，false移动到节点上
            bottomFlag:false,
            contextMenuList:[
                [
                    { name:'折叠分支' },
                    { type: "Dashline" },
                    { name:'整体移至当前时刻'}
                ],
                [
                    { name:'整体移至当前时刻' },
                    { type: "Dashline" },
                    { name:'删除标号动作'}
                ],
                [
                    { name:'展开分支' },
                    { type: "Dashline" },
                    { name:'整体移至当前时刻'}
                ],
            ]

        }
    },
    methods:{
        qpaepTimeEditContainerLBItemMousedown(item, bv){
            this.isDragging = true
            this.dragTargetId = item.id
            this.dragTargetBranchId = bv.id
            this.A.U.mouseDown(e=>{

            },()=>{
                this.isDragging = false
                if(this.draggingNodeId){
                    const dragBranch = JSON.parse(JSON.stringify(this.timeLineData.find(v=>v.id === this.dragTargetBranchId)))
                    let dragIds = [this.dragTargetId]
                    if(this.A.selectNodeIds.includes(this.dragTargetId))dragIds = this.A.selectNodeIds
                    let returnList = []
                    let dragList = []
                    dragBranch.children.forEach(v=>{
                        if(dragIds.includes(v.id)){
                            dragList.push(v)
                        }else{
                            returnList.push(v)
                        }
                    })
                    const dragIndex = returnList.findIndex(v=>v.id === this.draggingNodeId)
                    returnList.splice(dragIndex + Number(this.bottomFlag), 0, ...dragList)
                    this.A.H.rBranchObjOrdersReOrders({
                        objs:returnList.map(v=>v.props),
                        id:dragBranch.id
                    }).then(()=>{
                        this.A.refreshChapter()
                    })
                }
            })
        },
        qpaepTimeEditContainerLBItemMousemove(event, item, bv){
            this.bottomFlag = event.offsetY >= event.target.clientHeight / 2
            if(this.dragTargetId !== item.id && this.isDragging && bv.id === this.dragTargetBranchId){
                this.draggingNodeId = item.id
            }else{
                this.draggingNodeId = ''
            }
        },
        getBranchChildren(bv){
            if(this.hideBranchIds.includes(bv.id))return[{}]
            return bv.children
        },
        scrollHandle(e){
            console.log('我被触发了')
            this.E.emit('timeEditScrollChange',{ type:'left', top:e.target.scrollTop })
        },
        plotObjClick(event,item,bv){
            this.A.editLinePlotItemClick(event,item,bv)
        },
        contextMenuItemClick(item, contextMenu, e) {//type 6 分支 3 标号
            switch (item.name) {
                case "折叠分支":
                    this.$emit('changeHideBranchIds',[ ...this.hideBranchIds, contextMenu.item.id ])
                    break;
                case "整体移至当前时刻":
                    this.allMoveAnimationToCurrentTime(contextMenu.item)
                    break;
                case "删除标号动作":
                    this.deletePlotObj(contextMenu.item)
                    break
                case "展开分支":
                    let index=this.hideBranchIds.findIndex(v=>v===contextMenu.item.id)
                    if(index!==-1){
                        this.hideBranchIds.splice(index,1)
                    }
                    break
            }
        },
        itemContextmenu(e, item, index, bv) {
            this.contextMenuBranchInfo = bv
            this.$refs.qtContextMenu.itemContextmenu(e, item, index);
        },
        allMoveAnimationToCurrentTime(item){
            this.A.H.timeLineAllMoveAnimationToCurrentTime(item,this.contextMenuBranchInfo).then(res=>{
                this.A.refreshChapter()
            })
        },
        deletePlotObj(item){
            this.A.H.animationDeleteBatchFromObjIdAndBranchId(item,this.contextMenuBranchInfo).then(res=>{
                this.A.refreshChapter()
            })
        }  
    }
}
</script>

<style lang="scss" scoped>
*{
    user-select: none;
}
.qpaepTimeEditContainerLB{
    position: relative;
    flex: 1;
    overflow-y: hidden;
    
    .recycle-scroller{
        position: relative;
        height: 100%;
        -ms-overflow-style: none;
        &::-webkit-scrollbar {
            width: 0px;
        }
    }
    .qpaepTimeEditContainerLBBranchItem{
        display: flex;
        &:nth-child(even){
            .qpaepTimeEditContainerLBBranchItemName{
                background: #DADCF6;
            }
        }
        &:nth-child(odd){
            .qpaepTimeEditContainerLBBranchItemName{
                background: #DBEAFA;
            }
        }
        .qpaepTimeEditContainerLBBranchItemName{
            width: 50px;
            display: flex;
            border-bottom: 1px solid #808080;
            border-right: 1px solid #bfbfbf;
            overflow: hidden;
            justify-content: center;
            align-items: center;
            .qpaepTimeEditContainerLBBranchItemNameContent{
                height: 0;
                display: flex;
                justify-content: center;
                align-items: center;
                flex-direction: column;
                .qpaepTimeEditContainerLBBranchItemNameContentItem{
                    height: 18px;
                }
            }
        }
        .qpaepTimeEditContainerLBBranchItemNameHB{
            height: 30px;
            width: 100%;
            box-sizing: border-box;
            border-right: 0;
        }
        .qpaepTimeEditContainerLBBranchItemContainer{
            flex: 1;
            .qpaepTimeEditContainerLBItem{
                height: 30px;
                box-sizing: border-box;
                border-bottom: 1px solid #808080;
                line-height: 30px;
                padding-left: 24px;
                padding-right: 16px;
                cursor: pointer;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .qpaepTimeEditContainerLBItemBorderTop{
                border-top: 4px solid #0d5da4;
            }
            .qpaepTimeEditContainerLBItemBorderBottom{
                border-bottom: 4px solid #0d5da4;
            }
            .qpaepTimeEditContainerLBItemSelected{
                background:#fff2cc;
            }
        }
    }
    
}
</style>