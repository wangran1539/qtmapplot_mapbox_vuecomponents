<template>
    <div :class="{qsctChartPreviewContainer:!isColorTheme,qsctChartPreviewColorThemeContainer:isColorTheme}" ref="qsctChartPreviewContainer" :style="getPosition()" @mousedown="mouseDown" @mouseover="mouseActive=true" @mouseleave="mouseActive=false">
        <div class='qtChartPreviewTitle' :style="customStyle ? customStyle : ''" v-if='isInside === false'>
            {{chartData.name}}
            <span class='qtChartCloseBtn' @click="handleClose"></span>
        </div>
        <div  ref="qsctChartPreview" :style="getStyle()" v-show="!isTable"></div>
        <chartTable v-show="isTable" :headList="headList" :value="tableData" :showColumnTotal="chartData.show_column_total" :showRowTotal="chartData.show_row_total" :enableBackgroundColor="chartData.enable_background_color" :columnLineWidth="chartData.column_line_width" :columnFontSize="chartData.column_font_size" :rowLineWidth="chartData.row_line_width" :rowFontSize="chartData.row_font_size" :fontSize="chartData.table_font_size" :fullWidth="chartData.full_width" :fullHeight="chartData.full_height"/>
        <button @click="handleClose" class="clsBtn"  v-if="mouseActive && isInside">关闭</button>
    </div>
</template>

<script>
import { chartOption,colorThemeAttributeList } from '../js/chartEnum'
import chartTable from "./chartTable.vue"

