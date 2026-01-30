import { uiBase } from '@p/js/class/ui/ui.js'
import { qtGeneralScenarioApi } from './api'

class qtGeneralScenario extends uiBase{
    constructor({ QP }){
        super({ QP })
        this.rtti = 'qtGeneralScenario'
        this.emitConfig = {
            getTypeList:'typeList',//三维模拟通用场景库类型列表
        }
        this.H = new qtGeneralScenarioApi({ QP, parent: this })
        this.typeList = [
            {
                name:"类别AAAA",
                isExpand:true,
                children:[
                    {
                        name:"通用场景名称111",type:'X3d',size:'1.7MB',canSet:false,
                    },
                    {
                        name:"通用场景名称222",type:'X3d',size:'1.7MB',canSet:false,
                    },
                    {
                        name:"通用场景名称333",type:'UE',size:'1.7MB',canSet:false,
                    },
                    {
                        name:"通用场景名称444",type:'X3d',size:'1.7MB',canSet:false,
                    },
                    {
                        name:"通用场景名称155",type:'UE',size:'1.7MB',canSet:false,
                    },
                    {
                        name:"通用场景名称66",type:'X3d',size:'1.7MB',canSet:false,
                    },
                ]
            },
            {
                name:"类别BBBB",
                isExpand:true,
                children:[
                    {
                        name:"通用场景名称B111",type:'X3d',size:'1.7MB',canSet:false,
                    },
                    {
                        name:"通用场景名称B222",type:'X3d',size:'1.7MB',canSet:false,
                    },
                    {
                        name:"通用场景名称B333",type:'UE',size:'1.7MB',canSet:false,
                    },
                    {
                        name:"通用场景名称B444",type:'X3d',size:'1.7MB',canSet:false,
                    },
                    {
                        name:"通用场景名称B155",type:'UE',size:'1.7MB',canSet:false,
                    },
                    {
                        name:"通用场景名称B66",type:'X3d',size:'1.7MB',canSet:false,
                    },
                ]
            }
        ]

        this.TwinningList = [
            {
                name:"倾斜摄影",
                isExpand:true,
                children:[
                    {
                        name:"城市类型A",
                        isExpand:true,
                        children:[
                            { name:"北京",size:'5449m²',canSet:false,},
                            { name:"天津",size:'2449m²',canSet:false,},
                            { name:"上海",size:'15449m²',canSet:true,},
                            { name:"广州",size:'495m²',canSet:false,},
                            { name:"台北",size:'25449m²',canSet:false,},
                            { name:"台中",size:'54249m²',canSet:false,},
                            { name:"台南",size:'45449m²',canSet:false,},
                            { name:"高雄",size:'5949m²',canSet:false,},
                        ]
                    },
                    {
                        name:"城市类型B",
                        isExpand:true,
                        children:[
                            { name:"北京CBD",size:'449m²',canSet:true,},
                            { name:"北京软件园",size:'449m²',canSet:false,},
                            { name:"北京花园路",size:'449m²',canSet:false,},
                        ]
                    },
                ]
            },
            {
                name:"三维仿真",
                isExpand:true,
                children:[
                    {
                        name:"区域类型A",
                        isExpand:true,
                        children:[
                            { name:"北京",size:'5449m²',canSet:false,},
                            { name:"天津",size:'2449m²',canSet:false,},
                            { name:"上海",size:'15449m²',canSet:false,},
                            { name:"广州",size:'495m²',canSet:false,},
                            { name:"台北",size:'25449m²',canSet:false,},
                            { name:"台中",size:'54249m²',canSet:false,},
                            { name:"台南",size:'45449m²',canSet:false,},
                            { name:"高雄",size:'5949m²',canSet:false,},
                        ]
                    },
                    {
                        name:"军事设施类型B",
                        isExpand:true,
                        children:[
                            { name:"北京CBD",size:'449m²',canSet:false,},
                            { name:"北京软件园",size:'449m²',canSet:false,},
                            { name:"北京花园路",size:'449m²',canSet:false,},
                        ]
                    },
                ]
            }
        ]
    }
}

export { qtGeneralScenario }