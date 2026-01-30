import { uiBase } from '@p/js/class/ui/ui.js'
import { cameraSwitchModeList,cameraSwitchMoveList,actionPopupConfig} from '@pd/animation/qtPlotAnimationEditPlay/js/config/enum'

class animationPlay extends uiBase{
    constructor({ QP, parent }){
        super({ QP })
        this.rtti = 'animationPlay'
        this.P = parent
        this.ATM = parent.ATM
        this.AMSC = parent.AMSC
        this.AAPM = parent.AAPM
        this.AAPM1 = parent.AAPM1
        this.EPM = parent.EPM
        this.P.on('timeChange', time => {
            this.onTimeChange(time)
        })
        this.P.on('changeAnimationData', (data) => {
            if (this.isPlay) {
                this.readyData(data) 
                this.readyPlay()
            }  
        })
        this.animationDataMap = new Map();
        this.animationData = []
        this.subtitleData = []
        this.cameraData = []
        this.audioData = []
        this.audioData1 = []
        this.eventData = []
        this.speedData = []
        this.isPlay = false//演播状态 true 播放 false 终止
        this.cameraPlayStatus = true
        this.subtitlePlayStatus = true;
        this.audioPlayStatus = true
        this.audio1PlayStatus = true
        this.isLoop = false;
        //态势图显隐
        this.plotMapIdsData = []
        this.playChapter = null
        this.treeNodeShowIds = []//记录的初始显隐状态
        this.readyAnimationData = {}
        this.playOption = {}
        this.replayData = null;    
        //是否是复盘
        this.isReplay = false;
        // 章节数据Map
        this.sectionDataMap = new Map();    
        this.echartsPlayData = [];
        // 图表演播时，记录初始化演播数据
        this.initAnimationDataPlayData = '';
    
        //记录下被执行过的echart表数据
        this.treeNodeShowEchartIds = [];
        // jeecg statisticalChart 数据
        this.juStatisticalChart = []
        // 记录上一次传入的时间
        this.lastTime = 0;

        //记录下被执行过的 数据/体系 数据
        this.treeNodeShowSurveyingGeographyIds = [];
        // 数据体系数据
        this.surveyingGeography = []

        //演播章节索引 演播切换章节时用于清空上一章节的数据
        this.zjIdex = 0;
        //当前演播章节的AnimationData
        this.currentChapterAnimation = null;
        //上一页查找的索引
        this.pageUpIndex = undefined;
        //上一页查找倒计时标识
        this.pageUpTimer = null;
        //记录pageUp键 第几次按 一秒后 还原状态；
        this.pageUpKeyDownTime = false;
    }
 
    dealCameraData(data,startTime) {
        if (!data || !Array.isArray(data)) return []
        if(startTime) data=data.map(ite => {
            ite.startTime += startTime
            return ite
        })
        let cameraAnimationList= []
        for(let i=0;i<data.length;i++){
            let endPosition=JSON.parse(data[i].cameraView);
            if (endPosition.earth === false){
            }else{
                endPosition.center={
                    lng:endPosition.center[0],
                    lat:endPosition.center[1]
                }
            }
            let rtti=cameraSwitchModeList.find(item=>item.value===data[i].cameraSwitch).rtti
            let startTime=i>0?data[i-1].startTime+data[i-1].animationDuration:data[i].startTime
            let obj={
                rtti:rtti,
                startTime:rtti==='QT2DCameraAnimationJump'?data[i].startTime:startTime,
                endTime:data[i].startTime,
                endPosition: endPosition,
                mapData: data[i].mapData,
                switchSmooth:data[i].switchSmooth
            }
            cameraAnimationList.push(obj)
            if(data[i].cameraMovement&&data[i].animationDuration>0){
                let rtti=cameraSwitchMoveList.find(item=>item.value===data[i].cameraMovement).rtti
                let obj={
                    rtti:rtti,
                    startTime:data[i].startTime,
                    endTime:data[i].startTime+data[i].animationDuration,
                    objId:data[i].movementCorrelation?data[i].movementCorrelation:null
                }
                if(rtti==="QT2DCameraAnimationRotate") obj.rotations=data[i].spinningSpeed
                cameraAnimationList.push(obj)
            }
        }
        return cameraAnimationList;
    }

    dealSubtitleData(data,startTime) {
        if (!data || !Array.isArray(data)) return []
        if(startTime) data=data.map(ite => {
            ite.startTime += startTime
            ite.endTime += startTime
            return ite
        })
        return data
    }

    dealAudioData(data,startTime) {
        if (!data || !Array.isArray(data)) return []
        if(startTime) data=data.map(ite => {
            ite.startTime += startTime
            return ite
        })
        return data
    }

    dealEventData(data, startTime) {
        if (!data || !Array.isArray(data)) return []
        data = data.filter(ite => ite.info?.type === "event").map(ite => {
            ite.startTime = startTime ? ite.start_time + startTime : ite.start_time
            ite.endTime = ite.startTime + ite.lapsed_time
            return ite
        })
        return data
    }

    dealSpeedData(data, startTime) {
        if (!data || !Array.isArray(data)) return []
        if (startTime) data = data.map(ite => {
            ite.time += startTime
            return ite
        })
        return data.sort((a, b) => {return a.time - b.time})
    }

