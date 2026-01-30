import { uiBase } from '@p/js/class/ui/ui.js'
import { statisticalChartThemesApi } from './api'
import { statisticalChartThemesData } from './data'
import { chartTypes,chartAttributes } from '@pd/sysTheme/qtStatisticalChartThemes/js/chartEnum.js'


class statisticalChartThemes extends uiBase {
    constructor({ QP }) {
        super({ QP })
        this.rtti = 'statisticalChartThemes'
        this.emitConfig = {
            statisticalChartThemesTreeDataChange: 'treeData:D',
            statisticalChartThemesStatisticalDataChange: 'statisticalDataMap:D',  
            statisticalChartThemesEditingStatisticalDataChange: 'editingStatisticalData:D',  
            statisticalChartThemesChartDataChange: 'chartDataMap:D',  
            statisticalChartThemesScreenChartItemsChange: 'screenChartItems',  
            statisticalChartThemesThemeDataChange: 'themeDataMap:D',  //主题Map 更改
            statisticalChartHideChange: 'hidingChartItem',
            statisticalChartThemesSocketMsgIdChange:"socketMsgId:D"
        }

        this.H = new statisticalChartThemesApi({ QP, parent: this })
        this.D = new statisticalChartThemesData({ QP, parent: this })
        this.screenChartItems=[]
        this.hidingChartItem={}
    }

    refreshPlotByList(list) {
        this.D.refreshSocketList(list)
        this.screenChartItems = list ? list : [];
        this.emit("statisticalChartThemesScreenChartItemsChange")
    }

    getNameById(id) {
       return  this.D.chartDataMap[id] && this.D.chartDataMap[id].name || ""
    }

    mapChartAttributes(chart_type) {
        let attributeList = []
        for (let key in chartAttributes[chart_type]) {
            attributeList.push(...chartAttributes[chart_type][key])
        }
        return attributeList
       
    }

    setOption(data, option, attributeList) {
        if(!attributeList)attributeList=this.mapChartAttributes(data.chart_type)
        attributeList.forEach(a=>{
            if(![null,undefined,''].includes(data[a.code])){
                let optionCopy = option
                if(!a.inSeries){
                    if(a.optionPosition){
                        const [op1,op2] = a.optionPosition.split('.')
                        if(op1)optionCopy = optionCopy[op1]
                        if (op2) optionCopy = optionCopy[op2]
                        setData(optionCopy,a.code,a.optionCode,data)
                    } else if (a.optionCode) {
                        setData(optionCopy,a.code,a.optionCode,data)
                    } 
                }else{
                    optionCopy.series.forEach(s=>{
                        if (a.optionPosition) {
                            setData(s[a.optionPosition],a.code,a.optionCode,data)
                        } else {
                            setData(s,a.code,a.optionCode,data)
                        } 
                    })
                }
            }
        })
        function setData(oc, code, optionCode, data) {
            if (optionCode === 'show') {
                oc[optionCode]=Boolean(data[code])
            } else if (code === 'axis_line_color') {
                oc.xAxis.axisLine.lineStyle.color = data[code]
                oc.yAxis.axisLine.lineStyle.color = data[code]
            } else if (code === 'axis_line_width') {
                oc.xAxis.axisLine.lineStyle.width = data[code]
                oc.yAxis.axisLine.lineStyle.width = data[code]
            } else if (code === 'axis_line_width') {
                oc.xAxis.axisLabel.color = data[code]
                oc.yAxis.axisLabel.color = data[code]
            }else if (code === 'axis_label_font_size') {
                oc.xAxis.axisLabel.fontSize = data[code]
                oc.yAxis.axisLabel.fontSize = data[code]
            } else if (code === 'tooltip_background_color' || code === 'tooltip_background_opacity') {
                oc[optionCode]= (data.tooltip_background_color || "#000000") + Math.round((data.tooltip_background_opacity || 0) * 255).toString(16).padStart(2, "0")
            } else if (code === 'bar_border_radius') {
                oc[optionCode]=[data.bar_border_radius || 0, data.bar_border_radius || 0, 0, 0]
            } else if (code === 'radar_indicator_max') {
                for (let item of oc) {
                    item[optionCode] = data[code]
               }
            } else if (code === 'symbol_size_max' || code === 'symbol_size_min') {
                oc[optionCode] = function (val) {
                    return val[2]*(data.symbol_size_max - data.symbol_size_min)+data.symbol_size_min
                }
            }else {
                oc[optionCode]=data[code]
            }
        }
    }

