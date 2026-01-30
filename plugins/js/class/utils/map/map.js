import { utilsBase } from '../utils'

class mapUtil extends utilsBase{
    constructor({ QP }){
        super({ QP })
        this.rtti = 'mapUtil'

        this.switchDayNightTerminatorLayerInterval = null
    }

    plotInitCallback(plot,cb){
        if(plot._isInitialized){
            cb()
        }else{
            setTimeout(()=>{
                cb()
            },100)
        }
    }

    switchDayNightTerminatorLayer (param = {}) {
        clearInterval(this.switchDayNightTerminatorLayerInterval)
        function setFlag (inParam) {
            if (inParam.hasOwnProperty('flag')) {
                dayNightTerminatorLayer.show = inParam.flag
            } else {
                dayNightTerminatorLayer.show = !dayNightTerminatorLayer.show
            }
        }
        if (window.dayNightTerminatorLayer) {
            setFlag(param)
        } else {
            this.switchDayNightTerminatorLayerInterval = setInterval(() => {
                if (window.dayNightTerminatorLayer) {
                    clearInterval(this.switchDayNightTerminatorLayerInterval)
                    setFlag(param)
                }
            },300)
        }
        
    }

    createModifyCmdByOption(object,option){
        let returnList = []
        for(let i in option){
            returnList.push(new QTCommandModifyProperties(this.MS).bindObjects(object).modifyProperties([{ name:i, val:option[i] }]))
        }
        return returnList
    }

    registerPlotState(plot, stateName, cmdList) {
        plot.stateManager.unregisterState(stateName);
        plot.stateManager.registerState(stateName, QTMap.QTState.createWithCommand(cmdList));
    }

    eachAllPlot(callback){
        for(let i in this.MS._objectMap){
            callback(this.MS._objectMap[i])
        }
    }

    changePlotAttributes(plot, value){
        const command = new QTCommandModifyProperties(this.MS).bindObject(plot)
            .modifyProperties([{ "name": "attributes", "val": {...plot.attributes,...value} }])
        this.MS._commandManager.do(command)
    }

    do(groupCommand){
        // 让command历史里更清晰一些，去除不必要的groupCommand。
        if (groupCommand.commands.length == 1){
            this.MS._commandManager.do(groupCommand.commands[0]);
        }else{
            this.MS._commandManager.do(groupCommand);
        }
       
    }

    lock(){
        this.M.dragRotate.disable()
        this.M.dragPan.disable()
        this.M.scrollZoom.disable()
    }

    unlock(){
        this.M.dragRotate.enable()
        this.M.dragPan.enable()
        this.M.scrollZoom.enable()
    }

    isLoadComplete(){
        return this.MS.loadComplete && this.C3D.engine
    }

    sdkLoaded({ callback }) {
        if(this.isLoadComplete()){
            callback()
        }else{
            const loadInterval = setInterval(() => {
                if (this.isLoadComplete()) {
                    clearInterval(loadInterval)
                    callback();
                }
            }, 300)
        }
    }

    selectAddHandle(callback){
        this.sdkLoaded({
            callback:(()=>{
                this.MS.selectSet.EventSelectSetChanged.addEventHandler(callback)
            })
        })
    }


    selectRemoveHandle(callback){
        this.sdkLoaded({
            callback:(()=>{
                this.MS.selectSet.EventSelectSetChanged.removeEventHandler(callback)
            })
        })
    }

    interactionAddHandle(type,callback) {// type started 
        this.sdkLoaded({
            callback:(()=>{
                this.MS.interactionManager.on(type,callback)
            })
        })
    }

    interactionRemoveHandle(type,callback) {
        this.sdkLoaded({
            callback:(()=>{
                this.MS.interactionManager.off(type,callback)
            })
        })
    }

    cmdChangeHandle(callback){
        this.sdkLoaded({
            callback:(()=>{
                this.MS.commandManager._eventMgr.eventMap.CommandManagerChanged.addEventHandler(callback)
            })
        })
    }

    // 获取当前选中的标号
    getSelectPlot(){
        if(this.MS && this.MS._selectSet && this.MS._selectSet.objectArray[0]){
            return this.MS._selectSet.objectArray[0]
        }
        return 
    }

    // 获取标号控制点的中心点 角度 缩放大小等信息
    getPlotInfo(plot) {
        let obj = {}
        if (plot.rtti === "QTObjectManagementGroup") {
            obj=plot.getPlotInfo()
        } else {
            for(let i in plot._styleNodeManager&&plot._styleNodeManager.objectMap){
                const item = plot._styleNodeManager.objectMap[i]
                if(item.rtti === 'QTSymbolStyle'){
                    obj.rotation = item.rotation || 0
                    obj.scale = item.scale || 1
                    break
                } else if (item.rtti === 'QTLabelStyle') {
                    obj.rotation = item.rotation || 0
                    obj.scale = item.scale || 1
                }
            }
            obj.type = plot.attributes?plot.attributes.plotVerCode:''
            obj.controlPoints = plot.controlPoints ? plot.controlPoints : []
            obj.center = plot.getControlPointsCenter&&plot.getControlPointsCenter() || [0,0]
        }
        return obj
    }

