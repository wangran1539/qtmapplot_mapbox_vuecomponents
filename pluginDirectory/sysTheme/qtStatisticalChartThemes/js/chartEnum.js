const chartTypes = {
    "ZZT": {
        label: "柱状图表", code: "ZZT",type:"bar",
        children: {
            ZZTCZ: { label: "柱状图", code: "ZZTCZ",icon:"bar1" },
        }
    },
    "BZT": {
        label: "饼状图表", code: "BZT",type:"pie",
        children: {
            BZT: { label: "饼状图", code: "BZT" ,icon:"pie1"},
        }
    },
    "ZXT": {
        label: "线状图表", code: "ZXT",type:"line",
        children: {
            ZXT: { label: "线状图", code: "ZXT",icon:"line1" },
        }
    },
    "LDT": {
        label: "雷达图", code: "LDT",type:"radar",
        children: {
            LDT: { label: "雷达图", code: "LDT" ,icon:"radar1"},
          
        }
    },
    "TXT": {
        label: "条形图", code: "TXT",type:"tbar",
        children: {
            TXTCZ: { label: "簇状条形图", code: "TXTCZ",icon:"tbar1" },
        }
    },
    "SDT": {
        label: "点状图表", code: "SDT",type:"scatter",
        children: {
            SDT: { label: "点状图", code: "SDT",icon:"scatter1" },
        }
    },
    "QPT": {
        label: "气泡图", code: "QPT",type:"scatter",
        children: {
            QPT: { label: "气泡图", code: "QPT" ,icon:"qscatter1" },
        }
    },
    "BGT": {
        label: "表格", code: "BGT",
        children: {
            BGT: { label: "表格", code: "BGT" ,icon:"table1" },
        }
    },
}




