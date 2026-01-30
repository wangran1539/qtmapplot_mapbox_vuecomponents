import { uiBase } from '@p/js/class/ui/ui.js'
import { animationEditPlayApi } from './api'
import { animationPlay } from './animationPlay'
import { animationTimeManager } from './animationTimeManager'
import { mapStyleCamera } from './mapStyleCamera'
import { audioPlayManager } from './audioPlayManager'
import { eventPlayManager } from "./eventPlayManager"
import { singleLoopActionList, unUseCommon, alwaysActionList, actionPopupConfig ,objectGroupActionList} from '@pd/animation/qtPlotAnimationEditPlay/js/config/enum'
import { Message, Loading} from 'element-ui'

class animationEditPlay extends uiBase{
    constructor({ QP }){
        super({ QP })
        this.rtti = 'animationEditPlay'
        this.emitConfig = {
            refreshOutList:'outList',//刷新章节列表
            selectChapterChange: 'selectChapter',//选中的章节改变
            changeAnimationData: 'animationData',//动画数据改变
            timeChange: 'time:ATM',//当前演播时间改变
            changeAnimationPlayStatus: 'isPlay:AP',//演播状态改变
            changeTimePlayStatus: 'playStatus:ATM',//演播时间状态的改变play,pause,stop
            readyAnimationData: 'readyAnimationData:AP',//准备动画数据
            timeLineDataChange: 'timeLineData',//编辑器数据改变
            selectNodeIdsChange:'selectNodeIds',//选中的节点id改变
            selectTargetObjectIdsChange:'selectTargetObjectIds',//选中的标号id改变
            playOptionSwitch: 'playOption:AP',//选项开关更改  控制相机、声音、字幕开关
            isInsectionStatusChange: 'isInSection',//是否在章节内部 true 在 false 不在
            commonActionListChange: "commonActionList",//常用动画列表更改
            changeActionPopupConfig:"actionPopupConfig",//动画选项弹框配置更改
        }
        this.H = new animationEditPlayApi({ QP, parent: this });
        this.ATM = new animationTimeManager({ QP, parent: this });
        this.AMSC = new mapStyleCamera({ QP, parent: this });
        this.AAPM = new audioPlayManager({ QP, parent: this });
        this.AAPM1 = new audioPlayManager({ QP, parent: this });
        this.EPM = new eventPlayManager({ QP, parent: this });
        this.AP = new animationPlay({ QP, parent: this }); 


        this.isInSection = false
        //常用动画列表
        this.commonActionList = []
        // 章节列表
        this.outList = []
        // 选中的章节
        this.selectChapter = {}
        // 章节id
        this.chapterId = ''
        // 方案id
        this.infoId = ''
        //添加动画时将选中的标号
        this.selectPlot = null
        this.selectPlots = [] //添加动画时选中的多个标号
        //操作动作弹框时需要显示的线
        this.linePlotObject = null
        this.linePlotStyle = {
            "plotType": "polyline",//绘制类型
            "styles": [//必填
                {
                    "rtti": "QTLineStyle",//线单元
                    "options": {
                        "line-color": "blue",//线颜色-建议16进制或者rgb格式
                        "line-width": 5,//线宽度
                        "line-dasharray": [2, 1],//虚线的间隔比例,如果为[1,0]则绘制的是实线
                        'line-opacity': 0.5,//线透明度
                    }
                }
            ]
        }
        //插入动画项
        this.insertAnimationItem = null
        // 刷新章节时是否移到最下面
        this.isMoveBotton = false
        // 章节内用于多选的变量
        this.inListLastClickId = false
        // 编辑器用于多选的变量
        this.editLinePlotLastClickId = false
        // 是否来自于编辑器上的标号点击
        this.isFromeditPlotClick = false
        //单击选中的节点的id 列表
        this.selectNodeIds = []
        // 选中的标号id列表
        this.selectTargetObjectIds = []
        //动画数据
        this.animationData = []
        // 是否来自于列表点击
        this.isFromRowClick = false
        // 编辑器数据
        this.timeLineData = []
        this.actionPopupConfig = { isPopup: false, defaultParams: 'lasted' }//isPopup 是否弹窗 defaultParams:lasted 最近 default 默认
        // loading对象
        this.loadingInstance = null
        //记录初始化时标绘的初始显示列表
        this.treeNodeShowIds = [];
        //记录当前外部列表被选中的id;
        this.outListSelectNodeIds = [];
        
    }

