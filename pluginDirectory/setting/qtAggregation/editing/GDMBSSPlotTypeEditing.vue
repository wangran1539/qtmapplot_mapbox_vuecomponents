<template>
   <div class="qtAggregationGDMBSSPTEWrapper">
        <div class="qtAggregationGDMBSSPTESearchContainer">
            <label class="qtAggregationGDMBSSPTESearchLabel">搜索</label>
            <searchInput :AE="AE" :treeData="tableData" @search="search" @searchHighlightIndexChange="searchHighlightIndexChange"/>
        </div>
        <plotTypeStyleTable
            class="qtAggregationPlotTypeStyleTable"
            ref="qtAggregationPlotTypeStyleTable"
            v-model="tableData"
            :AE="AE"
            :headList="tableHeadList"
            :searchKey="searchKey" 
            :highlightIndex="searchHighlightIndex"
            :expandIds="expandIds"
            @itemContextmenu="itemContextmenu"
            @tdItemClick="tdItemClick"
            @expandChange="expandChange"/>
        <plotSelect ref="plotSelect" :AE="AE"  @plotSelectSave="plotSelectSave"/>
        
        <qtContextMenu
            :contextMenuList="contextMenuList"
            ref="qtContextMenu"
            @contextMenuItemClick="contextMenuItemClick"/>
        <GDMBSSPlotTypeDia class="qtGDMBSSPlotTypeDialog" ref="GDMBSSPlotTypeDia" v-if="diaShow" :AE="AE" :diaData="diaData"  @close="close" />
   </div>
</template>

<script>
import plotTypeStyleTable from "../components/plotTypeStyleTable.vue"
import GDMBSSPlotTypeDia from "../components/GDMBSSPlotTypeDia.vue"
import searchInput from "../components/searchInput.vue"
import plotSelect from "../components/plotSelect/index.vue"
export default {
    props:["AE"],
    components:{ plotTypeStyleTable,searchInput,GDMBSSPlotTypeDia,plotSelect},
    data(){
        return{
            searchKey:"",
            searchHighlightIndex:undefined,
            tableHeadList: [
                { label: "类型", code: "name",},
                { label: "军标", code: "plotId",},
                { label: "象形", code: "plotId",}, 
                { label: "概略", code: "plotId",},    
                { label: "极简", code: "plotId",}, 
                { label: "分级", code: "id", type:"option"},     
            ],
            tableData:[],
            contextMenuList: [
                [ { name: "清除" }, ],
            ],
            diaShow:false,
            diaData:null,
            expandIds:[],
        }
    },
    created(){
        this.tableData = this.AE.ZA.GDMBSSPlotTypeTreeData
        this.AE.on('GDMBSSPlotTypeTreeDataChange',treeData =>{
            this.tableData = this.AE.ZA.GDMBSSPlotTypeTreeData
        })
    },
    methods:{
        expandChange(ids,addFlag = true){
            if(addFlag){
                this.expandIds = [ ...this.expandIds, ...ids ]
            }else{
                this.expandIds = this.expandIds.filter(v=>!ids.includes(v))
            }
        },
        tdItemClick(e,item,head,index,ind){
            this.diaData = item
            if(head.type && head.type==='option'){
                this.openDia()
            }else{
                this.$refs.plotSelect.itemPlotSelect(e, item[head.label], index);
            }
        },
        itemContextmenu(e,item,head,index){
            if(item[head.label]&&item[head.label].id) this.$refs.qtContextMenu.itemContextmenu(e, item[head.label], index);
        },
        contextMenuItemClick(item, contextMenu,e) {
            switch (item.name) {
                case "清除":
                    if(contextMenu.item.id){
                        this.AE.D.styleDeleteBatch([contextMenu.item.id])
                        this.AE.getTypeTreeById()  
                    }
                    break;
            }
        },
        async plotSelectSave(plotSelectMenu){
            const data = await this.AE.D.styleSaveOrUpdateBatch([plotSelectMenu.item])
            this.AE.getTypeTreeById()  
        },
        searchHighlightIndexChange(highlightIndex){
            this.searchHighlightIndex = highlightIndex
        },
        search(searchKey){
            this.searchKey = searchKey
        },
        openDia(){
            this.diaShow = true
        },
        close(){
            this.diaShow = false
        },
    }
}
</script>

<style lang='scss' scoped>
.qtAggregationGDMBSSPTEWrapper{
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    .qtAggregationGDMBSSPTESearchContainer{
        display: flex;
        margin-bottom: 10px;
        align-items: center;
        grid-gap: 10px;
    }
    .qtAggregationPlotTypeStyleTable{
        width: 100%;
        flex: 1;
    }
  
    .qtGDMBSSPlotTypeDialog{
        position: absolute;
        top: 14%;
        left: calc(100% + 10px);
        width: 360px;
    }
}
    
</style>
