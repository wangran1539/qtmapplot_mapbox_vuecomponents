<template>
  <div class="tsbhStudioEditorMain" :style="`width:${tsbhStudioEditorMainWidth};height:${tsbhStudioEditorMainHeight}`">
    <div class="editorObject">
      <div class="editorObjectTop" style="background-color:#fff;" v-if="isShowMoudel">
        <div class="editorObjectTitle">
          节点
        </div>
      </div>
      <div class="editorObjectTop" style="background-color:#fff;" v-if="isShowRadio">
        <div class="editorObjectTitle">
          声音
        </div>
      </div>
      <div class="editorObjectTop">
        <div class="editorObjectBtns">
          <div class="editorObjectBtn"
               v-for="(item,index) in pointBtnList"
               :key="index"
               v-html="item.icon"
               @click="handleChangeTimeLine(item)"
               :title="item.title">

          </div>
        </div>
      </div>
      <div class="editorObjectMain"
           ref="editorObjectMain"
           @mouseenter="scrollType = 'left'"
           @scroll="editorObjectMainScroll">
        <div class="editorObjectContent"
          @dragover="allowDrop"
          @drop="drop"
          >
          <div :class="`${activeIndex === index ? 'editorObjectItem editorObjectItemActive' : 'editorObjectItem'}`"
               v-for="(item,index) in animationsList"
               @click="handleEditorObjectItem(item,index)"
               draggable="true"
               @dragstart="dragStart(item,index)"
               @contextmenu.prevent="itemContextmenu($event,item,index)"
               :key="index">
            <!-- <div class="editorObjectItemSvg"
                 v-html="svgConfig.plotTreeItemStar">
            </div> -->
            <div class="editorObjectItemTitle">
              {{ item.name }}
            </div>
            <!-- <div class="editorObjectItemStatus"
                 v-html="svgConfig.plotTreeItemStar">
            </div> -->
          </div>
        </div>
        <div class="treeRightMenu"
               v-show="isShowTreeRightMenu"
               :style="`top:${treeRightMenu.top}px;left:${treeRightMenu.left}px;`">
            <div v-for="(item,index) in treeRightMenuList"
                 :key="index"
                 @mousedown="treeRightMenuItemClick(item)"
                 :class="`treeRightMenuRow${item.type || ''}`"
                 :style="{'color':item.disabled?'#ccc':'#000000'}">
              <span v-html="item.icon"
                    class="btnImg"></span>
              {{ item.name || ''}}
            </div>
          </div>
        <!-- 隐藏input用于实现失焦 -->
          <input class="treeRightMenuHideInput"
                 ref="treeRightMenuHideInput"
                 @blur="closeMenu"
                 @focus="openMenu"
                 type="text">
      </div>
      <!-- <div class="editorObjectBottom">
        <div class="editorObjectView"
             v-show="isShowView">
          <div class="editorObjectTitle">
            视图
          </div>
          <div class="editorObjectBtns">
            <div class="editorObjectBtn"
                 v-for="(item,index) in viewBtnList"
                 :key="index"
                 v-html="item.icon"
                 :title="item.title">

            </div>
          </div>
        </div>
        <div class="editorObjectVoice"
             v-show="isShowVoice">
          <div class="editorObjectTitle">
            音频
          </div>
          <div class="editorObjectBtns">
            <div class="editorObjectBtn"
                 v-for="(item,index) in voiceBtnList"
                 :key="index"
                 v-html="item.icon"
                 :title="item.title">

            </div>
          </div>
        </div>
      </div> -->
    </div>
    <div class="editorContainer">
      <div class="editorContent">
        <div class="editorContentTop editorContentTopRight" v-if="isShowMoudel" :style="`width:${getEndTime()*secondPx + 20}px;background-color:#f3f3f3;`">
          <div class="editorContentTopRightItem"
                v-for="(item,index) in getStageList(studioData.animations)"
                :key="index">
              <div class="editorItemAnimation"
                  :title="`${item.name}`"
                  @click="handeleNowPart(item,index)"
                  :style="`width:${((item.props.endTime - item.props.startTime)/timeScale)*secondPx}px;left:${(item.props.startTime/timeScale)*secondPx}px;`">
                  <span class="editorItemAnimationBorder" v-html="svgConfig.qtTimeEditMoudelIcon">
                  </span>
                  <div class="editorItemAnimationIcon">
                      <div class="editorObjectItemStatus" v-if="((item.props.endTime - item.props.startTime)/timeScale)*secondPx >= 80"
                          v-html="svgConfig.qtActionPlanEditorCamera">
                      </div>
                      <div class="editorItemAnimationIconText">{{`${((item.props.endTime - item.props.startTime)/timeScale)*secondPx >= 80 ? item.name : ""}`}}</div>
                   </div>
            </div>
          </div>
        </div>
        <div class="editorContentTop editorContentTopRight" v-if="isShowRadio" :style="`width:${getEndTime()*secondPx + 20}px;background-color:#f3f3f3;`">
          <!-- <div class="editorContentTopRightItem"
                v-for="(animationItem,animationIndex) in animationsList"
                :key="animationIndex">
            <div class="editorItemAnimation"
                   :key="animationIndex"
                   :title="`${covertSecondsToMinutesSecinds(animationItem.props.lapsedTime?animationItem.props.lapsedTime / timeScale : (animationItem.props.endTime - animationItem.props.startTime) / timeScale )}`"
                   :style="`position:absolute;width:${animationItem.props.lapsedTime?animationItem.props.lapsedTime/timeScale*secondPx:(animationItem.props.endTime - animationItem.props.startTime)/timeScale*secondPx}px;left:${animationItem.props.startTime/timeScale*secondPx}px;background-color:rgb(115 217 119 / 32%);`">
                   <div class="editorItemAnimationIcon">
                      <div class="editorObjectItemStatus"
                          v-html="svgConfig.qtActionPlanEditorAudio">
                      </div>
                      <div class="editorItemAnimationIconText">声音{{index}}</div>
                      <div class="editorItemAnimationIconCirle"></div>
                   </div>
              </div>
          </div> -->
        </div>
        <div class="editTimeLine" :style="`top:${isShowRadio && isShowMoudel?'88px':'44px'}`">
          <span class="timeLineText">{{'\u25bc'}}</span>
        </div>
        <div class="editorContentTop" :style="`width:${getEndTime()*secondPx + 20}px;`">
          <div :class="{editorContentTopTimeHand:true,editorContentTopTimeHandHigh:(index-1)%6 === 0}"
               :style="`left:${(index-1)*secondPx}px;margin:0 0 20px 0;`"
               v-for="index in getEndTime()"
               :title="index-1"
               v-show="(index-1) % (Math.round(10/secondPx))===0 || secondPx >= 10"
               :key="index">
               <!-- <div style="width:30px;background-color:pink;margin:10px 0 0 -5px;font-size:12px;">{{index % 5 === 0 ? '00:' + index * 10 : ''}}</div> -->
               <div class="editorContentTopText" :style="`width:${secondPx<=10?30:secondPx*3}px;margin-left:${secondPx<=10?-15:-secondPx*1.5}px;margin-top:${(index - 1) % 6 === 0 ? 16 : 10}px;`">{{(index - 1) % 10 === 0  && index > 1? covertSecondsToMinutesSecinds(index-1) : ''}}</div>
          </div>
          <!-- <div class="editorContentTopTimeHandHigh"
               :style="`left:${getEndTime()*secondPx}px;margin:0 0 20px 0`">
          </div> -->
        </div>
        <div class="editorContentMainContainer"
             ref="editorContentMainContainer"
             @mouseenter="scrollType = 'main'"
             @scroll="editorContentMainContainerSC"
             :style="`width:${getEndTime()*secondPx + 20}px`">
          <div class="editorContentMainContent">
            <div class="editorItem"
                 :style="`width:${getEndTime()}px`"
                 v-for="(animationItem,animationIndex) in animationsList"
                 :key="animationIndex">
              <div :class="selectAnimationItem === animationItem ? 'editorItemAnimation activeEditorItemAnimation' : 'editorItemAnimation'"
                   :key="animationIndex"
                   :title="`${covertSecondsToMinutesSecinds(animationItem.props.lapsedTime?animationItem.props.lapsedTime / timeScale : (animationItem.props.endTime - animationItem.props.startTime) / timeScale )}`"
                   @click="handleEditorItemAnimation(animationItem,animationIndex)"
                   :style="`width:${animationItem.props.lapsedTime?animationItem.props.lapsedTime/timeScale*secondPx:(animationItem.props.endTime - animationItem.props.startTime)/timeScale*secondPx}px;left:${animationItem.props.startTime/timeScale*secondPx}px;`">
              </div>
            </div>
          </div>
        </div>

        <!-- <div class="editorContentBottom" :style="`width:${getEndTime()*secondPx + 20}px`">
          <div class="editorView"
               v-show="isShowView">

          </div>
          <div class="editorVoice"
               v-show="isShowVoice">

          </div>
        </div> -->
      </div>
    </div>
    <!-- 右侧独立滚动条 -->
    <div class="editorContentMainContainerScorll"
         ref="editorContentMainContainerScorll"
         @mouseenter="scrollType = 'right'"
         @scroll="editorContentMainContainerScorllChange">
      <div class="editorContentMainContainerScorllContent">
        <div class="editorContentMainContainerScorllItem"
             v-for="(item,index) in animationsList"
             :key="index">

        </div>
      </div>
    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import { addAnimation, addEditStage, deleteStage, lowerStageGrade, upStageGrade, getActionList, getAnimationEndTime, getStartAndEndTime, deleteAnimation, editAnimation, dragNode, getCommonActionList } from '@p/js/qtSituationBroadcast'
