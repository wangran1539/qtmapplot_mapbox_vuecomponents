import { uiBase } from '@p/js/class/ui/ui.js'
import { styleGetMapStyle ,saveMapData, getMapStyleByUser} from "../../../../../http/qtMapManage";
import { getMapStyle,getCheckData ,saveOrUpdateBatches} from "../../../../../http/qtMapStyleApi";
class mapAdminApi extends uiBase {
    constructor({ QP, parent }) {
        super({ QP })
        this.P = parent
        this.rtti = 'mapAdminApi'
    }
    //获取地图样式列表
    getMapStyleList () {
        return styleGetMapStyle(this.R, this.UC,)
    }
    //存储地图状态
    saveMapData(param){
        return saveMapData(this.R, this.UC,param,)
    }
    // 获取用户上次选择的地图样式信息
    getMapStyleByUser () {
        return getMapStyleByUser(this.R, this.UC)
    }
    //地图数据获取地图数据列表数据
    getMapDataTreeList(param){
        return getMapStyle(this.R, this.UC,param,)
    }
    //地图数据获取勾选数据
    getMapDataCheckData(parmas){
        return this.R.get(this.UC.baseUrl + `styleRUserMap/listByTypeForUser`, parmas)
        
    }
    //勾选地图数据中的checkbox是否选中改变地图内容
    saveOrUpdateBatches(param){
        return saveOrUpdateBatches(this.R, this.UC,param,)
    }
    //批量或单个修改地图数据中的层级信息
    updateBatches(param){
        return this.R.post(this.UC.baseUrl + `styleRUserMap/updateBatches`, param)
    }
}

export { mapAdminApi }