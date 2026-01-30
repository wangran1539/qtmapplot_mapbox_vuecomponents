import { uiBase } from '@p/js/class/ui/ui.js'

class aggregationZoomend extends uiBase{
    constructor({ QP, parent }){
        super({ QP })
        this.P = parent
        this.rtti = 'aggregationZoomend'

        this.plotTypeDict = {}
        this.nowZoomConfig = {}

        this.M.on('zoomend',e=>{
            this.zoomHandle()
        })
    }

    zoomHandle(){
        if(!this.P.initOver)return
        const nowZoom = this.M.getZoom()
        const zoomLevelList = JSON.parse(JSON.stringify(qtPluginsManager.QP.DATAPASSAGE('mapLevel','currentLevelList')))
        const nowZoomConfig = zoomLevelList.find(v=>nowZoom > v.startValue && nowZoom <= v.endValue)
        this.nowZoomConfig = nowZoomConfig

        // 聚合优先级顺序：编队->组织->分层->空间
        // 执行顺序代表优先顺序
        let flagList = []//已经处理过的数据类型列表
        this.formation(flagList)
        this.organization(flagList)
        this.stratification(flagList)
        this.space(flagList)

    }

    // 编队
    formation(flagList){
        const aeType = 'bdgx'
        let typeList = ['AE动态目标与力量']
        if(!this.P.FA.BDGXFormationTreeTitleData.used)typeList = []
        this.eachType(typeList,flagList,item=>{
            if(this.plotTypeDict[item])this.plotTypeDict[item].forEach(itemPlot=>{
                itemPlot._stateManager.activeState(`${aeType}-${item}-${this.nowZoomConfig.name}-${['','一级样式','二级样式','三级样式'][itemPlot.aggregationInfo.bdLevel]}`)
                itemPlot['cluster-group'] = undefined
            })
        })
    }
    // 组织
    organization(flagList){
        const aeType = 'zzgx'
        let typeList = ['AE动态目标与力量']
        if(!this.P.OA.ZZGXZoomLevelControlData.used)typeList = []
        this.eachType(typeList,flagList,item=>{
            if(this.plotTypeDict[item])this.plotTypeDict[item].forEach(itemPlot=>{
                itemPlot._stateManager.activeState(`${aeType}-${item}-${this.nowZoomConfig.name}-${itemPlot.aggregationInfo.level}`)
                itemPlot['cluster-group'] = undefined
            })
        })
    }
    // 分层
    stratification(flagList){
        const aeType = 'fcfj'
        const typeList = ['AE战场环境','AE固定目标与设施','AE动态目标与力量']
        this.eachType(typeList,flagList,item=>{
            if(this.plotTypeDict[item])this.plotTypeDict[item].forEach(itemPlot=>{
                itemPlot._stateManager.activeState(`${aeType}-${item}-${this.nowZoomConfig.name}-${itemPlot.aggregationInfo.level}`)
                itemPlot['cluster-group'] = undefined
            })
        })
    }
    // 空间
    space(flagList){
        const aeType = 'kjgx'
        const typeList = ['AE固定目标与设施','AE动态目标与力量']
        this.eachType(typeList,flagList,item=>{
            if(this.plotTypeDict[item])this.plotTypeDict[item].forEach(itemPlot=>{
                itemPlot._stateManager.activeState(`default`)
                itemPlot['cluster-group'] = itemPlot['AEClusterGroup']
            })
        })
    }

    eachType(typeList,flagList,callback){
        typeList.forEach(item=>{
            if(!flagList.includes(item)){
                flagList.push(item)
                callback(item)
            }
        })
    }

