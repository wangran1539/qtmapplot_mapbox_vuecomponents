/*
 * @Date: 2023-10-24 16:28:39
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-10-25 13:59:20
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\http\qtPlotAttributes.js
 */
//性能参数获取国家列表
export function getCountryList (http, baseUrl) {
  return http.get(baseUrl.baseUrl + 'huawu/getcountrylist');
};
//获取装备树
export function getNodeTree (http, baseUrl) {
  return http.get(baseUrl.baseUrl + 'huawu/getnodetree');
};
//查询某个国家下某个类型的具体装备
export function getLeafNode (http, baseUrl, param) {
  return http.get(baseUrl.baseUrl + 'huawu/getdatalist', { params: param });
};
//查询某个类型的具体装备信息
export function getPerfermation (http, baseUrl, param) {
  return http.get(baseUrl.baseUrl + 'huawu/getdatadetail', { params: param });
};

// 查询样式面板配置
export function sysPlotStyle (http, baseUrl, rttiList) {
  return http.get(`${baseUrl.plotBaseUrl}sysPlotStyle?rttiList=${rttiList}`)
}
//上传图片
export function uploadImg (http, baseUrl, param) {
  return http.post(`/qt-file/upload`, param)
}