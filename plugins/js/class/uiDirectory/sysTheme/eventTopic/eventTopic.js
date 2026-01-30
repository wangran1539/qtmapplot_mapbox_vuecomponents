import { uiBase } from '@p/js/class/ui/ui.js'
import { customerEventApi } from './api'
class eventTopic extends uiBase{
    constructor({ QP }){
        super({ QP })
        this.rtti = 'eventTopic'
        this.emitConfig = {
            dialogKeyChange: 'dialogKey',//发布订阅
            eventTopicClassRootItemChange: "classRootItem",
            eventTopicEventDataListChange: "eventDataList",
            eventTopicClassTreeDataChange: "classTreeData",
            eventTopicStyleDictChange: "styleDict",
            eventTopicPointConfigChange: "pointConfig",
            eventTopicPopupConfigChange: "popupConfig",
            eventTopicWallAutoScrollChange: "wallAutoScroll",
            eventTopicPositionAutoFocusChange: "positionAutoFocus",
            eventTopicPanelShowChange: "panelShow",
            eventTopicPanelListChange: "panelList",
            eventItemChange: "eventItem"
        }

        this.CA = new customerEventApi({ QP, parent: this })
        this.openSmallPopupMap = new Map();
        this.dialogKey = ''
        //上图数据
        this.eventDataList = {}
        this.eventRootDataList = {}
        this.eventObjList = {}
        this.eventWaveList = {}
        this.popupObjList = {}   //小标牌上图列表
        this.bigPopupObj = null
        this.bigPopupId = null

        this.eventItem = null // 当前编辑事件

        //配置数据
        this.pointConfig = {
            pointShow:true,
            pointClass:'全部',
            pointRank:'all',
            pointMaxCount:null,
        }
        this.popupConfig = {
            popupShow:true,
            popupClass:'全部',
            popupRank:'all',
            popupMaxCount:5,
            popupLapsedTime:null,
            bigPopupLapsedTime:null,
        }
        this.wallAutoScroll = true//事件墙列表自动滚动
        this.positionAutoFocus = true//定位时间地图自动聚焦
        this.panelShow = false//显示独立事件墙面板
        this.panelList = [true]

        //分类数据
        this.classRootItem = {}
        this.classTreeData = []
        this.classRootTreeData = []

        //样式数据
        this.styleDataMap = {}
        this.styleRootItem = {}
        this.styleDict = {}

        //ws数据
        this.socketList = {}
        this.socketStatusList = {}

        this.zoomData = {}

        this.sort = 0

        this.testIndex = 0

        //国家配色颜色列表
        this.colorAndCountryNames = []
        // this.refreshClassData()
        this.getNowStandpoint()

        this.countryCategory = null // 方别数据

        // 历史数据http请求配置
        this.historyRequest = {
            url: this.UC.eventTopicHistoryUrl,
            body: null
        }
        // 想定id
        this.processId = undefined
        //记录默认的list  
        this.eventTopicList = [];

    }

    refreshPlotByList(list) {
        if(this.eventTopicList.length === 0 ) this.eventTopicList = list;
        
        this.refreshClassData()
        this.initCompleted().then(() => {
            for (let i = 0; i < this.classRootTreeData.length; i++){
                const classUrl = this.classRootTreeData[i].class_id;
                const sceneEventItem = list.find(item => item.bind_id === this.classRootTreeData[i].id)
                if (sceneEventItem) {
                    this.zoomData[classUrl] = JSON.parse(sceneEventItem.zoom_info ? sceneEventItem.zoom_info : '{"fixScreenSize":true}')
                    this.connectSocket(classUrl)
                    this.getHistoryEventDataList(classUrl)
                } else {
                    this.disConnectSocket(classUrl)
                    this.clear(classUrl)
                    this.clearEventData(classUrl)
                }
            }
            //如果事件有变化则更新
            if(JSON.stringify(this.eventTopicList) !== JSON.stringify(list)){
              this.eventTopicList = list;
              this.refreshCustomEvents()
            }
        }) 
    }

    async refreshCustomEvents(id) {
     
        this.clearCustom(this.classRootItem.class_id)
        // 态势场景中勾选对应的态势数据再加载展示
        if (!this.socketList[this.classRootItem.class_id]) {
            return
        }
        if(!id) return
        const { data } = await this.CA.listCustomerEvent({ data: { class_id: this.classRootItem.id ,class:id} })
        // const items = JSON.parse(JSON.stringify(data.data))
        data.data.forEach(item => {
            if(![null, undefined].includes(item.location_latitude))item.location_latitude = Number(item.location_latitude)
            if (![null, undefined].includes(item.location_longitude)) item.location_longitude = Number(item.location_longitude)
            if (![null, undefined].includes(item.lapsed_time)) item.lapsed_time = Number(item.lapsed_time)
            item.dataSource = this.classRootItem.class_id;
            item.custom = true
            item.sort = this.sort;
            this.sort++
        })
        this.changeEventDataList(data.data, this.classRootItem.class_id)
    }

    async updateCustomEvent(data) {
        if (data.id) {
            await this.CA.updateCustomerEvent({data})
        } else {
            await this.CA.addCustomerEvent({ data: { ...data, class_id: this.classRootItem.id } })
        }
        await this.refreshCustomEvents(data.class)
    }

    async delCustomEvents(data) {
        await this.CA.deleteCustomerEvent({ data })
    }

    updateEventLocation(data) {
        return this.CA.updateEventLocation({data:{...data,room_id:this.classRootItem.class_id}})
    }

    async queryEventLocation(data) {
        if(data.custom) return
        const res = await this.CA.queryEventLocation({ data: { room_id: data.dataSource, event_id: data.id } })
        if (res.data.data && res.data.data.info) {
            data.location_longitude = res.data.data.info.longitude
            data.location_latitude =res.data.data.info.latitude
        }
        return data
    }

    isCustom(classItem) {
        // return classItem?.custom !== "自定义分类"
        return classItem?.custom !== false
    }

    connectSocket(classUrl) {
        if (this.socketStatusList[classUrl]) return
        let url = this.UC.eventTopicUrl + classUrl
        if (this.processId) {
            url += `_${this.processId}` 
        }
        this.socketList[classUrl] = new WebSocket(url);//ws://server:port/receive/topic_name。topic_name根据业务需求进行配置。
        this.socketList[classUrl].onopen = ()=> {
            console.log(`事件专题${classUrl}-ws连接`)
            this.socketStatusList[classUrl] = true;
            this.getCountryCategoryData();
        };
        this.MU.sdkLoaded({
            callback:(()=>{
                this.socketList[classUrl].onmessage = (e)=> {
                    let item = JSON.parse(e.data);
                    // if (item.id < 100000) return; // 测试的时候使用的代码，保证数据的ID大于100000
                    if(![null, undefined].includes(item.location_latitude))item.location_latitude = Number(item.location_latitude)
                    if (![null, undefined].includes(item.location_longitude)) item.location_longitude = Number(item.location_longitude)
                    item.dataSource = classUrl;
                    item.sort = this.sort;
                    this.sort++
                    this.changeEventDataList([item],classUrl)       
                };
            })
        })
        this.socketList[classUrl].onclose = () => {
            console.log(`事件专题${classUrl}-ws断开`)
            this.socketStatusList[classUrl] = false
            // setTimeout(() => {
            //     if(this.socketList[classUrl])this.connectSocket()
            // }, 1000); //1秒后重连
        };
    }

    // 设置历史http数据请求配置
    setHistoryRequest(obj) {
        const { url, body } = obj
        url && (this.historyRequest.url = url)
        body && (this.historyRequest.body = body)
    }

    // 设置想定id
    setProcessId(id) {
        this.processId = id
    }

    // 获取方别数据
    async getCountryCategoryData(){
        let res = await this.CA.getCountyCategory();
        if(res && res.status === 200){
            this.countryCategory = res.data.data;
        }
    }

    disConnectSocket(classUrl) {
        if (this.socketList[classUrl]) {
            this.socketList[classUrl].close()
            delete this.socketList[classUrl]
        }
    }

    changePointConfig(config) {
        this.pointConfig = Object.assign(this.pointConfig, config);
        this.emit("eventTopicPointConfigChange")
    }

    changePopupConfig(config) {
        this.popupConfig = Object.assign(this.popupConfig, config);
        this.emit("eventTopicPopupConfigChange")
    }

    changeEventItem(val) {
        this.eventItem = val
        this.emit("eventItemChange")
    }


    changeWallAutoScroll(val) {
        if (![undefined, null].includes(val)) {
            this.wallAutoScroll = val
        } else {
            this.wallAutoScroll = ! this.wallAutoScroll
        }
        this.emit("eventTopicWallAutoScrollChange")
    }

    changePositionAutoFocus(val) {
        if (![undefined, null].includes(val)) {
            this.positionAutoFocus = val
        } else {
            this.positionAutoFocus = ! this.positionAutoFocus
        }
        this.emit("eventTopicPositionAutoFocusChange")
    }

