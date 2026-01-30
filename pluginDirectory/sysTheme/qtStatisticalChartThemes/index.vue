<template>
    <div class="qtStatisticalChartThemesWrapper">
        <div class="qtStatisticalChartThemesTitle">图表管理</div>
        <div class="qtStatisticalChartThemesTreeContainer">
            <qtStatisticalChartThemesTree ref='chartTree' :SCT="SCT" />
        </div>
        <div class="qtStatisticalChartThemesBtn" @click="createStatisticalChart"> 新建图表 </div>
        <createStatisticalChartDialog class="createStatisticalChartDialog" v-if="statisticalChartVisible" :SCT="SCT" @close="statisticalChartVisible=false"/>
        <qtThemesEdit class="qtThemesEdit" ref="qtThemesEdit" v-if="editingVisible" :SCT="SCT" @close="editingVisible=false" />
    </div>
</template>

<script>
import pluginsManager from '@p/js/manager'
import qtStatisticalChartThemesTree from './components/tree/index.vue'
import createStatisticalChartDialog from './dialog/createStatisticalChart.vue'
import qtThemesEdit from './editing/index.vue'

export default {
    name: 'qtStatisticalChartThemes',
    components: { qtStatisticalChartThemesTree, createStatisticalChartDialog, qtThemesEdit,  },
    props: ['http', 'baseUrl' ,"httpConfig", "customFun"],
    data() {
        return {
            searchText: '',
            copySearchText: '',
            statisticalChartVisible: false,
            editingVisible:false,
            isDel: true,
        }
    },
    watch:{
        httpConfig(val){
            val && this.SCT.D.setHttpConfig(val)
        }
    },
    created() {
        this.SCT = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: 'statisticalChartThemes'
        })
        this.httpConfig && this.SCT.D.setHttpConfig(this.httpConfig)
    },
    mounted(){
        this.isDel = this.customFun ? this.customFun() : true;
        this.$refs.chartTree.setContextMenu(this.isDel);
    },
    methods: {
        createStatisticalChart(){
            this.statisticalChartVisible=true
        },
        chartItemEdit(chartItem) {
            this.editingVisible = true;
            this.$nextTick(() => {
                this.$refs.qtThemesEdit.open(chartItem)
            })
        }


    }
}
</script>

<style lang="scss" scoped>
.qtStatisticalChartThemesWrapper {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    .qtStatisticalChartThemesTitle{
        color: #3074b0;
        font-weight: bold;
    }
    .qtStatisticalChartThemesTreeContainer {
        margin: 10px 0 0 20px;
        flex: 1;
        border: 1px solid #737373;
        background: #fff;

    }
  
    .qtStatisticalChartThemesBtn {
        height: 30px;
        border: 1px solid #4d4d4d;
        background: #e6e6e6;
        border-radius: 6px;
        cursor: pointer;
        user-select: none;
        display: flex;
        justify-content: center;
        align-items: center;
        width: 140px;
        margin: 10px 0 100px 20px;
    }
    .createStatisticalChartDialog {
            width: 560px;
            position: absolute;
            left: calc(100% + 10px);
            top: 10px;
            z-index: 1;
    }
    .qtThemesEdit{
        position: absolute;
        left: 100%;
        top: 0;
        width: 680px;
        height: 100%; 
    }
}
</style>