
import { animationEditPlay } from "../animationEditPlay/animationEditPlay"
import { Message, Loading } from 'element-ui'
class replayEdit extends animationEditPlay{
  constructor({ QP }){
    super({ QP })
    this.rtti = 'replayEdit'
    this.emitConfig.selectReplayNodeChange = "selectReplayNode"
    this.emitConfig.sectionItem = 'sectionItem'
    this.emitConfig.timeLineShowIds = "showIds";
    this.emitConfig.setParentQtMenuTabsEmit = "key"; //此处传值只做站位使用，值无意义
    this.emitConfig.getPlotParams = "plotObj";
  
    this.sectionItem = null;
    // 选中的专题复盘节点
    this.selectReplayNode = null
    // 当前的章节map
    this.sectionMap = new Map();
    // 时间轴对应的IDS
    this.showIds = [];
    // 对应的标号id和style
    this.plotObj = null;
    // 复盘-事件墙数据列表 chapterId:list
    this.replayEventMap = new Map()
    //是否是复盘
    this.AP.isReplay = true;

    //loading对象
    this.loadingInstance = null;
    // 标号参数
    this.plotParams = null;
  }

    // 刷新场景内的章节列表
    async refreshOutList(){
      if(!this.infoId){
        await  this.initInfoId()
      }
      await this.H.getAllActionTreeListByInfoId(this.infoId).then(res => {
          let lastEndTime = 0
          for (let i = 0; i < res.length; i++) {
            const item = res[i];
            const length = item.endTime - item.startTime
            item.startTime = lastEndTime
            if (item.props.replayTime) {
              item.endTime = item.startTime + item.props.replayTime
            } else {
              item.endTime = item.startTime + length
            }
            lastEndTime = item.endTime
          }
          this.outList = res
          this.changeAnimationData(this.outList)
          this.emit('refreshOutList')
      })

      let items = this.outList;
      for(let i = 0; i < items.length; i++){
        let item = items[i];
        if(item.ext_obj){
            for(let k = 0; k < item.ext_obj.length; k++){
                let extObj = item.ext_obj[k];
                let params = {
                    "info_id": this.infoId,
                    "chapter_id":item.id,
                    "obj_id":extObj.id,
                    "start_time": item.props.historyStartTime || null,
                    "end_time": item.props.historyEndTime || null
                }
                if(extObj.extInfo){
                    params.extObj = extObj.extInfo;
                }
                this.sectionItem = params;
                this.sectionMap.set(params.obj_id, item);
                this.emit('sectionItem');
            }
        }
      }
    }

  async setSectionData(data) {
        let objId = data.objId;
        let items = data.items;
        let type = data.type;
        
        if (type === 'replayBQ') {
          let length = items && items.review_obj ? items.review_obj.length : 0
          this.loadingInstance = Loading.service({fullscreen: true, lock: true, text: '数据加载中，请稍后...', background: 'rgba(12, 3, 3, 0.7)', spinner: 'el-icon-loading'})
            let params = {
                data:{
                    "sp_code":[]
                }
            }
            let plotCodes = [];
            let reviewItems = items.review_obj;
            reviewItems.forEach(item=>{
                if(item.plot_code){
                    plotCodes.push(item.plot_code)
                }
            })
            // 通过请求一次性获取兵棋需要的标号数据
            params.data['sp_code'] = plotCodes;
            await this.H.getPlotObjByCode(params).then(res=>{
                let plotItems = res;
                plotItems.forEach(plot =>{
                    mapSDK.setPlotDictData(`10:${plot['code']}`,plot);
                })
            })
            if(!this.AP.sectionDataMap.get(objId)){
                let sectionData = {
                    baseData: items,
                    mapData: new Map()
                }
                this.AP.sectionDataMap.set(objId, sectionData);
                this.createBQData(objId, reviewItems ,length);
                let currentSection = this.sectionMap.get(objId);
                if(currentSection){
                    this.createTimeLineData(objId, items.log, currentSection);
                }
                
            }else{
                this.loadingInstance.close();
            }
        } else if (type === "replayEvent") {
          this.replayEventMap.set(data.chapterId,data.items)
        }
        
    }

