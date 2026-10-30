// 导出时保留id和objectId，在导入时，会生成新的id来替换掉这两个id
// 1、/backupData：导出
// 2、/restoreData：导入
// 3、/impData：保留原来的objectId和id无变化
// 以上两个导入，都会修改主记录的id字段

// 复制标绘图
export function nodeCopyAs(http,baseUrl,id){
    return http.post(baseUrl.baseUrl + `node/copyAs/${id}`)
}

// 导出标绘图
export function nodeExpData(http, baseUrl, idList) {
    return http.get(baseUrl.baseUrl + `node/expData?ids=${idList.join(',')}`)
}

// 备份标绘图
export function nodeBackupData(http, baseUrl, idList) {
    return http.get(baseUrl.baseUrl + `node/backupData?ids=${idList.join(',')}`)
}

// 导入标绘图
export function nodeImpData(http, baseUrl, parmas) {
    return http.post(baseUrl.baseUrl + `node/impData`, parmas, {
        headers:{
            'Content-type':'multipart/form-data'
        }
    })
}

// 共享标绘图用户查询
export function nodeAdmin(http){
    return http.get('system/user/list?pageNum=1&pageSize=1000')
}

// 协同 - 查询当前用户所在的协同组
export function nodeMyPlotGroupId(http, userId){
    return http.get(`system/plotGroup/myPlotGroupId?userId=${userId}`)
}

// 共享标绘图
export function nodeToShare(http,baseUrl,parmas){
    return http.post(baseUrl.baseUrl + `node/toShare`, parmas)
}
// 协同标绘图（按组）
export function nodeToShareGroup(http,baseUrl,parmas){
    return http.post(baseUrl.baseUrl + `nodeGroup/toShareGroup`, parmas)
}
// 导入标绘图 
export function nodeRestoreData(http, baseUrl, parmas) {
    return http.post(baseUrl.baseUrl + `node/restoreData`, parmas, {
        headers:{
            'Content-type':'multipart/form-data'
        }
    })
}
