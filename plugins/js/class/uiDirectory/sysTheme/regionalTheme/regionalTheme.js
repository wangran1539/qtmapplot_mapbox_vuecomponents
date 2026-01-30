import { uiBase } from '@p/js/class/ui/ui.js'

class regionalTheme extends uiBase{
    constructor({ QP }){
        super({ QP })
        this.rtti = 'regionalTheme'
        this.emitConfig = {
            keyChange:'key',//发布订阅
        }
        this.areaMap = {}
        this.chartMap = {}
        this.chartType = {
            1:"饼图",
            2:"雷达图",
            3:"折线图",
            4:"柱状图"
        }
        this.popupChartMap = {}

    }

    // 添加区域面填色
    addAreaLayer({item,nameField}) {
        if(!item.color) return
        if(this.areaMap[item.id]){
            const itemLayerId = this.areaMap[item.id].layerId
            this.M.setPaintProperty(itemLayerId,'fill-color',item.color)
        }else{
            const itemLayerId = `itemAreaLayer${item.id}`
            this.M.addLayer({
                id:itemLayerId,
                type:'fill',
                "filter": [
                    'any',
                    ['in', 'name', item[nameField]],
                    ['in', 'name_short', item[nameField]]
                ],
                "source": "qworld_country",
                "source-layer": "anatpl",
                paint:{
                    'fill-color':item.color,
                    'fill-opacity':item.transparency||1
                }
            },'baseLayer')
            // this.M.moveLayer('baseLayer',itemLayerId)
            this.areaMap[item.id] = {
                layerId:itemLayerId
            }
        }
    }
    // 删除区域面填色
    removeAreaLayerById(id){
        if(this.areaMap[id]){
            const itemSourceId = this.areaMap[id].sourceId
            const itemLayerId = this.areaMap[id].layerId
            if(this.M.getLayer(itemLayerId))this.M.removeLayer(itemLayerId)
            if(this.M.getSource(itemSourceId))this.M.removeSource(itemSourceId)
            this.areaMap[id] = null
        }
    }
    // 删除全部区域面填色
    removeAreaLayer(){
        for(let i in this.areaMap){
            this.removeAreaLayer(i)
        }
    }

    addChart({ item, regionalTopicStyle, dataFieldsVOList, staticsChartData, layStyleMapClone, colorList, diffPx, nameField }) {
        let chartTemplate={
            plotType: "point",
            styles: [
              {
                "rtti": "QT2DStyleNode",
                "visible": true,
                "children": [
                  {
                    "rtti": "QTChartStyle",
                    "options":{},
                    "children": []
                  }
                ]
              },
            ],
            controlPoints: [120.22, 22.97],
            attributes: {},
            baseZoom: this.MS.getDrawPlotZoom()
        }
        if(this.chartMap[item.id]) return
        if(!item.location||!item.location.location ||!item.location.location.coordinates || !regionalTopicStyle.chartTemplate)return
        let labelData = []
        let valueData = []
        staticsChartData.forEach(item => {
            labelData.push(item.label)
            valueData.push(item.value)
        })
        const itemCoordinates = item.location.location.coordinates
        let itemChartOption = this.setDataToChartTemplate(regionalTopicStyle.chartTemplate, labelData, valueData, colorList,regionalTopicStyle,item[nameField])
        if (!itemChartOption) return
        itemChartOption["icon-alignment"]="viewport"
        itemChartOption["width"] = regionalTopicStyle.standardSizeWidth + diffPx
        itemChartOption["height"] = regionalTopicStyle.standardSizeHight + diffPx
        // itemChartOption["devicePixelRatio"] = 1
        // itemChartOption["scale"] = 1 / devicePixelRatio
        chartTemplate.styles[0].children[0].options = itemChartOption
        chartTemplate.controlPoints = itemCoordinates
        const chartObject = new QTMap.QTMapObject(this.MS, chartTemplate)
        this.chartMap[item.id] = chartObject
        chartObject.on("click", (e) => {
            // 当没有配置详情图表时，弹出默认图表
            dataFieldsVOList && dataFieldsVOList.length ?
            this.addSelectSetEventHandler(item.id,itemCoordinates,dataFieldsVOList,regionalTopicStyle,e,item[nameField], item):
            this.addDefaultSelectSetEventHandler(item.id,itemCoordinates,itemChartOption,regionalTopicStyle,e,item[nameField], item)
        })
        chartObject.addToMap()
    }

