// 场景
import { utilsBase } from '../utils'

class sceneChildrenUtil extends utilsBase{
    constructor({ QP, parent }){
        super({ QP })
        this.rtti = 'sceneChildrenUtil'
        this.P = parent

        this.emitConfig = {
            'sceneUserInfoMapChange':'sceneUserInfoMap'
        }

        this.sceneUserInfoMap = {}
        // 只有和场景本身绑定使用根节点
        this.rootNode = null
        // 绑定字典已废除，留着注释查看关系↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓
        // 绑定类型字典，只有在这里配置的类型才能绑定
        // this.bindTypeDict = {
        //     'data':'shujutixiid',//'数据/体系',
        //     'monitor':'jiankongtaishiid',//'监控态势',
        //     'theme':'jiankongzhuantiid',//'专题统计',
        //     'info':'fudongxinxiid',//'浮动信息',
        //     'event':'eventtopicid',//'事件专题',
        // }
        // ↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑
        // 单一节点下的数据可能来自各个功能
        // 每个功能的上图方法和获取名称的方法都不同
        // 所以绑定的数据来自于哪个功能也需要记录
        this.bindSourceDict = {
            'warData': 'shujutixiid',//作战数据
            'statisticalChart':'jiankongzhuantiid',//统计图表
            'meteorologyHydrology':'shujutixiid',//战场环境中的气象水文数据
            'surveyingGeography':'shujutixiid',//战场环境中的测绘地理数据
            'eventTopic':'jiankongzhuantiid',//专题统计
            'test':'fudongxinxiid',//测试
            'monitoringSituation':'jiankongtaishiid',//监控态势
            'replayBQData': 'fudongxinxiid', // 兵棋复盘数据
            'replayEventData': 'fudongxinxiid', // 事件复盘数据
            'replayChartData': 'fudongxinxiid' // 图表复盘数据
        }

        this.bindNodes = {}
        this.bindTimeout = null
        this.unbindNodes = {}
        this.unbindTimeout = null

        this.sceneUserInfoMapChangeTimeOut = null

        // this.init() 在plugins\js\class\uiDirectory\scene\plotManage\tree.js中调用了
    }

    init () {
        this.initOver = false
        this.P.initCompleted().then(() => {
            this.scene_user_infoRead().then(res => {
                let createFlag = true
                if (res && res.length) {
                    this.rootNode = res.find(v => v.scene_root)
                    if (this.rootNode) {
                        let sceneUserInfoMap = {}
                        res.forEach(v => {
                            sceneUserInfoMap[v.id] = v
                        })
                        this.sceneUserInfoMap = sceneUserInfoMap
                        this.sceneUserInfoMapChange()
                        createFlag = false
                        this.initComplete()    
                    }
                }
                if(createFlag){
                    this.scene_user_infoCreate({scene_root:1}).then(() => {
                        this.sceneUserInfoMapChange()
                        this.init()
                    })
                }
            })    
        })
    }

    sceneUserInfoMapChange(){
        clearTimeout(this.sceneUserInfoMapChangeTimeOut)
        this.sceneUserInfoMapChangeTimeOut = setTimeout(() => {
            this.emit('sceneUserInfoMapChange')
        }, 300);
    }

    getBindInfoMap () { 
        let returnObj = {}
        for (let i in this.sceneUserInfoMap) {
            const item = this.sceneUserInfoMap[i]
            if(item.bind_id)returnObj[item.bind_id] = item
        }
        return returnObj
    }

    async scene_user_infoRead(){
        let data = {
            url: `online/cgform/api/getData/73add1d11d9f4182ae4784227aafb6fe?hasQuery=true&scene_id=${this.DATAPASSAGE('plotManage','scenesInfo').id}&user_id=${this.P.userInfo.userId}&column=id&order=asc&pageSize=-521`,
            requestMethod: "get",
        }
        const res = await this.P.postData(data)
        return res.data.result.records
    }

    async scene_user_infoCreate (param) { 
        const node = {
            user_id:this.P.userInfo.userId,
            scene_id: this.DATAPASSAGE('plotManage', 'scenesInfo').id,
            ...param
        }
        
        const data = {
            url: `online/cgform/api/form/73add1d11d9f4182ae4784227aafb6fe?tabletype=1`,
            requestMethod: "post",
            data: node
        }
        const res = await this.P.postData(data)
        const nodeId = res.data.result
        this.sceneUserInfoMap[nodeId] = { ...node, id:nodeId }
        this.sceneUserInfoMapChange()
        return nodeId
    }

    async scene_user_infoDelete (param) {
        if(this.sceneUserInfoMap[param.id]){
            delete this.sceneUserInfoMap[param.id]
            this.sceneUserInfoMapChange()
        }else{
            return
        }
        const data = {
            url: `online/cgform/api/form/73add1d11d9f4182ae4784227aafb6fe/${param.id}`,
            requestMethod: "delete",
        }
        return await this.P.postData(data)
    }

