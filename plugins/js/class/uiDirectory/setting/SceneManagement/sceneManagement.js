import { uiBase } from '@p/js/class/ui/ui.js'
import { SceneManagementAPI } from './api'

class SceneManagement extends uiBase {
    constructor({ QP }) {
        super({ QP })
        this.rtti = 'SceneManagement'
        this.emitConfig = {
            activeNameChange: 'activeName',//激活节点name
            reNameobjChange: 'reNameobj',//重命名节点数据
        }
        this.reNameobj = {}
        this.activeName = ""
        this.H = new SceneManagementAPI({ QP, parent: this })
    }
    changeNameType(value) {
        this.reNameobj = value
        this.emit('reNameobjChange')
    }



}
export { SceneManagement }