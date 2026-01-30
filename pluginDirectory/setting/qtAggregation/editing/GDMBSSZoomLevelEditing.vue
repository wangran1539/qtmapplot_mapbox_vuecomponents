<template>
   <div class="qtAggregationGDMBSSZLEWrapper">
        <zoomLevelStyleTable class="qtAggregationZoomLevelStyleTable" :headList="tableHeadList" :desserts="tableData" type="svg" :AE="AE" :plotTypeSvgConfig="plotTypeSvgConfig" @tdItemClick="tdItemClick" @itemContextmenu="itemContextmenu" />
        <clickPop :popupMenuList="popupMenuList" ref="qtAggregationClickPop" @clickPopSave="clickPopSave"/>
        <qtContextMenu
            :contextMenuList="contextMenuList"
            ref="qtContextMenu"
            @contextMenuItemClick="contextMenuItemClick"/>
   </div>
</template>

<script>
import zoomLevelStyleTable from "../components/zoomLevelStyleTable.vue"
import clickPop from "../components/clickPop.vue"

export default {
    props:["AE"],
    components:{ zoomLevelStyleTable, clickPop},
    data(){
        return{
            tableHeadList: [
                { label: "层级名称", code: "levelName",},
                { label: "一级", code: "id", },
                { label: "二级", code: "id", }, 
                { label: "三级",  code: "id", },    
                { label: "四级", code: "id", },          
            ],
            tableData:[],
            popupMenuList:[
                {label:"标号类型",code:"typeId",type:"select",selectList:[ {label:"标准标号",value:"1823195866042085377"},{label:"象形标号",value:"1821440127908904961"}, {label:"概略标号",value:"1823197710638264321"},{label:"极简标号",value:"1836700235802763265"}]},
                {label:"标号缩放",code:"plotZoom",type:"number"},
                {label:"文字注记",code:"textMark",type:"select",selectList:[ {label:"关闭",value:0},{label:"打开",value:1}]},
                {label:"注记缩放",code:"markZoom",type:"number"},
            ],
            contextMenuList: [
                [ { name: "清除" }, ],
            ],
            plotTypeSvgConfig:{
                "1823195866042085377":"10:002020302700",
                "1821440127908904961":"10:103020609000",
                "1823197710638264321":"10:101060104000",
                "1836700235802763265":"10:101020702001",
            }
        }
    },
    created(){
        this.tableData = this.AE.ZA.GDMBSSZoomLevelTreeData
        this.AE.on('GDMBSSZoomLevelTreeDataChange',treeData =>{
            this.tableData = this.AE.ZA.GDMBSSZoomLevelTreeData
        })
    },
    methods:{
        tdItemClick(e,item,head,index){
            let defaultValueObj=this.getPopupDefaultValue(index-1,"id",head)
            this.$refs.qtAggregationClickPop.itemPopClick(e,item[head.label],index,!item[head.label].id,defaultValueObj)
        },
        getPopupDefaultValue(index,key,head){
            let defaultValueObj={}
            if(index<0)return defaultValueObj
            if(this.tableData[index][head.label][key]){
                this.popupMenuList.forEach(item=>{
                    defaultValueObj[item.code]=this.tableData[index][head.label][item.code]
                })
                
            }else{
                index--
               defaultValueObj=this.getPopupDefaultValue(index,key,head)
            }
            return defaultValueObj
        },
        itemContextmenu(e,item,head,index){
            if(item[head.label].id) this.$refs.qtContextMenu.itemContextmenu(e, item[head.label], index);
        },
        async clickPopSave(popupMenu){
            const data = await this.AE.D.styleSaveOrUpdateBatch([popupMenu.item])
            this.AE.getTypeTreeById()  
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
    }

}
</script>

<style lang='scss' scoped>
.qtAggregationGDMBSSZLEWrapper{
    width: 100%;
    height: 100%;
    .qtAggregationZoomLevelStyleTable{
        width: 100%;
        height: 100%;
    }
}
    
</style>
