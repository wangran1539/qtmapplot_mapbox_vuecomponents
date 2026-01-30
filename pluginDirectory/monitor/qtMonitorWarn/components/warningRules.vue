<template>
    <div class="warningRulesWrapper">
        <div class="warningRulesTitle">预警规则</div>
        <div class="warningRulesContainer" @contextmenu.prevent="bgClick($event)">
            <warningRulesTree
                :http="http"
                :baseUrl="baseUrl"
                :treeData="warningRulesTreeData"
                :selectList="selectList"
                :MW="MW"
                @treeEvent="treeEvent"
            />
        </div>
        <button class="warningRulesBtn" @click="openDialog('new')">新建预警规则</button>
        <newWarningRulesDialog
            v-if="isShowDialog"
            :http="http"
            :baseUrl="baseUrl"
            :MW="MW"
            :RM="RM"
            :CC="CC"
            :dialogType="dialogType"
            :newRuleData="newRuleData"
        />
        <warnnigRulesContenxtMenu :MW="MW" @openDialog="openDialog" />
    </div>
</template>

<script>
import warningRulesTree from "./warningRulesTree.vue";
import newWarningRulesDialog from "./newWarningRulesDialog.vue";
import warnnigRulesContenxtMenu from "./warnnigRulesContenxtMenu.vue";
export default {
    name: "warningRules",
    props: ["http", "baseUrl", "MW", "RM","CC"],
    components: { warningRulesTree, newWarningRulesDialog, warnnigRulesContenxtMenu,},
    data() {
        return {
            newRuleData: {
                name: "",
                geoJson: "",
                categoryId: "",
                ruleList: "",
                areaId: "",
                alertLevel: "",
                alertType: "",
                distanceMetre: 0,
                alertTarget: "",
            },
            dialogType: "new",
            selectList: [],
            isShowDialog: false,
            warningRulesTreeData: [],
        };
    },
    created() {
        this.MW.on("warningRulesListChange", (e) => {
            this.warningRulesTreeData = e;
        });
        this.MW.refreshTree();
    },
    methods: {
        openDialog(type, val) {
            this.dialogType = type;
            if (type === "new") {
                this.newRuleData = {
                    name: "",
                    geoJson: "",
                    categoryId: this.MW.ruleCategoryList[0]["value"],
                    ruleList: "",
                    areaId: "",
                    alertLevel: 1,
                    alertType: 1,
                    distanceMetre: 10,
                    alertTarget:["全部"],
                    country:[" "],
                };
            } else {
                if(!val["alertTarget"]){
                    val["alertTarget"] = ["全部"]
                }
                if(!val["country"]){
                    val["country"] = [" "]
                }
                this.newRuleData = val;
            }
            this.isShowDialog = true;
        },
        bgClick(e) {
            if (this.warningRulesTreeData.length === 0) {
                this.$bus.$emit("warningRulesitemContextmenu", {e: e,item: {},index: 0,});
            }
        },
        treeEvent({ type, val }) {
            if (this[type]) {
                this[type](val);
            } else {
                console.warn(`当前组件中没有${type}方法`);
            }
        },
        nodeClick({ e, item, index }) {
            if (item.children) {
                return;
            }
            this.selectList = [];
            this.selectList.push(item);
        },
    },
};
</script>

<style lang='scss' scoped>
.warningRulesWrapper {
    margin-top: 20px;
    width: 100%;
    .warningRulesTitle {
        color: #3074b0;
        font-weight: bold;
    }
    .warningRulesContainer {
        border: #868686 solid 1px;
        width: 90%;
        height: 380px;
        margin: 10px auto;
        background-color: #fff;
        overflow-y: auto;
        &::-webkit-scrollbar {
            background-color: #dadada;
            width: 5px;
            height: 2px;
        }
        &::-webkit-scrollbar-thumb {
            background: #c4c4c4;
        }
    }
    .warningRulesBtn {
        height: 30px;
        border: 1px solid #4d4d4d;
        background: #e6e6e6;
        border-radius: 6px;
        cursor: pointer;
        user-select: none;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 0 20px;
        margin: 0 auto;
    }
}
</style>