    //更改动画交互配置
    changeActionPopupConfig(data){
        this.actionPopupConfig = {
            ...this.actionPopupConfig,
            ...data
        }
        this.emit("changeActionPopupConfig")
    }

    drawModelLineRemove(){
        if(this.linePlotObject && this.linePlotObject.remove){
            this.linePlotObject.remove()
            this.linePlotObject = null
        }
    }

    drawModelLineAddToMap(controlPoints){
        this.drawModelLineRemove()
        if (!controlPoints) return;
        var featureObj = {
            ...this.linePlotStyle,
            "controlPoints": this.U.isJsonArrayString(controlPoints)?JSON.parse(controlPoints):controlPoints,
        }
        const linePlot = new QTMap.QTMapObject(this.MS, featureObj);
        if (this.selectPlot.rtti === "QTObjectManagementGroup") {
            linePlot.baseZoom = this.selectPlot.childNodes[0].baseZoom//组合编组的baseZoom 暂且用第一个孩子的
        } else {
            linePlot.baseZoom = this.selectPlot.baseZoom
        }
        linePlot.fixScreenSize = true
        linePlot.addToMap()
        this.linePlotObject = linePlot
        return linePlot
    }

    drawTargetLineAddToMap(item,actionParam){
        const targetLnglat = actionParam[item.positionKey] ? (Array.isArray(actionParam[item.positionKey]) ? actionParam[item.positionKey] : JSON.parse(actionParam[item.positionKey]) ):undefined
        const targetId = actionParam[item.plotIdKey]
        const { center } = this.MU.getPlotInfo(this.selectPlot)
        let controlPoints = null 
        if(targetLnglat){
            controlPoints = [center, Object.values(targetLnglat)]
        }
        if(targetId && this.MS._objectMap[targetId]){
            const targetPlot = this.MS._objectMap[targetId]
            const targetPlotInfo = this.MU.getPlotInfo(targetPlot)
            if(targetPlot)controlPoints = [center, targetPlotInfo.center]
        }
        this.drawModelLineAddToMap(controlPoints)
    }

    changeSectionStatus(val) {
        this.isInSection = val
        this.stopPlay()
        this.setSelectNodeIds([])
        this.emit('isInsectionStatusChange')
    }

    // 添加动画到分支
    async saveAnimation(actionType, actionData) {
        this.loadingInstance = Loading.service({background: 'rgba(12, 3, 3, 0.7)'})
        for (let i = 0; i < this.selectPlots.length; i++) {
            const plot = this.selectPlots[i];
            const animateAllow = this.getAnimationAllow(plot)
            if (!animateAllow.includes(actionType)) continue

            const plotAttributes = plot.attributes
            const targetObjectId = plot.id
            const plotTreeId = plot.qtPlotManageTreeId
            const plotTreeNode = this.U.findObjectByProperty(this.DATAPASSAGE('plotManage','treeData'),'id',plotTreeId)
            let submitParam = {
                "animation": {
                    ...actionData,
                    "type": actionType,
                    targetObjectId,
                    "chapterId": this.chapterId,
                    plotTreeId
                },
                "infoId": this.infoId,
                "targetName": plotTreeNode && plotTreeNode.name,
                "country": plotAttributes&&plotAttributes.country,
                targetObjectId,
                plotTreeId
            }

            // 第一个标号对象，使用“上一个动作之后“，后续的所有标号对象，使用“与上一个动作同时”
            if (i > 0) {
                submitParam.animation.playControl = 1
            } else if (i === 0 && this.selectPlots.length > 1) {
                submitParam.animation.playControl = 2
            }
            if (this.insertAnimationItem && this.insertAnimationItem.preAnimation) {
                let data = [this.insertAnimationItem.preAnimation, submitParam]
                await this.H.insertAnimation(data)
            } else {
                await this.H.addAnimation(submitParam)
            }
        }
        this.refreshChapter()
        this.getCommonActionList()
        this.loadingInstance.close()
    }

