<template>
    <div class="qtEventTopicListWrapper" ref="qtEventTopicListWrapper" @mouseenter="pickerOver" @mousemove="pickerOver" @mouseleave="pickerOut">
        <RecycleScroller class="qtEventTopicListContainer" ref="qtEventTopicListContainer" :items="visibleItems" :buffer="10" :item-size="itemHeight" key-field="id" v-slot="{ item }">
            <div class="qtEventTopicListItem"  @contextmenu.prevent="itemContextmenu($event,item)">
                <div class="qtEventTopicListItemLine"></div>
                <div  class="qtEventTopicListItemNumberCircle" :style="{'background-color':getCircleColor(item.value.country,'backgroundColor'),'box-shadow':`0px 0px 4px 1px ${getCircleColor(item.value.country,'lineColor')}`}">{{item.index + 1}}</div>
                <!-- {{currentClassEventDataList.length-item.index}} -->
                <div class="qtEventTopicListItemContent">
                    <div class="qetlItemHeader">
                        <div :class="getImg(item.value.country)?'qetlItemFlag':''" v-html="getImg(item.value.country)"></div>
                        <div class="qetlItemDate"><span v-if="!item.value.custom" :style="{'background-color':getCountryColor(item.value.country)}">{{getClassName(item.value)}}</span> </div>
                        <div class="qetlItemBtn" title="大标牌" v-html="svgConfig[item.value.boardType==='big'?'qtEventBigBoardLocationHighLight':'qtEventBigBoardLocation']" @click="locateBigPopup(item.value)"></div>
                        <div class="qetlItemBtn" title="小标牌" v-html="svgConfig[item.value.boardType==='small'?'qtEventSmallBoardLocationHighLight':'qtEventSmallBoardLocation']" @click="locatePopup(item.value)"></div>
                        <div class="qetlItemBtn" title="播放动画" v-html="svgConfig[item.value.animation_type?'qtEventAnimationLocateOn':'qtEventAnimationLocateOff']" @click="addAnimation(item.value)"></div>
                        <div class="qetlItemBtn" title="坐标拾取" v-if="!item.value.custom" v-html="svgConfig.qtEventWallLocation" @click="setPickingCoordiantes(item.value)"></div>
                    </div>
                    <div class="qetlItemDetail"> {{item.value.title}} </div>
                    <!-- <div class="qetlItemRankBar">
                        <div class="qetlItemRankItem" v-for="(ite,index) in 5" :key="index" :style="{background:ET.getRankItemBackgroundColor(item.value,index)}"></div>
                    </div> -->
                </div>
            </div>
        </RecycleScroller>
      
      <qtContextMenu
            :contextMenuList="contextMenuList"
            ref="qtContextMenu"
            @contextMenuItemClick="contextMenuItemClick"
        />
    </div>
</template>

<script>
  import { parseTime } from "@p/commonUtils.js"
  import svgConfig from '@p/svgConfig'
  import pluginsManager from "@p/js/manager";
  import { RecycleScroller } from "./vue-virtual-scroller.umd.js";
  import "./vue-virtual-scroller.css";

