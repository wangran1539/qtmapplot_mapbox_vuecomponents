// 数据体系
import { utilsBase } from '../utils'

class dataSystemUtil extends utilsBase{
    constructor({ QP, parent }){
        super({ QP })
        this.rtti = 'dataSystemUtil'
        this.P = parent

        this.gdmbssData=[]
    }

    async gdmbssDataList() {
        if ( !this.gdmbssData.length) {
            let data = {
                url: "online/cgform/api/getData/5aa5af58d664437dbfcf0481dce68983?hasQuery=true&column=id&order=asc&pageSize=-521",
                requestMethod: "get",
            }
            const res = await this.P.postData(data);
            if (res.data.result.records) this.gdmbssData = res.data.result.records;
        }
        return this.gdmbssData  
    }
}
export { dataSystemUtil }