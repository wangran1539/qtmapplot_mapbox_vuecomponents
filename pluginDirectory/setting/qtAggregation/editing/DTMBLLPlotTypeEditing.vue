<template>
   <div class="qtAggregationDTMBLLPTEWrapper">
        <div class="qtAggregationDTMBLLPTEBtnContainer">
            <div class="qtAggregationDTMBLLPTEBtnItem">
                <label class="qtAggregationDTMBLLPTEBtnItemLabel">展开</label>
                <qtSelect class="qtAggregationDTMBLLPTEBtnItemSelect" v-model="expandLevel" :selectList="expandLevelList" @change="expandLevelChange"/>
            </div>
            <div class="qtAggregationDTMBLLPTEBtnItem">
                <label class="qtAggregationDTMBLLPTEBtnItemLabel">国家/地区</label>
                <qtSelect 
                    class="qtAggregationDTMBLLPTEBtnItemSelect" 
                    v-model="areaId" 
                    :selectList="AE&&AE.DATAPASSAGE('countryManagement','countryList')?[{nameShort:'全部',id:'all'},...AE.DATAPASSAGE('countryManagement','countryList')]:[{nameShort:'全部',id:'all'}]" :defaultProps="{label:'nameShort',value:'id'}" 
                    @change="areaSelect"/>
            </div>
            <searchInput class="qtAggregationDTMBLLPTESearchInput" :AE="AE" :treeData="tableData" @search="search" @searchHighlightIndexChange="searchHighlightIndexChange"/>
            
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
        <qtSwPlotListPop 
            v-if="modelSelectVisible"
            :title="'三维简模'"
            :http="AE.R"
            :baseUrl="AE.UC"
            @checkSwPLotIcon="checkSwPLotIcon"
            @cancel='modelSelectVisible=false'
        />
        <qtContextMenu
            ref="qtContextMenu"
            contextMenuType="contextMenuType"
            :contextMenuList="contextMenuList"
            :contextMenuTypeConfig="['contextMenu','click']"
            @contextMenuItemClick="contextMenuItemClick"/> 
   </div>
</template>

<script>
import plotTypeStyleTable from "../components/plotTypeStyleTable.vue"
import searchInput from "../components/searchInput.vue"
import plotSelect from "../components/plotSelect/index.vue"


export default {
    props:["AE"],
    components:{ plotTypeStyleTable, searchInput, plotSelect },
    data(){
        return{
            searchKey:"",
            searchHighlightIndex:undefined,
            expandLevel:1,
            expandLevelList:[{label:"一级",value:1},{label:"二级",value:2},{label:"三级",value:3},{label:"四级",value:4}],
            expandIds:[],
            tableHeadList: [
                { label: "类别与型号", code: "name",},
                { label: "聚合等级", code: "groupLevel",type:"groupLevel"},
                { label: "军标", code: "plotId",},
                { label: "象形", code: "plotId",}, 
                { label: "概略", code: "plotId",},    
                { label: "极简", code: "plotId",}, 
                { label: "编队/群", code: "plotId",}, 
                { label: "三维", code: "plotId",type:"model"}, 
               
            ],
            tableData:[],
            contextMenuList: [
                [ { name: "清除" }],
                [ {name:"一级",value:1}, {name:"二级",value:2}, {name:"三级",value:3}, {name:"四级",value:4} ]
            ],
            diaShow:false,
            areaId:'all',
            modelSelectVisible:false,
            modelSelectItem:null
        }
    },
    created(){
        this.tableData = JSON.parse(JSON.stringify(this.AE.ZA.DTMBLLPlotTypeTreeData))
        this.AE.on('DTMBLLPlotTypeTreeDataChange',treeData =>{
            this.tableData = JSON.parse(JSON.stringify(this.AE.ZA.DTMBLLPlotTypeTreeData))
        })
        this.expandLevelChange(1)
    },
    methods:{
        expandChange(ids,addFlag = true){
            if(addFlag){
                this.expandIds = [ ...this.expandIds, ...ids ]
            }else{
                this.expandIds = this.expandIds.filter(v=>!ids.includes(v))
            }
        },
        expandLevelChange(val){
            this.AE.U.eachTreeData({tree:this.tableData,callback:(item,indexs,parent)=>{
                if(indexs.length<=val){
                    if(!this.expandIds.includes(item.id))this.expandChange([item.id],true)
                }else{
                    this.expandChange([item.id],false)
                }
            }})
        },
        areaSelect(areaId){
            this.tableData=areaId ==='all'? JSON.parse(JSON.stringify(this.AE.ZA.DTMBLLPlotTypeTreeData)):this.areaFilter(areaId,this.tableData)
        },
        areaFilter(areaId,data){
            return data.filter((item)=>{
                if(item.children && item.children.length>0){
                   item.children= this.areaFilter(areaId,item.children)
                }
                return item.children&&item.children.length>0 || item.countryCode===areaId
            })
        },
        tdItemClick(e,item,head,index){
            if(head.type==='groupLevel'){
                item.contextMenuType="click"
                this.$refs.qtContextMenu.itemContextmenu(e, item, index);
            }else if(head.type==='model'){
                this.modelSelectVisible=true;
                this.modelSelectItem=item[head.label]
            }else{
                this.$refs.plotSelect.itemPlotSelect(e, item[head.label], index,head.label==='编队/群');
            }
        },
        itemContextmenu(e,item,head,index){
            if(head.type === 'groupLevel'){
                item.contextMenuType="contextMenu"
                this.$refs.qtContextMenu.itemContextmenu(e, item, index,"head",head);
            }else if(item[head.label]&&item[head.label].id) {
                item[head.label].contextMenuType="contextMenu"
                this.$refs.qtContextMenu.itemContextmenu(e, item[head.label], index);
            }
        },
        async contextMenuItemClick(item, contextMenu,e) {
            if(item.name==='清除' && contextMenu.item.id){
                if(contextMenu.head&&contextMenu.head.type==='groupLevel'){
                    contextMenu.item.groupLevel=0
                    await this.AE.D.managerSaveOrUpdateBatch([contextMenu.item])
                }else{
                    this.AE.D.styleDeleteBatch([contextMenu.item.id])
                }
                this.AE.getTypeTreeById()  
            }else{
                contextMenu.item.groupLevel=item.value
                await this.AE.D.managerSaveOrUpdateBatch([contextMenu.item])
                this.AE.getTypeTreeById()  
            }
        },
        async checkSwPLotIcon(val){
            if(!val)return
            this.modelSelectItem.plotId=val.id;
            this.modelSelectVisible=false
            const data = await this.AE.D.styleSaveOrUpdateBatch([this.modelSelectItem])
            this.AE.getTypeTreeById()  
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
    }

}
</script>

<style lang='scss' scoped>
.qtAggregationDTMBLLPTEWrapper{
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    .qtAggregationDTMBLLPTEBtnContainer{
        display: flex;
        margin-bottom: 10px;
        grid-gap: 14px;
        .qtAggregationDTMBLLPTEBtnItem{
            display: flex;
            grid-gap: 10px;
            height: 100%;
            align-items: center;
            .qtAggregationDTMBLLPTEBtnItemSelect{
                height: 100%;
                width: 100px;
            }
        }
        .qtAggregationDTMBLLPTESearchInput{
            flex: 1;
        }
        
    }
    .qtAggregationPlotTypeStyleTable{
        width: 100%;
        flex: 1;
    }
}
    
</style>
