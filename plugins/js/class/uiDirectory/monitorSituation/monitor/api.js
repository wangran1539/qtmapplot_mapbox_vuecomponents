import { uiBase } from '@p/js/class/ui/ui.js'

class monitorApi extends uiBase{
    constructor({ QP, parent }){
        super({ QP })
        this.P = parent
        this.rtti = 'monitorApi'
    }
}

export { monitorApi }