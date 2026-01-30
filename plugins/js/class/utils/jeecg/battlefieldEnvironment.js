import { utilsBase } from '../utils'

class battlefieldEnvironmentChildrenUtil extends utilsBase{
    constructor({ QP, parent }){
        super({ QP })
        this.rtti = 'battlefieldEnvironmentChildrenUtil'
        this.P = parent
        this.emitConfig = {}
    }

    // 获取测绘地理数据的分类表
    async getMappingGeographyClassData() {
        let data = {
            url: `online/cgform/api/getData/45a5b7abb11741809ce3c4e35ae020d2?hasQuery=true&type=1&column=id&order=asc&pageNo=1&pageSize=30`,
            requestMethod: "get",
        }
        const res = await this.P.postData(data); 
        return res.data.result.records
    }
    // 获取气象水文的分类表
    async getMHClassData() {
        let data = {
            url: `online/cgform/api/getData/45a5b7abb11741809ce3c4e35ae020d2?hasQuery=true&type=2&column=id&order=asc&pageNo=1&pageSize=30`,
            requestMethod: "get",
        }
        const res = await this.P.postData(data); 
        return res.data.result.records
    }
    // 获取测绘地理数据的默认样式表
    async getMappingGeographyStyleData(){
        const dataChildren = {
            url: `online/cgform/api/getData/47edde2cb66a4b8dafa5f60053b81662?hasQuery=true&column=id&order=asc&pageNo=1&pageSize=10`,
            requestMethod: "get",
        };
        const resChildren = await this.P.postData(dataChildren);
        const length = resChildren.data.result.total;
        const dataChildrens = {
            url: `online/cgform/api/getData/47edde2cb66a4b8dafa5f60053b81662?hasQuery=true&column=id&order=asc&pageNo=1&pageSize=${length}`,
            requestMethod: "get",
        };
        const res = await this.P.postData(dataChildrens)
        return res
    }
    //修改后的样式添加到自定义样式表
    async updateSurveyingDataStyle(type,param){
        const data = {
            url:`online/cgform/api/form/c58532e070884972b24c48bba626db34?tabletype=1`,
            requestMethod:type,
            data:param
        }
        const res =  await this.P.postData(data)
        return res
    }

}

export { battlefieldEnvironmentChildrenUtil }