// 演播编辑主体
export default {
  props:['http', 'baseUrl', 'chooseMapId'],
  props: {
    studioData: {
      type: Object
    },
    tsbhStudioEditorMainWidth: {
      type: String,
      default: () => {
        return '100%'
      }
    },
    tsbhStudioEditorMainHeight: {
      type: String,
      default: () => {
        return '100%'
      }
    },
    isShowMoudel: {
      type: Boolean,
      default: () => {
        return true
      }
    },
    isShowRadio: {
      type: Boolean,
      default: () => {
        return false
      }
    },
  },
  data () {
    return {
      svgConfig,
      secondPx: 10,//一秒多少像素
      timeScale: 1000,//时间缩放比例-多少毫秒等于  1px
      isShowView: true,//是否显示视图
      isShowVoice: true,//是否显示音频
      scrollTimeStamp: 0,
      pointBtnList: [
        // { title: '添加节点', icon: svgConfig.broadcastingEditMainAddPoint },
        // { title: '删除节点', icon: svgConfig.broadcastingEditMainDelPoint },
        { title: '显示全部', icon: svgConfig.broadcastingEditTimeLineShowAll },
        { title: '放大时间', icon: svgConfig.broadcastingEditTimeLineAmplify },
        { title: '缩小时间', icon: svgConfig.broadcastingEditTimeLineReduce },
        { title: '显示选择对象', icon: svgConfig.broadcastingEditTimeLineCenter },
        { title: '上一阶段', icon: svgConfig.broadcastingEditTimePointLast },
        { title: '当前阶段', icon: svgConfig.broadcastingEditTimePointWhole },
        { title: '下一阶段', icon: svgConfig.broadcastingEditTimePointNext },
      ],
      viewBtnList: [
        { title: '视图列表', icon: svgConfig.broadcastingEditMainViewList },
        { title: '创建视图', icon: svgConfig.broadcastingEditMainAddView },
        { title: '删除视图', icon: svgConfig.broadcastingEditMainDelView },
      ],
      voiceBtnList: [
        { title: '音频列表', icon: svgConfig.broadcastingEditMainVoiceList },
        { title: '删除音频', icon: svgConfig.broadcastingEditMainDelVoice },
      ],
      activeIndex:-1,
      nowEditObjectItem:{},
      animationsList:this.getAnimationList(this.studioData.animations),
      nowTimePart:0,
      nowPartIndex:0,
      moveDomLeft:0,
      moveDomWidth:0,
      draggedIndex:null,
      isShowTreeRightMenu:false,
      treeRightMenu: { top: 100, left: 100, index: [], listIndex: 0 },
      treeRightMenuList: [
      { name: '手动开始', icon: svgConfig.qtActionPlanEditorPlayControl1 },
      { name: '与上一项同时' },
      { name: '上一项结束后开始' },
      { name: '上一声音结束后开始', icon: svgConfig.qtActionPlanEditorPlayControl3, disabled: true },
      { name: '从声音书签开始...', icon: svgConfig.qtActionPlanEditorPlayControl3, disabled: true },
      { name: '设定时间开始...', icon: svgConfig.qtActionPlanEditorPlayControl2 },
      { name: '当前演播时刻', disabled: true },
      { type: 'Dashline' },
      { name: '效果选项...' },
      { name: '删除' },
      ],
      selectAnimationItem: null,
    }
  },
  mounted () {
    this.getActionList()
    let element = document.getElementsByClassName('editorContentTop')[document.getElementsByClassName('editorContentTop').length - 1]
    let rect = element.getBoundingClientRect()
    element.addEventListener('mousemove',(event)=>{
      var x = event.clientX - rect.left;
      var y = event.clientY;
      document.getElementsByClassName('editTimeLine')[0].style.left = x + document.getElementsByClassName('editorContainer')[0].scrollLeft +'px'
      // console.log('x:',x,'y:',y);
    });
    document.addEventListener('mousedown',(event)=>{
      if(event.srcElement.className.indexOf('activeEditorItemAnimation') < 0){
        this.selectAnimationItem = null
      }
    });
    // this.openMouseMove();
  },
  methods: {
    getActionList () {
      getActionList(this.http, this.baseUrl, this.chooseMapId).then(res => {
        if (res.data && res.data.code === 200) {
          this.studioData.animations = res.data.result ? res.data.result : [];
        }
      })
    },
    // 获取所有动画列表
    getAnimationList(data) {
      let AnimationList = []
      data.forEach(item => {
        if(item.children && item.children.length > 0){
          AnimationList = [...AnimationList,...this.getAnimationList(item.children)]
        }else{
          AnimationList.push(item)
        }
      })
      return AnimationList
    },
    // 获取所有阶段列表
    getStageList(data) {
      let stageList = []
      data.forEach(item => {
        if(item.children && item.children.length > 0){
          stageList.push(item)
          stageList = [...stageList,...this.getStageList(item.children)]
        }
      })
      console.log(stageList,'stageList');
      return stageList
    },
    getEndTime () {
      const animationsData = this.animationsList
      let endTime = 0
      animationsData.forEach(item => {
        const itemEndTime = item.props.startTime + (item.props.lapsedTime?item.props.lapsedTime:item.props.endTime-item.props.startTime)
        if (itemEndTime > endTime) {
          endTime = itemEndTime
        }
      })
      // 结束时间就是内容的整体宽度
      // 此处希望以分钟为单位，结束时间都是整分钟
      // const oneMinute = 1000 * 60
      // console.log(Math.ceil(endTime / oneMinute) * oneMinute / this.timeScale,endTime);
      // return Math.ceil(endTime / oneMinute) * oneMinute / this.timeScale

      // 以1秒为单位
      const tenSecond = 1000
      console.log(endTime,'endTimeendTime');
      return Math.ceil(endTime / tenSecond) * tenSecond / this.timeScale
    },
    getStartTimeList () {
      const animationsData = this.animationsList
      let startTimeList = []
      animationsData.forEach(item => {
        startTimeList.push(item.props.startTime)
      })
      startTimeList = [...new Set(startTimeList)]
      startTimeList = startTimeList.filter(item => {return item >= 1000})
      startTimeList = startTimeList.sort((a,b) => {return a-b})
      for(let i = startTimeList.length - 1; i > 0; i--){
        startTimeList[i] = startTimeList[i] - startTimeList[i-1]
      }
      console.log(startTimeList,'startTimeList');
      return startTimeList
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
    },
    covertSecondsToMinutesSecinds(seconds){
      let hours = Math.round(Math.floor(seconds / 3600));
      let minutes = Math.round(Math.floor((seconds % 3600) / 60));
      let remainingSeconds = Math.round(seconds % 60);
      if(minutes < 10){
        minutes = '0' + minutes
      }
      if(remainingSeconds < 10){
        remainingSeconds = '0' + remainingSeconds
      }
      if(hours>0){
        return hours+ ':' +minutes + ':' + remainingSeconds
      }else{
        return minutes + ':' + remainingSeconds
      }
    },
    // 点击时间轴操作按钮
    handleChangeTimeLine(data){
      switch (data.title) {
        case "显示全部":
          this.showAllTimeLine()
          break;
        case "放大时间":
          this.zoomInTimeLine()
          break;
        case "缩小时间":
          this.zoomOutTimeLine()
          break;
        case "显示选择对象":
          this.showNowChooseObj()
          break;
        case "上一阶段":
          this.handleCheckUpPart()
          break;
        case "当前阶段":
          this.handleCheckNowPart()
          break;
        case "下一阶段":
          this.handleCheckNextPart()
          break;
        default:
          break;
      }
    },
    // 时间轴整体展示
    showAllTimeLine(){
      let maxTimeLineWidth = document.getElementsByClassName('editorContainer')[0].clientWidth
      this.secondPx = (maxTimeLineWidth - 20) / this.getEndTime()
    },
    // 时间轴放大
    zoomInTimeLine(){
      this.secondPx = this.secondPx*2
    },
    // 时间轴缩小
    zoomOutTimeLine(){
      this.secondPx = this.secondPx/2
    },
    // 显示选择对象
    showNowChooseObj(){
      if(this.nowEditObjectItem !== {} && this.nowEditObjectItem.props){
        // let startTime = 0
        // this.nowEditObjectItem.keyFrames.forEach(item => {
        //   if (startTime > item.startTime) {
        //     startTime = item.startTime
        //   }
        // })
        // document.getElementsByClassName('editorContent')[0].style.left = -this.nowEditObjectItem.keyFrames[0].startTime/1000*this.secondPx + 'px'
        document.getElementsByClassName('editorContent')[0].style.width += document.getElementsByClassName('editorContent')[0].clientWidth + this.nowEditObjectItem.props.startTime/1000*this.secondPx + 'px'
        document.getElementsByClassName('editorContainer')[0].scrollLeft = this.nowEditObjectItem.props.startTime/1000*this.secondPx
        // return Math.ceil(endTime / tenSecond) * tenSecond / this.timeScale
      }
    },
    // 选择动画
    handleEditorObjectItem(data,index){
      this.activeIndex = index
      this.nowEditObjectItem = data
    },
    // 选择阶段
    handeleNowPart(data,index){
      this.nowPartIndex = index
      // let num = 0
      // this.getStartTimeList().forEach((item,i) => {
      //   if(i < index){
      //     num += item
      //   }
      // })
      this.nowTimePart = data.props.startTime
      // document.getElementsByClassName('editorContent')[0].style.left = -num/1000*this.secondPx + 'px'
    },
    // 展示当前阶段
    handleCheckNowPart(){
      this.secondPx = this.secondPx * document.getElementsByClassName('editorContainer')[0].clientWidth/document.getElementsByClassName('editorItemAnimation')[this.nowPartIndex].clientWidth
      document.getElementsByClassName('editorContent')[0].style.left = -this.nowTimePart/1000*this.secondPx + 'px'
    },
    // 展示上一阶段
    handleCheckUpPart(){
      this.nowPartIndex = this.nowPartIndex - 1
      if(this.nowPartIndex < 0)this.nowPartIndex=0;
      let num = 0
      this.getStageList(this.studioData.animations).forEach((item,i) => {
        if(i === this.nowPartIndex){
          num += item.props.startTime
        }
      })
      this.nowTimePart = num
      this.secondPx = this.secondPx * document.getElementsByClassName('editorContainer')[0].clientWidth/document.getElementsByClassName('editorItemAnimation')[this.nowPartIndex].clientWidth
      document.getElementsByClassName('editorContent')[0].style.left = -this.nowTimePart/1000*this.secondPx + 'px'
    },
    // 展示下一阶段
    handleCheckNextPart(){
      this.nowPartIndex = this.nowPartIndex + 1
      if(this.nowPartIndex > this.getStageList(this.studioData.animations).length-1)this.nowPartIndex=this.getStageList(this.studioData.animations).length-1;
      let num = 0
      this.getStageList(this.studioData.animations).forEach((item,i) => {
        if(i === this.nowPartIndex){
          num += item.props.startTime
        }
      })
      this.nowTimePart = num
      this.secondPx = this.secondPx * document.getElementsByClassName('editorContainer')[0].clientWidth/document.getElementsByClassName('editorItemAnimation')[this.nowPartIndex].clientWidth
      document.getElementsByClassName('editorContent')[0].style.left = -this.nowTimePart/1000*this.secondPx + 'px'
    },
    handleEditorItemAnimation(animationItem,animationIndex){
      console.log(animationItem,animationIndex);
      this.selectAnimationItem = animationItem
      this.openMouseMove(animationItem)
    },
    openMouseMove(animationItem){
      let that = this
      Object.values(document.getElementsByClassName('editorItemAnimation')).forEach((item,index)=> {
        let isDragging = false;
        let isMoveing = false
        let initialX, initialY, initialWidth, initialHeight, mouseX, mouseY;
        let oldLeft = 0
        function getDom(event) {
          let rect = item.getBoundingClientRect();
            mouseX = event.clientX - rect.left;
            mouseY = event.clientY - rect.top;
            if(mouseX > 0 && mouseX < rect.width-5 && mouseY > 0 && mouseY < rect.height){
              isMoveing = true;
            }else{
              isDragging = true;
            }
          // isDragging = true;
          // isMoveing = true;
          initialX = event.clientX;
          // initialY = event.clientY;
          initialWidth = item.offsetWidth;
          oldLeft = Number(item.style.left.replace('px',''))
          // initialHeight = item.offsetHeight;
        }
        function changeDom(event) {
          let rect = item.getBoundingClientRect();
            mouseX = event.clientX - rect.left;
            mouseY = event.clientY - rect.top;
            if(mouseX > 0 && mouseX < rect.width-5 && mouseY > 0 && mouseY < rect.height){
              item.classList.add("move");
              item.classList.remove("resize");
            }else{
              item.classList.remove("move");
              item.classList.add("resize");
            }
            if(isMoveing){
              // isDragging = false;
              let offsetX = event.clientX - initialX;
              if(oldLeft + offsetX >= 0){
                item.style.left = Math.round(oldLeft + offsetX) + 'px';
                changeMoveDomLeft(Math.round(oldLeft + offsetX))
                // this.moveDomLeft = oldLeft + offsetX;
              }
            }
            if(isDragging){
              // isMoveing = false;
              let offsetX = event.clientX - initialX;
              // let offsetY = event.clientY - initialY;
              if(initialWidth + offsetX >= 0){
                item.style.width = Math.round(initialWidth + offsetX) + 'px';
                changeMoveDomWidth(Math.round(initialWidth + offsetX))
                // this.moveDomWidth = initialWidth + offsetX;
              }
              // item.style.height = initialHeight + offsetY + 'px';
            }
        }
        function removeListenter() {
          item.removeEventListener("mousedown",getDom)
          document.removeEventListener('mousemove',changeDom)
          item.classList.remove("resize");
          item.classList.remove("move");
          that.changeEditAnimationItem(animationItem)
          isMoveing = false
          isDragging = false
          that.$nextTick(()=>{
            document.removeEventListener('mouseup',removeListenter)
          })
          // that.moveDomLeft = 0
          // that.moveDomWidth = 0
        }
        function changeMoveDomLeft(data){
          that.moveDomLeft = data
        }
        function changeMoveDomWidth(data){
          that.moveDomWidth = data
        }
        item.addEventListener("mousedown",getDom)
        document.addEventListener('mousemove',changeDom)
        document.addEventListener("mouseup",removeListenter)
      });
    },
    changeEditAnimationItem(animationItem){
      if(this.moveDomLeft===0 && this.moveDomWidth===0) return;
      // console.log('left',this.moveDomLeft,'width',this.moveDomWidth);
      if(this.moveDomLeft !== 0){
        animationItem.props.startTime = Math.round(this.moveDomLeft / this.secondPx * this.timeScale)
      }
      if(this.moveDomWidth !== 0){
        if(animationItem.props.lapsedTime){
          animationItem.props.lapsedTime = Math.round(this.moveDomWidth / this.secondPx * this.timeScale)
        }else{
          animationItem.props.endTime = animationItem.props.startTime + Math.round(this.moveDomWidth / this.secondPx * this.timeScale)
        }
      }
      this.moveDomLeft = 0
      this.moveDomWidth = 0
      this.getEndTime()
      console.log(animationItem,'animationItem');
    },
    allowDrop(event){
      event.preventDefault()
    },
    dragStart(event,index){
      this.draggedIndex = index
      // event.dataTransfer.setData("text/plain","");
    },
    drop(event){
      event.preventDefault();
      const targetIndex = Array.from(event.target.parentNode.children).indexOf(event.target);
      const item = this.animationsList.splice(this.draggedIndex,1)[0];
      this.animationsList.splice(targetIndex,0,item);
      this.draggedIndex = null;
    },
    itemContextmenu (e, item, index) {//树结构右键菜单项点击事件
      let listIndex = [1, 'audio', 2].indexOf(item.type) //1阶段 2 动作
      this.treeRightMenu.listIndex = listIndex
      this.treeRightMenu.item = item
      this.treeRightMenu.index = index
      this.treeRightMenu.top = e.clientY
      this.treeRightMenu.left = e.clientX
      this.$refs.treeRightMenuHideInput.focus();
    },
    //树结构右键菜单项点击事件
    treeRightMenuItemClick (item) {
        switch (item.name) {
          case '删除':
            this.deleteAnimation();
            break
          case '与上一项同时':
            // this.treeRightMenu.item.props.playControl = 1
            // this.editAnimation(this.treeRightMenu.item.props);
            break
          case '上一项结束后开始':
            // this.treeRightMenu.item.props.playControl = 2
            // this.editAnimation(this.treeRightMenu.item.props);
            break
          case '上一声音结束后开始':
            // this.treeRightMenu.item.props.playControl = 3
            // this.editAnimation(this.treeRightMenu.item.props);
            break
          case '设定时间开始...':
            // this.actionConfig = {
            //   title: '设定时间开始', type: 'setStartTime', icon: svgConfig.broadcastingEditFadeIn, options: [
            //     {
            //       name: "开始时间",
            //       type: "timeInput",
            //       key: "startTime",
            //     },
            //   ]
            // };
            // this.moveInFlag = true
            // this.actionDefaultData = {
            //   id: this.treeRightMenu.item.props.id,
            //   objId: this.treeRightMenu.item.props.objId,
            //   playControl: 4,
            //   startTime: this.treeRightMenu.item.props.startTime || 0
            // }
            break
          case '当前演播时刻':
            // this.treeRightMenu.item.props.playControl = 5
            // this.treeRightMenu.item.props.startTime = Math.round(Number(this.playTime))
            // this.editAnimation(this.treeRightMenu.item.props);
            break
          case '手动开始':
            // this.treeRightMenu.item.props.playControl = 0
            // this.editAnimation(this.treeRightMenu.item.props);
            break
          case '效果选项...':
            // this.actionConfig = Enum.actionList.find(ite => ite.type === this.treeRightMenu.item.props.type);
            // this.moveInFlag = true
            // this.actionDefaultData = JSON.parse(JSON.stringify(this.treeRightMenu.item.props));
            break
        }
    },
    closeMenu () {
      this.isShowTreeRightMenu = false
    },
    openMenu () {
      this.isShowTreeRightMenu = true
    },
    //获取手动开始时间点
    getHandleStartTimePoints (data) {
      let handleStartTimePoints = []
      for (let i = 0; i < data.length; i++) {
        if (data[i].children && data[i].children.length > 0) {
          handleStartTimePoints = handleStartTimePoints.concat(this.getHandleStartTimePoints(data[i].children))
        }
        if (data[i].props.playControl === 0) {
          data[i].props.startTime && handleStartTimePoints.push(Number(data[i].props.startTime))
        }
      }
      return handleStartTimePoints
    },
    getActionList () {
      getActionList(this.http, this.baseUrl, this.chooseMapId).then(res => {
        if (res.data && res.data.code === 200) {
          this.actionTreeList = res.data.result ? res.data.result : [];
          this.handleStartTimePoints = this.getHandleStartTimePoints(this.actionTreeList);
          this.handleStartTimePoints = [...new Set(this.handleStartTimePoints)]
          this.handleStartTimePoints = this.handleStartTimePoints.sort((a, b) => {
            return a - b
          })
        }
      })
    },
    //删除动作动画
    deleteAnimation () {
      let id = this.treeRightMenu.item.id;
      id && deleteAnimation(this.http, this.baseUrl, id).then(res => {
        if (res.data && res.data.success) {
          this.$message.success("删除动画成功!");
          this.getActionList();
        } else {

        }
      }).catch(res => {
        console.error("删除动画失败")
      })
    },
    //修改动画
    editAnimation (data) {
      editAnimation(this.http, this.baseUrl, data).then(res => {
        if (res.data.success) {
          this.$message.success('修改成功!')
          this.getActionList();
          this.closeActionPopup();
        }
        this.plotSelectItem = null
      }).catch(res => {
        console.error(res)
      })
    },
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
      height: 44px;
      width: 100%;
      border-bottom: 1px solid #9ea6af;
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
          padding-left: 30px;
          height: 36px;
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
          .editorObjectItemStatus {
            width: 22px;
            height: 22px;
            position: absolute;
            right: 10px;
          }
          &:last-child {
            border: 0;
          }
        }
        .editorObjectItemActive,.editorObjectItem:hover{
          background-color: aliceblue;
        }
      }
      .treeRightMenu {
        position: fixed;
        background: #fff;
        border: solid 1px #7f7f7f;
        padding: 10px;
        z-index: 11;
        display: flex;
        flex-direction: column;
        grid-gap: 10px;
        .treeRightMenuRow {
          display: flex;
          cursor: pointer;
          user-select: none;
          &:hover {
            background: #ffe699;
          }
        }
        .treeRightMenuRowDashline {
          height: 1px;
          border-bottom: 1px solid #d9d9d9;
        }
      }
      .treeRightMenuHideInput {
        position: fixed;
        width: 0px;
        height: 0px;
        overflow: hidden;
        max-width: 0px;
        max-height: 0px;
        border: 0;
        left: -100%;
        top: -100%;
      }
    }
    .editorObjectBottom {
      background: #b9cddf;
      width: 100%;
      .editorObjectView,
      .editorObjectVoice {
        width: 100%;
        height: 30px;
        border-top: 1px solid #9ea6af;
        box-sizing: border-box;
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
      .editTimeLine{
          position: absolute;
          top: 44px;
          width: 1px;
          height: calc(100% - 44px);
          background-color: red;
          z-index: 10;
          .timeLineText{
            position: absolute;
            top: -6px;
            left: -7.5px;
            font-size: 16px;
            color: red;
          }
        }
      .editorContentTop {
        height: 44px;
        width: 100%;
        min-width:100%;
        background: #d0dde7;
        border-bottom: 1px solid #9ea6af;
        position: relative;
        cursor: pointer;
        .editorContentTopTimeHandHigh,
        .editorContentTopTimeHand {
          position: absolute;
          bottom: 0;
          width: 1px;
          height: 8px;
          background: #797877;
        }
        .editorContentTopTimeHandHigh {
          height: 14px;
        }
        .editorContentTopText{
          // min-width:30px;
          // margin:10px 0 0 -5px;
          // margin-top: 10px;
          font-size:12px;
          text-align: center;
        }
      }
      .editorContentTopRight{
        display: flex;
        .editorContentTopRightItem{
          height: 30px;
          .editorItemAnimation {
              position: absolute;
              // background: rgb(205 87 87 / 57%);
              height: 30px;
              line-height: 30px;
              // position: absolute;
              cursor: pointer;
              text-align: center;
              margin-top: 7px;
            }
            &:last-child {
              border: 0;
            }
            .editorItemAnimationBorder{
              float: left;
              width: 22px;
              height: 22px;
              margin-top: 5px;
            }
            .editorItemAnimationText{
              font-size: 14px;
            }
        }
      }
      .editorContentMainContainer {
        min-width:100%;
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
          .editorItem {
            height: 36px;
            box-sizing: border-box;
            border-bottom: 1px solid #9ea6af;
            min-width: 100%;
            display: flex;
            align-items: center;
            position: relative;
            .editorItemAnimation {
              background: rgb(205 87 87 / 57%);
              height: 26px;
              position: absolute;
              // cursor: pointer;
            }
            .activeEditorItemAnimation{
              border: 1px solid greenyellow;
            }
            .move{
              cursor: move;
            }
            .resize{
              cursor: ew-resize;
            }
            &:last-child {
              border: 0;
            }
          }
        }
      }
      .editorContentBottom {
        width: 100%;
        min-width:100%;
        background: #d0dde7;
        border-bottom: 1px solid #9ea6af;
        .editorView {
          box-sizing: border-box;
          border-top: 1px solid #9ea6af;
          width: 100%;
          height: 30px;
        }
        .editorVoice {
          box-sizing: border-box;
          border-top: 1px solid #9ea6af;
          width: 100%;
          height: 30px;
        }
      }
    }
  }
  .editorContentMainContainerScorll {
    height: calc(100% - 113px);
    width: 9px;
    position: absolute;
    right: -8px;
    bottom: 10px;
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

.editorObjectTop,
.editorObjectView,
.editorObjectVoice {
  display: flex;
  justify-content: space-around;
  align-items: center;
  .editorObjectBtns {
    width: 90%;
    display: flex;
    justify-content: space-between;
    .editorObjectBtn {
      width: 22px;
      height: 22px;
      cursor: pointer;
    }
  }
  .editorObjectTitle{
    width: 90%;
    text-align: left;
  }
}
.editorItemAnimationIcon{
  display: flex;
  .editorObjectItemStatus {
    width: 22px;
    height: 22px;
    margin-top: 4px;
  }
  .editorItemAnimationIconCirle {
    position: absolute;
    top: 10px;
    left: 68px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    border: 1px solid #797877;
    background-color: yellow;
  }
  .editorItemAnimationIconText{
    height: 14px;
    line-height: 14px;
    margin-top: 9px;
    font-size: 14px;
    background-color: #e6edf2;
  }
}
</style>