    editAnimationByPlotAttribute(plot,groupCommand){
        this.U.eachTreeData({
            tree:this.outList,
            callback:treeItem=>{
                // 目前只有网电(action)需要走这个保存，后续如果添加其他类型，那标号也应该标识出来自己属于哪个动作
                if(
                    plot.attributes.relaObjId && 
                    treeItem.props.type === 'action' &&
                    treeItem.props.targetObjectId === plot.attributes.relaObjId &&
                    plot.attributes.aniId === treeItem.id
                ){
                    groupCommand.commands.forEach(v=>{
                        v._objectArray.forEach(s=>{
                            s[v._newOptions.name] = v._newOptions.val
                            // 网电要更新参数
                            if (s._rtti === 'QT3DBeamStyle') {
                              s.updateProperty (v._newOptions.name, v._newOptions.val)
                            }
                        })
                        treeItem.props.plotInfo[v._newOptions.name] = v._newOptions.val
                        treeItem.props.extData.plotInfo[v._newOptions.name] = v._newOptions.val
                    })
                    treeItem.props.isUpdateAnimationData = true
                    this.editAnimation(treeItem.props.type,treeItem.props)
                }
            }
        })
    }

    editAnimation(actionType, actionData) {
        this.H.editAnimation(actionData).then(()=>{
            this.refreshChapter(actionData.isUpdateAnimationData)
            this.getCommonActionList()
        })
    }

    getCommonActionList() {
        this.H.getCommonActionList().then((res) => {
            if (res.data.code === 200) {
                let list = res.data.result ? res.data.result : [];
                this.commonActionList = list
                this.emit("commonActionListChange")
            }
        });
    }

    getAnimationAllow(plot) {
        let animateAllow = []
        if(plot && plot.rtti === "QTObjectManagementGroup"){
            animateAllow = this.U.jps(objectGroupActionList)
            if(plot.childNodes.some(item=>this.MU.getPlotType(item)!=='Point')) animateAllow = animateAllow.filter(item=>!["transform"].includes(item))
        }else if(plot && plot.attributes && plot.attributes.plotVerCode){
            const plotData = this.MS.getDataFromPlotDict(plot.attributes.plotVerCode)
            if(plotData.animateAllow){
                animateAllow = plotData.animateAllow.split(',')
            }else{
                animateAllow = this.MS.getDataFromPlotDict('10:002020200100').animateAllow.split(',')
            }
        }
        return animateAllow
    }

    getPlayControlByInsertAnimation() {
        let obj = {}
        if (this.insertAnimationItem && this.insertAnimationItem.preAnimation) {
            obj.playControl = this.insertAnimationItem.playControl
        }
        return obj
    }

    //保存时的非空判断
    emptyJudge(actionType, data) {
        for (let item of actionPopupConfig[actionType]) {
            if (item.requiredCode && !data[item.requiredCode]) {
                Message({ type: 'warning', message: `${item.name}不能为空` })
                return true
            }
        }
    }

