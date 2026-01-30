import { parseTime } from '../utils'

export function setEWPosition(){
    map.setCenter([32.249917180902145, 48.41337376949562])
    map.setZoom(5.76)
}

export function addEWLayer() {
    removeEWLayer()
    if (!map.getSource("ewu")) {
        map.addSource("ewu",{
            "tiles": ["http://192.168.3.11:8080/gisserver/tmsserver/russian_ukraine_war_area/{z}/{x}/{y}"],
            "scheme":"tms",
            "type": "vector",
            "maxzoom": 17
        })
    }
    var ewLayerList = [
        {
            "id": "ewu_Assessed_Russian_Control",
            "type": "fill",
            "source": "ewu",
            "source-layer": "Assessed_Russian_Control",
            "minzoom": 0,
            "filter": [
                "in",
                "datetime",
                "2023-02-02"
            ],
            "layout": {
                "visibility": "visible"
            },
            "paint": {
                "fill-color": "rgb(244, 92, 72)",
                "fill-opacity": 0.4
            },
            "metadata": {},
            "order": 1
        },
        {
            "id": "ewu_Assessed_Russian_Advance",
            "type": "fill",
            "source": "ewu",
            "source-layer": "Assessed_Russian_Advance",
            "minzoom": 0,
            "filter": [
                "in",
                "datetime",
                "2023-02-02"
            ],
            "layout": {
                "visibility": "visible"
            },
            "paint": {
                "fill-color": "rgb(244, 92, 72)",
                "fill-opacity": 0.4
            },
            "metadata": {},
            "order": 1
        },
        {
            "id": "ewu_Claimed_Ukrainian_Counter",
            "type": "fill",
            "source": "ewu",
            "source-layer": "Claimed_Ukrainian_Counter",
            "minzoom": 0,
            "filter": [
                "in",
                "datetime",
                "2023-02-02"
            ],
            "layout": {
                "visibility": "visible"
            },
            "paint": {
                "fill-color": "rgb(71, 225, 255)",
                "fill-opacity": 0.4
            },
            "metadata": {},
            "order": 1
        },
        {
            "id": "ewu_Claimed_Russian_Territory",
            "type": "fill",
            "source": "ewu",
            "source-layer": "Claimed_Russian_Territory",
            "minzoom": 0,
            "filter": [
                "in",
                "datetime",
                "2023-02-02"
            ],
            "layout": {
                "visibility": "visible"
            },
            "paint": {
                "fill-color": "rgb(255, 216, 75)",
                "fill-opacity": 0.4
            },
            "metadata": {},
            "order": 1
        },
        {
            "id": "ewu_Russian_controlled_before_February_24_2022",
            "type": "fill",
            "source": "ewu",
            "source-layer": "Russian_controlled_before_February_24_2022",
            "minzoom": 0,
            "layout": {
                "visibility": "visible"
            },
            "paint": {
                "fill-color":  "#f73653",
                "fill-opacity": 0.4
            },
            "metadata": {},
            "order": 1
        },
        
        {
          "id": "ewu_Russian_controlled_before_February_24_2022_pattern",
          "type": "fill",
          "metadata": {},
          "source": "ewu",
          "source-layer": "Russian_controlled_before_February_24_2022",
          "layout": {"visibility": "visible"},
          "paint": {
            "fill-pattern": "military_red_hatch",
            "fill-color": "rgba(255, 0, 0, 1.0)",
            "fill-opacity": ["interpolate", ["linear"], ["zoom"], 6, 0.8, 13, 1]
          }
        },
        {
            "id": "Claimed_Russian_Territory_line",
            "type": "line",
            "source": "ewu",
            "source-layer": "Claimed_Russian_Territory",
            "minzoom": 0,
            "filter": [
                "in",
                "datetime",
                "2023-02-02"
            ],
            "layout": {
                "visibility": "visible"
            },
            "paint": {
                "line-color": "rgb(255,0,0)",
                "line-width":1.6,
                "line-dasharray": [
                    "step", [ "zoom" ],
                    [ "literal", [ 2, 2 ] ],
                    5,
                    [ "literal", [ 1, 1 ] ], 
                    7, 
                    [ "literal", [ 1.5, 1 ] ],
                    8, 
                    [ "literal", [ 2, 2 ] ]
                ],
                "line-opacity": 1
            },
            "metadata": {},
            "order": 1
        },
        {
            "id": "Assessed_Russian_Control_line",
            "type": "line",
            "source": "ewu",
            "source-layer": "Assessed_Russian_Control",
            "minzoom": 0,
            "filter": [
                "in",
                "datetime",
                "2023-02-02"
            ],
            "layout": {
                "visibility": "visible"
            },
            "paint": {
                "line-color": "rgb(255,0,0)",
                "line-width":1.6,
                "line-opacity": 1
            },
            "metadata": {},
            "order": 1
        },
        {
            "id": "Assessed_Russian_Advance_line",
            "type": "line",
            "source": "ewu",
            "source-layer": "Assessed_Russian_Advance",
            "minzoom": 0,
            "filter": [
                "in",
                "datetime",
                "2023-02-02"
            ],
            "layout": {
                "visibility": "visible"
            },
            "paint": {
                "line-color": "rgb(255,0,0)",
                "line-width":1.6,
                "line-dasharray": [
                    "step", [ "zoom" ],
                    [ "literal", [ 2, 2 ] ],
                    5, 
                    [ "literal", [ 1, 1 ] ], 
                    7,
                    [ "literal", [ 1.5, 1 ] ],
                    8, 
                    [ "literal", [ 2, 2 ] ]
                ],
                "line-opacity": 1
            },
            "metadata": {},
            "order": 1
        },
        {
            "id": "Claimed_Ukrainian_Counter_line",
            "type": "line",
            "source": "ewu",
            "source-layer": "Claimed_Ukrainian_Counter",
            "minzoom": 0,
            "filter": [
                "in",
                "datetime",
                "2023-02-02"
            ],
            "layout": {
                "visibility": "visible"
            },
            "paint": {
                "line-color": "rgb(53,126,235)",
                "line-width":1.6,
                 "line-dasharray": [
                    "step",
                    [ "zoom" ],
                    [ "literal", [ 2, 2 ] ],
                    5,
                    [ "literal", [ 1, 1 ] ],
                    7, 
                    [ "literal", [ 1.5, 1 ] ],
                    8,
                    [ "literal", [ 2, 2 ] ]
                ],
                "line-opacity": 1
            },
            "metadata": {},
            "order": 1
        },
        {
            "id": "Russian_controlled_before_February_24_2022_line",
            "type": "line",
            "source": "ewu",
            "source-layer": "Russian_controlled_before_February_24_2022",
            "minzoom": 0,
            "layout": {
                "visibility": "visible"
            },
            "paint": {
                "line-color": "rgb(0,0,0)",
                "line-width":1,
                "line-opacity": 1
            },
            "metadata": {},
            "order": 1
        }
    ]
    ewLayerList.forEach(item=>{
        map.addLayer(item,'baseLayer')
    })
}