const attributeList = [
    { code: "xaxis_data_zoom", label: "X轴漫游器", type: "check",optionPosition:"dataZoom.0",optionCode:"show"},
    { code: "yaxis_data_zoom", label: "y轴漫游器", type: "check", optionPosition: "dataZoom.1", optionCode: "show" },
    { code: "top_padding", "label": "上边距", "type": "numberInput",optionPosition:"grid",optionCode:"top"},
    { code: "bottom_padding", "label": "下边距", "type": "numberInput",optionPosition:"grid",optionCode:"bottom" },
    { code: "left_padding", "label": "左边距", "type": "numberInput",optionPosition:"grid",optionCode:"left" },
    { code: "right_padding", "label": "右边距", "type": "numberInput",optionPosition:"grid",optionCode:"right" },
    { code:"title_show", label: "显示标题名称", type: "check",optionPosition:"title",optionCode:"show" },
    { code:"title_text", label: "标题内容", type: "textInput" ,optionPosition:"title",optionCode:"text"},
    { code: "title_left", label: "水平对齐", selectList: [{ label: "左对齐", value: "left" }, { label: "居中", value: "center" }, { label: "右对齐", value: "right" }], type: "select" ,optionPosition:"title",optionCode:"left"},
    { code: "legend_show", label: "显示图例", type: "check",optionPosition:"legend",optionCode:"show" },
    { code: "legend_orient", "label": "排序方式", "selectList": [{ label: "横", value: "horizontal" }, { label: "竖", value: "vertical" }], "type": "select",optionPosition:"legend",optionCode:"orient"  },
    { code: "legend_left", "label": "水平对齐", "selectList": [{ label: "左对齐", value: "left" }, { label: "居中", value: "center" }, { label: "右对齐", value: "right" }], "type": "select" ,optionPosition:"legend",optionCode:"left"},
    { code:"legend_top","label": "垂直对齐", "selectList": [{ label: "上", value: "top" }, { label: "中", value: "middle" }, { label: "下", value: "bottom" }], "type": "select",optionPosition:"legend",optionCode:"top" },
    { code:"legend_item_width","label": "标记宽度", "type": "numberInput",optionPosition:"legend",optionCode:"itemWidth" },
    { code: "legend_item_height", "label": "标记高度", "type": "numberInput",optionPosition:"legend",optionCode:"itemHeight" },
    { code:"tooltip_show",label: "显示提示框", type: "check" ,optionPosition:"tooltip",optionCode:"show"},
    { code: "tooltip_trigger", label: "类型", selectList: [{ label: "轴", value: "axis" }, { label: "类目", value: "item" }], type: "select",optionPosition:"tooltip",optionCode:"trigger" },
    { code:"xaxis_show", label: "显示X轴", type: "check",optionPosition:"xAxis",optionCode:"show"  },
    { code:"xaxis_name", label: "轴名称", type: "textInput" ,optionPosition:"xAxis",optionCode:"name" },
    { code: "xaxis_name_location", label: "名称位置", selectList: [{ label: "开始", value: "start" }, { label: "中间", value: "center" }, { label: "结尾", value: "end" }], type: "select", optionPosition: "xAxis", optionCode: "nameLocation" },
    { code: "xaxis_max", label: "最大值", type: "numberInput" ,optionPosition:"xAxis",optionCode:"max"},
    { code: "xaxis_min", label: "最小值", type: "numberInput" ,optionPosition:"xAxis",optionCode:"min"},
    { code: "xaxis_type", label: "类型", selectList: [{ label: "数值轴", value: "value" }, { label: "对数轴", value: "log" }], type: "select",optionPosition:"xAxis",optionCode:"type"},
    { code: "xaxis_line_show", label: "显示轴线", type: "check",optionPosition:"xAxis.axisLine",optionCode:"show" },
    { code: "xaxis_tick_show", label: "显示刻度", type: "check",optionPosition:"xAxis.axisTick",optionCode:"show" },
    { code: "xaxis_split_line_show", label: "显示分割线", type: "check",optionPosition:"xAxis.splitLine",optionCode:"show" },
    { code:"xaxis_label_show", label: "显示标签", type: "check",optionPosition:"xAxis.axisLabel",optionCode:"show" },
    { code: "xaxis_label_rotate", label: "标签角度", type: "numberInput",optionPosition:"xAxis.axisLabel",optionCode:"rotate" },
    { code:"yaxis_show", label: "显示Y轴", type: "check" ,optionPosition:"yAxis",optionCode:"show"},
    { code:"yaxis_name", label: "轴名称", type: "textInput",optionPosition:"yAxis",optionCode:"name" },
    { code: "yaxis_name_location", label: "名称位置", selectList: [{ label: "开始", value: "start" }, { label: "中间", value: "center" }, { label: "结尾", value: "end" }], type: "select",optionPosition:"yAxis",optionCode:"nameLocation"  },
    { code: "yaxis_max", label: "最大值", type: "numberInput" ,optionPosition:"yAxis",optionCode:"max"},
    { code: "yaxis_min", label: "最小值", type: "numberInput" ,optionPosition:"yAxis",optionCode:"min"},
    { code: "yaxis_type", label: "类型", selectList: [{ label: "数值轴", value: "value" }, { label: "对数轴", value: "log" }], type: "select",optionPosition:"yAxis",optionCode:"type"},
    { code: "yaxis_line_show", label: "显示轴线", type: "check",optionPosition:"yAxis.axisLine",optionCode:"show" },
    { code: "yaxis_tick_show", label: "显示刻度", type: "check" ,optionPosition:"yAxis.axisTick",optionCode:"show"},
    { code: "yaxis_split_line_show", label: "显示分割线", type: "check",optionPosition:"yAxis.splitLine",optionCode:"show" },
    { code:"yaxis_label_show", label: "显示标签", type: "check",optionPosition:"yAxis.axisLabel",optionCode:"show" },
    { code: "yaxis_label_rotate", label: "标签角度", type: "numberInput" ,optionPosition:"yAxis.axisLabel",optionCode:"rotate"},
    { code: "bar_category_gap", label: "簇间距", type: "select", selectList: [{label:"10%",value:"10%"},{label:"20%",value:"20%"},{label:"30%",value:"30%"},{label:"40%",value:"40%"},{label:"50%",value:"50%"},{label:"60%",value:"60%"},{label:"70%",value:"70%"},{label:"80%",value:"80%"},{label:"90%",value:"90%"},{label:"100%",value:"100%"}],inSeries:true,optionCode:"barCategoryGap" },
    { code:"bar_gap", label: "柱间距", type: "select", selectList: [{label:"10%",value:"10%"},{label:"20%",value:"20%"},{label:"30%",value:"30%"},{label:"40%",value:"40%"},{label:"50%",value:"50%"},{label:"60%",value:"60%"},{label:"70%",value:"70%"},{label:"80%",value:"80%"},{label:"90%",value:"90%"},{label:"100%",value:"100%"}] ,inSeries:true,optionCode:"barGap" },
    { code:"bar_border_radius", label: "柱圆角", type: "numberInput",optionPosition:"itemStyle",inSeries:true,optionCode:"barBorderRadius"  },
    { code:"label_show", label: "显示标签", type: "check" ,inSeries:true,optionPosition:"label",optionCode:"show"},
    { code: "label_position", label: "位置", type: "select", selectList: [{ label: "上侧", value: "top" }, { label: "左侧", value: "left" }, { label: "右侧", value: "right" }, { label: "下侧", value: "bottom" }, { label: "内侧", value: "inside" }, { label: "内侧靠左", value: "insideLeft" }, { label: "内侧靠右", value: "insideRight" }, { label: "内侧上", value: "insideTop" }, { label: "内侧下", value: "insideBottom" }, { label: "内侧左上", value: "insideTopLeft" }, { label: "内侧左下", value: "insideBottomLeft" }, { label: "内侧右上", value: "insideTopRight" }, { label: "内侧右下", value: "insideBottomRight" }], inSeries: true, optionPosition: "label", optionCode: "position" },
    { code: "pie_label_position", label: "标签位置", type: "select", selectList: [{ label: "外侧", value: "outside" }, { label: "内侧", value: "inside" }] ,inSeries:true,optionPosition:"label",optionCode:"position"},
    { code: "label_formatter", label: "内容格式", type: "select", selectList: [{ label: "系列名", value: "{a}" }, { label: "数据名", value: "{b}" }, { label: "数据值", value: "{c}" }, { label: "百分比", value: "{d}%" }, { label: "系列名:数据值", value: "{a}:{c}" }, { label: "数据值:百分比", value: "{c}\n{d}%" }] ,inSeries:true,optionPosition:"label",optionCode:"formatter"},
    { code:"clock_wise", label: "顺时针", type: "check" ,inSeries:true,optionCode:"clockwise"},
    { code: "rose_type", label: "半径模式", type: "check" ,inSeries:true,optionCode:"roseType"},
    { code: "radius", label: "外半径", type: "select", selectList: [{ label: "10%", value: "10%" }, { label: "20%", value: "20%" }, { label: "30%", value: "30%" }, { label: "40%", value: "40%" }, { label: "50%", value: "50%" }, { label: "60%", value: "60%" }, { label: "70%", value: "70%" }, { label: "80%", value: "80%" }, { label: "90%", value: "90%" }, { label: "100%", value: "100%" }] ,inSeries:true,optionCode:"radius"},
    { code: "label_line_show", label: "显示引导线", type: "check",inSeries:true,optionPosition:"labelLine",optionCode:"show" },
    { code: "show_symbol", label: "显示标记", type: "check",inSeries:true,optionCode:"showSymbol" },
    { code: "smooth", label: "平滑曲线", type: "check",inSeries:true,optionCode:"smooth" },
    { code: "symbol", label: "标记图形", type: "select",selectList: [{ label: "空圆", value: "emptyCircle" },{ label: "圆形", value: "circle" },{ label: "矩形", value: "rect" },{ label: "圆角矩形", value: "roundRect" },{ label: "三角形", value: "triangle" },{ label: "菱形", value: "diamond" },{ label: "销", value: "pin" },{ label: "箭头", value: "arrow" },], inSeries:true,optionCode:"symbol" },
    { code: "symbol_size", label: "标记大小", type: "numberInput", inSeries: true, optionCode: "symbolSize" }, // 散点图：最大散点、最小散点为表达式中的变量
    { code: "symbol_size_max", label: "最大标记", type: "numberInput", inSeries: true, optionCode: "symbolSize" },
    { code: "symbol_size_min", label: "最小标记", type: "numberInput",inSeries:true,optionCode:"symbolSize" },
    { code: "line_style_width", label: "线宽", type: "numberInput",optionPosition:"lineStyle", inSeries:true,optionCode:"width" },
    { code: "radar_radius", label: "内外半径", type: "select",selectList: [{ label: "35%", value: "35%" },{ label: "40%", value: "40%" },{ label: "45%", value: "45%" },{ label: "50%", value: "50%" },{ label: "55%", value: "55%" },{ label: "60%", value: "60%" },{ label: "65%", value: "65%" },{ label: "70%", value: "70%" },{ label: "75%", value: "75%" },{ label: "80%", value: "80%" },{ label: "85%", value: "85%" },], optionPosition:"radar", optionCode:"radius" },
    { code: "radar_split_number", label: "分隔段数", type: "numberInput",optionPosition:"radar", optionCode:"splitNumber" },
    { code: "radar_axis_line_line_style_width", label: "线宽", type: "numberInput",optionPosition:"radar.axisLine.lineStyle", optionCode:"width" },
    { code: "radar_indicator_max", label: "最大值", type: "numberInput",optionPosition:"radar.indicator", optionCode:"max" },
    { code: "area_style_opacity", label: "填充透明度", type: "numberInput",optionPosition:"areaStyle", inSeries:true, optionCode:"opacity" },
    { code: "show_column_total", label: "显示列总计", type: "check", optionCode:"showColumnTotal" },
    { code: "show_row_total", label: "显示行总计", type: "check", optionCode:"showRowTotal" },
    { code: "full_height", label: "高度铺满", type: "check", optionCode:"fullHeight" },
    { code: "full_width", label: "宽度铺满", type: "check", optionCode:"fullWidth" },
    { code: "table_font_size", label: "字号", type: "numberInput", optionCode:"fontSize" },
    { code: "enable_background_color", label: "启用背景色", type: "check", optionCode:"enableBackgroundColor" },
    { code: "column_line_width", label: "线宽", type: "numberInput", optionCode:"columnLineWidth" },
    { code: "column_font_size", label: "字号", type: "numberInput", optionCode:"columnFontSize" },
    { code: "row_line_width", label: "线宽", type: "numberInput", optionCode:"rowLineWidth" },
    { code: "row_font_size", label: "字号", type: "numberInput", optionCode:"rowFontSize" },

]

