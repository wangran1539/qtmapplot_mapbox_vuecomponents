<template>
    <div class="chartTableWrapper">
        <table class="chartTableContainer" v-if="headList.length" :style="tableFullStyle">
            <thead>
                <tr>
                    <th v-for="(head,index) in headeWidthTotals" :key="index" :style="columnLineStyle(index)">{{head}}</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="(row,rowIndex) in dataWidthTotals" :key="rowIndex">
                    <td v-for="(cell,cellIndex) in row" :key="cellIndex" :style="[rowLineStyle(cellIndex, rowIndex), backgroundStyle(cell)]">{{cell}}</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script>
export default {
    props: {
        value: { type: Array, default:(() => { return [] }) },
        headList: { type: Array, default: (() => { return [] }) },
        // 是否显示列总计
        showColumnTotal: { type: Number, default: 0 },
        // 是否显示行总计
        showRowTotal: { type: Number, default: 0 },
        // 启用背景色
        enableBackgroundColor: { type: Number, default: 0 },
        // 列线宽
        columnLineWidth: { type: Number, default: 1 },
        // 列字体大小
        columnFontSize: { type: Number, default: 12 },
        // 行线宽
        rowLineWidth: { type: Number, default: 1 },
        // 行字体大小
        rowFontSize: { type: Number, default: 12 },
        // 表格字体大小
        fontSize: { type: Number, default: 12 },
        // 宽度铺满
        fullWidth: { type: Number, default: 0 },
        // 高度铺满
        fullHeight: { type: Number, default: 0 },
    },
    data() {
        return {
            columnWidth: [100, 150, 100, 100]
        }
    },
    computed: {
        tableFullStyle() {
            return {
                width: this.fullWidth ? '100%' : '',
                height: this.fullHeight ? '100%' : ''
            }
        },
        columnLineStyle() {
            return (index) => {
                const style = {
                    borderWidth: `${this.rowLineWidth}px`,
                    fontSize: `${this.rowFontSize}px`
                }
                if(index === 0) {
                    style.width = `${this.columnWidth[index]}px`
                } else {
                    style.flex = 1
                }
                return style
            }
        },
        rowLineStyle() {
            return (cellIndex, rowIndex) => {
                const style = {}
                if(cellIndex === 0) {
                    style.width = `${this.columnWidth[cellIndex]}px`
                    style.borderWidth = `${this.columnLineWidth}px`
                    style.fontSize = `${this.columnFontSize}px`
                } else {
                    style.flex = 1
                    style.borderWidth = `${this.rowLineWidth}px`
                    style.fontSize = `${this.fontSize}px`
                }
                return style
            }
        },
        backgroundStyle() {
            return (val) => {
                const allValues = this.value.flatMap(item => item.slice(1))
                const minValue = Math.min(...allValues)
                const maxValue = Math.max(...allValues)
                return {
                    color: (this.enableBackgroundColor && typeof val === 'number') ? 'white' : '',
                    backgroundColor: (this.enableBackgroundColor && typeof val === 'number') ? `rgba(0,0,${Math.round(((maxValue - val) / (maxValue - minValue)) * 255)},1)`: 'transparent'
                }
            }
        },
        headeWidthTotals() {
            const tempData = JSON.parse(JSON.stringify(this.headList))
            if(this.showColumnTotal) {
                tempData.push('总计')
            }
            return tempData
        },
        dataWidthTotals() {
            const tempData = JSON.parse(JSON.stringify(this.value))
            const columnTotals = new Array(tempData[0].length - 1).fill(0)
            const result = tempData.map(item => {
                const row = item
                const rowTotal = row.slice(1).reduce((sum, val) => sum + val, 0)
                row.slice(1).forEach((value, index) => {
                    columnTotals[index] += value
                });
                if(this.showColumnTotal) {
                    item.push(rowTotal)
                }
                return item
            })
            if(this.showRowTotal) {
                const data_item = ['总计', ...columnTotals]
                this.showColumnTotal && data_item.push(columnTotals.reduce((acc, curr) => acc + curr, 0))
                result.push({ data_item })
            }
            return result
        }
    },
    methods:{
        
    }
}
</script>

<style lang='scss' scoped>
.chartTableWrapper {
    height: 100%;
    overflow: auto;
    table {
        // height: 100%;
        border-collapse: collapse;
        thead {
            background: #cccccc;
        }
        th, td {
            white-space: nowrap;
            padding: 6px 10px;
            border: 1px solid #9ca0a7;
        }
    }
    ::-webkit-scrollbar {
        width: 6px;
        height: 6px;
    }
    ::-webkit-scrollbar-track {
        width: 6px;
        height: 6px;
        background: rgba(218, 218, 218);
    }
    ::-webkit-scrollbar-thumb {
        background-color: rgb(146, 146, 146);
        background-clip: padding-box;
        min-height: 28px;
        transition: background-color 0.3s;
        cursor: pointer;
    }
    ::-webkit-scrollbar-thumb:hover {
        background-color: rgb(146, 146, 146);
    }
}
</style>