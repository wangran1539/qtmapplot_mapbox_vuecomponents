import { uiBase } from '@p/js/class/ui/ui.js'

class statisticalChartThemesData extends uiBase{
    constructor({ QP, parent }){
        super({ QP })
        this.P = parent
        this.rtti = 'statisticalChartThemesData'

        this.classifyDataMap = {}
        this.chartDataMap = {}
        this.themeDataMap = {}
        this.statisticalDataMap = {};
        this.statisticalSheetMap = {}
        this.editingStatisticalData = {};
        this.treeData = [
            { name: "我的图表", children: [] },
            { name: "共享图表", children:[]},
        ]

        this.socketList = {}
        this.socketChartsMap = {}
        this.socketMsgId = null
        this.httpConfig = null
        this.init()

    }
    setNullValue(data) {
        for (let i in data) {
            if (!data[i]) {
                data[i] = null
            } 
        }
    }
    init() {
        this.chartDataMap = {}
        this.classifyDataMap = {}
        Promise.all([this.JU.statisticalChart.chartList(), this.JU.statisticalChart.themeList()]).then(resList => {
            if (resList[0].data.result.records) resList[0].data.result.records.forEach(item => {
                if (!item.pid || item.pid === "0") {
                    this.classifyDataMap[item.id] = item
                } else {
                    this.setNullValue(item)
                    item.data_row_indexs = JSON.parse(item.data_row_indexs ? item.data_row_indexs : '[]')
                    item.data_column_indexs = JSON.parse(item.data_column_indexs?item.data_column_indexs:'[]')
                    this.chartDataMap[item.id] = item
                }
            })
            this.P.emit("statisticalChartThemesChartDataChange")
            this.listToTree()
            if (resList[1].data.result.records) {
                let themeDataList = resList[1].data.result.records;
                this.themeDataMap = themeDataList.reduce((pre, cur) => {
                    cur.color_list=JSON.parse(cur.color_list)
                    pre[cur.id] = cur;
                    return pre
                }, {})
                this.P.emit("statisticalChartThemesThemeDataChange")
            }
        })
    }

    refreshSocketList(list) {
        for (const key in this.socketList) {
            if (!list.find(l => l.bind_id === key)) {
                this.disConnectSocket(key)
            }
        }
        for (let i = 0; i < list.length; i++) {
            const element = list[i];
            const chartData = this.chartDataMap[element.bind_id]
            if (chartData && chartData.websocket && !this.socketList[element.bind_id]) {
                this.connectSocket(chartData)
            }
        }
    }

    setHttpConfig(val) {
        this.httpConfig = val
    }

    async classifySave(classfyData) {
        const res = await this.JU.statisticalChart.chartSave(classfyData)
        if (res.data.result) {
            const id = res.data.result;
            this.classifyDataMap[id] = Object.assign({id}, classfyData)
        }  
        this.listToTree()
        return res
    }

    async classifyUpdate(classfyData) {
        const res = await this.JU.statisticalChart.chartUpdate(classfyData)
        const id = classfyData.id
        this.classifyDataMap[id] = Object.assign(this.classifyDataMap[id], classfyData)
        return res
    }

    async classifyDelete(id) {
        delete this.classifyDataMap[id]
        await this.JU.statisticalChart.chartDelete(id)
        this.listToTree()
    }

    async chartSave(chartData) {
        const res = await this.JU.statisticalChart.chartSave(chartData)
        if (res.data.result) {
            const id = res.data.result;
            this.chartDataMap[id] = Object.assign({id}, chartData)
        }  
        this.P.emit("statisticalChartThemesChartDataChange")
        this.listToTree()
        return res.data.result
    }

    async chartUpdate(chartData) {
        let copyChartData = JSON.parse(JSON.stringify(chartData))
        const strKeys = ["data_row_indexs", "data_column_indexs"];
        for (let key of strKeys) {
            copyChartData[key]=JSON.stringify(copyChartData[key])
        }
        const res = await this.JU.statisticalChart.chartUpdate(copyChartData)
        const id = chartData.id;
        this.chartDataMap[id] = Object.assign(this.chartDataMap[id], chartData)
        this.P.emit("statisticalChartThemesChartDataChange")
        return res
    }