export function removeEWLayer(){
    [
        "ewu_Assessed_Russian_Control",
        "ewu_Assessed_Russian_Advance",
        "ewu_Claimed_Ukrainian_Counter",
        "ewu_Claimed_Russian_Territory",
        "ewu_Russian_controlled_before_February_24_2022",
        "ewu_Russian_controlled_before_February_24_2022_pattern",
        "Claimed_Russian_Territory_line",
        "Assessed_Russian_Control_line",
        "Assessed_Russian_Advance_line",
        "Claimed_Ukrainian_Counter_line",
        "Russian_controlled_before_February_24_2022_line"
    ].forEach(function(value){
       if(map.getLayer(value)) map.removeLayer(value)
    })
}

// 2023-03-04
export function changeEWDate(date) {
    [
        "ewu_Assessed_Russian_Advance",
        "Assessed_Russian_Advance_line",
        "Claimed_Ukrainian_Counter_line",
        "ewu_Claimed_Ukrainian_Counter",
        "ewu_Claimed_Russian_Territory",
        "Claimed_Russian_Territory_line",
        "ewu_Assessed_Russian_Control",
        "Assessed_Russian_Control_line",
        'Russian_controlled_before_February_24_2022_line',
        'ewu_Russian_controlled_before_February_24_2022'
    ].forEach(function(value){
        map.setFilter(value, ['in', 'datetime', date])
    })
}


