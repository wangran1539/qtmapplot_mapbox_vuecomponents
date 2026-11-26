import { eachTreeData } from '../utils'

// 获取本用户所有标绘图的根节点
export function nodeListForRoot(http, baseUrl) {
    return http.get(baseUrl.baseUrl + 'nodeGroup/listForRootGroup')
    // return http.get(baseUrl.baseUrl + 'node/listForRoot')
}

// 获取标绘图管理基础树结构列表
export function plottingList(http, baseUrl) {
    return http.get(baseUrl.baseUrl + 'node/list')
}

// 获取标绘图管理详细节点数据
export function plottingSymbolList(http, baseUrl, param) {
    return http.get(baseUrl.baseUrl + `node/listnode?id=${param.id}`)
}

// 获取标绘图管理整个节点数据
export function nodeListNodeForTree(http, baseUrl, param) {
    return http.get(baseUrl.baseUrl + `node/listNodeForTree?id=${param.id}`)
}

// 批量保存编辑数据
export function nodeSave(http, baseUrl, param) {
    return http.post(baseUrl.baseUrl + 'node/save', param)
}

// 添加或更新一个节点
export function nodeUpsert(http, baseUrl, param) {
    return http.post(baseUrl.baseUrl + 'node/upsert', param)
}

// 删除一个节点
export function deleteNode(http, baseUrl, id, data) {
    return http.delete(baseUrl.baseUrl + 'node/' + id, { data })
}

// 删除协同或分享
export function deleteShare(http, baseUrl, id, data, type) {
    return http.delete(baseUrl.baseUrl + 'node/deleteShare/' + id + "/" + type, { data })
}

// 解除场景与标绘图的绑定
export function tsRScenarioNodeDelete(http, baseUrl, param) {
    return http.post(baseUrl.baseUrl + 'tsRScenarioNode/delete', param)
}

// 添加场景与标绘图的绑定
export function tsRScenarioNodeSaveOrUpdate(http, baseUrl, param) {
    return http.post(baseUrl.baseUrl + 'tsRScenarioNode/saveOrUpdate', param)
}

// 修改树节点顺序
// {
//     "sourceId": 拖拽的节点id，准备改变它的排序序号
//     "targetId": 打算拖到这个节点id的后面或里面
//     "changeType": node type类型：0、未知/默认值；1、专题/root图层节点；2、图层节点；3、标绘节点；4、组合编组节点；5、父子编组节点
// }
export function nodeChangeorder(http, baseUrl, data) {
    return http.post(baseUrl.baseUrl + 'node/changeorder', data)
}

export function setscale(http, baseUrl, param) {
    return http.post(baseUrl.baseUrl + 'node/setscale', param)
}

export function nodeGetTree4Ids(http, baseUrl, plotTreeIds) {
    return http.get(baseUrl.baseUrl + `node/getTree4Ids?id=${plotTreeIds}`)
}

export function nodeGetAllTree4Ids(http, baseUrl, plotTreeIds) {
    return http.get(baseUrl.baseUrl + `node/getAllTree4Ids?id=${plotTreeIds}`)
}

export function searchScenarioById(http, baseUrl, id) {
    return new Promise(resolve => {
        http.get(baseUrl.baseUrl + `tsScenesScenario/list`).then(scenesRes => {
            const findScenes = scenesRes.data.result.find(v => v.id === id)
            http.get(baseUrl.baseUrl + `tsRScenarioNode/list?scenarioId=${findScenes.id}`).then(kvRes => {
                const plotTreeIds = kvRes.data.result.map(v => v.nodeId)
                nodeGetTree4Ids(http, baseUrl, plotTreeIds.join(',')).then(plotTreeRes => {
                    resolve({
                        scenesInfo: findScenes,
                        treeData: [
                            { name: '标绘图', children: plotTreeRes.data.result },
                            { name: '体系图' },
                            { name: '监控态势' },
                            { name: '专题统计' },
                            { name: '浮动信息' },
                        ]
                    })
                })
            })


        })
    })
}
//获取最近打开场景及其控制状态（展开、锁定、显隐、激活）
export function getLatestScenairoAndControls(http, baseUrl) {
    return new Promise(resolve => {
        http.get(baseUrl.baseUrl + 'tsScenesScenario/getOpendScenario').then(res => {
            let result = res.data.result
            let statusData
            if (result.nodeProperties) {
                statusData = JSON.parse(result.nodeProperties)
            }
            let data = {
                id: result.id,
                controls: {
                    expandIds: [],
                    treeNodeShowIds: [],
                    lockIds: [],
                },
                activateThematicMapId: null
            }
            if (statusData) {
                data.controls.expandIds = statusData.expandIds ? statusData.expandIds : []
                data.controls.treeNodeShowIds = statusData.treeNodeShowIds ? statusData.treeNodeShowIds : []
                data.controls.lockIds = statusData.lockIds ? statusData.lockIds : []
                data.activateThematicMapId = statusData.activateThematicMapId ? statusData.activateThematicMapId : null
            }

            resolve(data)
        })
    })
}


//更改最近打开场景及其控制状态（展开、锁定、显隐、激活）
export function updateLatestScenairoAndControls(http, baseUrl, data) {
    return http.post(baseUrl.baseUrl + 'tsScenesScenario/updateNodeProperties', data)
}

