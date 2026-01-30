// 最近使用颜色

// 获取最近使用颜色
export function getColorList(http, baseUrl) {
    return http.get(baseUrl.baseUrl+'colorUser/list')
}
// 添加最近使用颜色
export function addColorItem(http, baseUrl, parmas) {
    return http.post(baseUrl.baseUrl+'colorUser/saveOrUpdate', parmas)
}
// 删除指定颜色
export function removeColorItem(http, baseUrl, parmas) {
    return http.post(baseUrl.baseUrl+'colorUser/delete', parmas)
}