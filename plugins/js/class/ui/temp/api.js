import { uiBase } from '@p/js/class/ui/ui.js'

class tempApi extends uiBase{
    constructor({ QP, parent }){
        super({ QP })
        this.P = parent
        this.rtti = 'tempApi'
    }
}

export { tempApi }