    changePanelShow(val) {
        this.panelShow = val
        if(!this.panelList.length || this.panelList.every(item=>item===null))this.panelList=[true]
        this.emit("eventTopicPanelShowChange")
        this.emit("eventTopicPanelListChange")
    }

    changePanelList(type, sort) {
        if (type === 'open') {
            this.panelList.push(true)
        } else if (type === 'fold') {
            this.panelList[sort] = false;
        } else if (type === 'expand') {
            this.panelList[sort] = true;
            // this.panelList = this.panelList.map(item => { if (item !== null) item = true; return item; })
        } else {
            // this.panelList.splice(sort,1)
            const panelIndex = this.panelList.findIndex((item,index) => item !== null && index!==sort);
            if (panelIndex === -1) return;
            this.panelList[sort] = null;//todo 叉掉的弹框有垃圾残留
        }    
        this.emit("eventTopicPanelListChange")
    }

    refreshClassData() {
        if(this.sceneId && this.sceneId ===  this.getClassRelatedId()) return
        this.JU.cluster.initCompleted().then(async () => {
            let eventData = this.JU.cluster.getTreeDataByName('事件数据');
            this.classRootTreeData = eventData.children ? eventData.children : []
            this.classRootItem = this.classRootTreeData[0] ? this.classRootTreeData[0] : {}//先默认第一个
            if(!this.eventRootDataList[this.classRootItem.class_id])this.eventRootDataList[this.classRootItem.class_id] = {}
            this.eventDataList = this.eventRootDataList[this.classRootItem.class_id]
            this.sceneId = this.getClassRelatedId()
            this.classTreeData = this.classRootItem.children ? this.classRootItem.children.filter(i => i.class_id === this.sceneId) : [];
            this.refreshStyleDict()
            this.emit('eventTopicClassTreeDataChange')
            this.emit('eventTopicClassRootItemChange')
            this.initComplete()
        })
    }

    getClassRelatedId() {
        if (this.processId) return this.processId
        else if (this.DATAPASSAGE("plotManage", "scenesInfo").id) return this.DATAPASSAGE("plotManage", "scenesInfo").id
    }

    async refreshStyleDict() {
        this.styleDataMap = {}
        for (let i = 0; i < this.classRootTreeData.length; i++){                                                                                                           
            const res = await this.JU.cluster.getRootStyleListByTypeAndClassId('eventTopic', this.classRootTreeData[i].id);
            if (i === 0) this.styleRootItem = res[0];
            const styleRootItem = res[0]
            this.styleDataMap = Object.assign(this.styleDataMap,this.JU.cluster.getApplyStyleDictByTypeAndClassId('eventTopic', styleRootItem.id)) //styleId
        }
        let styleDict = {}
        for(let i in this.styleDataMap){
            if(this.styleDataMap[i].style){
                styleDict[i] = JSON.parse(this.styleDataMap[i].style)
            }else{
                styleDict[i] = {}
            }
        }
        this.styleDict = styleDict
        this.emit("eventTopicStyleDictChange")
    }

    async changeClassRootItem(classRootItem) {
        this.classRootItem = classRootItem;
        if (!this.eventRootDataList[this.classRootItem.class_id]) this.eventRootDataList[this.classRootItem.class_id] = {}
        this.eventDataList = this.eventRootDataList[this.classRootItem.class_id]
        this.classTreeData = this.classRootItem.children ? this.classRootItem.children.filter(i => i.class_id === this.getClassRelatedId()) : [];
        const res = await this.JU.cluster.getRootStyleListByTypeAndClassId('eventTopic', this.classRootItem.id)
        this.styleRootItem = res[0];
        this.emit("eventTopicClassRootItemChange");
        this.emit('eventTopicClassTreeDataChange')
        this.emit('eventTopicEventDataListChange')
    }

    async saveClass(item, type) {
        if(!this.classRootItem.id)return
        if (type === "main") item.pid = this.classRootItem.id
        const id = this.getClassRelatedId()
        item.class_id = id
        await this.JU.cluster.clusterClassAdd(item)
        let eventData = this.JU.cluster.getTreeDataByName('事件数据')
        this.classRootItem = eventData.children.find(ite=>ite.id===this.classRootItem.id)
        this.classTreeData = this.classRootItem.children.filter(i => i.class_id === id);
        this.emit('eventTopicClassTreeDataChange')
    }

    async updateClass(item) {
        await this.JU.cluster.clusterClassPut(item)
        this.emit('eventTopicClassTreeDataChange')
    }

    async deleteClass(id) {
        if (!id) return;
        await this.JU.cluster.clusterClassDelete(id)
        let eventData = this.JU.cluster.getTreeDataByName('事件数据')
        this.classRootItem = eventData.children.find(ite => ite.id === this.classRootItem.id)
        this.classTreeData = this.classRootItem.children.filter(i => i.class_id === this.getClassRelatedId());
        this.emit('eventTopicClassTreeDataChange')
        this.deleteStyle(this.styleDataMap[id])
    }

    async saveStyle(styleItem, classId) {
        if (!this.styleDict[classId]) this.styleDict[classId] = {}
        this.styleDict[classId] = Object.assign( this.styleDict[classId], styleItem)
        const saveItem = { class_id:classId, pid:this.styleRootItem.id, style:JSON.stringify(styleItem) }
        const addList = await this.JU.cluster.styleSaveOrUpdate('eventTopic', this.styleRootItem.id, [saveItem])
        this.styleDataMap[classId] = addList.length?{id:addList[0],...saveItem}:{...this.styleDataMap[classId],...saveItem}
        this.emit("eventTopicStyleDictChange")
    }

    async deleteStyle(item) {
        if(!item || !item.id) return
        await this.JU.cluster.clusterStyleDelete('eventTopic', this.styleRootItem.id, item)
        delete this.styleDict[item.class_id] 
        delete this.styleDataMap[item.class_id]
        this.emit("eventTopicStyleDictChange")
    }

    openDialog(type){
        this.dialogKey = type
        this.emit('dialogKeyChange')
    }

    changeEventDataList(dataList, source) {
        if (!this.eventRootDataList[source]) this.eventRootDataList[source] = {};
        for (let item of dataList) {
            // this.eventDataList[item.id] = item;//eventDataList todo
            if(this.eventRootDataList[source][item.id]) continue
            this.eventRootDataList[source][item.id] = item;
        }
        // let lng = 116.40723;
        // let lat = 39.90446;
        // dataList[0].location_longitude = lng;
        // dataList[0].location_latitude = lat;
        // console.log('lnglat================',[dataList[0].location_longitude,dataList[0].location_latitude])
        this.emit("eventTopicEventDataListChange")
        this.addEventsToMap(dataList)
    }

