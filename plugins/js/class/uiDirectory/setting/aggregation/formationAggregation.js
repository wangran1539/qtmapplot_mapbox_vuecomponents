import { uiBase } from '@p/js/class/ui/ui.js'

class formationAggregation extends uiBase{
    constructor({ QP, parent }){
        super({ QP })
        this.P = parent
        this.rtti = 'formationAggregation'
        this.BDGXFormationTreeData = []//编队关系聚合样式数据
        this.BDGXFormationTreeTitleData = {}//编队关系聚合切换title需要传递的数据
        this.P.on('aggregationTreeDataChange', treeData => {
            this.BDGXFormationTreeDataChange()
        })
        this.QP.uiInstancesMap.mapLevel.on("currentLevelListChange", levelList => {
            this.BDGXFormationTreeDataChange(true)
        }) 
    }
    BDGXFormationTreeDataChange(noComplate) {
        if (!noComplate) {
            this.BDGXFormationTreeData = this.P.D.compalteData(this.P.treeData["编队关系"][0].children[0].children);
            this.addContinueToZoomLevelTreeData(this.BDGXFormationTreeData)
            this.BDGXFormationTreeTitleData = this.P.treeData["编队关系"][0].children[0];
        }
        this.addZoomLevelToTreeData(this.BDGXFormationTreeData)
        this.P.emit("BDGXFormationTreeDataChange")  
    }
    changeUsedStatus(isUsed) {
        this.BDGXFormationTreeTitleData.used = isUsed;
        this.P.D.managerSaveOrUpdateBatch([this.BDGXFormationTreeTitleData])
    }

    addContinueToZoomLevelTreeData(data) {
        for (let i in data) {
            for (let j in data[i]) {
                if (i > 0 && !data[i][j].id && ( data[i-1][j].id || data[i-1][j].continue)) {
                    data[i][j].continue = true
                }
            }
        }
    }
    addZoomLevelToTreeData(data) {
        const levelList= this.DATAPASSAGE("mapLevel","currentLevelList")
        return data.map((item,index) => {
           item["层级名称"]=levelList[index]
           return item
        });
    }
}

export { formationAggregation }