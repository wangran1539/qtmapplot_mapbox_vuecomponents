<template>
   <div class="qtPlotAnimationInListWrapper">
        <div class="qtPlotAnimationInListChapterInfo">
            <div class="qtPlotAnimationInListChapterInfoBtn" v-html="svgConfig['qtPlotAnimationEditPlayBack']" @click="backToOut" >

            </div>
            <div class="qtPlotAnimationInListChapterInfoName">
                <div class="qtPlotAnimationInListChapterInfoChapterName" style="cursor:pointer" @contextmenu.prevent="itemContextmenu({e:$event,item:chapterInfo,index:undefined})">{{ chapterInfo.name }}</div>
                <div>（{{ A.getTimeStr(chapterInfo.endTime - chapterInfo.startTime) }}）</div>
            </div>
            <div class="qtPlotAnimationInListChapterInfoIcon" v-html="svgConfig['qtPlotAnimationEditPlaySectionConfig']" @click="showChapterPopup(chapterInfo)" >

            </div>
        </div>
        <qtFlexScrollContainer class="qtPlotAnimationInListContainer" ref="qtPlotAnimationInListContainer" v-if="chapterInfo && chapterInfo.children && chapterInfo.children.length">
            <qtPlotAnimationInTree 
                :A="A"
                :E="E"
                :treeData="getTreeData()"
                :lengthFlag="chapterInfo.children.length === 1"
                :expandIds="expandIds"
                :editingId="editingId"
                :selectNodeIds="selectNodeIds"
                @treeEvent="treeEvent"
                :treeIndex="[]"
                :bottomFlag="bottomFlag"
                :draggingNodeId="draggingNodeId"
                :isDragging="isDragging"
            />
        </qtFlexScrollContainer>
        <inListContextMenu ref="inListContextMenu" @menuEvent="treeEvent" :A="A" :E="E" :playTime="playTime" :isPlay="isPlay"/>
   </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import qtPlotAnimationInTree from './inTree.vue'
import inListContextMenu from './inListContextMenu.vue'

export default {
    props:['A','chapterInfo','selectNodeIds','playTime','isPlay','E'],
    components:{ qtPlotAnimationInTree, inListContextMenu },
    data(){
        return{
            svgConfig,
            expandIds:[],
            editingId:'',
            
            // 鼠标落下的节点
            dragTargetId:'',
            isDragging:false,
            // 鼠标抬起的节点
            draggingNodeId:'',
            // true移动到节点下，false移动到节点上
            bottomFlag:false,
        }
    },
    watch:{
        chapterInfo(){
            if(this.$refs.qtPlotAnimationInListContainer && this.A.isMoveBotton){
                setTimeout(()=>{
                    const scrollRef = this.$refs.qtPlotAnimationInListContainer.getRef()
                    scrollRef.scrollTop = scrollRef.scrollHeight
                })
            }
            this.A.isMoveBotton = false
        }
    },
    methods:{
        getTreeData(){
            return this.chapterInfo.children.length === 1 ? this.chapterInfo.children[0].children : this.chapterInfo.children
        },
        getTreeDataObjMap(){
            let returnMap = {}
            const treeData = JSON.parse(JSON.stringify(this.getTreeData()))
            this.A.U.eachTreeData({ tree:treeData, callback:(e=>{
                returnMap[e.id] = e.props
            })})
            return returnMap
        },
        setIsDragging({ flag, id = '' }){
            this.isDragging = flag
            if(flag){
                this.dragTargetId = id
            }else{
                if(this.draggingNodeId){
                    const objectMap = this.getTreeDataObjMap()
                    let animations = [objectMap[this.dragTargetId]]
                    if(this.A.selectNodeIds.includes(this.dragTargetId))animations = this.A.selectNodeIds.map(v=>objectMap[v])
                    this.A.H.animationMoveNodeBatch({
                        animation:objectMap[this.draggingNodeId],
                        animations,
                        isBehind:Number(this.bottomFlag)
                    }).then(()=>{
                        this.A.refreshChapter()
                    })
                    
                }
            }
        },
        actionItemMouseMove({event,item}){
            this.bottomFlag = event.layerY >= event.target.clientHeight / 2
            if(this.dragTargetId !== item.id && this.isDragging){
                this.draggingNodeId = item.id
            }else{
                this.draggingNodeId = ''
            }
        },
        backToOut(){
            this.$emit('backToOut')
        },
        treeEvent(info){
            if(this[info.type]){
                this[info.type](info.val)
            }else{
                console.error(`qtPlotAnimationInList 树响应事件${info.type}不存在`)
            }
        },
        branchReName(id){
            this.editingId = id
        },
        changeExpandState(id){
            if(this.expandIds.includes(id)){
                this.expandIds = this.expandIds.filter(v=>v !== id)
            }else{
                this.expandIds.push(id)
            }
        },
        itemContextmenu(val){
            this.$refs.inListContextMenu.itemContextmenu(val);
        },
        quickPlayControlSet(val){
            val.item=JSON.parse(JSON.stringify(val.item))
            val.item.type = 8
            this.$refs.inListContextMenu.itemContextmenu(val);
        },
        showChapterPopup(item){
            this.E.emit('showPopup',{ item, type:'chapter' })
        }
    }
}
</script>

<style lang='scss' scoped>
.qtPlotAnimationInListWrapper{
    flex: 1;
    background: #fff;
    border: 1px solid #a8a8a8;
    padding-top: 44px;
    position: relative;
    display: flex;
    flex-direction: column;
    .qtPlotAnimationInListChapterInfo{
        display: flex;
        justify-content: space-between;
        align-items: center;
        position: absolute;
        top: 10px;
        left: 10px;
        right: 4px;
        background: #def0d8;
        height: 30px;
        padding: 0 6px;
        box-sizing: border-box;
        .qtPlotAnimationInListChapterInfoBtn,.qtPlotAnimationInListChapterInfoIcon{
            width: 24px;
            height: 24px;
            cursor: pointer;
            user-select: none;
            ::v-deep svg{
                width: 100%;
                height: 100%;
            }
        }
        .qtPlotAnimationInListChapterInfoName{
            display: flex;
            align-items: center;
            flex: 1;
            width: 0;
            .qtPlotAnimationInListChapterInfoChapterName{
                cursor: pointer;
                flex: 1;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
        }
    }
    .qtPlotAnimationInListContainer{
        flex: 1;
        padding: 0 0 0 10px;
    }
}
</style>
