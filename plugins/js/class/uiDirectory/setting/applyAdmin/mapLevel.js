import { uiBase } from '@p/js/class/ui/ui.js'
import { applyAdminApi } from './api'
class mapLevel extends uiBase {
    constructor({ QP }) {
        super({ QP })
        this.rtti = 'mapLevel'
        this.emitConfig = {
            currentPreInstallChange: "currentPreInstall",//改变当前预设
            preInstallListChange: "preInstallList",//改变预设列表
            currentLevelListChange:"currentLevelList",//改变当前层级列表
        }
        this.H = new applyAdminApi({ QP, parent: this })
        this.currentPreInstall = null,
        this.currentLevelList = []
        this.preInstallList = []   
        this.getPreInstallList(true)
    }
    changeCurrentPreInstall(preInstall) {
        if (this.currentPreInstall) {
            this.H.styleMaplevelClassifySaveOrUpdateBatch([{ id: this.currentPreInstall, actived: 0 }]).then(() => { })
        }
        this.H.styleMaplevelClassifySaveOrUpdateBatch([{ id: preInstall, actived: 1 }]).then(() => {})
        this.currentPreInstall = preInstall
        this.emit("currentPreInstallChange")
        this.H.getStyleMaplevelList({classifyId:preInstall}).then(res => {
            this.changeCurrentLevelList(res.data.result?res.data.result:[])
        })
    }
    changeCurrentLevelList(list) {
        this.currentLevelList = list
        this.emit("currentLevelListChange")
    }
    async getPreInstallList(isSetCur) {
        let res = await this.H.getStyleMaplevelClassifyList()
        this.changePreInstallList(res?res:[],isSetCur)
    }
    changePreInstallList(list, isSetCur) {
        this.preInstallList = list
        if (isSetCur) {
            let activePreInstall = this.preInstallList.find(item => item.actived);
            this.changeCurrentPreInstall(activePreInstall?activePreInstall.id:list[0].id)
        }
        this.emit("preInstallListChange")
    }
}
export { mapLevel }