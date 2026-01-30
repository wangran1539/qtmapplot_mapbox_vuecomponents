import { uiBase } from '@p/js/class/ui/ui.js'

class organizationAggregation extends uiBase{
    constructor({ QP, parent }){
        super({ QP })
        this.P = parent
        this.rtti = 'organizationAggregation'
        this.levelType = "默认等级"
        this.ZZGXZoomLevelTreeData = []//组织关系聚合样式数据
        this.ZZGXZoomLevelControlData = {}
        this.P.on('aggregationTreeDataChange', treeData => {
            this.ZZGXZoomLevelTreeDataChange()
        })
        this.QP.uiInstancesMap.mapLevel.on("currentLevelListChange", levelList => {
            this.ZZGXZoomLevelTreeDataChange(true)
        }) 
    }
    changeUsedStatus(isUsed) {
        this.ZZGXZoomLevelControlData.used = isUsed;
        this.P.D.managerSaveOrUpdateBatch([this.ZZGXZoomLevelControlData])
    }
    changeLevelType(e) {
        this.levelType = e;
        this.ZZGXZoomLevelTreeDataChange();
    }
    ZZGXZoomLevelTreeDataChange(noComplate) {
        if (!noComplate){
            this.ZZGXZoomLevelControlData = this.P.treeData["组织关系"][0].children[1];
            this.ZZGXZoomLevelTreeData = this.P.D.compalteData(this.P.treeData["组织关系"][0].children[1].children[0].children);
            this.addContinueToZoomLevelTreeData(this.ZZGXZoomLevelTreeData)
        } 
        this.addZoomLevelToTreeData(this.ZZGXZoomLevelTreeData)
        this.P.emit("ZZGXZoomLevelTreeDataChange") 

    }
    addZoomLevelToTreeData(data) {
        const levelList= this.DATAPASSAGE("mapLevel","currentLevelList")
        return data.map((item,index) => {
           item["层级名称"]=levelList[index]
           return item
        });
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
    
}

export { organizationAggregation }