    setDataByType(actionType, data) {
        if (actionType === 'transform') {
            let startKeyframes=[{transforms:[]}]
            if (this.selectPlot.rtti === 'QTMapObject') {
                const { center, rotation, scale } = this.MU.getPlotInfo(this.selectPlot)
                startKeyframes[0].transforms.push({ objectId:this.selectPlot.id, tr:{ "controlPoints": center, rotation, scale } })
            }else if(this.selectPlot.rtti === 'QTObjectManagementGroup'){
                this.selectPlot.childNodes.forEach(node=>{
                    const { center, rotation, scale } = this.MU.getPlotInfo(node)
                    startKeyframes[0].transforms.push({ objectId:node.id, tr:{ "controlPoints": center, rotation, scale } })
                })   
            }
            data.startKeyframes=JSON.stringify(startKeyframes)
        } else if (singleLoopActionList.includes(actionType)) {
            let countCode = actionType==="flick"?'flickerNum':'loopCount'
            data.lapsedTime = data.singleTime * data[countCode];
        }
    }

    getDefaultDataByType(actionType){
        if (actionType === 'move') {
            const { type } = this.MU.getPlotInfo(this.selectPlot)
            return { superposeType:type }
        }else if (unUseCommon.includes(actionType)) {
            return { playControl:5 }
        }
        return {}
    }

    // 添加动画时将选中的标号记录下来
    setSelectPlot(plotId){
        if(plotId){
            this.selectPlot = this.MS._objectMap[plotId]
            if(!this.selectPlot) this.selectPlot = this.MS._objectGroupMap[plotId]
            this.selectPlots = [ this.selectPlot ]
        } else {
            this.selectPlot = this.MU.getSelectPlot()
            this.selectPlots = this.MS._selectSet.objectArray?.reverse()
        }
    }

    // 获取场景id
    getScenesId(){
        return qtPluginsManager.refs.qtPlotManage.scenesInfo.id
    }
    refreshScenes(){
        if(this.isInSection){
            this.refreshChapter()
        }else{
            this.refreshOutList()
        }
    }
    // 展开extData
    expandExtData(tree){
        this.U.eachTreeData({
            tree,
            callback:treeItem=>{
                if(treeItem.props && treeItem.props.extData){
                    const itemExtData = treeItem.props.extData
                    for(let i in itemExtData){
                        treeItem.props[i] = itemExtData[i]
                    }
                }
            }
        })
    }
    // 刷新场景内的章节列表
    async refreshOutList(){
        const res = await this.H.getAllActionTreeListByInfoId()
        this.expandExtData(res)
        this.outList = res
        this.changeAnimationData(this.outList)
        this.emit('refreshOutList')
    }
    // 刷新选中的章节信息 有些刷新不需要更新动画数据，所以添加了一个可选入参
    refreshChapter(isUpdateAnimationData = true){
        this.H.getChapterInfo().then(res=>{
            if(res){
                this.setSelectChapter(res, isUpdateAnimationData)
                // 刷新完成后再给outList也更新一下
                this.outList.forEach(item=>{
                    if(item.id === res.id)item.children = res.children
                })
            }
        })
        this.insertAnimationItem = null
    }
    // 设置选中的章节信息
    setSelectChapter(info, isUpdateAnimationData = true) {
        this.selectChapter = info
        this.chapterId = info.id
        this.infoId = info.props.infoId
        if(isUpdateAnimationData)this.changeAnimationData([info])
        this.emit('selectChapterChange')
        this.H.getTimeLineDataByInfoId().then(res => {
            this.timeLineData = res.data.result.filter(v => v.children.length)
            this.emit('timeLineDataChange')
        })
    }
    //插入动作
    insertAnimation(indexList, playControl) {
        if(this.insertAnimationItem)this.cancelInsertAnimation(this.insertAnimationItem.indexList)
        let dataList = this.selectChapter.children.length === 1 ? this.selectChapter.children[0].children : this.selectChapter.children;
        this.U.findTreeDataItemByIndex(dataList, indexList, 0, (list, index) => {
            let insertItem = { type: 7, playControl }
            this.insertAnimationItem = {...insertItem,preAnimation:list[index].props,indexList:indexList}
            this.insertAnimationItem.indexList.splice(indexList.length-1,1,index+1)
            list.splice(index + 1, 0, insertItem)
        }) 
    }