    // 场景根节点更新
    async scene_user_infoRootUpdate (param) { 
        this.rootNode = { ...this.rootNode, ...param }
        this.sceneUserInfoMap[this.rootNode.id] = this.rootNode
        this.sceneUserInfoMapChange()
        const data = {
            url:`online/cgform/api/form/73add1d11d9f4182ae4784227aafb6fe?tabletype=1`,
            requestMethod: "put",
            data:this.rootNode
        }
        return await this.P.postData(data)
    }

    // 单个场景用户更新
    async scene_user_infoUpdate (param) { 
        this.sceneUserInfoMap[param.id] = { ...this.sceneUserInfoMap[param.id], ...param }
        this.sceneUserInfoMapChange()
        let data = {
            url:`online/cgform/api/form/73add1d11d9f4182ae4784227aafb6fe?tabletype=1`,
            requestMethod: "put",
            data:this.sceneUserInfoMap[param.id]
        }
        return await this.P.postData(data)
    }

    getBindListBySource (source) { 
        let returnList = []
        if (this.bindSourceDict[source]) {
            for (let i in this.sceneUserInfoMap) {
                const item = this.sceneUserInfoMap[i]
                if(item.bind_source === source)returnList.push(item)
            }    
        } else {
            console.error(`错误类型${source}plugins/js/class/utils/jeecg/scene.js`)
        }
        return returnList
    }

    bindNodesToScene(nodes, bindSource) {
        if(!this.bindSourceDict[bindSource]){
            console.error(`错误bindSource${bindSource}plugins/js/class/utils/jeecg/scene.js`)
            return
        }
        nodes.forEach(v => {
            v.bind_source = bindSource
            if(this.unbindNodes[v.bind_id]){
                delete this.unbindNodes[v.bind_id]
            }else{
                this.bindNodes[v.bind_id] = v
            }
        })
        clearTimeout(this.bindTimeout)
        this.bindTimeout = setTimeout(()=>{
            let createList = []
            let bindSourceRefreshList = []
            let bindSourceListMap = {}
            for(let i in this.bindNodes){
                const node = this.bindNodes[i]
                if(!bindSourceListMap[node.bind_source])bindSourceListMap[node.bind_source] = this.getBindListBySource(node.bind_source).map(v=>v.bind_id)
                if(!bindSourceRefreshList.includes(node.bind_source))bindSourceRefreshList.push(node.bind_source)
                if (!bindSourceListMap[node.bind_source].includes(node.bind_id)) {
                    createList.push(this.scene_user_infoCreate(node))
                }
            }
            this.bindNodes = {}
            Promise.all(createList).then(ids=>{
                this.METHODPASSAGE('plotManage','changeTreeNodeShowIds',ids)
                bindSourceRefreshList.forEach(v=>{
                    this.METHODPASSAGE('plotManage:PMT','refreshTreeDataByBindSource',v)
                    this.METHODPASSAGE('plotManage:PMT','refreshPlotByBindSource',v)
                })
            })
        },100)
    }

    unBindNodesToScene (nodes, bindSource) { 
        nodes.forEach(v=>{
            v.bind_source = bindSource
            if(this.bindNodes[v.bind_id]){
                delete this.bindNodes[v.bind_id]
            }else{
                this.unbindNodes[v.bind_id] = v
            }
        })
        clearTimeout(this.unbindTimeout)
        this.unbindTimeout = setTimeout(() => {
            const bindInfoMap = this.getBindInfoMap()
            let ids = []
            let bindSourceRefreshList = []
            for (let i in this.unbindNodes) {
                const node = this.unbindNodes[i]
                if(!bindSourceRefreshList.includes(node.bind_source))bindSourceRefreshList.push(node.bind_source)
                if (bindInfoMap[i]) {
                    this.scene_user_infoDelete(bindInfoMap[i])
                    ids.push(bindInfoMap[i].id)
                }
            }
            this.unbindNodes = {}
            this.METHODPASSAGE('plotManage','changeTreeNodeShowIds',ids,false)
            bindSourceRefreshList.forEach(v=>{
                this.METHODPASSAGE('plotManage:PMT','refreshTreeDataByBindSource',v)
                this.METHODPASSAGE('plotManage:PMT','refreshPlotByBindSource',v)
            })
        },100)
    }

    bindMapStyle(d) {
        let data = {
            url: "online/cgform/api/form/c5eb2b8cc6ca4507b6373dccc051c5b0?tabletype=1",
            requestMethod: d.id?"put":"post",
            data: d
        }
        return this.P.postData(data)
    }

    getMapStyle(scene_id) {
        let data = {
            url:`online/cgform/api/getData/c5eb2b8cc6ca4507b6373dccc051c5b0?hasQuery=true&scene_id=${scene_id}&column=id&order=asc&pageSize=-521`,
            requestMethod: "get",
        }
        return this.P.postData(data)
    }

}

export { sceneChildrenUtil }