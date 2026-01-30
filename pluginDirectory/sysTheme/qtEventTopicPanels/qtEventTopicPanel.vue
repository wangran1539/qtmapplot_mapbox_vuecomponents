<template>
  <div>
    <div  class="qtEventTopicPanelWrapper" ref="qtEventTopicPanelWrapperRef">
      <div class="qtEventTopicPanelHeader" @mousedown="mouseDown">
        <div class="qtEventTopicHeaderClassBar" :style="{background:getClassBarColor(currentClassItem.id)}"></div>
        <div class="qtEventTopicHeaderClassName">{{currentClassItem.name}}</div>
      </div>
      <div class="qtEventTopicPanelContainer">
        <qtEventTopicList class="qtEventTopicList" :ET="ET" :currentClassItem="currentClassItem" />
      </div>
      <div class="qtEventTopicPanelBtnContainer">
        <div v-for="(item,index) in btnList" :key="index" v-show="item.type!=='addEvent'||isCustom"
          class="qtEventTopicPanelBtn" v-html="getIcon(item)" :title="item.title" @click="changeConfig(item.type)">
        </div>
        <slot name="btn-slot" :currentClassItem="currentClassItem"></slot>
      </div>
      <div class="qtEventTopicPanelClassBarContainer">
        <div class="qtEventTopicPanelClassBarContent" v-for="(item,index) in treeClass" :key="index"
          @click="changeCurrentClassItem(item,index)"
          :class="{'qtEventTopicPanelClassBarContentActive':currentItem === index}">
          <div class="qtEventTopicPanelClassBar" :style="{background:getClassBarColor(item.id)}"></div>
          <div style="writing-mode: vertical-lr; letter-spacing: 4px;">{{item.name}}</div>
        </div>
        <div class="qtEventTopicPanelMoreClassBtn" v-html="svgConfig.qtEventMoreConfig" @click="showPopup"></div>
        <div class="qtEventTopicPanelMoreClassBtn show-hide-btn" >
          <div :title="showHideBtn.title" v-html="getIcon(showHideBtn)" :class="showPanel?'':'right'" style="height: 30px;"  @click="changeConfig(showHideBtn.type)">
          </div>
        </div>
      </div>
      <clickPop containerClassName="qtEventTopicPanelClickPopup" ref="qtEventTopicPanelClickPopupRef">
        <div class="qtEventTopicPanelClickPopupItem" v-for="(item,index) in moreTreeClass" :key="index"
          @click="changeCurrentClassItem(item,index)">{{item.name}}</div>
      </clickPop>

    </div>

    <!-- <div class="qtEventTopicPanelFoldBtn" :style="{top:(100+sort*50)+'px'}" :title="currentClassItem.name"
      v-show="!showPanel" @click="panelExpend"></div> -->
  </div>
</template>

