import { uiBase } from '@p/js/class/ui/ui.js'
import { aggregationApi } from './api'
import { aggregationData } from './data'
import { formationAggregation } from './formationAggregation'
import { organizationAggregation } from './organizationAggregation'
import { spaceAggregation } from './spaceAggregation'
import { zoomLevelAggregation } from './zoomLevelAggregation'
import { aggregationZoomend } from './zoomend'

class aggregationEdit extends uiBase{
    constructor({ QP }){
        super({ QP })
        this.rtti = 'aggregationEdit'
        this.emitConfig = {
            keyChange:'key',//发布订阅
            getAllConfigList: "allConfigList", //所有的配置方案
            currentConfigIdChange:"currentConfigId" ,//当前方案更改
            aggregationTreeDataChange:"treeData",//方案下的分类树
           

            ZCHJZoomLevelTreeDataChange: "ZCHJZoomLevelTreeData:ZA",//战场环境分层分级聚合样式数据
            GDMBSSPlotTypeTreeDataChange:"GDMBSSPlotTypeTreeData:ZA",//固定目标与设施分类标号样式数据
            GDMBSSZoomLevelTreeDataChange: "GDMBSSZoomLevelTreeData:ZA",//固定目标与设施分层分级聚合样式数据
            DTMBLLZoomLevelTreeDataChange: "DTMBLLZoomLevelTreeData:ZA",//动态目标与力量分层分级聚合样式数据
            DTMBLLPlotTypeTreeDataChange: "DTMBLLPlotTypeTreeData:ZA",//动态目标与力量分类标号样式数据
            ZZGXZoomLevelTreeDataChange:"ZZGXZoomLevelTreeData:OA",//组织关系聚合样式数据
            BDGXFormationTreeDataChange: "BDGXFormationTreeData:FA",//编队关系聚合样式数据
            spaceClassConfigDataChange: "classConfigData:SA", //传递给立场分类子组件的数据(空间)
            spaceSetDataChange:"spaceSetData:SA", //所有空间设置的数据

            singleTargetListChange:'singleTargetList',
            treeDatasChange:'treeDatas',
           
            
            
        }
        this.H = new aggregationApi({ QP, parent: this })
        this.D = new aggregationData({ QP, parent: this })
        this.FA = new formationAggregation({ QP, parent: this })
        this.OA = new organizationAggregation({ QP, parent: this })
        this.SA = new spaceAggregation({ QP, parent: this })
        this.ZA = new zoomLevelAggregation({ QP, parent: this })
        this.ZE = new aggregationZoomend({ QP, parent: this })

        // 单目标列表
        this.singleTargetList = []
        // 编队关系树
        this.treeDatas = []

        this.currentConfigId = "1833455892623151106"
        this.treeData = {}
        //新的结局聚合列表
        this.newTitleList = [
            {
                name:"空间关系聚合",
                isExpand:true,
                children:[
                    {
                        name:"固定目标与设施",
                        type:"select",
                    },
                    {
                        name:"军事力量编制",
                        type:"select",
                    },
                    {
                        name:"航班实时数据",
                        type:"select",
                    },
                    {
                        name:"海空情态势",
                        type:"select",
                    },
                ]
            },
            {
                name:"分层分级聚合",
                isExpand:true,
                children:[
                    {
                        name:"测绘地理数据",
                        switch:false,
                        type:"switch",
                    },
                    {
                        name:"固定目标与设施",
                        switch:false,
                        type:"switch",
                    },
                    {
                        name:"军事力量编制",
                        switch:false,
                        type:"switch",
                    },
                    {
                        name:"航班实时数据",
                        switch:false,
                        type:"switch",
                    },
                    {
                        name:"海空情态势",
                        switch:false,
                        type:"switch",
                    },
                ]
            },
            {
                name:"组织关系聚合",
                isExpand:true,
                children:[
                    {
                        name:"军事力量编制",
                        switch:false,
                        type:"switch",
                    },
                    {
                        name:"航班实时数据",
                        switch:false,
                        type:"switch",
                    },
                ]
            },
            {
                name:"编队关系聚合",
                isExpand:true,
                children:[
                    {
                        name:"航班实时数据",
                        switch:false,
                        type:"switch",
                    },
                ]
            },
        ]
    }

    treeDataChange(tree){
        this.treeDatas = tree
        this.emit('treeDatasChange')
    }

    //更改当前配置方案
    changeCurrentConfig(configId) {
        this.currentConfigId = configId
        this.emit('currentConfigIdChange')
        this.getTypeTreeById()
    }

    getTypeTreeById() {
        const res = this.D.getTypeTreeByid(this.currentConfigId);
        this.treeData = res
        this.emit('aggregationTreeDataChange')
    }
}

export { aggregationEdit }