    // 构建时间轴数据
    createTimeLineData(objId, list, item){
        const worker = new Worker("worker.js");
        let speed = item.props.replaySpeed;
        let params = {
            type: 'createTimeLine',
            data:{list, item, speed}
        }
        worker.postMessage(params);
        worker.onmessage = (e)=>{
           let baseData = this.AP.sectionDataMap.get(objId).baseData;
           baseData.log = e.data;
        }
    }
    // 构建兵棋相关数据
    createBQData(objId, list){
        const worker = new Worker('worker.js') // 创建worker
        let params = {
            type: "createFeature",
            data:{objId, list}
        }
        this.loadingInstance.close();
        worker.postMessage(params)
        worker.onmessage = (e)=>{
            const {style, id, name, plotCode, itemData} = e.data;
            // 获取当前标号的样式数据,如果存在，就设置成标号的默认大小
            let currentPlot = window.PlotDict[`10:${plotCode}`];
            if(currentPlot){
                style.styles[0].options.width = currentPlot.width;
                style.styles[0].options.height = currentPlot.height;
            }else{
                console.log(`${plotCode}不存在！`);
                return;
            }
            this.plotParams = {
                style: style,
                name: name,
                id: id,
                plotCode: plotCode,
                objId: objId
            };
            this.plotObj = {id, style, itemData};
            this.emit('getPlotParams');
           
        }
    }


    createPlotFeature(params){
        const {style, id, name, plotCode, objId} = this.plotParams;
        let poltStyle =params && params.style ? params.style : style;
        let feature = new QTMap.QTMapObject(mapSDK,poltStyle);
        feature.attributes.id = id;
        feature.attributes.name = name;
        feature.attributes.plotVerCode = `10:${plotCode}`
        feature.attributes.visible = true;
        feature.attributes.isReplay = true;
        feature.geometryImmutable = true;
        feature.visible = false;
        if(params && params.min && params.max){
            feature.minzoom = params.min;
            feature.maxzoom = params.max;
        }
        feature.addToMap();
        let sectionData = this.AP.sectionDataMap.get(objId);
        if(sectionData){
            sectionData.mapData.set(id, feature);
            // if(sectionData.mapData.size === length){
            //     this.loadingInstance.close();
            // }
        }
    }

    // 刷新选中的章节信息
    refreshChapter(){
      this.H.getChapterInfo(this.infoId).then(res => {
          if (res.props.replayTime) {
            res.endTime = res.startTime + res.props.replayTime
          }
          this.setSelectChapter(res)
      })
      this.insertAnimationItem = null
    }
    async initInfoId(){
      try{
        let {data:{result}} = await this.H.getInfoId()
        this.infoId = result.id || ''
      }catch(err){

      }
    }
    getInfoId(){
      return this.infoId;
    }

    setSelectReplayTopic(node) {
      this.selectReplayNode = node
      this.emit('selectReplayNodeChange')
    }

    // 甘特图标号点击
    editLinePlotItemClick(event, item, bv) {
      if (item.props.plotType === 'review') {
        this.setSelectReplayTopic(item)
      } else {
        this.setSelectReplayTopic(null)
      }
      super.editLinePlotItemClick(event, item, bv)
    }

    // 章节内标号节点点击
    inListItemClick(event, item) {
      if (item.props.plotType === 'review') {
        this.setSelectReplayTopic(item)
      } else {
        this.setSelectReplayTopic(null)
      }
      super.inListItemClick(event, item)
    }
  
    // 添加动画到分支
   saveAnimation(actionType, actionData) {
      if (this.selectPlot) {
        super.saveAnimation(actionType, actionData)
        return
      }

      if (this.selectReplayNode) {
        let plotTreeId
        if (this.selectReplayNode.props.plotTreeId) plotTreeId = this.selectReplayNode.props.plotTreeId
        else if(this.selectReplayNode.props.qtPlotManageTreeId) plotTreeId = this.selectReplayNode.props. qtPlotManageTreeId
        let submitParam = {
          "animation": {
            ...actionData,
            playControl:4, //从设定时间开始开始
            startTime:this.ATM.time, //复盘动画从当前演播时刻开始
            "type": actionType,
            targetObjectId: this.selectReplayNode.props.targetObjectId,
            "chapterId": this.chapterId,
            plotTreeId
          },
          "infoId": this.infoId,
          "targetName": this.selectReplayNode.name,
          // "country": plotAttributes&&plotAttributes.country,
          targetObjectId: this.selectReplayNode.props.targetObjectId,
          plotTreeId,
          plotType:"review"
        }
        this.H.addAnimation(submitParam).then(res=>{
          this.refreshChapter()
          this.getCommonActionList()
        })
      }
    }