export function tsScenesScenarioGetScenarioById(http, baseUrl, id) {
    return new Promise(resolve => {
        http.post(baseUrl.baseUrl + 'tsScenesScenario/getScenarioById', { id }).then(res => {
            eachTreeData(res.data.result.children, (item, index, indexs) => {
                let returnItem = { ...item.props }
                returnItem._item = JSON.parse(JSON.stringify(item))
                returnItem.children = item.children
                for (let i in returnItem) {
                    item[i] = returnItem[i]
                }
            })
            // res.data.result.children=res.data.result.children.filter(item=>item.type===2000||item.type===3000)//将监控态势、区域专题、浮动信息先隐藏
            resolve({
                scenesInfo: res.data.result,
                treeData: res.data.result.children
            })
        })
    })
}

//新建态势场景-保存
export function tsScenesScenarioSaveOrUpdateBatchs(http, baseUrl, list) {
    return http.post(baseUrl.baseUrl + 'tsScenesScenario/saveOrUpdateBatchs', { rscenarioNodes: list })
}

//删除态势场景
export function tsScenesScenarioDelete(http, baseUrl, id) {
    return http.post(baseUrl.baseUrl + 'tsScenesScenario/delete', { id: id })
}

//删除态势场景分类
export function tsScenesScenarioClassifyDelete(http, baseUrl, id) {
    return http.post(baseUrl.baseUrl + 'tsScenesClassify/delete', { id: id })
}

//导入态势场景 qtd格式
export function importScenario(http, baseUrl, data) {
    return http.post(baseUrl.baseUrl + 'tsScenesScenario/importScenario', data)
}
//导入态势场景 qtz格式
export function importScenarioZip(http, baseUrl, data) {
  return http.post(baseUrl.baseUrl + 'tsScenesScenario/importScenarioZip', data)
}

//查询场景关联标绘列表接口(包含名称)
export function tsRScenarioNodeListWithName(http, baseUrl, scenarioId) {
    return http.get(baseUrl.baseUrl + 'tsRScenarioNode/listWithName',{
        params: { scenarioId }
    })
}

//获取场景作战数据和体系数据
export function tsScenesScenarioGetSetAndSetupData(http, baseUrl, scenarioId){
    return http.get(baseUrl.baseUrl + 'tsScenesScenario/getSetAndSetupData',{
        params: { scenarioId }
    })
}

//导出态势场景
export function exportScenario(http, baseUrl, data) {
    // return http.post(baseUrl.baseUrl + 'tsScenesScenario/exportScenario', data)
    const elink = document.createElement("a");
      elink.style.display = "none";
      // baseUrl 即创建时传入的 URLCONFIG（宿主 configUrl 对象），exportUrl 从这里取
      // 拼接结果是相对路径时补上根斜杠，避免部署在子路径（如 /hy/）下被解析成相对当前路由
      let prefix = (baseUrl.exportUrl || '') + (baseUrl.baseUrl || '');
      if (!/^https?:\/\//.test(prefix) && !prefix.startsWith('/')) {
        prefix = '/' + prefix;
      }
      elink.href = prefix + 'tsScenesScenario/exportScenarioZip?scenarioId='+data.id;
      document.body.appendChild(elink);
      elink.click();
      document.body.removeChild(elink);
}

//复制态势场景
export function copyScenario(http, baseUrl, data) {
    return http.post(baseUrl.baseUrl + 'tsScenesScenario/copyScenario', data)
}


//新建态势场景-获取场景分类
export function getScenarioClassifyList(http, baseUrl) {
    return http.get(baseUrl.baseUrl + 'tsScenesClassify/list')
}

//新建态势场景-保存
export function addScenarioSave(http, baseUrl, param) {
    return http.post(baseUrl.baseUrl + 'tsScenesScenario/saveOrUpdate', param)
}

//获取所有态势场景
export function getAllScenarios(http, baseUrl) {
    return http.get(baseUrl.baseUrl + 'tsScenesScenario/list')
}

//获取分类场景树
export function getClassifyScenarioTree(http, baseUrl) {
    return http.get(baseUrl.baseUrl + 'tsScenesScenario/listForType')
}

//体系图添加入场景
export function addTxToScenario(http, baseUrl, param) {
    return http.post(baseUrl.baseUrl + 'tsRScenarioSetup/saveOrUpdateBatches', param)
}

//数据图添加入场景
export function addZzToScenario(http, baseUrl, param) {
    return http.post(baseUrl.baseUrl + 'tsRScenarioSet/saveOrUpdateBatches', param)
}

// 删除一个体系节点
export function deleteTxNode(http, baseUrl, data) {
    return http.post(baseUrl.baseUrl + 'tsRScenarioSetup/deleteByEntity', data)
}

// 删除一个数据节点
export function deleteSjNode(http, baseUrl, data) {
    return http.post(baseUrl.baseUrl + 'tsRScenarioSet/deleteByEntity', data)
}

//体系图添加入场景
export function addJkToScenario(http, baseUrl, param) {
    return http.post(baseUrl.jkUrl + 'rScenescategorySet/saveOrUpdate', param)
}
// 删除一个体系节点
export function deleteJkNode(http, baseUrl, data) {
    return http.post(baseUrl.jkUrl + 'rScenescategorySet/delete', data)
}
// 标号编组
export function groupNodeAdd(http, baseUrl, data) {
  return http.post(baseUrl.baseUrl + 'node/groupPlots', data)
}
// 编组拆分
export function groupNodedelet(http, baseUrl, data) {
  return http.post(baseUrl.baseUrl + 'node/splitPlots', data)
}