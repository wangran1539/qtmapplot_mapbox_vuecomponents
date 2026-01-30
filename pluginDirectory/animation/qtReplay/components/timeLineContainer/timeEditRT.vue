<template>
    <div class="qpaepTimeEditContainerRT" :style="`width:${lastTime * secondPx}px`">
        <div class="qpaepTimeEditContainerRTItem" v-if="chapterInfo.cameras && chapterInfo.cameras.length">
            <div class="qpaepTimeEditContainerRTItemContainer">
                <!-- 相机 -->
                <div class="cameraItemContainer"
                    v-for="(item,index) in chapterInfo.cameras"
                    :key="index"
                    :style="`left:${timeToPx(item.startTime)}px;`"
                    @contextmenu.prevent="itemContextmenu($event,item,index,'camera')"
                    @dblclick="showPopup(item,'camera')"
                >
                    <div class="cameraItemSvg" v-html="svgConfig.qtTimeLineEditorCamera" @mousedown="cameraMoveMouseDown($event,item)" ></div>
                    <div class="cameraItemLeft" @mousedown="cameraMoveMouseDown($event,item)" :style="`width:${getCameraSwitchPx(item,index)}px;`"></div>
                    <div class="cameraItemRight" :style="`width:${timeToPx(item.animationDuration)}px;`">
                        <div class="cameraItemRightBc" @mousedown="cameraMoveMouseDown($event,item)"></div>
                        <div class="cameraItemRightEndSlider"  @mousedown="cameraMouseDownLapsedTime($event,item)"></div>
                    </div>
                </div>
            </div>
        </div>
        <div v-if="chapterInfo.audioLists && chapterInfo.audioLists.length">
            <div class="qpaepTimeEditContainerRTItem" v-for="(alv,ali) in chapterInfo.audioLists.filter(v=>v.length)" :key="`ali${ali}`" >
                <div class="qpaepTimeEditContainerRTItemContainer">
                    <!-- 声音 -->
                    <div class="QATERTAudioItem" 
                        v-for="(av,ai) in alv" :key="`ai${ai}`"
                        :style="`
                            left:${timeToPx(av.startTime)}px;
                            width:${timeToPx(av.duration)}px;
                        `"
                        @mousedown="QATERTAudioItemMouseDown($event,av)"
                        @contextmenu.prevent="itemContextmenu($event,av,ai,'audio')"
                    >

                    </div>
                </div>
            </div>
        </div>
        
        <div class="qpaepTimeEditContainerRTItem" v-if="chapterInfo.studioSubtitles && chapterInfo.studioSubtitles.length" @contextmenu.prevent="">
            <div class="qpaepTimeEditContainerRTItemContainer">
                <!-- 字幕 -->
                <div class="QATERTTextItem" 
                    v-for="(tv,ti) in chapterInfo.studioSubtitles" :key="`ti${ti}`"
                    :style="`
                        left:${timeToPx(tv.startTime)}px;
                        width:${timeToPx(tv.endTime - tv.startTime)}px;
                    `"
                    @mousedown="QATERTTextItemMouseDown($event, tv, 'startTime', true)"
                    @contextmenu.prevent="itemContextmenu($event,tv,ti,'subtitle')"
                    @dblclick="showPopup(tv,'subtitle')"
                >
                    <div class="QATERTTextItemContent">
                        {{ tv.content }}
                    </div>
                    <div class="QATERTTextItemStartSlider" @mousedown="QATERTTextItemMouseDown($event, tv, 'startTime')"></div>
                    <div class="QATERTTextItemEndSlider" @mousedown="QATERTTextItemMouseDown($event, tv, 'endTime')"></div>
                </div>
            </div>
        </div>
        <div class="qpaepTimeEditContainerRTItem qpaepTimeEditContainerRTTimeLine" @contextmenu.prevent="" @wheel="editorTimeScaleWheel" @mousedown="editorTimeScaleDown" >
            <div :class="{editorContentTopTimeHand:true,editorContentTopTimeHandHigh:(index-1)%5 === 0}"
                :style="`left:${(index-1)*secondPx}px`"
                v-for="index in lastTime"
                :key="index">
                <div class="editorContentTopTimeText" v-if="(index-1)%10 === 0 && chapterInfo && chapterInfo.props" >
                    <span v-if="!chapterInfo.props.isAstronomy">{{ A.getTimeStr((index-1) * 1000) }}</span>
                    <span v-else>{{ A.U.parseTime( chapterInfo.props.astronomyStartTime + (index-1) * astronomyTimeScale,'{m}-{d} {h}:{i}') }}</span>
                </div>
                 
            </div>
            <div class="editorContentTopTimeHandHigh"
                :style="`left:${lastTime * secondPx}px`">
            </div>
            <!-- 倍速 -->
            <div class="QATERTSpeedItem" v-for="(sv,si) in chapterInfo.speeds" :key="`si${si}`" 
                :style="`left:${timeToPx(sv.time)}px;`" 
                @mousedown="QATERTSpeedItemMouseDown($event, sv)"
                @contextmenu.prevent="itemContextmenu($event,sv,si,'speed')"
                @dblclick="showPopup(sv,'speedContrl')">
                <div class="QATERTSpeedItemIcon" v-html="svgConfig.speed"></div>
                <div class="QATERTSpeedItemVal">
                    {{sv.speed}}
                </div>
            </div>
        </div>
        <qtContextMenu
            :contextMenuList="contextMenuList"
            :contextMenuTypeConfig="['camera','audio','subtitle','speed']"
            ref="qtContextMenu"
            @contextMenuItemClick="contextMenuItemClick"/>
    </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import timePxMixin from './js/timePxMixin'

export default {
    mixins: [timePxMixin],
    props:['E','toolBtnList', 'lastTime', 'chapterInfo', 'A', 'secondPx', 'timeScale','playTime','astronomyTimeScale'],
    data(){
        return {
            svgConfig,
            contextMenuList:[
                [
                    { name: '切换至相机' },
                    { name: '复制相机视图至当前时刻'},
                    { type: "Dashline" },
                    { name: '删除相机' },
                    { name: '删除全部相机'},
                ],
                [
                    { name: '切换至声音开始' },
                    { name: '从头播放'},
                    { type: "Dashline" },
                    { name: '删除声音' },
                    { name: '删除全部声音'},
                ],
                [
                    { name: '删除字幕' },
                    { name: '删除全部字幕'},
                ],
                [
                    { name: '删除倍速控制点' }
                ]
            ]
        }
    },
    mounted(){
        this.E.on('editorTimeScaleDown',({e})=>{
            let event = { clientX:e.clientX, button:0 }
            let layerX = e.clientX - this.$parent.$refs.qpaepTimeEditContainerRight.getBoundingClientRect().left + this.$parent.$refs.qpaepTimeEditContainerRight.scrollLeft;
            event.layerX = layerX
            this.editorTimeScaleDown(event)
        })
    },
    methods:{
        editorTimeScaleWheel(event){
            if(event.deltaY > 0 ){
                // 向下滚动
                this.$emit('changeSecondPx', Math.max(5,this.secondPx - 2))
            }
            if(event.deltaY < 0 ){
                // 向上滚动
                this.$emit('changeSecondPx', this.secondPx + 2)
            }
        },
        editorTimeScaleDown(event){
            if(event.stopPropagation) event.stopPropagation()
            let btnType = ''
            if(event.button === 0)btnType = 'left'
            if(event.button === 2)btnType = 'right'
            const baseLeft = this.$parent.$refs.qpaepTimeEditContainerRight.scrollLeft
            const baseX = event.clientX
            const baseTime = this.pxToTime(event.layerX)
            if(btnType === 'left')this.A.setTimePlay(baseTime)
            let moveTime = 0
            this.A.U.mouseDown(e=>{
                moveTime = this.pxToTime(e.clientX - baseX)
                let moveedTime = baseTime + moveTime
                if(moveedTime){
                    if(btnType === 'left')this.A.setTimePlay(Math.max(moveedTime,0))
                }
                if(btnType === 'right')this.$parent.$refs.qpaepTimeEditContainerRight.scrollLeft = baseLeft - (e.clientX - baseX)
            },()=>{})
        },
        cameraMoveMouseDown(event,item){
            event.stopPropagation()
            const baseX = event.clientX
            const baseTime = Number(item.startTime.toString())
            let saveMoveTime = 0
            let moveTime = 0
            this.A.U.mouseDown(e=>{
                moveTime = this.pxToTime(e.clientX - baseX)
                let startTime = baseTime + moveTime
                if(startTime < 0){
                    startTime = 0
                }else{
                    saveMoveTime = moveTime
                }
                item.startTime = startTime
            },()=>{
                if(saveMoveTime !== 0){
                    this.A.H.addEditCamera({ isTimeLine:true, ...item }).then(()=>{
                        this.A.refreshChapter()
                    })
                }
            })
        },
        cameraMouseDownLapsedTime(event,item){
            event.stopPropagation()
            const baseX = event.clientX
            const baseTime = Number(item.animationDuration.toString())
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
                item.animationDuration = lapsedTime
            },()=>{
                if(saveMoveTime !== 0){
                    this.A.H.addEditCamera({ isTimeLine:true, cameraEnd:false, ...item }).then(()=>{
                        this.A.refreshChapter()
                    })
                }
            })
        },
        getCameraSwitchPx(item,index){
            let cameraSwitchPx=0
            if(item.cameraSwitch && index){
                let switchtime= Number(item.startTime)- Number(this.chapterInfo.cameras[index-1].startTime)-Number(this.chapterInfo.cameras[index-1].animationDuration);
                if(switchtime)cameraSwitchPx= this.timeToPx(switchtime)
            }
            return cameraSwitchPx
        },
        QATERTAudioItemMouseDown(event,av){
            event.stopPropagation()
            const baseX = event.clientX
            const baseTime = Number(av.startTime.toString())
            let saveMoveTime = 0
            let moveTime = 0
            this.A.U.mouseDown(e=>{
                moveTime = this.pxToTime(e.clientX - baseX)
                let startTime = baseTime + moveTime
                if(startTime < 0){
                    startTime = 0
                }else{
                    saveMoveTime = moveTime
                }
                av.startTime = startTime
            },()=>{
                if (saveMoveTime !== 0) {
                    this.A.H.addOrUpdateAudio(av).then(()=>{
                        this.A.refreshChapter()
                    })
                }
            })
        },
        QATERTTextItemMouseDown(event,tv,type,isMove){
            event.stopPropagation()
            const baseX = event.clientX
            const baseTime = Number(tv[type].toString())
            let saveMoveTime = 0
            let moveTime = 0
            let lastedTime = tv.endTime-tv.startTime
            this.A.U.mouseDown(e=>{
                moveTime = this.pxToTime(e.clientX - baseX)
                let time = baseTime + moveTime
                if(time < 0){
                    time = 0
                }else{
                    saveMoveTime = moveTime
                }
                if (type === 'startTime' && Number(tv.endTime) - Number(time) < 1000 || type === "endTime" && Number(time) - Number(tv.startTime) < 1000) {
                    return
                }
                tv[type] = time
                if(isMove && type === 'startTime') {
                    tv.endTime=  tv.startTime + lastedTime
                }
            },()=>{
                if(saveMoveTime !== 0){
                    this.A.H.addEditText(tv).then(res=>{
                        this.A.refreshChapter()
                    })
                }
            })
        },
        QATERTSpeedItemMouseDown(event,sv){
            event.stopPropagation()
            const baseX = event.clientX
            const baseTime = Number(sv.time.toString())
            let saveMoveTime = 0
            let moveTime = 0  
            this.A.U.mouseDown(e=>{
                moveTime = this.pxToTime(e.clientX - baseX)
                let startTime = baseTime + moveTime
                if(startTime < 0){
                    startTime = 0
                }else{
                    saveMoveTime = moveTime
                }
                sv.time = startTime
            },()=>{
                if (saveMoveTime !== 0) {
                    // 保存入库
                    this.A.updateSpeedControl(sv)
                }
            })
        },
        itemContextmenu(e, item, index,type){
            item.type = type
            this.$refs.qtContextMenu.itemContextmenu(e, item, index);
        },
        contextMenuItemClick(item, contextMenu,e){
            switch (item.name) {
                case "切换至相机":
                    this.A.setTimePlay(contextMenu.item.startTime)
                    break;
                case "复制相机视图至当前时刻":
                    this.copyCameraToNow(contextMenu.item)
                    break;
                case "删除相机":
                    if(!contextMenu.item.id)return
                    this.A.H.deleteCamera(contextMenu.item.id).then(res=>{
                        if(res.data.code===200){
                            this.A.refreshChapter()
                        }    
                    })
                    break;
                case "删除全部相机":
                    if(!this.chapterInfo.id)return
                    this.A.H.deleteAllCameras(this.chapterInfo.id).then(res=>{
                        if(res.data.code===200){
                            this.A.refreshChapter()
                        }
                    })
                    break;
                case '切换至声音开始':
                    this.A.setTimePlay(contextMenu.item.startTime)
                    break
                case '从头播放':
                    this.A.playFromSelect(contextMenu.item.startTime)
                    break
                case '删除声音':
                    this.A.H.deleteAudio({id:contextMenu.item.id,}).then(res=>{
                        if(res.data.code===200){
                            this.A.refreshChapter()
                        }
                    })
                    break
                case '删除全部声音':
                    this.A.H.deleteAudio({chapterId:this.chapterInfo.id,track:contextMenu.item.track}).then(res=>{
                        if(res.data.code===200){
                            this.A.refreshChapter()
                        }
                    })
                    break
                case '删除字幕':
                    this.A.H.deleteSubtitle(contextMenu.item.id).then(res=>{
                        if(res.data.code===200){
                            this.A.refreshChapter()
                        }
                    })
                    break
                case '删除全部字幕':
                    this.A.H.deleteAllSubtitles(this.chapterInfo.id).then(res=>{
                        if(res.data.code===200){
                            this.A.refreshChapter()
                        }
                    })
                    break
                case '删除倍速控制点':
                    this.$confirm(`确定删除该倍速控制点吗？`, "提示", {
                        confirmButtonText: "确定",
                        cancelButtonText: "取消",
                        type: "warning",
                    }).then(()=>{
                        this.A.deleteSpeedControl(contextMenu.item)
                    }).finally(()=>{
                        this.$refs.qtContextMenu.closeMenu()
                    })
                    break
            }
        },
        //复制相机视图至当前时刻
        copyCameraToNow(item){
            let cameraData={
                cameraSwitch:0,
                switchSmooth:0,
                cameraMovement:0,
                animationDuration:0,
                startTime:this.playTime,
                spinningSpeed:0,
                movementCorrelation:"",
                correlationName:"",
                cameraEnd:false,
                mapData:item.mapData,
                chapterId:this.chapterInfo.id,
                isTimeLine:false
            }
            cameraData.cameraView=item.cameraView;
            this.A.H.addEditCamera(cameraData).then(res=>{
                if(res.data.code===200){
                    this.A.refreshChapter()
                }
            })


        },
        showPopup(item,type){
            this.E.emit('showPopup',{ item:{}, type:type,data:item })
        }
    }
}
</script>

<style lang="scss" scoped>
*{
    user-select: none;
}

.qpaepTimeEditContainerRT{
    min-width: 100%;
    .qpaepTimeEditContainerRTItem{
        height: 30px;
        background: #f3f3f3;
        box-sizing: border-box;
        border-bottom: 1px solid #808080;
        display: flex;
        align-items: center;
        width: 100%;
        .qpaepTimeEditContainerRTItemContainer{
            height: 16px;
            width: 100%;
            position: relative;
            .cameraItemContainer{
                height: 16px;
                position: absolute;
                .cameraItemSvg{
                    width: 16px;
                    height: 16px;
                    position: absolute;
                    z-index: 4;
                    left: -8px;
                    top: -1px;
                    cursor: pointer;
                    user-select: none;
                }
                .cameraItemLeft{
                    top: 0;
                    height: 100%;
                    background: #adb9ca;
                    position: absolute;
                    right: 100%;
                    border: 1px solid #6b7a8e;
                    box-sizing: border-box;
                    border-radius: 50px;
                    cursor:ew-resize;
                    user-select: none;
                }
                .cameraItemRight{
                    top: 0;
                    height: 100%;
                    background: #c5e0b4;
                    position: absolute;
                    left: 100%;
                    border: 1px solid #748886;
                    box-sizing: border-box;
                    border-radius: 50px;

                    .cameraItemRightBc{
                        width: 100%;
                        height: 100%;
                        position: absolute;
                        left: 0;
                        top: 0;
                        cursor: ew-resize;
                        user-select: none;
                    }
                    .cameraItemRightEndSlider{
                        // width: 4px;
                        width: 8px;
                        height: 100%;
                        position: absolute;
                        right: -1px;
                        cursor: col-resize;
                        user-select: none;
                    }

                }
            }
            .QATERTAudioItem{
                height: 100%;
                background:#cceffc;
                border: 1px solid #748886;
                box-sizing: border-box;
                border-radius: 50px;
                position: absolute;
                cursor: ew-resize;
            }
            .QATERTTextItem{
                height: 100%;
                background:#f9e6ac;
                font-size: 10px;
                border: 1px solid #748886;
                box-sizing: border-box;
                border-radius: 50px;
                padding: 0 6px;
                position: absolute;
                cursor: ew-resize;
                .QATERTTextItemContent{
                    line-height: 14px;
                    text-align: center;
                    text-overflow: ellipsis;
                    overflow: hidden;
                    white-space: nowrap;
                }
                .QATERTTextItemStartSlider,.QATERTTextItemEndSlider{
                    position: absolute;
                    width: 6px;
                    height: 100%;
                    top: 0;
                    cursor: col-resize;
                    user-select: none;
                }
                .QATERTTextItemStartSlider{
                    left: -3px;
                }
                .QATERTTextItemEndSlider{
                    right: -3px;
                }
            }
        }
    }
    .qpaepTimeEditContainerRTTimeLine{
        background: #d0dde7;
        position: relative;
        cursor: pointer;
        .editorContentTopTimeHandHigh,
        .editorContentTopTimeHand {
            position: absolute;
            bottom: 0;
            width: 1px;
            height: 4px;
            background: #797877;
            pointer-events: none;
            .editorContentTopTimeText{
                position: absolute;
                bottom: 14px;
                font-size: 10px;
                transform: translateX(-50%);
                white-space: nowrap;
            }
        }
        .editorContentTopTimeHandHigh {
            height: 10px;
        }
        .QATERTSpeedItem{
            position: absolute;
            top: 2px;
            display: flex;
            z-index: 4;
            user-select: none;
            align-items: center;
            cursor: ew-resize;
            .QATERTSpeedItemIcon{
              width: 18px;
              height: 18px;
              ::v-deep svg{
                          width: 100%;
                          height: 100%;
                      }
            }
            .QATERTSpeedItemVal{
              background: #f9e6ac;
              padding: 3px 6px;
              border-radius: 5px;
              font-size: 12px;
            }
        }
    }
}
</style>