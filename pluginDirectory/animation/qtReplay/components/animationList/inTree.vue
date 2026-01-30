<template>
    <div class="qtPlotAnimationInTreeWrapper">
        <div class="qtPlotAnimationInTreeItem"
            v-for="(item,index) in treeData"
            :key="index"
        >
            <div 
                :class="{
                    qtPlotAnimationInTreeItemContent:true,
                    qtPlotAnimationInTreeItemContentSelected:selectNodeIds.includes(item.id),
                    qtPlotAnimationInTreeItemDragTop:draggingNodeId === item.id && isDragging && !bottomFlag,
                    qtPlotAnimationInTreeItemDragBottom:draggingNodeId === item.id && isDragging && bottomFlag
                }" 
                @contextmenu.prevent="itemContextmenu($event,item,[...treeIndex,index])" 
                @click="selectNodeChange($event,item)"
                @mousemove="actionItemMouseMove($event,item)"
                @mousedown="dragStart(item)"
                
            >
                <div class="qtPlotAnimationInTreeItemExpandBtnContainer" :class="{ qtPlotAnimationInTreeItemExpandBtnContainerBranch:item.type === 6 || lengthFlag }" v-if="item.children && item.children.length" @click="changeExpandState(item)">
                    <div class="qtPlotAnimationInTreeItemExpandBtn"
                        :class="{qtPlotAnimationInTreeItemExpandBtnDown:!expandIds.includes(item.id)}"
                    ></div>
                </div>
                <div class="qtPlotAnimationInTreeItemExpandBtnContainer" :class="{ qtPlotAnimationInTreeItemExpandBtnContainerBranch:item.type === 6 || lengthFlag }" v-else>

                </div>
                <div v-if="item.type === 6" class="qtPlotAnimationInTreeItemBranch" :class="{qtPlotAnimationInTreeItemBranchActive:item.props.actived}">
                    <div class="qtPlotAnimationInTreeItemName" v-if="editingId === item.id">
                        <input class="qtPlotAnimationInTreeItemNameInput" ref="reNameInput" type="text" v-model="item.name" @blur="saveName" @keydown.enter="saveName">
                    </div>
                    <div class="qtPlotAnimationInTreeItemName" v-else>
                        【{{ item.name }}】
                    </div>
                    <div class="qtPlotAnimationInTreeItemIcon qtPlotAnimationInTreeItemActive" v-html="svgConfig['qtPlotManageEdit']" @click="changeActivedBranch(item)" v-show="item.props.plotType !== 'review'">

                    </div>
                </div>
                <div class="qtPlotAnimationInTreeItemInsert" v-else-if="item.type === 7">
                    <div class="qtPlotAnimationInTreeItemIcon" v-html="svgConfig[getIconTextStyle('playControl',{playControl:item.playControl})]"></div>
                    <div class="qtPlotAnimationInTreeItemInsertName">选择标号设置动作</div>
                </div>
                <div v-else class="qtPlotAnimationInTreeItemDefault" :class="{qtPlotAnimationInTreeItemDefaultNoBranch:lengthFlag}" @dblclick="editAnimationData(item)">
                    <div class="qtPlotAnimationInTreeItemIcon" v-html="svgConfig[getIconTextStyle('playControl',item.props)]" @click.stop="quickPlayControlSet($event,item,[...treeIndex,index])"></div>
                    <div class="qtPlotAnimationInTreeItemIcon" v-html="getIconTextStyle('animationType',item.props)">

                    </div>
                    <!-- <div class="qtPlotAnimationInTreeItemAnimationName">
                       <span>{{getIconTextStyle('animationName',item.props)}}</span>
                    </div> -->
                    <div class="qtPlotAnimationInTreeItemName" :class="{qtPlotAnimationInTreeItemParentName:item.children && item.children.length}">
                        {{ item.name }}
                    </div>
                    <div class="qtPlotAnimationInTreeItemTime">
                        <div class="qtPlotAnimationInTreeItemTimeBtn" @dblclick.stop="" @click.stop="changeActionTime(item,-1000)" v-html="svgConfig['qtPlotAnimationInTreeItemTimeReduce']" v-if="getChangeActionTimeEnable(item)"></div>
                        <div v-else></div>
                        {{ A.getTimeStr(item.props.lapsedTime) }}
                        <div class="qtPlotAnimationInTreeItemTimeBtn" @dblclick.stop="" @click.stop="changeActionTime(item,1000)" v-html="svgConfig['qtPlotAnimationInTreeItemTimeAdd']" v-if="getChangeActionTimeEnable(item)"></div>
                        <div v-else></div>
                    </div>
                </div>
                
            </div>
            <qtPlotAnimationInTree
                class="qtPlotAnimationInTreeChildren"
                v-if="item.children && item.children.length"
                v-show="!expandIds.includes(item.id)"
                :A="A"
                :E="E"
                :treeData="item.children"
                :treeIndex="[...treeIndex,index]"
                :expandIds="expandIds"
                :lengthFlag="lengthFlag"
                :editingId="editingId"
                :selectNodeIds="selectNodeIds"
                @treeEvent="treeEvent"
                :bottomFlag="bottomFlag"
                :draggingNodeId="draggingNodeId"
                :isDragging="isDragging"
            />
        </div>
    </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import { playControlList, actionPopupConfig, unUseCommon} from '../../js/config/enum'
