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
export default {
    name: "qtRegionManageContextMenu",
    props: ["RM"],
    data() {
        return {
            contextMenuList: [
                [
                    { name: "新建类别", code: "newAreaCategory" },
                    { type: "Dashline" },
                    { name: "修改类别名称", code: "reAreaName" },
                    { type: "Dashline" },
                    { name: "删除类别", code: "deleteCategory" },
                ],
                [
                    { name: "修改区域名称", code: "reAreaName" },
                    { type: "Dashline" },
                    { name: "编辑区域", code: "editArea" },
                    { type: "Dashline" },
                    { name: "删除区域", code: "deleteArea" },
                ],
                [{ name: "新建类别", code: "newAreaCategory" }],
            ],
        };
    },
    created() {
        this.$bus.$on("qtRegionManageitemContextmenu", this.itemContextmenu);
    },
    beforeDestroy() {
        this.$bus.$off("qtRegionManageitemContextmenu", this.itemContextmenu);
    },
    methods: {
        deleteArea(item) {
            this.RM.H.deleteArea(item.id).then((res) => {
                this.$emit('removeRegion',item.id)
                this.RM.refreshTree();
            });
        },
        //新建分类
        newAreaCategory() {
            const obj = {
                name: "新的类别",
            };
            this.RM.H.upsertAreaCategory(obj).then((res) => {
                this.$message.success("新建分类成功");
                this.RM.refreshTree();
            });
        },
        //删除类别
        deleteCategory(item, e) {
            this.RM.H.deleteCategory(item.id).then((res) => {
                this.RM.refreshTree();
            });
        },
        reAreaName(item) {
            this.RM.changeData("reNameObj", { id: item.id, name: item.name });
        },
        editArea(item, e) {
            this.RM.H.getAreaInfo(item.id).then(res=>{
                const regionForm=res.data.data
                regionForm.type=1
                regionForm.geoJson=JSON.parse(regionForm.geoJson)
                this.$emit('updateData',{type:"formData",val:res.data.data})
                this.$emit('updateData',{type:"isShowNewRegionDialog",val:true})
                this.$emit('updateData',{type:"dialogType",val:"编辑"})
            })
        },
        contextMenuItemClick(item, contextMenu, e) {
            if (this[item.code]) {
                this[item.code](contextMenu.item, e);
            }
        },
        itemContextmenu({ e, item, index }) {
            item.contextMenuType = item.children ? 1 : 2;
            if (!item.name) {
                item.contextMenuType = 3;
            }
            this.$refs.qtContextMenu.itemContextmenu(e, item, index);
        },
    },
};
</script>

<style>
</style>