    setPlotState(){
        if(!this.P.initOver)return
        const plotTypeDict = {}
        this.MU.eachAllPlot(itemPlot=>{
            if(itemPlot.aggregationZoomType){
                if(plotTypeDict[itemPlot.aggregationZoomType]){
                    plotTypeDict[itemPlot.aggregationZoomType].push(itemPlot)
                }else{
                    plotTypeDict[itemPlot.aggregationZoomType] = [itemPlot]
                }
            }
        })
        this.plotTypeDict = plotTypeDict

        this.setSingleTargetList()


        // 动态目标与力量
        this.dtmbyllStyleConfig = this.P.D.complateContinueAndTilePlotTypeTreeData(this.U.jps(this.P.ZA.DTMBLLPlotTypeTreeData),["1823195866042085377","1821440127908904961","1823197710638264321","1836700235802763265","1844358833236299777","1844358861258444802"],true)
        // 固定目标与设施
        this.gdmbyssStyleConfig = this.P.D.complateContinueAndTilePlotTypeTreeData(this.U.jps(this.P.ZA.GDMBSSPlotTypeTreeData),["1823195866042085377","1821440127908904961","1823197710638264321","1836700235802763265"])

        const spaceConfigData = this.U.jps(this.P.SA.spaceSetData)
        this.MS.sourceLayerManager.clusterOptions.default['clusterRadius'] = spaceConfigData['空间聚合距离'].pixel

        // 组织关系聚合样式
        // qtPluginsManager.QP.uiInstancesMap.aggregationEdit.OA.ZZGXZoomLevelTreeData
        // 查看的组织关系
        // qtPluginsManager.QP.uiInstancesMap.aggregationEdit.treeData['组织关系'][0].children[1].children
        // 编队关系聚合样式
        // qtPluginsManager.QP.uiInstancesMap.aggregationEdit.FA.BDGXFormationTreeData
        

        this.setPlotState_fcfj_zchj()
        this.setPlotState_fcfj_gdmbyss()
        this.setPlotState_fcfj_dtmbyll()
        this.setPlotState_kjgx_dtmbyll()
        this.setPlotState_kjgx_gdmbyss()
        this.setPlotState_zzgx_dtmbyll()
        this.setPlotState_bdgx_dtmbyll()

    }

    // 设置编队关系-动态-管理-单目标列表
    setSingleTargetList(){
        const plotList = this.plotTypeDict['AE动态目标与力量']
        let returnList = []
        if(plotList && plotList.length){
            plotList.forEach(item=>{
                const itemInfo = item.aggregationInfo
                returnList.push({ 
                    check:false,node:3, 
                    name:itemInfo.equipModel, 
                    country:itemInfo.country, 
                    weaponsType:itemInfo.equipType,
                    trafficType:itemInfo.trafficType,
                    id:item.id
                })
            })
        }
        this.P.singleTargetList = returnList
        this.P.emit('singleTargetListChange')
    }

    // state设置-组织关系聚合-动态目标与力量
    setPlotState_zzgx_dtmbyll(){
        const styleConfig = this.dtmbyllStyleConfig
        const configData = this.P.D.addContinueToZoomLevelTreeData(this.U.jps(this.DATAPASSAGE('aggregationEdit:OA','ZZGXZoomLevelTreeData')))
        this.eachConfigData('zzgx', 'AE动态目标与力量', configData, (itemStyle, item, i, itemPlot, itemCommandList) => {
            if (item[i].id || item[i].continue) {
                if(itemStyle.rtti.includes('symbol') || itemStyle.rtti.includes('Symbol')){
                    let plotCode = "10:202010000100"
                    if (this.P.D.tableHeadDict[item[i].typeId]
                        && styleConfig[itemPlot.aggregationInfo.equipType]
                        && styleConfig[itemPlot.aggregationInfo.equipType][this.P.D.tableHeadDict[item[i].typeId]]
                        && styleConfig[itemPlot.aggregationInfo.equipType][this.P.D.tableHeadDict[item[i].typeId]].plotId) {
                        plotCode = styleConfig[itemPlot.aggregationInfo.equipType][this.P.D.tableHeadDict[item[i].typeId]].plotId
                    }
                    const plotItem = this.MS.getDataFromPlotDict(plotCode)
                    itemCommandList.push(...this.MU.createModifyCmdByOption(itemStyle, { 'visible':true,'scale':item[i].plotZoom, 'type':plotCode, 'width':plotItem?plotItem.width:0, 'height':plotItem?plotItem.height:0 } ))
                }
                if(itemStyle.rtti.includes('label') || itemStyle.rtti.includes('Label')){
                    itemCommandList.push(...this.MU.createModifyCmdByOption(itemStyle, { 'visible':true,'label-visible':Boolean(item[i].textMark), 'scale':item[i].markZoom } ))
                }
            } else {
                itemCommandList.push(...this.MU.createModifyCmdByOption(itemStyle, { 'visible':false } ))
            }
        })
    }

