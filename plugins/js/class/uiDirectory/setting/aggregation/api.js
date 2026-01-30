import { uiBase } from '@p/js/class/ui/ui.js'
class aggregationApi extends uiBase{
    constructor({ QP, parent }){
        super({ QP })
        this.P = parent
        this.rtti = 'aggregationApi'
    }
    // 查询类别（层级）与型号管理列表接口
    managerList(){
        return this.R.get(this.UC.baseUrl + `manager/list`)
    }
    // 查询类型字典列表接口
    typeList(){
        return this.R.get(this.UC.baseUrl + `type/list?pageNum=1&pageSize=999`)
    }
    // 查询聚合关系字典列表接口
    polyList(){
        return this.R.get(this.UC.baseUrl + `poly/list`)
    }
    // 查询样式列表接口
    styleList(){
        return this.R.get(this.UC.baseUrl + `style/list?pageNum=1&pageSize=999`)
    }
    // 样式的批量添加或修改样式接口
    styleSaveOrUpdateBatch(list){
        return this.R.post(this.UC.baseUrl + `style/saveOrUpdateBatch`, list)
    }
    // 批量添加或修改类别（层级）与型号管理
    managerSaveOrUpdateBatch(list){
        return this.R.post(this.UC.baseUrl + `manager/saveOrUpdateBatch`, list)
    }
    // 删除类别（层级）与型号管理接口
    managerDeleteBatch(ids){
        return this.R.post(this.UC.baseUrl + `manager/deleteBatch`, ids)
    }
    // 删除样式接口
    styleDeleteBatch(ids){
        return this.R.post(this.UC.baseUrl + `style/deleteBatch`, ids)
    }
}

export { aggregationApi }