// 树结构查询
export function getTxTreeData (http, baseUrl, data) {
  let code;
  if(data.country === "000"){
    code = baseUrl.txcjUrl + `tsSetupSubsystem/list`
  }else{
    code = baseUrl.txcjUrl + `tsSetupSubsystem/list?country=` + data.country
  }
  let res = http.get(code);
  return res;
}

// 创建/编辑体系
export function createTsSetup (http, baseUrl, data) {
  let code = baseUrl.txcjUrl + `tsSetup/saveOrUpdate`
  let res = http.post(code, data);
  return res;
}

// 创建/编辑体系类型
export function createTxType (http, baseUrl, data) {
  let code = baseUrl.txcjUrl + `tsSetupClassify/saveOrUpdate`
  let res = http.post(code, data);
  return res;
}

// 创建/编辑子系统
export function createTsChildrenSetup (http, baseUrl, data) {
  let code = baseUrl.txcjUrl + `tsSetupSubsystem/saveOrUpdate`
  let res = http.post(code, data);
  return res;
}

// 删除分类
export function deleteTxType (http, baseUrl, data) {
  let code = baseUrl.txcjUrl + `tsSetupClassify/delete`
  let res = http.post(code, data);
  return res;
}

// 删除体系图
export function deleteTxMapData (http, baseUrl, data) {
  let code = baseUrl.txcjUrl + `tsSetup/delete`
  let res = http.post(code, data);
  return res;
}

// 删除子系统
export function deleteTxChildren (http, baseUrl, data) {
  let code = baseUrl.txcjUrl + `tsSetupSubsystem/delete`
  let res = http.post(code, data);
  return res;
}

// 获取系统数据
export function getTxListData (http, baseUrl, id) {
  let code = baseUrl.txcjUrl + `tsSetupData/list?subSystemId=` + id
  let res = http.get(code);
  return res;
}

// 添加/修改体系数据
export function addOrUpdataSetupData (http, baseUrl, data) {
  let code = baseUrl.txcjUrl + `tsSetupData/saveOrUpdate`
  let res = http.post(code, data);
  return res;
}

// 删除体系数据
export function deleteSetupData (http, baseUrl, data) {
  let code = baseUrl.txcjUrl + `tsSetupData/delete`
  let res = http.post(code, data);
  return res;
}

// 体系数据上图数据获取
export function getTxPlotData (http, baseUrl, data) {
  let code = baseUrl.txcjUrl + `tsSetupData/plotting`
  let res = http.post(code, data);
  return res;
}