<template>
    <div class="qtMapViewManagementWrapper">
        <div class="qtMapViewManagementTitle">地图视图管理</div>
        <div class="qtMapViewManagementContainer">
            <qtMapViewManagementTree
                :treeData="treeData"
                :http="http"
                :baseUrl="baseUrl"
                :mapViewTreeData="treeData"
                :maptree="treeData"
            />
            <qtMapViewDialog
                v-show="DialogVisble"
                :style="`position:fixed;top:${pageObj.pageY}px;left:${pageObj.pageX}px`"
                :nodeInfo="nodeInfo"
                :http="http"
                :baseUrl="baseUrl"
                @closechangeViewDialog="closechangeViewDialog()" 
            />
            <changeViewDialogVue 
                class="changeViewDialogVue" 
                ref="changeViewDialogVue"
                v-show="Dialog"
                :TB="TB"
                :http="http"
                :baseUrl="baseUrl"
                @closechangeViewDialog="closechangeViewDialog()" 
                @getViewData="getViewData()"
            />
        </div>
    </div>
</template>

<script>
import qtMapViewDialog from "./qtMapViewDialog.vue";
import pluginsManager from "@p/js/manager";
import qtMapViewManagementTree from "./qtMapViewManagementTree.vue";
import changeViewDialogVue from '@pd/popupbox/qtMapToolBar/components/changeViewDialog.vue';

export default {
    name: "qtMapViewManagement",
    components: { qtMapViewManagementTree, qtMapViewDialog ,changeViewDialogVue},
    props: ["http", "baseUrl"],
    data() {
        return {
            treeData: [],
            nodeInfo: {},
            DialogVisble: false,
            pageObj: { pageY: "",pageX: "",},
            Dialog:false, //新建视图弹框打开关闭
        };
    },
    components: { qtMapViewManagementTree, qtMapViewDialog,changeViewDialogVue },
    methods: {
        handleKeydown(e) {
            if (e.key === "Alt") {
                this.MV.changeClassData('isAltPressed',true);
            }
        },
        handleKeyup(e) {
            if (e.key === "Alt") {
                this.MV.changeClassData('isAltPressed',false);
            }
        },
        closechangeViewDialog(){
            this.Dialog = !this.Dialog
        },
        getViewData(){
            this.MV.H.viewListForChild().then(res => {
                this.treeData = res.data.result.children
            })
        }
    },
    created() {
        this.MV = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: "mapViewAdmin",
        });
        this.MV.viewListForChild();
        //获取树状结构数据
        this.MV.on("mapViewTreeDataChange", (e) => {
            this.treeData = e.children;
        });
        //获取弹窗布尔值
        this.MV.on("DialogVisbleChange", (e) => {
            this.DialogVisble = e;
        });
        //获取弹窗位置
        this.MV.on("pageXChange", (e) => {
            this.pageObj.pageX = e;
        });
        this.MV.on("pageYChange", (e) => {
            this.pageObj.pageY = e;
        });
        document.addEventListener("keydown", this.handleKeydown);
        document.addEventListener("keyup", this.handleKeyup);
        this.TB = pluginsManager.addClass({ 
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'toolbar'
        })
    },
    beforeDestroy() {
        document.removeEventListener("keydown", this.handleKeydown);
        document.removeEventListener("keydown", this.handleKeyup);
    },
    watch: {
        DialogVisble(value) {
            if (value) {
                document.body.addEventListener("click", () => {
                    this.MV.ChangeDialogVisble(false);
                });
            } else {
                document.body.removeEventListener("click", () => {
                    this.MV.ChangeDialogVisble(false);
                });
            }
        },
    },
};
</script>

<style lang="scss" scoped>
.qtMapViewManagementWrapper {
    width:100%;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    .qtMapViewManagementContainer {
        flex: 1;
        height: 100%;
        margin:10px 0px 0px 20px ;
        padding: 10px 10px 0px 10px;
        background-color: #fff;
        border: 1px solid #666;
        overflow-y: auto;
        &::-webkit-scrollbar {
            background-color: #f0f0f0;
            width: 8px;
            height: 8px;
        }
        &::-webkit-scrollbar-track {
            background: initial;
        }
        &::-webkit-scrollbar-thumb {
            background: #ccc;
            border-radius: 20px;
            &:hover {
                background: #aaa;
            }
        }

    }
    .qtMapViewManagementTitle {
        color: #3074b0;
        font-weight: bold;
    }
    .changeViewDialogVue{
        position: absolute;
        top: 510px;
        left:385px;
    }
}
</style>