    testAnimationData() {
        let data = [
            {
                "date": "2022-03-19",
                "summary": "俄罗斯军队已经完全控制了亚速海沿岸地区。",
                "country": "俄罗斯",
                "subject": "俄罗斯军队",
                "location_latitude": 46.5506,
                "description": "俄罗斯军队已完全控制亚速海海岸",
                "title": "俄罗斯军队完全控制亚速海海岸俄罗斯军队完全控制亚速海海岸",
                "location_name": "亚速海",
                "event_type": "Military Conflict",
                "subclass": "作战行动",
                "rank": "2",
                "id": 368,
                "text": "乌克兰武装部队承认俄罗斯军队已完全控制亚速海海岸，另外俄罗斯军队在向尼古拉耶夫推进时受阻。乌克兰武装部队承认俄罗斯军队已完全控制亚速海海岸，另外俄罗斯军队在向尼古拉耶夫推进时受阻。乌克兰武装部队承认俄罗斯军队已完全控制亚速海海岸，另外俄罗斯军队在向尼古拉耶夫推进时受阻在向尼古拉耶夫推进时受阻乌克兰武装部队承认俄罗斯军队已完全控制亚速海在向尼古拉耶夫推进时受阻乌克兰武装部队承认俄罗斯军队已完全控制亚速海",
                "sendtime": "2025-01-20 16:02:25",
                "class": "军事",
                "dataSource":"simulator_event",
                "location_longitude": 38.0418,
                "event_time": "2024-12-31T00:02:25",
                "boardType": null,
                "animation_type": "move",
                "lapsed_time": 2000,
                "location_point_list":[
                    { country:"美国",longitude:54,latitude:32},
                    { country:"中国",longitude:66,latitude:47},
                ],
                "imgUrl":"http://192.168.3.11:9000/data/echartPic/zhunew1.png"
            },
            {
                "date": "2022-03-19",
                "summary": "俄罗斯军队在向乌克兰南部城市尼古拉耶夫推进时遭遇抵抗，目前攻势受阻。",
                "country": "俄罗斯",
                "subject": "俄罗斯军队",
                "location_latitude": 46.95,
                "description": "俄罗斯军队在向尼古拉耶夫推进时受阻",
                "title": "俄军尼古拉耶夫攻势受阻",
                "location_name": "尼古拉耶夫",
                "event_type": "Military Conflict",
                "subclass": "作战行动",
                "rank": "2",
                "id": 369,
                "text": "乌克兰武装部队承认俄罗斯军队已完全控制亚速海海岸，另外俄罗斯军队在向尼古拉耶夫推进时受阻。",
                "sendtime": "2025-01-20 16:02:25",
                "class": "军事",
                "dataSource":"simulator_event",
                "location_longitude": 31.9833,
                "event_time": "2024-12-31T00:02:25",
                "boardType": null,
                "animation_type": "action",
                "lapsed_time": 4000,
                "location_point_list":[
                    { country:"美国",longitude:21,latitude:41},
                ]
            },
            {
                "date": "2022-03-19",
                "summary": "俄军中将安德烈·莫德维切夫在赫尔松市附近的乔尔诺巴伊夫卡镇遭乌克兰军队击毙。",
                "country": "俄罗斯",
                "subject": "安德烈·莫德维切夫",
                "location_latitude": 46.67236,
                "description": "俄军中将安德烈·莫德维切夫在赫尔松市附近的乔尔诺巴伊夫卡镇遭乌克兰军队击毙。",
                "title": "俄军中将安德烈·莫德维切夫在赫尔松市附近阵亡",
                "location_name": "乔尔诺巴伊夫卡镇",
                "event_type": "死亡",
                "subclass": "战果战损",
                "rank": "2",
                "id": 370,
                "text": "俄军中将安德烈·莫德维切夫在赫尔松市附近的乔尔诺巴伊夫卡镇遭乌克兰军队击毙，这是俄罗斯军队折损的第五位将军。",
                "sendtime": "2025-01-20 16:02:26",
                "class": "军事",
                "dataSource":"simulator_event",
                "location_longitude": 32.61404,
                "event_time": "2024-12-31T00:02:26",
                "boardType": null,
                "animation_type": "attack",
                "lapsed_time": 4000,
                "location_point_list":[
                    { country:"美国",longitude:50,latitude:33},
                ]
            },
             {
                "date": "2022-03-19",
                "summary": "第一批联合国援助车队已抵达乌克兰东部城市苏梅，运送了包括医疗用品、瓶装水、即食食品和罐头食品在内的援助物资，可供大约35,000人使用。",
                "country": "联合国",
                "subject": "联合国",
                "location_latitude": 50.9176377,
                "description": "第一批联合国援助车队已抵达乌克兰东部城市苏梅，援助物资包括医疗用品、瓶装水、即食食品和罐头食品，大约可供应35,000人。",
                "title": "联合国援助车队抵达乌克兰苏梅市",
                "location_name": "苏梅",
                "event_type": "援助物资运输",
                "subclass": "官方发声",
                "rank": "2",
                "id": 371,
                "text": "第一批联合国援助车队已抵达乌克兰东部城市苏梅，援助物资包括医疗用品、瓶装水、即食食品和罐头食品，大约可供应35,000人。",
                "sendtime": "2025-01-20 16:02:26",
                 "class": "军事",
                 "dataSource":"simulator_event",
                "location_longitude": 34.8022169,
                "event_time": "2024-12-31T00:02:26",
                "object": "援助物资",
                 "boardType": null,
                 "animation_type": "grow",
                 "lapsed_time": 4000,
                 "location_point_list":[
                     { country:"美国",longitude:1,latitude:23},
                 ]
            },
            {
                "date": "2022-03-20",
                "summary": "乌克兰军队在马里乌波尔附近击毙了俄罗斯黑海舰队副司令安德烈·帕利。",
                "country": "乌克兰",
                "subject": "乌克兰军队",
                "location_latitude": 47.09553,
                "description": "乌克兰军队在马里乌波尔附近击毙了俄罗斯黑海舰队副司令安德烈·帕利。",
                "title": "乌军击毙俄黑海舰队副司令",
                "location_name": "马里乌波尔",
                "event_type": "死亡",
                "subclass": "作战行动",
                "rank": "2",
                "id": 379,
                "text": "乌克兰军队在马里乌波尔附近击杀了俄罗斯黑海舰队副司令安德烈·帕利，此为开战后俄罗斯海军首位阵亡的高级军官。",
                "sendtime": "2025-01-20 16:02:29",
                "class": "军事",
                "location_longitude": 37.5426,
                "event_time": "2024-12-31T00:02:29",
                "object": "俄罗斯黑海舰队副司令安德烈·帕利",
                "boardType": null,
            },
            {
                "date": "2022-03-21",
                "summary": "苏梅的一家化工厂发生了氨泄漏。",
                "country": "乌克兰",
                "subject": "化工厂",
                "location_latitude": 9.51711,
                "description": "苏梅的一家化工厂发生氨泄漏。",
                "title": "苏梅化工厂发生氨泄漏",
                "location_name": "苏梅",
                "event_type": "事故",
                "subclass": "突发事故",
                "rank": "2",
                "id": 380,
                "text": "苏梅的一家化工厂发生氨泄漏。",
                "sendtime": "2025-01-20 16:02:30",
                "class": "社会",
                "location_longitude": 100.0997,
                "event_time": "2024-12-31T00:02:30",
                "object": "氨",
                "boardType": null,
            },
            {
                "date": "2022-03-21",
                "summary": "基辅一家购物中心遭到袭击，造成至少8人死亡。",
                "country": "乌克兰",
                "subject": "未知",
                "location_latitude": 50.4501,
                "description": "基辅一家购物中心遭袭，造成至少8人死亡。",
                "title": "基辅购物中心袭击事件",
                "location_name": "基辅",
                "event_type": "袭击",
                "subclass": "突发事件",
                "rank": "2",
                "id": 381,
                "text": "基辅一家购物中心遭袭，造成至少8人死亡。",
                "time": "未知",
                "sendtime": "2025-01-20 16:02:30",
                "class": "军事",
                "location_longitude": 30.5234,
                "event_time": "2024-12-31T00:02:30",
                "object": "基辅一家购物中心",
                "boardType": null,
            },
             {
                "date": "2022-03-21",
                "summary": "基辅市长维塔利·克利奇科宣布基辅再实施35小时的宵禁（戒严），日期为21日20时至23日7时，期间基辅市所有商店、超市、药店和加油站等设施停止运营。",
                "country": "乌克兰",
                "subject": "基辅市长维塔利·克利奇科",
                "location_latitude": 50.4501,
                "description": "基辅市长维塔利·克利奇科宣布基辅再实施35小时的宵禁（戒严），日期为21日20时至23日7时，期间基辅市所有商店、超市、药店和加油站等设施停止运营。",
                "title": "基辅实施宵禁35小时",
                "location_name": "基辅市",
                "event_type": "戒严",
                "subclass": "战备行动",
                "rank": "3",
                "id": 383,
                "text": "基辅市长维塔利·克利奇科宣布基辅再实施35小时的宵禁（戒严），日期为21日20时至23日7时，期间基辅市所有商店、超市、药店和加油站等设施停止运营。",
                "time": "21日20时至23日7时",
                "sendtime": "2025-01-20 16:02:31",
                "class": "军事",
                "location_longitude": 30.5234,
                "event_time": "2024-12-31T00:02:31",
                "object": "基辅市",
                "boardType": null,
            },
            {
                "date": "2022-03-22",
                "summary": "俄罗斯军队摧毁了切尔诺贝利核电站的一个新实验室。该实验室正在研究核废料处理技术。这次袭击引发了人们对核事故的担忧，因为该实验室可能含有放射性物质。国际原子能机构已派遣一个小组前往该地区评估局势。",
                "country": "俄罗斯",
                "subject": "俄罗斯军队",
                "location_latitude": 51.369444,
                "description": "俄罗斯军队摧毁了切尔诺贝利核电站的一个新实验室",
                "title": "俄罗斯军队摧毁切尔诺贝利核电站新实验室",
                "location_name": "切尔诺贝利核电站",
                "event_type": "破坏",
                "subclass": "作战行动",
                "rank": "2",
                "id": 385,
                "text": "负责切尔诺贝利隔离区的乌克兰国家机构表示，俄罗斯军队摧毁了切尔诺贝利核电站的一个新实验室。该实验室于2015年对外开放。",
                "sendtime": "2025-01-20 16:02:32",
                "class": "军事",
                "location_longitude": 30.104167,
                "event_time": "2024-12-31T00:02:32",
                "object": "切尔诺贝利核电站的一个新实验室",
                "boardType": null,
            },
            {
                "date": "2022-03-22",
                "summary": "该实验室于2015年对外开放。",
                "country": "乌克兰",
                "subject": "新实验室",
                "location_latitude": 51.369444,
                "description": "该实验室于2015年对外开放",
                "title": "实验室开放",
                "location_name": "切尔诺贝利核电站",
                "event_type": "开放",
                "subclass": "其它",
                "rank": "5",
                "id": 386,
                "text": "负责切尔诺贝利隔离区的乌克兰国家机构表示，俄罗斯军队摧毁了切尔诺贝利核电站的一个新实验室。该实验室于2015年对外开放。",
                "time": "2015年",
                "sendtime": "2025-01-20 16:02:32",
                "class": "科学技术",
                "location_longitude": 30.104167,
                "event_time": "2024-12-31T00:02:32",
                "boardType": null,
            },
            {
                "date": "2022-03-23",
                "summary": "乌克兰军队在基辅以东的前线阵地击退了俄罗斯军队。",
                "country": "乌克兰",
                "subject": "乌克兰军队",
                "location_latitude": 50.4501,
                "description": "乌克兰军队将俄罗斯军队击退至基辅以东的前线阵地。",
                "title": "乌军击退俄军至基辅郊外",
                "location_name": "基辅",
                "event_type": "军事交战",
                "subclass": "作战行动",
                "rank": "2",
                "id": 387,
                "text": "美国高级国防官员表示，乌克兰军队已将俄罗斯军队击退至基辅以东的前线阵地，并且俄罗斯军队转而开始在乌克兰东部的顿巴斯地区投入了更多的精力。",
                "sendtime": "2025-01-20 16:02:32",
                "class": "军事",
                "location_longitude": 30.5234,
                "event_time": "2024-12-31T00:02:32",
                "object": "俄罗斯军队",
                "boardType": null,
            },
            {
                "date": "2022-03-23",
                "summary": "俄罗斯军队正在乌克兰东部的顿巴斯地区投入更多精力。",
                "country": "俄罗斯",
                "subject": "俄罗斯军队",
                "location_latitude": 48.3145,
                "description": "俄罗斯军队开始在乌克兰东部的顿巴斯地区投入了更多的精力。",
                "title": "俄罗斯加大在乌克兰顿巴斯的军事投入",
                "location_name": "顿巴斯地区",
                "event_type": "军事行动",
                "subclass": "作战行动",
                "rank": "2",
                "id": 388,
                "text": "美国高级国防官员表示，乌克兰军队已将俄罗斯军队击退至基辅以东的前线阵地，并且俄罗斯军队转而开始在乌克兰东部的顿巴斯地区投入了更多的精力。",
                "sendtime": "2025-01-20 16:02:33",
                "class": "军事",
                "location_longitude": 38.2529,
                "event_time": "2024-12-31T00:02:33",
                "object": "顿巴斯地区",
                "boardType": null,
            },
            {
                "date": "2022-03-24",
                "summary": "一艘停泊在别尔江斯克港的黑海舰队大型登陆舰“奥尔斯克号”被摧毁。",
                "country": "乌克兰",
                "subject": "乌克兰武装部队",
                "location_latitude": 46.7465,
                "description": "摧毁了一艘停泊于别尔江斯克港的黑海舰队大型登陆舰“奥尔斯克号”",
                "title": "黑海舰队登陆舰在别尔江斯克港被摧毁",
                "location_name": "别尔江斯克港",
                "event_type": "军事行动",
                "subclass": "作战行动",
                "rank": "2",
                "id": 389,
                "text": "乌克兰武装部队声称摧毁了一艘停泊于别尔江斯克港的黑海舰队大型登陆舰“奥尔斯克号”，另有两艘俄罗斯船舰因火势而烧毁。",
                "sendtime": "2025-01-20 16:02:33",
                "class": "军事",
                "location_longitude": 37.8307,
                "event_time": "2024-12-31T00:02:33",
                "object": "奥尔斯克号",
                "boardType": null,
            },
        ]
        this.changeEventDataList([data[this.testIndex % 13]],"simulator_event")
        this.testIndex++
    }

