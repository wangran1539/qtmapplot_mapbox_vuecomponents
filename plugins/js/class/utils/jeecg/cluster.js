// 聚合
import { utilsBase } from '../utils'

class clusterChildrenUtil extends utilsBase{
    constructor({ QP, parent }){
        super({ QP })
        this.rtti = 'clusterChildrenUtil'
        this.P = parent

        this.emitConfig = {
            applyStyleDictChange:'applyStyleDict',
            ruleDataMapChange:'ruleDataMap',
            classTreeMapChange:'classTreeMap'
        }

        // 聚合分类数据
        this.classTreeData = []
        this.classTreeMap = {}
        this.classIdDict = {}


        // new
        // 根样式节点字典
        this.rootStyleDict = {}
        // 根节点类型字典
        this.root_typeDict = {
            warData:'作战数据',
            eventTopic:'事件专题'
        }
        // 应用样式字典
        this.applyStyleDict = {}
        // 规则数据
        this.ruleDataMap = {}
        // 规则延时器
        this.ruleDataMapChangeTimeOut = null

        this.operatorList = [
            { label:'大于', value:'more' },
            { label:'小于', value:'less' },
            { label:'等于', value:'equal' },
            { label:'全等于', value:'all_equal' },
            { label:'大于等于', value:'more_equal' },
            { label:'小于等于', value:'less_equal' },
            { label:'含有', value:'includes' },
            { label:'存在于', value:'in' },
        ]
        
        this.operatorDict = {
            'more':'>',
            'less':'<',
            'equal':'==',
            'all_equal':'===',
            'more_equal':'>=',
            'less_equal':'<=',
            'includes':'includes',
            'in':'in',
        }

        this.initData()

        this.MU.sdkLoaded({ callback:(()=>{
            this.M.on('zoomend',e=>{
                this.MS._stateDataPool.setData({ zoom: this.M.getZoom() })
            })
            this.MS.sourceLayerManager.clusterOptions.default['clusterRadius'] = 20
        })})
    }

    initData(){
        Promise.all([
            this.initTreeClassList(),
            this.searchRootStyle(),
            this.clusterRuleGet()
        ]).then(resList=>{
            
            resList[2].forEach(v=>{
                this.ruleDataMap[v.id] = v
            })
            this.ruleDataMapChange()
            this.initComplete()
        })
    }

    async initTreeClassList(){//聚合分类数据
        const resList = await this.clusterClassRootGet()
        let classTreeMap = {}
        let linkClassList = []
        resList.forEach(v=>{
            classTreeMap[v.id] = v
            if(v.link_class_info){
                linkClassList.push(v)
            }
        })
        for(let i=0;i<linkClassList.length;i++){
            const item = linkClassList[i]
            let itemList = []
            const linkClassInfo = JSON.parse(item.link_class_info)
            try {
                if(linkClassInfo.type === 'jeecg'){
                    const itemRes = await this.P.postData(linkClassInfo.data)
                    itemList = itemRes?.data?.result?.records || []
                }else{
                    const itemRes = await this.R[linkClassInfo.type](linkClassInfo.url,linkClassInfo.param)
                    itemList = itemRes?.data?.data || []
                }
                console.log(itemList,'itemList')
            } catch (e) {
                // 外链接口失败只影响该分类的子数据，不能阻断整棵聚合分类树
                console.warn('[cluster] 外链分类数据拉取失败', item.id, linkClassInfo.url, e)
            }
            const pidKey = linkClassInfo.pidKey || 'pid'
            this.U.eachTreeData({
                tree:itemList,
                callback:v=>{
                    if((!v[pidKey]) || v[pidKey] === '0'){
                        classTreeMap[v.id] = { ...v, pid:item.id, class_id:v.id }
                    }else{
                        classTreeMap[v.id] = { ...v, pid:v[pidKey], class_id:v.id }
                    }
                }
            })
        }
        this.classTreeMap = classTreeMap
        this.refreshClassTreeMap()
        return
    }



    refreshClassTreeMap(){
        const that = this
        function eachClassTreeData(list,bind_source,link_data_info){
            list.forEach((item,index)=>{
                if(item.children && item.children.length){
                    eachClassTreeData(item.children, item.bind_source || bind_source, item.link_data_info || link_data_info)
                }
                if(parent && !item.bind_source){
                    item.bind_source = bind_source
                }
                if(parent && !item.link_data_info){
                    item.link_data_info = link_data_info
                }
                that.classTreeMap[item.id] = item
                // console.log(item.name,item.link_data_info)
            })
        }
        const treeData = this.DU.listToTree({ list: Object.values(this.classTreeMap), pid: '0', orderKey:'class_order' })
        eachClassTreeData(treeData)
        // console.log(treeData);
        this.classTreeData = treeData
        let classIdDict = {}
        for(let i in this.classTreeMap){
            const item = this.classTreeMap[i]
            if(item.class_id)classIdDict[item.class_id] = item
        }
        this.classIdDict = classIdDict
        this.emit('classTreeMapChange')
    }

