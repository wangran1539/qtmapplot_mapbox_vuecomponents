import { uiBase } from '@p/js/class/ui/ui.js'
class mapStyleCamera extends uiBase {
    constructor({ QP, parent }){
        super({ QP })
        this.rtti = 'mapStyleCamera'
        this.P = parent
        this.cameraData = []
        this.playMapStyleId = ""
        this.copyMapStyleOption = []
    }
    init(data, styleId, copyMapStyleOption) {
        this.cameraData = data ? data : [];
        this.playMapStyleId = styleId;
        this.copyMapStyleOption = copyMapStyleOption ? copyMapStyleOption:[]
    }

    setTime(e) {
        for(let i=0;i<this.cameraData.length;i++){
            if (this.cameraData[i].mapData==='1' && this.cameraData[i].endTime <= e && e < this.cameraData[i].endTime + 500) {
                if (this.cameraData[i].endPosition) this.changeMapStyle(this.cameraData[i].endPosition.styleId)              
                if (this.M && this.cameraData[i].endPosition&&this.cameraData[i].endPosition.projectionMode) {
                    this.switchProjection(this.cameraData[i].endPosition.projectionMode)
                }
            } 
        } 
    }

    changeMapStyle(nowStyleId) {
        let preStyleId = this.playMapStyleId
        if(!preStyleId || !nowStyleId || preStyleId === nowStyleId) return
        const preStyleItem = this.copyMapStyleOption.find(v=>v.id === preStyleId)
        if(this.M){
            const preStyle = JSON.parse(preStyleItem.styles)
            for(let i in preStyle.layers){
                if(this.M.getLayer(preStyle.layers[i].id))this.M.removeLayer(preStyle.layers[i].id)
            }
            for(let i in preStyle.sources){
                if(this.M.getSource(i) && (!['terrain-rgb','qworld_country'].includes(i)))this.M.removeSource(i)
            }
            const nowStyleItem = this.copyMapStyleOption.find(v=>v.id === nowStyleId)
            const nowStyle = JSON.parse(nowStyleItem.styles);
            this.M.style._loadSprite(nowStyle.sprite)
            for(let i in nowStyle.sources){
                if(!this.M.getSource(i))this.M.addSource(i,nowStyle.sources[i])
            }
            for(let i in nowStyle.layers){
                this.M.addLayer(nowStyle.layers[i],'baseLayer')
            }
            this.changePlayMapStyleId(nowStyleId)
        }
    }

    changePlayMapStyleId(styleId) {
        this.playMapStyleId = styleId;
    }

    switchProjection(projectionMode) {
        if(!projectionMode) return
        let projection = this.M.getProjection();
        if (projection.name!==projectionMode) {
            if (projectionMode === "globe") {
                QTC3DEngine.EngineAPI.forceUpdate = true
                this.M.setProjection("globe"); 
                this.MS.set3dMode(true)
            } else if (['equirectangular','mercator'].includes(projectionMode)) {
                if (projectionMode === 'equirectangular' && this.M.getStyle().layers.filter((v) => v.id.includes("img_")).length) {
                    return;
                }
                QTC3DEngine.EngineAPI.forceUpdate = false
                this.M.setProjection(projectionMode); 
                this.MS.set3dMode(false)
            } 
        }
    }  
}

export {
    mapStyleCamera
}