<script>
  import svgConfig from '@p/svgConfig'
  import qtEventTopicList from "../qtEventTopic/qtEventTopicList.vue"
  import clickPop from "../qtEventTopic/clickPop.vue"

  export default {
    name: 'qtEventTopicPanel',
    props: ["ET", "sort", "showPanel"],
    components: { qtEventTopicList, clickPop },
    data () {
      return {
        svgConfig,
        btnList: [
          // { title: "关闭独立事件墙面板", type: "panelClose", icon: "qtEventWallCloseConfig" },
          // { title: "复制独立事件墙面板", type: "panelCopy", icon: "qtEventWallCopyConfig" },
          { title: "事件墙设置面板", type: "openEventConfig", icon: "qtEventPopupNumberConfig" },
          { title: "自动滚动到新增事件", type: "wallAutoScroll", icon: "qtEventWallAutoScrollConfig", icon1: "qtEventWallAutoScrollSelectedConfig" },
          { title: "自动定位显示新增事件", type: "positionAutoFocus", icon: "qtEventPositionLocateConfig", icon1: "qtEventPositionLocateSelectedConfig" },
          { title: "新建事件", type: "addEvent", icon: "mapLevelAddPreInstall" },
          { title: "分类管理", type: "classEdit", icon: "qtEventClassEdit" },
          // { title: "隐藏独立事件墙面板", type: "panelHide", icon: "qtEventWallHideConfig" },
        ],
        disx: 0,
        disy: 0,
        currentClassItem: {},
        treeClass: [],
        moreTreeClass: [],
        isCustom: false,
        wallAutoScroll: true,
        positionAutoFocus: true,
        currentItem: 0,
        showHideBtn: { title: "隐藏独立事件墙面板", type: "panelHide", icon: "qtEventWallHideConfig" },
        styleDict:{},
        left:"490px",
        top:"50px",
      }
    },
    watch: {
      currentClassItem (val) {
        if (val && this.ET.isCustom(val)) {
          this.isCustom = true
          this.ET.refreshCustomEvents(val.id)
        } else {
          this.isCustom = false
          this.ET.classRootItem?.class_id && this.ET.getHistoryEventDataList(this.ET.classRootItem.class_id)
          this.$nextTick(()=>{
            this.ET.emit("eventTopicEventDataListChange")
          })
        }
      }
    },
    created () {
      this.getClassData(this.ET.classTreeData)
      this.ET.on("eventTopicClassTreeDataChange", e => {
        this.getClassData(e)
      })
      this.ET.on("eventTopicWallAutoScrollChange", e => {
        this.wallAutoScroll = e;
      })
      this.ET.on('eventTopicPositionAutoFocusChange', e => { this.positionAutoFocus = e })
      this.ET.on('eventTopicStyleDictChange',e=>{  this.styleDict = e })
    },
    methods: {
      getClassData (data) {
        if (!data) return
        const defType = {
          "name": "战略事件脉络",
          "id": this.ET.U.uuid(),
          custom: false
        }
        const e = [defType, ...data];
        if (!this.currentClassItem.id || !e.find(item => item.id === this.currentClassItem.id)) this.currentClassItem = e[0] ? e[0] : {};
        if (e.length > 4) {
          this.treeClass = e.slice(0, 4);
          this.moreTreeClass = e.slice(4, e.length)
        } else {
          this.treeClass = e
        }
      },
      showPopup (e) {
        this.$refs.qtEventTopicPanelClickPopupRef.itemPopClick(e)
      },
      changeCurrentClassItem (item, index) {
        this.currentItem = index
        this.currentClassItem = item;
        this.$refs.qtEventTopicPanelClickPopupRef.isShowPopup = false
      },
      changeConfig (type) {
        switch (type) {
          case 'openEventConfig':
            this.ET.openDialog('eventConfig')
            break;
          case 'wallAutoScroll':
            this.ET.changeWallAutoScroll();
            break;
          case 'positionAutoFocus':
            this.ET.changePositionAutoFocus();
            break;
          case 'panelHide':
            {
              if(this.showPanel){
                this.hide()
                this.panelHide()
              } else{
                this.showPanel = true;
                this.open()
              }
            }
            break;
          case 'panelClose':
            this.panelClose()
            break;
          case 'panelCopy':
            this.panelCopy()
            break;
          case "classEdit":
            this.ET.openDialog("classEdit")
            break
          case "addEvent":
            this.ET.changeEventItem(null)
            this.ET.openDialog("eventEdit")
            break
        }
      },
      getIcon (item) {
        if (item.icon1 && this[item.type]) {
          return svgConfig[item.icon1]
        }
        return svgConfig[item.icon]
      },
      panelCopy () {
        this.ET.changePanelList("open")
      },
      panelClose () {
        this.ET.changePanelList("close", this.sort)
      },
      panelHide () {
        this.ET.changePanelList("fold", this.sort)
      },
      panelExpend () {
        this.ET.changePanelList("expand", this.sort)
      },
      mouseDown (e) {
        this.disx = e.pageX - this.$refs.qtEventTopicPanelWrapperRef.offsetLeft;
        this.disy = e.pageY - this.$refs.qtEventTopicPanelWrapperRef.offsetTop;
        if (e.preventDefault) {
          e.preventDefault();
        } else {
          e.returnValue = false; // 解决快速频繁拖动滞后问题
        }
        document.addEventListener('mousemove', this.headerMouseMove)
        document.addEventListener('mouseup', this.headerMouseUp)
      },
      headerMouseMove (e) {
        // 鼠标位置-鼠标相对元素位置=元素位置
        let left = e.clientX - this.disx;
        let top = e.clientY - this.disy;
        // 限制拖拽范围不超出可视区  因为两个地方用到了这个弹框 所以分别计算
        if (left <= 0) {
          left = 5; // 设置成5,离边缘不要太近
        } else if (left > document.documentElement.clientWidth - this.$refs.qtEventTopicPanelWrapperRef.clientWidth) {
          // document.documentElement.clientWidth屏幕可视区宽度
          left = document.documentElement.clientWidth - this.$refs.qtEventTopicPanelWrapperRef.clientWidth - 5;
        }
        if (top <= 0) {
          top = 5;
        } else if (top > document.documentElement.clientHeight - this.$refs.qtEventTopicPanelWrapperRef.clientHeight) {
          top = document.documentElement.clientHeight - this.$refs.qtEventTopicPanelWrapperRef.clientHeight - 5;
        }
        // this.$refs.qtDialogWrapper.style.position = 'fixed'
        this.$refs.qtEventTopicPanelWrapperRef.style.left = `${left}px`
        this.$refs.qtEventTopicPanelWrapperRef.style.top = `${top}px`
      },
      headerMouseUp () {
        document.removeEventListener('mousemove', this.headerMouseMove)
        document.removeEventListener('mouseup', this.headerMouseUp)
      },
      getClassBarColor (classId) {
        let color = "#475d78"
        if (classId && this.styleDict[classId] && this.styleDict[classId].color) color = this.styleDict[classId].color;
        return color
      },
      open(){
        this.$refs.qtEventTopicPanelWrapperRef.style.transition = "all 1.5s ease-in-out";

        this.$refs.qtEventTopicPanelWrapperRef.style.left = `${this.left}`
        this.$refs.qtEventTopicPanelWrapperRef.style.top = `${this.top}`
     
        setTimeout(()=>{
          this.$refs.qtEventTopicPanelWrapperRef.style.transition = "";
        },1000)
      },
      hide(){
        this.left = this.$refs.qtEventTopicPanelWrapperRef.style.left
        this.top = this.$refs.qtEventTopicPanelWrapperRef.style.top
        this.$refs.qtEventTopicPanelWrapperRef.style.transition = "all 1.5s ease-in-out";
        this.$refs.qtEventTopicPanelWrapperRef.style.left = "-360px"
        this.$refs.qtEventTopicPanelWrapperRef.style.top = "50px"
        setTimeout(()=>{
          this.$refs.qtEventTopicPanelWrapperRef.style.transition = "";
        },1000)
      }
      
    }
  }
