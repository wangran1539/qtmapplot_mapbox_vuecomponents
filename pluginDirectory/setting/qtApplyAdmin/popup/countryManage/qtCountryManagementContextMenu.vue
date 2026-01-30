<template>
    <div class="qtCountryManagementContextMenuWrapper">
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
import pluginsManager from "@p/js/manager";

export default {
    name: "qtCountryManagementContextMenu",
    data() {
        return {
            selectList:[],
            contextMenuList: [
                [{ name: "删除", code: "deleteuserNation" }],
                [{ name: "新建自定义", code: "newUserNation" }],
                [{ name: "重命名", code: "reNameCustmize" },{ name: "删除", code: "deleteuserNation" },],
            ],
        };
    },
    created() {
        this.CM = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: "countryManagement",
        });
        this.CM.on('selectListChange',e=>{
            this.selectList=e
        })
        this.$bus.$on("qtCountryitemContextmenu", this.itemContextmenu);
    },
    beforeDestroy() {
        this.$bus.$off("qtCountryitemContextmenu", this.itemContextmenu);
    },
    methods: {
        reNameCustmize(contextMenu){
            this.CM.changeClassData('renameType',true)
            this.CM.changeClassData('reNameObj',contextMenu.item)
        },
        //新建自定义
        newUserNation(){
            const obj={ 
                type:2,
                name:'新定义'
            }
            this.CM.saveUserNation([obj]).then(res=>{
                this.CM.getUserNationList();
            })
        },
        deleteuserNation() {
            const idList=this.selectList.map(i=>{
                return i.id
            })
            this.CM.H.deleteuserNation(idList).then((res) => {
                this.CM.getUserNationList();
            });
        },
        contextMenuItemClick(item, contextMenu, e) {
            if (this[item.code]){
                this[item.code](contextMenu, e);
            }
        },
        itemContextmenu(e, item, index) {
            if (item.type == 1) {
                if (item.children) {
                    return;
                } else {
                    item.contextMenuType = 1;
                }
            } else {
                item.contextMenuType = item.children ? 2 : 3;
            }
            this.$refs.qtContextMenu.itemContextmenu(e, item, index);
        },
    },
};
</script>

<style>
</style>