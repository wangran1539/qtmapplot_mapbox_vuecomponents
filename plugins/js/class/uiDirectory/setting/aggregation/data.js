import { uiBase } from '@p/js/class/ui/ui.js'

class aggregationData extends uiBase{
    constructor({ QP, parent }){
        super({ QP })
        this.P = parent
        this.rtti = 'aggregationData'

        this.H = this.P.H

        // 所有分类
        this.typeDataMap = {}
        // 聚合类型字典（表头）
        this.tableHeadDict = {}
        // 聚合关系字典（分层分级、组织关系、编队关系、空间关系）
        this.aggregationDict = {}
        // 所有样式
        this.styleDataMap = {}
        //TreeData是否初始化完成
        this.isTreeData = false

        this.init()
    }
    
    init(){
        Promise.all([this.H.managerList(),this.H.typeList(),this.H.polyList(),this.H.styleList()]).then(resList=>{
            // 获取所有分类
            resList[0].data.data.forEach(item=>{
                this.typeDataMap[item.id] = item
            })
            // 获取聚合类型字典（表头）
            resList[1].data.rows.forEach(item=>{
                this.tableHeadDict[item.id] = item.name
            })
            // 获取聚合关系字典（分层分级、组织关系、编队关系、空间关系）
            resList[2].data.rows.forEach(item=>{
                this.aggregationDict[item.id] = item.name
            })
            // 获取所有样式
            resList[3].data.rows.forEach(item=>{
                this.styleDataMap[item.id] = item
            })
            this.P.initComplete()
        })
    }

    // 获取所有配置方案
    getAllConfigList(){
        let returnList = []
        for(let i in this.typeDataMap){
            const item = this.typeDataMap[i]
            if(item.pid === '0')returnList.push(item)
        }
        return returnList
    }

    // 获取方案下的分类树
    getTypeTreeByid(id){
        const treeData = this.DU.listToTree({
            list:Object.values(this.typeDataMap),
            pid:id
        })
        this.U.eachTreeData({ tree:treeData, callback:item=>{
            item.styleChildren = this.getStylesById(item.id)
        }})
        let returnObj = {}
        treeData.forEach(item=>{
            const itemKey = this.aggregationDict[item.polyId]
            if(returnObj[itemKey]){
                returnObj[itemKey].push(item)
            }else{
                returnObj[itemKey] = [item]
            }
        })
        return returnObj
    }

    async styleSaveOrUpdateBatch(list){
        const res = await this.H.styleSaveOrUpdateBatch(list)
        res.data.data.forEach(item=>{
            this.styleDataMap[item.id] = item
        })
        return res.data.data
    }

    async managerSaveOrUpdateBatch(list){
        const res = await this.H.managerSaveOrUpdateBatch(list)
        res.data.data.forEach(item=>{
            this.typeDataMap[item.id] = item
        })
        return res.data.data
    }

    async managerDeleteBatch(ids){
        ids.forEach(v=>{
            delete this.typeDataMap[v]
        })
        const res = await this.H.managerDeleteBatch(ids)
        return 
    }

    async styleDeleteBatch(ids){
        ids.forEach(v=>{
            delete this.styleDataMap[v]
        })
        const res = await this.H.styleDeleteBatch(ids)
        return 
    }

    // 通过id获取空间聚合信息
    getSpaceStyleById(id){
        let returnObj = {}
        for(let i in this.styleDataMap){
            const item = this.styleDataMap[i]
            if(item.speciesId === id)returnObj[this.tableHeadDict[item.typeId]] = item
        }
        return returnObj
    }

    // 通过id获取style数据
    getStylesById(id){
        let returnList = []
        for(let i in this.styleDataMap){
            const item = this.styleDataMap[i]
            if(item.speciesId === id){
                returnList.push(item)
            }
        }
        return returnList
    }

    // 补全数据
    compalteData(typeData){
        let returnList = []
        for(let i=0;i<8;i++){
            let returnItem = {}
            typeData.forEach(item=>{
                returnItem[item.name] = item.styleChildren.find(v=>v.zoomIndex === i) || { "speciesId": item.id, "zoomIndex": i ,"orders":item.orders}
            })
            returnList.push(returnItem)
        }
        return returnList
    }

    // 补全树形结构数据
    compalteTreeData(tree, typeIdList){
        let copyTree = this.U.jps(tree)
        this.U.eachTreeData({ tree:copyTree, callback:item=>{
            typeIdList.forEach(tiItem=>{
                const findData = item.styleChildren.find(v=>v.typeId === tiItem)
                if(findData){
                    item[this.tableHeadDict[tiItem]] = findData
                }else{
                    item[this.tableHeadDict[tiItem]] = {
                        "typeId": tiItem,
                        "speciesId": item.id,
                    }
                }
            })
        }})
        return copyTree
    }

    
    addContinueToZoomLevelTreeData(data) {
        for (let i in data) {
            for (let j in data[i]) {
                if (i > 0 && !data[i][j].id && ( data[i-1][j].id || data[i-1][j].continue)) {
                    let obj = { ...data[i - 1][j], zoomIndex: data[i][j].zoomIndex , continue:true};
                    delete obj.id
                    data[i][j]=obj
                }
            }
        }
        return data;
    }

    complateContinueAndTilePlotTypeTreeData(data, typeIdList, groupLevelFlag) {
        let tileData={}
        this.U.eachTreeData({ tree: data, callback: (item, index, parent) => {
            if(parent.nameList){
                item.nameList = this.U.jps(parent.nameList)
                item.nameList.push(item.name)
            }else{
                item.nameList = [item.name]
            }
            for (let typeId of typeIdList) {
                const typeName = this.tableHeadDict[typeId]
                if (parent && parent[typeName] && (parent[typeName].plotId || parent[typeName].continue) && !item[typeName].plotId) { 
                    let obj = { ...parent[typeName], typeId: parent[typeName].typeId , continue:true};
                    delete obj.id
                    item[typeName]=obj
                } 
            }
            if (groupLevelFlag && parent && (parent.groupLevel || parent.continue) && !item.groupLevel) {
                item.groupLevel=parent.groupLevel
            } 
            tileData[item.name]=item
        }})
        return tileData
    }
}

export { aggregationData }