    //取消插入动作
    cancelInsertAnimation(indexList) {
        let dataList = this.selectChapter.children.length === 1 ? this.selectChapter.children[0].children : this.selectChapter.children;
        this.U.findTreeDataItemByIndex(dataList, indexList, 0, (list, index) => {
            list.splice(index, 1)
        })
        this.insertAnimationItem = null;
    }

    
    // 设置动作起始时间
    setAnimationPlayControl(action,playControl) {
        // let selectNode = this.U.findObjectByProperty(this.animationData,"id",selectNodeId);
        if (this.selectNodeIds.length > 1 && this.selectNodeIds.includes(action.id)) {
            // 批量设置
            const data =[]
            this.U.eachTreeData({ tree:this.selectChapter.children, callback:(v=>{
                if (v.props && this.selectNodeIds.includes(v.props.id)) {
                    v.props.playControl = playControl
                    if(playControl === 5){
                        v.props.startTime = this.ATM.time
                    }
                    data.push(v.props)
                }
            })
            })
            this.H.animationUpdateBatch(data).then(() => {
                this.refreshChapter()
            })
            return
        }

        // 单独设置
        action.playControl = playControl
        if(playControl === 5){
            // action.props.playControl = 4
            action.startTime = this.ATM.time
        }
        this.H.editAnimation(action).then(()=>{
            this.refreshChapter()
        })
    }

    getTimeStr(time){ 
        let pattern = '{i}:{s}'
        if(time > 60 * 60 * 1000)pattern = '{h}:{i}:{s}'
        return this.U.parseTime(time + 57600000, pattern)
    }

    playTimeSetTimeoutFormatter(time){
      let pattern = '{i}:{s}'
        if(time > 60 * 60 * 1000)pattern = '{h}:{i}:{s}'
        return this.U.parseTime(time, pattern) || "00:00"
    }
    changeAnimationData(data) {
        data = JSON.parse(JSON.stringify(data));//不改变源数据
        if (data.length) {
            data[0].endTime = data[0].endTime - data[0].startTime;
            data[0].startTime = 0;
        }
        this.animationData = data;
        this.emit('changeAnimationData')
    }
    
    setSelectNodeIds(ids) {
        this.selectNodeIds = ids
        this.emit('selectNodeIdsChange') 
    }

    setSelectTargetObjectIds(ids,isSetPlot = false){
        this.selectTargetObjectIds = ids
        if(isSetPlot)this.MU.selectSetPlotsByIds(this.selectTargetObjectIds)
        this.emit('selectTargetObjectIdsChange') 
    }

    editLinePlotItemClick(event,item,bv){
        const itemId = item.props.targetObjectId
        const itemBvId = item.id + bv.id
        this.isFromeditPlotClick = true
        let selectIds = [itemId]
        if(event.shiftKey){
            selectIds = []
            if(!this.editLinePlotLastClickId)this.editLinePlotLastClickId = itemBvId
            let isPush = false
            let stopId = ''
            this.timeLineData.forEach(bv=>{
                bv.children.forEach(v=>{
                    const vbvId = v.id + bv.id
                    if(vbvId === this.editLinePlotLastClickId && !stopId){
                        isPush = true
                        stopId = itemBvId
                    }
                    if(vbvId === itemBvId && !stopId){
                        isPush = true
                        stopId = this.editLinePlotLastClickId
                    }
                    if(isPush){
                        selectIds.push(v.props.targetObjectId)
                    }
                    if(stopId === vbvId){
                        isPush = false
                    }
                })
            })
        }else if(event.ctrlKey){
            selectIds = [...this.selectTargetObjectIds,itemId]
        }
        this.editLinePlotLastClickId = itemBvId
        this.setSelectTargetObjectIds(selectIds,true)
    }