    //历史事件回溯
    async getHistoryEventDataList(dataSource) {
        // return // 暂时不返回历史数据，正式上线的时候，需要删掉git
        // let startTime = this.eventDataList[Object.keys(this.eventDataList)[0]] && this.eventDataList[Object.keys(this.eventDataList)[0]].sendtime;
        // if (!startTime) return
        // let endTime = new Date(new Date(startTime).getTime()-(60*1000)).toISOString()//向前倒1min
        // startTime = new Date(startTime).toISOString();
        // let res = await this.R.get(this.UC.eventTopicHistoryUrl + `?topic=${dataSource}&start=${endTime}&end=${startTime}`);
        let params = this.historyRequest.body
        if (!params) {
            const endDate = new Date()
            const startDate = new Date(endDate.getTime()-(365*24*60*60*1000))
            params = {data:{
                topic: dataSource,
                start: startDate.toISOString(),
                end: endDate.toISOString()
            }}
        }
        
        let res = await this.R.post(this.historyRequest.url, params);
        res.data.data && this.setData(res.data.data,dataSource)
    }

    async setData(data,dataSource) {
        const locationRes = await this.CA.listEventLocation({ data: { room_id: dataSource} })
        let eventDataList = {}
        for (let item of data) {
            let eventItem
            try {
                eventItem = JSON.parse(item.content)
            } catch {
                continue
            }
            if(eventDataList[eventItem.id])continue
            if (![null, undefined].includes(eventItem.location_latitude)) eventItem.location_latitude = Number(eventItem.location_latitude)
            if (![null, undefined].includes(eventItem.location_longitude)) eventItem.location_longitude = Number(eventItem.location_longitude)
            eventItem.dataSource = dataSource
            eventItem.sort = this.sort
            this.sort++
            eventDataList[eventItem.id] = eventItem
            const loaction = locationRes.data.data.find(d => d.event_id === eventItem.id)
            if (loaction && location.info) {
                eventItem.location_longitude = res.data.data.info.longitude
                eventItem.location_latitude =res.data.data.info.latitude
            }
        }
        this.changeEventDataList(Object.values(eventDataList), dataSource)
    }

    clickAddPopup(data) {
        if (this.popupObjList[data.dataSource] && this.popupObjList[data.dataSource][data.id]) {
            this.closePopupById(data.id,data.dataSource)
        } else {
            this.addEventPopupToMap(data)
        }
    }

    clickAddBigPopup(data,openSmallPopup=true) {
        if (this.bigPopupId === data.id) {
            this.closeBigPopup(data.dataSource,openSmallPopup)
        } else {
            this.addEventBigPopupToMap(data)
        }
        
    }

    addEventsToMap(dataList) {
        for (let eventItem of dataList) {
            const { plotCode, color } = this.getEventStyle(eventItem);
            this.addEventObjToMap(eventItem,plotCode,color)
            // this.addEventPopupToMap(eventItem,color)//限制数量
        }
    }

    calculateOpacity(data) {
        if(data.custom) return 1
        const now = Date.now()
        const date = data.sendtime ? data.sendtime : data.date
        const targetDate = new Date(date).getTime()
        const diffInHours = Math.floor((now - targetDate) / (1000 * 60 * 60)) // 时间差（小时）
        if(diffInHours<0) return 1
        // 根据时间差计算透明度，假设1h透明度为1，超过11h透明度为0
        const maxHours = 11 // 最大天数
        const opacity = Math.max(0, 1 - diffInHours / maxHours) // 透明度范围[0,1]
        return opacity
    }

    addEventObjToMap(data, plotCode, color) {
        if (!this.eventObjList[data.dataSource]) this.eventObjList[data.dataSource] = {}
        if(!this.pointConfig.pointShow || this.pointConfig.pointClass && this.pointConfig.pointClass!=='全部' && this.pointConfig.pointClass!==data.class || this.pointConfig.pointRank && this.pointConfig.pointRank!=='all' && this.pointConfig.pointRank !==Number(data.rank))return
        if (this.eventObjList[data.dataSource][data.id] || (isNaN(data.location_longitude) || isNaN(data.location_latitude) && data.location_list.length === 0)) return
        if (this.pointConfig.pointMaxCount) {//定位点最大数量限制
            let objCount = 0;
            for (let key in this.eventObjList) {
                objCount += Object.keys(this.eventObjList[key]).length;
            }
            if (objCount >= this.pointConfig.pointMaxCount) {
                for (let i = 0; i <= objCount - this.pointConfig.pointMaxCount; i++){
                    let minKey = ""
                    let mink = ""
                    let minSort = 0
                    for (let key in this.eventObjList) {
                        for (let k in this.eventObjList[key]) {
                            if (!minKey || Number(this.eventRootDataList[key][k].sort) < minSort) {
                                minKey = key;
                                mink = k;
                                minSort = Number(this.eventRootDataList[key][k].sort)
                            }
                            break;
                        } 
                    }
                    if (this.eventObjList[minKey][mink].remove) this.eventObjList[minKey][mink].remove()
                    delete this.eventObjList[minKey][mink]
                }
            }
        }
        let style = {
            plotType: "point",
            styles: [
                {
                    "name": "2D样式",
                    "rtti": "QT2DStyleNode",
                    "visible": true,
                    "options": {
                        "layer-opacity": 1
                    },
                    "children": [
                        {
                            "rtti": "QTSymbolStyle",
                            "options": {
                                "type": plotCode,
                                "color": color,
                                "opacity": this.calculateOpacity(data)
                            }
                        }
                    ]
                }
            ],
            controlPoints: [],
            attributes: {},
            baseZoom: this.MS.getDrawPlotZoom(),
            code:plotCode,
        }
        if(data.location_list && Array.isArray(data.location_list) && data.location_list.length > 0){
            let eventPoints = data.location_list;
            for(let i = 0; i < eventPoints.length; i++){
                let eventPoint = eventPoints[i];
                let newStyle = JSON.parse(JSON.stringify(style));
                newStyle.controlPoints = [eventPoint.longitude, eventPoint.latitude];
                const eventObj = new QTMap.QTMapObject(this.MS, newStyle);
                eventObj.lock = true;
                this.METHODPASSAGE("plotManage:PMT", "setPlotZoomInfo", {plot:eventObj,callbackItem:this.zoomData[data.dataSource]?this.zoomData[data.dataSource]:'{"fixScreenSize":true}'})
                if(this.eventObjList[data.dataSource][data.id]){
                    this.eventObjList[data.dataSource][data.id].push(eventObj)
                }else{
                    this.eventObjList[data.dataSource][data.id] = [eventObj]
                }
                eventObj.addToMap();
            }
        }else{
            style.controlPoints = [data.location_longitude, data.location_latitude]
            const eventObj = new QTMap.QTMapObject(this.MS, style)
            eventObj.lock = true
            this.METHODPASSAGE("plotManage:PMT", "setPlotZoomInfo", {plot:eventObj,callbackItem:this.zoomData[data.dataSource]?this.zoomData[data.dataSource]:'{"fixScreenSize":true}'})
            this.eventObjList[data.dataSource][data.id] = eventObj
            eventObj.addToMap();
        }
       
        // if (data.animation_type)  this.addAnimation(eventObj.id,data)
    }

