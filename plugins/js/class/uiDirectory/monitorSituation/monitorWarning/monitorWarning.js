import { uiBase } from '@p/js/class/ui/ui.js'
import { monitorWarningApi } from './api'
class monitorWarning extends uiBase {
    constructor({ QP, parent }) {
        super({ QP })
        this.rtti = 'monitorWarning'
        this.P = parent
        this.H = new monitorWarningApi({ QP, parent: this })
        this.emitConfig={
            warningRulesListChange:'warningRulesList',
            reNameObjChange:'reNameObj',
            ruleCategoryListChange:'ruleCategoryList'
        }
        this.warningRulesList=[]
        this.reNameObj={id:"",name:""}
        this.ruleCategoryList=[]
    }
    refreshTree(){
        this.H.listTreeRule().then(res=>{
            this.warningRulesList=res.data.data
            this.emit('warningRulesListChange')
        })
        this.H.listRuleCategory().then(res=>{
            this.ruleCategoryList=res.data.data.map(i=>{
                return { label:i.name,value:i.id}
            })
            this.emit('ruleCategoryListChange')
        })
    }
    changeData(type,value){
        this[type] = value
        this.emit(`${type}Change`)
    }
}
export {
    monitorWarning
}