    inListItemClick(event,item){
        let selectIds = [item.id]
        let selectPlotIds = [item.props.targetObjectId]
        this.isFromRowClick = true
        if(event.shiftKey){
            selectIds = []
            selectPlotIds = []
            if(!this.inListLastClickId)this.inListLastClickId = item.id
            let isPush = false
            let stopId = ''
            this.U.eachTreeData({ tree:this.selectChapter.children, callback:(v=>{
                if(v.id === this.inListLastClickId && !stopId){
                    isPush = true
                    stopId = item.id
                }
                if(v.id === item.id && !stopId){
                    isPush = true
                    stopId = this.inListLastClickId
                }
                if(isPush){
                    selectIds.push(v.id)
                    selectPlotIds.push(v.props.targetObjectId)
                }
                if(stopId === v.id){
                    isPush = false
                }
            }) })
        }else if(event.ctrlKey){
            selectIds = [...this.selectNodeIds,item.id]
            selectPlotIds = [...this.selectTargetObjectIds,item.props.targetObjectId]
        }
        this.inListLastClickId = item.id
        this.setSelectNodeIds(selectIds)
        this.setSelectTargetObjectIds(selectPlotIds,true)
    }

    onSelectSetChange() {
        this.selectChangeHandler = this.handleSelectChange.bind(this)
        this.MU.selectAddHandle(this.selectChangeHandler);
    }

    offSelectChange() {
        this.selectChangeHandler && this.MU.selectRemoveHandle(this.selectChangeHandler);
        this.selectChangeHandler = undefined
    }

    handleSelectChange(...param) {
        let selectTargetObjectIds = []
        param[1].objectArray.forEach((v) => {
            if (v && v.id) selectTargetObjectIds.push(v.id)
        });
        if (!this.isFromRowClick && this.isInSection && this.selectChapter.children) {
            let selectNodeIds = []
            
            this.U.eachTreeData({ tree:this.selectChapter.children, callback:(v=>{
                if(v.props && selectTargetObjectIds.includes(v.props.targetObjectId))selectNodeIds.push(v.id)
            })})
            this.setSelectNodeIds(selectNodeIds)
        }
        if(!this.isFromeditPlotClick && !this.isFromRowClick){
            this.setSelectTargetObjectIds(selectTargetObjectIds)
        }
        if (selectTargetObjectIds.length && this.setSelectReplayTopic) {
            this.setSelectReplayTopic(null)
        }
        this.isFromRowClick = false;
        this.isFromeditPlotClick = false;  
    }

    dealTimeByType(props){
        if(singleLoopActionList.includes(props.type)){
            let countCode = props.type==="flick"?'flickerNum':'loopCount'
            props[countCode] = Math.round(props.lapsedTime / props.singleTime);
            props.lapsedTime = props[countCode] * props.singleTime
        }
        if(alwaysActionList.includes(props.type)){
            actionPopupConfig[props.type].forEach(act=>{
                if(act.type === 'superposeTimeModel'){
                    if(props[act.key] === 0){
                        if(act.bindTimeKeys){
                            act.bindTimeKeys.forEach(i=>{
                                if(act.ifFadeInKey&&props[act.ifFadeInKey]===true){
                                    props['fadeInLastTime'] = props[i]
                                }else{
                                    props[i] = 0
                                }
                            })
                        }
                        if(act.countKey && act.oneTimeKey){
                            props[act.countKey] = Math.round( Number(props.lapsedTime) / props[act.oneTimeKey])
                            props.lapsedTime = props[act.countKey] * props[act.oneTimeKey]
                        }
                    }
                    if(props[act.key] === 1){
                        if(act.bindTimeKeys){
                            act.bindTimeKeys.forEach(i=>{
                                props[act.timeKey] = props[i] 
                            })
                        }
                        if(act.countKey && act.oneTimeKey){
                            let time = props[act.countKey] * props[act.oneTimeKey]
                            if(props.lapsedTime > time){
                                props[act.timeKey] = props.lapsedTime - time
                            }else{
                                props[act.timeKey] = 0;
                                props[act.countKey] = Math.round(props.lapsedTime/props[act.oneTimeKey])
                                props.lapsedTime = props[act.countKey] * props[act.oneTimeKey]
                            }
                        }
                    }
                }
            })
        }
    }