export default {
    name:'qtEventTopicList',
    props:["ET","currentClassItem"],
    components:{RecycleScroller},
    data(){
        return{
            svgConfig,
            // eventDataList:{},
            visibleItems:[],
            wallAutoScroll:true,
            isOnFocus:false,
            previousCount:0,

            //虚拟列表及滚动
            itemHeight: 80,
            maxDisplayLength:8,
            scrolling:false, // 正在滚动

            // 累计器
            accumulator: 0,
            // 滚动速度
            scrollSpeed: 0.2,
            //滚动速度 整数 做变速记录使用
            scrollSpeedInt: 1,
            treeClass: [],
        //整改todo
        //监听界面是否渲染 
        //界面没有渲染时 列表不要自动遍历计算 滚动条不要计算滚动

        nowStandPoint: null,

        contextMenuList: [
          [
            { name: "编辑事件" },
            { name: "删除事件" },
          ],
        ],
      }
    },
    created(){
        this.ET.on("eventTopicEventDataListChange",this.onEventTopicEventDataListChange)
        this.ET.on("eventTopicWallAutoScrollChange",e=>{ 
            this.wallAutoScroll = e; 
            if(this.wallAutoScroll){
                this.autoScroll()
            }else{
                this.closeScroll()
            }
        })
        this.ET.on("eventTopicClassTreeDataChange", (e) => {
            this.treeClass = e;
        });
        this.CC = pluginsManager.addClass({ CLASS:'countryColorAdmin'})
        this.CC.on("getNowStandpoint", (e) => { this.nowStandPoint = e; });
    },
    beforeDestroy(){
        this.ET.off(this.onEventTopicEventDataListChange)
        document.removeEventListener("keydown", this.keydownHandler);
        map.off("click",this.pickCoordinates)
    },
    mounted(){
        document.addEventListener("keydown", this.keydownHandler);
        this.ET.MU.sdkLoaded({callback:()=>{
            map.on("click",this.pickCoordinates)
            this.$nextTick(()=>{  this.autoScroll() })
        }})
    },
    methods:{
        onEventTopicEventDataListChange(e){
            // this.eventDataList = e;
            // this.$set(this.eventDataList,"forceUpdate",!this.eventDataList.forceUpdate)
            const currentClassEventDataList =this.getCurrentClassEventDataList(e)
            let visibleItems = currentClassEventDataList.map((value, index) => ({value, index }));


            if(!this.ET.isCustom(this.currentClassItem)){
                // 列表顶部添加元素保持视窗不变
                if(this.previousCount){
                    let addNums = visibleItems.length - this.previousCount
                    this.$nextTick(()=>{
                        let dom = this.$refs.qtEventTopicListContainer.$el;
                        const previousScrollTop = dom.scrollTop
                        if(addNums >0 && (previousScrollTop !== 0||this.isOnFocus)){
                            if(visibleItems.length > this.maxDisplayLength ){
                                const scrollHeight = visibleItems.length * this.itemHeight
                                if(dom.scrollTop >= scrollHeight / 2){
                                    addNums *=2
                                }
                            }
                            dom.scrollTop += this.itemHeight * addNums
                        }
                    })
                    
                }
            }

            this.previousCount = visibleItems.length
            if(visibleItems.length > this.maxDisplayLength){
                visibleItems = [...visibleItems,...visibleItems]
            } else{
                visibleItems = visibleItems
            }
            this.visibleItems= visibleItems.map(item=>{
                return{
                    ...item,
                    id:this.ET.U.uuid()
                }
            }).reverse()
        },
        keydownHandler(e) {
            if (e.altKey) {
              if (e.key === "=") {
                // 最快3
                if(this.scrollSpeedInt >= 20){
                  this.scrollSpeedInt = 20;
                  // this.scrollSpeed = 3;
                  return
                }
                this.scrollSpeedInt += 1;
              } else if (e.key === "-") {
                //最慢 0.08
                if(this.scrollSpeedInt <= 1){
                  this.scrollSpeedInt = 1
                  // this.scrollSpeed = 0.08;
                  return
                }
                this.scrollSpeedInt -= 1;
              }
              this.scrollSpeed = this.scrollSpeedInt/100;
            }
        },
        getCurrentClassEventDataList(eventDataList){
            let list=[]
            if(JSON.stringify(eventDataList)!=="{}"){
                if(this.ET.isCustom(this.currentClassItem)){
                    for(let key in eventDataList){//todo遍历整体代价有点大，改进方向监听push的item,但切换分类时还需整体便利一遍
                        if(eventDataList[key].class&&eventDataList[key].class===this.currentClassItem.id)list.push(eventDataList[key])
                    }
                }else{
                    for(let key in eventDataList){//todo遍历整体代价有点大，改进方向监听push的item,但切换分类时还需整体便利一遍
                        if(key!=="forceUpdate" && !eventDataList[key].custom) list.push(eventDataList[key])
                    }
                }
            }
            return list.sort((a,b)=>{return a.sort-b.sort});
        },
        getCircleColor(countryName,type){
            let colorItem = {lineColor:"#c9c9c9",backgroundColor:"#eff3f5"}
            if(!this.nowStandPoint) return colorItem[type]
            for(let camp of this.nowStandPoint.campVOS){
                for(let position of camp.positionVOS){
                    for(let country of position.rpositionCountryVOS){
                        if(country.tsDictCountry.name===countryName){
                            let derivedColor =  position.derivedColor;
                            if(typeof derivedColor === 'string'){
                                derivedColor=JSON.parse(derivedColor)
                            }
                            colorItem.lineColor=derivedColor[0].color
                            colorItem.backgroundColor=derivedColor[1].color +"33"//透明度0.2
                            return colorItem[type]
                        }
                    }
                }
            }
            return colorItem[type]
        },
        getCountryColor(countryName){
            const countryColor = this.ET.getCountryColor(countryName);
            return countryColor ? countryColor.color : "#000"
        },
        getClassName(item){
            if (item.custom){
                return this.treeClass.find(v=>v.id===item.class)?.name
            }
            return item.class
        },
        handleScroll() {
            // let scrollContainer = this.$refs.qtEventTopicListWrapper;
            // if(scrollContainer.scrollTop+scrollContainer.clientHeight >=scrollContainer.scrollHeight)  this.ET.getHistoryEventDataList()
            // this.scrollTop = this.$refs.qtEventTopicListWrapper.scrollTop;
            // if(this.scrollTop > 0)  this.ET.getHistoryEventDataList()
        },
        pickerOver(){
            this.isOnFocus = true
            this.closeScroll()
        },
        pickerOut(){
            this.isOnFocus = false
            this.autoScroll()
        },
        autoScroll(){
            if (this.anmationId) {
                cancelAnimationFrame(this.anmationId);
            }
            // 自定义事件不滚动
            if(this.ET.isCustom(this.currentClassItem)) return
            if(this.wallAutoScroll){
                this.scrolling = true;
                this.scollAnimation();
            }

        },
        scollAnimation(tempTime) {
            // 大于8个才滚动
            // if (this.visibleItems.length > this.maxDisplayLength) {

            const container = this.$refs.qtEventTopicListContainer.$el;
            if (!container) return;
            let scrollTop = container.scrollTop;
            const scrollHeight = this.visibleItems.length * this.itemHeight//container.scrollHeight;
            //   const clientHeight = container.clientHeight;

            this.accumulator += this.scrollSpeed;
            if (this.accumulator >= 1) {
                // scrollTop -= 1;
                scrollTop -= (1*this.scrollSpeedInt);
                this.accumulator = 0;
            }

            if (scrollTop <= 0) {
              container.scrollTop = scrollHeight / 2;
            } else {
              container.scrollTop = scrollTop;
            }
        
            this.anmationId = requestAnimationFrame(this.scollAnimation);
            // }
        },
        closeScroll(){
            if(this.scrolling){
                this.scrolling = false
                const container = this.$refs.qtEventTopicListContainer.$el;
                container.scrollTop = 0;
                // this.accumulator = 0
                if (this.anmationId) {
                    cancelAnimationFrame(this.anmationId);
                }
            }
        },
        getImg(type) {
            if (!type) return ""
            let itemSvg
            for(let i in PlotDict){
                if(PlotDict[i].name === type){
                    itemSvg = PlotDict[i].html.replace('<%=width%>px','inherit').replace('<%=height%>px','inherit')
                    break
                }
            }
            if (itemSvg) {
                return itemSvg
            } else {
                return ""
            } 
        },
        dateFormat(val){
            return parseTime(val,'{y}.{m}.{d} {h}:{i}')
        },
        locateBigPopup(item){
            this.ET.clickAddBigPopup(item)
            this.ET.locate(item)
            
        },
        locatePopup(item){
            this.ET.clickAddPopup(item)
            this.ET.locate(item)
        },
        addAnimation(item){
            const objectId = this.ET.eventObjList[item.dataSource][item.id].id
            if(!objectId) return
            if(Array.isArray(objectId) && objectId.length) objectId = objectId[0]
            this.ET.locate(item)
            this.ET.addAnimation(objectId,item)
        },
        setPickingCoordiantes(item){
             // 设置为正在拾取坐标
            this.isPickingCoordiantes = true;

             // 获得当前正在拾取坐标的事件id
            this.currentPinkingEventId = item.id;
        },
        pickCoordinates(e){
            // 如果没有点击过拾取坐标
            if (!this.isPickingCoordiantes || !this.currentPinkingEventId) {
              return
            }
            const { lng, lat } = e.lngLat;
            const params ={event_id: this.currentPinkingEventId, info:{longitude:lng, latitude:lat} }
            this.ET.updateEventLocation(params).then(res=>{
                if(res.data.status === 1){
                    this.$message.success("更新坐标成功");
                    const data = this.ET.eventDataList[res.data.data.event_id] //this.visibleItems.find(v=>v.value.id === res.data.data.event_id)
                    if(data && res.data.data && res.data.data.info){
                        data.location_longitude = res.data.data.info.longitude
                        data.location_latitude =res.data.data.info.latitude
                        this.ET.updateEventObj(data)
                    }
                }
            })
            // this.$emit('updateCoordinates', { eventId: this.currentPinkingEventId, lng, lat });


            // 设置回初始状态，如果没有点击过“坐标拾取”，点击地图不会拾取坐标
            this.isPickingCoordiantes = false;
            this.currentPinkingEventId = null;
        },
        itemContextmenu(e,item){
            if(!this.ET.isCustom(this.currentClassItem)) return
            this.$refs.qtContextMenu.itemContextmenu(e, item);
        },
        contextMenuItemClick(item,contextMenu){
            switch (item.name) {
                case "编辑事件":
                    // this.$emit("curEventChange",contextMenu.item?.value)
                    this.ET.changeEventItem(contextMenu.item?.value)
                    this.ET.openDialog("eventEdit")
                    break;
                case "删除事件":
                    this.$confirm(`您确定删除该事件吗?`, "提示", {
                        confirmButtonText: "确定",
                        cancelButtonText: "取消",
                        type: "warning",
                    }).then(async() => {
                        const id = contextMenu.item?.value?.id
                        const classId = contextMenu.item?.value?.class
                        await this.ET.delCustomEvents({id})
                        await this.ET.refreshCustomEvents(classId)
                        this.$message.success("删除成功")
                    })
                    break
            }
        }
    }
  }