    setDataToChartTemplate(chartTemplate, labelData, valueData, colorList,regionalTopicStyle,areaName) {
        const chartType = chartTemplate ? this.chartType[chartTemplate.type] : '';
        let copyChartTemplate = chartTemplate ? JSON.parse(chartTemplate.contents) : '';
        if (!chartType || !copyChartTemplate) return
        copyChartTemplate["chart-data"].labels = labelData;
        copyChartTemplate["chart-data"].datasets[0].data = valueData
        if (regionalTopicStyle) {
            //显示数据项
            // 显示x轴标签与图表图例勾选框关联
            copyChartTemplate["chart-options"].scales && copyChartTemplate["chart-options"].scales[copyChartTemplate["chart-options"].indexAxis || "x"] ?
                copyChartTemplate["chart-options"].scales[copyChartTemplate["chart-options"].indexAxis || "x"].ticks ? copyChartTemplate["chart-options"].scales[copyChartTemplate["chart-options"].indexAxis || "x"].ticks.display = Boolean(regionalTopicStyle.showDataName) : copyChartTemplate["chart-options"].scales[copyChartTemplate["chart-options"].indexAxis || "x"].ticks = {display: Boolean(regionalTopicStyle.showDataName)}:""
            copyChartTemplate["chart-options"].scales && copyChartTemplate["chart-options"].scales.r && copyChartTemplate["chart-options"].scales.r.pointLabels ? copyChartTemplate["chart-options"].scales.r.pointLabels.display = Boolean(regionalTopicStyle.showDataName) : "";
            if (chartType === '饼图')  copyChartTemplate["chart-options"].plugins && copyChartTemplate["chart-options"].plugins.legend ? copyChartTemplate["chart-options"].plugins.legend.display = Boolean(regionalTopicStyle.showDataName) : "";
            //显示数据值
            copyChartTemplate["chart-options"].plugins && copyChartTemplate["chart-options"].plugins.datalabels ? copyChartTemplate["chart-options"].plugins.datalabels.display = Boolean(regionalTopicStyle.showDataValue) : "";
            //区域名称用title
            copyChartTemplate["chart-options"].plugins && copyChartTemplate["chart-options"].plugins.title ? copyChartTemplate["chart-options"].plugins.title.display = Boolean(regionalTopicStyle.showReginalName) : "";
            copyChartTemplate["chart-options"].plugins && copyChartTemplate["chart-options"].plugins.title ? copyChartTemplate["chart-options"].plugins.title.text = areaName : "";
            copyChartTemplate["chart-options"].plugins && copyChartTemplate["chart-options"].plugins.title && copyChartTemplate["chart-options"].plugins.title.font ? copyChartTemplate["chart-options"].plugins.title.font.size = regionalTopicStyle.fontSize || 0: "";
        }
        
        
        switch (chartType) {
            case '饼图':
                copyChartTemplate["chart-data"].datasets[0].backgroundColor=colorList
                break;
            case '雷达图':
                copyChartTemplate["chart-data"].datasets[0].borderColor = colorList[0]
                copyChartTemplate["chart-data"].datasets[0].backgroundColor=colorList[0]+'33'
                break;
            case '折线图':
                copyChartTemplate["chart-data"].datasets[0].borderColor = colorList[0]
                copyChartTemplate["chart-data"].datasets[0].backgroundColor=colorList[0]+'33'
                break;
            case '柱状图':
                copyChartTemplate["chart-data"].datasets[0].borderColor = colorList
                copyChartTemplate["chart-data"].datasets[0].backgroundColor=colorList
                break;
            default:
                console.warn(`意外类型${chartType}请及时处理`)
                break;
        } 
        return copyChartTemplate
    }

