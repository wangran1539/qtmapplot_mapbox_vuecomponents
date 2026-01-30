<template>
    <div>
        <chartPreview  v-for="(item,index) in screenChartItems" :key="index" :chartData="chartDataMap[item.bind_id]" :SCT="SCT" :screenChart="item"  :titlePosition="titlePosition" :customStyle="customStyle"/>
    </div>
</template>

<script>
import chartPreview from './chartPreview.vue'
import pluginsManager from '@p/js/manager'

export default {
    name:"qtScreenChart",
    props:["http","baseUrl", 'titlePosition', 'customStyle'],
    components:{chartPreview},
    data(){
        return{
            chartDataMap:{},
            screenChartItems:[],
        }
    },
    created(){
        this.SCT = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: 'statisticalChartThemes'
        })
        this.SCT.on('statisticalChartThemesChartDataChange', e => {
            this.chartDataMap = e
        })
        this.SCT.on('statisticalChartThemesScreenChartItemsChange', e => {
            this.screenChartItems = e
        })
    },
    methods:{

    }
}
</script>

<style lang='scss' scoped>
</style>
