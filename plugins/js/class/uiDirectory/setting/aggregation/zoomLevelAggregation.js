import { uiBase } from '@p/js/class/ui/ui.js'

class zoomLevelAggregation extends uiBase{
    constructor({ QP, parent }){
        super({ QP })
        this.P = parent
        this.rtti = 'zoomLevelAggregation'
        this.ZCHJZoomLevelTreeData = []//战场环境分层分级聚合样式数据
        this.GDMBSSZoomLevelTreeData = []//固定目标与设施分层分级聚合样式数据
        this.GDMBSSPlotTypeTreeData = []//固定目标与设施分类标号样式数据
        this.DTMBLLZoomLevelTreeData=[]//动态目标与力量分层分级聚合样式数据
        this.DTMBLLPlotTypeTreeData = []//动态目标与力量分类标号样式数据
        this.P.on('aggregationTreeDataChange', treeData => {
            this.ZCHJZoomLevelTreeDataChange()
            this.GDMBSSZoomLevelTreeDataChange()
            this.DTMBLLZoomLevelTreeDataChange()
            this.GDMBSSPlotTypeTreeDataChange()
            this.DTMBLLPlotTypeTreeDataChange()
        })
        this.QP.uiInstancesMap.mapLevel.on("currentLevelListChange", levelList => {
            this.ZCHJZoomLevelTreeDataChange(true)
            this.GDMBSSZoomLevelTreeDataChange(true)
            this.DTMBLLZoomLevelTreeDataChange(true)
        })   
    }
    ZCHJZoomLevelTreeDataChange(noComplate) {
        if (!noComplate) {
            this.ZCHJZoomLevelTreeData = this.P.D.compalteData(this.P.treeData["分层分级"][0].children[0].children);
            this.addContinueToZoomLevelTreeData(this.ZCHJZoomLevelTreeData)
        }
        this.addZoomLevelToTreeData(this.ZCHJZoomLevelTreeData)
        this.P.emit("ZCHJZoomLevelTreeDataChange")
    }

    GDMBSSZoomLevelTreeDataChange(noComplate) {
        if (!noComplate) {
            this.GDMBSSZoomLevelTreeData = this.P.D.compalteData(this.P.treeData["分层分级"][1].children[1].children);
            this.addContinueToZoomLevelTreeData(this.GDMBSSZoomLevelTreeData)
        }
        this.addZoomLevelToTreeData(this.GDMBSSZoomLevelTreeData)
        this.P.emit("GDMBSSZoomLevelTreeDataChange")
    }

    DTMBLLZoomLevelTreeDataChange(noComplate) {
        if (!noComplate) {
            this.DTMBLLZoomLevelTreeData = this.P.D.compalteData(this.P.treeData["分层分级"][2].children[1].children);
            this.addContinueToZoomLevelTreeData(this.DTMBLLZoomLevelTreeData)
        }
        this.addZoomLevelToTreeData(this.DTMBLLZoomLevelTreeData)
        this.P.emit("DTMBLLZoomLevelTreeDataChange")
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

    addContinueToPlotTypeTreeData(data,typeIdList,groupLevelFlag) {
        this.U.eachTreeData({
            tree: data, callback: (item, index, parent) => {
                for (let typeId of typeIdList) {
                    const typeName = this.P.D.tableHeadDict[typeId]
                    if (parent && parent[typeName] && (parent[typeName].plotId || parent[typeName].continue) && !item[typeName].plotId) item[typeName].continue = true
                }
                if(groupLevelFlag&&parent && (parent.groupLevel||parent.continue) && !item.groupLevel) item.continue = true
        }})
    }
    
    GDMBSSPlotTypeTreeDataChange() {
        this.GDMBSSPlotTypeTreeData = this.P.D.compalteTreeData(this.P.treeData["分层分级"][1].children[0].children, ['1821440127908904961', '1823197710638264321', '1836700235802763265', '1823195866042085377','1844624907752091649']);
        this.addContinueToPlotTypeTreeData(this.GDMBSSPlotTypeTreeData,["1823195866042085377","1821440127908904961","1823197710638264321","1836700235802763265"])
        this.P.emit("GDMBSSPlotTypeTreeDataChange")
    }

    DTMBLLPlotTypeTreeDataChange() {
        this.DTMBLLPlotTypeTreeData = this.P.D.compalteTreeData(this.P.treeData["分层分级"][2].children[0].children, ['1821440127908904961', '1823197710638264321', '1836700235802763265', '1823195866042085377', '1844358833236299777', '1844358861258444802']);//军标、象形、概略、极简
        this.addContinueToPlotTypeTreeData(this.DTMBLLPlotTypeTreeData,["1823195866042085377","1821440127908904961","1823197710638264321","1836700235802763265","1844358833236299777","1844358861258444802"],true)//军标、象形、概略、极简、编队/群、三维
        this.P.emit("DTMBLLPlotTypeTreeDataChange")
    }
}

export { zoomLevelAggregation }