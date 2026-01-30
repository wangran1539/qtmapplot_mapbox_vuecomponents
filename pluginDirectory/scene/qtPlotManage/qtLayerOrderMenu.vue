<template>
    <div class="qtLayerOrderMenuWrapper">
        <qtContextMenu
            ref="qtContextMenu"
            contextMenuType="contextMenuType"
            :contextMenuList="contextMenuList"
            :contextMenuTypeConfig="[1, 2, 3]"
            @contextMenuItemClick="contextMenuItemClick"
        />
    </div>
</template>

<script>
export default {
    name:"qtLayerOrderMenu",
    props:['PM','selectedPlot','scenesId','treeData'],
    data(){
        return {
            typeList:[0,2,3,4,5],
            contextMenuList: [
                [{ name: "顺序层重命名", code: "reNameLayer",},{ type: "Dashline" },{ name: "分配到此顺序层", code: "assignmentLayer", disabled:true },{ type: "Dashline" },{ name: "删除顺序层", code: "settingLayerDelete" }],
                [{ name: "清除分配", code: "settingLayerDelete" }],
                [{ name: "取消引用", code: "settingLayerDelete" }]
            ],
            isDeafaultList:['1','2','3','4','5','6']
        }
    },
    created(){
        this.$bus.$on('qtLayerOrderMenu',this.itemContextmenu)
        this.$bus.$on('assignmentLayer',this.assignmentLayer)
    },
    beforeDestroy() {
        this.$bus.$off("qtLayerOrderMenu", this.itemContextmenu);
        this.$bus.$off("assignmentLayer", this.assignmentLayer);
    },
    watch:{
        selectedPlot(val){
            this.contextMenuList[0][2].disabled = Object.keys(val)==0||!this.typeList.includes(val.type)?true:false
            this.contextMenuList=[...this.contextMenuList]
        }
    },
    methods:{
        //删除节点
        settingLayerDelete(item){
            const obj={
                scenarioId:this.scenesId,
                id:item.id
            }
            this.PM.H.settingLayerDelete(obj).then(res=>{
                //删除图层
                if(item.children){
                    this.PM.MS.sourceLayerManager.removeGroup(item.id)
                    //引用的标绘图
                    if(item.content){
                        const qc=qtPluginsManager.QP.uiInstancesMap.plotManage.PMT.treeDataMap[item.id].children
                        qc.map(i=>{
                            if(i.children){
                                if(i.children.length){
                                    i.children.map(ii=>{
                                        qtPluginsManager.plots[ii.id].resetGroupName()
                                    })
                                }
                            }else{
                                qtPluginsManager.plots[i.id].resetGroupName()
                            }
                        })
                    } else{
                        //有childen的自定义顺序层
                        if(item.children){
                            item.children.map(i=>{
                                if(qtPluginsManager.QP.uiInstancesMap.plotManage.PMT.treeDataMap[i.id]){
                                    const qc=qtPluginsManager.QP.uiInstancesMap.plotManage.PMT.treeDataMap[i.id].children
                                    //编组
                                    if(qc){
                                        if(qc.length){
                                            qc.map(ii=>{
                                                qtPluginsManager.plots[ii.id].resetGroupName()
                                            })
                                        }
                                    }else{
                                        item.children.map(i=>{qtPluginsManager.plots[i.id].resetGroupName()})
                                    }
                                }
                            })
                        }
                    }
                //清除分配
                }else{
                    const qt=qtPluginsManager.QP.uiInstancesMap.plotManage.PMT.treeDataMap[item.id]
                    if(qt.type==3){
                        qtPluginsManager.plots[item.id].resetGroupName()
                    }else{
                        if(qt.children.length){
                            qt.children.map(i=>{
                            qtPluginsManager.plots[i.id].resetGroupName()
                        })
                        }
                    }
                }
                this.$emit('getSettingLayerTree')
            })
        },
        //顺序层重命名
        reNameLayer(item){
            this.$emit('changeRenameInfo',{type:true,nodeInfo:item})
        },
        //分配顺序层
        assignmentLayer(item){
            if(!this.typeList.includes(this.selectedPlot.type)){
                return
            }
            const obj={
                scenarioId:this.scenesId,
                isData:1,
                list:[{id:this.selectedPlot.id,pid:item.id,name:this.selectedPlot.name,content:""}]
            }
            switch (this.selectedPlot.type){
                case 2:obj.list[0].content='plotTreeItemCustomPlot'
                break;
                case 0:
                case 3:obj.list[0].content='plotTreeItemStar'
                break;
                case 4:
                case 5:obj.list[0].content='qtLayerOrderGroup'
                break;
            }
            const isTrue = this.treeData.every(element => element.id !== this.selectedPlot.pid);
            if(!isTrue){
                this.$message.warning("标绘图已存在,请勿重复添加标号!")
                return
            }
            this.PM.H.layerSaveOrUpdate(obj).then(res=>{
                this.$emit('getSettingLayerTree')
                //图层组或编组
                this.PM.PMT.changeEmit('layerId',item.id)
                this.PM.PMT.changeEmit('assignType',true)
                this.PM.PMT.changeGroupName()
                this.PM.PMT.changeEmit('assignType',false)
            })
        },
        contextMenuItemClick(menuItem, contextMenu, e) {
            if (this[menuItem.code]){
                this[menuItem.code](contextMenu.item, e);
            }
        },
        itemContextmenu(e, item, index) {
            //还需增添是否是自定义顺序层标识
            if(item.isDeafault==1){
                return
            }
            if(item.children){
                if(item.content){
                    item.contextMenuType=3
                }else{
                    item.contextMenuType=1
                }
            }else{
                if(this.isDeafaultList.includes(item.pid)){
                    return
                }
                item.contextMenuType=2
            }
            this.$refs.qtContextMenu.itemContextmenu(e, item, index);
        },
    }
}
</script>

<style lang="scss" scoped>

</style>
