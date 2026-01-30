// 作战数据
// 数据集获取
export function getDataSet(http, baseUrl, id, getBaseDataSet, country, showDataEntry,showLevel) {
  let code = baseUrl.warnUrl + 'dataSet/' + id
  if (getBaseDataSet !== undefined || country || showDataEntry || showLevel) {
    code += '?'
  }
  if (getBaseDataSet !== undefined) code += (code[code.length - 1] !== '?' ? '&' : '') + 'getBaseDataSet=' + getBaseDataSet
  if (country !== undefined) code += (code[code.length - 1] !== '?' ? '&' : '') + 'country=' + country
  if (showDataEntry !== undefined) code += (code[code.length - 1] !== '?' ? '&' : '') + 'showDataEntry=' + showDataEntry
  if (showLevel !== undefined) code += (code[code.length - 1] !== '?' ? '&' : '') + 'showLevel=' + showLevel
  let res = http.get(code);
  return res;
}

// 获取数据列表上图数据
export function getDataEntryMap (http, baseUrl, data,flag) {
  let code = baseUrl.warnUrl + `dataEntry/plotting`
  if(flag !== undefined){
    code += ('?getBaseDataSet='+flag)
  }

  let res = http.post(code, data);
  return res;
}
// 获取数据集上图数据
export function getDataSetMap(http, baseUrl, data,flag,country) {
  let code = baseUrl.warnUrl + `dataSet/plotting` 
  if(country !== undefined){
    code += ('?country=' + country)
    if(flag !== undefined){
      code += ('&getBaseDataSet=' + flag)
    }
  }else{
    if(flag !== undefined){
      code += ('?getBaseDataSet=' + flag)
    }
  }
  let res = http.post(code, data);
  return res;
}

// 修改数据集数据及上图数据
export function editDataEntry (http, baseUrl, data) {
  let res = http.patch(baseUrl.warnUrl + 'dataEntry', data);
  return res;
}

// 创建数据集
export function addDataSet (http, baseUrl, data) {
  let res = http.post(baseUrl.warnUrl + 'dataSet/createDataSetsWithData', data);
  return res;
}

// 数据集删除
export function deletDataSet (http, baseUrl, id ) {
  let res = http.delete(baseUrl.warnUrl + 'dataSet/' + id);
  return res;
}

// 基础数据列表
export function zzsjGetDefaultList(http, baseUrl, data) {
  let res = http.post(baseUrl.warnUrl + 'dataEntry/batch', data);
  return res;
}

// 基础数据列表类型
export function zzsjGetDefaultTypeList(http, baseUrl, data) {
  let res = http.post(baseUrl.warnUrl + 'dataEntry/getCustomFields', data);
  return res;
}

// 修改数据集数据及上图数据
export function editDataSet (http, baseUrl, id ,data) {
  let res = http.patch(baseUrl.warnUrl + 'dataSet/' + id, data);
  return res;
}

// 查询数据关系
export function getDataRelationship (http, baseUrl, id,data) {
  let code = baseUrl.warnUrl + `dataEntry/relationship/` + id
  if (data.relationshipType || data.type) {
    code += '?'
  }
  if (data.relationshipType && data.relationshipType.length){
    code += (code[code.length - 1] !== '?' ? '&' : '') + 'relationshipType='
    data.relationshipType.forEach((item,index) => {
      if(data.relationshipType[index + 1]){
        code += item +'%2C'
      }else{
        code += item
      }
    });
  }
  if (data.type){
    code += (code[code.length - 1] !== '?' ? '&' : '') + 'type=' + data.type
  }

  let res = http.get(code, data);
  return res;
}

// 数据集删除
export function deletDataSetData (http, baseUrl, id , data) {
  let res = http.delete(baseUrl.warnUrl + 'dataEntry/' + id ,{data});
  return res;
}

// 删除数据关系
export function deleteDataRelationship (http, baseUrl, data) {
  let code = baseUrl.warnUrl + `dataEntry/relationship`
  let res = http.delete(code, {data});
  return res;
}

// 新增数据关系
export function createDataRelationship (http, baseUrl, data) {
  let code = baseUrl.warnUrl + `dataEntry/relationship`
  let res = http.post(code, data);
  return res;
}

// 查询数据的详细内容
export function getDataMoreNews (http, baseUrl, data) {
  let code = baseUrl.warnUrl + `dataEntry/detailed`
  let res = http.post(code, data);
  return res;
}

// 添加多媒体信息
export function addPLotIcon (http, baseUrl, data) {
  let code = baseUrl.warnUrl + `dataEntry/media`
  let res = http.post(code, data);
  return res;
}

// 删除多媒体信息
export function deletePLotIcon (http, baseUrl, id) {
  let code = baseUrl.warnUrl + `dataEntry/media/` + id
  let res = http.delete(code);
  return res;
}

// 复制配置信息
export function copyRelationAndMedia (http, baseUrl, id, ids) {
  let code = baseUrl.warnUrl + `dataEntry/copyRelationAndMedia/` + id
  let res = http.post(code, ids);
  return res;
}

// 获取数据集下所有上图数据id
export function getDataEntryIds (http, baseUrl,ids) {
  let code = baseUrl.warnUrl + `dataSet/getDataEntryIds`
  let res = http.post(code, ids);
  return res;
}