    dealAnimationData(data,startTime) {// type 4章节 6分支 2动画
        if (!data || !Array.isArray(data)) return []
        data = data.map(item => {
            if (item.type === 2) {
                let delayTime = Number(item.props.delay)
                item.startTime = item.startTime+startTime+delayTime
                item.props.startTime = item.props.startTime + startTime + delayTime
                actionPopupConfig[item.props.type].forEach(ite => {//checkKey 为false 时 统一置null
                    if (ite.checkKey && !item.props[ite.checkKey]) item.props[ite.key] = null
                })
                // 路径动画选择标绘对象模式时 更新一下坐标
                if (item.props.type === "move" && item.props.moveModel === "obj") {
                    const obj = this.MS.getObjFromMapById(item.props.blastObjId)
                    if (obj) {
                        const controlPoints = JSON.stringify(obj.controlPoints)
                        const coordinates = JSON.stringify(obj.geometry.coordinates) 
                        if (controlPoints && controlPoints !== item.props.lineControlPoints) {
                            item.props.lineControlPoints = controlPoints
                        }
                        if (coordinates && coordinates !== item.props.line) {
                            item.props.line = controlPoints
                        }
                    }
                }
            }
            if (item.children && item.children.length) {
                this.dealAnimationData(item.children,item.type===4?item.startTime:startTime)
            }
            return item
        })
        return data
    }

    dealPlotMapIdsData(studioShowProperties,chapterId,startTime, endTime) {
        let data = []
        if (studioShowProperties) {
            data.push({ startTime, endTime, plotMapIds: JSON.parse(studioShowProperties),chapterId })  
        } else {
            data.push({ startTime, endTime, plotMapIds: null,chapterId })  
        }
        return data
    }

    getHandleStartTimePoints(data) {
        let handleStartTimePoints = [];
        for (let i = 0; i < data.length; i++) {
            if (data[i].children && data[i].children.length > 0) {
                handleStartTimePoints = handleStartTimePoints.concat(this.getHandleStartTimePoints(data[i].children));
            }
            if (data[i].props.playControl === 0) {
                data[i].props.startTime && handleStartTimePoints.push(Number(data[i].props.startTime));
            }
            // 章节设置手动开始
            if (data[i].type === 4 && data[i].props.switchControl === 0) {
                data[i].startTime && handleStartTimePoints.push(Number(data[i].startTime));
            }
        }
        return handleStartTimePoints;
    }
    setData(dataName,data,isClear) {
        if (!Array.isArray(data)) return
        if (isClear) {
            this[dataName] = []
        }
        this[dataName].push(...data)
        if (dataName==='animationData') {
            this.ATM.setHandleStartTimePoints(this.getHandleStartTimePoints(this[dataName])) 
        }
    }

    clearData(isEmit) {
        let dataDict = ['animationData', 'subtitleData', 'cameraData', 'audioData', 'audioData1', 'plotMapIdsData',"eventData", "speedData"]
        let dataObj={}
        for (let key of dataDict) {
            this[key] = []
            dataObj[key] = []
        }
        this.ATM.setHandleStartTimePoints([])
        if(isEmit)this.changeReadyAnimationData(dataObj)
    }

    changeReadyAnimationData(data){
        this.readyAnimationData = data
        this.P.emit('readyAnimationData')
    }

    //改变演播状态
    changePlayStatus(val, data) {
        if (val) {
            if (!this.isPlay) {
                this.treeNodeShowIds = this.DATAPASSAGE('plotManage', 'controls').treeNodeShowIds;
                this.playQuickControlListener(true)
                this.isPlay = true;
                // this.createSnapshot()
                this.readyData(data)
                this.readyPlay()
            }
        } else {
            if (this.isPlay) {
                this.playQuickControlListener(false)
                this.isPlay = false
                this.playChapter = null
                this.currentChapterAnimation = null
                this.offPlay()
                this.clearData(true)
            }
        }
        this.P.emit('changeAnimationPlayStatus')
        this.delEchartPlayData();
    }

    readyData(data) {
        if (!data || !Array.isArray(data)) return
        data = JSON.parse(JSON.stringify(data))//深拷贝 不改变原数据
        this.clearData();
        let endTime = data[data.length - 1].endTime;
        // if(data[0].props.replayTime){
        //     endTime = data[0].props.replayTime;
        // }
        this.ATM.initTime(data[0].startTime, endTime);
        this.setData('animationData', this.dealAnimationData(data))
        // 复盘时，为animationData添加兵棋的打击动画
        this.addBQAnimation();
        for(let i = 0; i < this.animationData.length; i++){
            let animationItem = this.animationData[i];
            this.animationDataMap.set(animationItem.id, animationItem);
            if(animationItem.ext_obj){
                for(let k = 0; k < animationItem.ext_obj.length; k++){
                    let extObj = animationItem.ext_obj[k];
                    if(extObj.extInfo && extObj.extInfo.dataType === 'replayBQData'){
                        animationItem.replayBQObjID = extObj.id;
                        break;
                    }
                }
            }
        }
        data.forEach(item => {
            this.setData('cameraData', this.dealCameraData(item.cameras,item.startTime))
            this.setData('subtitleData', this.dealSubtitleData(item.studioSubtitles,item.startTime))
            this.setData('audioData', this.dealAudioData(item.audioLists[0],item.startTime))
            this.setData('audioData1', this.dealAudioData(item.audioLists[1], item.startTime))   
            this.setData('plotMapIdsData', this.dealPlotMapIdsData(item.props.studioShowProperties, item.id, item.startTime, item.endTime))
            this.setData("eventData", this.dealEventData(item.events, item.startTime))
            this.setData("speedData",this.dealSpeedData(item.speeds,item.startTime))
        })
        this.changeReadyAnimationData({ 
            animationData: this.animationData, cameraData: this.cameraData, 
            subtitleData: this.subtitleData, audioData: this.audioData, 
            audioData1:this.audioData1, eventData:this.eventData, speedData: this.speedData
        })
        this.setInitAnimationDataPlayData();
    }

