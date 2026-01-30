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
    name: "warnnigRulesContenxtMenu",
    props: ["MW"],
    data() {
        return {
            contextMenuList: [
                [{ name: "新建类别", code: "newRuleCategory" }],
                [
                    { name: "新建类别", code: "newRuleCategory" },
                    { type: "Dashline" },
                    { name: "修改类别名称", code: "reRuleName" },
                    { type: "Dashline" },
                    { name: "删除类别", code: "deleteCategoryRule" },
                ],
                [
                    { name: "修改规则名称", code: "reRuleName" },
                    { name: "编辑规则", code: "editRule" },
                    { type: "Dashline" },
                    { name: "删除规则", code: "deleteRule" },
                ],
            ],
        };
    },
    created() {
        this.$bus.$on("warningRulesitemContextmenu", this.itemContextmenu);
    },
    beforeDestroy() {
        this.$bus.$off("warningRulesitemContextmenu", this.itemContextmenu);
    },
    methods: {
        deleteRule(item) {
            this.MW.H.deleteRule(item.id).then((res) => {
                this.MW.refreshTree();
            });
        },
        editRule(item) {
            this.MW.H.getRuleInfo(item.id).then((res) => {
                const obj = { ...res.data.data };
                obj.alertTarget = JSON.parse(obj.ruleList).alertTarget;
                this.$emit("openDialog", "edit", obj);
            });
        },
        deleteCategoryRule(item) {
            this.MW.H.deleteCategoryRule(item.id).then((res) => {
                this.MW.refreshTree();
            });
        },
        reRuleName(item) {
            this.MW.changeData("reNameObj", { id: item.id, name: item.name });
        },
        newRuleCategory(item, e) {
            const obj = {
                name: "新规则分类",
            };
            this.MW.H.upsertRuleCategory(obj).then((res) => {
                this.MW.refreshTree();
            });
        },
        contextMenuItemClick(item, contextMenu, e) {
            if (this[item.code]) {
                this[item.code](contextMenu.item, e);
            }
        },
        itemContextmenu({ e, item, index }) {
            if (Object.keys(item) == 0) {
                item.contextMenuType = 1;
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