export class eventManager{
    constructor() {
        this.showPopFlag = "";
        // this.plotListObj = {};
        this.markerListObj = {}
        this.popListObj = {};
        this.eventList = {};
        this.eventRank1List = [];
    }
    init(data) {
        this.eventList={}
        setEWPosition()
        addEWLayer()
        let eventList=data.map(item=>{
            let timeParse=new Date(item.date.replace(/年|月/g,'-').replace("日",""))
            item.timeParse = parseTime(timeParse,'{y}-{m}-{d}')
            return item
        })
        eventList = eventList.sort((a,b)=>{
            return new Date(a.timeParse).getTime() - new Date(b.timeParse).getTime()
        }).filter(item => {
            let time=Number(new Date(item.timeParse).getTime()-1646611200000)
           return !isNaN(item.locationLatitude) && !isNaN(item.locationLongitude)&&time>=0
        })
        let eventRank1List=[]
        eventList.forEach((item,index) => {
            if(item.rank==="1"){
                item.startTime=index*100
                item.endTime=item.startTime+3000
                eventRank1List.push(item)
            }else{
                item.startTime=index*100
                item.endTime=item.startTime+100
            }
            this.eventList[index+1]=item
        });
        this.eventRank1List = eventRank1List;
        this.addHandlePopupClickListener()
    }
    setTime(e, callback) {
        var that=this
        let i = Math.ceil(Number(e) / 100);

        if (this.eventList[i]) {
            if(!this.showPopFlag ||this.showPopFlag!==this.eventList[i].id){
                changeEWDate(this.eventList[i].timeParse)
                diguiAdd(i, (ite,j) => {
                    callback(ite,j,'add')
                })
                this.addEventMarker(this.eventList[i],i)
                callback(this.eventList[i],i,'add')
                this.showPopFlag = this.eventList[i].id
                diguiRemove(i, (ite, j) => {
                    callback(ite,j,'remove')
                })
            }
        }
        for(let i=0;i<this.eventRank1List.length;i++){
            if(this.eventRank1List[i].startTime<=e && e<=this.eventRank1List[i].endTime){
                if(!this.popListObj["pop"+this.eventRank1List[i].id]) {
                    this.addEventPop(this.eventRank1List[i]) 
                }   
            } else {
                if(this.popListObj["pop"+this.eventRank1List[i].id]) {
                    this.closePopup(this.eventRank1List[i].id)
                }
            }
        } 

        function diguiAdd(k,callback) {
            if (k - 1 <= 0 || that.markerListObj[k - 1]) {
                return 
            } else {
                that.addEventMarker(that.eventList[k - 1], k - 1)
                callback(that.eventList[k - 1],k-1)
                diguiAdd(k-1,callback)
            }
        }

        function diguiRemove(k,callback) {
            if (that.markerListObj[k + 1]) {
                that.removeMarker(k + 1)
                callback(that.eventList[k + 1],k + 1)
                diguiRemove(k+1,callback)
            }else{
                return
            }
        }
        
    }
    addEventMarker(data, index) {
        if (this.markerListObj[index]) return

        if(isNaN(data.locationLatitude) ||isNaN(data.locationLongitude))return 
        let levelSize={
          "1":"30px",
          "2":"24px",
          "3":"18px",
          "4":"12px",
          "5":"6px",
        }
        var e1=document.createElement('div')
        e1.className="eventMarker"
        e1.style.backgroundImage=`url(./mapSDK/images/${data.type}.svg)`
        e1.style.height=levelSize[data.rank]
        e1.style.width=levelSize[data.rank]
        let marker = new mapboxgl.Marker(e1)
          .setLngLat([Number(data.locationLongitude), Number(data.locationLatitude)])
          .addTo(map);
        this.markerListObj[index] = marker; 
    }

    addEventPop(data) {
        if( this.popListObj["pop" + data.id] ) return
        if(isNaN(data.locationLatitude) ||isNaN(data.locationLongitude)) return
        let popupObject = new QTMap.QTPlotPopup(
          mapSDK,
          this.eventPopup(data)
        );
        popupObject.addToMap(popupObject);
        this.popListObj["pop" + data.id] = popupObject;
        //暂时取消波纹
        // let wavePoint= mapSDK.combimethod.playWaveByPosition([Number(data.locationLongitude), Number(data.locationLatitude)])
        // this.popListObj["wave" + data.id] = wavePoint; 
    }

    eventPopup(data) {
        data.img = this.getImg(data.country)
        let dom = document.createElement("div");
        dom.classList.add("js-label-popup");
        dom.innerHTML += `
            <div class="js-label-popup-main">
                <div class="js-label-popup-title" style='background:#fff;'>
                    <div class="js-label-popup-title-container">
                    ${data.img}
                    <div class="js-label-popup-title-text"> ${data.title}</div>
                    </div>

                    <div class="js-label-popup-title-title-btn">
                    <i class="js-label-popup-expand el-icon-arrow-up"></i>
                    <i class="js-label-popup-close el-icon-close" data-id="${data.id}"></i>
                    </div>
                </div>
                <div class="js-label-popup-detail">
                    ${data.text} 
                </div>
            </div>
        `;
        let popupObject = {
            id: data.id,
            coordinates: [Number(data.locationLongitude), Number(data.locationLatitude)],
            type: "geographical",
            popupDom: dom,
            lineType: "broken",
            connectionDomId: data.id + "alignPopup",
            lineLength: 100,
            rotation: -45,
            parallelLineLength: 0.1,
            linearGradient: ["#8b8b8b8e", "#222222"],
            visible: false,
        };
        return popupObject;
    }