    readyPlay() {
        if (this.MS && this.MS.animationExtension && this.MS.animationExtension.createAnimation && this.MS.animationExtension.offAnimation) {
            try {
                this.MS.animationExtension.offAnimation();
                // this.recoverSnapshot();
                this.MS.animationExtension.createAnimation(this.animationData);
                if(!window.mbCamera) {
                    var mbCamera = new qtmap.QT2DCamera(this.MS)
                    window.mbCamera = mbCamera
                }
                window.mbCamera.initAnimationData(this.cameraData)
                const getUserStyleData = this.DATAPASSAGE("mapAdmin", "getUserStyleData")
                const mapStyleOption = this.DATAPASSAGE("mapAdmin", "allMapStyleList")
                this.AMSC.init(this.cameraData,getUserStyleData?.styleId,mapStyleOption)
                this.AAPM.init(this.audioData)
                this.AAPM1.init(this.audioData1)
                this.EPM.init(this.eventData)
                this.onTimeChange(this.ATM.nowTime)
            } catch (error) {
                console.error("动画报错")
            }
        } else {
            console.error("动画数据设置失败");
        }
    }

    addBQAnimation(){
        if (!this.isReplay) return;
        for(let i = 0; i < this.animationData.length; i++){
            let animationData = this.animationData[i];
            let startTime = animationData.props.historyStartTime ? new Date(animationData.props.historyStartTime).getTime() : null;
            let endTime = animationData.props.historyEndTime ? new Date(animationData.props.historyEndTime).getTime() : null
            if(animationData.ext_obj){
                for(let a = 0; a < animationData.ext_obj.length; a++){
                    let dataSpecial = animationData.ext_obj[a];
                    if(dataSpecial.targetName === '兵棋数据' || (dataSpecial.extInfo && dataSpecial.extInfo.dataType === 'replayBQData')){
                        let objId = dataSpecial.id;
                        if(this.sectionDataMap.has(objId)){
                            let params = {
                                objId: objId,
                                item: {
                                    props:{
                                        branchId: ""
                                    },
                                },
                                startTime: startTime,
                                endTime: endTime
                            }
                            this.createAnimationData(params, animationData)
                            break;
                        }
                    }
                }
            }
        }
    }
    createAnimationData(params, section){
        let mapData = this.sectionDataMap.get(params.objId).mapData;
        let animationItems = this.sectionDataMap.get(params.objId).baseData.animation;
        let branchId = params.item.props.branchId;
        let chpterId = section.id;
       for(let key in animationItems){
        let time = parseInt(key + "000");
        let playTime = (time - params.startTime) / section.props.replaySpeed;
        let animationList = animationItems[key];
        for(let i = 0; i < animationList.length; i++){
            let animationItem = animationList[i];
            if(animationItem.info){
                let endPos = [animationItem.info.x, animationItem.info.y];
                let toPlotId = animationItem.info.toPlotId ? animationItem.info.toPlotId : null;
                let toFeatureObj = mapData.get(toPlotId);
                let feature = mapData.get(animationItem.review_obj_id);
                if(feature && toFeatureObj){
                    let name = feature.attributes.name;
                    let animationParams = {
                        id: animationItem.id,
                        name: name,
                        branchId: branchId,
                        chpterId: chpterId,
                        blastObjId: toFeatureObj.id,
                        targetId: feature.id,
                        objId: params.objId,
                        startTime: playTime
                    }
                    let animationData = this.createBQAnimation(animationParams, endPos)
                    section.children[0].children.push(animationData)
                }
            }
        } 
       }
    }

