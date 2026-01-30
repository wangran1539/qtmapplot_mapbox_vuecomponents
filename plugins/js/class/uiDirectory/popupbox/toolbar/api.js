import { uiBase } from '../../../ui/ui'
import { viewSaveOrUpdate, viewGetViewTypes, viewListForChild ,saveMapData,getMapStyleByUser,styleGetMapStyle} from "../../../../../http/qtMapManage";

class toolbarApi extends uiBase {
    constructor({ QP, parent }) {
        super({ QP })
        this.P = parent
        this.rtti = 'toolbarApi'
    }
    //侧边栏视图分类获取
    viewGetViewTypes () {
        return viewGetViewTypes(this.R, this.UC,)
    }
    //侧边栏视图分类下二级分类获取
    viewListForChild () {
        return viewListForChild(this.R, this.UC,)
    }
    //侧边栏视图新建视图
    viewSaveOrUpdate (params) {
        return viewSaveOrUpdate(this.R, this.UC, params)
    }
    //全域搜索接口
    globalSearch(params){
        return this.R.get(this.UC.baseUrl + `tsScenesScenario/globalSearch`, params)
    }
    //高级检索接口
    seniorSearch(params){
        return this.R.post(`/qtmapaddress/situationPlot/searchData`, params)
    }
    //高级检索根据标号id查询标号对应的标绘图名称和标绘图id
    getPlotInfo(id){
        return this.R.get(this.UC.baseUrl+`node/getRootById?id=${id}`)
    }
    // 存储地图状态
    saveMapData(params){
        return saveMapData(this.R, this.UC, params)
    }
    // 获取当前用户地图状态
    getMapStyleByUser(){
        return getMapStyleByUser(this.R, this.UC )
    }
    // 根据id查询系统地图样式 qtmapserver
    serSystemStyleGetById(id){
        return this.R.get(configUrl.mapStyleUrl + `serSystemStyle/getById?id=${id}`)
    }
    //鹰眼配置修改
    eagleEyeMapSetChange(params){
        return this.R.post(this.UC.baseUrl + `eagleEye/saveOrUpdate`,params)
    }
     // 获取用户鹰眼设置
     userGetSet(){
        return this.R.get(this.UC.baseUrl + `eagleEye/getOne` )
    }
    //获取地图样式列表
    getMapStyleList () {
        return styleGetMapStyle(this.R, this.UC,)
    }
}

export { toolbarApi }