    getClusterIdByClassId(classId){
        const classItem = this.classTreeMap[classId]
        if(classItem.data_keys || classItem.class_keys){
            return classItem
        }else{
            return this.getClusterIdByClassId(classItem.pid)
        }
    }

    // 获取应用规则的根节点
    getApplyRuleRootNodeByClassId(clusterClassItemId){
        let clusterRootNode;
        for(let i in this.ruleDataMap){
            const item = this.ruleDataMap[i]
            if(item.pid === 'root' && item.class_id === clusterClassItemId && item.apply_flag){
                clusterRootNode = item
            }
        }
        return clusterRootNode
    }

    // 通过规则根节点id获取规则数据
    getRuleValueListByRuleRootId(ruleId){
        let ruleValueList = []
        for(let i=0;i<8;i++){ ruleValueList.push({rule:{ key:'', operator:'', value:'', style:'' }}) }
        for(let i in this.ruleDataMap){
            const item = this.ruleDataMap[i]
            if(item.pid === ruleId){
                ruleValueList[item.rule_index] = { ...item, rule:JSON.parse(item.rule) }
            }
        }
        return ruleValueList
    }

    // 获取应用样式的根节点，通过可聚合的分类id
    getApplyRootStyleNodeByClusterClassId(clusterClassId){
        let applyRootStyleNode;
        for(let i in this.rootStyleDict){
            const item = this.rootStyleDict[i]
            if(item.apply_flag && item.class_id === clusterClassId){
                applyRootStyleNode = item
            }
        }
        return applyRootStyleNode
    }

    setStateAndSwitchRule(plot){
        const clusterInfo = plot.clusterInfo
        const classId = clusterInfo.category_id
        const classItem = this.classIdDict[classId]
        const clusterClassItem = this.getClusterIdByClassId(classItem.id)
        const clusterRootNode = this.getApplyRuleRootNodeByClassId(clusterClassItem.id);
        // 状态切换信息
        let stateInfo = {}
        for(let i in clusterInfo){
            stateInfo[`data_${i}`] = clusterInfo[i]
        }
        for(let i in classItem){
            stateInfo[`class_${i}`] = classItem[i]
        }
        if(clusterRootNode){
            const ruleValueList = this.getRuleValueListByRuleRootId(clusterRootNode.id)
            const mapLevelList = this.DATAPASSAGE('mapLevel','currentLevelList')
            // 标号状态字典
            let stateDict = { hide:[] }
            // 切换标号状态的字典
            let stateRule = {}
            let symbolStyle;
            for(let i in plot._styleNodeManager.objectMap){
                const itemStyle = plot._styleNodeManager.objectMap[i]
                if(itemStyle.rtti === "QTSymbolStyle")symbolStyle = itemStyle
                stateDict.hide.push(...this.MU.createModifyCmdByOption(itemStyle,{ visible:false }))
            }
            if(clusterRootNode.space_cluster_flag)symbolStyle['cluster-group'] = 'cluster'
            const applyRootStyleNode = this.getApplyRootStyleNodeByClusterClassId(clusterClassItem.id)
            if(applyRootStyleNode){
                const applyStyleDict = this.getApplyStyleDictByTypeAndClassId(applyRootStyleNode.root_type, applyRootStyleNode.id)
                if(applyStyleDict[classItem.id]){
                    const itemStyleConfig = JSON.parse(applyStyleDict[classItem.id].style)
                    for(let i=0;i<8;i++){
                        const mapLevelItem = mapLevelList[i]
                        const ruleItem = ruleValueList[i]
                        for(let ri in ruleItem.rule){
                            stateRule[`${ri}${i}`] = [
                                '&&',
                                ['pool_zoom','>=',mapLevelItem.startValue],
                                ['pool_zoom','<',mapLevelItem.endValue],
                                ruleItem.rule[ri]
                            ]
                            stateDict[`${ri}${i}`] = this.MU.createModifyCmdByOption(symbolStyle,{ type:itemStyleConfig[ri] })
                        }
                    }
                }
                for(let i in stateDict){
                    this.MU.registerPlotState(plot,i,stateDict[i])
                }
                plot.stateManager.registerSwitchRule(stateRule)
                plot.stateInfo = stateInfo
            }
        }
    }