    addSelectSetEventHandler(id, lnglat, dataFieldsVOList, regionalTopicStyle, e,areaName, it) {
        if(this.popupChartMap[id]){
            this.popupChartMap[id].remove()
            this.popupChartMap[id] = null
            return
        }
        const center = this.calculatePopupCenter([e.boundarybox.max[0], lnglat[1]], regionalTopicStyle.floatingWidth)
        // const areaNameHtml = `<div class="regionalThemeItemPopupAreaName">中国</div>`//具体国家名称
        let itemPopupContent = `<div class="regionalThemesItemPopupWrapper"><div class="regionalThemesItemPopupContainer"><div class="regionalThemeItemPopupAreaName">${areaName}</div>`
        let popupChartInfoList = []
        dataFieldsVOList.forEach(item=>{
            if(Object.values(this.chartType).includes(item.echartType)){
                const itemPopupChartId = `regionalThemeItemPopupChart${id}${item.id}`
                itemPopupContent += `<canvas class="regionalThemeItemPopupChart" id="${itemPopupChartId}" height="${item.hights}"></canvas>`
                let popupChartItemData = {
                    id:itemPopupChartId,
                    chartTemplate:item.chartTemplate,
                    labelData:[],
                    valueData: [],
                    colorList:item.colorList
                }
                item.staticsData.forEach(ite => {
                    popupChartItemData.labelData.push(ite.label)
                    //popupChartItemData.valueData.push(ite.value)
                })
                const valueData = JSON.parse(item.dataFields)
                valueData?.forEach(i=>{
                    popupChartItemData.valueData.push(it[i])
                })
                popupChartInfoList.push(popupChartItemData)
            }
        })
        itemPopupContent+=`</div></div>`
        let afterAddToMap = () => {
            popupChartInfoList.forEach((item,index) => {
                let itemPopupChartOption = this.setDataToChartTemplate(item.chartTemplate, item.labelData, item.valueData, item.colorList)
                if (itemPopupChartOption) {
                    const ctx = document.getElementById(item.id)
                    if(ctx) new Chart(ctx, {
                        type: itemPopupChartOption["chart-type"],
                        data: itemPopupChartOption["chart-data"],
                        options: itemPopupChartOption["chart-options"],
                    })
                }
                
            })
        }
        let itemPopupChartTemplate = {
            plotType: "point",
            styles: [
                {
                    "rtti": "QT2DStyleNode",
                    "visible": true,
                    "children": [
                        {
                            "rtti": "QTDomStyle",
                            "options": {
                                "dom-content": itemPopupContent, // 在dom里面写好需要创建的图表canvas并设置id
                                "dom-style": {"width": `${regionalTopicStyle.floatingWidth}px`, "height": "auto"},
                                "dom-plugins": [{ afterAddToMap }],// 在style完成一些状态时触发的函数
                                "background-opacity":0,
                                "border-opacity":"0",
                                "padding-top":0,
                                "padding-bottom":0,
                                "padding-left":0,
                                "padding-right":0,
                            },
                            "children": []
                        }
                    ]
                },
            ],
            controlPoints: center,
            attributes: {},
            baseZoom: this.MS.getDrawPlotZoom()
        }
        const itemPopupChart = new QTMap.QTMapObject(this.MS,itemPopupChartTemplate);
        itemPopupChart.addToMap();
        this.popupChartMap[id] = itemPopupChart
    }