    // 构建兵棋动画
 createBQAnimation(item, endPos){
    return {
        audioLists:null,
        audios: null,
        cameras: null,
        children: null,
        id: item.id,
        name: item.name,
        endTime: null,
        props:{
            actionSpeed: 1,
            actionSpeedChecked: true,
            animationDelay: 0,
            animationDuration: 10000,
            animationSize: 1,
            animationType: "attack",
            attackLineType: null,
            blastObjId: item.blastObjId,
            blastType: 4,
            branchId: item.branchId,
            chaperId: item.chpterId,
            delay:0,
            endPos: JSON.stringify(endPos),
            growthDuration: 5000,
            growthDurationChecked: true,
            id: item.id,
            lapsedTime: 10000,
            lineColor: "#ff0000",
            lineDashArray:"[1,0]",
            objId: item.objId,
            opacity: 1,
            orders: 4,
            playControl: 2,
            tailPosition: 1,
            startTime: item.startTime,
            tailSymbol: "10:001010300200",
            tailSymbolSize: 1,
            targetObjectId: item.targetId,
            type: 'attack'
        },
        startTime: item.startTime,
        studioSubtitles: null,
        type: 2
    }
}
    onTimeChange(e) {
        if(!this.isPlay) return
        // console.log('playTime',e)
        this.plotMapShowControl(e)
        if (this.MS && this.MS.animationExtension && this.MS.animationExtension.onAnimation ) {
            try {
                if(this.isReplay){
                    this.updateBQPosition(e)
                    this.echartsPlay(e);
                    this.EPM.setTime(e)
                }
                const speedObj = this.updateSpeed(e)
                this.MS.animationExtension.onAnimation(e, function (e) { });
                if (this.cameraPlayStatus) {
                    if (window.mbCamera) window.mbCamera.setAnimationTime(e)   
                    this.AMSC.setTime(e)
                }
                this.audioPlayStatus && this.ATM.playStatus === 'play' ? this.AAPM.setTime(e, (speedObj && speedObj.audio0) ? this.ATM.speed : 1) : this.AAPM.pause();
                this.audio1PlayStatus && this.ATM.playStatus === 'play' ? this.AAPM1.setTime(e, (speedObj && speedObj.audio1) ? this.ATM.speed : 1) : this.AAPM1.pause();
                //事件专题 
                let treeData = this.DATAPASSAGE("plotManage", "treeData")
                let eventItem = treeData.find(item => item.type === 8000)
                if (eventItem && eventItem.children && eventItem.children.find(ite=>ite.type===8001))  qtPluginsManager.refs.qtEventThemes.setTime(e)
            } catch (error) {
                console.error("监听动画报错!")
            }
        } else {
            console.error("更新动画时间失败")
        }
    }
    // 点击播放停的时候，删除兵棋数据
    clearBQData(){
        let currentSection = this.animationDataMap.get(this.playChapter.chapterId);
        if(currentSection){
            let objId = currentSection.replayBQObjID || null;
            if(objId){
                let logData = this.sectionDataMap.get(objId).baseData.log
                let features = this.sectionDataMap.get(objId).mapData;
                for(let key in logData){
                    let items = logData[key];
                    let currentMapData = mapSDK._objectMap;
                    for(let i = 0; i < items.length; i++){
                        let item = items[i];
                        let feature = features.get(item.review_obj_id);
                        let feature_id = feature._id;
                        if(currentMapData[feature_id]){
                            feature.visible = false;
                        }
                    }
                }
            }
        }
    }
    //根据时间轴更新兵棋数据的显隐状态
    updateBQPosition(e){
        if(e === 0 && this.lastTime === 0 ){
            return;
        }
        if(e === this.lastTime){
            return;
        }
        let currentSection = this.animationDataMap.get(this.playChapter.chapterId);
        if(currentSection){
            let objId = currentSection.replayBQObjID || null;
            let allEvents = currentSection.events;
            if(objId){
                let logData = this.sectionDataMap.get(objId).baseData.log
                let features = this.sectionDataMap.get(objId).mapData;
                for(let i = 0; i < allEvents.length; i++){
                    let event = allEvents[i];
                    if(event.info && event.info.type && event.info.type === "replayBQ"){
                        let startTime = event.startTime - 100;
                        let endTime = event.startTime + 1000;
                        let showIds = event.info.showIds;
                        if(startTime <= e && e <= endTime){
                            this.setBQEventVisible(showIds, features);
                            break;
                        }else{
                            // this.setBQEventVisible(null, features);
                        }
                    }
                }
                if(this.lastTime > e){
                    for(let key in logData){
                        if(parseFloat(key) <= this.lastTime && parseFloat(key) >= e){
                            let items = logData[key];
                            let currentMapData = mapSDK._objectMap;
                            for(let i = 0; i < items.length; i++){
                                let item = items[i];
                                let feature = features.get(item.review_obj_id);
                                let feature_id = feature._id;
                                if(currentMapData[feature_id]){
                                    feature.visible = false;
                                    
                                }
                            }
                        }
                    }
                }else{
                    if(e < currentSection.startTime){
                        return;
                    }
                    for(let key in logData){
                        if(parseFloat(key) >= this.lastTime && parseFloat(key) <= e){
                            let items = logData[key];
                            let currentMapData = mapSDK._objectMap;
                            // 根据设定的时间段的显示/隐藏数据进行展示
                            for(let i = 0; i < items.length; i++){
                                let item = items[i];
                                let feature = features.get(item.review_obj_id);
                                let feature_id = feature._id;
                                let rotation = item.rotation;
                                if(!currentMapData[feature_id]){
                                    if(rotation && feature.styleNodeManager.style2d.childNodes[0].rtti === 'QTSymbolStyle'){
                                        feature.styleNodeManager.style2d.childNodes[0].rotation = rotation;
                                    }
                                    feature.visible = true;
                                }else{
                                    feature.controlPoints = [item.x, item.y]
                                    if(rotation && feature.styleNodeManager.style2d.childNodes[0].rtti === 'QTSymbolStyle'){
                                        feature.styleNodeManager.style2d.childNodes[0].rotation = rotation;
                                    }
                                    feature.visible = true;
                                }
                            }
                            
                        }
                    }
                    
                }
                this.setShowIds(features);
            }
        }

        this.lastTime = e;
    }
    // 通过地图上图的元素，获取兵棋面板对应勾选的ID
    setShowIds(mapItems){
        let features = [...mapItems.values()];
        let showIds = [];
        let objectMap = mapSDK._objectMap;
        features.forEach(feature =>{
            if(objectMap[feature.id]){
                showIds.push(feature.attributes.id);
            }
        })
        this.P.setShowIds(showIds);
    }

    setBQEventVisible(ids, features){
        // let objectMap = mapSDK._objectMap;
        if(ids){
            let mapFeatures = [...features.values()];
            mapFeatures.forEach(feature =>{
                let id = feature.attributes.id;
                if(ids.includes(id)){
                    feature.visible = true;
                }else{
                    feature.visible = false;
                }
            })
        }else{
            let mapFeatures = [...features.values()];
            mapFeatures.forEach(feature =>{
                if(objectMap[feature.id]){
                    feature.visible = true;
                }
            })
        }
    }

