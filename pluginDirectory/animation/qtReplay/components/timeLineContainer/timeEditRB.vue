<template>
    <div class="qpaepTimeEditContainerRB" ref="qpaepTimeEditContainerRB" @scroll="scrollHandle" :style="`width:${lastTime * secondPx}px;`">
        <div class="qpaepTimeEditContainerRBBranchItem" v-for="(bv,bi) in timeLineData" :key="bi">
            <div :class="{
                    qpaepTimeEditContainerRBItem:true,
                    qpaepTimeEditContainerRBItemSelected:(item.props && selectTargetObjectIds.includes(item.props.targetObjectId))
                }" 
                v-for="(item,index) in getBranchChildren(bv)" :key="index" 
                @contextmenu.prevent="" 
            >
                <div class="qpaepTimeEditContainerRBItemContainer" :class="{qpaepTimeEditContainerRBItemContainerHB:item.type === 'hide'}" >

                    <!-- 标号存在于地图上的时间，也就是大滑块 -->
                    <div class="QATERBSliderItemContainer" 
                        v-for="(isv,isi) in filterItem(item)" :key="'isi' + isi"
                        :style="`
                            left:${isv.leftPx};
                            right:calc(100% - ${isv.rightPx});
                            background-color:${isv.colorInfo.bigSlider};
                            border-radius:${isv.radiusStyle};
                        `"
                        @mousedown="sliderItemMouseDown($event,isv,item)"
                        @contextmenu.prevent="itemContextmenu($event,item,isi)"
                    >
                        <!-- 调整时间的尾部滑块 -->
                        <div class="QATERBSliderItemEndSlider" v-if="getSvEndSliderDragEnable(item,isv)" @mousedown="svEndSliderMouseDown($event,isv,item)"></div>
                    </div>

                    <!-- 每一个动作都是单独的滑块，复盘数据不显示此滑块 -->
                    <template v-if="item.props.plotType!=='review'">
                    <div class="QATERBActionItemContainer"
                        v-for="(iav,iai) in item.children" :key="'iai' + iai"
                        :style="`
                            left:${timeToPx(iav.startTime)}px;
                            width:${timeToPx(iav.props.delay + iav.props.lapsedTime)}px;
                            border:${selectNodeIds.includes(iav.id)?'solid 2px black':'solid 1px ' + getColorInfoById(iav.props.targetObjectId).color};
                            ${selectNodeIds.includes(iav.id)?'z-index:2;':''}
                        `"
                        @mousedown="actionItemMouseDown($event,iav,item)"
                        @click="actionItemSelect($event,iav,item)"
                        @contextmenu.prevent="itemContextmenu($event,iav,index)"
                        @dblclick="showActionPopup(iav)"
                    >

                        <!-- 动画盒子 空白处属于动作延迟 -->
                        <div class="QATERBActionItemAction" :style="`background: ${getColorInfoById(iav.props.targetObjectId).itemSlider};width:${iav.props.lapsedTime / (iav.props.delay + iav.props.lapsedTime) * 100}%;border-radius:${iav.props.delay ? '0 50px 50px 0' : '50px'}`" >
                            <!-- 用于调整延迟的盒子 -->
                            <div class="QATERBActionItemDelaySlider" v-if="iav.props.delay === 0 || iav.props.delay" @mousedown="itemDelaySliderMouseDown($event,iav)"></div>
                        </div>
                        <!-- 动作icon -->
                        <div class="QATERBActionItemIcon" v-html="svgConfig[getSvgType(iav)]"></div>
                        <!-- 调整时间的尾部滑块 -->
                        <div class="QATERBActionItemEndSlider" v-if="getEndSliderDragEnable(iav.props)" @mousedown="itemEndSliderMouseDown($event,iav)"></div>

                    </div>
                    </template>
                    <!-- 兵棋滑块 -->
                    <template v-else-if="item.props.extInfo && item.props.extInfo.dataType === 'replayBQData'">
                        <div class="QATERBActionItemContainer" v-for="(iav,iai) in item.events" :key="'bq' + iai" :style="`
                            left:${timeToPx(iav.start_time)}px;
                            width:${timeToPx(iav.lapsed_time)}px;
                            
                            ${selectNodeIds.includes(iav.id)?'z-index:2;':''}
                        `"
                        @mousedown="eventItemMouseDown($event,iav,item)"
                        @contextmenu.prevent="itemContextmenu($event, iav, index, 'setBQ')"
                        >
                         <!-- 动画盒子 空白处属于动作延迟 -->
                        <!-- <div class="QATERBActionItemAction" style="background: #738395;width:100%;border-radius:50px" >
                        </div> -->
                        <!-- 动作icon -->
                        <!-- <div class="QATERBActionItemIcon" v-html="svgConfig.A_in"></div> -->
                        <div class="QATERBActionItemIcon">
                            <i class='el-icon-s-help'/>
                        </div>
                        </div>
                    </template>

                    <!-- 事件滑块 -->
                    <template v-else-if="item.props.extInfo && item.props.extInfo.dataType==='replayEventData'">
                    <div class="QATERBActionItemContainer"
                        v-for="(iav,iai) in item.events" :key="'iai' + iai"
                        :style="`
                            left:${timeToPx(iav.start_time)}px;
                            width:${timeToPx(iav.lapsed_time)}px;
                            border:${selectNodeIds.includes(iav.id)?'solid 2px black':'solid 1px gray'};
                            ${selectNodeIds.includes(iav.id)?'z-index:2;':''}
                        `"
                        @mousedown="eventItemMouseDown($event,iav,item)"
                        @contextmenu.prevent="itemContextmenu($event,iav,index,'event')"
                    >
                        <!-- 动画盒子 空白处属于动作延迟 -->
                        <div class="QATERBActionItemAction" style="background: #738395;width:100%;border-radius:50px" >
                        </div>
                        <!-- 动作icon -->
                        <div class="QATERBActionItemIcon" v-html="svgConfig.A_in"></div>
                        <!-- 调整时间的尾部滑块 -->
                        <div class="QATERBActionItemEndSlider"  @mousedown="eventEndSliderMouseDown($event,iav,item)"></div>

                    </div>
                    </template>
                </div>
            </div>
        </div>
        <qtContextMenu
            :contextMenuList="contextMenuList"
            :contextMenuTypeConfig="[2,'events','event','BQ','setBQ']"
            ref="qtContextMenu"
            @contextMenuItemClick="contextMenuItemClick"/>
    </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import { actionGroupType, actionPopupConfig, unUseCommon } from '../../js/config/enum'
import timePxMixin from './js/timePxMixin'
export default {
    mixins: [timePxMixin],
    props:['E', 'timeLineData', 'lastTime', 'A', 'secondPx', 'timeScale','selectNodeIds','selectTargetObjectIds', 'hideBranchIds'],
    data(){
        return {
            svgConfig,
            contextMenuList:[
                [
                    { name: "当前时刻至此动作" },
                    { type: "Dashline" },
                    { name: "删除动作" },
                ],
                [
                    { name:"显示事件标牌" }
                ],
                [
                    { name:"删除事件标牌" }
                ],
                [
                    {name:'设置兵棋数据'}
                ],
                [
                    {name:'删除兵棋数据'}
                ]
            ]
        }
    },
    mounted(){
        this.E.on('timeEditScrollChange',e=>{
            if(['left','right'].includes(e.type)){
                this.$refs.qpaepTimeEditContainerRB.scrollTop = e.top
            }
        })
        this.A.CCU.on('countryColorDictChange',e=>{
            this.$forceUpdate()
        })
    },
    methods:{
        showActionPopup(item){
            this.E.emit('showPopup',{ item:item.props.type, type:'action', data:item })
        },
        getBranchChildren(bv){
            if(this.hideBranchIds.includes(bv.id))return[{ type:'hide' }]
            return bv.children
        },
        sliderItemMouseDown(event,isv,item){
            event.stopPropagation()
            const baseX = event.clientX
            const moveIds = isv.children.map(v=>v.id)
            const baseItemChildren = JSON.parse(JSON.stringify(item.children))
            let saveMoveTime = 0
            let moveTime = 0
            this.A.U.mouseDown(e=>{
                moveTime = this.pxToTime(e.clientX - baseX)
                for(let i=0;i<item.children.length;i++){
                    if(moveIds.includes(item.children[i].id)){
                        let startTime = baseItemChildren[i].startTime + moveTime
                        if(startTime < 0){
                            startTime = 0
                        }else{
                            saveMoveTime = moveTime
                        }
                        item.children[i].startTime = startTime
                    }
                }
            },()=>{
                this.A.H.animationUpdateAnimations(isv.children,saveMoveTime).then(res=>{
                    this.A.refreshChapter()
                })
            })
        },
        // 每个动画帧滑块
        actionItemMouseDown(event,iav,item){
            event.stopPropagation()
            const baseX = event.clientX
            const baseTime = Number(iav.startTime.toString())
            let moveList = []
            item.children.forEach((v,i)=>{
                if(baseTime === v.startTime){
                    moveList.push(i)
                }
            })
            let saveMoveTime = 0
            let moveTime = 0

            this.A.U.mouseDown(e=>{
                moveTime = this.pxToTime(e.clientX - baseX)
                moveList.forEach(i=>{
                    let startTime = baseTime + moveTime
                    if(startTime < 0){
                        startTime = 0
                    }else{
                        saveMoveTime = moveTime
                    }
                    item.children[i].startTime = startTime
                })
            },()=>{
                if(saveMoveTime !== 0){
                    this.A.H.animationUpdateAnimations(moveList.map(v=>item.children[v]),saveMoveTime).then(res=>{
                        this.A.refreshChapter()
                    })
                }
            })
        },
        eventItemMouseDown(event,iav,item){
            event.stopPropagation()
            const baseX = event.clientX
            const baseTime = Number(iav.start_time.toString())
            let saveMoveTime = 0
            let moveTime = 0
            
            this.A.U.mouseDown(e=>{
                moveTime = this.pxToTime(e.clientX - baseX)
                let startTime = baseTime + moveTime
                if(startTime < 0){
                    startTime = 0
                }
                // const copyIav = {id:iav.id,start_time:startTime,lapsed_time:iav.lapsed_time}
                // const isOverlap = this.A.isEventOverlap(copyIav,item.events)
                // if(!isOverlap){
                    saveMoveTime = moveTime
                    iav.start_time = startTime
                // }
            },()=>{
                if(saveMoveTime !== 0){
                    this.A.updateEventAction(iav)
                }
            })
        },
        // 每个动画的延迟滑块
        itemDelaySliderMouseDown(event,iav){
            event.stopPropagation()
            const baseX = event.clientX
            const baseTime = Number(iav.props.delay.toString())
            let saveMoveTime = 0
            let moveTime = 0
            this.A.U.mouseDown(e=>{
                moveTime = this.pxToTime(e.clientX - baseX)
                let delay = baseTime + moveTime
                if(delay < 0){
                    delay = 0
                }else{
                    saveMoveTime = moveTime
                }
                iav.props.delay = delay
            },()=>{
                if (saveMoveTime !== 0) {
                    this.A.H.editAnimation(iav.props).then(()=>{
                        this.A.refreshChapter()
                    })
                }
            })
        },
        getEndSliderDragEnable(props){
            if(['wave','superpose'].includes(props.type)){
                let timeModelConfig = actionPopupConfig[props.type].find(ite=>ite.type === 'superposeTimeModel')
                return props[timeModelConfig.key]===1 || timeModelConfig.ifFadeInKey && props[timeModelConfig.ifFadeInKey]===true
            }else if(unUseCommon.includes(props.type)){
                return false
            }else{
                return props.lapsedTime === 0 || props.lapsedTime
            }
        },
        getSvEndSliderDragEnable(item,isv){
            return item.props.plotType === 'review' && isv.children?.length && isv.children.some(v=>v?.props?.type === "hide")
        },
        svEndSliderMouseDown(event,isv,item){
            event.stopPropagation()
            const baseX = event.clientX
            let endAnimation = isv.children.find(i=>i.props.type === "hide")
            if(!endAnimation) return
            endAnimation = item.children.find(i=>i.id === endAnimation.id)
            const baseTime = Number(endAnimation.startTime.toString())
            let saveMoveTime = 0
            let moveTime = 0
            this.A.U.mouseDown(e=>{
                moveTime = this.pxToTime(e.clientX - baseX)
                let lapsedTime = baseTime + moveTime
                if(lapsedTime < 0){
                    lapsedTime = 0
                }else{
                    saveMoveTime = moveTime
                }
                endAnimation.startTime = lapsedTime
                endAnimation.props.startTime = lapsedTime
            },()=>{
                if (saveMoveTime !== 0) {
                    this.A.dealTimeByType(endAnimation.props)
                    this.A.H.editAnimation(endAnimation.props).then(()=>{
                        this.A.refreshChapter()
                    })
                }
            })
        },
        // 每个动画的尾部滑块
        itemEndSliderMouseDown(event,iav){
            event.stopPropagation()
            const baseX = event.clientX
            const baseTime = Number(iav.props.lapsedTime.toString())
            let saveMoveTime = 0
            let moveTime = 0
            this.A.U.mouseDown(e=>{
                moveTime = this.pxToTime(e.clientX - baseX)
                let lapsedTime = baseTime + moveTime
                if(lapsedTime < 0){
                    lapsedTime = 0
                }else{
                    saveMoveTime = moveTime
                }
                iav.props.lapsedTime = lapsedTime
            },()=>{
                if (saveMoveTime !== 0) {
                    this.A.dealTimeByType(iav.props)
                    this.A.H.editAnimation(iav.props).then(()=>{
                        this.A.refreshChapter()
                    })
                }
            })
        },
        // 事件动画的尾部滑块
        eventEndSliderMouseDown(event,iav,item){
            event.stopPropagation()
            const baseX = event.clientX
            const baseTime = iav.lapsed_time
            let saveMoveTime = 0
            let moveTime = 0
            this.A.U.mouseDown(e=>{
                moveTime = this.pxToTime(e.clientX - baseX)
                let lapsedTime = baseTime + moveTime
                if(lapsedTime < 0){
                    lapsedTime = 0
                }
                // const copyIav = {id:iav.id,start_time:iav.start_time,lapsed_time:lapsedTime}
                // const isOverlap = this.A.isEventOverlap(copyIav,item.events)
                // if(!isOverlap){
                    saveMoveTime = moveTime
                    iav.lapsed_time = lapsedTime
                // }
            },()=>{
                if (saveMoveTime !== 0) {
                    this.A.updateEventAction(iav)
                }
            })
        },
        getSvgType(iav){
            let returnKey = actionGroupType[iav.props.type]
            if([1,2].includes(iav.props.playControl))returnKey += 'Link'
            return returnKey
        },
        filterItem(item){
            const list = item.children
            // 复盘数据默认满行展示
            const reviewColorInfo = { bigSlider:"#b9b9b9", itemSlider:"#b9b9b9", color:"#b9b9b9" }
            if(item.props.plotType === "review" && (!list||!list.length)){
                return [{ leftPx:0, rightPx:"100%", colorInfo:reviewColorInfo, children:[], radiusStyle:0 }] 
            }
            if(!(list && list.length))return []
            // 返回的数据
            let returnList = []
            // 返回数据的每一项
            let returnListItem = []
            // 是否向returnList中添加
            let isPush = false
            const itemChildren = JSON.parse(JSON.stringify(list)).sort((a,b)=>{return a.startTime-b.startTime})
            const filterItemChildren = itemChildren.map(v=>{
                return getItemType(v.props)
            }).filter(v=>{
                return ['A_in','A_out','A_in_out'].includes(v)
            })
            const firstAnimationType = filterItemChildren[0]
            // 如果第一个显示隐藏的类型是消失，则push
            if(['A_out'].includes(firstAnimationType))isPush = true

            itemChildren.forEach(v=>{
                const itemType = getItemType(v.props)
                // 如果是显示动画则push
                if(['A_in','A_in_out'].includes(itemType))isPush = true
                if(isPush)returnListItem.push(v)
                // 如果是消失则重置
                if(isPush && ['A_out','A_in_out'].includes(itemType)){
                    returnList.push(returnListItem)
                    returnListItem = []
                    isPush = false
                }
            })
            if(returnListItem.length)returnList.push(returnListItem)
            if(returnList.length === 0)returnList = [[itemChildren[0],itemChildren[itemChildren.length-1]]]
            if(returnList.length){
                returnList = returnList.map((v,i)=>{
                    const lastV = v[v.length-1]
                    let leftPx = this.timeToPx(v[0].startTime) + 'px'
                    let rightPx = this.timeToPx(lastV.startTime + lastV.props.lapsedTime + lastV.props.delay) + 'px'
                    let radiusType = []
                    if(i === 0){
                        if(!['A_in','A_in_out'].includes(getItemType(v[0].props))){
                            leftPx = '0'
                        }else{
                            radiusType.push('left')
                        }
                    }
                    if(i === returnList.length-1){
                        if(!['A_out','A_in_out'].includes(getItemType(lastV.props))){
                            rightPx = '100%'
                        }else{
                            radiusType.push('right')
                        }
                    }
                    let radiusStyle = ''
                    if(radiusType.length === 2){
                        radiusStyle = '50px'
                    }else if(radiusType[0] === 'left'){
                        radiusStyle = '50px 0 0 50px'
                    }else if(radiusType[0] === 'right'){
                        radiusStyle = '0 50px 50px 0'
                    }
                    const colorInfo = item.props.plotType === "review" ? reviewColorInfo:this.getColorInfoById(list[0].props.targetObjectId)
                    return { leftPx, rightPx, colorInfo, children:v, radiusStyle }
                })
            }
            return returnList
            function getItemType(item){
                return item.fadeInLastTimeChecked && item.fadeOutLastTimeChecked ? "A_in_out" : item.fadeInLastTimeChecked ? "A_in" : item.fadeOutLastTimeChecked ? "A_out" : actionGroupType[item.type]
            }
        },
        getColorInfoById(id){
            const itemColor = this.A.CCU.getColorByPlotId(id)
            const defaultColor = [ "#f3d8d8", "#ec9c9c", "#f96262", "#e00000", "#ad0000" ]
            let colorInfo = { bigSlider:defaultColor[0], itemSlider:defaultColor[2], color:'red' }
            if(itemColor){
                colorInfo = { bigSlider:itemColor.colorList[0], itemSlider:itemColor.colorList[2], color: itemColor.color }
            }
            return colorInfo
        },
        scrollHandle(e){
            this.E.emit('timeEditScrollChange',{ type:'main', top:e.target.scrollTop })
        },
        actionItemSelect(e,iav){
            // this.A.setSelectNodeIds([iav.id])
            this.A.inListItemClick(e,iav)
        },
        itemContextmenu(e, item, index,type){
            type && (item.type = type)
            if(item.props?.extInfo?.dataType==='replayBQData'){
                let temp = JSON.parse(JSON.stringify(item));
                temp.type = "BQ";
                this.$refs.qtContextMenu.itemContextmenu(e, temp, index);
            }else if(item.props?.extInfo?.dataType==='replayEventData'){
                let temp = JSON.parse(JSON.stringify(item));
                temp.type = "events";
                this.$refs.qtContextMenu.itemContextmenu(e, temp, index);
            }else{
                this.$refs.qtContextMenu.itemContextmenu(e, item, index);
            }
        },
        contextMenuItemClick(item, contextMenu,e){
            switch (item.name) {
                case "当前时刻至此动作":
                    this.A.setTimePlay(contextMenu.item.props.startTime)
                    break;
                case "删除动作":
                    this.A.H.deleteAnimation(contextMenu.item.id).then(()=>{
                        this.A.refreshChapter()
                    })
                    break;
                case "显示事件标牌":
                    const time = this.pxToTime(contextMenu.event.offsetX + contextMenu.event.target.offsetLeft)
                    this.A.createEventAction(contextMenu.item,time)
                    break;
                case "删除事件标牌":
                    this.$confirm(`确定删除该事件标牌吗？`, "提示", {
                        confirmButtonText: "确定",
                        cancelButtonText: "取消",
                        type: "warning",
                    }).then(()=>{
                        this.$refs.qtContextMenu.closeMenu();
                        this.A.deleteEventAction(contextMenu.item)
                    }).catch(()=>{
                        this.$refs.qtContextMenu.closeMenu();
                    })
                    break;
                case "设置兵棋数据":
                    let item = contextMenu.item;
                    // const inTime = this.pxToTime(contextMenu.event.offsetX + contextMenu.event.target.offsetLeft);
                    // this.A.createBQAction(item, inTime);
                    this.E.emit('showPopup',{item, type:'replayBQPanel' })
                    break;
                case "删除兵棋数据":
                    this.$confirm('确定删除该时间线数据吗？','提示',{
                        confirmButtonText:'确定',
                        cancelButtonText: "取消",
                        type: 'warning',
                    }).then(()=>{
                        this.$refs.qtContextMenu.closeMenu();
                        this.A.deleteEventAction(contextMenu.item)
                    }).catch(()=>{
                        this.$refs.qtContextMenu.closeMenu();      
                    })
                    break;
                // case "显示数据":
                //     let item = contextMenu.item;
                //     this.A.showBQData(item.id);
                //     this.E.emit('showPopup',{item, type:'replayBQPanel' })
                //     break;
                // case "隐藏数据":
                //     this.A.hideBQData(contextMenu.item.id);
                //     this.E.emit('close');
                //     break;
            }
        }
    }
}
</script>

<style lang="scss" scoped>
*{
    user-select: none;
}

.qpaepTimeEditContainerRB{
    min-width: 100%;
    flex: 1;
    overflow-y: scroll;
    overflow-x: hidden;
    -ms-overflow-style: none;
    &::-webkit-scrollbar {
        width: 0px;
    }
    .qpaepTimeEditContainerRBBranchItem{
        &:nth-child(even){
            .qpaepTimeEditContainerRBItemContainerHB{
                background: #DADCF6;
            }
        }
        &:nth-child(odd){
            .qpaepTimeEditContainerRBItemContainerHB{
                background: #DBEAFA;
            }
        }
    }
    .qpaepTimeEditContainerRBItem{
        width: 100%;
        height: 30px;
        box-sizing: border-box;
        border-bottom: 1px solid #808080;
        display: flex;
        align-items: center;
        .qpaepTimeEditContainerRBItemContainer{
            position: relative;
            height: 16px;
            width: 100%;
            .QATERBActionItemContainer{
                position: absolute;
                height: 100%;
                box-sizing: border-box;
                display: flex;
                border-radius: 50px;
                justify-content: flex-end;
                min-width: 16px;
                cursor: ew-resize;
                .QATERBActionItemAction{
                    min-width: 16px;
                    height: 100%;
                    opacity: .5;
                    position: relative;
                    .QATERBActionItemDelaySlider{
                        height: 100%;
                        width: 6px;
                        position: absolute;
                        left: -3px;
                        top: 0;
                        cursor: col-resize;
                    }
                }
                .QATERBActionItemIcon{
                    width: 14px;
                    height: 14px;
                    position: absolute;
                    left: -7px;
                    top: 50%;
                    transform: translateY(-50%);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 5;
                    ::v-deep svg{
                        width: 100%;
                        height: 100%;
                    }
                    .el-icon-video-camera-solid{
                        font-size: 22px;
                        color: rgb(34, 34, 33);
                    }
                }
                .QATERBActionItemEndSlider{
                    height: 100%;
                    width: 6px;
                    position: absolute;
                    right: -3px;
                    top: 0;
                    cursor: col-resize;
                }
            }
            .QATERBSliderItemContainer{
                height: 100%;
                // opacity: .1;
                cursor: ew-resize;
                user-select: none;
                position: absolute;
                .QATERBSliderItemEndSlider{
                    height: 100%;
                    width: 6px;
                    position: absolute;
                    right: -3px;
                    top: 0;
                    cursor: col-resize;
                }
            }
        }
        .qpaepTimeEditContainerRBItemContainerHB{
            height: 100%;
        }
        .qpaepTimeEditContainerRBItemSlider{
            position: absolute;
            left: 0;
            right: 0;
            top: 50%;
            transform: translateY(-50%);
            
            .qpaepTimeEditContainerRBItemSliderBc{
                height: 100%;
                width: 100%;
                background: red;
                opacity: .1;
            }
        }
    }
    .qpaepTimeEditContainerRBItemSelected{
        background: #fff8e5;
    }
}
</style>