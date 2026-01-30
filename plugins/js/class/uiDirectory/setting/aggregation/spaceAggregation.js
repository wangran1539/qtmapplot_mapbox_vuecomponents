import { uiBase } from '@p/js/class/ui/ui.js'
class spaceAggregation extends uiBase{
    constructor({ QP, parent }){
        super({ QP })
        this.P = parent
        this.rtti = 'spaceAggregation'
        this.classConfigData = []
        this.spaceSetData = {}
        
        this.P.on('aggregationTreeDataChange', treeData => {
            this.spaceSetData = this.P.D.getSpaceStyleById(treeData.空间关系[0].id)
            this.classConfigData = treeData.空间关系[0].children[1].children
            this.P.emit('spaceSetDataChange')
            this.P.emit('spaceClassConfigDataChange')
        })
    }
}

export { spaceAggregation }