    setInitAnimationDataPlayData(){
      // 获取要展示的图表的id
      let echartIds = [];
        this.plotMapIdsData.forEach(item=>{
          item?.plotMapIds?.forEach(it=>{
            ["surveyingGeography",'statisticalChart',"theMaticlayer"].includes(it.dataType)  && echartIds.push(it.id)
          })
        })
        //要播放动画的图表id
        let animationEchartIds = [];
        //记录每一个动画的id,用于去重
        let animationIds = [];
        this.animationData.forEach((it,index)=>{
         
          it.children.forEach(item=>{
            this.echartsPlayData[index] = {
              data:[],
              startTime:it.startTime,
              endTime:it.endTime,
              //一直要播放的图表id
              awaysEchartIds:[],
              //只有结束，没有开始的动画,从开始播放一直显示，到某个时间点消失
              onlyEndtimeIds:[],
            };
            if(item.props.plotType === "review"){
              //把所有的动画都当作为 一直要演播的动画
              this.plotMapIdsData[index]?.plotMapIds?.forEach(it=>{
                if(["surveyingGeography",'statisticalChart',"theMaticlayer"].includes(it.dataType)) this.echartsPlayData[index].awaysEchartIds.push(String( it.id))
              })
              //看哪个动画不是以 show & hide 成对出现的
              let showAndHideArr = {};
              //先给it.children 做排序 startTime 时间正序
              item.children.sort((b,c)=>b.startTime-c.startTime).forEach((ele,indx)=>{
                if(echartIds.includes(ele.props.targetObjectId)){
                  !animationEchartIds.includes(ele.props.targetObjectId) && animationEchartIds.push(ele.props.targetObjectId)
                  if(!animationIds.includes(ele.id)){
                    //去除 在一直要演播的动画中有动画的
                    this.echartsPlayData[index].awaysEchartIds = this.echartsPlayData[index].awaysEchartIds.filter(it=>it !== ele.props.targetObjectId)
                    this.echartsPlayData[index].data.push(ele);
                    animationIds.push(ele.id)
                    if(!showAndHideArr[ele.props.targetObjectId])  showAndHideArr[ele.props.targetObjectId] = []
                    showAndHideArr[ele.props.targetObjectId].push(ele.props.type)
                  }
                }
              })
              //处理只有结束动作，没有开始动作的动画
              Object.keys(showAndHideArr).forEach(it=>{
                if(showAndHideArr[it].length === 1 && showAndHideArr[it][0] === 'hide') {
                  let onlyEndObj =  item.children.find(item=>item.props.targetObjectId === it)
                  onlyEndObj && this.echartsPlayData[index].onlyEndtimeIds.push({
                    id:it,
                    endTime:onlyEndObj.startTime,
                  })
                }
              })
            }
          })
        })
        this.initAnimationDataPlayData = JSON.stringify(this.animationData)
        //只执行一次
        echartIds.length > 0 && this.METHODPASSAGE('statisticalChartThemes', 'refreshPlotByList', []);
        this.METHODPASSAGE('battlefieldEnvironment', 'deleteObjectData', []);
        this.juStatisticalChart = this.JU.scene.getBindListBySource('statisticalChart').filter(it=>echartIds.includes(it.id));
        this.surveyingGeography = this.JU.scene.getBindListBySource('surveyingGeography')
    }
    echartsPlay(e){
      this.echartsPlayData.forEach((element,index)=>{
        if( element?.startTime <= e &&  element?.endTime > e) {
          // 记录当前索引 即是 章节索引
          if(this.zjIdex !== index){
            // this.zjIdex = index;
            this.treeNodeShowEchartIds = [];
            this.METHODPASSAGE('statisticalChartThemes', 'refreshPlotByList', this.treeNodeShowEchartIds);
            
            //关闭所有的数据体系
            this.treeNodeShowSurveyingGeographyIds = [];
            this.METHODPASSAGE('battlefieldEnvironment', 'deleteObjectData', []);
          }
          //处理一直要演播的动画
          element.awaysEchartIds.length > 0 && element.awaysEchartIds.forEach(it=>{
            //判断展示的图表中是否已经添加过了 防止重复添加
            let o = this.treeNodeShowEchartIds.find(item=>item.id === it)
            // 如不存在 则直接添加
            if(!o) {
              //图表类
              let obj = this.juStatisticalChart.find(ite=>ite.id === it)
              obj && this.treeNodeShowEchartIds.push(obj);
              obj && this.METHODPASSAGE('statisticalChartThemes', 'refreshPlotByList', this.treeNodeShowEchartIds);
            }
          })
          //处理只有结束时间，没有开始时间的动画
          element.onlyEndtimeIds.length > 0 && element.onlyEndtimeIds.forEach(it=>{
            if(it.endTime <= e) return;
            //判断展示的图表中是否已经添加过了 防止重复添加
            let o = this.treeNodeShowEchartIds.find(item=>item.id === it.id)
            // 如不存在 则直接添加
            if(!o) {
              //图表类
              let obj = this.juStatisticalChart.find(ite=>ite.id === it.id)
              obj && this.treeNodeShowEchartIds.push(obj);
              obj && this.METHODPASSAGE('statisticalChartThemes', 'refreshPlotByList', this.treeNodeShowEchartIds);
            }
          })
          let arr = [...this.treeNodeShowEchartIds]
          element.data.length > 0 &&  element.data.forEach(el=>{
              if(e>= el.startTime){
                if(el.props.animationType == 'show' && arr.findIndex(it=>it.id === el.props.targetObjectId) < 0){
                  let obj = this.juStatisticalChart.find(it=>it.id === el.props.targetObjectId)
                  obj && arr.push(obj);
                }else if(el.props.animationType == 'hide' && arr.findIndex(it=>it.id === el.props.targetObjectId) >= 0){
                  arr =  arr.filter (it=>it.id !== el.props.targetObjectId)
                }
              }
          })
          if(JSON.stringify(arr) !== JSON.stringify(this.treeNodeShowEchartIds)){
            this.treeNodeShowEchartIds = [...arr]
            this.METHODPASSAGE('statisticalChartThemes', 'refreshPlotByList', this.treeNodeShowEchartIds);
          }
          //处理 数据/体系 类型数据 
          this.surveyingGeographyPlay(e,element)
        }
      })
    }

