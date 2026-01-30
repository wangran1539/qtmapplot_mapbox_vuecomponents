// 配色方案接口

// 应用方案查询接口
export function schemeList(http, baseUrl) {
    return http.get(baseUrl.baseUrl+'schemeColor/list')
}
// 应用方案新增/编辑接口
export function addScheme(http, baseUrl, parmas) {
    return http.post(baseUrl.baseUrl+'schemeColor/saveOrUpdate', parmas)
}
// 应用方案导入接口
export function exportScheme(http, baseUrl, parmas) {
    return http.post(baseUrl.baseUrl+'schemeColor/importSchemeFile', parmas)
}
// 应用方案删除接口
export function delScheme(http, baseUrl, parmas) {
    return http.post(baseUrl.baseUrl+'schemeColor/delete', parmas)
}
//获取当前选中的方案的立场列表
export function getSchemePosition(http, baseUrl, parmas) {
    return http.get(baseUrl.baseUrl+`schemePosition/list`)
}
// 获取某一个方案
export function getInfoById(http, baseUrl, parmas) {
    return http.get(baseUrl.baseUrl+`schemeColor/getInfoById?id=${parmas.id}`)
}
// 新的获取某一个方案  带有阵营信息的
export function getNewInfoById(http, baseUrl, parmas) {
    return http.get(baseUrl.baseUrl+`schemeColor/getInfoByIdForCamp?id=${parmas.id}`)
}
// 新增一个立场
export function saveOrUpdate(http, baseUrl, parmas) {
    return http.post(baseUrl.baseUrl+`schemePosition/saveOrUpdateNew`, parmas)
}
// 获取国家列表
export function getCountryList(http, baseUrl, parmas) {
    return http.get(baseUrl.baseUrl+`dictCountry/list`)
}
// 删除立场
export function delPosotion(http, baseUrl, parmas) {
    return http.post(baseUrl.baseUrl+`schemePosition/delete`, parmas)
}
// 获取国家立场关系
export function getPosCon(http, baseUrl, parmas) {
    return http.get(baseUrl.baseUrl+`rPositionCountry/list`)
}
// 编辑国家立场关系
export function editPosCon(http, baseUrl, parmas) {
    return http.post(baseUrl.baseUrl+`rPositionCountry/saveOrUpdateNew`, parmas)
}
// 删除国家立场关系
export function delPosCon(http, baseUrl, parmas) {
    return http.post(baseUrl.baseUrl+`rPositionCountry/delete`, parmas)
}
// 导出国家立场关系
export function exportFile(http, baseUrl, parmas) {
    return http.get(baseUrl.baseUrl+`schemeColor/exportFile?id=${parmas}`)
}
// 应用
export function appliedScheme(http, baseUrl, parmas) {
    return http.post(baseUrl.baseUrl+`schemeColor/appliedScheme`, parmas)
}
// 根据立场id查询所属立场国家
export function getIdsById(http, baseUrl, parmas) {
    return http.get(baseUrl.baseUrl+`rPositionCountry/listByPositionId?positionId=${parmas}`)
}
// 根据立场id查询所属立场国家
export function getColor(http, baseUrl, parmas) {
    return http.get(baseUrl.baseUrl+`schemeColor/getColor?countryName=${parmas.countryName}`)
}
// 立场拖拽保存
export function saveOrUpdateBatches(http, baseUrl, parmas) {
    return http.post(baseUrl.baseUrl+`schemePosition/saveOrUpdateBatchesNew`, parmas)
}