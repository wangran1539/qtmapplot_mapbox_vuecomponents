// export function getRegionalThemesAreaList(http,baseUrl,param){
//     return http.post(baseUrl.baseUrl + 'tsRScenarioNode/delete', param)
// }

//获取专题分类列表
export function getRegionalThemesClassifyList(http,baseUrl){
    return http.get(baseUrl.qyztUrl + `regionalTopicClassify/list`)
}

//删除专题分类
export function deleteRegionalThemesClassify(http,baseUrl,id){
    return http.post(baseUrl.qyztUrl + `regionalTopicClassify/delete`,{id:id})
}

//获取专题国家/地区列表
export function getRegionalThemesAreaList(http,baseUrl){
    return http.get(baseUrl.qyztUrl + `regionalData/list`)
}

//添加或编辑专题
export function addOrUpdateRegionalThemes(http,baseUrl,data){
    return http.post(baseUrl.qyztUrl + 'regionalTopic/saveOrUpdate',data);
};

//删除专题
export function deleteRegionalThemes(http, baseUrl, id) {
    let data = {
        id:id
    }
    return http.post(baseUrl.qyztUrl + 'regionalTopic/delete',data );
};

//获取专题列表(平铺)
export function getRegionalThemesList(http,baseUrl){
    return http.get(baseUrl.qyztUrl + `regionalTopic/list`)
}
//获取专题列表(分类)
export function getRegionalThemesListWithClass(http,baseUrl){
    return http.get(baseUrl.qyztUrl + `regionalTopic/listByClassify`)
}

//解析导入excel
export function parseExcelAndSave(http,baseUrl,data){
    return http.post(baseUrl.qyztUrl + `regionalTableManage/parseExcelAndSave`,data)
}


//添加数据项
export function addThemesData(http,baseUrl,data){
    return http.post(baseUrl.qyztUrl + `regionalTableManage/saveSelectedData`,data)
}

//获取数据库列表
export function getSqlList(http,baseUrl,id){
    return http.get(baseUrl.qyztUrl + `regionalTableManage/list`, {
        params: {topicId:id}
    })
}

//获取第三方数据库连接列表
export function getOtherSqlList(http,baseUrl){
    return http.get(baseUrl.qyztUrl + `baseInfo/getConnections`)
}

//获取第三方数据库表
export function getOtherSqlTableList(http,baseUrl,id){
    return http.post(baseUrl.qyztUrl + `baseInfo/getTableList`, {id:id})
}

//选择第三方数据库表数据
export function selectOtherSqlTable(http,baseUrl,data){
    return http.post(baseUrl.qyztUrl + `regionalTableManage/getDataFromThirdDatabase`, data)
}

//选择数据库
export function importDataFromSql(http,baseUrl,data){
    return http.post(baseUrl.qyztUrl + `regionalTableManage/getDataFromDatabase`,data)
}

//获取专题详细信息byid
export function getThemesDetailById(http,baseUrl,id){
    return http.get(baseUrl.qyztUrl + `regionalTopic/getByTopicId`, {
        params: {
            id:id
        }
    })
}

//编辑单条数据库数据
export function editOneSqlData(http,baseUrl,data){
    return http.post(baseUrl.qyztUrl + `regionalTableManage/updateOneData`,data)
}

//删除单条数据库数据
export function deleteOneSqlData(http,baseUrl,data){
    return http.post(baseUrl.qyztUrl + `regionalTableManage/deleteOneData`, data)
}

//数据栏数据编辑
export function editDataFields(http,baseUrl,data){
    return http.post(baseUrl.qyztUrl + `topicDataColumn/saveOrUpdate`,data)
}

//数据栏数据删除
export function deleteDataFields(http,baseUrl,id){
    return http.post(baseUrl.qyztUrl + `topicDataColumn/delete`, {id:id})
}

//专题数据层级样式编辑
export function editRegionalDataLayerStyle(http,baseUrl,data){
    return http.post(baseUrl.qyztUrl + `regionalTopicLayerStyle/saveOrUpdate`,data)
}

//查询数据栏数据
export function getDataFields(http,baseUrl,data){
    return http.post(baseUrl.qyztUrl + `topicDataColumn/list`,data)
}

//数据项颜色编辑
export function editDataItemColorStyle(http,baseUrl,data){
    return http.post(baseUrl.qyztUrl + `colorStyle/saveOrUpdate`,data)
}

//数据项颜色删除
export function deleteDataItemColorStyle(http,baseUrl,data){
    return http.post(baseUrl.qyztUrl + `colorStyle/delete`,data)
}

//数据项颜色批量编辑
export function multipulEditDataItemColorStyle(http,baseUrl,data){
    return http.post(baseUrl.qyztUrl + `colorStyle/saveOrUpdateBatches`,data)
}

//数据项颜色查询
export function getDataItemColorStyle(http,baseUrl,data){
    return http.post(baseUrl.qyztUrl + `colorStyle/list`, data)
}


//获取echart模板
export function getEchartTemplateList(http,baseUrl,data){
    return http.get(baseUrl.qyztUrl + `regionalChartTemplate/list`,data)
}

//区域样式配置编辑
export function editRegionalStyleConfig(http,baseUrl,data){
    return http.post(baseUrl.qyztUrl + `regionalTopicStyle/saveOrUpdate`,data)
}

//根据数据项获取数值范围
export function getScopeByDataFields(http,baseUrl,data){
    return http.post(baseUrl.qyztUrl + `regionalTableManage/getScopeByDataFields`,data)
}

//根据数据项生成区域填色类型数据
export function getAreaColorTypeList(http,baseUrl,data){
    return http.post(baseUrl.qyztUrl + `regionalTableManage/generateColorStyle`,data)
}


//颜色数值重新平均所有等级(增加数值项)
export function averageNumberLevelAndAddNumberItem(http,baseUrl,data){
    return http.post(baseUrl.qyztUrl + `regionalTableManage/reAverageColorStyles`,data)
}

//获取场景关联区域专题
export function getScenarioRelationRegionalThemeList(http,baseUrl,id){
    return http.get(baseUrl.baseUrl + `tsRScenarioRegional/list?scenarioId=${id}`)
}

//添加区域专题到场景
export function addRegionalThemeToScenario(http,baseUrl,data){
    return http.post(baseUrl.baseUrl + `tsRScenarioRegional/saveOrUpdate`,data)
}

//从场景删除区域专题
export function deleteRegionalThemefromScenario(http,baseUrl,data){
    return http.post(baseUrl.baseUrl + `tsRScenarioRegional/delete`,data)
}