import oldEnum from '@p/js/qtSimuationBroadcastEnum'

export default {
    name:'qtPlotAnimationInTree',
    props:['E','treeData','expandIds','A','lengthFlag','editingId','treeIndex','selectNodeIds','bottomFlag','draggingNodeId','isDragging'],
    data(){
        return {
            svgConfig,
            oldEnum,
            
        }
    },
    watch:{
        editingId(){
            setTimeout(()=>{
                if(this.$refs.reNameInput && this.$refs.reNameInput[0]){
                    this.$refs.reNameInput[0].focus()
                }
            })
        }
    },
    methods:{
        getChangeActionTimeEnable(item){
            let props = item.props
            if(['wave','superpose'].includes(props.type)){
                let timeModelConfig = actionPopupConfig[props.type].find(ite=>ite.type === 'superposeTimeModel')
                return this.selectNodeIds.includes(item.id) && (props[timeModelConfig.key]===1 || timeModelConfig.ifFadeInKey && props[timeModelConfig.ifFadeInKey]===true)
            }else if(unUseCommon.includes(props.type)){
                return false
            }else{
                return  this.selectNodeIds.includes(item.id) && item.props.lapsedTime!==null
            }
        },
        changeActionTime(item,time){
            clearTimeout(this.timeout);
            this.timeout = setTimeout(() => {
                let data=[]
                this.selectNodeIds.forEach(nodeId => {
                    let node= this.A.U.findObjectByProperty(this.A.selectChapter.children,"id",nodeId)
                    this.A.dealTimeByType(node.props)
                    if(node && node.props.lapsedTime!==null && this.getChangeActionTimeEnable(node)){
                        node.props.lapsedTime += time
                        if(node.props.lapsedTime <0) node.props.lapsedTime = 0
                        data.push(node.props)
                    }
                });
                this.A.H.animationUpdateBatch(data).then(res=>{
                    this.A.refreshChapter()
                })
            }, 500); //防抖0.5秒
        },
        dragStart(item){
            this.treeEvent({ type:'setIsDragging', val:{ flag:true, id:item.id } })
            this.A.U.mouseDown(e=>{

            },()=>{
                this.treeEvent({ type:'setIsDragging', val:{ flag:false } })
            })
        },
        actionItemMouseMove(event,item){
            this.treeEvent({ type:'actionItemMouseMove', val:{ event,item } })
        },
        editAnimationData(item){
            //数据专题动画 双击无操作
            if(item.props.plotType === "review") return 
            this.E.emit('showPopup',{ item:item.props.type, type:'action', data:item })
        },
        changeActivedBranch(item){
          
          if(item.props.plotType === 'review') return
            item.props.actived = 1
            this.A.H.changeActivedBranch(item.props).then(res=>{
                this.A.refreshChapter()
            })
        },
        saveName(){
            if(!this.editingId)return
            const branchData = {
                id:this.editingId,
                name:this.$refs.reNameInput[0].value
            }
            this.A.H.branchSaveOrUpdate(branchData).then(()=>{
                this.A.refreshChapter()
            })
            this.treeEvent({ type:'branchReName', val:'' })
        },
        treeEvent(info){
            this.$emit('treeEvent',info)
        },
        changeExpandState(item){
            this.treeEvent({
                type:'changeExpandState',
                val:item.id
            })
        },
        itemContextmenu(e,item,index){
            //数据专题分支 禁止右键事件
            if(item.type === 6 && item.props.plotType === 'review') return
            this.treeEvent({
              type:'itemContextmenu',
              val:{e,item,index}
            })
        },
        quickPlayControlSet(e,item,index){
            this.treeEvent({
                type:'quickPlayControlSet',
                val:{e,item,index}
            })
        },
        selectNodeChange (event, item) {
            this.A.inListItemClick(event,item)
        },

        getIconTextStyle (type, props) {
            let style = ''
            if (type === "playControl") {
                if (props) {
                    let pc = playControlList.find(item => item.value === props.playControl);
                    if (pc && pc.icon) style = pc.icon;
                }
            }else if(type==="animationType"){
                if (props) {
                    let animation = oldEnum.actionList.find(item => item.type === props.type);
                    if (animation && animation.icon) style = animation.icon;
                }
            }else if(type==="animationName"){
                if (props) {
                    let animation = oldEnum.actionList.find(item => item.type === props.type);
                    if (animation && animation.title) style = animation.title;
                }
            }
            return style;
        },
    }
}
</script>

