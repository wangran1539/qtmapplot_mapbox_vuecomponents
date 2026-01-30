import { utilsBase } from '../utils'

class countryColorUtil extends utilsBase{
    constructor({ QP }){
        super({ QP })
        this.rtti = 'countryColorUtil'

        this.emitConfig = {
            'countryColorDictChange':'countryColorDict',
        }

        // 当前使用的配色方案
        this.countryColorDict = {}

        this.refreshTimeout = null
    }
    setCountryColorDict(dict){
        this.countryColorDict = dict
        this.refreshCountryColorPlot()
        this.emit('countryColorDictChange')
    }

    refreshCountryColorPlot(){
        clearTimeout(this.refreshTimeout)
        this.refreshTimeout = setTimeout(()=>{
            if(Object.keys(this.countryColorDict).length){
                this.MU.eachAllPlot(itemPlot=>{
                    this.setItemCountryColor(itemPlot)
                })
            }    
        },100)
    }

    setListCountryColor(list){
        list.forEach(item=>{
            this.setItemCountryColor(item)
        })
    }

    setItemCountryColor(itemPlot){
        const itemColor = this.getColorByPlot(itemPlot)
        if(itemColor){
            const colorInfo = {
                'override-line-color':itemColor.color,
                'override-color':itemColor.color,
                'override-label-color':itemColor.textColor,
                'override-fill-color':itemColor.color,
            }
            // itemPlot.overrideInfo = colorInfo
            itemPlot.setOverrides(colorInfo)
        }else{
            this.clearItemOverrideColor(itemPlot)
        }
    }

    getColorByPlot(itemPlot){
        if(itemPlot && itemPlot.attributes && itemPlot.attributes.qtCountry){
            return this.countryColorDict[itemPlot.attributes.qtCountry]
        }
    }

    getColorByPlotId(plotId){
        const itemPlot = this.MS.getObjFromMapById(plotId)
        return this.getColorByPlot(itemPlot)
    }

    clearItemOverrideColor(itemPlot){
        if(itemPlot)itemPlot.setOverrides(null)
    }
} 

export { countryColorUtil }