const typeAttributeDict = {
    "值域漫游器": [ "xaxis_data_zoom","yaxis_data_zoom"],
    "图表边距": [ "top_padding","bottom_padding","left_padding","right_padding"],
    "标题": ["title_show","title_text","title_left"],
    "图例": ["legend_show","legend_orient","legend_left","legend_top","legend_item_width","legend_item_height",],
    "提示框": ["tooltip_show","tooltip_trigger",],
    "X轴": ["xaxis_show","xaxis_name","xaxis_name_location","xaxis_line_show","xaxis_tick_show","xaxis_split_line_show","xaxis_label_show","xaxis_label_rotate",],
    "Y轴": ["yaxis_show", "yaxis_name", "yaxis_name_location", "yaxis_max", "yaxis_min", "yaxis_type", "yaxis_line_show", "yaxis_tick_show", "yaxis_split_line_show", "yaxis_label_show", "yaxis_label_rotate",],
    "X轴 ": ["xaxis_show","xaxis_name","xaxis_name_location","xaxis_max","xaxis_min","xaxis_type","xaxis_line_show","xaxis_tick_show","xaxis_split_line_show","xaxis_label_show","xaxis_label_rotate",],//加空格 条形图
    "Y轴 ": ["yaxis_show","yaxis_name","yaxis_name_location", "yaxis_line_show","yaxis_tick_show","yaxis_split_line_show","yaxis_label_show","yaxis_label_rotate",],//加空格 条形图
    "多系列柱状图": ["bar_category_gap", "bar_gap", "bar_border_radius", "label_show", "label_position", "label_formatter",],
    "多系列条形图": [ "bar_category_gap","bar_gap","bar_border_radius","label_show", "label_position","label_formatter",],
    "饼图": ["clock_wise", "rose_type", "radius", "label_show", "pie_label_position","label_formatter", "label_line_show",],
    "散点图": ["symbol_size","label_show", "label_position"],
    "折线图": ["show_symbol", "smooth", "symbol", "symbol_size", "label_show", "label_position", "line_style_width"],
    "雷达坐标系": ["radar_radius", "radar_split_number", "radar_axis_line_line_style_width", "radar_indicator_max"],
    "雷达图": ["area_style_opacity", "label_show", "label_position"],
    "气泡图": ["label_show", "label_position","symbol_size_max","symbol_size_min"],
    "显示总计": ["show_column_total", "show_column_total"],
    "表格": ["full_height", "full_width", "table_font_size", "enable_background_color"],
    "列维度": ["column_line_width", "column_font_size"],
    "行维度": ["row_line_width", "row_font_size"],
}

