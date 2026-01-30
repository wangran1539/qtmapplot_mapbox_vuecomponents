import { uiBase } from '@p/js/class/ui/ui.js'
import { monitorApi } from './api'

class monitor extends uiBase{
    constructor({ QP }){
        super({ QP })
        this.rtti = 'monitor'
        this.emitConfig = {
            keyChange:'key',//发布订阅
        }
        this.H = new monitorApi({ QP, parent: this })
        this.configData = null
    }
    getConfigData(val){
        this.JU.battlefieldEnvironment.getMappingGeographyStyleData().then((res) =>{
            const style = res.data.result.records.filter(item => item.id === "1871989651225460737")
            style[0]["style"] = JSON.parse(style[0]["style"])
            const config = new QTMap.QTLayerConfig(mapSDK,style[0]["style"][0])
            if(val.isCheck && val.id ==="Product_Real_AirPlace"){
                let urls = null
                if(style[0]["style"][0]["$vars"]["url"]["type"] === "urlpath"){
                    urls =`http://${document.location.host}${process.env.VUE_APP_BASE_API}/event/execute/mvt-flight/{z}/{x}/{y}.pbf`
                }else{
                    urls =style[0]["style"][0]["$vars"]["url"]["default"]
                }
                config.add({
                    url: urls,
                    icon: 'flight-aircraft',
                    size: 1
                })
                this.configData = config
            }else{
                const config =  this.configData
                config.remove()
            }
        })
  
    }
}

export { monitor }