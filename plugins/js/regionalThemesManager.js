// import muban from './muban'
import { sdkLoaded } from '../utils'

class regionalThemesManager{
    constructor(){
        this.areaMap = {}
        this.chartMap = {}
        this.chartObjMap={}
        this.chartZoomConfigMap = {}
        this.chartPopupMap = {}
        this.chartTemplateMap = {}
        this.chartSimpleTemplateMap = {}
        this.chartTemplateTypeMap = {}
        this.chartType = {
            1:"饼图",
            2:"雷达图",
            3:"折线图",
            4:"柱状图"
        }
    }
    initZoomendEvent(){
        sdkLoaded(()=>{
            map.on('zoomend',e=>{
                this.zoomendHandle()
            })
        })
    }
    zoomendHandle() {
        for (let i in this.chartMap) {
            if(!this.chartMap[i])continue
            const nowZoom = map.getZoom()
            const itemZoomConfig = this.chartZoomConfigMap[i]
            for(let j=0;j<itemZoomConfig.length;j++){
                if(nowZoom >= itemZoomConfig[j].startValue && nowZoom < itemZoomConfig[j].endValue){
                    const findZoomConfig = itemZoomConfig[j].levelObj[this.chartMap[i].itemInfo.show_grede]
                    const chartDom = this.chartMap[i]._content.getElementsByClassName('regionalThemesChartItem')[0]
                    const areaDom = this.chartMap[i]._content.getElementsByClassName('regionalThemesItemAreaInfo')[0]
                    if(findZoomConfig){
                        const findZoomConfigTemp = findZoomConfig[0]
                        if(findZoomConfigTemp.showAreaName){
                            areaDom.style.opacity = 1
                            this.filterChartText(i,"normal")
                        }else{
                            areaDom.style.opacity = 0
                            this.filterChartText(i,"simple")
                        }
                        if(findZoomConfigTemp.showStatisticChart){
                            chartDom.style.opacity = 1
                        }else{
                            chartDom.style.opacity = 0
                            areaDom.style.opacity = 0
                        }
                    }else{
                        // 全部隐藏
                        chartDom.style.opacity = 0
                        areaDom.style.opacity = 0
                    }
                    break;
                }
            }
        }
    }
    addSelectSetEventHandler(id,lnglat,dataFieldsVOList,regionalTopicStyle){
        if(this.chartPopupMap[id]){
            this.chartPopupMap[id].remove()
            this.chartPopupMap[id] = null
            return
        }
        // 在此处处理点击标号后面的问题
        var itemPopup = new mapboxgl.Popup({
            closeButton:false,
            closeOnClick:false,
            className:'regionalThemesItemPopupMapboxgl',
            maxWidth:'unset',
            anchor:'left'
        })
        const areaNameHtml = `
            <div class="regionalThemesItemPopupcountry">
                中国
            </div>
        `
        const titleHtml = `
            <div class="regionalThemesItemPopupTitle">
                类型总图
            </div>
        `
        const miniTitleHtml = `
            <div class="regionalThemesItemPopupTitle regionalThemesItemPopupTitleMin">
                <div class="regionalThemesItemPopupTitleMinContent">
                    类型总图
                </div>
            </div>
        `
        let itemPopupContent = ``
        let chartInfoList = []
        dataFieldsVOList.forEach(item=>{
            if(Object.values(this.chartType).includes(item.echartType)){
                const itemChartId = `regionalThemesItemPopupChart${id}${item.id}`
                itemPopupContent += `
                    <div class="regionalThemesItemPopupChart" id="${itemChartId}" style="height:${item.hights}px;">
                    </div>
                `
                let chartItemData = {
                    id:itemChartId,
                    chartTemplate:item.chartTemplate,
                    labelData:[],
                    valueData: [],
                    colorList:item.colorList
                }
                item.staticsData.forEach(ite => {
                    chartItemData.labelData.push(ite.label)
                    chartItemData.valueData.push(ite.value)
                })
                chartInfoList.push(chartItemData)
            }
        })
        itemPopup.setHTML(`
            <div class="regionalThemesItemPopupWrapper" style="width:${regionalTopicStyle.floatingWidth}px;">
                <div class="regionalThemesItemPopupContainer">
                    ${areaNameHtml}
                    ${itemPopupContent}
                </div>
            </div>
        `)
        itemPopup.setLngLat(lnglat)
        itemPopup.addTo(map)
        chartInfoList.forEach(item => {
            const itemChartTemplate = this.setDataToChartTemplate(item.chartTemplate, item.labelData, item.valueData, item.colorList)
            if (itemChartTemplate) {
                const itemChartDom = document.getElementById(item.id)
                const itemChart = echarts.init(itemChartDom)
                itemChart.setOption(itemChartTemplate)  
            }
        })
        this.chartPopupMap[id] = itemPopup
    }
    // 删除所有弹框
    removeChartPopupMap(){
        for(let i in this.chartPopupMap){
            this.removeChartPopup(i)
        }
    }
    // 按id删除单个弹框
    removeChartPopup(id){
        if(this.chartPopupMap[id]){
            this.chartPopupMap[id].remove()
            this.chartPopupMap[id] = null
        }
    }
    // 添加区域面填色
    addAreaLayer({item,nameField}) {
        if(!item.color) return
        if(this.areaMap[item.id]){
            const itemLayerId = this.areaMap[item.id].layerId
            map.setPaintProperty(itemLayerId,'fill-color',item.color)
        }else{
            const itemLayerId = `itemAreaLayer${item.id}`
            map.addLayer({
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
            map.moveLayer('baseLayer',itemLayerId)
            this.areaMap[item.id] = {
                layerId:itemLayerId
            }
        }
    }
    // 删除区域面填色
    removeAreaLayer(id){
        if(this.areaMap[id]){
            const itemSourceId = this.areaMap[id].sourceId
            const itemLayerId = this.areaMap[id].layerId
            if(map.getLayer(itemLayerId))map.removeLayer(itemLayerId)
            if(map.getSource(itemSourceId))map.removeSource(itemSourceId)
            this.areaMap[id] = null
        }
    }
    setDataToChartTemplate(chartTemplate, labelData, valueData, colorList) {
        const chartType = chartTemplate ? this.chartType[chartTemplate.type]:''
        let copyChartTemplate = chartTemplate ? JSON.parse(chartTemplate.contents) : '';
        // let copyChartTemplate = muban[chartType];
        if(!chartType || !copyChartTemplate) return
        switch (chartType) {
            case '饼图':
                let seriesData = []
                labelData.forEach((item,index)=>{
                    seriesData.push({
                        "value": valueData[index],
                        "name": item
                    })
                })
                copyChartTemplate.series[0].data = seriesData
                let colorStyle = function (colors) {
                    var colorItemList = colorList;
                    return colorItemList[colors.dataIndex]
                }
                copyChartTemplate.series[0].itemStyle?copyChartTemplate.series[0].itemStyle.color = colorStyle:(copyChartTemplate.series[0].itemStyle={},copyChartTemplate.series[0].itemStyle.color = colorStyle)
                break;
            case '雷达图':
                let valueTotal = 0
                valueData.forEach(v=> valueTotal += v)
                copyChartTemplate.radar.indicator = labelData.map(v=>{ return { name: v, max: valueTotal } })
                copyChartTemplate.series[0].data[0].value = valueData
                let lineStyle = {
                    color: colorList[0],
                }
                copyChartTemplate.series[0].lineStyle=lineStyle
                break;
            case '折线图':
                copyChartTemplate.series[0].data = valueData
                copyChartTemplate.xAxis.data = labelData
                let lineStyle1 = {
                    color: colorList[0],
                }
                let itemStyle1 = {
                    color: colorList[0],
                }
                copyChartTemplate.series[0].lineStyle = lineStyle1
                copyChartTemplate.series[0].itemStyle = itemStyle1
                let areaStyle1 = {
                    "opacity": 0.8,
                    "color": {
                        "colorStops": [
                            {
                                "offset": 0,
                                "color": colorList[0]
                            },
                            {
                                "offset": 1,
                                "color": colorList[0]
                            }
                        ],
                    }
                }
                copyChartTemplate.series[0].areaStyle = areaStyle1
                break;
            case '柱状图':
                copyChartTemplate.series[0].data = valueData
                copyChartTemplate.xAxis.data = labelData
                let colorStyle1 = function (colors) {
                    var colorItemList = colorList;
                    return colorItemList[colors.dataIndex]
                }
                copyChartTemplate.series[0].itemStyle?copyChartTemplate.series[0].itemStyle.color = colorStyle1:(copyChartTemplate.series[0].itemStyle={},copyChartTemplate.series[0].itemStyle.color = colorStyle1)
                break;
            default:
                console.warn(`意外类型${chartType}请及时处理`)
                break;
        } 
        return copyChartTemplate
    }
    filterChartText(id, type) {
        if (!this.chartTemplateMap[id]) return
        if (type === "simple" && (this.chartTemplateTypeMap[id] === "normal" || !this.chartTemplateTypeMap[id])) {
            this.chartTemplateTypeMap[id] = "simple"
            if (!this.chartSimpleTemplateMap[id]) {
                let simpleTemplate = JSON.parse(JSON.stringify(this.chartTemplateMap[id]))
                if (simpleTemplate) {
                    if (simpleTemplate.title) { simpleTemplate.title.show = false }
                    if (simpleTemplate.legend) { simpleTemplate.legend.show = false }
                    if (simpleTemplate.series[0].emphasis && simpleTemplate.series[0].emphasis.label) {
                        simpleTemplate.series[0].emphasis.label.show = false
                    }
                }
                this.chartSimpleTemplateMap[id] = simpleTemplate
            } 
            this.chartObjMap[id].setOption(this.chartSimpleTemplateMap[id],true)
        } else if (type === "normal" && (this.chartTemplateTypeMap[id] === "simple" || !this.chartTemplateTypeMap[id])) {
            this.chartTemplateTypeMap[id] = "normal"
            this.chartObjMap[id].setOption(this.chartTemplateMap[id],true)
        }   
    }
    addChart({ item, regionalTopicStyle, dataFieldsVOList, staticsChartData, layStyleMapClone, colorList, diffPx, nameField }) {
        if(this.chartMap[item.id]) return
        if(!item.location||!item.location.location ||!item.location.location.coordinates || !regionalTopicStyle.chartTemplate)return
        let labelData = []
        let valueData = []
        staticsChartData.forEach(item => {
            labelData.push(item.label)
            valueData.push(item.value)
        })
        const itemCoordinates = item.location.location.coordinates
        const itemChartTemplate = this.setDataToChartTemplate(regionalTopicStyle.chartTemplate, labelData, valueData, colorList)
        this.chartTemplateMap[item.id]=itemChartTemplate
        if(!itemChartTemplate) return
        var itemPopup = new mapboxgl.Popup({
            closeButton:false,
            closeOnClick:false,
            className:'regionalThemesItemPopupMapboxgl',
            maxWidth: 'unset',
            anchor:'center'
        })
        let itemSvg = ''
        const itemCountry = item[nameField]
        for(let i in PlotDict){
            if (PlotDict[i].name === itemCountry) {
                const verCode = PlotDict[i].ver + ":" + PlotDict[i].code
                itemSvg = mapSDK.getDataFromPlotDict(verCode).html.replace('<%=width%>',30).replace('<%=height%>',30)
            }
        }
        const itemChartContainerId = `regionalThemesItemChartContainer${item.id}`
        itemPopup.setHTML(`
            <div class="regionalThemesChartItemWrapper">
                <div class="regionalThemesChartItem" id="${itemChartContainerId}" style="width:${regionalTopicStyle.standardSizeWidth + diffPx}px;height:${regionalTopicStyle.standardSizeHight + diffPx}px;">
                    
                </div>
                <div class="regionalThemesItemAreaInfo" >
                    ${itemSvg}
                    ${itemCountry}
                </div>
            </div>
            
        `)
        itemPopup.setLngLat(itemCoordinates)
        itemPopup.addTo(map)
        const itemChartDom = document.getElementById(itemChartContainerId)
        const itemChart = echarts.init(itemChartDom)
        itemChart.setOption(itemChartTemplate)
        this.chartObjMap[item.id]=itemChart

        itemPopup._content.addEventListener('click',e=>{
            this.addSelectSetEventHandler(item.id,itemCoordinates,dataFieldsVOList,regionalTopicStyle)
        })
        itemPopup.itemInfo = item

        this.chartMap[item.id] = itemPopup
        this.chartZoomConfigMap[item.id] = layStyleMapClone

        this.zoomendHandle()
    }
    //删除chart图表
    removeChart(id) {
        if(this.chartObjMap[id]){
            this.chartObjMap[id].dispose()
            this.chartObjMap[id] = null
        }
        if(this.chartMap[id]){
            this.chartMap[id].remove()
            this.chartMap[id] = null
        }
    }
    // 删除全部
    remove(){
        for(let i in this.areaMap){
            this.removeAreaLayer(i)
        }
    }

}

export default regionalThemesManager