    updateEventObj(data) {
        const object = this.eventObjList[data.dataSource][data.id]
        if (!object || Array.isArray(object)) return
        object.updateControlPoints([data.location_longitude,data.location_latitude])
    }

    async addEventBigPopupToMap(data,queryLoaction=true) {
        if(isNaN(data.location_longitude) || isNaN(data.location_latitude))return
        if(this.bigPopupId)this.closeBigPopup()
        if (this.popupObjList[data.dataSource] && this.popupObjList[data.dataSource][data.id]) {
            this.closePopupById(data.id,data.dataSource)
        }
        queryLoaction && await this.queryEventLocation(data)
        data.boardType = "big";
        if(data.animation_type){
            let feature = this.eventObjList[data.dataSource][data.id];
            this.addAnimation(feature.id, data);
        }
        // let popupObject = new QTMap.QTPlotPopup( this.MS, this.eventPopup(data,"big") );
        // popupObject.addToMap(popupObject);
        // 改造大标题事件的交互方式，大标题事件固定位置，拖动地图不随着地图的变化而发生变化
        let popupObject = this.eventPopup(data, 'big');
        this.bigPopupId = data.id;
        this.bigPopupObj = popupObject;
        if (this.popupConfig.bigPopupLapsedTime) {
            setTimeout(() => {
                this.closeBigPopup(data.source)
            }, this.popupConfig.bigPopupLapsedTime);
        }
        document.querySelector('body').appendChild(popupObject.popupDom);
        
        if(data.location_list && Array.isArray(data.location_list) && data.location_list.length > 0){
            let length = data.location_list.length;
            for(let i = 0; i < length; i++){
                let line = `<div class='big-event-svg-line'><svg xmlns='http://www.w3.org/2000/svg' style='position: fixed; top:0; left:0; width: 100%; height: 100%; pointer-events: none; z-index:1502;'>
                <line id='line_${i}' x1='0' y1='0' x2='0' y2='0' stroke='red' stroke-width='2'></line>
                </svg></div>`;
                const parser = new DOMParser();
                const svgDoc = parser.parseFromString(line, 'image/svg+xml');
                const svgElement = svgDoc.documentElement;
                document.querySelector('body').appendChild(svgElement);
            }
        }else{
            let connectLine = `<div class='big-event-svg-line'><svg xmlns='http://www.w3.org/2000/svg' style='position: fixed; top:0; left:0; width: 100%; height: 100%; pointer-events: none; z-index:1502;'>
                            <line id='line' x1='0' y1='0' x2='0' y2='0' stroke='red' stroke-width='2'></line>
                            </svg></div>`
            const parser = new DOMParser();
            const svgDoc = parser.parseFromString(connectLine, 'image/svg+xml');
            const svgElement = svgDoc.documentElement;
            document.querySelector('body').appendChild(svgElement);
        }
        this.calculateLinePosition(popupObject)
        this.addEventWaveToMap(data);
        this.emit("eventTopicEventDataListChange")
        this.M.off('move');
        this.M.on('move',()=>this.calculateLinePosition(popupObject))
        setTimeout(()=>{
            document.addEventListener('keydown', this.handleEscKey.bind(this))
        },500)
    }
    calculateLinePosition(popupObject) {
        //监听地图的移动，自动完成绘制线的连接
        const popup = document.querySelector('.js-label-popup-big');
        if(popupObject.points){
            let eventPoints = popupObject.points;
            for(let i = 0; i < eventPoints.length; i++){
                let lnglat = eventPoints[i];
                let line = document.querySelector(`#line_${i}`);
                this._setEventSvgLine(popup, line, lnglat)
            }
        }else{
            let lnglat = popupObject.coordinates;
            const line = document.querySelector('#line');
            this._setEventSvgLine(popup, line, lnglat)
        }
    }
    _setEventSvgLine(popup, line, lnglat){
        let markerPos = this.M.project(lnglat);
        let currentPageHeight = document.querySelector('html').clientHeight;
        if(popup && line){
            const popupRect = popup.getBoundingClientRect();
            let popupAnchorY = popupRect.top > currentPageHeight / 2 ? popupRect.top : popupRect.bottom;
            const popupAnchor = {
                x: popupRect.left + (popupRect.width / 2),
                y: popupAnchorY
            }
            line.setAttribute('x1', popupAnchor.x);
            line.setAttribute('x2', markerPos.x);
            line.setAttribute('y1', popupAnchor.y);
            line.setAttribute('y2', markerPos.y);
           }
    }
    handleEscKey(event){
        if(event.key === 'Escape' || event.keyCode === 27){
            let dataSource = this.eventDataList[this.bigPopupId] ? this.eventDataList[this.bigPopupId].dataSource : null;
            this.closeBigPopup(dataSource)
            document.removeEventListener('keydown', this.handleEscKey.bind(this))
        }
    }

    async addEventPopupToMap(data, queryLocation=true) {
        if (!this.popupObjList[data.dataSource]) this.popupObjList[data.dataSource] = {}
        if(!this.popupConfig.popupShow || this.popupConfig.popupClass && this.popupConfig.popupClass!=='全部' && this.popupConfig.popupClass!==data.class || this.popupConfig.popupRank && this.popupConfig.popupRank!=='all' && this.popupConfig.popupRank !==Number(data.rank))return
        if (isNaN(data.location_longitude) || isNaN(data.location_latitude)) return
        if (this.bigPopupId === data.id) this.closeBigPopup(data.dataSource)
        queryLocation && await this.queryEventLocation(data)
        data.boardType = "small"
        if (this.popupObjList[data.dataSource][data.id]) return
        if (this.popupConfig.popupMaxCount) {//定位点最大数量限制
            let objCount = 0;
            for (let key in this.popupObjList) {
                objCount += Object.keys(this.popupObjList[key]).length;
            }
            if (objCount >= this.popupConfig.popupMaxCount) {
                for (let i = 0; i <= objCount - this.popupConfig.popupMaxCount; i++){
                    let minKey = ""
                    let mink = ""
                    let minSort = 0
                    for (let key in this.popupObjList) {
                        for (let k in this.popupObjList[key]) {
                            if (this.eventRootDataList[key][k].noPopupMaxCountLimite)  continue
                            if (!minKey || Number(this.eventRootDataList[key][k].sort) < minSort) {
                                minKey = key;
                                mink = k;
                                minSort = Number(this.eventRootDataList[key][k].sort)
                            }
                            break;
                        } 
                    }
                    this.closePopupById(mink,minKey)
                }
            }
        }
        // 内部方法：获取已经打开的小标牌的位置在左侧或右侧的个数
       function _getPopupCount(array, data, position){
            let count = 1;
            let offsetsY = [-50, 10, 70, 130, 190];
            let offsetsXRight = [200, 220, 240, 220, 200];
            let offsetsXLeft = [-330 , -350, -370, -350, -330]
            for(let i = 0; i < array.length; i++){
                let popup = array[i];
                let popupLngLat = popup.getOptions().coordinates;
                if(data.location_longitude === popupLngLat[0] && data.location_latitude  === popupLngLat[1]){
                    popup._bases._offset.y = offsetsY[i];
                    popup._bases._offset.x = position === 'left' ? offsetsXLeft[i] : offsetsXRight [i];
                    setTimeout(()=>{
                        popup.calculateAngleAndLine();
                    }, 100)
                    requestAnimationFrame(() => {
                        popup.calculateAngleAndLine();
                    })
                    if(showPosition && showPosition === popup.getOptions().position){
                        count++;
                    }
                }
            }
            return count;
        }
        let showPosition;
        if(this.countryCategory){
            showPosition = this.countryCategory[data.country] ? this.countryCategory[data.country] : 'right'; 
        }
        // 用户保存打开小标牌的对象
        let allOpenPopupObj = [...this.openSmallPopupMap.values()];
        // 通过标牌开打位置分组
        let leftPopups = allOpenPopupObj.filter(item => item.getOptions().position === 'left');
        let rightPopups = allOpenPopupObj.filter(item => item.getOptions().position === 'right');
        let leftCount = 1;
        let rightCount = 1;
        if(leftPopups.length > 0){
           leftCount = _getPopupCount(leftPopups, data, 'left');
        }
       if(rightPopups.length > 0){
           rightCount = _getPopupCount(rightPopups, data, 'right');
       }
        let count = showPosition && showPosition === 'left' ? leftCount : rightCount;
        let popupObject = new QTMap.QTPlotPopup( this.MS, this.eventPopup(data), count);
        popupObject.defaultData = JSON.parse(JSON.stringify(data))
        if(showPosition){
            popupObject.options.position = showPosition;
        }
        popupObject.addToMap(popupObject);
        setTimeout(() => {
            popupObject.calculateAngleAndLine()
        },100)
        requestAnimationFrame(() => {
            popupObject.calculateAngleAndLine();
        })
        this.openSmallPopupMap.set(data.id.toString(), popupObject);
        this.popupObjList[data.dataSource][data.id] = popupObject;
        if (this.popupConfig.popupLapsedTime) {
            setTimeout(() => {
                this.closePopupById(data.id,data.source)
            }, this.popupConfig.popupLapsedTime);
        }
        // this.addEventWaveToMap(data,color)
        this.emit("eventTopicEventDataListChange")//todo
    }
    addEventWaveToMap(data,color) {
        // if (this.eventWaveList[data.id] || isNaN(data.location_longitude) || isNaN(data.location_latitude)) return
        if (this.eventWaveList[data.id] || (isNaN(data.location_longitude) || isNaN(data.location_latitude) && data.location_list.length === 0)) return
        // 如果是一个事件有多个标绘，就循环为每一个标绘增加动画，否则就只增加一个动画
        if(data.location_list && Array.isArray(data.location_list) && data.location_list.length > 0){
            let eventPoints = data.location_list;
            for(let i = 0; i < eventPoints.length; i++){
                let eventPoint = eventPoints[i];
                let lnglat = [eventPoint.longitude, eventPoint.latitude];
                let waveId = this._setWavePosition(lnglat,color)
                if(this.eventWaveList[data.id] && Array.isArray(this.eventWaveList[data.id])){
                    this.eventWaveList[data.id].push(waveId)
                }else{
                    this.eventWaveList[data.id] = [waveId];
                }
            }
        }else{
            let lnglat = [data.location_longitude,data.location_latitude];
            let waveId = this._setWavePosition(lnglat,color);
            this.eventWaveList[data.id]=waveId
        }
       
    }

