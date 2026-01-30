import { uiBase } from '@p/js/class/ui/ui.js'
import { Message } from 'element-ui'
import { monitoringSituationApi } from './api'

class monitoringSituation extends uiBase {
    //新的监控态势class类
    constructor({ QP }) {
        super({ QP })
        this.rtti = 'monitoringSituation'
        this.emitConfig = {
            keyChange: 'key',//发布订阅
            getTreeData: "treeData", //获取树列表
            getSeachShow:"seachShow",//icon展示
            getSearchName:"searchName",//搜索的关键字
            checkIdChange:"checkId", //点击的卫星icon改变了
            footerButtonListChange:"footerButtonList",//底部icon状态改变了
            treeBindListChange:"treeBindList", //场景树中太空态势的列表
        }
        this.H = new monitoringSituationApi({ QP, parent: this })
        // 监控态势顶部列表数据 
        this.selectList = [
            {
                name: "分类",
                type: "select",
                selectDataList: [{ label: "太空态势", value: "太空态势" }, { label: "航班数据", value: "航班数据" },],
                selectData: "太空态势",
            },
            // {
            //     name: "列表",
            //     type: "select",
            //     selectDataList: [{ label: "筛选", value: 0 }, { label: "航班数据", value: "航班数据" },],
            //     selectData: "筛选",
            // },
            // {
            //     name: "",
            //     type: "select",
            //     selectDataList: [{ label: "筛选", value: 0 }, { label: "航班数据", value: "航班数据" },],
            //     selectData: "筛选",
            // },
            {
                name: "搜索",
                type: "input",
            },
            {
                name: "",
                type: "button",
            },
        ]
        // 监控态势底部按钮列表
        this.footerButtonList = [
            { name: "卫星轨道", icon: "qtMSSatelliteOrbit", check: false,id:1 },
            { name: "卫星波束", icon: "qtMSSatelliteBeam", check: false,id:2 },
            { name: "星间拓扑", icon: "qtMSInterstellarTopology", check: false,id:3 },
            { name: "天线包络", icon: "qtMSAntennaEnclosure", check: false,id:4 },
            { name: "馈电拓扑", icon: "qtMSFeedingTopology", check: false,id:5 },
            { name: "承载网络", icon: "qtMSBearerNetwork", check: false,id:6 },
            { name: "热力分布", icon: "qtMSThermalDistribution", check: false,id:7 },
            { name: "卫星态势", icon: "", check: false,id:"1872659473672192002" },
        ]
        this.seachShow = null 
        this.searchName = null
        this.treeData = []
        this.ws = null
        this.dataInit()
        this.satelliteIdList = {} //上图的卫星
        this.styleData = null  //根据code获取的卫星标号样式
        this.checkDataList = []  //卫星树列表中选中的卫星
        this.arrItem = [] //卫星树列表中选中的卫星Item
        this.arrEndStarLink = [] // 所有应该上图的星间拓扑集合  也就是终点
        this.beamDataList = {} //上图的卫星波束
        this.trackDataList = [] //上图的卫星轨道
        this.envelopeDataList = [] //上图的天线包络
        this.GroundStationList = [] //上图的信关站
        this.starLinkDataList = {} //上图的星间拓扑
        this.FeedingTopologyList = {} //上图的馈电拓扑
        this.groundCarryDataList = [] //上图的地面承载网
        //接口中拿到的信关站的数据
        this.GroundStationListData = []
        //热力分布 数据
        this.sourceId = 'heatmap-data';
        this.layerId = 'heatmap-layer';
        this.heatmapData = {
            "type": "FeatureCollection",
            "features": []
        }
        //星间拓扑顺序列表
        this.starLinkOrderList = []
        //所有卫星集合 用来匹配卫星位置信息
        this.allSatelliteData = {}
        //显示态势的开关
        this.switchOpen = null
        //当前选中的icon卫星id
        this.checkId = null
        //卫星标签是否展示
        this.satelliteTabShow = true
        //场景树list
        this.treeBindList = null
    }
    dataInit () {
        this.getTreeData().then((res) => {
            this.treeData = res.data.data.children
            this.emit('getTreeData')
        })
        this.emit('footerButtonListChange')
        setTimeout(() => {
            this.styleData = this.MS.getDataFromPlotDict("10:002010300100")
        }, 0);
    }
    getTreeData () {
        return this.R.get(`/qtmapdata/dataSatellite/listForTree`)
    }
    clickSearchName(name){
        this.seachShow = false
        this.emit('getSeachShow')
        this.H.searchTreeList({params: {name: name}}).then((res) => {
            this.treeData = res.data.data
            this.emit('getTreeData')
        })
    }
    clearSearchName(){
        this.seachShow = true
        this.searchName = null
        this.dataInit()
        this.emit('getSearchName')
        this.emit('getSeachShow')
    }
    //获取卫星信息的 WebSocket
    getMapSatelliteData (status,val) {
        this.switchOpen = status
        let nodes = [{ bind_id: "1872659473672192002",class_id: "1872659473672192002"}]
        if (!status) {
            if(!val){
                this.JU.scene.unBindNodesToScene(nodes,'monitoringSituation')
            }
            if(this.ws){
                this.ws.close()
            }
            //关闭时所有卫星下图
            Object.values(this.satelliteIdList).forEach(satellite => {
                const config = satellite
                config.remove()
            });
            //因为下图操作是异步的需要延时执行  具体可以问一下英总
            setTimeout(() => {
                mapSDK.reloadSourceCaches() 
            }, 500);
            setTimeout(() => {
                mapSDK.reloadSourceCaches() 
            }, 1000);
            this.satelliteIdList = {};
            //打开光晕效果
            let highColor = "rgba(255,255,255,.7)"
            this.M.setFog({
                'range': [5, 5],
                'horizon-blend': 0.01,
                'color': 'rgba(255,255,255,0)',
                'high-color': highColor,
                'star-intensity': 0.2
            })
            return
        }
        if(!val){
            this.JU.scene.bindNodesToScene(nodes,'monitoringSituation')
        }
        //关闭光晕效果
        let highColor = "rgba(36,92,223,0.0)"
        this.M.setFog({
            'range': [5, 5],
            'horizon-blend': 0.01,
            'color': 'rgba(255,255,255,0)',
            'high-color': highColor,
            'star-intensity': 0.2
        })
        // let wsUrl = "ws://192.168.3.55:9990/qtdistribution?subscribeType=Product_Real_Satelite"
        let wsUrl = configUrl.monitoringSituation
        if (this.ws && this.ws.readyState === WebSocket.OPEN) {
            this.ws.close();
        }
        const ws = new WebSocket(wsUrl)
        this.ws = ws; // 更新当前的 WebSocket 实例
        ws.onopen = (e) => {
            console.log("卫星数据获取连接成功");
        }
        ws.onmessage = (e) => {
            const NewSatelliteData = JSON.parse(e.data)
            this.load(JSON.parse(JSON.stringify(NewSatelliteData)))
            this.addBeamInMap(JSON.parse(JSON.stringify(NewSatelliteData)))
            this.addStarLinkInMap(JSON.parse(JSON.stringify(NewSatelliteData)))
            const feature = this.getSatellitesGeoJSON(JSON.parse(JSON.stringify(NewSatelliteData)));
            this.update(feature)
            this.addFeedingTopologyInMap(JSON.parse(JSON.stringify(NewSatelliteData)))
            this.setSatelliteIsCenter(JSON.parse(JSON.stringify(NewSatelliteData)))
        }
        ws.onclose = (e) => {
            console.log("关闭这次连接");
        }
    }
    //获取场景树中的name
    getNameById(id){
        const nameData = this.footerButtonList.filter(item => item.id == id);
        if(nameData.length){
            return nameData[0].name
        }else{
            console.error('分类中不存在的错误数据plugins/js/class/uiDirectory/combatData/battlefieldEnvironment/battlefieldEnvironment.js',id)
            return ''
        }
    }
    //场景树上图
    refreshPlotByList({bindList,delClassId}){
        this.treeBindList = bindList
        this.footerButtonList.forEach(item=>{
            const nameData = bindList.filter(bindListItem => bindListItem.bind_id == item.id);
            if(nameData.length){
                const itemShowFlag = this.METHODPASSAGE('plotManage','getShowFlagByTreeId',nameData[0].id)
                if(nameData[0].bind_id === "1872659473672192002"){
                    this.getMapSatelliteData(itemShowFlag,true)
                }else{
                    item.check = itemShowFlag
                    this.changStatu(item,true)
                }
            }
        })
        if(delClassId.length){
            delClassId.forEach(item =>{
                if(item === "1872659473672192002"){
                    this.getMapSatelliteData(false,true)
                }
            })
        }
        this.emit('footerButtonListChange')
        this.emit('treeBindListChange')
    }
    //切换场景调用这个方法 把上图的太空态势的内容下图
    delMapData(){
        if(this.beamDataList.length){
            Object.values(this.beamDataList).forEach(satellite => {
                const config = satellite
                config.remove()
            });
        }
        if(this.envelopeDataList.length){
            this.envelopeDataList.forEach(item =>{
                const config = item
                config.remove()
            })
        }
        if(this.GroundStationList.length){
            this.GroundStationList.forEach(item =>{
                const config = item
                config.remove()
            })
        }
        if (map.getLayer(this.layerId)) {
            map.setLayoutProperty('heatmap-layer', 'visibility', 'none')
        }
        if(this.FeedingTopologyList.length){
            this.FeedingTopologyList.forEach(item =>{
                const config = item
                config.remove()
            })
        }
        if(this.starLinkDataList.length){
            Object.values(this.starLinkDataList).forEach(item =>{
                const config = item
                config.remove()
            })
        }
        if(this.groundCarryDataList.length){
            this.groundCarryDataList.forEach(item =>{
                const config = item
                config.remove()
            })
        }
        this.footerButtonList.forEach(item =>{
            item.check = false
        })
    }
    //卫星勾选
    getCheckData(val){
        this.checkDataList = [...val]
    }
    changStatu(val,status){
        if(!status){
            val.check = !val.check
        }
        switch (val.name) {
            case '卫星轨道':
                this.addTrackInMap(val.check)
                break;
            case '卫星波束':
                if(!val.check){
                    Object.values(this.beamDataList).forEach(satellite => {
                        const config = satellite
                        config.remove()
                    });
                    return
                }
                break;
            case '天线包络':
                if(val.check){
                    //上图
                    this.addEnvelopeInMap()
                }else{
                    //清除
                    this.envelopeDataList.forEach(item =>{
                        const config = item
                        config.remove()
                    })
                    this.GroundStationList.forEach(item =>{
                        const config = item
                        config.remove()
                    })
                }
                break;
            case '星间拓扑':
                if(val.check){
                    this.H.getInterstellarForSatellite().then(res =>{
                        this.starLinkOrderList = res.data.data
                    })
                }else{
                    if(!this.starLinkDataList.length)return
                    Object.values(this.starLinkDataList).forEach(item =>{
                        const config = item
                        config.remove()
                    })
                }
                break;
            case '承载网络':
                if(val.check){
                    this.addGroundCarryingNetsInMap()
                }else{
                    this.groundCarryDataList.forEach(item =>{
                        const config = item
                        config.remove()
                    })
                    this.GroundStationList.forEach(item =>{
                        const config = item
                        config.remove()
                    })
                }
                break;
            case '热力分布':
                if(val.check){
                    this.addHeatmapInMap()
                }else{
                    if (map.getLayer(this.layerId)) {
                        map.setLayoutProperty('heatmap-layer', 'visibility', 'none')
                    }
                }
                break;  
            case '馈电拓扑':
                if(val.check){
                    this.H.getGroundStationDataList().then(res =>{
                        this.GroundStationListData = res.data.data
                        res.data.data.forEach(option =>{
                            this.addGroundStationInMap(option)
                        })
                    })
                }else{
                    this.GroundStationList.forEach(item =>{
                        const config = item
                        config.remove()
                    })
                    if(this.FeedingTopologyList.length){
                        this.FeedingTopologyList.forEach(item =>{
                            const config = item
                            config.remove()
                        })
                    }
                }
                break;    
            default:
        }
    }
    //递归拿到所有子节点的数据
    getAllChildren(node, result) {
        if (!result) {
            result = [];
        }
        if (node.children && node.children.length > 0) {
            for (let i = 0; i < node.children.length; i++) {
                result.push(node.children[i]);
                this.getAllChildren(node.children[i], result);
            }
        }
        return result;
    }
    //卫星标签是否展示
    satelliteTabChange(e){
        this.satelliteTabShow = e
        this.getMapSatelliteData(false)
        this.getMapSatelliteData(true)
    }
    //卫星上图
    load (val) {
        let copydata = JSON.parse(JSON.stringify(this.styleData))
        if (!this.satelliteIdList[val.id]) { // 如果卫星对象不存在，则创建一个新的对象
            // 更新卫星的信息（颜色、文字等）
            copydata.stylesThree[0]["options"]["point-height"] = val.vectorPoint[2]
            copydata.stylesThree[1]["options"]["point-height"] = val.vectorPoint[2]
            copydata.stylesThree[1]["options"]["text"] = val.nameEn
            copydata.stylesThree[1]["options"]["visible"] = this.satelliteTabShow
            copydata.styles[1]["options"]["visible"] = this.satelliteTabShow
            copydata.styles[1]["options"]["text"] = val.nameEn
            copydata.styles[1]["options"]["font-size"] = 12
            copydata.styles[1]["options"]["offset"] = [0,35]
            copydata.stylesThree[0]["options"]["color"] = val.position === "0" ? "#ff3300" : "#0070c0";
            copydata.stylesThree[1]["options"]["fill-color"] = val.position === "0" ? "#fff2cc" : "#dae3f3";
            copydata.stylesThree[1]["options"]["text-color"] = val.position === "0" ? "#ff3300" : "#0000cc";
            copydata.stylesThree[1]["options"]["line-color"] = val.position === "0" ? "#fff2cc" : "#dae3f3";
            copydata.stylesThree[1]["options"]["offset"] = [0,35]
            copydata.styles[0]["options"]["color"] = val.position === "0" ? "#ff3300" : "#0070c0";
            copydata.styles[1]["options"]["fill-color"] = val.position === "0" ? "#fff2cc" : "#dae3f3";
            copydata.styles[1]["options"]["text-color"] = val.position === "0" ? "#ff3300" : "#0000cc";
            copydata.styles[1]["options"]["line-color"] = val.position === "0" ? "#fff2cc" : "#dae3f3";

            //增加depth-test-distance
            let dist=0
            copydata.styles[0]["options"]["depth-test-distance"] = dist;
            copydata.styles[1]["options"]["depth-test-distance"] = dist;

            copydata.stylesThree[0]["options"]["depth-test-distance"] = dist;
            copydata.stylesThree[1]["options"]["depth-test-distance"] = dist;
            
            const style = {
                plotType: "point",
                styles: [
                    {
                        "name": "3D样式",
                        "rtti": "QT3DStyleNode",
                        "visible": true,
                        "children": []
                    },
                    {
                        "name": "2D样式",
                        "rtti": "QT2DStyleNode",
                        "visible": true,
                        "children": []
                    }
                ],
                controlPoints: [val.vectorPoint[0], val.vectorPoint[1]],
                attributes: {},
                fixScreenSize: true,
                // groupName: 'situation', //
                geometryImmutable: true, // 仅选中
            }
            style.styles[0].children = copydata.stylesThree
            style.styles[1].children = copydata.styles
            const o = new QTMap.QTMapObject(mapSDK, Object.assign({}, style));
            o.addToMap();
            this.satelliteIdList[val.id] = o
        } else { // 如果卫星对象已经存在，则更新它的位置
            const o = this.satelliteIdList[val.id];
            o.controlPoints = [val.vectorPoint[0], val.vectorPoint[1]]
        }
    }
    //卫星轨道上图
    addTrackInMap(check){
        if(!check){
            this.trackDataList.forEach(item =>{
                const config = item
                config.remove()
            })
            return
        }
        this.H.getSatellitesOrbitData(this.checkDataList).then(res =>{
            const TrackArr = res.data.data
            Object.values(TrackArr).forEach((item,index) =>{
                let controlArr =[]
                let heightArr = []
                item.forEach(arrItem =>{
                    controlArr.push(arrItem.slice(0, 2));
                    heightArr.push(arrItem[2]);
                })
                const style = {
                    id:index  + 'track',
                    plotType: "line2",
                    // plotOptions: { gc: true },
                    styles: [
                        {
                            "name": "3D样式",
                            "rtti": "QT3DStyleNode",
                            "visible": true,
                            "children": [
                                {
                                    "rtti": "QT3DLineStyle",
                                    "options": {
                                        "visible": true,
                                        "line-color": "#f5a84e",
                                        "line-thick": 0,
                                        "line-width": 1,
                                        "line-height": 50000000,
                                        "line-side-visible": false,
                                        "line-divide-visible": false,
                                        "line-shadow-visible": false,
                                        "isArrow": false,
                                        'spatial-form': 'height-point',
                                        'line-heights':heightArr,
                                        "asynchronous": false
                                    }
                                }
                            ]
                        },
                        {
                            "name": "2D样式",
                            "rtti": "QT2DStyleNode",
                            "visible": true,
                            "options": {
                                "layer-opacity": 1
                            },
                            "children": [
                                {
                                    "rtti": "QTLineStyle",
                                    "options": {
                                        "layer-opacity": 1,
                                        "visible": true,
                                        "line-opacity": 1,
                                        "line-color":  "#f5a84e",
                                        "line-width": 2,
                                        "line-dasharray": [1, 0],
                                        "line-offset": 0,
                                    }
                                }
                            ]
                        }
                    ],
                    controlPoints:controlArr,
                    attributes: {type:"LinkRoute"},
                    baseZoom: mapSDK.getDrawPlotZoom()
                }
                const obj = new QTMap.QTMapObject(mapSDK, Object.assign({}, style));
                obj.addToMap();
                this.trackDataList.push(obj)
            })
        })
    }
    //卫星波束上图
    addBeamInMap(val){
        //没打开按钮不执行
        if(!this.footerButtonList[1].check) return
        //先判断这一条数据是不是我要上图的数据
        if(this.checkDataList.includes(val.id)){
            //没有上图执行上图操作 上图了执行改变位置的操作
            if(!this.beamDataList[val.id]){
                const style = {
                    id: val.id+"_beam",
                    plotType: "point",
                    styles: [
                        {
                            "name": "3D样式",
                            "rtti": "QT3DStyleNode",
                            "visible": true,
                            "children": [
                                {
                                    "rtti": "QT3DBeamStyle",
                                    "options":{ "beam-length": 1000000, "beam-height": val.vectorPoint[2], "beam-fillColor": "rgba(20,164,255,0.5)", "beam-opacity": 0.5, "beam-heading": 0, "beam-pitch": 0, "beam-roll": 0, "beam-angle": 60, "beam-type": "gradient", "beam-ringColor":"rgba(20,164,255,0.5)","beam-ringWidth": 0.015, "beam-ringNum": 1, "beam-speed": 70, "beam-fill": true, "visible": true }
                                }
                            ]
                        },
                        {
                            "name": "2D样式",
                            "rtti": "QT2DStyleNode",
                            "visible": true,
                            "children": [
                                {
                                    "rtti": "QTBeamStyle",
                                    "options":{
                                        "visible": true,
                                        "beam-length": 400000,
                                        "beam-height": 400000,
                                        "fill-color": "rgba(20,164,255,0.5)",
                                        "fill-opacity": 0.5,
                                        "beam-angle": 20
                                    
                                    }
                                }
                            ]
                        }
                    ],
                    controlPoints:[val.vectorPoint[0],val.vectorPoint[1]],
                    attributes: {},
                    baseZoom: mapSDK.getDrawPlotZoom(),
                }
                const o = new QTMap.QTMapObject(mapSDK, Object.assign({}, style));
		        o.addToMap();
                this.beamDataList[val.id] = o
            }else{
                const o = this.beamDataList[val.id];
                o.controlPoints = [val.vectorPoint[0], val.vectorPoint[1]]
            }
        }else{
            //取消勾选以后下图
            if(this.beamDataList[val.id]){
                const config = this.beamDataList[val.id]
                config.remove()
            }
        }
    }
    //天线包络上图
    addEnvelopeInMap(){
        this.H.getGroundStationDataList().then(res =>{
            const envelopeList =  res.data.data
            envelopeList.forEach(option =>{
                const style = {
                    id: option.id+"_envelope",
                    plotType: "point",
                    styles: [
                        {
                            "name": "3D样式",
                            "rtti": "QT3DStyleNode",
                            "visible": true,
                            "children": [
                                {
                                    "rtti": "QT3DDirectionRadarStyle",
                                    "options": 
                                    {
                                        "visible": true,
                                        "radar-heading": 0,
                                        "radar-pitch": 0,
                                        "radar-roll": 0,
                                        "radar-radii": [option.radius, option.radius, option.radius],
                                        "radar-lineSlice": 30,
                                        "radar-lineStack": 20,
                                        "radar-height": 0,
                                        "radar-innerRadii": [0,0, 0 ],
                                        "radar-minimumClock": 0,
                                        "radar-maximumClock": 360,
                                        "radar-minimumCone": 0,
                                        "radar-maximumCone": 90,
                                        "radar-opacity": 0.4,
                                        "radar-outlineOpacity": 1,
                                        "radar-fillColor":  option.color,
                                        "radar-outlineColor": option.outlineColor,
                                        "radar-fill": true,
                                        "radar-outline": true,
                                        "radar-sector": false,
                                        "radar-sectorWidth": 2,
                                        "radar-sectorColor": "#FF0000",
                                        "radar-sectorColorOpacity": 1,
                                        "radar-sectorOutlineColor": "#FF0000",
                                        "radar-sectorOutlineOpacity": 1,
                                        "radar-sectorOutline": false,
                                        "radar-sectorSpeed": 1,
                                        "radar-sectorDirection": "x"
                                    }
                                }
                            ]
                        },
                        {
                            "name": "2D样式",
                            "rtti": "QT2DStyleNode",
                            "visible": true,
                            "children": [
                                {
                                    "rtti": "QTSymbolStyle",
                                    "options": {"visible":true,"type":"10:303010000200","width":43.417,"height":32.259,"color":"#FF0000","rotation":0,"svg-lining-visible":false,"svg-outer-lining-color":"#FFFFFF","svg-inner-lining-color":"#FFFFFF","svg-stroke-width":0,"svg-text-fill":"#000000","svg-text-visible":false,"use-object-name":true,"svg-text":"","cls":"cls_1","isMirror":false,"isMirrorY":false,"dynamic-mirror":[false,false,false,false],"dynamic-mirrorY":[false,false,false,false],"opacity":1,"scale":1,"enable-connline":false,"offset":[0,0]}
                                }
                            ]
                        }
                    ],
                    controlPoints: [Number(option.lon),Number(option.lat)],
                    attributes: {},
                    baseZoom: mapSDK.getDrawPlotZoom()
                }
                const mapObj = new QTMap.QTMapObject(mapSDK, Object.assign({}, style));
                mapObj.addToMap();
                this.envelopeDataList.push(mapObj);
                //信关站和包络一起上图
                this.addGroundStationInMap(option)
            })
        })
    }
    //信关站上图
    addGroundStationInMap(options){
        const style = {
			id: options.id,
			plotType: "point",
			styles: [
				{
					"name": "3D样式",
					"rtti": "QT3DStyleNode",
					"visible": true,
					"children": [
						{
							"verison": "2.4.0",
							"rtti": "QT3DSymbolModelStyle",
							"options": {
							   "type": "10:202010000200",
							   "spatial-form": "camera",
							   "point-height": 0,
							   "width": 10,
							   "height": 10,
							   "extrude-height": 1,
							   "cls": "cls_1",
							   "color":options.textStrokeColor,
							   "svg-lining-visible": true,
							   "svg-outer-lining-color": "#FFFFFF",
							   "svg-inner-lining-color": "#FFFFFF",
							   "svg-stroke-width": 0,
							   "svg-text-fill": "#000000",
							   "svg-text-visible": true,
							   "use-object-name": true,
							   "svg-text": "",
							   "isMirror": false,
							   "isMirrorY": false,
							   "opacity": 1,
							   "layer-opacity": 1,
							   "scale": 1,
							   "rotation": 0,
							   "model-code": "",
							   "model-heading": 0,
							   "model-pitch": 0,
							   "model-roll": 0,
							   "model-scale": 1,
							   "model-size-type": "visual",
							   "model-pixel-size": 50,
							   "model-outline-color": "#FFFFFF",
								"model-outline-width": 0,
							   "visible" : true
							},
							"children": [
							   {
								  "rtti": "QT3DHeightLineStyle",
								  "visible": true,
								  "options": {
									 "line-color": "#129EFF",
									 "line-type": "dash",
									 "line-width": 1,
									 "line-opacity": 0
								  },
								  "panelId": "10-202010000200-QT3DHeightLineStyle-00"
							   }
							],
							"panelId": "10-202010000200-QT3DSymbolModelStyle-0"
						 },
						{
							"rtti": "QT3DTextStyle",
							"options": {
								"spatial-form": "camera",
								"layer-opacity": 1,
								"text": options.name,
								"text-color": "#fff",
								"font-size": 12,
								"font-family": "Microsoft YaHei",
								"fill-color": options.textFillColor,
								"line-color": options.textStrokeColor,
								"line-radius": 4,
								"line-width": 2,
								"point-height": 0,
								"padding": [4, 4, 4, 4],
								"visible": true
							}
						}
					]
				},
                {
                    "name": "2D样式",
                    "rtti": "QT2DStyleNode",
                    "visible": true,
                    "children": [
                        {
                            "rtti": "QTTextStyle",
                            "options": {
                                "spatial-form": "camera",
								"layer-opacity": 1,
								"text": options.name,
								"text-color": "#fff",
								"font-size": 12,
								"font-family": "Microsoft YaHei",
								"fill-color": options.textFillColor,
								"line-color": options.textStrokeColor,
								"line-radius": 4,
								"line-width": 2,
								"point-height": 0,
								"padding": [4, 4, 4, 4],
								"visible": true
                            }
                        }
                    ]
                }
			],
            controlPoints: [Number(options.lon),Number(options.lat)],
			attributes: {
				type: this.layerName,
				height: 0,
				baseInfo: options
			},
            fixScreenSize: true,
			baseZoom: mapSDK.getDrawPlotZoom()
		}
        const o = new QTMap.QTMapObject(mapSDK, Object.assign({}, style));
		o.addToMap();
        this.GroundStationList.push(o);
    }
    //星间拓扑上图
    addStarLinkInMap(val){
        if(this.footerButtonList[2].check){
            this.allSatelliteData[val.id] = val
            let newArray = new Array(this.starLinkOrderList.length).fill(null)
            this.starLinkOrderList.forEach((item,index) =>{
                let startPoint, endPoint,startHeight,endHeight;
                if(this.allSatelliteData[item[0]] && this.allSatelliteData[item[1]]){
                    startPoint = this.allSatelliteData[item[0]].vectorPoint.slice(0, 2);
                    startHeight = this.allSatelliteData[item[0]].vectorPoint[2];
                    endPoint = this.allSatelliteData[item[1]].vectorPoint.slice(0, 2);
                    endHeight = this.allSatelliteData[item[1]].vectorPoint[2];
                    let startId = this.allSatelliteData[item[0]].id;
                    // this.createStarLink(startId, startPoint,endPoint,startHeight,endHeight);
                    newArray[index] = {startId,startPoint,startHeight,endPoint,endHeight}
                }
            })
            if (newArray.every(item => item !== null)) {
                newArray.forEach(item =>{
                    this.createStarLink(item.startId, item.startPoint, item.endPoint,item.startHeight,item.endHeight,"starLin");
                })
            }
        }
    }
    createStarLink(id,startPoint, endPoint,startHeight,endHeight,type){
        if(!this.starLinkDataList[id]){
            const style = {
                id: id,
                plotType: "line2",
                styles: [
                    {
                        "name": "3D样式",
                        "rtti": "QT3DStyleNode",
                        "visible": true,
                        "children": [
                            {
                                "rtti": "QT3DLineStyle",
                                "options": {
                                    "line-color": "#4472C4",
                                    "line-thick": 20,
                                    "line-width":20,
                                    "line-width": 1,
                                    "line-height": 500000,
                                    "line-side-visible": false,//让墙看不见
                                    "line-side-color": "#C2E5F2",
                                    "line-side-opacity": 0.5,
                                    "line-divide-visible": false,//让竖直分割线看不见
                                    "line-divide-n": 1,
                                    "line-divide-color": "# ",
                                    "line-divide-opacity": 0.5,
                                    "line-divide-width": 5,
                                    "line-divide-type": "dash",
                                    "line-shadow-visible": false,//让阴影看不见
                                    "line-shadow-color": "#111111",
                                    "line-shadow-opacity": 0.5,
                                    "isArrow": false,
                                    "line-arc-type": 1, // 直线
                                    "line-style":"flow",
                                    "line-fade-maximumDistance":0.5,//之前的speed
                                    "line-fade-speed": 0.03,
                                    "line-flow-speed": 30,
                                    "line-flow-color": "#00FFFF",
                                    'spatial-form': 'height-point',
                                    "line-heights": [startHeight,endHeight],
                                    "visible": true,
                                    "asynchronous": false
                                }
                            }
                        ]
                    },
                    {
                        "name": "2D样式",
                        "rtti": "QT2DStyleNode",
                        "visible": true,
                        "options": {
                            "layer-opacity": 1
                        },
                        "children": [
                            {
                                "rtti": "QTLineStyle",
                                "options": {
                                    "layer-opacity": 1,
                                    "visible": true,
                                    "line-opacity": 1,
                                    "line-color": "#4472C4",
                                    "line-width": 2,
                                    "line-dasharray": [1, 0],
                                    "line-offset": 0,
                                }
                            }
                        ]
                    }
                ],
                controlPoints: [startPoint, endPoint],
                attributes: {},
                baseZoom: mapSDK.getDrawPlotZoom()
            }
            let mapObject = new QTMap.QTMapObject(mapSDK, Object.assign({}, style));
            mapObject.addToMap();
            if(type === "starLin"){
                this.starLinkDataList[id] = mapObject
            }else{
                this.FeedingTopologyList[id] = mapObject
            }
            
        }else {
            const o = this.starLinkDataList[id];
            o.controlPoints = [startPoint, endPoint]
        }
    }
    //馈电拓扑上图
    addFeedingTopologyInMap(val){
        let startPoint, endPoint,startHeight,endHeight;
        if(this.footerButtonList[4].check && val.stationIds.length){
            this.GroundStationListData.filter(groundItem => {
                const matchedStationId = val.stationIds.find(stationItem => stationItem === groundItem.id);
                if(matchedStationId){
                    startPoint =[Number(groundItem.lon),Number(groundItem.lat)],
                    startHeight = 0;
                    endPoint = val.vectorPoint.slice(0, 2);
                    endHeight = val.vectorPoint[2];
                    if(this.FeedingTopologyList[val.id]){
                        const o = this.FeedingTopologyList[val.id];
                        o.controlPoints = [startPoint, endPoint]
                    }else{
                        this.createStarLink(val.id, startPoint,endPoint,startHeight,endHeight,"groundStation");
                    }
                }
            });
        }else{
            if(this.FeedingTopologyList[val.id]){
                const o = this.FeedingTopologyList[val.id];
                o.remove()
            }
        }
    }
    //地面承载网络上图
    async  addGroundCarryingNetsInMap(){
        let envelopeList = null
        let groundCarryingNets = null
        //运控中心标号上图
        await this.H.getGroundCarryingNetsList().then(res =>{
            groundCarryingNets =  res.data.data
            groundCarryingNets.forEach(centerItem =>{
                const style = {
                    id: centerItem.name,
                    plotType: "point",
                    styles: [
                        {
                            "name": "3D样式",
                            "rtti": "QT3DStyleNode",
                            "visible": true,
                            "children": [
                                {
                                    "rtti": "QT3DTextStyle",
                                    "options": {
                                        "visible": true,
                                        "spatial-form": "camera",
                                        "layer-opacity": 1,
                                        "text": centerItem.name,
                                        "text-color": "#fff",
                                        "font-size": 12,
                                        "font-family": "Microsoft YaHei",
                                        "fill-color": "rgba(29,80,142,0.6)",
                                        "line-color": "rgba(95,172,253,0.68)",
                                        "line-radius": 4,
                                        "line-width": 2,
                                        "point-height": 20,
                                        "padding": [4,4,4,4]
                                    }
                                }
                            ]
                        },
                        {
                            "name": "2D样式",
                            "rtti": "QT2DStyleNode",
                            "visible": true,
                            "children": [
                                {
                                    "rtti": "QTTextStyle",
                                    "options": {
                                        "visible": true,
                                        "spatial-form": "camera",
                                        "layer-opacity": 1,
                                        "text": centerItem.name,
                                        "text-color": "#fff",
                                        "font-size": 12,
                                        "font-family": "Microsoft YaHei",
                                        "fill-color": "rgba(29,80,142,0.6)",
                                        "line-color": "rgba(95,172,253,0.68)",
                                        "line-radius": 4,
                                        "line-width": 2,
                                        "point-height": 20,
                                        "padding": [4,4,4,4]
                                    }
                                }
                            ]
                        }
                    ],
                    controlPoints: [Number(centerItem.longtitude), Number(centerItem.latitude)],
                    attributes: {},
                    baseZoom: mapSDK.getDrawPlotZoom(),
                    fixScreenSize: true,
                }
                const o = new QTMap.QTMapObject(mapSDK, Object.assign({}, style));
                o.addToMap();
                this.groundCarryDataList.push(o)
            })
        })
        await this.H.getGroundStationDataList().then(res =>{
            envelopeList =  res.data.data
            envelopeList.forEach(option =>{
                this.addGroundStationInMap(option)
            })
        })
        let colorArr = [['#148f60', "#b97d30"], ['#3fbe8d', "#dbb349"]];
        envelopeList.forEach((item, index) => {
			groundCarryingNets.forEach((centerItem, centerIndex) => {
				let startPosition = Cesium.Cartesian3.fromDegrees(Number(centerItem.longtitude), Number(centerItem.latitude), 0);
                let endPosition = Cesium.Cartesian3.fromDegrees(Number(item.lon), Number(item.lat), 0);
				// 上图
				const style = {
					id: centerItem.name+"-"+item.name,
					plotType: "line2",
					styles: [
						{
							"name": "3D样式",
							"rtti": "QT3DStyleNode",
							"visible": true,
							"children": [
								{
									"rtti": "QT3DLineStyle",
									"options": {
										"line-color": colorArr[0][centerIndex],
										"line-thick": 0,
										"line-width": 2,
										"line-height": 10000000,
										"spatial-form": "space",
										"line-side-visible": false,
										"line-side-color": "#C2E5F2",
										"line-side-opacity": 0.8,
										"line-divide-visible": false,
										"line-divide-n": 1,
										"line-divide-color": "#ff9913",
										"line-divide-opacity": 0.8,
										"line-divide-width": 5,
										"line-divide-type": "dash",
										"line-shadow-visible": false,
										"line-shadow-color": "#111111",
										"line-shadow-opacity": 0.8,
										"isArrow": false,
										"visible": true,
										"line-style": "flow",
										"line-flow-speed": 15,
										"line-flow-percent": 0.1,
										"line-flow-gradient": 0.4,
										"line-height-spline": [[0,0],[0.5,Cesium.Cartesian3.distance(startPosition, endPosition) / 5],[1,0]],
                                        "asynchronous": false
									}
								}
							]
						},
                        {
                            "name": "2D样式",
                            "rtti": "QT2DStyleNode",
                            "visible": true,
                            "options": {
                                "layer-opacity": 1
                            },
                            "children": [
                                {
                                    "rtti": "QTLineStyle",
                                    "options": {
                                        "layer-opacity": 1,
                                        "visible": true,
                                        "line-opacity": 1,
                                        "line-color": colorArr[0][centerIndex],
                                        "line-width": 2,
                                        "line-dasharray": [1, 0],
                                        "line-offset": 0,
                                    }
                                }
                            ]
                        }
					],
					controlPoints: [[Number(centerItem.longtitude), Number(centerItem.latitude)],[Number(item.lon), Number(item.lat)]],
					attributes: {},
					baseZoom: mapSDK.getDrawPlotZoom()
				}
				const o = new QTMap.QTMapObject(mapSDK, Object.assign({}, style));
				o.addToMap();
                this.groundCarryDataList.push(o)
            })
        })
    }
    //热力分布上图
    addHeatmapInMap(){
        if (!map.getLayer(this.layerId)) {
            map.addSource(this.sourceId, {
                type: 'geojson',
                data: this.heatmapData
            });
            map.addLayer({
                id: this.layerId,
                type: 'heatmap',
                source: this.sourceId,
                maxzomm: 15,
                paint: {
                    'heatmap-intensity': 1,
                    'heatmap-radius': 50,
                    'heatmap-opacity': 0.6,
                    'heatmap-weight': ['get', 'weight']
                }
            });
        }else{
            map.setLayoutProperty('heatmap-layer', 'visibility', 'visible')
        }
    }
    update (data = []) {
        if(!this.footerButtonList[6].check) return
        if (this.heatmapData.features.length > 10000) {
            this.heatmapData.features = this.heatmapData.features.slice(1).concat(data);
        } else {
            this.heatmapData.features = this.heatmapData.features.concat(data);
        }
        // 场景树眼睛打开再执行setData操作
        if(map.getSource(this.sourceId)){
            map.getSource(this.sourceId).setData(this.heatmapData);
        }
    }
    getSatellitesGeoJSON (val) {
        // if(val.position !== "0")return
        const features = [];
        features.push({
            "type": "Feature",
            "geometry": {
                "type": "Point",
                "coordinates": [val.vectorPoint[0], val.vectorPoint[1]],
            },
            "properties": {
                "weight": 0.1
            }
        });
        return features            
    }
    //卫星树点击icon
    iconClick(val,item){
        if(!this.switchOpen){
            Message({ type: 'warning', message: '请先打开卫星显示态势!' })
            return
        }
        //定位到当前的卫星
        if(val === 0 && this.satelliteIdList[item.id]){
            this.M.flyTo({
                center: this.satelliteIdList[item.id]["_options"]["controlPoints"], //中心点
                zoom: 5, //缩放比例
            });
        }else if(val === 1 && this.satelliteIdList[item.id]){
            this.checkId = item.id
            this.emit('checkIdChange')
        }else if(val === 2 && this.satelliteIdList[item.id]){
            this.checkId = null
            this.emit('checkIdChange')
        }
    }
    //设置以卫星为中心
    setSatelliteIsCenter(val){
        if(this.checkId === val.id){
            this.M.setCenter(val.vectorPoint.slice(0, 2))
        }
    }
}

export { monitoringSituation }