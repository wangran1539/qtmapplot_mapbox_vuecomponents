import { uiBase } from '@p/js/class/ui/ui.js'

class cluster extends uiBase{
    constructor({ QP }){
        super({ QP })
        this.rtti = 'cluster'
        this.emitConfig = {
            dialogTypeChange:'dialogType',
            menuRuleItemChange:'menuRuleItem'
        }

        this.classList = []

        // 弹框类型为空字符串时关闭弹框
        this.menuRuleItem = {}
        this.menuClassItem = {}

        this.initData()
    }

    initData(){
        this.JU.cluster.initCompleted().then(()=>{
            this.initComplete()
        })
    }

    openSideMenu(classItem,ruleItem){
        this.menuRuleItem = ruleItem
        this.menuClassItem = classItem
        this.emit('menuRuleItemChange')
    }

    addRule(classItem,name){
        this.JU.cluster.clusterRuleAdd({
            pid:'root',
            class_id:classItem.id,
            name
        })
        this.closeDialog()
    }

    openDialog(type){
        this.dialogType = type
        this.emit('dialogTypeChange')
    }

    closeDialog(){
        this.dialogType = ''
        this.emit('dialogTypeChange')
    }

    closeSideMenu(){
        this.openSideMenu({},{})
    }



}

export { cluster }