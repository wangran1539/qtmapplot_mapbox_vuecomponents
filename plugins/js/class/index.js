import { utils } from './utils/utils'
import { interactionUtil } from './utils/interaction/interaction'
import { mapUtil } from './utils/map/map'
import { dataUtil } from './utils/data/data'
import eventEmitter from './eventEmitter'
import { jeecgUtil } from './utils/jeecg/jeecg'
import { countryColorUtil } from './utils/map/countryColor'

class qtPlugins{
    constructor({ MAPSDK, REQUEST, URLCONFIG, C3D}){
        this.rtti = 'qtPlugins'
        this.MS = MAPSDK
        this.C3D = C3D
        this.CM = MAPSDK.combimethod
        this.M = this.MS._coreMap._mapboxMap
        this.R = REQUEST
        this.UC = URLCONFIG

        this.E = new eventEmitter()

        this.uiInstancesMap = {}

        this.initUtilsInstances()

    }
    initUtilsInstances(){
        this.U = new utils({ QP:this })
        this.MU = new mapUtil({ QP:this })
        this.IU = new interactionUtil({ QP:this })
        this.DU = new dataUtil({ QP:this })
        this.JU = new jeecgUtil({ QP:this })
        this.CCU = new countryColorUtil({ QP:this })
    }
    getInstancesByClassName(className){
        const [ parentCN, childCN ] = className.split(':')
        if(!this.uiInstancesMap[parentCN])console.error(`${parentCN}实例不存在plugins/js/class/index.js`)
        if(childCN){
            if(!this.uiInstancesMap[parentCN][childCN])console.error(`${parentCN}实例不存在子类${childCN}plugins/js/class/index.js`)
            return this.uiInstancesMap[parentCN][childCN]
        }else{
            return this.uiInstancesMap[parentCN]
        }
    }
    // 在需要调用其他类中的方法时使用此方法调用
    METHODPASSAGE(className,methodName,...param){
        const instances = this.getInstancesByClassName(className)
        if(!instances[methodName])console.error(`${className}实例中方法${methodName}不存在plugins/js/class/index.js`)
        return instances[methodName](...param)
    }
    // 在需要获取其他类中的变量时使用此方法调用
    DATAPASSAGE(className,dataKey){
        const instances = this.getInstancesByClassName(className)
        return instances[dataKey]
    }
}

export {
    qtPlugins
}