<style lang='scss' scoped>
.qtPlotAnimationInTreeWrapper{
    .qtPlotAnimationInTreeItem{
        width: 100%;
        .qtPlotAnimationInTreeItemContent{
            height: 30px;
            width: 100%;
            display: flex;
            position: relative;
            box-sizing: border-box;
            .qtPlotAnimationInTreeItemExpandBtnContainer{
                width: 20px;
                height: 30px;
                display: flex;
                justify-content: center;
                align-items: center;
                cursor: pointer;
                user-select: none;
                margin-left: 14px;
                .qtPlotAnimationInTreeItemExpandBtn{
                    width: 6px;
                    height: 6px;
                    border-left: 1px solid #303030;
                    border-top: 1px solid #303030;
                    transform: rotate(135deg);
                }
                .qtPlotAnimationInTreeItemExpandBtnDown{
                    transform: rotate(225deg) translateY(2px) translateX(2px);
                }
            }
            .qtPlotAnimationInTreeItemExpandBtnContainerBranch{
                margin-left: 0px;
            }
            .qtPlotAnimationInTreeItemName{
                line-height: 30px;
                .qtPlotAnimationInTreeItemNameInput{
                    height: 100%;
                    font-size: 16px;
                    border: none;
                    outline: none;
                }
            }
            .qtPlotAnimationInTreeItemIcon{
                width: 20px;
                height: 20px;
                margin-top: 5px;
                cursor: pointer;
                user-select: none;
                :v-deep svg{
                    width: 100%;
                    height: 100%;
                }
            }
            .qtPlotAnimationInTreeItemActive{
                position: absolute;
                right: 8px;
                top: 0;
            }
            .qtPlotAnimationInTreeItemAnimationName{
                line-height: 30px;
                padding-left: 2px;
                font-size: 14px;
                color: #627a9c;
            }
            .qtPlotAnimationInTreeItemTime{
                line-height: 30px;
                margin-left: 4px;
                width: 80px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-left: auto;
                .qtPlotAnimationInTreeItemTimeBtn{
                    width: 16px;
                    height: 16px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    ::v-deep svg{
                        width: 100%;
                        height: 100%;
                    }
                }
            }
            .qtPlotAnimationInTreeItemBranch{
                height: 100%;
                width: 100%;
                margin-right: 4px;
                box-sizing: border-box;
                background: #e6e6e6;
                .qtPlotAnimationInTreeItemName{
                    font-weight: bold;
                }
                .qtPlotAnimationInTreeItemIcon{
                }
            }
            .qtPlotAnimationInTreeItemInsert{
                height: 30px;
                padding-left: 20px;
                display: flex;
                .qtPlotAnimationInTreeItemInsertName{
                    color: red;
                    margin-left: 64px;
                    line-height: 30px;
                    cursor: pointer;
                }
            }
            .qtPlotAnimationInTreeItemBranchActive{
                background: #def0d8;
            }
            .qtPlotAnimationInTreeItemDefault{
                cursor: pointer;
                user-select: none;
                height: 100%;
                width: 100%;
                box-sizing: border-box;
                display: flex;
                .qtPlotAnimationInTreeItemName{
                    width: 150px;
                    max-width: 150px;
                    overflow: hidden;
                    white-space: nowrap;
                    text-overflow: ellipsis;
                    margin-left: 6px;
                }
                .qtPlotAnimationInTreeItemParentName{
                }
                .qtPlotAnimationInTreeItemIcon{
                    &:nth-child(2){
                        margin-left: 10px;
                    }
                }
            }
            .qtPlotAnimationInTreeItemDefaultNoBranch{
                padding-left: 2px;
            }
        }
        .qtPlotAnimationInTreeItemDragBottom{
            border-bottom: 4px solid #0d5da4;
        }
        .qtPlotAnimationInTreeItemDragTop{
            border-top: 4px solid #0d5da4;
        }
        .qtPlotAnimationInTreeItemContentSelected{
            background: #ffe699;
        }
        .qtPlotAnimationInTreeChildren{
        }
    }
}
</style>
