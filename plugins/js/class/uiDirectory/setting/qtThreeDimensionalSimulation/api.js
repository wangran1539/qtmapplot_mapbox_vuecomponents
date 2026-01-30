import { uiBase } from '@p/js/class/ui/ui.js'

class qtGeneralScenarioApi extends uiBase{
    constructor({ QP, parent }){
        super({ QP })
        this.P = parent
        this.rtti = 'qtGeneralScenarioApi'
    }
}

export { qtGeneralScenarioApi }