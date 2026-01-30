import { utilsBase } from '../utils'

class toolBarChildrenUtil extends utilsBase{
    constructor({ QP, parent }){
        super({ QP })
        this.rtti = 'toolBarChildrenUtil'
        this.P = parent

        this.emitConfig = {
        }

    }

    async aiUrl(Text){
        const res = await this.R.post(this.UC.aiUrl, { Text }, {
            headers:{
                'Content-type':'multipart/form-data'
            }
        })
        return res.data.result
    }

}

export { toolBarChildrenUtil }