    //处理 数据/体系 类型数据 
    surveyingGeographyPlay(e,element){
      //处理一直展示的数据
      element.awaysEchartIds.length > 0 && element.awaysEchartIds.forEach(it=>{
        let obj = this.surveyingGeography.find(ite=>ite.id === it)
        if(!obj) return
        //判断展示的 数据/体系 是否已经添加过了 防止重复添加
        let o = this.treeNodeShowSurveyingGeographyIds.find(ite=>ite.id === it)
        // 如不存在 则直接添加
        if(!o) {
          this.treeNodeShowSurveyingGeographyIds.push(obj);
          //也许o 是一个父节点，需要找到其对应的字节的全部加入
          let childArr = this.surveyingGeography.filter(it=>obj.bind_id === it.pid);
          this.treeNodeShowSurveyingGeographyIds = this.treeNodeShowSurveyingGeographyIds.concat(childArr);
          this.METHODPASSAGE('battlefieldEnvironment', 'upDateMapObjectData', this.treeNodeShowSurveyingGeographyIds);
        }
      })
      //处理只有结束时间，没有开始时间的动画
      element.onlyEndtimeIds.length > 0 && element.onlyEndtimeIds.forEach(it=>{
        if(it.endTime <= e) return;
        let obj = this.surveyingGeography.find(ite=>ite.id === it.id)
        if(!obj) return
        //判断展示的 数据/体系 是否已经添加过了 防止重复添加
        let o = this.treeNodeShowSurveyingGeographyIds.find(ite=>ite.id === it.id)
        // 如不存在 则直接添加
        if(!o) {
          this.treeNodeShowSurveyingGeographyIds.push(obj);
          //也许o 是一个父节点，需要找到其对应的字节的全部加入
          let childArr = this.surveyingGeography.filter(it=>obj.bind_id === it.pid);
          this.treeNodeShowSurveyingGeographyIds = this.treeNodeShowSurveyingGeographyIds.concat(childArr);
          this.METHODPASSAGE('battlefieldEnvironment', 'upDateMapObjectData', this.treeNodeShowSurveyingGeographyIds);
        }
      })
      
      if( element.data.length > 0 ){
        let arr = [...this.treeNodeShowSurveyingGeographyIds];
        element.data.forEach(el=>{
          if(e>= el.startTime ){
            //查找当前targetObjectId 是否在数组中
            let curr = arr.find(it=>it.id === el.props.targetObjectId)
            //如果状态 为 show 并且不存在 则添加到要展示的 arr 中
            if(el.props.animationType == 'show'  && !curr){
              let obj = this.surveyingGeography.find(it=>it.id === el.props.targetObjectId)
              if(obj){
                arr.push(obj);
                //或许obj 是个父节点，需要获取其子节点
                let childArr = this.surveyingGeography.filter(it=>obj.bind_id === it.pid);
                arr = arr.concat(childArr);
              }
            }else if(el.props.animationType == 'hide' && curr){
              //如果状态 为 hide 并且存在于 arr 中  移除它本身 并且移除其子节点
              arr = arr.filter(it=>it.id !== el.props.targetObjectId && it.pid !== curr.bind_id);
            }
          }
        })
        
        if(JSON.stringify(arr) !== JSON.stringify(this.treeNodeShowSurveyingGeographyIds)){
          this.treeNodeShowSurveyingGeographyIds = [...arr];
          this.METHODPASSAGE('battlefieldEnvironment', 'upDateMapObjectData', this.treeNodeShowSurveyingGeographyIds);
        }
      }
    }

    // 根据时间更新倍速
    updateSpeed(e) {
        if (!this.speedData.length) return
        let speed = 1
        let curItem
        for (let i = this.speedData.length - 1; i >= 0; i--) {
            const element = this.speedData[i];
            if (e >= element.time) {
                curItem = element
                speed = element.speed
                break
            }
        }
        if (speed !== this.ATM.speed) {
            this.ATM.changeSpeed(speed)
        }
        return curItem
    }

    //态势图显隐控制
    plotMapShowControl(e) {

        let newChapter = null
        for (let i in this.plotMapIdsData) {
            if (this.plotMapIdsData[i].startTime <= e && e < this.plotMapIdsData[i].endTime) {
                newChapter = this.plotMapIdsData[i]
                break
            }
        }
        if (newChapter && (!this.playChapter || this.playChapter.chapterId !== newChapter.chapterId)) {
            this.playChapter = newChapter;
            let treeIds = []
            if (this.playChapter.plotMapIds && this.playChapter.plotMapIds.length) {
                let treeData = this.DATAPASSAGE("plotManage","treeData");
                this.U.eachTreeData({ tree:treeData, callback:(v=>{
                    if (this.playChapter.plotMapIds.find(item => item.type === 2000 && item.id === v.id)) {
                        this.U.eachTreeData({ tree:[v], callback:(item=>{
                            treeIds.push(item.id)
                        })})
                    }
                })})
            } else {
                treeIds = this.treeNodeShowIds
            }
            const chapterAnimationInfo = this.animationData.find(v=>v.id === newChapter.chapterId);
            this.currentChapterAnimation = JSON.parse(JSON.stringify(chapterAnimationInfo))
            this.zjIdex = this.animationData.findIndex(v=>v.id === newChapter.chapterId)
            //更新选中当前播放的章节
            this.P.setSelectNodeIds([this.currentChapterAnimation.id])
            const chapterAnimation = chapterAnimationInfo?.children || []
            this.U.eachTreeData({
                tree: chapterAnimation, callback: (v => {
                if (v.type === 2 && ['show', 'fadeIn', 'moveIn', 'scaleIn'].includes(v.props.type) && treeIds.includes(v.props.qtPlotManageTreeId)) {
                    treeIds = treeIds.filter(t => t!==v.props.qtPlotManageTreeId)
                }
            })})
            this.METHODPASSAGE("plotManage", "changeTreeNodeShowIds", treeIds,true,true,true)
            this.METHODPASSAGE("plotManage", "refreshTreeDataPlot",true)
        }
    }