const typeChartAttributeDict = {
    ZZTCZ: ["值域漫游器", "图表边距", "标题", "图例", "多系列柱状图", "提示框", "X轴", "Y轴"],
    BZT:["图例","饼图","标题","提示框"],
    ZXT:['图表边距', '图例', '折线图', '标题', '提示框', 'X轴', 'Y轴'],
    LDT:['图例', '雷达坐标系', '雷达图', '标题', '提示框'],
    TXTCZ:['值域漫游器', '图表边距', '图例', '多系列条形图', '标题', '提示框', 'X轴 ', 'Y轴 '],
    SDT:['图表边距', '图例', '散点图', '标题', '提示框', 'X轴', 'Y轴'],
    QPT:['图表边距', '图例', '气泡图', '标题', '提示框', 'X轴', 'Y轴'],
    BGT:['显示总计', '表格', '列维度', '行维度']
}

let chartAttributes = {}
for (let i in typeChartAttributeDict) {
    chartAttributes[i] = {}
    typeChartAttributeDict[i].forEach(v=>{
        chartAttributes[i][v] = attributeList.filter(a=>typeAttributeDict[v].includes(a.code)) 
    })
}

let chartOption = {
    ZZTCZ: {
        backgroundColor: "transparent",
        tooltip: {
            axisPointer: {
                type: "shadow"
            },
            textStyle: {}
        },
        legend: {
            textStyle: {}
        },
        title: {
            textStyle: {}
        },
        grid: {
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
        },
        dataZoom: [
            {
                type: "slider",
                show: false,
                xAxisIndex: [0],
                start: 0,
                end: 100
            },
            {
                type: "slider",
                show: false,
                yAxisIndex: [0],
                start: 0,
                end: 100
            }
        ],
        xAxis: {
            show: false,
            type: "category",
            axisLine: {
                lineStyle: {}
            },
            axisTick: {},
            axisLabel: {},
            splitLine: {},
            data: ['中国', '俄罗斯', '美国'],
        },
        yAxis: {
            type: "value",
            axisLine: { lineStyle: {} },
            axisTick: {},
            axisLabel: {},
            splitLine: {},
        },
        series: [
            {
                name: "2011",
                type: "bar",
                label: {},
                itemStyle: {},
                data: [700, 380, 530],
            },
            {
                name: "2012",
                type: "bar",
                label: {},
                itemStyle: {},
                data: [800, 680, 900]
            }
        ]
    },
    TXTCZ: {
        backgroundColor: "transparent",
        tooltip: {
            axisPointer: {
                type: "shadow"
            },
            textStyle: {}
        },
        legend: {
            textStyle: {}
        },
        title: {
            textStyle: {}
        },
        grid: {
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
        },
        dataZoom: [
            {
                type: "slider",
                show: false,
                xAxisIndex: [0],
                start: 0,
                end: 100
            },
            {
                type: "slider",
                show: false,
                yAxisIndex: [0],
                start: 0,
                end: 100
            }
        ],
        xAxis: {
            type: "value",
            axisLine: { lineStyle: {} },
            axisTick: {},
            axisLabel: {},
            splitLine: {},
        },
        yAxis: {
            show: false,
            type: "category",
            axisLine: {
                lineStyle: {}
            },
            axisTick: {},
            axisLabel: {},
            splitLine: {},
            data: ['中国', '俄罗斯', '美国'],
        },
        series: [
            {
                name: "2011",
                type: "bar",
                label: {},
                itemStyle: {},
                data: [700, 380, 530],
            },
            {
                name: "2012",
                type: "bar",
                label: {},
                itemStyle: {},
                data: [800, 680, 900]
            }
        ]
    },
    BZT: {
        backgroundColor: "transparent",
        tooltip: {
            axisPointer: {
                type: "shadow"
            },
            textStyle: {}
        },
        legend: {
            textStyle: {}
        },
        title: {
            textStyle: {}
        },
        grid: {
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
        },
        xAxis: {
            show: false,
            type: "category",
            axisLine: {
                lineStyle: {}
            },
            axisTick: {},
            axisLabel: {},
            splitLine: {},
            data: ['中国', '俄罗斯', '美国'],
        },
        yAxis: {
            type: "value",
            axisLine: { lineStyle: {} },
            axisTick: {},
            axisLabel: {},
            splitLine: {},
        },
        series: [
            {
                name: "2011",
                type: "pie",
                label: {},
                labelLine: {},
                itemStyle: {},
                data: [{ value: 700, name: "中国" }, { value: 380, name: "俄罗斯" }, { value: 530, name: "美国" },],
            },
        ]
    },
    ZXT: {
        backgroundColor: "transparent",
        tooltip: {
            axisPointer: {
                type: "shadow"
            },
            textStyle: {}
        },
        legend: {
            textStyle: {}
        },
        title: {
            textStyle: {}
        },
        grid: {
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
        },
        dataZoom: [
            {
                type: "slider",
                show: false,
                xAxisIndex: [0],
                start: 0,
                end: 100
            },
            {
                type: "slider",
                show: false,
                yAxisIndex: [0],
                start: 0,
                end: 100
            }
        ],
        xAxis: {
            show: false,
            type: "category",
            axisLine: {
                lineStyle: {}
            },
            axisTick: {},
            axisLabel: {},
            splitLine: {},
            data: ['中国', '俄罗斯', '美国'],
        },
        yAxis: {
            type: "value",
            axisLine: { lineStyle: {} },
            axisTick: {},
            axisLabel: {},
            splitLine: {},
        },
        series: [
            {
                name: "2011",
                type: "line",
                label: {},
                itemStyle: {},
                lineStyle: {},
                data: [700, 380, 530],
            },
            {
                name: "2012",
                type: "line",
                label: {},
                itemStyle: {},
                lineStyle: {},
                data: [800, 680, 900]
            }
        ]
    },
    LDT: {
        backgroundColor: "transparent",
        tooltip: {
            axisPointer: {
                type: "shadow"
            },
            textStyle: {}
        },
        legend: {
            textStyle: {}
        },
        title: {
            textStyle: {}
        },
        grid: {
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
        },
        dataZoom: [
            {
                type: "slider",
                show: false,
                xAxisIndex: [0],
                start: 0,
                end: 100
            },
            {
                type: "slider",
                show: false,
                yAxisIndex: [0],
                start: 0,
                end: 100
            }
        ],
        xAxis: {
            show: false,
            type: "category",
            axisLine: {
                lineStyle: {}
            },
            axisTick: {},
            axisLabel: {},
            splitLine: {},
            data: ['中国', '俄罗斯', '美国'],
        },
        yAxis: {
            type: "value",
            axisLine: { lineStyle: {} },
            axisTick: {},
            axisLabel: {},
            splitLine: {},
        },
        radar: {
            axisLine: {
                lineStyle: {}
            },
            indicator: [
                { name: "中国" },
                { name: "俄罗斯" },
                { name: "美国" },
            ]
        },
        series: [
            {
                type: "radar",
                label: {},
                areaStyle:{},
                data: [
                    {
                        name: "2011",
                        value: [700, 380, 530],
                        
                    },
                    {
                        name: "2012",
                        value: [800, 680, 900],
                    },
                ]
            }
        ]
    },
    SDT: {
        backgroundColor: "transparent",
        tooltip: {
            axisPointer: {
                type: "shadow"
            },
            textStyle: {}
        },
        legend: {
            textStyle: {}
        },
        title: {
            textStyle: {}
        },
        grid: {
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
        },
        dataZoom: [
            {
                type: "slider",
                show: false,
                xAxisIndex: [0],
                start: 0,
                end: 100
            },
            {
                type: "slider",
                show: false,
                yAxisIndex: [0],
                start: 0,
                end: 100
            }
        ],
        xAxis: {
            show: false,
            type: "value",
            axisLine: {
                lineStyle: {}
            },
            axisTick: {},
            axisLabel: {},
            splitLine: {},
            data: [],
        },
        yAxis: {
            type: "value",
            axisLine: { lineStyle: {} },
            axisTick: {},
            axisLabel: {},
            splitLine: {},
        },
        series: [
            {
                type: "scatter",
                label: {},
                data: [[1,0],[1,2],[2,4]],
            },
        ]
    },
    QPT: {
        backgroundColor: "transparent",
        tooltip: {
            axisPointer: {
                type: "shadow"
            },
            textStyle: {}
        },
        legend: {
            textStyle: {}
        },
        title: {
            textStyle: {}
        },
        grid: {
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
        },
        dataZoom: [
            {
                type: "slider",
                show: false,
                xAxisIndex: [0],
                start: 0,
                end: 100
            },
            {
                type: "slider",
                show: false,
                yAxisIndex: [0],
                start: 0,
                end: 100
            }
        ],
        xAxis: {
            show: false,
            type: "value",
            axisLine: {
                lineStyle: {}
            },
            axisTick: {},
            axisLabel: {},
            splitLine: {},
            data: [],
        },
        yAxis: {
            type: "value",
            axisLine: { lineStyle: {} },
            axisTick: {},
            axisLabel: {},
            splitLine: {},
        },
        series: [
            {
                type: "scatter",
                label: {},
                data: [[1,0,1],[1,2,2],[2,4,4]],
            },
        ]
    }   
}