    // state设置-编队关系聚合-动态目标与力量
    setPlotState_bdgx_dtmbyll(){
        const configData = this.P.D.addContinueToZoomLevelTreeData(this.U.jps(this.DATAPASSAGE('aggregationEdit:FA', 'BDGXFormationTreeData')))
        this.eachConfigData('bdgx', 'AE动态目标与力量', configData, (itemStyle, item, i, itemPlot, itemCommandList) => {
            if (item[i].plotId && (item.id || item.continue)) { 
                if (itemStyle.rtti.includes('symbol') || itemStyle.rtti.includes('Symbol')) {
                    let plotCode = item[i].plotId
                    const plotItem = this.MS.getDataFromPlotDict(plotCode)
                    itemCommandList.push(...this.MU.createModifyCmdByOption(itemStyle, { 'visible':true,'scale':item[i].plotZoom, 'type':plotCode, 'width':plotItem?plotItem.width:0, 'height':plotItem?plotItem.height:0 } ))
                }
                if(itemStyle.rtti.includes('label') || itemStyle.rtti.includes('Label')){
                    itemCommandList.push(...this.MU.createModifyCmdByOption(itemStyle, { 'visible':true,'label-visible':Boolean(item[i].textMark), 'scale':item[i].markZoom } ))
                }
            } else {
                itemCommandList.push(...this.MU.createModifyCmdByOption(itemStyle, { 'visible':false } ))
            }
            
        })
    }

    // state设置-空间关系聚合-动态目标与力量
    setPlotState_kjgx_dtmbyll(){
        this.setPlotState_kjgx('动态目标与力量',this.dtmbyllStyleConfig)
    }

    // state设置-空间关系聚合-固定目标与设施
    setPlotState_kjgx_gdmbyss(){
        this.setPlotState_kjgx('固定目标与设施',this.gdmbyssStyleConfig)
    }

    setPlotState_kjgx(type,styleConfig){
        const spaceConfigData = this.U.jps(this.P.SA.spaceSetData)
        const levelIndex = {
            '无':0,
            '一级分类':1,
            '二级分类':2,
            '三级分类':3,
            '四级分类':4,
        }[spaceConfigData[type].aggregationType]
        if(this.plotTypeDict[`AE${type}`])this.plotTypeDict[`AE${type}`].forEach(itemPlot=>{
            const groupName = styleConfig[itemPlot.aggregationInfo.equipType].nameList.slice(0,levelIndex).join('-')
            for(let styleId in itemPlot._styleNodeManager.objectMap){
                const itemStyle = itemPlot._styleNodeManager.objectMap[styleId]
                if(itemStyle.rtti === 'QTSymbolStyle'){
                    itemStyle['AEClusterGroup'] = `AE${type}-${groupName}`
                    itemStyle['cluster-code'] = spaceConfigData[type].plotId
                }
            }
        })
    }

    eachConfigData(aeType,type,configData,callback){
        if(this.plotTypeDict[type])this.plotTypeDict[type].forEach(itemPlot=>{
            configData.forEach(item=>{
                for(let i in item){
                    if(!['编队/群聚合','层级名称'].includes(i)){
                        const itemCommandList = []
                        for(let styleId in itemPlot._styleNodeManager.objectMap){
                            const itemStyle = itemPlot._styleNodeManager.objectMap[styleId]
                            callback(itemStyle,item,i,itemPlot,itemCommandList)
                        }
                        this.MU.registerPlotState(itemPlot,`${aeType}-${type}-${item['层级名称'].name}-${i}`,itemCommandList)
                    }
                }
            })
        })
    }

    // state设置-分层分级聚合设置-动态目标与力量
    setPlotState_fcfj_dtmbyll(){
        const styleConfig = this.dtmbyllStyleConfig
        const configData = this.P.D.addContinueToZoomLevelTreeData(this.U.jps(this.DATAPASSAGE('aggregationEdit:ZA','DTMBLLZoomLevelTreeData')))
        this.eachConfigData('fcfj','AE动态目标与力量',configData,(itemStyle,item,i,itemPlot,itemCommandList)=>{
            const groupLevel = styleConfig[itemPlot.aggregationInfo.equipType].groupLevel
            // 动态目标与力量的等级是依靠本身配置而不是数据中的等级
            groupLevel ? itemPlot.aggregationInfo.level = ['', '一级', '二级', '三级', '四级'][groupLevel] : itemPlot.aggregationInfo.level = ''
            if (item[i].id || item[i].continue) { 
                if(itemStyle.rtti.includes('symbol') || itemStyle.rtti.includes('Symbol')){
                    let plotCode = "10:202010000100"
                    if (this.P.D.tableHeadDict[item[i].typeId]
                        && styleConfig[itemPlot.aggregationInfo.equipType]
                        && styleConfig[itemPlot.aggregationInfo.equipType][this.P.D.tableHeadDict[item[i].typeId]]
                        && styleConfig[itemPlot.aggregationInfo.equipType][this.P.D.tableHeadDict[item[i].typeId]].plotId) {
                        plotCode = styleConfig[itemPlot.aggregationInfo.equipType][this.P.D.tableHeadDict[item[i].typeId]].plotId
                    }
                    const plotItem = this.MS.getDataFromPlotDict(plotCode)
                    itemCommandList.push(...this.MU.createModifyCmdByOption(itemStyle, { 'visible':true,'scale':item[i].plotZoom, 'type':plotCode, 'width':plotItem?plotItem.width:0, 'height':plotItem?plotItem.height:0 } ))
                }
                if(itemStyle.rtti.includes('label') || itemStyle.rtti.includes('Label')){
                    itemCommandList.push(...this.MU.createModifyCmdByOption(itemStyle, { 'visible':true,'label-visible':Boolean(item[i].textMark), 'scale':item[i].markZoom } ))
                }
            } else {
                itemCommandList.push(...this.MU.createModifyCmdByOption(itemStyle, { 'visible':false } ))
            }
        })
    }