    //更改记录的初始显隐状态
    changeTreeNodeShowIds(ids,addFlag) {
        if (this.isPlay) {
            addFlag?this.treeNodeShowIds=[...this.treeNodeShowIds,...ids]:this.treeNodeShowIds=this.treeNodeShowIds.filter(v=>!ids.includes(v))
        }
    }

    playOptionSwitch(type, val) {
        if ([undefined, null].includes(val)) {
            this[type + 'PlayStatus'] = !this[type + 'PlayStatus']
        } else {
            this[type + 'PlayStatus'] = val;
        }
        this.playOption = {
            cameraPlayStatus:this.cameraPlayStatus, 
            subtitlePlayStatus:this.subtitlePlayStatus, 
            audioPlayStatus:this.audioPlayStatus, 
            audio1PlayStatus:this.audio1PlayStatus
        }
        this.P.emit('playOptionSwitch')
    }

    //从头播放
    playFromBeginning(data) {
        if (this.isPlay) {
            this.stopPlay()
        }
        this.MS.selectSet.removeAll()
        this.changePlayStatus(true, data)
        this.ATM.initAndBeginRAF();
    }

    //选择播放
    playFromSelect(data, startTime) {
        this.MS.selectSet.removeAll()
        this.changePlayStatus(true,data)
        this.ATM.initAndBeginRAF(startTime);
    }

    //暂停播放
    pausePlay() {
        if (window.mbCamera) {
          window.mbCamera.storeView()
        }
        this.ATM.pause()
        this.AAPM.pause()
        this.AAPM1.pause()
    }

    // 播放
    play() {
      if (window.mbCamera) {
        window.mbCamera.restoreView()
      }
        this.MS.selectSet.removeAll()
        this.ATM.play() 
    }

    //指定时间播放
    setTimePlay(time, data) {
        this.changePlayStatus(true,data)
        this.ATM.setTimePlay(time) 
    }

    //改变播放速度
    changeSpeed(num) {
        if(isNaN(num)) return
        this.ATM.changeSpeed(num) 
    }

    offPlay() {
        this.AAPM.removeAll();
        this.AAPM1.removeAll();
        this.EPM.removeAll()
        if ( this.MS &&this.MS.animationExtension &&this.MS.animationExtension.offAnimation ) {
            this.MS.animationExtension.offAnimation();
            // this.recoverSnapshot();
        }
        const getUserStyleData = this.DATAPASSAGE("mapAdmin", "getUserStyleData")
        this.AMSC.changeMapStyle(getUserStyleData?.styleId)
        if (window.mbCamera) {
          window.mbCamera.stopAnimation();
        }
        let projectionDict = {
            "三维地球": 'globe',
            "墨卡托": 'mercator',
            "经纬度":'equirectangular'   
        }
        this.AMSC.switchProjection(projectionDict[getUserStyleData?.projectionMode])
        this.METHODPASSAGE("plotManage", "changeTreeNodeShowIds", this.treeNodeShowIds,true,true)
        this.METHODPASSAGE("plotManage", "refreshTreeDataPlot",true)
    }

    //停止
    stopPlay() {
        if(this.playChapter && this.isReplay){
            this.clearBQData()
        }
        this.changePlayStatus(false)
        this.ATM.stop()
        this.lastTime = 0;
        this.P.showIds = []; 
    }  

    changeLoop(val) {
        if ([null, undefined].includes(val)) {
            this.isLoop = !this.isLoop
        } else {
            this.isLoop = val
        }
    }

    playQuickControlListener(flag) {
        if(!this.playQuickControlFn)this.playQuickControlFn = playQuickControl.bind(this);
        if (flag) {
            window.addEventListener("keydown", this.playQuickControlFn);
        } else {
            window.removeEventListener("keydown", this.playQuickControlFn);
        }

        function playQuickControl(e) {
            if (this.isPlay) {
                switch(true){
                  case e.keyCode === 32 :
                    if (this.ATM.playStatus === 'play') {
                        this.pausePlay()
                    } else if (this.ATM.playStatus === 'pause') {
                        this.play()
                    }
                  break;
                  case e.keyCode === 13 :
                    if (this.ATM.playStatus === 'break') {
                        this.play()
                    }
                  break;
                  case e.keyCode === 39 || e.key === 'ArrowRight' :
                      this.ATM.break()
                      this.arrowRightDown()
                  break;
                  case e.keyCode === 37 || e.key === 'ArrowLeft' :
                      this.ATM.break()
                      this.arrowLeftDown();
                  break;
                  case e.keyCode === 33 || e.key === 'PageUp' :
                    this.ATM.break()
                   this.pageUpKeyDown()
                  break;
                  case e.keyCode === 34 || e.key === 'PageDown' :
                    this.ATM.break()
                    this.pageDownKeyDown()
                  break;
                }
            }
            else {
                this.playQuickControlListener(false)
            }
        }
    }
    //播放中按向右箭头
    arrowRightDown(){
      const list =  this.currentChapterAnimation.children;
      let obj = null;
      let ctime = this.ATM.time
      list.forEach(item=>{
        //循环查找所有分支下第一个满足条件的节点
        obj = item.children.length > 0 ?item.children.sort((a,b)=>a.startTime - b.startTime).find(it=>it.startTime > ctime && it.props.playControl === 0) : null;
      })
      let time = obj?.startTime || this.currentChapterAnimation.endTime
      
      this.P.setTimePlay(time);
    }
    //播放中按向左箭头
    arrowLeftDown(){
      //分支倒序
      const list =  this.currentChapterAnimation.children.reverse();
      let obj = null;
      let ctime = this.ATM.time
      list.forEach(item=>{
        //循环查找所有分支下第一个满足条件的节点 //children 数组倒序
        if(item.children.length){
          obj = item.children.sort((a,b)=>b.startTime - a.startTime).find(it=>it.startTime < ctime && it.props.playControl === 0)
        }
      })
      let time = obj?.startTime || this.currentChapterAnimation.startTime
      //如果是第一章节 切前无手动控制点 则不操作
      if(this.zjIdex === 0 &&  !obj?.startTime) return
      this.P.setTimePlay(time);
    }

