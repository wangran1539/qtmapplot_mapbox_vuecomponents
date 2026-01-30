import { uiBase } from '@p/js/class/ui/ui.js'
import { groupNodedelet, groupNodeAdd, nodeSave, tsScenesScenarioGetScenarioById, getLatestScenairoAndControls, updateLatestScenairoAndControls, nodeChangeorder, nodeUpsert } from '@p/http/qtPlotManage'

class plotManageApi extends uiBase{
    constructor({ QP, parent }){
        super({ QP })
        this.P = parent
        this.rtti = 'plotManageApi'
        this.nodeUpdateBatchesMap = {}
    }
    // 根据id查询场景信息
    tsScenesScenarioGetScenarioOnlyById(){
        return this.R.get(this.UC.baseUrl + `tsScenesScenario/getScenarioOnlyById?id=${this.P.scenesInfo.id}`)
    }
    // 查询场景关联标绘列表接口
    tsRScenarioNodeList(){
        return this.R.get(this.UC.baseUrl + `tsRScenarioNode/list?scenarioId=${this.P.scenesInfo.id}`)
    }
    // 分页查询标会图数据
    nodeGetListByPage(nodeId,pageNum,pageSize){
        return this.R.get(this.UC.baseUrl + `node/getListByPage?nodeId=${nodeId}&pageSize=${pageSize}&pageNum=${pageNum}&orderByColumn=id`)
    }
    // 获取场景树的树形结构数据
    tsScenesScenarioGetScenarioById(){
        return tsScenesScenarioGetScenarioById(this.R,this.UC,this.P.scenesInfo.id)
    }
    // 获取上一次的场景id
    getLatestScenairoAndControls(){
        return getLatestScenairoAndControls(this.R,this.UC)
    }
    // 向后端存储场景树状态
    updateLatestScenairoAndControls(){
        return updateLatestScenairoAndControls(this.R,this.UC,{
            "scenarioId": this.P.scenesInfo.id,
            "activateThematicMapId": this.P.activateThematicMapId,
            "expandIds": this.P.controls.expandIds,
            "lockIds": this.P.controls.lockIds,
            "treeNodeShowIds": this.P.controls.treeNodeShowIds
        })
    }
    // 场景和标绘图批量绑定
    tsRScenarioNodeSaveOrUpdateBatch(data){
        return this.R.post(this.UC.baseUrl + `tsRScenarioNode/saveOrUpdateBatch`, data.map(v=>{
            return {
                scenarioId: this.P.scenesInfo.id,
                nodeId: v.id,
                orders:v.order!==undefined?v.order:null
            }
        }))
    }
    //场景和标绘图绑定
    tsRScenarioNodeSaveOrUpdate(data) {
        return this.R.post(this.UC.baseUrl + `tsRScenarioNode/saveOrUpdate`,{
            scenarioId: this.P.scenesInfo.id,
            nodeId: data.id,
            orders:data.order!==undefined?data.order:null
        })
    }
    // 添加或更新一个节点
    nodeUpsert(data) {
        return nodeUpsert(this.R,this.UC,data)
    }
    // 批量保存
    nodeSave(list){
        return nodeSave(this.R,this.UC,list)
    }
    // 批量删除
    nodeDeleteBatchs(ids){
        return this.R.post(this.UC.baseUrl + `node/deleteBatchs`, ids)
    }
    // 批量编辑
    nodeUpdateBatches (list) {
        clearTimeout(this.nodeUpdateBatchesTimeout)
        const newList = JSON.parse(JSON.stringify(list))
        newList.forEach(v => {
            if (this.nodeUpdateBatchesMap[v.id]) {
                this.nodeUpdateBatchesMap[v.id] = { ...this.nodeUpdateBatchesMap[v.id], ...v,  }
            } else {
                this.nodeUpdateBatchesMap[v.id] = v
            }
            if (this.nodeUpdateBatchesMap[v.id].style && this.nodeUpdateBatchesMap[v.id].style[0] === '{') {
                this.nodeUpdateBatchesMap[v.id].style = window.btoa(encodeURIComponent(this.nodeUpdateBatchesMap[v.id].style))
            }
        })
        this.nodeUpdateBatchesTimeout = setTimeout(() => {
            clearTimeout(this.nodeUpdateBatchesTimeout)
            const paramList = Object.values(this.nodeUpdateBatchesMap)
            if(paramList.length)this.R.post(this.UC.baseUrl + `node/updateBatches`, paramList)
            this.nodeUpdateBatchesMap = {}
        },100)
    }
    // 添加编组
    groupNodeAdd(data){
        return groupNodeAdd(this.R,this.UC,data)
    }
    // 解散编组
    groupNodedelet(data){
        return groupNodedelet(this.R,this.UC,data)
    }

    // 修改树节点顺序
    // {
    //     "sourceId": 拖拽的节点id，准备改变它的排序序号
    //     "targetId": 打算拖到这个节点id的后面或里面
    //     "changeType": node type类型：0、未知/默认值；1、专题/root图层节点；2、图层节点；3、标绘节点；4、组合编组节点；5、父子编组节点
    // }
    nodeChangeorder(data) {
        return nodeChangeorder(this.R,this.UC,data)
    }

    // 修改标绘图顺序
    nodeChangeRootOrder(data) {
        data.scenarioId = this.P.scenesInfo.id
        return this.R.post(this.UC.baseUrl + `node/changeRootOrder`, data)
    }

    //动画对象查询接口
    animationObjList(plotTreeId){
        return this.R.get(this.UC.baseUrl + `obj/list`, { params: {plotTreeId:plotTreeId} })
    }

    //批量修改动画对象属性
    animationObjSaveOrUpdateBatch(data) {
        return this.R.post(this.UC.baseUrl + `obj/saveOrUpdateBatch`, data)
    }

    // 查询标绘 共享协同 列表接口
    // 类型，分享的类型：1、分享；2、协同
    // toUserId	接收用户id
    // userId	用户id
    tsNodeShareList(params){
        return this.R.get(this.UC.baseUrl + `tsNodeShare/list`, params)
    }

    // 获取用户详细信息
    userGetInfo(){
        return this.R.get(this.UC.userUrl + `user/getInfo` )
    }

    //获取图层树状结构
    getSettingLayerTree(){
        return this.R.get(this.UC.baseUrl + `settingsLayer/getForTree?scenarioId=${this.P.scenesInfo.id}`)
    }
    //图层排序
    layerSaveOrUpdate(params){
        return this.R.post(this.UC.baseUrl + `settingsLayer/saveOrUpdateBatch`,params )
    }
    //新建顺序层
    settingLayerSaveOrUpadate(params){
        return this.R.post(this.UC.baseUrl + `settingsLayer/saveOrUpdate`,params )
    }
    //删除节点或图层
    settingLayerDelete(params){
        return this.R.post(this.UC.baseUrl + `settingsLayer/delete`,params )
    }
    //正在协同的标绘图用户查询
    getCollaborationedUserIds(id) {
        return this.R.get(this.UC.baseUrl + `node/getCollaborationedUserIds?id=${id}`)
    }
    //正在共享的标绘图用户查询
    getSharedUserIds(id) {
        return this.R.get(this.UC.baseUrl + `node/getSharedUserIds?id=${id}`)
    }
}

export { plotManageApi }