    // 增加添加wave动画的方法
    _setWavePosition(lnglat,color){
        const waveId = this.MS.combimethod.playWaveByPosition(lnglat, {
            code: "10:122010025000",
            loopCount: 1,// 循环次数
            direction: 0,// 
            color: color, // 扩散波颜色
            radius: 30000,// 扩散波半径
            radiusScale: 4,// 波动倍数
            waveType: 'circle',  //'diamond',  //'pentagram', // 波动类型
            unlimitLoop: true, // 是否是无限循环
            unlimitRound: 500, // 一次循环时间, 配合unlimitLoop使用
            opacity: 0.8, // 透明度
            speed: 6
        })
        return waveId;
    }

    getEventStyle(event) {//todo 代码整理
        let style = { color:event.animation_color?event.animation_color: "#ff0000", plotCode:event.animation_plot_id?event.animation_plot_id: "10:202010000100" };
        const classTreeData = this.classRootTreeData.find(item => item.class_id === event.dataSource);
        if(!classTreeData) return style
        const claItem = classTreeData.children.find(cla => event.class === cla.name);
        if (claItem && this.styleDict[claItem.id]) {
            if (!this.styleDict[claItem.id].subClassIconChecked) {
                if (this.styleDict[claItem.id].plotCode) style.plotCode = this.styleDict[claItem.id].plotCode
            } else {
                let subclaItem = claItem.children.find(cla => event.subclass === cla.name);
                if (subclaItem && this.styleDict[subclaItem.id]) {
                    if (this.styleDict[subclaItem.id].plotCode) style.plotCode = this.styleDict[subclaItem.id].plotCode
                }
            }

            if (!this.styleDict[claItem.id].subClassColorChecked) {
                if(this.styleDict[claItem.id].color) style.color = this.styleDict[claItem.id].color
            } else {
                let subclaItem = claItem.children.find(cla => event.subclass === cla.name);
                if (subclaItem && this.styleDict[subclaItem.id]) {
                    if(this.styleDict[subclaItem.id].color) style.color = this.styleDict[subclaItem.id].color
                }
            }     
        }
        return style
    }

    addAnimation(objectId, data) {
        if (!data.location_point_list || !data.location_point_list.length || !data.lapsed_time) return;
        let lnglat;
        if(data.location_list && Array.isArray(data.location_list) && data.location_list.length > 0){
            lnglat = [data.location_list[0].longitude, data.location_list[0].latitude]
        }else{
            lnglat = [data.location_longitude, data.location_latitude];
        }

        const countryColor = this.getCountryColor(data.country)
        const color = countryColor ? countryColor.color : "#000"
        let options = {
            objectId: objectId,
            animationType: data.animation_type,
            startTime: 0,
            lapsedTime: Number(data.lapsed_time),
            delayTime: 0,
            controlPoints: lnglat, 
            actionSize: 3, actionSpeed: 1, actionType: 'concentric',
            lineWidth: 1,
            lineColor: color,
            tailPosition: 1,
            tailSymbol: '10:001010106300',
            tailSymbolSize: 1,
        }
        if (data.animation_type === 'move') {
            let line = [lnglat]
            for (let point of data.location_point_list) {
                line.push([point.longitude, point.latitude]);
            }
            options = Object.assign(options, {line,lineControlPoints:line})
        } else if (data.animation_type === 'action') {
            options = Object.assign(options, { endPos: JSON.stringify({lng:data.location_point_list[0].longitude,lat:data.location_point_list[0].latitude})})
        } else if (data.animation_type === 'attack') {
            options = Object.assign(options, { targetObjectId: objectId, growthDuration: 3000, lineDashArray: [2,2], blastType: 1,endPos: JSON.stringify({lng:data.location_point_list[0].longitude,lat:data.location_point_list[0].latitude})})
        } else if (data.animation_type === 'grow') {
            options = Object.assign(options, { targetObjectId2: objectId, orders: 2, playControl: 2,controlPoints:[lnglat,[data.location_point_list[0].longitude,data.location_point_list[0].latitude]]})
        }
        this.MS.combimethod.playGenericAnimByOptions(options, null)
    }
    //获取当前国家配色方案 然后应用到标牌上
    getNowStandpoint(){
        let time 
        let colorList = this.DATAPASSAGE('countryColorAdmin', 'nowStandpoint')
        let allColorList = []
        if(colorList){
            clearTimeout(time)
            colorList.campVOS.forEach(element => {
                element.positionVOS.forEach(item =>{
                    allColorList.push(item)
                })
            });
            this.colorAndCountryNames = allColorList.flatMap(item => {
                return item.rpositionCountryVOS.map(position => ({
                    color: item.color,
                    name: position.tsDictCountry?.name || ''
                }));
            });
        }else{
            time = setTimeout(() => {
                this.getNowStandpoint()  
            }, 500);
        }
    }
    getCountryColor(country){
        return this.colorAndCountryNames.find(item => item.name === country)
    }
    eventPopup(data,type) {
        data.img = this.getImg(data.country,type)
        let dom = document.createElement("div");
        dom.classList.add(`js-label-popup${type === 'big' ? '-big' : ''}`);
        // data.imgUrl = 'http://localhost/images/BlackMarble_1_0_0.jpg'
        /**去掉的多余代码
         * <div class="js-label-popup-detail-header">
                <div class="js-label-popup-detail-time"> 时间:&nbsp;&nbsp;${data.date}</div>
                <div class="js-label-popup-detail-rank">
                    等级:&nbsp;&nbsp;${data.rank}级
                    <div class="js-label-popup-detail-rank-bar">
                        <div class="js-label-popup-detail-rank-bar-item" style="background:${this.getRankItemBackgroundColor(data, 0)}"></div>
                        <div class="js-label-popup-detail-rank-bar-item" style="background:${this.getRankItemBackgroundColor(data, 1)}"></div>
                        <div class="js-label-popup-detail-rank-bar-item" style="background:${this.getRankItemBackgroundColor(data, 2)}"></div>
                        <div class="js-label-popup-detail-rank-bar-item" style="background:${this.getRankItemBackgroundColor(data, 3)}"></div>
                        <div class="js-label-popup-detail-rank-bar-item" style="background:${this.getRankItemBackgroundColor(data,4)}"></div>
                    </div>
                </div>
            </div>
         */
        let detailHTML = type === 'big' ?` 
        <div class="js-label-popup-detail-img-content" style="display:${data.imgUrl?'block':'none'}">
            <img src="${data.imgUrl}" alt="">
        </div>
        <div class="js-label-popup-detail-content">
            <div class="js-label-popup-detail-text"> ${data.text}  </div>
         </div>`:` ${data.text} `
        const countryColor = this.getCountryColor(data.country);
        let titleDom = type === 'big' ? `<div class="js-label-popup-title" style="background-color:${countryColor ? countryColor.color : "#000"};">` : `<div class="js-label-popup-title">`
        let arrowDom = type !== 'big' ? `<i class="js-label-popup-expand el-icon-arrow-${type==='big'?'up':'down'}" data-id="${data.id}" data-source="${data.dataSource}"></i>` : ''
        dom.innerHTML += `
            <div class="js-label-popup-main">
                ${titleDom}
                    <div class="js-label-popup-title-container">
                        ${data.img}
                        <div class="js-label-popup-title-text" title="${data.title}"> ${data.title}</div>
                    </div>
                    <div class="js-label-popup-title-title-btn">
                        ${arrowDom}
                        <i class="js-label-popup-close el-icon-close" data-id="${data.id}" data-source="${data.dataSource}"></i>
                    </div>
                </div>
                <div class="js-label-popup-detail"> ${detailHTML} </div>
            </div>`;
        let popupObject = {
            id: data.id,
            coordinates: [data.location_longitude,data.location_latitude],
            type: "geographical",
            popupDom: dom,
            lineType: "broken",
            connectionDomId: data.id + "alignPopup",
            lineLength: 100,
            rotation: -45,
            height:type === 'big' ? '3px' : '2px',
            parallelLineLength: 0.1,
            linearGradient: ["#f4c5ab", "#be201c"],
            visible: false,
        };
        if(data.location_list && Array.isArray(data.location_list) && data.location_list.length > 0){
            popupObject.points =[];
            let eventPoints = data.location_list;
            for(let i = 0; i < eventPoints.length; i++){
                let eventPoint = eventPoints[i];
                popupObject.points.push([eventPoint.longitude, eventPoint.latitude])
            }
        }
        dom.addEventListener('click', this.handlePopupClick.bind(this));
        return popupObject;
    }

