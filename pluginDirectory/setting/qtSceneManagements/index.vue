<template>
    <div class="qtSceneManagementWrapper">
        <qtTabs v-model="checkIndex" :tabsList="tabsList" @change="changeIndex"/>
        <div class="qtSceneManagementliBox">
            <div v-if="loading" class="load-mask">
                <div class="loading-spinner">
                    <i class="el-icon-loading"></i>
                    <div>正在上传...</div>
                </div>
            </div>
            <qtSceneManagementTree
                ref="qtSceneManagementTree"
                :bgList="bgList"
                :treeData="treeData"
                :controls="controls"
                :manageType="manageType"
                :http="http"
                :baseUrl="baseUrl"
                :treeIndex="[]"
                :borderListIds="borderListIds"
                @treeEvent="treeEvent"
                @resetName="resetName"
            />
        </div>
        <qtBhShare
            ref="qtBhManageShare"
            :checkMapId="checkMapId"
            :treeData="treeMap"
            :http="http"
            :baseUrl="baseUrl"
            :checkInfo="checkInfo"
            :checkedList="checkedList"
        />
        <!-- 新建分类弹窗 -->
        <qtScenarioManagementDialog
            class="qtScenarioManagementDialog"
            ref="qtScenarioManagementDialog"
            :http="http"
            :baseUrl="baseUrl"
            :scenesInfo="treeData"
        />
        <!-- 右键菜单弹窗 -->
        <qtSceneManagementContextMenu ref="qtSceneManagementContextMenu" :manageType="manageType" :SM="SM"/>
    </div>
</template>
<script>
import qtScenarioManagementDialog from "./qtScenarioManagementDialog.vue";
import qtBhShare from "@p/qtBhShare/index.vue"
import qtSceneManagementTree from "./qtSceneManagementTree.vue";
import pluginsManager from "@p/js/manager";
import qtSceneManagementContextMenu from "./qtSceneManagementContextMenu.vue";

