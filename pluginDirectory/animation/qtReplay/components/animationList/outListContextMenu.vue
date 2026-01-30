<template>
    <qtContextMenu
        :contextMenuList="contextMenuList"
        ref="qtContextMenu"
        @contextMenuItemClick="contextMenuItemClick"
    />
</template>

<script>
import contextMenuMixin from '@pd/animation/qtReplay/components/animationList/js/contextMenuMixin'
export default {
    props:['A'],
    mixins: [contextMenuMixin],
    data(){
        return{
            contextMenuItem:null,
            contextMenuList: [
                [
                    { name: "章节重命名" },
                    { type: "Dashline" },
                    { name: "删除" },
                ]
            ],
        }
    },
    methods:{
        contextMenuItemClick(item, contextMenu,e) {
            this.contextMenuItem=contextMenu;
            switch (item.name) {
                case "删除":
                    this.$confirm('确定要删除当前复盘分支吗？', '删除提示',{
                        confirmButtonText: "确定",
                        cancelButtonText:"取消",
                        type: "warning",
                        center: true,
                    }).then(()=>{
                        this.$refs.qtContextMenu.closeMenu()
                        this.deleteChapter(contextMenu);
                    }).catch(()=>{
                        this.$refs.qtContextMenu.closeMenu()
                    })
                    break;
                case "章节重命名":
                    let dom = contextMenu.event.target.offsetParent.getElementsByClassName("qtPlotAnimationOutListItemName")[contextMenu.index]
                    this.resetName(e,dom,contextMenu.item,'chapter')
                    break;
            }
        },
        itemContextmenu(e, item, index) {
            this.$refs.qtContextMenu.itemContextmenu(e, item, index);
        },
        deleteChapter(contextMenu){
             this.A.H.deleteChapter({id:contextMenu.item.id}).then(res=>{
                    this.A.refreshOutList()
                    this.$message({type: 'success', message:"删除复盘成功"})
                })
        },
    }
}
</script>

<style lang='scss' scoped>

</style>
