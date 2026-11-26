import { uiBase } from '@p/js/class/ui/ui.js'

class SceneManagementAPI extends uiBase {
    constructor({ QP, parent }) {
        super({ QP })
        this.P = parent
        this.rtti = 'SceneManagementAPI'
    }
    //标绘图分类删除
    deletePlotMapClassify(params){
        return this.R.post(this.UC.baseUrl + 'tsNodeClassify/delete', params)
    }
    //标绘图分类节点重命名
    PlotClassReName(params) {
        return this.R.post(this.UC.baseUrl + 'tsNodeClassify/saveOrUpdate', params)
    }
    //态势场景分类节点重命名
    SceneClassReName(params) {
        return this.R.post(this.UC.baseUrl + 'tsScenesClassify/saveOrUpdate', params)
    }
    //态势场景分类删除
    deleteSceneClassify(params){
        return this.R.post(this.UC.baseUrl + 'tsScenesClassify/delete', params)
    }
    //获取标绘图树状结构
    getPlotList() {
        return this.R.get(this.UC.baseUrl + `node/listNew`)
    }
    //获取态势场景树状结构
    getClassifyScenarioTree() {
        return this.R.get(this.UC.baseUrl + 'tsScenesScenario/getScenariosByUser ')
    }
    //获取联播计划树状结构
    getScenarioPlanList() {
        return this.R.get(this.UC.baseUrl + `tsScenesPlan/list`);
    }
    //正在协同的标绘图用户查询
    getCollaborationedUserIds(id) {
        return this.R.get(this.UC.baseUrl + `node/getCollaborationedUserIds?id=${id}`)
    }
    //正在共享的标绘图用户查询
    getSharedUserIds(id) {
        return this.R.get(this.UC.baseUrl + `node/getSharedUserIds?id=${id}`)
    }
    //获取正在协同或共享的态势场景用户
    getScenarioUser(params) {
        return this.R.get(this.UC.baseUrl + `tsRScenarioUser/list?scenarioId=${params.scenarioId}&shareType=${params.shareType}`)
    }
    //根据id删除联播计划
    deleteScenarioPlan(id) {
        return this.R.post(this.UC.baseUrl + 'tsScenesPlan/delete', { id: id });

    }
    //导出联播计划
    exportPlan(id) {
        return this.R.post(this.UC.baseUrl + 'plan/exportFile/' + id)
    }
    //用户列表查询
    nodeAdmin() {
        return this.R.get('system/user/list?pageNum=1&pageSize=1000')
    }
    //删除标绘图
    deletePlotting(id, data) {
        return this.R.delete(this.UC.baseUrl + 'node/' + id, { data })
    }
    //导出标绘图
    nodeExpData(id) {
        return this.R.get(this.UC.baseUrl + `node/expData?ids=${id}`)
    }
    //导入标绘图
    nodeRestoreData(parmas) {
        return this.R.post(this.UC.baseUrl + `node/restoreData`, parmas, {
            headers: {
                'Content-type': 'multipart/form-data'
            }
        })
    }
    //新建分类--场景
    newScenesType(params) {
        return this.R.post(this.UC.baseUrl + `tsScenesClassify/saveOrUpdate`, params)
    }
    //新建分类--标绘图
    newPlotType(params) {
        return this.R.post(this.UC.baseUrl + `tsNodeClassify/saveOrUpdate`, params)
    }
    //导出态势场景
    exportScenario(data) {
        // return this.R.post(this.UC.baseUrl + 'tsScenesScenario/exportScenario', data)
      const elink = document.createElement("a");
      elink.style.display = "none";
      // UC 即创建时传入的 URLCONFIG（宿主 configUrl 对象），exportUrl 从这里取
      // 拼接结果是相对路径时补上根斜杠，避免部署在子路径（如 /hy/）下被解析成相对当前路由
      let prefix = (this.UC.exportUrl || '') + (this.UC.baseUrl || '');
      if (!/^https?:\/\//.test(prefix) && !prefix.startsWith('/')) {
        prefix = '/' + prefix;
      }
      elink.href = prefix + 'tsScenesScenario/exportScenarioZip?scenarioId='+data.id;
      document.body.appendChild(elink);
      elink.click();
      document.body.removeChild(elink);
    }
    //导入态势场景 qtd格式
    importScenario(data) {
      return this.R.post(this.UC.baseUrl + 'tsScenesScenario/importScenario', data)
    }
     //导入态势场景 qtz格式
    importScenarioZip(data){
      return this.R.post(this.UC.baseUrl + 'tsScenesScenario/importScenarioZip', data)
    }
    //删除态势场景
    deleteScenario(id) {
        return this.R.post(this.UC.baseUrl + 'tsScenesScenario/delete', { id: id })
    }
    //态势场景协同共享
    ScenetsRScenarioUser(params) {
        return this.R.post(this.UC.baseUrl + `tsRScenarioUser/saveOrUpdateBatches`, params)
    }
    //标绘图拖拽
    PlotDragged(params) {
        return this.R.post(this.UC.baseUrl + `node/updateBatches`, params)
    }
    //态势场景拖拽
    SceneDragged(params) {
        return this.R.post(this.UC.baseUrl + `tsScenesScenario/dragScenarios`, params)
    }
    //联播计划导入
    importScenesPlan(params) {
        return this.R.post(this.UC.baseUrl + `tsScenesPlan/importScenesPlan`, params)
    }
    //联播计划导出
    exportScenesPlan(id) {
        return this.R.get(this.UC.baseUrl + `tsScenesPlan/exportScenesPlan?id=${id}`)
    }
    //标绘图重命名
    PlotReName(params) {
        return this.R.post(this.UC.baseUrl + `node/upsert`, params)
    }
    //态势场景重命名
    SceneReName(params) {
        return this.R.post(this.UC.baseUrl + `tsScenesScenario/saveOrUpdate`, params)
    }
    //联播计划重命名
    PlanReName(params) {
        return this.R.post(this.UC.baseUrl + `tsScenesPlan/saveOrUpdate`, params)
    }
}
export { SceneManagementAPI }