    async setOptionData(option, chartData) {
        let statisticalData = await this.D.getSheetDataItemListById(chartData);
        const { labels, data } = this.getSelectedData(chartData, statisticalData);
        const chartType =chartTypes[chartData.chart_type.slice(0, 3)].type ;
        option.series = [];
        if (chartType === 'pie') {
            option.series.push({
                type: chartType,
                label: {},
                labelLine: {},
                itemStyle: {},
                data: data.map(item => {
                    return {name:item[0],value:item[1]}
                }),
            })
        } else if (chartType === 'radar') {
             option.series.push({
                type: chartType,
                label: {},
                areaStyle:{},
                data: data.map(item => {
                    const name=item.shift()
                    return {name,value:item}
                }),
             })
            option.radar.indicator = labels.map(item => { return {name:item} })
        } else if (chartType === 'scatter') {
            let valueList = []
            for (let i = 0; i < data[0].length; i++){
                if (i !== 0) {
                    let l=[]
                    for (let j = 0; j < data.length; j++){
                        l[j]=data[j][i]
                    }
                    valueList.push(l)
                }
            }
            option.series.push({
               type: chartType,
               label: {},
               data: valueList,
            })
            // option.xAxis.data = labels;
       } else {
            for (let item of data) {
                if (chartType === 'bar') {
                    const seriesName=item.shift()
                    option.series.push({
                        name:seriesName,
                        type: chartType,
                        label: {},
                        labelLine: {},
                        itemStyle: {},
                        data: item,
                    })
                    option.xAxis.data = labels;
                } else if (chartType === 'line') {
                    const seriesName=item.shift()
                    option.series.push({
                        name:seriesName,
                        type: chartType,
                        label: {},
                        labelLine: {},
                        itemStyle: {},
                        lineStyle: {},
                        data: item,
                    })
                    option.xAxis.data = labels;
                } else if (chartType === 'tbar') {
                    const seriesName=item.shift()
                    option.series.push({
                        name:seriesName,
                        type: 'bar',
                        label: {},
                        labelLine: {},
                        itemStyle: {},
                        data: item,
                    })
                    option.yAxis.data = labels;
                }
            }
        } 
    }

    async setTableData(chartData) {
        let statisticalData = await this.D.getSheetDataItemListById(chartData);
        const { labels, data } = this.getSelectedData(chartData, statisticalData,true);
        return {headList:labels,tableData:data}
    }

    getSelectedData(chartData, statisticalData, notShiftLabels) {
        var that = this;
        let labels = [],data = []
        if(!chartData || !statisticalData) return  {labels,data}
        if (!chartData.data_column_indexs || !chartData.data_column_indexs.some(item=>!!item)) {
            labels = this.U.jps(statisticalData.field_relation);
            if(!notShiftLabels)labels.shift()
        } else {
            for (let i = 0; i < chartData.data_column_indexs.length;i++) {
                if ((chartData.data_column_indexs[i] || (i===0 && notShiftLabels)) && statisticalData.field_relation[i]) {
                  labels.push(statisticalData.field_relation[i]) 
                }
            }
        }
        if (!chartData.data_row_indexs || !chartData.data_row_indexs.some(item=>!!item)) {
            data = statisticalData.data.reduce((pre, cur) => {
                let valueList=dealDataItem(cur.data_item,chartData.data_column_indexs)
                pre.push(valueList)
                return pre
            },[])
        } else {
            for (let i = 0; i < chartData.data_row_indexs.length;i++) {
                if (chartData.data_row_indexs[i]) {
                  if(statisticalData.data[i]){
                    let valueList = dealDataItem(statisticalData.data[i].data_item,chartData.data_column_indexs)
                    data.push( valueList) 
                  }
                }
            }
        } 
        function dealDataItem(data_item,data_column_indexs){
            let dataItem = that.U.jps(data_item);
            let valueList = []
            if (data_column_indexs && data_column_indexs.some(item => !!item)) {
                for (let c = 0; c < data_column_indexs.length;c++) {
                    if (data_column_indexs[c] || c===0) {
                        valueList.push(dataItem[c])
                    }
                }
            } else {
                valueList = dataItem
            }
            return valueList
        }
        return {labels,data}
    }
   
}

export { statisticalChartThemes }