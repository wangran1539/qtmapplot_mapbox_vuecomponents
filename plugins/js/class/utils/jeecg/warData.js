import { utilsBase } from '../utils'

class warDataChildrenUtil extends utilsBase{
    constructor({ QP, parent }){
        super({ QP })
        this.rtti = 'warDataChildrenUtil'
        this.P = parent

        this.emitConfig = {
        }

    }

    // 作战数据的分类查询
    async executeDeployCategorySelect() {
        // const res = await this.R.get(this.UC.eventUrl + `execute/deploy_category_select`)
        // return res.data.data
        return null
    }
    // 分类详情请求地址
    async executeDataDeployfileS(ids){
        // const res = await this.R.post(this.UC.eventUrl + `execute/data_deployfile_s`,{"data":{"category_id":ids}})
        // return res.data.data || []
        return []
    }
}

export { warDataChildrenUtil }