export default {
    name: "qtSceneManagements",
    components: {
        qtSceneManagementTree,
        qtBhShare,
        qtScenarioManagementDialog,
        qtSceneManagementContextMenu,
    },
    props: ["http", "baseUrl"],
    data() {
        return {
            checkedList: [],
            bgList: [],
            treeobj: { draw: [], scene: [], plan: [],},
            isDragge: false,
            isMouseDown: false,
            NodeBehind: "",
            movedNode: {},
            targetNode: {},
            selectList: [],
            checkInfo: { name: "", type: "" },
            treeMap: [],
            checkMapId: "", //选中的树节点的id
            dialogFlag: "synergiaLayer",
            manageType: "draw",
            controls: { expandIds: [] },
            borderListIds: { top: [],bottom: [] },
            treeData: [],
            treeObj: {},
            tabsList: [{ label: "标绘图", name: "draw" },{ label: "态势场景", name: "scene" },{ label: "联播计划", name: "plan" },],
            checkIndex: 'draw',
            viewTreeData:null,//拿到态势场景的树结构数据  这个数据改变了就重新获取树列表
            loading:false, //等待遮罩
        };
    },
    created() {
        pluginsManager.add(this); // 这一行用来注册到refs中 不然后面拿不到refs
        this.SM = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: "SceneManagement",
        });
        this.init(true);
        this.$bus.$on("treeRowMenu", this.treeRowMenu);
    },
    watch: {
        DialogVisble(value) {
            if (value) {
                document.body.addEventListener("click", this.close);
            } else {
                document.body.removeEventListener("click", this.close);
            }
        },
    },
    methods: {
        refreshAll(){
            this.init(false)
            if(this.manageType === "draw"){
                 this.getPlotList()
            }else if(this.manageType === 'scene'){
                this.getClassifyScenarioTree()
            }else{
                this.getScenarioPlanList()
            }
        },
        itemContextmenu(val) {
            let { e, index, item } = val;
            this.$refs.qtSceneManagementContextMenu.itemContextmenu(e,item,index);
        },
        //鼠标点击事件
        NodeClick(val) {
            this.selectList = val;
            this.bgList = val;
        },
        //鼠标滑动事件
        MouseMove(val) {
            if (this.isMouseDown) {
                this.isDragge = true;
                if (this.selectList.length) {
                    //滑动到的节点
                    this.borderListIds = {
                        top: [],
                        bottom: [],
                    };
                    const el = document.getElementById(val.nodeInfo.id);
                    const rect = el.getBoundingClientRect();
                    const mouseY = val.event.clientY;
                    if (mouseY < rect.top + rect.height / 2) {
                        this.borderListIds.top.push(val.nodeInfo.id);
                        this.NodeBehind = 0;
                    }else {
                        this.borderListIds.bottom.push(val.nodeInfo.id);
                        this.NodeBehind = 1;
                    }
                }
            }
        },
        //鼠标抬起事件
        MouseUp(val) {
            this.isMouseDown = false;
            if (this.isDragge) {
                //标绘图
                if (this.manageType == "draw") {
                    //判断点击的是否是叶子节点，只有点击的是叶子节点，selectList才会有值
                    if (this.selectList.length) {
                        //判断抬起时当前鼠标位置对应的节点是分类节点才可以进行
                        if (val.children) {
                            this.selectList.forEach((item) => {
                                item.classifyId = val.id;
                            });
                        } else {
                            if (this.selectList[0].classifyId == val.classifyId) {
                                this.selectList = [];
                                this.borderListIds = { top: [] , bottom: [] };
                                this.bgList = [];
                                this.isDragge = false;
                                return;
                            }
                            this.selectList.forEach((item) => {
                                item.classifyId = val.classifyId;
                            });
                        }
                        this.SM.H.PlotDragged(this.selectList).then((res) => {
                            this.SM.H.getPlotList().then((res) => {
                                this.treeData = res.data.result;
                            });
                        });
                    }
                }else {
                    let sourceIds = this.selectList.map((item) => {
                        return item.id;
                    });
                    //判断鼠标抬起的时候对应节点包含自己
                    if (sourceIds.includes(val.id)) {
                        this.selectList = [];
                        this.borderListIds = { top: [],bottom: []};
                        return;
                    }
                    if (this.selectList.length) {
                        const obj = {
                            behind: this.NodeBehind,
                            sourceIds: sourceIds,
                            targetId: val.id,
                            type: val.children ? 0 : 1,
                        };
                        this.SM.H.SceneDragged(obj).then((res) => {
                            this.SM.H.getClassifyScenarioTree().then((res) => {
                                this.treeData = res.data.result;
                            });
                        });
                    }
                }
                this.selectList = [];
                this.borderListIds = {top: [],bottom: []};
                this.bgList = [];
                this.isDragge = false;
            }
        },
        //鼠标按下事件
        MouseDown(val) {
            this.isMouseDown = true;
        },
        treeEvent({ type, val }) {
            if (this[type]) {
                this[type](val);
            }else {
                console.error(`当前组件的treeEvent没有该类型${type}`);
            }
        },
        //打开新建弹窗
        OpenAddTypeDialog(type) {
            this.$refs.qtScenarioManagementDialog.showAddPlotOraddScenario(type);
        },
        //获取标绘图树
        getPlotList() {
            this.SM.H.getPlotList().then((res) => {
                this.treeData = res.data.result;
            });
        },
        //获取场景树
        getClassifyScenarioTree() {
            this.SM.H.getClassifyScenarioTree().then((res) => {
                this.treeData = res.data.result;
            });
        },
        //获取联播计划树
        getScenarioPlanList() {
            this.SM.H.getScenarioPlanList().then((res) => {
                this.treeData = res.data.result;
            });
        },
        //展示标协同或共享弹窗
        showSynergiaOrShareLayerDialog(name, type, mapId) {
            this.checkInfo.name = name;
            this.checkInfo.type = type;
            this.checkMapId = mapId; //选中标绘图id
            this.SM.H.nodeAdmin().then((res) => {
                this.treeMap = res.data.rows;
            });
            //标绘图
            if (this.checkInfo.name == "plot") {
                if (this.checkInfo.type == "synergiaLayer") {
                    this.SM.H.getCollaborationedUserIds(this.checkMapId).then((res) => {
                            this.checkedList = res.data.result;
                        });
                }
                else {
                    this.SM.H.getSharedUserIds(this.checkMapId).then((res) => {
                        this.checkedList = res.data.result;
                    });
                }
            }
            //态势场景
            else {
                const obj = {
                    shareType: type == "synergiaLayer" ? 2 : 1,
                    scenarioId: this.checkMapId,
                };
                this.SM.H.getScenarioUser(obj).then((res) => {
                    this.checkedList = res.data.result.map((item) => {
                        return item.toUserId;
                    });
                });
            }
            this.$nextTick(() => {
                this.$refs.qtBhManageShare.open();
            });
        },
        //初始化方法
        init(val) {
            this.SM.H.getPlotList().then((res) => {
                this.treeobj["draw"] = res.data.result;
                if(val){
                    this.treeData = this.treeobj["draw"];
                }
            });
            this.SM.H.getClassifyScenarioTree().then((res) => {
                this.treeobj["scene"] = res.data.result;
            });
            this.SM.H.getScenarioPlanList().then((res) => {
                this.treeobj["plan"] = res.data.result;
            });
    
        },
        changeIndex(val) {
            this.init(false)
            this.manageType = val;
            this.treeData = this.treeobj[val];
        },
        resetName(item){
            this.$refs.qtSceneManagementContextMenu.renamePlotMap(false,item)
        }
    },
};
</script>

<style lang="scss" scoped>
.qtSceneManagementWrapper {
    position: relative;
    width: 100%;
    height: calc(100% - 20px);
    padding: 0px 10px 0 20px;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    .qtScenarioManagementDialog {
        position: absolute;
        top: 10px;
        left: 420px;
    }
    .qtSceneManagementliActive {
        height: calc(100% - 100px);
    }
    .qtSceneManagementliBox {
        flex: 1;
        background: #fff;
        margin-bottom: 10px;
        border: 1px solid #666;
        height: calc(100% - 200px);
        overflow-y: auto;
        margin-top: 6px;
        position: relative;
        &::-webkit-scrollbar {
            background-color: #dadada;
            width: 5px;
            height: 2px;
        }

        &::-webkit-scrollbar-thumb {
            background: #c4c4c4;
        }

        .load-mask {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(196, 196, 196, 0.8);
            z-index: 2; 
        }
        .load-mask .loading-spinner {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            text-align: center;
        }
    }
}
</style>