    getImg(type) {
        
        if (!type) return ""
        let itemSvg
        for(let i in PlotDict){
            if(PlotDict[i].name === type){
                itemSvg = PlotDict[i].html.replace('<%=width%>',25).replace('<%=height%>',18)
                break
            }
        }
        if (itemSvg) {
            return itemSvg
        } else {
            return ""
        } 
    }

    /**
     * 广告牌详情的展开和收起
     * @param {HTMLElement} target 点击的html元素
     */
    expandPopup(target) {
        const detailElement = target.parentNode.parentNode.parentNode.querySelector('.js-label-popup-detail');
        if (detailElement.style.display === 'none' ||!detailElement.style.display) {
            detailElement.style.display = 'block';
            target.classList.remove('el-icon-arrow-up');
            target.classList.add('el-icon-arrow-down');
        } else {
            detailElement.style.display = 'none';
            target.classList.remove('el-icon-arrow-down');
            target.classList.add('el-icon-arrow-up')
        }
    }
    closePopup (id) {
        if(!id)return
        if(this.popListObj["pop" + id]) this.popListObj["pop" + id].remove();
        delete this.popListObj["pop" + id];
    }

    removeMarker(index) {
        if (this.markerListObj[index]) {
            this.markerListObj[index].remove()
            delete this.markerListObj[index]
        } 
    }

    /**
     * 广告牌的点击事件
     * @param {object} event 事件对象
    */
    handlePopupClick(event) {
        const target = event.target;
        // 如果点击的是下拉或收起
        if (target.classList.contains('js-label-popup-expand')) {
            this.expandPopup(target);
        }
        // 如果点击的是关闭
        if (target.classList.contains('js-label-popup-close')) {
            let id=target.dataset.id
            this.closePopup(id);
        }
    }

    addHandlePopupClickListener() {
        document.addEventListener('click', this.handlePopupClick.bind(this));
    }

    removeHandlePopupClickListener() {
        document.removeEventListener('click', this.handlePopupClick.bind(this));
    }

    removeAllObj() {
        for (let key in this.popListObj) {
            if (key.includes("wave")) {
                if (this.popListObj[key]) this.popListObj[key]()
            }else if (this.popListObj[key] && this.popListObj[key].remove) {
                this.popListObj[key].remove()
            }
        }
        this.popListObj = {}
        for (let key in this.markerListObj) {
            if (this.markerListObj[key] && this.markerListObj[key].remove) {
                this.markerListObj[key].remove()
            }
        }
        this.markerListObj={}
    }

    destroy() {
        this.removeAllObj()
        this.showPopFlag = "";
        this.eventList = [];
        this.eventRank1List = [];
        this.removeHandlePopupClickListener()
        removeEWLayer()
    }
}


export class byEventManager{
    

