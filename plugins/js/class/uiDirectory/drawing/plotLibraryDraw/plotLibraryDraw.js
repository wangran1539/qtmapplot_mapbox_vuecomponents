import { uiBase } from '@p/js/class/ui/ui.js'
import { plotLibraryDrawApi } from "./api.js"

class plotLibraryDraw extends uiBase{
    constructor({ QP }){
        super({ QP })
        this.rtti = 'plotLibraryDraw'
        this.emitConfig = {
            plotLibraryDrawCommonPlotChange: 'commonPlot',
        }
        this.H = new plotLibraryDrawApi({ QP, parent: this })
        this.commonPlot = { name:'常用标号', type:'common' }
    }

    async refreshCommonPlotList(){
        const res = await this.H.getCommonPlotSel()
        let list = res.data.result?res.data.result.map(item=>{ return window.PlotDict["10:"+item.code] }):[]
        this.commonPlot.children = list.map(v => { return this.U.parsePlotHtml(v) })
        this.emit("plotLibraryDrawCommonPlotChange")
    }

    async commonPlotAdd(item) {
        await this.H.commonPlotSave({code:item.code})
        this.commonPlot.children.push(item)
        this.emit("plotLibraryDrawCommonPlotChange")
    }

    
    async commonPlotDelete(item, index) {
        this.commonPlot.children.splice(index,1)
        await this.H.commonPlotDelete({ code: item.code })
        this.emit("plotLibraryDrawCommonPlotChange")
    }

    async commonPlotDeleteAll() {
        const delCodes = this.commonPlot.children.map((item) => { return item.code })
        this.commonPlot.children=[]
        await this.H.commonPlotDeleteBatches(delCodes)
        this.emit("plotLibraryDrawCommonPlotChange")
    }

    async commonPlotDragSort(sourceIndex, targetIndex) { 
        let item = this.commonPlot.children.splice(sourceIndex,1);
        this.commonPlot.children.splice(targetIndex, 0, item[0]);
        this.emit("plotLibraryDrawCommonPlotChange")
        let list = this.commonPlot.children.map((item,index)=>{ return {code:item.code,orders:index} })
        await this.H.commonPlotSaveBatches(list)
    }

    

    

   
}

export { plotLibraryDraw }