</script>

<style lang="scss" scoped>
  .qtEventTopicPanelWrapper {
    position: absolute;
    left: 490px;
    top: 50px;
    /* transition: all 1.5s ease-in-out; */
    .qtEventTopicPanelHeader {
      width: 195px;
      height: 33px;
      /* background: url("./images/eventWallBar.png"); */
      background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOQAAAAkCAYAAACZv5Y5AAADeElEQVR4nO3dv08TYRzH8c/z3B2lrUV+FEEptlWLyo9oASNaHFyMRBeITq4aY+J/49jJycVN98ZETAjGRAerqFRRQECMqIkaencOtEoQuKce6KX3eY3lm+ZZPgvvoeLqjXeXAFwDkAFRdfkMYBbAvOL9NIDHAPIKt4sAXl85vfzuL9/2h7u3b0IHcO36ubpMskXfqu8l8oTCXLHu1r0ljBwrKg1y4YtoG3up4Xy66DjI90ui6c4jHQC2bJAAIAFwjFSVki06WhsDdWOvtHaV++aIjfqw3TY6oR13um3daSMetZqyOSPl/qW/ya38MiKvGTkRwvNZLfHxqwiq3PclLMwticGZT6LB6TbTYcHQ0JnNGWH3L13BQVJVqw9LnO0N4vGU3KNyH6yx0R2z8Gxapp1uwwEbfUkTAPa7fWcZB0lVb7CzFt+LNXuevJUtKvepVgumjfTDguxxuu2OWYhG7GQ2Z+x1/1IOknxACuBCJoTxV1qHaUE43QsB9CUtFOblmaK5+UaEAAYPmhAC6WzOcL0nDpJ8oT2qI3O4Fg9eaAmV+8awjQMtNu5PaINOt80RG11tFgAccvlMDpL8Y6gviNklPVZYkI7/sAGAnnYTX77hWH5GJpxu+/eZCAfsVDZnNLt5IwdJvhEwBIYHQshPy90q97oG9CZsvFkQR5xuDQ04mbIAIOnmjRwk+UpPvAb1kUCTaptsa7SwI4gDKm0y0WwhHrV2u2mTHCT5jpfbJAdJvuPlNslBki95tU1ykORLXm2THCT5lhfbJAdJvua1NslBkq95rU1ykOR7XmqTHCQRvNMmOUgieKdNcpBEJV5okxwkUYkX2iQHSbTK/26THCTRGuU2OTlfWZt8Ol1Rm9y13t85SKI1AobAyEAI+ZkK2mTSxtQHxTbZYQFAYr2/c5BE6+iO16CxkjbZUEGbjG7cJjlIog0Ml9rk4va2yR2rP+cgiTZQbpNPtqlN9q+0yX2rP+cgiTbxq01OyVaV+3KbHJ90bpNdv9tkvPwZB0m0CSmAi5kQxie1lGqb7E9aeL0gzyyb0JxuT620yaPlNslBEjmIRXVkOtXbZEOpTY5OaI4/8Rhd0yY5SCIFQ73b3yZnmy7v4iCJFPyrNikBjBbmii6fS1T9wrUSP5ZhqN4HdBvLployCRo2AAQEf9KcSNl2/kT6RwCFn6qLlsNb5uBBAAAAAElFTkSuQmCC) no-repeat 100% 100%;
      background-size: auto 100%;
      position: relative;
      cursor: pointer;
      position: relative;

      .qtEventTopicHeaderClassBar {
        position: absolute;
        left: 0px;
        top: 2px;
        width: 6px;
        height: calc(100% - 4px);
      }

      .qtEventTopicHeaderClassName {
        font-size: 20px;
        font-family: "黑体";
        font-weight: 600;
        height: 100%;
        margin-left: 20px;
        display: flex;
        align-items: center;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;

      }
    }

    .qtEventTopicPanelContainer {
      background: rgba(255, 255, 255, 0.6117647059);
      padding: 5px;
      border-radius: 6px;
      width: 360px;
      height: 78vh;
      box-sizing: border-box;

      .qtEventTopicList {
        border: 2px solid #506276;
      }
    }

    .qtEventTopicPanelBtnContainer {
      position: absolute;
      background: rgba(255, 255, 255, 0.6117647059);
      display: flex;
      padding: 0 20px 10px 20px;
      grid-gap: 10px;
      margin-left: 10px;
      border-bottom-left-radius: 6px;
      border-bottom-right-radius: 6px;

      .qtEventTopicPanelBtn {
        width: 30px;
        height: 30px;
        cursor: pointer;
      }

    }

    .qtEventTopicPanelClassBarContainer {
      position: absolute;
      top: 52px;
      right: -33px;

      display: flex;
      flex-direction: column;
      grid-gap: 6px;
      height: 100%;

      .qtEventTopicPanelClassBarContent {
        width: 30px;
        height: 146px;
        display: flex;
        align-items: center;
        padding-left: 6px;
        box-sizing: border-box;
        /* background: #f4f5f6; */
        overflow: hidden;
        text-overflow: ellipsis;
        position: relative;
        /* border-top-right-radius: 4px;
        border-bottom-right-radius: 4px; */
        border-radius: 4px;
        background: rgb(232, 238, 241);
        box-shadow: 0 4px 4px rgb(0 0 0 / 22%);
        cursor: pointer;
        font-size: 16px;

        .qtEventTopicPanelClassBar {
          position: absolute;
          left: 0;
          width: 4px;
          height: 100%;
        }
      }

      .qtEventTopicPanelClassBarContentActive {
        background: rgb(169, 226, 255);
      }

      .qtEventTopicPanelMoreClassBtn {
        width: 30px;
        height: 30px;
        background: #e8eef1;
        border-radius: 6px;
        box-shadow: 0 4px 4px rgb(0 0 0 / 22%);
        cursor: pointer;
      }

      .show-hide-btn {
        position: absolute;
        bottom: 5%;
        .right{
          transform: rotate(-180deg);
        }
      }

    }

    .qtEventTopicPanelClickPopupItem {
      height: 30px;
      width: 140px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      cursor: pointer;
      padding-left: 4px;

      &:hover {
        background: #ffe699;
      }
    }

  }
  .open{
    left: 5px;
  }
  .hide{
    left: -360px;
  }
  .qtEventTopicPanelFoldBtn {
    width: 40px;
    height: 40px;
    border-top-right-radius: 50px;
    border-bottom-right-radius: 50px;
    background: #284977;
    position: fixed;
    top: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding-right: 16px;
    box-sizing: border-box;

    &::after {
      display: block;
      content: "";
      width: 14px;
      height: 14px;
      border-top: 4px solid #9eb9de;
      border-right: 4px solid #9eb9de;
      transform: rotate(45deg);
    }
  }
</style>

<style lang="scss">
  .qtEventTopicPanelClickPopup {
    padding: 4px;
  }


  /*  */


</style>