    getZoom(length){
        let nowZoom = this.M.getZoom()
        if(length !== undefined){
            nowZoom = +nowZoom.toFixed(length)
        }
        return nowZoom
    }

    filterMaxMinZoom(zoom) {
        if (zoom === 0 || zoom === '0') return 0
        if (!zoom) return undefined
        if (zoom) return Number(zoom)
    }

    getBaseZoomFlag(zoom){
        return zoom !== '' && zoom !== undefined && zoom !== null
    }

    filterBaseZoom(zoom){
        return this.getBaseZoomFlag(zoom) ? zoom : this.MS.baseZoom
    }

    getRootNodeId(styleNode) {
        if ( styleNode._parentNode && styleNode._parentNode.rtti !== "QTObjectManagementGroup" ){
            return this.getRootNodeId(styleNode._parentNode);
        } else {
            return styleNode.id;
        }
    }

    selectSetPlotsByIds(ids) {
        ids=new Array(...new Set(ids))
        let plots = []
        ids.forEach(id=>{
            const itemPlot = this.MS.getObjFromMapById(id) || Object.values(qtPluginsManager?.groups).find(v => v.id === id)
            if (itemPlot) plots.push(itemPlot)
        })
        this.MS.selectSet.setObjects(plots)
    }

    //打开视图
    openSecondView (data) {
        let mapData = JSON.parse(data.geoLocation);
        this.mapView(data,mapData);
    }
    mapView(data,mapData){
        if (mapData.earth !== false && !mapData["ue"]) {
            // data.geoLocation &&
            // this.M &&
            // mapData.center &&
            // this.M.setCenter(mapData.center);
            // data.geoLocation &&
            // this.M &&
            // mapData.zoom &&
            // this.M.setZoom(mapData.zoom);
            // data.geoLocation &&
            // this.M &&
            // mapData.pitch &&
            // this.M.setPitch(mapData.pitch);
            // data.geoLocation &&
            // this.M &&
            // mapData.bearing &&
            // this.M.setBearing(mapData.bearing);
            this.M.flyTo({
                center: mapData.center,
                zoom: mapData.zoom,
                pitch: mapData.pitch,
                bearing: mapData.bearing,
                duration: 1000 // 可选，设置飞行动画的持续时间
            });
        }
    }
    //获取标号类型
    getPlotType(plot) { //Point 点 LineString 线 Polygon 面
        return plot.geometry.type
    }