    evaluateItem(nowValue, operator, targetValue){
        var returnValue = false
        switch(operator){
            case '===':
                returnValue = nowValue === targetValue
                break;
            case '==':
                returnValue = nowValue == targetValue
                break;
            case '!=':
                returnValue = nowValue != targetValue
                break;
            case '!==':
                returnValue = nowValue !== targetValue
                break;
            case '>':
                returnValue = nowValue > targetValue
                break;
            case '>=':
                returnValue = nowValue >= targetValue
                break;
            case '<':
                returnValue = nowValue < targetValue
                break;
            case '<=':
                returnValue = nowValue <= targetValue
                break;
            case 'includes':
                returnValue = targetValue.indexOf(nowValue) !== -1
                break;
            default:
                console.error('错误类型',itemRule[1],'QTStateDataPool')
                break;
        }
        return returnValue
    }

    getApplyStyleDictByTypeAndClassId(type,classId){
        let returnObj = {}
        if(this.applyStyleDict[`${type}${classId}`]){
            returnObj = this.U.jps(this.applyStyleDict[`${type}${classId}`])
        }
        return returnObj
    }

    eachTreeData({ tree, key = 'children', callback,indexs = [], parent = {}, rootId, columnItemKey, type, classId }){
        const styleDataMap = this.getApplyStyleDictByTypeAndClassId(type, classId)
        tree.forEach((item,index)=>{
            const itemStyleData =  styleDataMap[item.id]
            const itemFlag = (!itemStyleData) || rootId === item.id || (!itemStyleData.self_add.includes(columnItemKey))
            if(itemFlag)callback(item,[...indexs,index],parent)
            if(item[key] && item[key].length && itemFlag){
                this.eachTreeData({ tree:item[key], key, callback,indexs:[...indexs,index], parent:item, rootId, columnItemKey, type, classId })
            }
        })
    }

    // style的批量新增或修改
    async styleSaveOrUpdate(type,classId,list){
        let copyDict = this.U.jps(this.applyStyleDict[`${type}${classId}`])
        let addList = []
        list.forEach(item=>{
            if(copyDict[item.class_id]){
                copyDict[item.class_id] = { ...copyDict[item.class_id], ...item }
                this.clusterStylePut(copyDict[item.class_id])
            }else{
                addList.push(item)
            }
        })
        const resList = await Promise.all(addList.map(v=>this.clusterStyleAdd(v)))
        for(let i=0;i<resList.length;i++){
            copyDict[addList[i].class_id] = { ...addList[i], id:resList[i] }
        }
        this.applyStyleDict[`${type}${classId}`] = copyDict
        this.emit('applyStyleDictChange')
        return resList
    }

    // 查询pid为root的style
    async searchRootStyle(){
        const res = await this.clusterStyleGet('root')
        let rootStyleDict = {}
        let applyList = []
        if(res)res.forEach(item=>{
            rootStyleDict[item.id] = item
            if(item.apply_flag)applyList.push(item)
        })
        await this.searchStyleByRootList(applyList)
        this.rootStyleDict = rootStyleDict
        return 
    }


    async searchStyleByRootList(rootStyleList){
        if(rootStyleList.length){
            await Promise.all(rootStyleList.map(v=>this.searchStyleByRoot(v)))
            this.emit('applyStyleDictChange')
        }
        return
    }

    // 根据根节点id查询子样式
    async searchStyleByRoot(rootStyle){
        const res = await this.clusterStyleGet(rootStyle.id)
        let returnObj = {}
        if(res)res.forEach(v=>{
            returnObj[v.class_id] = v
        })
        this.applyStyleDict[`${rootStyle.root_type}${rootStyle.id}`] = returnObj
        return returnObj
    }

    // 根据root_type和class_id获取根节点样式列表
    async getRootStyleListByTypeAndClassId(type, classId){
        if(this.root_typeDict[type]){
            let returnList = []
            for(let i in this.rootStyleDict){
                const item = this.rootStyleDict[i]
                if(item.root_type === type && item.class_id === classId){
                    returnList.push(item)
                }
            }
            if(returnList.length === 0){
                const saveRootItem = { class_id:classId, pid:'root', name:`默认${this.root_typeDict[type]}样式`, root_type:type, apply_flag:1 }
                const resId =  await this.clusterStyleAdd(saveRootItem)
                this.rootStyleDict[resId] = { ...saveRootItem, id:resId }
                this.searchStyleByRootList([this.rootStyleDict[resId]])
                returnList.push(this.rootStyleDict[resId])
            }
            return returnList
        }else{
            console.error(`错误类型${type}请在root_typeDict添加配置plugins/js/class/utils/jeecg/cluster.js`)
            return 
        }
    }