    async chartDelete(id) {
        delete this.chartDataMap[id]
        await this.JU.statisticalChart.chartDelete(id)
        this.P.emit("statisticalChartThemesChartDataChange")
        this.listToTree()
        const chart = this.JU.scene.getBindListBySource('statisticalChart').find(v => v.bind_id === id);
        if (chart) this.JU.scene.unBindNodesToScene([{ bind_id: id }], 'statisticalChart');
    }

    async themeSave(themeData) {
        let copyThemeData = this.U.jps(themeData);
        copyThemeData.color_list = JSON.stringify(themeData.color_list)
        const res = await this.JU.statisticalChart.themeSave(copyThemeData)
        if (res.data.result) {
            const id = res.data.result;
            this.themeDataMap[id] = Object.assign({ id }, themeData)
            this.P.emit("statisticalChartThemesThemeDataChange")
        }  
        return res
    }

    async themeUpdate(themeData) {
        let copyThemeData = this.U.jps(themeData);
        copyThemeData.color_list = JSON.stringify(themeData.color_list)
        const res = await this.JU.statisticalChart.themeUpdate(copyThemeData)
        const id = themeData.id;
        this.themeDataMap[id] = Object.assign(this.themeDataMap[id], themeData)
        return res
    }

    async themeDelete(id) {
        delete this.themeDataMap[id]
        this.P.emit("statisticalChartThemesThemeDataChange")
        await this.JU.statisticalChart.themeDelete(id)
    }

    // 获取图表树
    listToTree() {
        let myTreeData = [];
        let shareTreeData = []
        for (let classifyKey in this.classifyDataMap) {
            let item = this.classifyDataMap[classifyKey]
            item.node_type === "share" ? shareTreeData.push(item) : myTreeData.push(item);
            item.children=[]
            for (let key in this.chartDataMap) {
                if(this.chartDataMap[key].pid===item.id) item.children.push(this.chartDataMap[key])
            }    
        }
        this.treeData[0].children = myTreeData;
        this.treeData[1].children = shareTreeData;
        this.P.emit("statisticalChartThemesTreeDataChange")
    }

    async fileSheetSave(excelData, fileName, chartData) {
        const field_relation = excelData.shift();
        const sheet = {
            name: fileName,
            field_relation:field_relation
        }
        const res = await this.JU.statisticalChart.dataSheetSave({name:fileName,field_relation:JSON.stringify(field_relation)})

        if (res.data.result) {
            const data_id = res.data.result;
            this.statisticalSheetMap[data_id] = Object.assign({id:data_id},sheet)
            for (let item of excelData) {
                const dataItem = {
                    data_id: res.data.result,
                    data_item:JSON.stringify(item)
                }
                await this.JU.statisticalChart.sheetDataItemSave(dataItem)
            }
            this.sqlSheetSave(data_id,chartData)
        }
    }

    async sqlSheetSave(data_id,chartData) {
        chartData.data_id = data_id;
        chartData.http = false
        chartData.websocket = false
        chartData.url = ""
        chartData.ws_url = ""
        await this.chartUpdate(chartData);
        this.editingStatisticalData = await this.getSheetDataItemListById(chartData)
        this.P.emit("statisticalChartThemesEditingStatisticalDataChange")
    }

    async urlSheetSave(chartData) {
        chartData.data_id = "";
        await this.chartUpdate(chartData);
        this.editingStatisticalData = await this.getSheetDataItemListById(chartData)
        this.P.emit("statisticalChartThemesEditingStatisticalDataChange")
    }
    

