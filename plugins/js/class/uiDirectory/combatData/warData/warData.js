import { uiBase } from '@p/js/class/ui/ui.js'

class warData extends uiBase{
    constructor({ QP }){
        super({ QP })
        this.rtti = 'warData'
        this.emitConfig = {
            classTreeDataChange:'classTreeData',
            isShowStyleConfigChange:'isShowStyleConfig'
        }

        this.classDataMap = {}
        this.classTreeData = []

        this.refreshClassData()

        // 现存于图上的分类ids
        this.nowClassIds = []
        // key:分类id val:[分类下数据的每一个id]
        this.classIdDict = {}
        // 上图标号对象
        this.plots = {}

        this.isShowStyleConfig = false

        // 属于当前分类的模板
        this.styleTempList = []
        // 所有模板
        this.styleRootList = []


    }

    openStyleConfig(nowSelectClass){
        if(this.isShowStyleConfig){
            this.isShowStyleConfig = false
            this.emit('isShowStyleConfigChange')
        }else{
            if(nowSelectClass){
                this.isShowStyleConfig = true
                const itemId = nowSelectClass.item.id
                this.JU.cluster.getRootStyleListByTypeAndClassId('warData',itemId).then(res=>{
                    this.styleTempList = res
                    this.emit('isShowStyleConfigChange')
                })
            }else{
                console.error(`作战数据的分类数据错误plugins/js/class/uiDirectory/combatData/warData/warData.js`)
            }
        }
    }

    closeStyleConfig(){
        this.isShowStyleConfig = false
        this.emit('isShowStyleConfigChange')
    }

    refreshClassData(){
        this.JU.cluster.initCompleted().then(()=>{
            this.classDataMap = this.JU.cluster.classTreeMap
            this.classTreeData = this.JU.cluster.getTreeDataByName('作战数据')
            this.emit('classTreeDataChange')
            this.styleRootList = this.JU.cluster.styleRootList

            this.initComplete()
        })
    }

    async getNameById(id){
        await this.initCompleted()
        if(this.classDataMap[id]){
            return this.classDataMap[id].name
        }else{
            console.error('分类中不存在的错误数据plugins/js/class/uiDirectory/combatData/warData/warData.js',id)
            return ''
        }
    }

    refreshPlotByList ({ bindList, delClassId, dataResList }) {
        const that = this
        function refreshPlotVisible(){
            bindList.forEach(v=>{
                const itemShowFlag = that.METHODPASSAGE('plotManage','getShowFlagByTreeId',v.id)
                if(!that.classDataMap[v.bind_id]) return
                const itemId = that.classDataMap[v.bind_id].class_id
                if(that.classIdDict[itemId]){
                    that.classIdDict[itemId].forEach(cid=>{
                        that.plots[cid].visible = itemShowFlag
                    })
                }
            })
        }
        this.MU.sdkLoaded({
            callback: () => {
                if(dataResList.length){
                    dataResList.forEach(item => {
                        let itemPlot = new qtmap.QTMapObject(this.MS, {
                            code: '10:202010000100',
                            controlPoints: [+item.lon, +item.lat]
                        })
                        itemPlot.attributes.qtCountry = item.country
                        itemPlot.clusterInfo = item
                        itemPlot.addToMap()
                        setTimeout(()=>{
                            this.JU.cluster.setStateAndSwitchRule(itemPlot)
                        },1000)
                        this.plots[item.id] = itemPlot
                        if (this.classIdDict[item.category_id]) {
                            this.classIdDict[item.category_id].push(item.id)
                        } else {
                            this.classIdDict[item.category_id] = [item.id]
                        }
                    })
                    this.CCU.refreshCountryColorPlot()
                    refreshPlotVisible()
                }else{
                    refreshPlotVisible()
                }
                
                delClassId.forEach(v => {
                    const delId = this.classIdDict[v]
                    delete this.classIdDict[v]
                    if(delId)delId.forEach(v => {
                        this.plots[v].remove()
                        delete this.plots[v]
                    })
                })
            }
        })
    }
}

export { warData }