    getTreeDataByName(name){
        return this.classTreeData.find(v=>v.name === name)
    }
    async clusterStyleGet(pid){
        let data = {
            url: `online/cgform/api/getData/10477611d23d484bbf33c45de6ff4e04?hasQuery=true&pid=${pid}&column=id&order=asc&pageSize=-521`,
            requestMethod: "get",
        }
        const res = await this.P.postData(data);
        return res.data.result.records
    }

    async clusterClassRootGet() {
        let data = {
            url: "online/cgform/api/getTreeData/2e38780c7c4b494589b3a8ce89014c60?column=id&order=asc&pageSize=-521",
            requestMethod: "get",
        }
        const res = await this.P.postData(data);
        return res.data.result.records || []
    }

    async clusterClassAdd(param){
        let data = {
            url: "online/cgform/api/form/2e38780c7c4b494589b3a8ce89014c60?tabletype=1",
            requestMethod: "post",
            data:param
        }
        const res = await this.P.postData(data);
        const classId = res.data.result
        this.classTreeMap[classId] = { ...param, id:classId, nodeType:'' }
        this.refreshClassTreeMap()
        return classId
    }

    async clusterClassDelete(id) {
        let data = {
            url: `online/cgform/api/form/2e38780c7c4b494589b3a8ce89014c60/${id}`,
            requestMethod: "delete",
        }
        await this.P.postData(data);
        delete this.classTreeMap[id]
        this.refreshClassTreeMap()
        return id
    }

    async clusterClassPut(param){
        let data = {
            url: "online/cgform/api/form/2e38780c7c4b494589b3a8ce89014c60?tabletype=1",
            requestMethod: "put",
            data:param
        }
        await this.P.postData(data);
        this.classTreeMap[param.id] = Object.assign(this.classTreeMap[param.id], param)
        return this.classTreeMap[param.id]
    }

    async clusterStyleAdd(param){
        let data = {
            url: "online/cgform/api/form/10477611d23d484bbf33c45de6ff4e04?tabletype=1",
            requestMethod: "post",
            data:param
        }
        const res = await this.P.postData(data);
        return res.data.result
    }

    async clusterStylePut(param){
        let data = {
            url: "online/cgform/api/form/10477611d23d484bbf33c45de6ff4e04?tabletype=1",
            requestMethod: "put",
            data:param
        }
        const res = await this.P.postData(data);
        return res.data.result
    }

    async clusterStyleDelete(type,classId,item) {
        let data = {
            url: `online/cgform/api/form/10477611d23d484bbf33c45de6ff4e04/${item.id}`,
            requestMethod: "delete",
        }
        await this.P.postData(data);
        delete this.applyStyleDict[`${type}${classId}`][item.class_id]
        this.emit('applyStyleDictChange')
        return item.id
    }

    async clusterRuleGet(){
        let data = {
            url: `online/cgform/api/getData/b44a034a520646f09a8648e875102e33?hasQuery=true&column=id&order=asc&pageSize=-521`,
            requestMethod: "get",
        }
        const res = await this.P.postData(data);
        return res.data.result.records || []
    }

    async clusterRuleAdd(param){
        const defaultParam = { pid:'', class_id:'', name:'', rule:'' }
        const saveParam = { ...defaultParam, ...param }
        let data = {
            url: "online/cgform/api/form/b44a034a520646f09a8648e875102e33?tabletype=1",
            requestMethod: "post",
            data:saveParam
        }
        const res = await this.P.postData(data);
        this.ruleDataMap[res.data.result] = { ...saveParam, id:res.data.result }
        this.ruleDataMapChange()
        return res.data.result
    }

    async clusterRulePut(param){
        this.ruleDataMap[param.id] = { ...this.ruleDataMap[param.id], ...param }
        let data = {
            url: "online/cgform/api/form/b44a034a520646f09a8648e875102e33?tabletype=1",
            requestMethod: "put",
            data:this.ruleDataMap[param.id]
        }
        this.ruleDataMapChange()
        const res = await this.P.postData(data);
        return res.data.result
    }

    ruleDataMapChange(){
        clearTimeout(this.ruleDataMapChangeTimeOut)
        this.ruleDataMapChangeTimeOut = setTimeout(()=>{
            this.emit('ruleDataMapChange')
        },150)
    }

    clusterRuleSaveOrUpdate(list){
        list.forEach(item=>{
            if(item.id){
                this.clusterRulePut(item)
            }else{
                this.clusterRuleAdd(item)
            }
        })
    }

    

    

    
}
export { clusterChildrenUtil }