    async getSheetDataItemListById(chartData) {
        if (chartData.websocket && this.socketChartsMap[chartData.id]) {
            return this.socketChartsMap[chartData.id]
        } else if (chartData.http) {
            let postUrl = chartData.url
            let bodyJson = {}
            if (this.httpConfig) {
                const { url, postbody } = this.httpConfig
                url && (postUrl = url)
                if (postbody) {
                    bodyJson = JSON.parse(JSON.stringify(postbody))
                    postbody.bodyParam && (bodyJson.bodyParam += `&inputNode=${chartData.name}`)
                }
            }
            const res = await this.R.post(postUrl, bodyJson)
            const data = res.data.data
            if (data?.data) {
                data.data.forEach(d => {
                    d.id = this.U.uuid()
                })
            }
            // const data = {
            //     // 表头，对应图表x轴
            //     "field_relation": [
            //         "国家",
            //         "2010",
            //         "2011",
            //         "2012",
            //         "2013",
            //         "2014",
            //         "2015",
            //         "2016",
            //         "2017",
            //         "2018",
            //         "2019",
            //         "2020"
            //     ],
            //     "data": [
            //         {
            //             // 数据项，对应图表y轴
            //             "data_item": [
            //                 "美国",
            //                 "6980",
            //                 "7110",
            //                 "7080",
            //                 "6709",
            //                 "6820",
            //                 "6490",
            //                 "6190",
            //                 "6020",
            //                 "7000",
            //                 "7390",
            //                 "7380"
            //             ],
            //         },
            //         {
            //             "data_item": [
            //                 "中国",
            //                 "783",
            //                 "1037.6",
            //                 "1061.8",
            //                 "1162.7",
            //                 "1318.7",
            //                 "1427",
            //                 "1372.7",
            //                 "1545.6",
            //                 "1672.7",
            //                 "1757",
            //                 "1811.4"
            //             ],
            //         }
            //     ]
            // }
            chartData.websocket && (this.socketChartsMap[chartData.id] = data)
            return data
        } 
        const { data_id } = chartData
        if (!data_id) return
        if (this.statisticalDataMap[data_id]) return this.statisticalDataMap[data_id]
        let sheetData = this.statisticalSheetMap[data_id];
        if (!sheetData) {
            sheetData = {}
            let sheetRes = await this.JU.statisticalChart.dataSheetListById(data_id);
            if (!sheetRes.data.result || JSON.stringify(sheetRes.data.result) === '{}') return
            sheetData.field_relation = JSON.parse(sheetRes.data.result.field_relation)
        }
        sheetData.data = []
        let dataRes = await this.JU.statisticalChart.sheetDataItemListById(data_id);
        if (dataRes.data.result && dataRes.data.result.records) {
            sheetData.data = dataRes.data.result.records.map(item => {
                item.data_item = JSON.parse(item.data_item)
                return item
            })
        }
        this.statisticalDataMap[data_id]=sheetData
        this.P.emit("statisticalChartThemesStatisticalDataChange")
        return this.statisticalDataMap[data_id]
    }   

    async sheetDataItemUpdate(item) {
        let copyItem = this.U.jps(item)
        copyItem.data_item = JSON.stringify(copyItem.data_item)
        await this.JU.statisticalChart.sheetDataItemUpdate(copyItem)
    }

    async getDataSheetList() {
        const res = await this.JU.statisticalChart.dataSheetList()
        if (res.data.result && res.data.result.records) {
            res.data.result.records.forEach(item => {
                item.field_relation = JSON.parse(item.field_relation?item.field_relation:"[]")
                this.statisticalSheetMap[item.id] = item;

            })
        }
        return this.statisticalSheetMap
    }

    connectSocket(chartData) {
        this.socketList[chartData.id] = new WebSocket(chartData.ws_url)

        this.socketList[chartData.id].onopen = ()=> {
            console.log(`统计图表${chartData.name}-ws连接`)
        };
        this.socketList[chartData.id].onmessage = (e)=> {
            let data = JSON.parse(e.data);
            // const data = {
            //     // 表头，对应图表x轴
            //     "field_relation": [
            //         "2020"
            //     ],
            //     "data": [
            //         {
            //             // 数据项，对应图表y轴
            //             "data_item": [
            //                 "7380"
            //             ],
            //         },
            //         {
            //             "data_item": [
            //                 "1811.4"
            //             ],
            //         }
            //     ]
            // }
            if(!data) return
            const item = this.socketChartsMap[chartData.id]
            if (!item) {
                if (data.data) {
                    data.data.forEach(d => {
                        d.id = this.U.uuid()
                    })
                }
                this.socketChartsMap[chartData.id] = data
            } else {
                // 合并数据
                Object.assign(item.field_relation, data.field_relation)
                data.data.forEach((d, i) => {
                    Object.assign(item.data[i].data_item,d.data_item)
                })
            }

            this.socketMsgId = chartData.id
            this.P.emit("statisticalChartThemesSocketMsgIdChange")
        };
        this.socketList[chartData.id].onclose = () => {
            console.log(`统计图表${chartData.name}-ws断开`)
            // setTimeout(() => {
            //     if(this.socketList[classUrl])this.connectSocket()
            // }, 1000); //1秒后重连
        };
    }
    disConnectSocket(id) {
        if (this.socketList[id]) {
            this.socketList[id].close()
            delete this.socketList[id]
            delete this.socketChartsMap[id]
        }
    }
}

export { statisticalChartThemesData }