<template>
   <div class="qtAggregationBDGXFWrapper">
        <div class="qtAggregationBDGXFContainer">
            <div class="qtAggregationBDGXFBtnName">编队关系聚合</div>
            <qtSelect class="qtAggregationBDGXFBtn" v-model="isUsed" :selectList="usedStatusList" @change="changeUsedStatus"/>
        </div>
        <zoomLevelStyleTable class="qtAggregationZoomLevelStyleTable" :headList="tableHeadList" :desserts="tableData" type="svg" :AE="AE"  @tdItemClick="tdItemClick" @itemContextmenu="itemContextmenu"/>
        <clickPop :popupMenuList="popupMenuList" :AE="AE" ref="qtAggregationClickPop"   from="BDGXF"/>
        <qtContextMenu
            ref="qtContextMenu"
            contextMenuType="contextMenuType"
            :contextMenuList="contextMenuList"
            :contextMenuTypeConfig="['contextMenu','click']"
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
                {   label: "层级名称",code: "levelName"},
                {   label: "编队/群聚合",code: "layer",type:"groupLevel",display:"text"},
                {   label: "一级样式",code: "id",}, 
                {   label: "二级样式",code: "id",},    
                {   label: "三级样式",code: "id",},   
            ],
            tableData:[],
            popupMenuList:[
                {label:"标号缩放",code:"plotZoom",type:"number"},
                {label:"文字注记",code:"textMark",type:"select",selectList:[{label:"关闭",value:0},{label:"打开",value:1}]},
                {label:"注记缩放",code:"markZoom",type:"number"},
            ],
            contextMenuList: [
                [ { name: "清除" }, ],
                [ {name:"一级",value:1}, {name:"二级",value:2}, {name:"三级",value:3}, {name:"四级",value:4} ]
            ],
            usedStatusList:[ {label: "关闭(默认)",value:0}, {label: "启用",value:1},],
            isUsed:0,
        }
    },
    created(){
        this.tableData = this.AE.FA.BDGXFormationTreeData
        this.AE.on('BDGXFormationTreeDataChange',treeData =>{
            this.tableData = this.AE.FA.BDGXFormationTreeData
        })
        if(this.AE.FA.BDGXFormationTreeTitleData.used !== null){
            this.isUsed = this.AE.FA.BDGXFormationTreeTitleData.used
        }
    },
    methods:{
        tdItemClick(e,item,head,index){
            if(head.type === "groupLevel"){
                item[head.label].contextMenuType="click"
                this.$refs.qtContextMenu.itemContextmenu(e, item[head.label], index);
            }else{
                this.$refs.qtAggregationClickPop.itemPopClick(e,item[head.label],index,head)
            }
        },
        itemContextmenu(e,item,head,index){
            // 右键打开清除按钮 因为这个页面中只有编队这里能够打开
            if(head.type === 'groupLevel' && item[head.label].id){
                item[head.label].contextMenuType="contextMenu"
                this.$refs.qtContextMenu.itemContextmenu(e, item[head.label], index,"head",head);
            }
        },
        async contextMenuItemClick(item, contextMenu,e,) {
            if(item.name==='清除'){
                if(contextMenu.head&&contextMenu.head.type==='groupLevel' && contextMenu.item.id){
                    let idArr = this.tableHeadList.reduce((pre,cur)=>{
                        if(cur.code!=='levelName') pre.push(this.tableData[contextMenu.index][cur.label].id);
                        return pre
                    },[])
                    this.AE.D.styleDeleteBatch(idArr)
                    this.AE.getTypeTreeById()
                } 
            }else{
                const levelPlotEnum = {
                    1:["10:101050201000","",""],
                    2:["10:101020504000","10:101050201000",""],
                    3:["10:101020504000","10:101020504000","10:101020504000"]
                }
                contextMenu.item.layer = item.value
                let styleArr=[contextMenu.item]
                this.tableHeadList.forEach((head,index)=>{
                    if(head.code!=='levelName' && head.type!=='groupLevel'){
                        this.tableData[contextMenu.index][head.label].plotId  = levelPlotEnum[item.value][index-2]
                        styleArr.push(this.tableData[contextMenu.index][head.label])
                    }
                })
                //这个页面只有点击一二三级的时候才保存数据到数据库
                if(contextMenu.item.layer !== undefined){
                    await this.AE.D.styleSaveOrUpdateBatch(styleArr)
                    this.AE.getTypeTreeById()
                }
            }
        },
        changeUsedStatus(e){
            this.AE.FA.changeUsedStatus(e)
        }
    }

}
</script>

<style lang='scss' scoped>
.qtAggregationBDGXFWrapper{
    width: 100%;
    height: 100%;
    .qtAggregationBDGXFContainer{
        display: flex;
        grid-gap: 10px;
        align-items: center;
        margin-top: -10px;
        margin-bottom: 16px;
        .qtAggregationBDGXFBtn{
            padding-left: 10px;
            width: 150px;
            line-height: 30px;
            height: 30px;
        }
    }
    .qtAggregationZoomLevelStyleTable{
        width: 100%;
        height: 100%;
    }
}  
</style>
