// 获取俄乌战争事件数据
// export function getEwEventData(http,baseUrl,id){
//     return http.post('/dataDistribution/query',{
//         "dService": "queryGeneralQuery",
//         "cName": "topic_message",
//         "fList": [
//             [
//                 "dataKey",
//                 "=",
//                 "Message"
//             ]
//         ],
//         "eList": "_id"
//       })
// }

//获取俄乌战争事件数据
export function getEwEventData(http,baseUrl){
    return http.post(baseUrl.baseUrl+'event/eventDelList')
}

// 获取事件专题分类树
export function getEventClassifyList(http,baseUrl){
    return http.post(baseUrl.baseUrl+'event/treeList')
}

// 事件专题添加到场景
export function addEventToScenario(http,baseUrl,data){
    return http.post(baseUrl.baseUrl+'tsRScenarioEventTopic/saveOrUpdate',data)
}

// 事件专题从场景删除
export function deleteEventFromScenario(http,baseUrl,id){
    return http.post(baseUrl.baseUrl + 'tsRScenarioEventTopic/delete', {id:id})
}

//查询事件与场景对应关系
export function getEventAndScenarioReflect(http,baseUrl){
    return http.get(baseUrl.baseUrl+'tsRScenarioEventTopic/list')
}