    constructor() {
        this.byLayerList = [
            {
            
                "id": "beiyue_country_1949",
              
                "layout": {
              
                  "visibility": "visible"
              
                },
                "filter":["in","name","美国","英国","法国","荷兰","比利时","卢森堡","加拿大","丹麦","挪威","冰岛","意大利","葡萄牙"],
                "paint": {
              
                      "fill-color":  "#0e1d3c",
              
                      "fill-opacity":1
              
                },
              
                "source": "qworld_country",
              
                "source-layer": "anatpl",
              
                "type": "fill"
              
            },
            {
            
            "id": "beiyue_country_1952",
            
            "layout": {
            
                "visibility": "visible"
            
            },
            "filter":["in","name","希腊","土耳其"],
            "paint": {
            
                    "fill-color":  "#0f327e",
            
                    "fill-opacity":1
            
            },
            
            "source": "qworld_country",
            
            "source-layer": "anatpl",
            
            "type": "fill"
            
            },
            {
            
            "id": "beiyue_country_1955",
            
            "layout": {
            
                "visibility": "visible"
            
            },
            "filter":["in","name","德国"],
            "paint": {
            
                    "fill-color":  "#72b5e2",
            
                    "fill-opacity":1
            
            },
            
            "source": "qworld_country",
            
            "source-layer": "anatpl",
            
            "type": "fill"
            
            },
            {
            
            "id": "beiyue_country_1982",
            
            "layout": {
            
                "visibility": "visible"
            
            },
            "filter":["in","name","西班牙"],
            "paint": {
            
                    "fill-color":  "#0c81aa",
            
                    "fill-opacity":1
            
            },
            
            "source": "qworld_country",
            
            "source-layer": "anatpl",
            
            "type": "fill"
            
            },
            {
            
            "id": "beiyue_country_1999",
            
            "layout": {
            
                "visibility": "visible"
            
            },
            "filter":["in","name","波兰","匈牙利","捷克"],
            "paint": {
            
                    "fill-color":  "#069550",
            
                    "fill-opacity":1
            
            },
            
            "source": "qworld_country",
            
            "source-layer": "anatpl",
            
            "type": "fill"
            
            },
            {
            
            "id": "beiyue_country_2004",
            
            "layout": {
            
                "visibility": "visible"
            
            },
            "filter":["in","name","爱沙尼亚","拉脱维亚","立陶宛","斯洛伐克","斯洛文尼亚","罗马尼亚","保加利亚"],
            "paint": {
            
                    "fill-color":  "#a2ecbc",
            
                    "fill-opacity":1
            
            },
            
            "source": "qworld_country",
            
            "source-layer": "anatpl",
            
            "type": "fill"
            
            },
            {
            
            "id": "beiyue_country_2009",
            
            "layout": {
            
                "visibility": "visible"
            
            },
            "filter":["in","name","克罗地亚","阿尔巴尼亚"],
            "paint": {
            
                    "fill-color":  "#9b9f03",
            
                    "fill-opacity":1
            
            },
            
            "source": "qworld_country",
            
            "source-layer": "anatpl",
            
            "type": "fill"
            
            },
            {
            
            "id": "beiyue_country_2017",
            
            "layout": {
            
                "visibility": "visible"
            
            },
            "filter":["in","name","黑山共和国"],
            "paint": {
            
                    "fill-color":  "#ff9c3b",
            
                    "fill-opacity":1
            
            },
            
            "source": "qworld_country",
            
            "source-layer": "anatpl",
            
            "type": "fill"
            
            },
            {
            
            "id": "beiyue_country_2020",
            
            "layout": {
            
                "visibility": "visible"
            
            },
            "filter":["in","name","前南马其顿"],
            "paint": {
            
                    "fill-color":  "#fffd2f",
            
                    "fill-opacity":1
            
            },
            
            "source": "qworld_country",
            
            "source-layer": "anatpl",
            
            "type": "fill"
            
            },
            {
            
            "id": "beiyue_country_2023",
            
            "layout": {
            
                "visibility": "visible"
            
            },
            "filter":["in","name","芬兰"],
            "paint": {
            
                    "fill-color":  "#6d5fee",
            
                    "fill-opacity":1
            
            },
            
            "source": "qworld_country",
            
            "source-layer": "anatpl",
            
            "type": "fill"
            
            },
            {
            
            "id": "russia_country",
            
            "layout": {
            
                "visibility": "visible"
            
            },
            "filter":["in","name","俄罗斯联邦"],
            "paint": {
            
                    "fill-color":  "#db787d",
            
                    "fill-opacity":1
            
            },
            
            "source": "qworld_country",
            
            "source-layer": "anatpl",
            
            "type": "fill"
            
            },
            {
            
            "id": "russia_country_friend",
            
            "layout": {
            
                "visibility": "visible"
            
            },
            "filter":["in","name","白俄罗斯","哈萨克斯坦","叙利亚","塞尔维亚","塔吉克斯坦","吉尔吉斯斯坦","朝鲜","古巴","委内瑞拉","伊朗"],
            "paint": {
            
                    "fill-color":  "#f0999e",
            
                    "fill-opacity":1
            
            },
            
            "source": "qworld_country",
            
            "source-layer": "anatpl",
            
            "type": "fill"
            
            },
        ]
    }

    addBYLayer() {
        this.removeBYLayer()
        this.byLayerList.forEach(item=>{
            map.addLayer(item,'light_row_boundary_line')
        })
    }

    removeBYLayer(){
        this.byLayerList.forEach(function(item){
           if(map.getLayer(item.id)) map.removeLayer(item.id)
        })
    }

    changeBYYear(year) {
        let byYearList = [
            1949,1952,1955,1982,1999,2004,2009,2017,2020,2023
        ]
        let byYearLayerIdList=[]
        byYearList.map(value => {
            if (value <= year) {
                byYearLayerIdList.push("beiyue_country_"+value)
            }
        })
        
        this.byLayerList.forEach(function(item){
            let visible = byYearLayerIdList.includes(item.id) ? 'visible':'none'
            map.setLayoutProperty(item.id,"visibility",visible)
        })
    }

    setTime(e) {
        let year = Math.floor(e / 3000) + 1949;
        this.changeBYYear(year)
    }
}