    //#region 倍速控制
    // 在当前时刻增加倍速控制器
    createSpeedControl(items) {
      const params = {
          info_id: this.infoId,
          chapter_id: this.chapterId,
          time: this.ATM.time,
          ...items
      }
      return this.H.insertSpeed({ data: params }).then(() => {
        this.refreshChapter()
      })
    }
    // 修改倍速控制器
    updateSpeedControl(item) {
      return this.H.updateSpeed({ data: item }).then(() => {
        this.refreshChapter()
      })
    }
    // 删除倍速控制器
    deleteSpeedControl(item) {
      return this.H.deleteSpeed({ data: item }).then(() => {
        this.refreshChapter()
      })
    }
    //#endregion

    //#region  播放

    playOptionSwitch(type,val) {
        this.AP.playOptionSwitch(type,val)
    }

    playFromBeginning() {
        this.AP.playFromBeginning(this.animationData);
    }

    pausePlay() {
        this.AP.pausePlay()
    }

    play() {
        this.AP.play()
    }

    //指定时间播放
    setTimePlay(time) {
        this.AP.setTimePlay(time,this.animationData) 
    }

    changeSpeed(num) {
        this.AP.changeSpeed(num)
    }

    stopPlay() {
        this.AP.stopPlay()
    }

    playFromSelect(time) {
        let startTime
        if (![null, undefined].includes(time)) {
            startTime = time
        } else if(this.selectNodeIds.length){
            let selectNodeId =this.selectNodeIds[0] 
            let selectNode = this.U.findObjectByProperty(this.animationData,"id",selectNodeId);
            startTime = selectNode.startTime
        }
        if([null,undefined].includes(startTime)) return
        this.AP.playFromSelect(this.animationData, startTime)
    }

    changeLoop(val) {
        this.AP.changeLoop(val)
    }
    //处理要展示的标绘
    dealPlotMapIdsDataShow(item){
      if(!item.props?.studioShowProperties) return;
      this.treeNodeShowIds = this.DATAPASSAGE('plotManage', 'controls').treeNodeShowIds;
      const studioShowProperties = JSON.parse(item.props.studioShowProperties);
      const plotMap = this.DATAPASSAGE("plotManage:PMT","treeDataMap");
      const plotInfos = []
      studioShowProperties.forEach(it=>{
        if(it.type === 2000){
          if(plotMap[it.id]) plotInfos.push(plotMap[it.id])
        }
      })
      if(!plotInfos.length) return;
      let treeIds = []
      this.U.eachTreeData({
        tree: plotInfos, callback: (v => {
          treeIds.push(v.id)
        })
      })
      this.METHODPASSAGE("plotManage", "changeTreeNodeShowIds", treeIds,true,true)
      this.METHODPASSAGE("plotManage", "refreshTreeDataPlot",true)
    }
    //双击进入inList时，更新outListSelectNodeIds
    changeOutListSelectNodeId(ids = [],isSave = true){
      this.outListSelectNodeIds = [...ids];
      this.setSelectNodeIds([...ids]);
      //修改用户默认参数
      if(!isSave) return;
      const userStyleData = this.DATAPASSAGE('mapAdmin',"getUserStyleData");
      const extData = userStyleData.extData ? {...userStyleData.extData,outListSelectNodeIds:this.outListSelectNodeIds} : {outListSelectNodeIds:this.outListSelectNodeIds}
      this.METHODPASSAGE('mapAdmin',"changeGetUserStyleData",{extData})

    }
    //#endregion
}

export {
    animationEditPlay
}