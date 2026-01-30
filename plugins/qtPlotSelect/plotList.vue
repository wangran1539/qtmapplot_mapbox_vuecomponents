<template>
    <div class="qtPlotSelectPlotList" v-show="plotList.length">
        <div v-for="(item,index) in plotList" :key="index" class="qtPlotSelectPlotItem" v-html="replacePlotHtml(item)" @click="qtPlotSelectPlotItemClick(item)" :title="item.name">
            
        </div>
    </div>
</template>

<script>
import { replacePlotHtml } from '../utils'

export default {
    name:'qtPlotSelectPlotList',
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
        qtPlotSelectPlotItemClick(item){
            this.$emit('change',`${item.ver}:${item.code}`)
            this.$parent.$emit('change',`${item.ver}:${item.code}`)
            this.$parent.isOpen = false
            this.$parent.isOpened = false
            this.$parent.isIn = false
        }
    }
}
</script>

<style lang="scss" scoped>
.qtPlotSelectPlotList{
    display: flex;
    flex-wrap: wrap;
    padding-bottom: 6px;
    max-height: 200px;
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
    .qtPlotSelectPlotItem{
        width: 60px;
        height: 60px;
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