import { baseClass } from '../base'

class uiBase extends baseClass{
    constructor({ QP }){
        super({ QP })
        this.rtti = 'uiBase'
    }
}

export {
    uiBase
}