    // state设置-分层分级聚合设置-固定目标与设施
    setPlotState_fcfj_gdmbyss(){
        const styleConfig = this.gdmbyssStyleConfig
        const configData = this.P.D.addContinueToZoomLevelTreeData(this.U.jps(this.DATAPASSAGE('aggregationEdit:ZA', 'GDMBSSZoomLevelTreeData')))
        this.eachConfigData('fcfj', 'AE固定目标与设施', configData, (itemStyle, item, i, itemPlot, itemCommandList) => {
            if (item[i].id || item[i].continue) { 
                if(itemStyle.rtti.includes('symbol') || itemStyle.rtti.includes('Symbol')){
                    let plotCode = "10:202010000100"
                    if (this.P.D.tableHeadDict[item[i].typeId]
                        && styleConfig[itemPlot.aggregationInfo.equipType]
                        && styleConfig[itemPlot.aggregationInfo.equipType][this.P.D.tableHeadDict[item[i].typeId]]
                        && styleConfig[itemPlot.aggregationInfo.equipType][this.P.D.tableHeadDict[item[i].typeId]].plotId) {
                        plotCode = styleConfig[itemPlot.aggregationInfo.equipType][this.P.D.tableHeadDict[item[i].typeId]].plotId
                    }
                    const plotItem = this.MS.getDataFromPlotDict(plotCode)
                    itemCommandList.push(...this.MU.createModifyCmdByOption(itemStyle, { 'visible':true,'scale':item[i].plotZoom, 'type':plotCode, 'width':plotItem?plotItem.width:0, 'height':plotItem?plotItem.height:0 } ))
                }
                if(itemStyle.rtti.includes('label') || itemStyle.rtti.includes('Label')){
                    itemCommandList.push(...this.MU.createModifyCmdByOption(itemStyle, { 'visible':true,'label-visible':Boolean(item[i].textMark), 'scale':item[i].markZoom } ))
                }
            }else {
                itemCommandList.push(...this.MU.createModifyCmdByOption(itemStyle, { 'visible':false } ))
            }
            
        })
    }

    // state设置-分层分级聚合设置-战场环境
    setPlotState_fcfj_zchj(){
        const configData = this.P.D.addContinueToZoomLevelTreeData(this.U.jps(this.DATAPASSAGE('aggregationEdit:ZA','ZCHJZoomLevelTreeData')))
        this.eachConfigData('fcfj', 'AE战场环境', configData, (itemStyle, item, i, itemPlot, itemCommandList) => {
            if (item[i].id || item[i].continue){
                if(itemStyle.rtti.includes('label') || itemStyle.rtti.includes('Label')){
                    itemCommandList.push(...this.MU.createModifyCmdByOption(itemStyle, { 'visible':true,'label-visible':Boolean(item[i].textMark), 'scale':item[i].markZoom } ))
                }
                const allParams = itemStyle.allParams()
                if(allParams['line-width']){
                    itemCommandList.push(...this.MU.createModifyCmdByOption(itemStyle, { 'visible':true,'line-width':item[i].edgeWidth } ))
                }
            } else {
                itemCommandList.push(...this.MU.createModifyCmdByOption(itemStyle, { 'visible':false } ))
            } 
        })
    }
}

export { aggregationZoomend }