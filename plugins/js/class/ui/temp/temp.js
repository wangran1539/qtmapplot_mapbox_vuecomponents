import { uiBase } from '@p/js/class/ui/ui.js'
import { tempApi } from './api'

class temp extends uiBase{
    constructor({ QP }){
        super({ QP })
        this.rtti = 'temp'
        this.emitConfig = {
            keyChange:'key',//发布订阅
        }

        this.H = new tempApi({ QP, parent: this })
    }
}

export { temp }