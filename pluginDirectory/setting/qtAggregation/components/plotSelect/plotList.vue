<template>
    <div class="qtAggregationPlotList">
        <div v-for="(item,index) in plotList" :key="index" class="qtAggregationPlotListItem" v-html="replacePlotHtml(item)" @click.stop="plotListItemClick(item)" :title="item.name"> </div>
    </div>
</template>

<script>
import { replacePlotHtml } from '@p/utils.js'

export default {
    data(){
        return {
            plotList:[]
        }
    },
    methods:{
        setList(list){
            this.plotList = list
        },
        replacePlotHtml(item){
            return replacePlotHtml(item.html).replace('<%=height%>px','100%')
        },
        plotListItemClick(item){
            this.$emit("plotChange",`${item.ver}:${item.code}`)
        }
    }
}
</script>

<style lang="scss" scoped>
.qtAggregationPlotList{
    display: flex;
    flex-wrap: wrap;
    padding-bottom: 6px;
    overflow-x: hidden;
    overflow-y: auto;
    &::-webkit-scrollbar {
        background-color: #dadada;
        width: 5px;
        height: 2px;
    }
    &::-webkit-scrollbar-thumb {
        background: #c4c4c4;
    }
    .qtAggregationPlotListItem{
        width: 50px;
        height: 50px;
        border-right: solid 1px #8e8e8e;
        border-bottom: solid 1px #8e8e8e;
        cursor: pointer;
        user-select: none;
        ::v-deep div {
            width: 100%;
            height: 100%;
            padding: 6px;
            box-sizing: border-box;
            svg {
                height: 100%;
                width: 100%;
            }
        }
    }
}
</style>