    getRankItemBackgroundColor(item, index) {
        let backgroundColor = "#cccccc33";
        const rank = Number(item.rank)
        if(!rank || isNaN(rank)) return backgroundColor
        let rankColorDict = { 1:"#D92525",2:"#F3740B",3:"#C0BB00",4:"#70AD47",5:"#70AD47"}
        if(rankColorDict[rank]){
            backgroundColor = (rankColorDict[rank])
        }else{
            backgroundColor = '#70AD47'
        }
        if(index>5-rank) backgroundColor = backgroundColor + "33"//透明度0.2
        return backgroundColor
    }

    handlePopupClick(event) {
        const target = event.target;
        // 如果点击的是下拉或收起
        if (target.classList.contains('js-label-popup-expand')) {
            this.expandPopup(target);
        }
        // 如果点击的是关闭
        if (target.classList.contains('js-label-popup-close')) {
            const id = target.dataset.id
            const source = target.dataset.source;
            if (this.bigPopupId == id) {
                this.closeBigPopup(source)
            } else {
                this.closePopupById(id,source);
            }
        }
    }

    expandPopup(target) {
        const detailElement = target.parentNode.parentNode.parentNode.querySelector('.js-label-popup-detail');
        const id = target.dataset.id
        const source = target.dataset.source;
        if (detailElement.style.display === 'none' ||!detailElement.style.display) {
            detailElement.style.display = 'flex';
            target.classList.remove('el-icon-arrow-down');
            target.classList.add('el-icon-arrow-up');
            this.eventRootDataList[source][id].noPopupMaxCountLimite = true
        } else {
            detailElement.style.display = 'none';
            target.classList.remove('el-icon-arrow-up');
            target.classList.add('el-icon-arrow-down')
            this.eventRootDataList[source][id].noPopupMaxCountLimite = false
        }
    }

    clear(dataSource) {
        this.removeEventObjBySource(dataSource)
        this.closePopupBySource(dataSource)
        this.closeBigPopup(dataSource, false)
    }

    removePopup() {
        // for (const key in this.eventObjList) {
        //     this.removeEventObjBySource(key)
        // }
        for (const key in this.popupObjList) {
            this.closePopupBySource(key)
        }
        this.closeBigPopup(null,false)
    }

    clearCustom(dataSource) {
        this.closeBigPopup(dataSource, false)
        this.closePopupBySource(dataSource)
        this.removeCustomEventObj(dataSource)
        this.clearCustomEventData(dataSource)        
    }


    clearEventData(dataSource) {
        for (let key in this.eventRootDataList[dataSource]) {
            delete this.eventRootDataList[dataSource][key]
        }
        this.emit("eventTopicEventDataListChange")
    }

    removeEventObjBySource(dataSource) {
        for (let key in this.eventObjList[dataSource]) {
            if(this.eventObjList[dataSource][key].remove)this.eventObjList[dataSource][key].remove()
            if(Array.isArray(this.eventObjList[dataSource][key])){
                let eventObjs = this.eventObjList[dataSource][key];
                Array.from(eventObjs).forEach(eventObj => {
                    eventObj.remove();
                })
            }
        }
        this.eventObjList[dataSource] = {} 
    }

    removeCustomEventObj(dataSource) {
        for (let key in this.eventObjList[dataSource]) {
            // 自定义分类
            if (this.eventRootDataList[dataSource][key].custom && this.eventObjList[dataSource][key].remove) {
                this.eventObjList[dataSource][key].remove()
                delete this.eventObjList[dataSource][key]
            }
            if(Array.isArray(this.eventObjList[dataSource][key])){
                let eventObjs = this.eventObjList[dataSource][key];
                if (this.eventRootDataList[dataSource][key].custom) {
                    Array.from(eventObjs).forEach(eventObj => {
                        eventObj.remove && eventObj.remove();
                    })
                    delete this.eventObjList[dataSource][key]
                }
            }
        }
    }

    clearCustomEventData(dataSource) {
        for (let key in this.eventRootDataList[dataSource]) {
            if (this.eventRootDataList[dataSource][key].custom) delete this.eventRootDataList[dataSource][key]
        }
        this.emit("eventTopicEventDataListChange")
    }

    removeEventObj() {
        for (let key in this.eventObjList) {
            for (let k in this.eventObjList[key]) {
                if (!this.pointConfig.pointShow || this.pointConfig.pointClass && this.pointConfig.pointClass !== '全部' && this.pointConfig.pointClass !== this.eventRootDataList[key][k].class || this.pointConfig.pointRank && this.pointConfig.pointRank !== 'all' && this.pointConfig.pointRank !== Number(this.eventRootDataList[key][k].rank)) {
                    if (this.eventObjList[key][k].remove) this.eventObjList[key][k].remove()
                    if(Array.isArray(this.eventObjList[key][k])){
                        let eventObjs = this.eventObjList[key][k];
                        Array.from(eventObjs).forEach(eventObj =>{
                            eventObj.remove();
                        })
                    }
                    delete this.eventObjList[key][k]
                }
            }
        }
    }

    showEventObj() {//是不是可以用changeEventDataList 来代替
        for (let key in this.eventRootDataList) {
            for (let k in this.eventRootDataList[key]) {
                const { plotCode, color } = this.getEventStyle(this.eventRootDataList[key][k]);
                this.addEventObjToMap(this.eventRootDataList[key][k],plotCode,color)
            }
            
        }
    }

    closePopupById(id, dataSource) {
        if (!id) return
        if(this.openSmallPopupMap.has(id.toString())) this.openSmallPopupMap.delete(id.toString());
        if(this.popupObjList[dataSource][id]) this.popupObjList[dataSource][id].remove();
        delete this.popupObjList[dataSource][id];
        if (this.eventRootDataList[dataSource][id]) {
            this.eventRootDataList[dataSource][id].boardType = null
            this.eventRootDataList[dataSource][id].noPopupMaxCountLimite = false
        }
        this.removeEventWaveById(id)
        this.emit("eventTopicEventDataListChange")
    }
     
    closePopupBySource(dataSource) {
        for (let key in this.popupObjList[dataSource]) {
            this.closePopupById(key,dataSource)
        }
        this.popupObjList[dataSource] = {};
    }

    closePopup() {
        for (let key in this.popupObjList) {
            for (let k in this.popupObjList[key]) {
                if (!this.popupConfig.popupShow || this.popupConfig.popupClass && this.popupConfig.popupClass !== '全部' && this.popupConfig.popupClass !== this.eventRootDataList[key][k].class || this.popupConfig.popupRank && this.popupConfig.popupRank !== 'all' && this.popupConfig.popupRank !== Number(this.eventRootDataList[key][k].rank)) {
                    this.closePopupById(k,key)
                }
                
            }
        }
    }

    showPopup() {//是不是可以用changeEventDataList 来代替
        for (let key in this.eventRootDataList) {
            for (let k in this.eventRootDataList[key]) {
                if(k==="forceUpdate")continue
                // const { plotCode, color } = this.getEventStyle(this.eventRootDataList[key][k]);
                this.addEventPopupToMap(this.eventRootDataList[key][k])//限制数量
            }
            
        }
    }