    // 点击切换地图样式
    changeMapStyle({newStyle,oldStyle,newStyleData }){
        // this.M
        oldStyle.layers.forEach(item =>{
            if(this.M.getLayer(item.id)){
                this.M.removeLayer(item.id)
            }
        })
        for (let i in oldStyle.sources) {
            if (
                this.M.getSource(i) &&
                !["terrain-rgb", "qworld_country"].includes(i)
            )
                this.M.removeSource(i);
          }
          this.M.style._loadSprite(newStyle.sprite);
          for (let i in newStyle.sources) {
            if (!this.M.getSource(i)) this.M.addSource(i, newStyle.sources[i]);
          }
          for (let i in newStyle.layers) {
            this.M.addLayer(newStyle.layers[i], "baseLayer");
          }
        if(qtPluginsManager.QP.uiInstancesMap.animationEditPlay) {
            qtPluginsManager.QP.uiInstancesMap.animationEditPlay.AMSC.changePlayMapStyleId(newStyleData.id);
        }
    }
    // 点击切换地图投影模式
    changeMapType(label){
        if(qtPluginsManager.refs.changeModel){
            qtPluginsManager.refs.changeModel.checkModelItem = label
          }
          if(this.MS && this.MS.setProjection){
            switch (label) {
              case '经纬度':
                this.MS.setProjection("equirectangular");
                break;
              case '墨卡托':
                this.MS.setProjection("mercator");
                break;
              case '三维地球':
                this.MS.setProjection("globe");
                break;
            }
          }else{
            setTimeout(() => {
              this.changeMapType(label);
            }, 400);
          }
    }
    //点击光照设置光照
    setLight(vals){
        let val = Math.floor(vals);
        let lightPreset = {
            dawn: {
                ambientColor: "hsl(28, 90%, 93%)",
                ambientIntensity: 0.75,
                directionalCastShadow: true,
                directionalColor: "hsl(33, 98%, 77%)",
                directionalIntensity: [0.5, 0.5],
                directionalShadowIntensity: 1
            },
            day: {
                ambientColor: "hsl(0, 0%, 100%)",
                ambientIntensity: 0.8,
                directionalCastShadow: true,
                directionalColor: "hsl(0, 0%, 100%)",
                directionalIntensity: [0.2, 0.2],
                directionalShadowIntensity: 1
            },
            dusk: {
                ambientColor: "hsl(228, 27%, 29%)",
                ambientIntensity: 0.8,
                directionalCastShadow: true,
                directionalColor: "hsl(30, 98%, 76%)",
                directionalIntensity: [0, 0.2],
                directionalShadowIntensity: 1
            },
            night: {
                ambientColor: "hsl(217, 100%, 11%)",
                ambientIntensity: 0.5,
                directionalCastShadow: false,
                directionalColor: "hsl(0, 0%, 29%)",
                directionalIntensity: [0, 0.5],
                directionalShadowIntensity: 0.7
            }
        }
        function getLightFor(config, hour) {
            const lightDirections = [
                { hour:6, value: [70, 72] }, 
                { hour:12, value: [180, 18] },
                { hour:18, value: [285, 72] },
                { hour:24, value: [354, 85] }
            ]
            let lightDirectionAt = (hour) => {
                for (let i = 0; i < lightDirections.length; i++) {
                    const dir = lightDirections[i]
                    if (hour < dir.hour) {
                        if (i === 0) {
                            const lastDir = lightDirections[lightDirections.length - 1]
                            const duration = 24 - lastDir.hour + dir.hour
                            const fract = (24 - lastDir.hour + hour) / duration
                            const x = (lastDir.value[0] - 360) * (1 - fract) + lastDir.value[0] * fract
                            if (x < 0) {
                                x += 360
                            }
                            return [x, lastDir.value[1] * (1 - fract) + lastDir.value[1] * fract]
                        } else {
                            const lastDir = lightDirections[i - 1]
                            const duration = dir.hour - lastDir.hour
                            const fract = (hour - lastDir.hour) / duration
                            return [lastDir.value[0] * (1 - fract) + lastDir.value[0] * fract,
                            lastDir.value[1] * (1 - fract) + lastDir.value[1] * fract]
                        }
                    }
                }
                return lightDirections[lightDirections.length - 1].value
            }
            const light = lightPreset[config]
            return [
                {
                    id: 'ambient',
                    type: 'ambient',
                    properties: {
                        color: light.ambientColor,
                        intensity: light.ambientIntensity
                    }
                },
                {
                    id: 'directional',
                    type: 'directional',
                    properties: {
                        direction: ['literal', lightDirectionAt(hour)],
                        color: light.directionalColor,
                        intensity: [
                            'interpolate', ['linear'], ['zoom'], 12, light.directionalIntensity[0], 14, light.directionalIntensity[1]
                        ],
                        'cast-shadows': light.directionalCastShadow,
                        'shadow-intensity': light.directionalShadowIntensity
                    }
                }
            ]
        }
        let configs = null;

        switch (true) {
            case 0 <= val && val <= 4:
                configs = 'night';
                break;
            case 4 < val && val <= 6:
                
                configs = 'dawn';
                break;
            case 6 < val && val <= 17:
                configs = 'day';
                break;
            case 17 < val && val <= 20:
                configs = 'dusk';
                break;
            case 20 < val && val <= 24:
                configs = 'night';
                break;
        }
        let light = lightPreset[configs]
        if (configs === 'dawn' || configs === 'day') {
            this.M.setFog({
                'range': [5, 5],
                'horizon-blend': 0.01,
                'color': 'rgba(255,255,255,0)',
                'high-color': 'rgba(255,255,255,.7)',
                // 'space-color': '#242B4B',
                'star-intensity': 0.2
            })
            
            if(val > 15){
              light.ambientIntensity -= (val - 10) * 0.1; 
            }else{
              light.ambientIntensity += (val - 6) * 0.1; 
            }
            light.ambientIntensity = Math.floor(light.ambientIntensity);
            light.directionalIntensity[0] = Math.max(light.directionalIntensity[0], (val - 6) * 0.05); 
            light.directionalIntensity[1] = Math.max(light.directionalIntensity[1], (val - 6) * 0.02); 
        } else if (configs === 'dusk' || configs === 'night'&& val > 6) {
            this.M.setFog({
                'range': [5, 5],
                'horizon-blend': 0.3,
                'color': '#242848',
                'high-color': '#161836',
                'star-intensity': 0.8
            })
            light.ambientIntensity -= (val - 20) * 0.1;
            light.ambientIntensity = Math.floor(light.ambientIntensity);
            light.directionalIntensity[0] = Math.max(light.directionalIntensity[0], (24 - val) * 0.05); 
            light.directionalIntensity[1] = Math.max(light.directionalIntensity[1], (24 - val) * 0.03);
        }
        mapSDK.map.setLights(getLightFor(configs, val))
    }
} 

export {
    mapUtil
}