
//新增模型
export function addModel(http, baseUrl, param) {
    return http.post(baseUrl.warnUrl + 'threeDimensionalModel', param);
};
// 上传三维模型
export function uploadModel(http, baseUrl, parmas) {
    return http.post(baseUrl.warnUrl + `threeDimensionalModel/uploadModel`, parmas)
}

// 删除模型
export function deleteModel(http, baseUrl, id) {
    return http.delete(baseUrl.warnUrl + `/threeDimensionalModel/` + id)
}
// 修改模型数据
export function updateModel(http, baseUrl, id, data) {
    let res = http.patch(baseUrl.warnUrl + 'threeDimensionalModel/' + id, data);
    return res;
}
//获取模型列表
export function getModelList(http, baseUrl, id, type) {
    return http.get(baseUrl.warnUrl + 'threeDimensionalModel/withChildren/' + id + "?type=" + type);
};
//获取类型
export function getType(http, baseUrl, id) {
    return http.get(baseUrl.warnUrl + 'dataSet/' + id + "?showDataEntry=false");
};
/**
 * 获取图片或模型
 * @param {*} http 
 * @param {*} baseUrl 
 * @param {*} url 
 * @returns 
 */
export function getURL(http, baseUrl, url) {
    return http.get(url)
}
//获取全量模型列表
export function getAllModelList(http, baseUrl, id, polymerized) {
    return http.get(baseUrl.warnUrl + 'threeDimensionalModel/' + id + "?polymerized=" + polymerized);
};