    removeEventWaveById(id) {
        if (!id || !this.eventWaveList[id])  return
        // 判断this.eventWavelits[id]对象是不是数组，如果是数组，就循环遍历删除，否则就只删除自己
        if(Array.isArray(this.eventWaveList[id])){
            let waveIds = this.eventWaveList[id];
            Array.from(waveIds).forEach(waveId =>{
                this.MS.combimethod.removeWaveById(waveId)
            })
        }else{
            this.MS.combimethod.removeWaveById(this.eventWaveList[id]);
        }
        delete this.eventWaveList[id]
    }

    removeEventWave() {
        for (let key in this.eventWaveList) {
            // 判断this.eventWavelits[id]对象是不是数组，如果是数组，就循环遍历删除，否则就只删除自己
            if(Array.isArray(this.eventWaveList[key])){
                let waveIds = this.eventWaveList[id];
                Array.from(waveIds).forEach(waveId =>{
                    this.MS.combimethod.removeWaveById(waveId)
                })
            }else{
                this.MS.combimethod.removeWaveById(this.eventWaveList[key]);
            }
        }
        this.eventWaveList = {}
    }

    closeBigPopup(dataSource,openSmallPopup = true) {
        if (dataSource && this.eventRootDataList[dataSource] && this.eventRootDataList[dataSource][this.bigPopupId] || !dataSource) {
            // if (this.bigPopupObj) this.bigPopupObj.remove()
            if (!dataSource) {
                for (let key in this.eventRootDataList) {
                    if(this.eventRootDataList[key][this.bigPopupId])this.eventRootDataList[key][this.bigPopupId].boardType = null
                }
            } else {
                if(this.bigPopupId)this.eventRootDataList[dataSource][this.bigPopupId].boardType = null
            }
            this.removeEventWaveById(this.bigPopupId)
            this.bigPopupId = null
            if(this.bigPopupObj){
                document.querySelector('.js-label-popup-big').remove()
                // 如果关闭的是大标题，就打开小标题
                let item = null;
                if(!dataSource){
                    for(let key in this.eventRootDataList){
                        if(this.eventRootDataList[key][this.bigPopupObj.id]){
                            item = this.eventRootDataList[key][this.bigPopupObj.id];
                            break
                        }
                    }
                }else{
                    item = this.eventRootDataList[dataSource][this.bigPopupObj.id];
                }
                this.bigPopupObj = null
                if(item && openSmallPopup){
                    this.addEventPopupToMap(item);
                    this.locate(item);
                } 
            } 
            let lines = document.getElementsByClassName('big-event-svg-line');
            Array.from(lines).forEach(line =>{
                line.remove();
            })
            
            this.emit("eventTopicEventDataListChange")
        }
    }
     
    getImg(country,type) {
        if (!country) return ""
        let itemSvg
        for(let i in PlotDict){
            if(PlotDict[i].name === country){
                itemSvg = PlotDict[i].html.replace('<%=width%>',type==='big'?50:25).replace('<%=height%>',type==='big'?33:18)
                break
            }
        }
        if (itemSvg) {
            return itemSvg
        } else {
            return ""
        } 
    }

    locate(item) {
        if (this.positionAutoFocus && !isNaN(item.location_longitude) && !isNaN(item.location_latitude)) {
            let lnglat;
            if(item.location_list && Array.isArray(item.location_list) && item.location_list.length > 0){
                lnglat = [item.location_list[0].longitude, item.location_list[0].latitude];
            }else{
                lnglat = [item.location_longitude,item.location_latitude];
            }
            this.M.flyTo({center: lnglat})
        }
    }

    async getNameById(id) {
        await this.initCompleted()
        let classRootItem = this.classRootTreeData.find(item => id === item.id);
        return classRootItem?classRootItem.name:"";
    }
    getSnapShoot(){
      //标绘显隐ids
      let treeNodeShowIds = this.DATAPASSAGE("plotManage","controls")?.treeNodeShowIds || [];

      //获取echat图标显示信息
      let screenChartItems = this.DATAPASSAGE("statisticalChartThemes","screenChartItems")
     
      //大标牌上图数据
      let bigPopupObj = this.bigPopupObj?.id ? this.eventDataList[this.bigPopupObj.id] :null
      //地图视觉中心
      let center = this.M.getCenter();

      //地图层级
      let currentZoom = this.M.getZoom().toFixed(2);      
      
      //获取小标牌 弹窗的top,left 位置  
      function getSmallPopupPosition (it){
        let dom = it.getOptions().popupDom;
        it.defaultData.left = dom?.offsetLeft;
        it.defaultData.top = dom?.offsetTop;
        it.defaultData.rotation = it.getOptions().rotation  
        return it.defaultData;
      }

      //小标牌上图数据
      let smallPopupObjList = []
      this.openSmallPopupMap.forEach((it,key)=>{
        it.defaultData = getSmallPopupPosition(it);
        smallPopupObjList.push(it.defaultData)
      })
      return {  
        treeNodeShowIds,
        screenChartItems,
        center,
        currentZoom,
        smallPopupObjList,
        bigPopupObj
      }
    }
    loadSnapShoot(data) {
      const {treeNodeShowIds = [],screenChartItems = [],center,currentZoom,smallPopupObjList = [],bigPopupObj = null} = data;

      if(treeNodeShowIds.length > 0){
        this.METHODPASSAGE("plotManage","changeTreeNodeShowIds",treeNodeShowIds);
        this.METHODPASSAGE("plotManage","refreshTreeDataPlot");
        this.METHODPASSAGE("plotManage:PMT","refreshTreeDataPlotsByBindInfo");
      }
      screenChartItems.length > 0 && this.METHODPASSAGE("statisticalChartThemes","refreshPlotByList",screenChartItems);
      
      //渲染大标牌  
      if(bigPopupObj){
        this.changeEventDataList([bigPopupObj],bigPopupObj.dataSource)
        if(this.bigPopupId !== data.id)  this.addEventBigPopupToMap(bigPopupObj,false)
      } 
      //渲染小标牌
      smallPopupObjList.forEach(it => {
        // this.changeEventDataList([it],it.dataSource)
        if (!this.popupObjList[it.dataSource] || !this.popupObjList[it.dataSource][it.id]) {
            this.addEventPopupToMap(it,false)
        }
      })

      this.openSmallPopupMap.forEach(it=>{
        this.calculateAngleAndLine(it)
      })

      
      //地图聚焦
      center && this.M.flyTo({
        center,
        zoom:currentZoom
      })
    }

    //更新连线  
    calculateAngleAndLine(item){
      let option = item.getOptions();
      let dom = option.popupDom;
      if(item.defaultData.left === dom.offsetLeft) return;
      option.rotation = item.defaultData.rotation;
      dom.style.left = item.defaultData.left+"px"
      dom.style.top = item.defaultData.top + "px"
      setTimeout(() => {
          item.calculateAngleAndLine();
      }, 100);
      requestAnimationFrame(() => {
          item.calculateAngleAndLine();
      })
    }
    clearFlashMapData(data){
      const {treeNodeShowIds = [],screenChartItems = [],center,currentZoom,smallPopupObjList = [],bigPopupObj = null} = data;
      //获取echat图标显示信息
      let currentScreenChartItems = this.DATAPASSAGE("statisticalChartThemes","screenChartItems")
      if(screenChartItems.length > 0){
          let screenChartItemsIds =  screenChartItems.map(it=>it.id)
          //获取剩余上图的echart
          let clearnItemArr = [];
          currentScreenChartItems.forEach(it=>{
              if(!screenChartItemsIds.includes(it.id)){
                clearnItemArr.push(it)
              }
          })
          this.METHODPASSAGE("statisticalChartThemes","refreshPlotByList",clearnItemArr);
      }

      //清除大标牌
      if(bigPopupObj){
        this.closeBigPopup(bigPopupObj.dataSource,false)
      }

      //清除小标牌
      smallPopupObjList.forEach(data=>{
        if (this.popupObjList[data.dataSource] && this.popupObjList[data.dataSource][data.id]) {
          this.closePopupById(data.id,data.dataSource)
        }
      })

      let treeDataMap = this.DATAPASSAGE("plotManage:PMT","treeDataMap")
      let biaohuidPids = treeDataMap['biaohuiid']?.children.map(it=>it.id) || [];
      let biaohuiIds = [];
      for( let key in treeDataMap){
          (biaohuidPids.includes(treeDataMap[key].id) || biaohuidPids.includes(treeDataMap[key].rootId)) && biaohuiIds.push(treeDataMap[key].id)
      }

      let closeArr = treeNodeShowIds.filter(it=>biaohuiIds.includes(it))
       //关闭快照标绘
      if(closeArr.length > 0){
        this.METHODPASSAGE("plotManage","changeTreeNodeShowIds",closeArr,false);
        this.METHODPASSAGE("plotManage","refreshTreeDataPlot");
        this.METHODPASSAGE("plotManage:PMT","refreshTreeDataPlotsByBindInfo");
      }
     
    }

}

export { eventTopic }