    pageUpKeyDown(){
      const list =  this.currentChapterAnimation.children.reverse();
      let obj = null;
      let ctime = this.ATM.time
      list.forEach(item=>{
        //循环查找所有分支下第一个满足条件的节点 //children 数组倒序
        if(item.children.length){
          obj = item.children.sort((a,b)=>b.startTime - a.startTime).find((it,index)=>{
            if(it.startTime < ctime && it.props.playControl === 0 && this.pageUpIndex === undefined){
              this.pageUpIndex = index;
              return it;
            }else if(it.startTime < ctime && it.props.playControl === 0 && (this.pageUpIndex !== undefined && index > this.pageUpIndex)){
              return it;
            }
          })
        }
      })
      if(obj){
        this.P.setTimePlay(obj.startTime);
        //使用节流函数 一秒后 删除当前索引
        if(!this.pageUpTimer){
          this.pageUpTimer = setTimeout(()=>{
            this.pageUpTimer = null;
            this.pageUpIndex = undefined;
          },1000)
        }
        setTimeout(() => {this.play()}, 100);
        return
      }
      //如果不存在，并且是第一章节 则取第一章节的开始时间 从零开始播放
      if(!obj && this.zjIdex === 0){
        this.P.setTimePlay(0);
        setTimeout(() => {this.play()}, 100);
        return
      }
      /* 
      * 如果当前章节不存在手动控制点，且不是第一章节 
      * 如果按一下pageUp 则跳转到当前章节的头部
      * 如果1秒内按2下或以上 pageUp 则跳转到上一章节的最后一个控制点 如果没有则取上一章节的开始时间
      **/
      //第一次按 取当前章节的开始时间
      if(!this.pageUpKeyDownTime){
        this.pageUpKeyDownTime = true;
        let time = this.currentChapterAnimation.startTime || 0;
        this.P.setTimePlay(time);
        setTimeout(() => {this.play()}, 100);
        setTimeout(() => {this.pageUpKeyDownTime = false}, 1000);
      }else{
        // 1秒内连续按 取上一章节最后一个控制点
        let prveChapterInfo = this.animationData[this.zjIdex-1];
         prveChapterInfo?.children.reverse().forEach(item=>{
          if(item.children.length){
            obj = item.children.sort((a,b)=>b.startTime - a.startTime).find(it=>it.startTime < ctime && it.props.playControl === 0 )
          }
        })
        let time = obj?.startTime || prveChapterInfo.startTime;
        this.P.setTimePlay(time);
        setTimeout(() => {this.play()}, 100);
      }
    }
   async pageDownKeyDown(){
      const list =  this.currentChapterAnimation.children;
      let obj = null;
      let time = this.ATM.time
      list.forEach(item=>{
        //循环查找所有分支下第一个满足条件的节点
        if(item.children.length){
          obj = item.children.sort((a,b)=>a.startTime - b.startTime).find(it=>it.startTime > time && it.props.playControl === 0)
        }
      });
      if(obj){
       await  this.P.setTimePlay(obj.startTime);
        setTimeout(() => {
          this.play();
        }, 100);
        return
      }
      //如果当前章节没有，并且是最后一个章节，则不操作
      if(!obj && this.zjIdex === (this.animationData.length -1)) return
      //跳转到下一个章节的开始位置，保持原播放状态
      obj = this.animationData[this.zjIdex+1];
      obj && this.P.setTimePlay(obj.startTime);
      setTimeout(() => {
        this.play()
      }, 100);
    }
    //复盘功能时 还原播放echart 缓存数据
    delEchartPlayData(){
      this.treeNodeShowEchartIds = [];
      this.treeNodeShowSurveyingGeographyIds = [];
      this.initAnimationDataPlayData = '';
    }


    /**
     * 播放时间轴时间计算
     * @param {String | Number} startTime 可以是毫秒，可以是日期，可以是秒
     * @param {Number} playTime 播放时间 秒
     * @param {Number} speed 播放倍速
     * @returns 转换后，对应时间轴的时间
     * */ 
    calculatePlayTime(startTime, playTime, speed){
        let start = new Date(startTime).getTime();
        let animationTime = new Date(playTime).getTime();
        return (animationTime - start) / speed / 1000; 
    }

    // recoverSnapshot () {
    //     var plotSnapshot = this.MS.animationExtension.plotSnapshot;
    //     for (var id in plotSnapshot) {
    //       var plot = this.MS.getObjFromMapById(id);
    //       if (!plot) continue;
    //       let oldOpts = JSON.parse(JSON.stringify(plotSnapshot[id]))
    //       if (oldOpts.controlPoints) {
    //         plot.controlPoints = oldOpts.controlPoints
    //         delete oldOpts.controlPoints
    //       }
    //       plot.parseOptions(Object.assign({
    //         irrevocable: true
    //       }, oldOpts));
    //     }
    // }

    // //记录演播初始状态
    // createSnapshot() {
    //     this.MS.animationExtension.plotSnapshot = {}
    //     for (let k in this.MS._objectMap) {
    //         let plot = this.MS._objectMap[k]
    //         if (!plot || !plot.getStyleObjOpt) continue
    //             let oldOptions = plot.getStyleObjOpt()
    //             oldOptions.controlPoints = JSON.parse(JSON.stringify(plot.controlPoints))
    //             this.MS.animationExtension.plotSnapshot[k] = oldOptions
    //     }
    // }

}

export {
    animationPlay
}