    // 默认图表弹窗，与地图展示图表一致
    addDefaultSelectSetEventHandler(id, lnglat, itemPopupChartOption, regionalTopicStyle, e, areaName, it) {
        if(this.popupChartMap[id]){
            this.popupChartMap[id].remove()
            this.popupChartMap[id] = null
            return
        }
        itemPopupChartOption = JSON.parse(JSON.stringify(itemPopupChartOption))
        if (itemPopupChartOption['chart-options'].scales?.y) {
            itemPopupChartOption['chart-options'].scales.y.display = true
            itemPopupChartOption['chart-options'].scales.y.grid.display = true
            itemPopupChartOption['chart-options'].scales.y.ticks.display = true
        }
        if (itemPopupChartOption['chart-options'].scales?.x) {
            itemPopupChartOption['chart-options'].scales.x.display = true
            itemPopupChartOption['chart-options'].scales.x.grid.display = true
            itemPopupChartOption['chart-options'].scales.x.ticks.display = true
        }
        if (itemPopupChartOption['chart-options'].plugins.datalabels) {
            itemPopupChartOption['chart-options'].plugins.datalabels.display = true

            // 饼图增加中文标签显示
            if (itemPopupChartOption['chart-type'] === "pie" || itemPopupChartOption['chart-type'] === "doughnut") {
                itemPopupChartOption['chart-options'].plugins.datalabels.formatter = (value, ctx) => {
                    return ctx.chart.data.labels[ctx.dataIndex] + ":" + value 
                }
            }

        }
        // if (itemPopupChartOption['chart-options'].plugins?.legend){
        //     itemPopupChartOption['chart-options'].plugins.legend.display=true
        // }
        // itemPopupChartOption['chart-options']?.plugins?.title && (itemPopupChartOption['chart-options'].plugins.title.display = true)
        // itemPopupChartOption['chart-options']?.plugins?.title && (itemPopupChartOption['chart-options'].plugins.title.text = areaName)
        // itemPopupChartOption['chart-options']?.plugins?.title?.font && (itemPopupChartOption['chart-options'].plugins.title.font.size = 12)
        
        const center = this.calculatePopupCenter([e.boundarybox.max[0], lnglat[1]], regionalTopicStyle.floatingWidth)
        let itemPopupContent = `<div class="regionalThemesItemPopupWrapper"><div class="regionalThemesItemPopupContainer"><div class="regionalThemeItemPopupAreaName">${areaName}</div>`

        const itemPopupChartId = `regionalThemeItemPopupChart${id}`
        itemPopupContent += `<canvas class="regionalThemeItemPopupChart" id="${itemPopupChartId}" height="300px"></canvas>`
        itemPopupContent += `</div></div>`
        
        let afterAddToMap = () => {
            const ctx = document.getElementById(itemPopupChartId)
            if (ctx) new Chart(ctx, {
                type: itemPopupChartOption["chart-type"],
                data: itemPopupChartOption["chart-data"],
                options: itemPopupChartOption["chart-options"],
            })
        }

        let itemPopupChartTemplate = {
            plotType: "point",
            styles: [
                {
                    "rtti": "QT2DStyleNode",
                    "visible": true,
                    "children": [
                        {
                            "rtti": "QTDomStyle",
                            "options": {
                                "dom-content": itemPopupContent, // 在dom里面写好需要创建的图表canvas并设置id
                                "dom-style": {"width": `300px`, "height": "auto"},
                                "dom-plugins": [{ afterAddToMap }],// 在style完成一些状态时触发的函数
                                "background-opacity":0,
                                "border-opacity":"0",
                                "padding-top":0,
                                "padding-bottom":0,
                                "padding-left":0,
                                "padding-right":0,
                            },
                            "children": []
                        }
                    ]
                },
            ],
            controlPoints: center,
            attributes: {},
            baseZoom: this.MS.getDrawPlotZoom()
        }
        const itemPopupChart = new QTMap.QTMapObject(this.MS,itemPopupChartTemplate);
        itemPopupChart.addToMap();
        this.popupChartMap[id] = itemPopupChart
    }
    calculatePopupCenter(lnglat, width) {
        let lnglatPx = this.M.project(lnglat)
        lnglatPx.x += width/2 + 10;
        let center = this.M.unproject([lnglatPx.x,lnglatPx.y])
        return [center.lng,center.lat] 
    }

    //删除chart图表
    removeChartById(id) {
        if(this.chartMap[id]){
            this.chartMap[id].remove()
            this.chartMap[id] = null
        }
    }

    removeChartPopupById(id) {
        if(this.popupChartMap[id]){
            this.popupChartMap[id].remove()
            this.popupChartMap[id] = null
        }
    }
}

export { regionalTheme }