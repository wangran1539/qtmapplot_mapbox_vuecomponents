import { uiBase } from '../../../ui/ui.js'

class plotAttributeApi extends uiBase{
    constructor({ QP, parent }){
        super({ QP })
        this.P = parent
        this.rtti = 'plotAttributeApi'
    }
    getAppliedCountry(){
        return this.R.get(this.UC.baseUrl + 'schemeColor/getAppliedCountry')
    }
}

export { plotAttributeApi }