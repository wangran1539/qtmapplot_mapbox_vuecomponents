<template>
  <div class="tsbhStudioEditorMain">
    <div class="editorObject" @contextmenu.prevent="">
      <div class="editorObjectTop" v-show="cameraList&&cameraList.length">
        <div class="editorObjectTitle">
          相机
        </div>
      </div>
      <div class="editorObjectTop" v-show="audioList&&audioList.length">
        <div class="editorObjectTitle">
          声音1
          <div v-if="audioVisible" class="editorObjectTitleIcon" v-html="svgConfig.qtActionPlanEditorAudio"></div>
          <div v-else class="editorObjectTitleIcon" v-html="svgConfig.qtActionPlanEditorAudioClose" ></div>
        </div>
      </div>
      <div class="editorObjectTop" v-show="audioList1&&audioList1.length">
        <div class="editorObjectTitle">
          声音2
          <div v-if="audioVisible" class="editorObjectTitleIcon" v-html="svgConfig.qtActionPlanEditorAudio"></div>
          <div v-else class="editorObjectTitleIcon" v-html="svgConfig.qtActionPlanEditorAudioClose" ></div>
        </div>
      </div>
      <div class="editorObjectTop" v-show="textList&&textList.length">
        <div class="editorObjectTitle">
          字幕
          <div v-if="subtitleVisible" class="editorObjectTitleIcon" v-html="svgConfig.qtPlotManageShow" @click="showSubtitle(false)"></div>
          <div v-else class="editorObjectTitleIcon" v-html="svgConfig.qtPlotManageHide" @click="showSubtitle(true)"></div>
        </div>
      </div>
      <div class="editorObjectTop">

      </div>
      <div class="editorObjectMain"
           ref="editorObjectMain"
           @mouseenter="scrollType = 'left'"
           @scroll="editorObjectMainScroll">
        <div class="editorObjectContent">
          <div class="editorObjectItem"
               v-for="(item,index) in timeLineData"
               :style="animationItemSelectId === item.props.targetObjectId?'background:#fff2cc;':''"
               @click="editorObjectItemClick(item)"
               :key="index">
            <div class="editorObjectItemSvg" >
            </div>
            <div class="editorObjectItemTitle">
              {{ item.name }}
            </div>
            <div class="editorObjectItemStatus" >
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="editorContainer" ref="editorContainerRef">
      <div class="editorContent" :style="`width:${getEndTime()*secondPx}px;`">
        <!-- 相机 -->
        <div class="editorContentTop cameraContainer" v-show="cameraList&&cameraList.length">
          <div class="cameraItemContainer"
            v-for="(item,index) in cameraList"
            :key="index"
            :style="`left:${timeToPx(item.startTime)}px;`"
          >
            <div class="cameraItemSvg" v-html="svgConfig.qtTimeLineEditorCamera" @mousedown="cameraMoveMouseDown($event,item)" @dblclick="cameraSet(item)" @contextmenu.prevent="itemContextmenu($event,item,'camera')">
            </div>
            <div class="cameraItemLeft" @mousedown="cameraMoveMouseDown($event,item)" :style="`width:${getCameraSwitchPx(item,index)}px;`">
            </div>
            <div class="cameraItemRight" :style="`width:${timeToPx(item.animationDuration)}px;`">
                <div class="cameraItemRightBc" @mousedown="cameraMoveMouseDown($event,item)"></div>
                <div class="cameraItemRightEndSlider"  @mousedown="cameraMouseDownLapsedTime($event,item)"></div>
            </div>
          </div>
        </div>
        <!-- 声音 -->
        <div class="editorContentTop audioContainer" v-show="audioList&&audioList.length">
          <div class="audioItemContainer"
            v-for="(item,index) in audioList"
            :key="index"
            :style="`left:${timeToPx(Number(item.startTime))}px;`"
          >
            <div class="audioItem" :style="`width:${timeToPx(Number(item.duration))}px;`" @contextmenu.prevent="itemContextmenu($event,item,'audio')">
                <div class="audioItemBc"  @mousedown="audioMoveMouseDown($event,item)"><span></span></div>
            </div>
          </div>
        </div>
         <div class="editorContentTop audioContainer" v-show="audioList1&&audioList1.length">
          <div class="audioItemContainer"
            v-for="(item,index) in audioList1"
            :key="index"
            :style="`left:${timeToPx(Number(item.startTime))}px;`"
          >
            <div class="audioItem" :style="`width:${timeToPx(Number(item.duration))}px;`" @contextmenu.prevent="itemContextmenu($event,item,'audio')">
                <div class="audioItemBc"  @mousedown="audioMoveMouseDown($event,item)"><span></span></div>
            </div>
          </div>
        </div>
        <!-- 字幕 -->
         <div class="editorContentTop textContainer" v-show="textList&&textList.length">
          <div class="textItemContainer"
            v-for="(item,index) in textList"
            :key="index"
            :style="`left:${timeToPx(item.startTime)}px;`"
          >
            <div class="textItem" :style="`width:${timeToPx(Number(item.endTime)-Number(item.startTime))}px;`" @dblclick="textSet(item,'edit')" @click="textSet(item,'changeContent')"  @contextmenu.prevent="itemContextmenu($event,item,'subtitle')">
                <div class="textItemStartSlider"  @mousedown="textMouseDownLapsedTime($event,item,'startTime',false)"></div>
                <div class="textItemBc" @mousedown="textMouseDownLapsedTime($event,item,'startTime',true)"><span>{{item.content}}</span></div>
                <div class="textItemEndSlider"  @mousedown="textMouseDownLapsedTime($event,item,'endTime',false)"></div>
            </div>
          </div>
        </div>
        <!-- 时间刻度 -->
        <div class="editorContentTop editorTimeScale" @wheel="editorTimeScaleWheel" @mousedown="editorTimeScaleDown" @contextmenu.prevent="editorTimeScaleContextmenu">
          <div :class="{editorContentTopTimeHand:true,editorContentTopTimeHandHigh:(index-1)%5 === 0}"
               :style="`left:${(index-1)*secondPx}px`"
               v-for="index in getEndTime()"
               :key="index">
            <div class="editorContentTopTimeText" v-if="(index-1)%10 === 0" >
              {{ parseTime((index-1)*secondPx) }}
            </div>
          </div>
          <div class="editorContentTopTimeHandHigh"
               :style="`left:${getEndTime()*secondPx}px`">
          </div>
        </div>
        <div class="editorContentMainContainer"
             ref="editorContentMainContainer"
             @mouseenter="scrollType = 'main'"
             @scroll="editorContentMainContainerSC">
          <div class="editorContentMainContent">
            <div class="editorItem" 
              v-for="(item,index) in timeLineData"
              :key="index">
              <div class="editorItemAnimation" >
                <!-- 每个大滑块 -->
                <div class="editorItemAnimationSlider"
                  v-for="(sliderItem,sliderIndex) in filterItem(item.children)" 
                  :key="sliderIndex"
                  @mousedown="editorItemAnimationSliderDown($event,sliderItem,item)"
                  :style="`
                    left:${sliderItem.leftPx};
                    right:calc(100% - ${sliderItem.rightPx});
                    background-color:${sliderItem.color};
                    border-radius:${sliderItem.radiusStyle};
                  `"
                >
                  
                </div>
                <!-- 动画关键帧 -->
                <div class="editorItemAnimationKeyContainer"
                  v-for="(animationItem,animationIndex) in item.children"
                  :key="`${animationIndex}keyC`"
                  :style="`
                    left:${timeToPx(animationItem.startTime)}px;
                    width:${timeToPx(animationItem.props.lapsedTime)}px;
                    border:${animationItem.id===animationKeySelectId?'solid 2px black':'solid 1px red'};
                    ${animationItem.id===animationKeySelectId?'z-index:2;':''}
                  `"
                >
                  <div :class="`editorItemAnimationKey`" @dblclick="editorItemAnimationDblclick($event,animationItem,item)" @mousedown="moveKeyMouseDown($event,animationItem,item)" v-html="svgConfig[`qt${animationIconConfig[animationItem.props.type]}${animationItem.id===animationKeySelectId?'l':''}`] || ``" >
                  </div>
                  <div class="editorItemAnimationBc" @dblclick="editorItemAnimationDblclick($event,animationItem,item)" @mousedown="moveKeyMouseDown($event,animationItem,item)"></div>
                  <div class="editorItemAnimationEndSlider" v-if="!Enum.isAnimationlapsedTimeNotChange.includes(animationItem.props.type)" @dblclick="editorItemAnimationDblclick($event,animationItem,item)" @mousedown="moveKeyMouseDownLapsedTime($event,animationItem,item)"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="nowTimeLine" :style="`left:${timeToPx(nowTime)}px;top:${(audioList.length?1:0)+(cameraList.length?1:0)+(audioList1.length?1:0)+(textList.length?1:0)===4?120:(audioList.length?1:0)+(cameraList.length?1:0)+(audioList1.length?1:0)+(textList.length?1:0)===3?60:(audioList.length?1:0)+(cameraList.length?1:0)+(audioList1.length?1:0)+(textList.length?1:0)===2?60:(audioList.length?1:0)+(cameraList.length?1:0)+(audioList1.length?1:0)+(textList.length?1:0)===1?30:0}px`">
          <span class="nowTimeLineBar"></span>
        </div>
         <qtContextMenu
            :contextMenuList="contextMenuList"
            :contextMenuTypeConfig="contextMenuTypeConfig"
            ref="qtContextMenu"
            @contextMenuItemClick="contextMenuItemClick"
        />
      </div>
    </div>
    <!-- 右侧独立滚动条 -->
    <div class="editorContentMainContainerScorll"
        ref="editorContentMainContainerScorll"
        @mouseenter="scrollType = 'right'"
        @scroll="editorContentMainContainerScorllChange">
      <div class="editorContentMainContainerScorllContent">
        <div class="editorContentMainContainerScorllItem"
             v-for="(item,index) in timeLineData"
             :key="index">

        </div>
      </div>
    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import Enum from '../js/qtSimuationBroadcastEnum'
import { animationUpdateAnimations, deleteCamera, deleteAllCameras, deleteSubtitle,deleteAudio, deleteAllSubtitles} from '@p/js/qtSituationBroadcast'
import { parseTime } from '../utils'
import { filterItem, cameraMouseDownLapsedTime, cameraMoveMouseDown,audioMoveMouseDown, textMouseDownLapsedTime, editorItemAnimationSliderDown, moveKeyMouseDown, moveKeyMouseDownLapsedTime, editorTimeScaleDown } from './editor'

// 演播编辑主体
export default {
  name:'tsbhTimeLineEditor',
  props: {
    http:{
      type:Function
    },
    baseUrl:{
      type:Object
    },
    timeLineData:{
      type: Array,
      default: () => {
        return []
      }
    },
    sectionNode:{
      type:Object
    },
    subtitleVisible:{
      type:Boolean
    },
    audioVisible:{
      type:Boolean
    },
    audioVisible1:{
      type:Boolean
    }
  },
  data () {
    return {
      Enum:Enum,
      nowTime:0,//当前时间
      animationIconConfig:{},//决定每个类型的icon是什么
      actionListGroupConfig:Enum.actionListGroupConfig,
      svgConfig,
      secondPx: 10,//一秒多少像素
      timeScale: 1000,//时间缩放比例-多少毫秒等于  1px
      animationKeySelectId:'',
      animationItemSelectId:'',
      cameraList:[],
      textList:[],
      audioList:[],
      audioList1:[],
      contextMenuList: [
        [
          { name: "切换至相机视图"},
          { name: "删除相机" },
          { name: "删除全部相机" },
        ],
        [
          { name: "删除字幕" },
          { name: "删除全部字幕" },
        ],
        [
          { name: "删除声音" },
          { name: "删除全部声音" },
        ],
      ],
      contextMenuTypeConfig: ["camera", "subtitle","audio"],
    }
  },
  watch:{
     sectionNode:{
        handler(newValue,oldValue){
          this.cameraList=newValue&&(newValue.cameras?newValue.cameras:[])
          this.textList=newValue&&(newValue.studioSubtitles?newValue.studioSubtitles:[])
          this.audioList=newValue&&newValue.audioLists&&newValue.audioLists[0]?newValue.audioLists[0]:[]
          this.audioList1=newValue&&newValue.audioLists&&newValue.audioLists[1]?newValue.audioLists[1]:[]
        },
        deep:true,
        immediate:true
     }
  },
  created(){
    let animationIconConfig = {}
    for(let i in this.actionListGroupConfig){
      this.actionListGroupConfig[i].forEach(v=>{
        animationIconConfig[v] = {//配置各个类型对应图标的地方
          '进入':'animationIconIn',
          '退出':'animationIconOut',
          '强调':'animationIconL',
          '动态':'animationIconZ',
          '线面':'animationIconS',
          '行动':'animationIconY',
        }[i]
      })
    }
    this.animationIconConfig = animationIconConfig
  },
  mounted(){
    this.addSelectSetCallback()
  },
  methods: {
    editorTimeScaleWheel(event){
      // // 滚动条宽度
      // const scW = this.$refs.editorContainerRef.offsetWidth * (this.$refs.editorContainerRef.offsetWidth / this.$refs.editorContainerRef.scrollWidth)
      // // 鼠标所在的百分比
      // const baseLeft = this.$refs.editorContainerRef.scrollLeft / this.$refs.editorContainerRef.scrollWidth
      // console.log(baseLeft)
      // console.log(scW)
      if(event.deltaY > 0 ){
        // 向下滚动
        this.secondPx = Math.max(5,this.secondPx - 2)
      }
      if(event.deltaY < 0 ){
        // 向上滚动
        this.secondPx += 2
      }
      // this.$refs.editorContainerRef.scrollLeft = (this.$refs.editorContainerRef.scrollWidth - scW) * baseLeft
    },
    //#region 相机
    //获取相机切换时长
    getCameraSwitchPx(item,index){
      let cameraSwitchPx=0
      if(item.cameraSwitch&&index){
        let switchtime= Number(item.startTime)- Number(this.cameraList[index-1].startTime)-Number(this.cameraList[index-1].animationDuration);
        if(switchtime)cameraSwitchPx= this.timeToPx(switchtime)
      }
      return cameraSwitchPx
    },
    // 单个相机改变持续时间
    cameraMouseDownLapsedTime(event,item){
      cameraMouseDownLapsedTime(event,item,this)
    },

    // 单个相机帧拖动
    cameraMoveMouseDown(event,item){
      cameraMoveMouseDown(event,item,this)
    },
    //相机设置
    cameraSet(item){
      this.$parent.showCameraSet('edit',item)
      this.openView(item.cameraView);
    },
    openView(data) {
      if(!data) return
      let mapData = JSON.parse(data);
      mapData && window.map && mapData.center && window.map.setCenter(mapData.center);
      mapData && window.map && mapData.zoom && window.map.setZoom(mapData.zoom);
      mapData && window.map && mapData.pitch && window.map.setPitch(mapData.pitch);
      mapData && window.map && mapData.bearing && window.map.setBearing(mapData.bearing);
    },
    textSet(item,type){
      this.$parent.showTextSet(type,item)
    },
    itemContextmenu(e,item, type) {
      item.type=type
      this.$refs.qtContextMenu.itemContextmenu(e, item);
    },
    deleteCamera(id){
      deleteCamera(this.http,this.baseUrl,id).then(res=>{
        if(res.data.code===200){
          this.$message.success("删除成功!")
          this.$emit('refreshTimeLineData',(new Date).getTime())
        }
      })
    },
    deleteAllCameras(id){
      deleteAllCameras(this.http,this.baseUrl,id).then(res=>{
        if(res.data.code===200){
          this.$message.success("删除成功!")
          this.$emit('refreshTimeLineData',(new Date).getTime())
        }
      })
    },
    //树结构右键菜单项点击事件
    contextMenuItemClick(item, contextMenu) {
      if (contextMenu.item.type === 'camera') {
        switch (item.name) {
          case "删除相机":
            if(contextMenu.item.id) this.deleteCamera(contextMenu.item.id)
            break;
          case "删除全部相机":
            if(this.sectionNode.id)
            this.deleteAllCameras(this.sectionNode.id)
            break;
          case "切换至相机视图":
            this.openView(contextMenu.item.cameraView);
            break;
            
        }
      }
      if (contextMenu.item.type === 'subtitle') {
        switch (item.name) {
          case "删除字幕":
            if(contextMenu.item.id) this.deleteSubtitle(contextMenu.item.id)
            break;
          case "删除全部字幕":
            if(this.sectionNode.id)
            this.deleteAllSubtitles(this.sectionNode.id)
            break;
        }
      }

      if (contextMenu.item.type === 'audio') {
        switch (item.name) {
          case "删除声音":
            if(contextMenu.item.id) this.deleteAudio({id:contextMenu.item.id})
            break;
          case "删除全部声音":
            if(this.sectionNode.id)
            this.deleteAudio({chapterId:this.sectionNode.id})
            break;
        }
      }
    },
    //#endregion

    //#region 字幕
    textMouseDownLapsedTime(event,item,type="startTime",move="false"){
      textMouseDownLapsedTime(event,item,type,move,this)
    },
    showSubtitle(val){
      this.$parent.subtitleVisible=val;
    },
    deleteSubtitle(id){
      deleteSubtitle(this.http,this.baseUrl,id).then(res=>{
        if(res.data.code===200){
          this.$message.success("删除成功!")
          this.$emit('refreshTimeLineData',(new Date).getTime())
        }
      })
    },
    deleteAllSubtitles(id){
      deleteAllSubtitles(this.http,this.baseUrl,id).then(res=>{
        if(res.data.code===200){
          this.$message.success("删除成功!")
          this.$emit('refreshTimeLineData',(new Date).getTime())
        }
      })
    },
    //#endregion

    //#region 声音
    // 单个相机帧拖动
    audioMoveMouseDown(event,item){
      audioMoveMouseDown(event,item,this)
    },

    deleteAudio(data){
      deleteAudio(this.http,this.baseUrl,data).then(res=>{
        if(res.data.code===200){
          this.$message.success("删除成功!")
          this.$emit('refreshTimeLineData',(new Date).getTime())
        }
      })
    },

    //#endregion
    addSelectSetCallback(){
      this.selectSetInterval= setInterval(()=>{
        if(window.mapSDK && window.mapSDK._selectSet){
          clearInterval(this.selectSetInterval)
          window.mapSDK._selectSet.EventSelectSetChanged.addEventHandler(((...param)=>{//select选择集更改后
            if(param[1].objectArray.length){
              this.timeLineData.forEach(v=>{
                if(v.props.targetObjectId === param[1].objectArray[0].id){
                  this.animationItemSelectId = param[1].objectArray[0].id
                }
              })
            }else{
              this.animationItemSelectId = ''
            }
          }));
        }
      }, 400); 
    },
    editorObjectItemClick(item){
      mapSDK._selectSet.singleAddObject(mapSDK.getObjFromMapById(item.props.targetObjectId))
    },
    parseTime(px){
      let time=this.pxToTime(px);
      return time>=3600000?parseTime(time+57600000,'{h}:{i}:{s}'):parseTime(time+57600000,'{i}:{s}')
    },
    qtActionPlanEditorEvent(param){
      if(param.type === 'qtActionPlanEditorClick')this.animationKeySelectId = param.val.id
    },
    editorItemAnimationDblclick(event,animationItem,item){
      this.timeLineEvent({type:'timeLineKeyDblclick',val:animationItem})
    },
    timeLineEvent(param){
      this.$emit('timeLineEvent',param)
    },
    filterItem(_itemChildren){
      return filterItem(_itemChildren,this.animationIconConfig,this.timeToPx)
    },
    // 整块拖动
    editorItemAnimationSliderDown(event,sliderItem,item){
      editorItemAnimationSliderDown(event,sliderItem,item,this)
    },
    // 单个动画帧拖动
    moveKeyMouseDown(event,animationItem,item){
      moveKeyMouseDown(event,animationItem,item,this)
    },
    // 单个动画改变持续时间
    moveKeyMouseDownLapsedTime(event,animationItem,item){
      moveKeyMouseDownLapsedTime(event,animationItem,item,this)
    },
    updateStartTime(list,time){
      animationUpdateAnimations(this.http, this.baseUrl,{
        "intervalTime": time,
        "keyFrames": list.map(v=>v.props)
      }).then(res=>{
        this.$emit('refreshTimeLineData',(new Date).getTime())
      })
    },
    // 时间刻度点击事件
    editorTimeScaleDown(event){
      editorTimeScaleDown(event,this)
    },
    editorTimeScaleContextmenu(event){
      
    },
    setNowTime(time){
      this.nowTime = time
    },
    timeToPx(time){
      return time/this.timeScale*this.secondPx
    },
    pxToTime(px){
      return px / this.secondPx * this.timeScale
    },
    // 用内容把时间线填满
    spreadTimeLine(){
      if(this.$refs.editorContainerRef){
        const allWidth = this.$refs.editorContainerRef.offsetWidth
        this.secondPx = this.getEndTime()<10?Math.max(Math.floor(allWidth / 10),5):Math.max(Math.floor(allWidth / this.getEndTime()),5)
      }
    },
    getEndTime () {
      let endTime = 0
      this.timeLineData.forEach(i=>{
        if(i.children && i.children.length){
          i.children.forEach(j=>{
            if (j.startTime+Number(j.props.lapsedTime) > endTime) {
              endTime = j.startTime+Number(j.props.lapsedTime)
            }
          })
        }
      })
      endTime = Math.max(
        endTime,
        Math.max(...(this.textList || []).map(v=>v.endTime)),
        Math.max(...(this.cameraList || []).map(v=>v.startTime + v.animationDuration)),
        Math.max(...(this.audioList || []).map(v=>v.startTime + v.duration)),
        Math.max(...(this.audioList1 || []).map(v=>v.startTime + v.duration)),
      )
      // 结束时间就是内容的整体宽度
      // 此处希望以分钟为单位，结束时间都是整分钟
      const oneMinute = 1000 * 60
      return Math.ceil(endTime / oneMinute) * oneMinute / this.timeScale
    },
    // 为了避免两个滚动条相互赋值
    // 声明了一个滚动类型的变量，判断当前在操作哪个滚动条
    // 这样既不影响刷新频率，又可以同步更新
    editorContentMainContainerScorllChange (e) {
      if (this.scrollType === 'right') {
        this.$refs.editorContentMainContainer.scrollTop = e.target.scrollTop
        this.$refs.editorObjectMain.scrollTop = e.target.scrollTop
      }
    },
    editorContentMainContainerSC (e) {
      if (this.scrollType === 'main') {
        this.$refs.editorContentMainContainerScorll.scrollTop = e.target.scrollTop
        this.$refs.editorObjectMain.scrollTop = e.target.scrollTop
      }
    },
    editorObjectMainScroll (e) {
      if (this.scrollType === 'left') {
        this.$refs.editorContentMainContainerScorll.scrollTop = e.target.scrollTop
        this.$refs.editorContentMainContainer.scrollTop = e.target.scrollTop
      }
    }
  }

}
</script>

<style lang="scss" scoped>
.tsbhStudioEditorMain {
  border-top: 1px solid #9ea6af;
  display: flex;
  width: 100%;
  height: 100%;
  position: relative;
  .editorObject {
    width: 242px;
    height: calc(100% - 9px);
    border-bottom: 1px solid #9ea6af;
    display: flex;
    flex-direction: column;
    .editorObjectTop {
      background: #b9cddf;
      height: 30px;
      width: 100%;
      border-bottom: 1px solid #9ea6af;
     .editorObjectTitle{
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100%;
        background: #fff;
        .editorObjectTitleIcon{
            width: 20px;
            height: 20px;
            padding-left: 10px;
            cursor: pointer;
            user-select: none;
        }
      }
      // &:first-child,&:nth-child(2),&:nth-child(3){
      //   height: 30px;
      // }
      
    }
    .editorObjectMain {
      flex: 1;
      position: relative;
      overflow-y: scroll;
      overflow-x: hidden;
      -ms-overflow-style: none;
      &::-webkit-scrollbar {
        width: 0px;
      }
      .editorObjectContent {
        width: 100%;
        position: absolute;
        background: #fff;
        .editorObjectItem {
          padding-left: 10px;
          height: 30px;
          box-sizing: border-box;
          border-bottom: 1px solid #9ea6af;
          display: flex;
          align-items: center;
          position: relative;
          cursor: pointer;
          .editorObjectItemSvg {
            width: 22px;
            height: 22px;
            margin-right: 6px;
          }
          .editorObjectItemTitle{
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
          }
          .editorObjectItemStatus {
            width: 22px;
            height: 22px;
            position: absolute;
            right: 10px;
          }
          &:last-child {
            // border: 0;
          }
        }
      }
    }
  }
  .editorContainer {
    background: #f3f3f3;
    z-index: 100;
    flex: 1;
    overflow-x: scroll;
    overflow-y: hidden;
    position: relative;
    scrollbar-color: #c4c4c4 #dadada;
    scrollbar-width: thin;
    -ms-overflow-style: none;
    &::-webkit-scrollbar {
      background-color: #dadada;
      height: 8px;
    }
    &::-webkit-scrollbar-thumb {
      background: #c4c4c4;
    }
    .editorContent {
      min-width: 100%;
      height: 100%;
      position: absolute;
      left: 0%;
      top: 0%;
      display: flex;
      flex-direction: column;
      .editorContentTop {
        // height: 44px;
        height: 30px;
        width: 100%;
        background: #d0dde7;
        border-bottom: 1px solid #9ea6af;
        position: relative;
        &:first-child,&:nth-child(2){
          background: transparent;
          height: 30px;
        }
        .editorContentTopTimeHandHigh,
        .editorContentTopTimeHand {
          position: absolute;
          bottom: 0;
          width: 1px;
          // height: 8px;
          height: 4px;
          background: #797877;
          pointer-events: none;
          .editorContentTopTimeText{
            position: absolute;
            // bottom: 20px;
            // font-size: 12px;
            bottom: 14px;
            font-size: 10px;
            transform: translateX(-50%);
          }
        }
        .editorContentTopTimeHandHigh {
          // height: 14px;
          height: 10px;
        }
      }
      .cameraContainer{
        display: flex;
        align-items: center;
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
      }
      .textContainer{
        display: flex;
        align-items: center;
        .textItemContainer{
          height: 16px;
          position: absolute;
          .textItem{
            top: 0;
            height: 100%;
            background:#f9e6ac ;
            position: absolute;
            left: 100%;
            border: 1px solid #748886;
            box-sizing: border-box;
            border-radius: 50px;

            .textItemBc{
                width: 100%;
                height: 100%;
                position: absolute;
                left: 0;
                top: 0;
                cursor: ew-resize;
                user-select: none;
                text-align: center;
                line-height: 12px;
                font-size: 10px;
                text-overflow: ellipsis;
                overflow: hidden;
                white-space: nowrap;
            }
            .textItemStartSlider{
              width: 8px;
              height: 100%;
              position: absolute;
              left: -1px;
              cursor: col-resize;
              user-select: none;
              z-index: 1;
            }

            .textItemEndSlider{
              width: 8px;
              height: 100%;
              position: absolute;
              right: -1px;
              cursor: col-resize;
              user-select: none;
              z-index: 1;
            }

          }
        }
      }

      .audioContainer{
        display: flex;
        align-items: center;
        .audioItemContainer{
          height: 16px;
          position: absolute;
          .audioItem{
            top: 0;
            height: 100%;
            background:#cceffc ;
            position: absolute;
            left: 100%;
            border: 1px solid #748886;
            box-sizing: border-box;
            border-radius: 50px;

            .audioItemBc{
                width: 100%;
                height: 100%;
                position: absolute;
                left: 0;
                top: 0;
                cursor: ew-resize;
                user-select: none;
                text-align: center;
                line-height: 12px;
                font-size: 10px;
                text-overflow: ellipsis;
                overflow: hidden;
                white-space: nowrap;
            }
          }
        }
      }

      .editorTimeScale{
        cursor: pointer;
        user-select: none;
      }
      .editorContentMainContainer {
        flex: 1;
        overflow-y: scroll;
        overflow-x: hidden;
        position: relative;
        -ms-overflow-style: none;

        &::-webkit-scrollbar {
          width: 0px;
        }
        .editorContentMainContent {
          width: 100%;
          position: relative;
          .editorItem {
            height: 30px;
            box-sizing: border-box;
            border-bottom: 1px solid #9ea6af;
            min-width: 100%;
            display: flex;
            align-items: center;
            position: relative;
            .editorItemAnimation {
              flex: 1;
              height: 16px;
              position: relative;
              user-select: none;
              display: flex;
              .editorItemAnimationSlider{
                position: absolute;
                height: 100%;
                opacity: .1;
                cursor: ew-resize;
                user-select: none;
              }
              .editorItemAnimationKeyContainer{
                position: absolute;
                height: 100%;
                min-width: 16px;
                box-sizing: border-box;
                border-radius: 50px;
                .editorItemAnimationKey{
                  width: 24px;
                  height: 24px;
                  left: 0;
                  top: 50%;
                  transform: translateX(-50%) translateY(-50%);
                  z-index: 1;
                  position: absolute;
                  // cursor: col-resize;
                  cursor: pointer;
                  user-select: none;
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  svg{
                    width: 100%;
                    height: 100%;
                  }
                }
                .editorItemAnimationBc{
                  width: 100%;
                  height: 100%;
                  background: red;
                  position: absolute;
                  left: 0;
                  top: 0;
                  border-radius: 50px;
                  opacity: .5;
                  cursor: ew-resize;
                  user-select: none;
                }
                .editorItemAnimationEndSlider{
                  width: 8px;
                  height: 100%;
                  position: absolute;
                  right: -1px;
                  cursor: col-resize;
                  user-select: none;
                }
              }
            }
            &:last-child {
              // border: 0;
            }
          }
        }
      }
    }
  }
  .editorContentMainContainerScorll {
    height: calc(100% - 115px);
    width: 9px;
    position: absolute;
    right: -8px;
    top: 107px;
    overflow-y: scroll;
    overflow-x: hidden;
    scrollbar-color: #c4c4c4 #dadada;
    scrollbar-width: thin;
    -ms-overflow-style: none;
    &::-webkit-scrollbar {
      background-color: #dadada;
      width: 8px;
    }
    &::-webkit-scrollbar-thumb {
      background: #c4c4c4;
    }
    .editorContentMainContainerScorllContent {
      width: 100%;
      .editorContentMainContainerScorllItem {
        width: 100%;
        height: 30px;
      }
    }
  }
}

.nowTimeLine{
  width: 1px;
  // height: 100%;
  height: calc(100%);
  background: red;
  position: absolute;
  left: 0px;
  // top:0px;
  top:0px;
  bottom: 0;
  user-select: none;
  pointer-events: none;
  .nowTimeLineBar{
    width: 13px;
    box-sizing: border-box;
    height: 0;
    border: 6px solid transparent;
    border-top: 14px solid red;
    position: absolute;
    top: 0px;
    left: -6px;
    pointer-events: none;
  }
}
</style>