import { utilsBase } from '../utils'

class interactionUtil extends utilsBase{
    constructor({ QP }){
        super({ QP })
        this.rtti = 'interactionUtil'

        this.selectPlotCallback = null
    }

    // 变化为控制点编辑模式
    changeControlPoints(flag=true, plot){
        const controlInteraction = new QTMap.QTDynamicShapeEditInteraction(this.MS, plot)
        controlInteraction.noSaveUpdate = flag;//此flag为true时控制点变化不保存
        this.MS._interactionManager.startInteraction(controlInteraction, true);
        return controlInteraction
    }

    // 变化为占领区编辑模式
    changeShapeEdit(noSaveUpdate=true, plotSelectItem){
        const interaction = new QTMap.QTDrawAndShapeEditInteraction(this.MS, { noSaveUpdate, plotSelectItem } )//noSaveUpdate:true 演变不保存
        this.MS._interactionManager.startInteraction(interaction, true);
        return interaction
    }

    //变化为格式刷模式
    changeBrushEdit(options) {
        let params = {
            mask: options
        }
        const interaction = new QTMap.QTBrushEditInteraction( this.MS, ()=>{}, params );
        this.MS._interactionManager.startInteraction(interaction);
        return interaction
    }

    //变化为多选模式
    changeBoxSelect() {
        let interaction = new QTMap.QTDynamicEditInteraction( this.MS );
        interaction.allowDragSelect = true;
        this.MS._interactionManager.startInteraction(interaction);
    }

    getCurrentInteraction(){
        return this.MS.interactionManager.currentInteraction
    }

    getCurrentInteractionRtti(){
        if(this.getCurrentInteraction()){
            return this.getCurrentInteraction()._rtti
        }
    }

    setDefaultInteraction(flag, isTempEdit) {
        // flag为true时则强制设置操作模式
        if (flag || !this.MS._interactionManager.currentInteraction) {
            let selectPlots = this.MS._selectSet.objectArray
            const interaction = new QTMap.QTDynamicEditInteraction(this.MS);
            if(isTempEdit)interaction.tempEdit = isTempEdit
            this.MS._interactionManager.startInteraction(interaction);
            setTimeout(() => {
                this.MS.selectSet.setObjects(selectPlots)
            }, 0);
        }
        return this.getCurrentInteraction()
    }

    drawLine(type) {
        return new Promise(resolve=>{
            let drawLineType = QTMap.PlotTypes.POLYLINE_ARROW
            if(type === 'curve')drawLineType = QTMap.PlotTypes.CURVE_ARROW
            this.MS._interactionManager.startInteraction(
                new QTMap.QTDrawPlotInteraction(this.MS, drawLineType, (feature=>{
                    resolve(feature)
                }))
            )
        })
    }

    stopInteraction(){
        this.MS.interactionManager.clearInteractions()
    }

    selectPlot(callback){
        this.stopInteraction()
        this.offSelectPlot()
        this.selectPlotCallback = callback
        this.MS.once('clickFeatures', this.selectPlotClick.bind(this))
    }

    selectPlotClick(...param){
        if(param[1][0]){
            if(this.selectPlotCallback)this.selectPlotCallback(param[1][0])
            this.offSelectPlot()
        }else{
            setTimeout(()=>{
                this.MS.once('clickFeatures', this.selectPlotClick.bind(this))
            })
        }
    }

    offSelectPlot(){
        this.selectPlotCallback = null
    }

    onceClick(callback){
        this.MS.once('clickFeatures',(...param)=>{
            let returnData = {
                type:'lnglat',
                lnglat:param[2].lngLat
            }
            if(param[1][0]){
                returnData = {
                    type:'plot',
                    plot:param[1][0]
                }
            }
            callback(returnData)
        })
    }

}

export { interactionUtil }