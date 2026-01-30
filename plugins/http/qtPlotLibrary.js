// 标绘管理-标号管理

// // 系统标号分类通用查询接口
export function treeSel(http,baseUrl){
    return http.get(baseUrl.plotBaseUrl + 'tree/sel')
}

// // 系统标号分类通用查询接口(全部)
export function treeList(http,baseUrl){
    return http.get(baseUrl.plotBaseUrl + 'tree/list')
}

// 系统标号通用查询接口
export function plotSel (http,baseUrl,pid) {
    return http.get(baseUrl.plotBaseUrl + 'plot/sel' + '?pid=' + pid)
}

// 系统标号常用查询接口
export function commonPlotSel (http,baseUrl) {
    return http.get(baseUrl.plotBaseUrl + 'SysCommonPlot/list')
}

// 系统标号常用添加编辑接口
export function commonPlotSave (http,baseUrl,data) {
    return http.post(baseUrl.plotBaseUrl + 'SysCommonPlot/saveOrUpdate',data)
}

// 系统标号常用删除接口
export function commonPlotDelete (http,baseUrl,data) {
    return http.post(baseUrl.plotBaseUrl + 'SysCommonPlot/delete',data)
}

// 系统标号常用批量删除接口
export function commonPlotDeleteBatches (http,baseUrl,data) {
    return http.post(baseUrl.plotBaseUrl + 'SysCommonPlot/deleteBatches',data)
}

// 系统标号常用批量修改接口(排序)
export function commonPlotSaveBatches (http,baseUrl,data) {
    return http.post(baseUrl.plotBaseUrl + 'SysCommonPlot/saveOrUpdateBatch',data)
}

// 系统标号查询接口只查询点类型
export function pointPlotSel (http,baseUrl,pid) {
    return http.get(baseUrl.plotBaseUrl + 'plot/sel' + `?pid=${pid}&geomType=点`)
}

// 标号字典查询接口
export function getPlotDict(http,baseUrl){
    return http.get(baseUrl.plotBaseUrl + 'dict')
}

// 标号字典查询接口
export function plotList (http,baseUrl,id) {
    return http.get(baseUrl.plotBaseUrl + `plot/list?keyword=${id}`)
}

// // 系统标号新增接口
// export function plotAdd (data) {
//     return request({
//         url: '/plot/add',
//         method: 'post',
//         data: data
//     })
// }

// // 系统标号删除接口
// export function plotDelete (id) {
//     return request({
//         url: `/plot/${id}`,
//         method: 'delete',
//     })
// }

// // 系统标号修改接口
// export function plotPatch (id,data) {
//     return request({
//         url: `/plot/${id}`,
//         method: 'patch',
//         data: data
//     })
// }

// // 系统标号分类通用查询接口
// export function treeSel () {
//     return request({
//         url: '/tree/sel',
//         method: 'get'
//     })
// }

// // 标号字典查询接口
// export function dict () {
//     return request({
//         url: '/dict',
//         method: 'get'
//     })
// }

