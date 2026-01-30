import { uiBase } from '@p/js/class/ui/ui.js'
import { applyAdminApi } from './api'
class countryRegions extends uiBase {
    constructor({ QP }) {
        super({ QP })
        this.rtti = 'countryRegions'
        this.emitConfig = {
            
        }
        this.H = new applyAdminApi({ QP, parent: this })
    }
}
export { countryRegions }