// 配置管理-地图层级管理

// 地图层级管理-全部查询
export function getLevelList(http,baseUrl){
    return http.get(baseUrl.baseUrl + 'styleMaplevel/list')
}
// 地图层级管理-保存
export function submitLevelList(http,baseUrl,params){
    return http.post(baseUrl.baseUrl + '/styleMaplevel/saveOrUpdateBatches',params)
}