    // 在甘特图上创建一个兵棋事件动作
    createBQAction(item, ids, time){
        // console.log('item=================',item, ids,time)
        let params = {
            obj_id: item.props.id,
            info_id: item.props.infoId,
            chapter_id: this.chapterId,
            start_time: time,
            lapsed_time: 0,
            info:{type: 'replayBQ', showIds:ids}
        }
        this.H.insertEvent({data: params}).then(()=>{
            Message.success('设置兵棋数据成功')
            this.refreshChapter();
        })
    }
  
    // 在甘特图上创建一个事件动作 记录当前地图上显示的大标牌内容，默认显示30秒
    createEventAction(item,time) {
      const {bigPopupObj,smallPopupObjList} = this.METHODPASSAGE("eventTopic", "getSnapShoot")
      if(!bigPopupObj && !smallPopupObjList.length) return Message.warning("请先点击展示标牌！")
      const params = {
        obj_id: item.props.id,
        info_id: item.props.infoId,
        chapter_id: this.chapterId,
        start_time: time,
        lapsed_time: 30000,
        info: { type:"event", bigPopupObj, smallPopupObjList }
      }
      const isOverlap = this.isEventOverlap(params, item.events)
      if (isOverlap) {
        // 持续时间 = 下一事件开始时间 - 当前事件开始时间
        const list = item.events.sort((a, b) => a.start_time - b.start_time)
        let nextEvent 
        for (let i = 0; i < list.length; i++) {
          const event = list[i];
          if (event.start_time > time) {
            nextEvent = event
            break
          }
        }
        if (nextEvent) {
          params.lapsed_time = nextEvent.start_time - time
        }
      }
      this.H.insertEvent({ data: params }).then(() => {
        this.refreshChapter()
      })
    }
  
  
    // 修改事件标牌
    updateEventAction(item) {
      this.H.updateEvent({ data: item }).then(() => {
        this.refreshChapter()
      })
    }
  
    // 删除事件标牌
    deleteEventAction(item) {
      this.H.deleteEvent({ data: item }).then(() => {
        this.refreshChapter()
      })
    }

    // 判断事件是否交叉重叠
    isEventOverlap(item, list) {
    if (!list || !Array.isArray(list)) return false
      return list.some(e => e.id!==item.id && (item.start_time + item.lapsed_time > e.start_time && item.start_time < e.start_time + e.lapsed_time))
    }
   
    //双击进入章节后，只显示选中的图表
    showSelectEcharts(item){
      //1、获取选中了哪些图表
      let studioShowProperties =  item.props?.studioShowProperties || item?.studioShowProperties 
      if(!studioShowProperties) return
      let echartIds =  []
      JSON.parse(studioShowProperties).forEach(element => {
        element.dataType === 'statisticalChart' && echartIds.push(element.id)
      });
      // let juStatisticalChart = this.JU.scene.getBindListBySource('statisticalChart').filter(it=>echartIds.includes(it.id));
      // this.METHODPASSAGE('statisticalChartThemes', 'refreshPlotByList', juStatisticalChart);
      this.echartEyesControl(echartIds);
    }

    //图表显隐控制左侧树眼睛状态
    echartEyesControl(echartIds = []){ 
      //获取所有未展示的图表 
      let hideEchartIds = this.JU.scene.getBindListBySource('statisticalChart').reduce((pre,cur)=>{
        if(!echartIds.includes(cur.id)) pre.push(cur.id)
        return pre
      },[])
      
      this.METHODPASSAGE("plotManage", "changeTreeNodeShowIds", echartIds,true,false,true)
      this.METHODPASSAGE("plotManage", "changeTreeNodeShowIds", hideEchartIds,false)

      this.METHODPASSAGE("plotManage", "refreshTreeDataPlot")
      this.METHODPASSAGE("plotManage:PMT", "refreshTreeDataPlotsByBindInfo")

    }
    // 显示兵棋数据
    showBQData(objId){
        let sectionData = this.AP.sectionDataMap.get(objId);
        if(sectionData){
            let mapData = sectionData.mapData;
            let features = [...mapData.values()];
            features.forEach(feature=>feature.addToMap());
        }
        
    }

