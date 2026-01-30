export default class mapStyleCamera{
    constructor() {
        this.cameraList = [];
        this.playMapStyleId = ""
        this.copyMapStyleOption = []
    }
    init(data, styleId, copyMapStyleOption) {
        // console.log("11111111111111init",data,styleId,copyMapStyleOption)
        this.cameraList = data ? data : [];
        this.playMapStyleId = styleId;
        this.copyMapStyleOption = copyMapStyleOption ? copyMapStyleOption:[]
    }
    setTime(e) {
        for(let i=0;i<this.cameraList.length;i++){
            if ((this.cameraList[i].startTime === this.cameraList[i].endTime && this.cameraList[i].startTime - 500 <= e && e <= this.cameraList[i].endTime + 500) || (this.cameraList[i].startTime <= e && e <= this.cameraList[i].endTime)) {
                if (this.cameraList[i].endPosition&&this.cameraList[i].endPosition.styleId && this.playMapStyleId && this.playMapStyleId !== this.cameraList[i].endPosition.styleId) {
                    this.changeMapStyle(this.playMapStyleId,this.cameraList[i].endPosition.styleId)
                }
                if (window.map && this.cameraList[i].endPosition&&this.cameraList[i].endPosition.projectionMode) {
                    this.switchProjection(this.cameraList[i].endPosition.projectionMode)
                }
            } 
        } 
    }
    changeMapStyle(preStyleId, nowStyleId) {
        // console.log(77777777777,preStyleId,nowStyleId)
        const preStyleItem = this.copyMapStyleOption.find(v=>v.id === preStyleId)
        if(window.map){
            const preStyle = JSON.parse(preStyleItem.styles)
            for(let i in preStyle.layers){
                if(map.getLayer(preStyle.layers[i].id))map.removeLayer(preStyle.layers[i].id)
            }
            for(let i in preStyle.sources){
            if(map.getSource(i) && (!['terrain-rgb','qworld_country'].includes(i)))map.removeSource(i)
            }
            const nowStyleItem = this.copyMapStyleOption.find(v=>v.id === nowStyleId)
            const nowStyle = JSON.parse(nowStyleItem.styles);
            map.style._loadSprite(nowStyle.sprite)
            for(let i in nowStyle.sources){
                if(!map.getSource(i))map.addSource(i,nowStyle.sources[i])
            }
            for(let i in nowStyle.layers){
                map.addLayer(nowStyle.layers[i],'baseLayer')
            }
            this.changePlayMapStyleId(nowStyleId)
        }
    }

    changePlayMapStyleId(styleId) {
        this.playMapStyleId = styleId;
    }

    switchProjection(projectionMode) {
        let projectionDict={
            "墨卡托": "mercator",
            "三维地球":"globe"
        }
        let projection = map.getProjection();
        if (projection.name!==projectionDict[projectionMode]) {
            if (projection.name === "globe") {
                QTC3DEngine.EngineAPI.forceUpdate = false
                window.map.setProjection("mercator"); //切换二维
                mapSDK.set3dMode(false)
            } else {
                QTC3DEngine.EngineAPI.forceUpdate = true
                window.map.setProjection("globe"); //切换三维
                mapSDK.set3dMode(true)
            }
        }
    }   
 
}