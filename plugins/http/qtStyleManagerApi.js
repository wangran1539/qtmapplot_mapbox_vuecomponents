/*
 * @Date: 2023-10-26 11:34:28
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-11-06 18:03:41
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\http\qtStyleManagerApi.js
 */
//获取样式列表
export function getStyleListByType(http,baseUrl,param){
    return http.get(baseUrl.baseUrl + 'styleLabel/list',{params:param});
};
//解析样式库文件
export function importStyleForJson(http,baseUrl,param){
    return http.post(baseUrl.baseUrl + 'styleLabel/importStyleLabelFileForJson',param);
};
//导出样式库文件
export function exportStyle(http,baseUrl,param){
    return http.get(baseUrl.baseUrl + 'styleLabel/exportFile',{params:param});
};
//批量导入样式库文件
export function importStyle(http,baseUrl,param){
    return http.post(baseUrl.baseUrl + 'styleLabel/saveOrUpdateBatchs',param);
};
//编辑样式
export function editStyle(http,baseUrl,param){
    return http.post(baseUrl.baseUrl + 'styleLabel/saveOrUpdate',param);
};
//删除样式
export function removeStyleByIds(http,baseUrl,param){
    return http.post(baseUrl.baseUrl + 'styleLabel/deleteByIds',param);
};