    // 隐藏兵棋数据
    hideBQData(objId){
        let sectionData = this.AP.sectionDataMap.get(objId);
        if(sectionData){
            let mapData = sectionData.mapData;
            let features = [...mapData.values()];
            features.forEach(feature=>feature.remove());
        }
    }

    // 获取地图数据
    getSectionData(objId){
        let sectionData = this.AP.sectionDataMap.get(objId);
        if(sectionData){
            return sectionData.mapData;
        }
        return null;
    }

    // 设置兵棋数据的隐藏操作
    setBQDataHide(ids, objId){
        let sectionData = this.AP.sectionDataMap.get(objId);
        if(sectionData){
            let mapData = sectionData.mapData;
           this._setMapObjectVisible(ids, false, mapData)
        }
    }

    // 设置兵棋数据的显示操作
    setBQDataVisible(ids, objId){
        let sectionData = this.AP.sectionDataMap.get(objId);
        if(sectionData){
            let mapData = sectionData.mapData;
            let features = [...mapData.values()];
            let objectMap = mapSDK._objectMap;
            features.forEach(feature =>{
                let id = feature.attributes.id;
                if(ids.includes(id)){
                    feature.visible = true;
                    feature.attributes.visible = true;
                }else{
                    feature.attributes.visible = false;
                    if(objectMap[feature.id]){
                        feature.remove();
                    }
                    
                }
            })
            // this._setMapObjectVisible(ids, true, mapData)
        }
    }

    _setMapObjectVisible(ids, visible, features){
        let objectMap = mapSDK._objectMap;
        for(let i = 0; i < ids.length; i++){
            let id = ids[i];
            let feature = features.get(id);
            if(feature && objectMap[feature.id]){
                feature.visible = visible;
                feature.attributes.visible = visible;
            }
        }
    }

    // 时间轴对应的显示ID
    setShowIds(ids){
        this.showIds = ids;
        this.emit("timeLineShowIds");
    }
    // 设置事件墙面板数据为章节对应的复盘数据
    setEventPanelData(item) {
      this.METHODPASSAGE("eventTopic", "changeClassRootItem", { class_id: "replayEventData", id: "1", name:"态势复盘"})
      this.METHODPASSAGE("eventTopic", "clear", "replayEventData")
      this.METHODPASSAGE("eventTopic", "clearEventData", "replayEventData")
      const data = this.replayEventMap.get(item.id)
      if (data) {
        this.METHODPASSAGE("eventTopic", "setData", data, "replayEventData")
      }
    }
    
    // 计算章节播放时长
    calculatePlayTime(chapter) {
      if(chapter.startTime === undefined) return
      // chapter.speeds = [{ id: 1, time: 20000, speed: 2 }, { id: 2, time: 30000, speed: 2 }]
      
      const duration = chapter.endTime - chapter.startTime
      if (!chapter.speeds || !chapter.speeds.length) {
        return this.getTimeStr(duration)
      }
      
      let totalTime = 0
      const list = JSON.parse(JSON.stringify(chapter.speeds)).sort((a, b) => a.time - b.time)
      for (let i = 0; i < list.length; i++) {
        const element = list[i];
        if (i === 0) {
          totalTime += element.time
        } else {
          const lastElement = list[i - 1]
          totalTime += (element.time - lastElement.time) / lastElement.speed
        }
      }
      const lastElement = list[list.length - 1]
      totalTime += (duration - lastElement.time) / lastElement.speed
      return this.getTimeStr(totalTime)
    }
    
    //当场景切换时，更新态势演播 tab 至第一个选项
    setParentQtMenuTabs(){
      this.infoId = '';
      this.emit('setParentQtMenuTabsEmit')
    }

}


export {
    replayEdit
}