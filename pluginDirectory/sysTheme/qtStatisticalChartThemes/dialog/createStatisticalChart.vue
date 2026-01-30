<template>
   <qtDialogWrapper class="createStatisticalChartWrapper" dialogTitle="新建图表" >
        <div class="createStatisticalChartContainer">
            <div class="createStatisticalChartContent">
                <div class="createStatisticalChartItem" >
                    <label class="createStatisticalChartItemlabel">图表名称</label>
                    <qtTextInput class="createStatisticalChartItemInput" v-model="chartData.name" :placeholder="`请输入名称`" />
                </div>
                <div class="createStatisticalChartItem">
                    <div class="createStatisticalChartItemlabel"> 图表分类 </div>
                    <qtSelectInput class="createStatisticalChartItemInput" v-model="chartData.pid" :selectList="SCT.D.treeData[0].children" :placeholder="`请输入或选择分类`" :defaultProps="{label:'name',value:'id'}"/>
                </div>
                
            </div>
            <div class="createStatisticalChartTypeContainer">
                <label class="createStatisticalChartItemlabel">图表类型</label>
                <selectList v-model="chartData.chart_type"/>
            </div>
            <div class="createStatisticalChartBtnContainer">
                <div class="createStatisticalChartBtn" @click="save">确定</div>
                <div class="createStatisticalChartBtn" @click="close">取消</div>
            </div>
        </div>
    </qtDialogWrapper>
</template>

<script>
import  selectList  from '../components/chartTypeSelect/selectList.vue'

export default {
    props:["SCT"],
    components:{selectList},
    data(){
        return{
            chartData:{},
            chartClassifyList:[]
        }
    },
    methods:{
        async save(){
            if(this.chartData.pid.type==='input'){
                let classifyItem=this.chartClassifyList.find(item=>item.label===this.chartData.pid.value)
                if(classifyItem){
                    this.chartData.pid=classifyItem.id
                }else{
                    const res= await this.SCT.D.classifySave({name:this.chartData.pid.value})
                    if(!res.data.result)return
                    this.chartData.pid=res.data.result;
                }
            }else if(this.chartData.pid.type==='select'){
                this.chartData.pid=this.chartData.pid.value
            }
            const id = await this.SCT.D.chartSave(this.chartData)
            this.close()
            this.$parent.chartItemEdit(this.SCT.D.chartDataMap[id])
        },
        close(){
            this.$emit("close")   
        }
    }
}
</script>

<style lang='scss' scoped>
.createStatisticalChartWrapper {
    .createStatisticalChartContainer {
        padding: 20px;
        display: flex;
        flex-direction: column;
        grid-gap: 14px;
        .createStatisticalChartContent{
            display: grid;
            grid-template-columns: 1fr 1fr;
            grid-gap: 10px;
            .createStatisticalChartItem{
                display: flex;
                height: 30px;
                align-items: center;
                grid-gap: 10px;
            }
            .createStatisticalChartItemInput{
                height: 100%;
                flex: 1;
            }
        }
        .createStatisticalChartTypeContainer{      
            display: flex;
            align-items: center;
            grid-gap: 10px;
            height: 330px;
        }
        .createStatisticalChartItemlabel{
            white-space: nowrap;
        }
        .createStatisticalChartBtnContainer {
            display: flex;
            justify-content: center;
            grid-gap: 30px;
            margin-top: 14px;
            .createStatisticalChartBtn {
                text-align: center;
                padding: 6px 70px;
                cursor: pointer;
                background: #e6e6e6;
                user-select: none;
                border: 1px solid grey;
                border-radius: 8px;
            }
        }
    }
}

</style>
