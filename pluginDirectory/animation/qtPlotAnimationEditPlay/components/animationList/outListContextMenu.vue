<template>
    <qtContextMenu
        :contextMenuList="contextMenuList"
        ref="qtContextMenu"
        @contextMenuItemClick="contextMenuItemClick"
    />
</template>

<script>
import contextMenuMixin from './js/contextMenuMixin'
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
                    this.deleteChapter(contextMenu);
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
            })
        },
    }
}
</script>

<style lang='scss' scoped>

</style>
