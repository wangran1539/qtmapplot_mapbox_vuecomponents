/*
 * @Date: 2023-10-23 15:45:24
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-10-26 16:10:47
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\http\qtMapStyleApi.js
 */
//地图管理-获取地图数据
export function getMapStyle(http, baseUrl, param) {
    return http.get(baseUrl.baseUrl + 'styleMap/listForTree', { params: param });
};
//添加勾选
export function addCheck(http, baseUrl, param) {
    return http.post(baseUrl.baseUrl + 'styleRUserMap/saveOrUpdate', param);
};
//批量添加勾选
export function saveOrUpdateBatches(http, baseUrl, param) {
    return http.post(baseUrl.baseUrl + 'styleRUserMap/saveOrUpdateBatches', param);
};
//取消勾选
export function cancelCheck(http, baseUrl, param) {
    return http.post(baseUrl.baseUrl + 'styleRUserMap/delete', param);
};
//获取勾选数据
export function getCheckData(http, baseUrl, param) {
    return http.get(baseUrl.baseUrl + 'styleRUserMap/listByType', { params: param });
};

export function getMonitor(http, baseUrl, param) {
    return http.get(baseUrl.monitorUrl, { params: param });
};
export function getMonitorList(http, baseUrl) {
    return http.get(baseUrl.monitorUrl)
}