//自定义颜色主题配置
const colorThemeAttributeList = [
    {label:"边线颜色",code:"border_color",type:"color",default:"#333f50",},
    {label:"透明度",code:"border_opacity",type:"numberInput",default:1},
    {label:"宽度",code:"border_width",type:"numberInput",default:1},
    {label:"背景颜色",code:"background_color",type:"color",default:"#fff"},
    {label:"透明度",code:"background_opacity",type:"numberInput",default:0.8},
    {label:"标题颜色",code:"title_color",type:"color",default:"#203864",optionPosition:"title.textStyle",optionCode:"color"},
    {label:"字号",code:"title_font_size",type:"numberInput",default:18,optionPosition:"title.textStyle",optionCode:"fontSize"},
    {label:"数值颜色",code:"label_color",type:"color",default:"#000000",inSeries:true,optionPosition:"label",optionCode:"color"},
    {label:"字号",code:"label_font_size",type:"numberInput",default:10,inSeries:true,optionPosition:"label",optionCode:"fontSize"},
    {label:"轴线颜色",code:"axis_line_color",type:"color",default:"#595959",optionCode:"color"},
    {label: "宽度", code: "axis_line_width", type: "numberInput", default: 1 ,optionCode:"width"},
    {label:"标签颜色",code:"axis_label_color",type:"color",default:"#595959",optionCode:"color"},
    {label:"字号",code:"axis_label_font_size",type:"numberInput",default:10,optionCode:"fontSize"},
    {label:"提示背景",code:"tooltip_background_color",type:"color",default:"#1f4e79",optionPosition:"tooltip",optionCode:"backgroundColor"},
    {label:"透明度",code:"tooltip_background_opacity",type:"numberInput",default:0.8,optionPosition:"tooltip",optionCode:"backgroundColor"},
    {label:"提示文字",code:"tooltip_color",type:"color",default:"#fff",optionPosition:"tooltip.textStyle",optionCode:"color"},
    {label:"字号",code:"tooltip_font_size",type:"numberInput",default:10,optionPosition:"tooltip.textStyle",optionCode:"fontSize"},
    {label:"图例文字",code:"legend_color",type:"color",default:"#000000",optionPosition:"legend.textStyle",optionCode:"color"},
    {label:"字号",code:"legend_font_size",type:"numberInput",default:10,optionPosition:"legend.textStyle",optionCode:"fontSize"},
]

const colorThemeSetDict = [
    ["border_color","border_opacity","border_width"],
    ["background_color","background_opacity"],
    ["title_color", "title_font_size"],
    ["label_color","label_font_size"],
    ["axis_line_color","axis_line_width","axis_label_color","axis_label_font_size"],
    ["tooltip_background_color","tooltip_background_opacity","tooltip_color","tooltip_font_size"],
    ["legend_color","legend_font_size"]
]

let colorThemeSetList = []
for (let l of colorThemeSetDict) {
    const list = colorThemeAttributeList.filter(a => l.includes(a.code))
    colorThemeSetList.push(list)
}

const colorThemeColorList=["#9dc3e6","#8497b0","#00b0f0","#c9c9c9","#ffe699","#ff99ff","#8faadc","#a9d18e","#ffd966","#ed7d31","#9999ff","#ccff33"]

export {chartTypes,chartAttributes,chartOption,attributeList,colorThemeSetList,colorThemeColorList,colorThemeAttributeList}