import { uiBase } from '@p/js/class/ui/ui.js'
import { commonPlotSel,commonPlotSave,commonPlotDelete,commonPlotDeleteBatches,commonPlotSaveBatches } from '@p/http/qtPlotLibrary'

class plotLibraryDrawApi extends uiBase{
    constructor({ QP, parent }){
        super({ QP })
        this.P = parent
        this.rtti = 'plotLibraryDrawApi'
    }


    getCommonPlotSel() {
        return commonPlotSel(this.R,this.UC)
    }

    commonPlotSave(data) {
        return commonPlotSave(this.R,this.UC,data)
    }

    commonPlotDelete(data) {
        return commonPlotDelete(this.R,this.UC,data)
    }

    commonPlotDeleteBatches(data) {
        return commonPlotDeleteBatches(this.R,this.UC,data)
    }
    

    
}



export { plotLibraryDrawApi }