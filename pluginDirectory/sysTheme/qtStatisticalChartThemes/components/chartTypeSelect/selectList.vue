<template>
    <div class="chartSelectListContainer">
        <div class="chartSelectTypeList">
            <div class="chartSelectTypeItem" :class="{chartSelectTypeItemSelected:selectedType===item.code}" v-for="(item,key,index) in chartTypes" :key="index" @click="typeItemClick(item)">
                {{item.label}}
            </div>
        </div>
        <div class="chartSelectChartList">
            <div class="chartSelectChartItem" v-for="(item,key,index) in chartList" :key="index" @click="chartItemClick(item)">
                <div class="chartSelectChartItemImg" :class="{chartSelectChartItemSelected:value===item.code}">
                    <img :src="`./qtPlugins/images/statisticalChartThemes/${item.icon}.png`" >
                    <!-- width 120更合适 -->
                </div>
                <div class="chartSelectChartItemLabel" :title="item.label">{{item.label}}</div>
            </div>
        </div>
    </div>
</template>

<script>
import {chartTypes} from "../../js/chartEnum"
export default {
    props:["value"],
    model: {
        prop: "value",
        event: "change",
    },
    data(){
        return{
            chartTypes,
            chartList:[],
            selectedType:"",
        }
    },
    methods:{
        typeItemClick(item){
            this.selectedType=item.code
            this.chartList = item.children
        },
        chartItemClick(item){
            this.$emit("change",item.code);
            setTimeout(() => {
                this.$emit('selectChange',item.code)
            }, 0);
           
        }
    },
    watch:{
        value:{
            handler(val){
                if(val){
                    const typeCode=val.slice(0,3);
                    const selectedTypeItem=chartTypes[typeCode]
                    this.typeItemClick(selectedTypeItem)
                } 
            },
            immediate:true
        }
    }
    
}
</script>

<style lang='scss' scoped>
.chartSelectListContainer{
    display: flex;
    width: 100%;
    height: 100%;
    border: 1px solid #8e8e8e;
    background: #fff;
    .chartSelectTypeList{
        width: 100px;
        border-right: 1px solid #8e8e8e ;
        padding: 10px 4px;
        box-sizing: border-box;
        overflow-y: auto;
        .chartSelectTypeItem{
            cursor: pointer;
            height: 30px;
            width: 100%;
            line-height: 30px;
            text-align: center;
        }
        .chartSelectTypeItemSelected{
            background: #ffe699;
        }
    }
    .chartSelectChartList{
        height: 100%;
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        grid-gap: 10px;
        width: 348px;
        padding: 20px 14px;
        box-sizing: border-box;
        overflow-y: auto;
        overflow-x: hidden;
        .chartSelectChartItem{
            cursor: pointer;
            width: 100px;
            .chartSelectChartItemImg{
                border: 1px solid #748bb4;
                height: 100px;
                box-sizing: border-box;
                img{
                    width: 100%;
                    height: 100%;
                }
            }
            .chartSelectChartItemSelected{
                border: 4px solid #65b94b;

            }
            .chartSelectChartItemLabel{
                text-align: center;
                margin-top: 4px;
                white-space: nowrap;
                text-overflow: ellipsis;
                overflow: hidden;
            }

        }
    }
    ::-webkit-scrollbar {
        background-color:#e5e5e5 ;
        width: 8px;
        height: 8px;
    }
    ::-webkit-scrollbar-thumb {
        background: #999999;
    }
}

</style>