</script>
// <style lang="scss">
//     .vue-recycle-scroller__item-wrapper{
//         position: relative;
//         .vue-recycle-scroller__item-view:last-child{
//             .qtEventTopicListItemLine{
//                 display: none !important;
//             }
//         }
//     }
// </style>
<style lang="scss" scoped>
.qtEventTopicListWrapper{
    // padding-left: 58px;
    padding-right: 10px;
    box-sizing: border-box;
    height: 100%;
    .qtEventTopicListContainer{
        position: relative;
        width: 100%;
        overflow: auto;
        height: 100%;
        // display: flex;
        // flex-direction: column;
        .qtEventTopicListItem{
            width: calc(100% - 70px);
            height: 70px;
            position: relative;
            display: flex;
            align-items: center;
            box-shadow:0px 0px 4px 1px #c7c7c7;
            border-radius: 4px;
            background: linear-gradient(to bottom,#F1F4F6,#E3EAEE);
            margin-top: 10px;
            margin-left: 60px;
            .qtEventTopicListItemLine{
                display: inline-block;
                position: absolute;
                top: 40px;
                left: -32px;
                width: 2px;
                height: 40px;
                background-color: #c9c9c9;
                z-index: 1;
            }
            .qtEventTopicListItemNumberCircle{
                position: absolute;
                left: -52px;
                top: 0;
                display: inline-block;
                width: 40px;
                height: 40px;
                line-height: 40px;
                text-align: center;
                border-radius: 50%;
                background-color: #eff3f5;
                box-shadow:0px 0px 4px 1px #c7c7c7;
                font-family: asd;
                z-index: 2;
            }
            .qtEventTopicListItemContent{
                width: 100%;
                display: flex;
                flex-direction: column;
                padding: 8px;
                grid-gap: 8px;
                box-sizing: border-box;
                .qetlItemHeader{
                    display: grid;
                    grid-template-columns: auto 1fr auto auto auto auto;
                    grid-gap: 6px;
                    align-items: center;
                    .qetlItemFlag{
                        border: 1px solid #000000;
                        height: 17px;
                        width: 25px;
                        svg{
                            width: 100%;
                            height: 100%;
                        }

                    }
                    .qetlItemDate{
                        color: #fff;
                        font-size: 12px;
                        >span{
                            padding: 2px 5px;
                            border-radius: 4px;
                        }
                    }
                    .qetlItemBtn{
                        cursor: pointer;
                        width: 20px;
                        height: 20px;
                    }
                }
                .qetlItemDetail{
                    font-size: 18px;
                    /* font-family: 'FZDH',sans-serif; */
                    font-family: "黑体";
                    font-weight: 800;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
                .qetlItemRankBar{
                    display: flex;
                    grid-gap: 6px;
                    .qetlItemRankItem{
                        width: 14px;
                        height: 8px;
                    }
                }
                &::after{
                    content: "";
                    position: absolute;
                    left: -9px;
                    top: 23px;
                    transform: translateY(-50%);
                    width: 0;
                    height: 0;
                    border-top: 10px solid transparent;
                    border-bottom: 10px solid transparent;
                    border-right: 10px solid #eef2f4;
                }
                &::before{
                    content: "";
                    position: absolute;
                    left: -10px;
                    top: 23px;
                    transform: translateY(-50%);
                    width: 0;
                    height: 0;
                    border-top: 10px solid transparent;
                    border-bottom: 10px solid transparent;
                    border-right: 10px solid #b8c0c5;
                }
            
               
            }
        }
    }
}

</style>