import { uiBase } from '@p/js/class/ui/ui.js'
class monitorWarningApi extends uiBase{
    constructor({ QP, parent }) {
        super({ QP })
        this.P = parent
        this.rtti = 'monitorWarningApi'
    }
    //监视预警--查询当前用户激活的规则
    getUserRule(){
        this.R.get(this.UC.baseUrl + 'fence/getUserRule')
    }
    //监视预警--更新当前用户激活的规则(每次调用传递所有的规则列表)
    upsertUserRule(){
        this.getlistAreaRule().then(res=>{
            this.R.post(this.UC.baseUrl + 'fence/upsertUserRule',res.data.data)
        })
    }
    //监视预警--获取预警信息列表
    listRuleAlert({id,alertLevel,alertType}){
       return this.R.get(this.UC.baseUrl+`fence/listRuleAlert?ids=${id}&&alertLevel=${alertLevel}&&alerType=${alertType}`)
    }
    //监视预警--socket读取所有规则
    reloadReidsRule(){
        this.R.get(this.UC.baseUrl + 'fence/reloadReidsRule')
    }
    //监视预警--新增分类
    upsertRuleCategory(params){
        return this.R.post(this.UC.baseUrl + 'fence/upsertRuleCategory',params) 
    }
    //监视预警--删除分类
    deleteCategoryRule(id){
        return this.R.delete(this.UC.baseUrl + `fence/ruleCategory/${id}`) 
    }
    //监视预警--分类列表
    listRuleCategory(){
        return this.R.get(this.UC.baseUrl + `fence/listRuleCategory`) 
    }
    //监视预警--新增，编辑规则
    upsertRule(params){
        return this.R.post(this.UC.baseUrl + 'fence/upsertRule',params) 
    }
    //监视预警--删除规则
    deleteRule(id){
        return this.R.delete(this.UC.baseUrl + `fence/rule/${id}`) 
    }
    //监视预警--获取规则列表
    getlistAreaRule(){
        return this.R.get(this.UC.baseUrl + 'fence/listRule') 
    }
    //监视预警--规则树状列表
    listTreeRule(){
        return this.R.get(this.UC.baseUrl + 'fence/listTreeRule') 
    }
    //监视预警--单个规则查询
    getRuleInfo(id){
        return this.R.get(this.UC.baseUrl + `fence/getRule?id=${id}`) 
    }
    //监视预警--开始获取苗哥给的信息列表
    startGetDataList(){
        return this.R.get(this.UC.baseUrl + 'sim/start') 
    }
    //监视预警--停止获取苗哥给的信息列表
    stopGetDataList(){
        return this.R.get(this.UC.baseUrl + 'sim/stop') 
    }
}
export {monitorWarningApi}