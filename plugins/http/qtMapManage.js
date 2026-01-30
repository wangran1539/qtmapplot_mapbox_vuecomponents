// 配置管理-地图管理

// 地图视图-全部查询
export function viewList(http,baseUrl){
    return http.get(baseUrl.baseUrl + 'view/list')
}
// 地图视图-按分类查询
export function viewListByType(http,baseUrl){
    return http.get(baseUrl.baseUrl + 'view/listByType')
}
// 地图视图-按分类查询-返回树结构
export function viewListForChild(http,baseUrl){
    return http.get(baseUrl.baseUrl + 'view/listForChirdren')
}
// 地图视图-新增或保存
export function viewSaveOrUpdate(http,baseUrl,param){
    return http.post(baseUrl.baseUrl + 'view/saveOrUpdate', param)
}
// 地图视图-删除
export function viewDelete(http,baseUrl,param){
    return http.post(baseUrl.baseUrl + 'view/delete', param)
}
// 地图视图-查询对应关系
export function viewGetViewTypes(http,baseUrl){
    return http.get(baseUrl.baseUrl + 'view/getViewTypes')
}
// 地图样式-查询地图样式
export function styleGetMapStyle(http,baseUrl){
    return http.get(baseUrl.mapStyleUrl + 'serSystemStyle/list')
}
// 地图样式-获取当前用户
export function getMapStyleByUser(http,baseUrl){
    return http.get(baseUrl.baseUrl + 'confUser/getConfUser')
}
// 存储地图状态
export function saveMapData(http,baseUrl,param){
    return http.post(baseUrl.baseUrl + 'confUser/saveOrUpdate',param);
};