export default {
    props: ["SCT","chartData","screenChart", 'titlePosition', 'customStyle'],
    components:{ chartTable },
    data() {
        return {
            themeData:undefined,
            chart: {},
            option: undefined,
            disx:0,
            disy:0,
            isTable:false,
            isColorTheme:false,
            headList:['','中国', '俄罗斯', '美国'],
            tableData:[["2011",700,380,530],["2012",800, 680, 900]],
            mouseActive:false,
            isInside: true,
            isDel: true
        }
    },
    created(){
        this.SCT.on("statisticalChartThemesSocketMsgIdChange",this.handleWsMsgChange)
    },
    beforeDestroy(){
        this.SCT.off("statisticalChartThemesSocketMsgIdChange",this.handleWsMsgChange)
    },
    watch: {
        titlePosition:{
            handler(){
                if(this.titlePosition === 'inside' || !this.titlePosition){
                    this.isInside = true;
                }else{
                    this.isInside = false;
                }
            },
            deep: true,
            immediate:true,
        },
        chartData: {
            handler() {
                this.drawChart()
            },
            deep:true,
            immediate:true,
        },
        themeData:{
            handler(){
                if(this.isTable ) return
                if(this.option && this.themeData ) {
                    this.SCT.setOption(this.themeData,this.option,colorThemeAttributeList)
                    this.option.color = this.themeData.color_list || [];
                    this.chart.setOption&&this.chart.setOption(this.option)
                }
            },
            deep:true
        }
    },
    methods: {   
        init(themeData) {
            if(themeData){
                this.isColorTheme=true;
                this.themeData = themeData
            }
        },
        changeOption(){
            if(!this.chartData || !this.chartData.chart_type) return
            const cdt=this.chartData.chart_type
            this.option = JSON.parse(JSON.stringify(chartOption[cdt]))
        },
        async drawChart(){
            this.isTable=["BGT"].includes(this.chartData.chart_type);
            if(this.isTable){
                const res = await this.SCT.setTableData(this.chartData) 
                this.headList = res.headList && res.headList.length?res.headList:['','中国', '俄罗斯', '美国'];
                this.tableData = res.tableData && res.tableData.length ? res.tableData:[["2011",700,380,530],["2012",800, 680, 900]];
                return
            } 
            this.changeOption()
            if(this.option) {
                if(this.chartData.data_id || this.chartData.url){
                    await this.SCT.setOptionData(this.option,this.chartData) 
                }
                this.SCT.setOption(this.chartData,this.option)
                if (!this.isColorTheme && this.chartData.color_theme_id) this.themeData = this.SCT.D.themeDataMap[this.chartData.color_theme_id]
                this.themeData && this.$set(this.themeData,"forceUpdate",!this.themeData.forceUpdate)
                // if(this.themeData) {
                //     this.SCT.setOption(this.themeData,this.option,colorThemeAttributeList)
                //     this.option.color = this.themeData.color_list || [];
                // }
                if(!this.isInside){
                    this.option.title.text = "";
                    // this.option.grid.top = 10;
                }else{
                    // this.option.grid.top = 100;
                }
                
                this.$nextTick(()=>{
                    this.chart.dispose&&this.chart.dispose()
                    this.chart = echarts.init(this.$refs.qsctChartPreview)
                    this.chart.setOption(this.option)
                })
            }
        },     
        handleWsMsgChange(id){
            if(this.chartData.id === id) this.drawChart()
        },
        getStyle() {
            let style = ""
            if(this.chartData ){
                style += `width:${this.isColorTheme?'100%':(this.chartData.frame_width + 'px' || 0)};height:${this.isColorTheme?'100%':(this.chartData.frame_height + 'px' || 0)};`
            }
            if (this.themeData) {
                const border_color = this.themeData.border_color + Math.round((this.themeData.border_opacity || 0) * 255).toString(16).padStart(2, "0")
                const background_color = this.themeData.background_color + Math.round((this.themeData.background_opacity || 0) * 255).toString(16).padStart(2, "0")
                style += `border:${this.themeData.border_width || 0}px solid ${border_color};background-color:${background_color};`
            }
            return style
        },
        getPosition(){
             let style = ""
            if(this.screenChart){
                 style+=`top:${this.screenChart.statistical_chart_position_top || '20%' };left:${this.screenChart.statistical_chart_position_left || '46%'};`
            }
            return style
        },
        mouseDown(e) {
            if(this.isColorTheme) return
            this.disx = e.pageX - this.$refs.qsctChartPreviewContainer.offsetLeft;
            this.disy = e.pageY - this.$refs.qsctChartPreviewContainer.offsetTop;
            if (e.preventDefault) {
                e.preventDefault();
            } else {
                e.returnValue = false; // 解决快速频繁拖动滞后问题
            }
            document.addEventListener('mousemove',this.headerMouseMove)
            document.addEventListener('mouseup',this.headerMouseUp)
        },
        headerMouseMove(e){
            // 鼠标位置-鼠标相对元素位置=元素位置
            this.left = e.clientX - this.disx;
            this.top = e.clientY - this.disy;
            // 限制拖拽范围不超出可视区  因为两个地方用到了这个弹框 所以分别计算
            if (this.left <= 0) {
                this.left = 5; // 设置成5,离边缘不要太近
            } else if ( this.left > document.documentElement.clientWidth - this.$refs.qsctChartPreviewContainer.clientWidth ) {
                    // document.documentElement.clientWidth屏幕可视区宽度
                this.left = document.documentElement.clientWidth - this.$refs.qsctChartPreviewContainer.clientWidth - 5;
            }
            if (this.top <= 0) {
                this.top = 5;
            } else if ( this.top > document.documentElement.clientHeight - this.$refs.qsctChartPreviewContainer.clientHeight ) {
                this.top = document.documentElement.clientHeight - this.$refs.qsctChartPreviewContainer.clientHeight - 5;
            }
            // this.$refs.qtDialogWrapper.style.position = 'fixed'
            this.$refs.qsctChartPreviewContainer.style.left = `${this.left}px`
            this.$refs.qsctChartPreviewContainer.style.top = `${this.top}px`
        },
        headerMouseUp(){
            const statistical_chart_position_top = Number(this.top)/document.body.clientHeight*100 + "%";
            const statistical_chart_position_left = Number(this.left)/document.body.clientWidth*100 + "%"
            document.removeEventListener('mousemove',this.headerMouseMove)
            document.removeEventListener('mouseup',this.headerMouseUp)
            this.SCT.JU.scene.scene_user_infoUpdate({id:this.screenChart.id,statistical_chart_position_top,statistical_chart_position_left})

            const screenChartItem = this.SCT.screenChartItems.find(c=>c.id===this.screenChart.id)
            if(screenChartItem){
                screenChartItem.statistical_chart_position_top = statistical_chart_position_top
                screenChartItem.statistical_chart_position_left = statistical_chart_position_left
            }
        },

        handleClose(){
            this.SCT.hidingChartItem=this.chartData
            this.SCT.emit("statisticalChartHideChange")
        }
    }
}
</script>

<style lang="scss" scoped>
.qsctChartPreviewContainer{
    position: fixed;
    top: 20%;
    left:46%;
}
.qtChartPreviewTitle{
    position: relative;
    width: 100%;
    height: 44px;
    background-color: #284977;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    color: #fff;
    font-weight: bold;
    .qtChartCloseBtn{
        position: absolute;
        right: 0;
        display: block;
        height: 44px;
        width: 44px;
        cursor: pointer;
        &::after{
            content: "X";
            display: flex;
            align-items: center;
            justify-content: center;
            height: 44px;
        }
    }
}
.qsctChartPreviewColorThemeContainer{
     width: 100%;
    height: 100%;
}

.clsBtn{
    position: absolute;
    right: 0;
    top: 0;
    cursor: pointer;
}
</style>