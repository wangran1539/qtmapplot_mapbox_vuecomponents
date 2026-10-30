<template>
    <div class="qtShare" v-if="contentCheck" v-drag>
        <div class="shareHeader">
            <div class="shareHeaderTitle">
                协同共享
            </div>
        </div>
        <div class="shareContainer"  @mousedown.stop>
            <el-input v-model="filterText" placeholder="请输入用户名搜索" size="small"/>
            <div class="containerTop">
                <div class="treeBorder">
                    <qtShareTree
                        class="qtTree qtTree_list"
                        :treeData="filterList"
                        @nodeObj="nodeObj"
                        :checkedList="checkedList"
                    />
                </div>
            </div>
            <div
                calss="containerBottom"
                style="
                    display: flex;
                    padding-top: 10px;
                    justify-content: space-evenly;
                "
            >
                <div class="plotMapManagementBtn" @click="Save">确定</div>
                <div class="plotMapManagementBtn" @click="close">取消</div>
            </div>
            <div></div>
        </div>
    </div>
</template>

<script>
import pluginsManager from "@p/js/manager";
import * as modelManagerApi from "../http/qtModelManagerApi";
import { nodeToShare, nodeToShareGroup } from "../http/qtPlotMapManagement";
import qtShareTree from "../qtShareTree/index.vue";
export default {
    props:{
        http:{},
        baseUrl:{},
        checkMapId:{type:String,default:()=>{return ''}},
        treeData:{type:Array,default:()=>{return []}},
        checkInfo:{type:Object,default:()=>{return {}}},
        checkedList:{type:Array,default:()=>{return []}}
    },
    components: { qtShareTree },
    data() {
        return {
            defaultProps: {
                label: "nickName",
            },
            contentCheck: false,
            filterText: "",
            // filterList:[]
        };
    },
    created() {
        pluginsManager.add(this);
        this.SM = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: "SceneManagement",
        });
    },
    computed:{
        filterList(){
            return this.fuzzySearch(this.filterText,this.treeData)
        }
    },
    methods: {
        Save() {
            if (this.checkInfo.name == "plot") {
                this.SavePlot();
            } else {
                this.SaveScene();
            }
        },
        //态势场景
        SaveScene() {
            let obj = []
            let msg = ""
            if(this.checkedList.length){
                obj = this.checkedList.map((v) => {
                    return {
                        scenarioId: this.checkMapId,
                        shareType: (this.checkInfo.type == "synergiaLayer" ? 2 : 1),
                        toUserId: v,
                    };
                });
                msg = "分享成功!"
            }else{
                obj = [{
                        scenarioId: this.checkMapId,
                        shareType: (this.checkInfo.type == "synergiaLayer" ? 2 : 1),
                        toUserId: null,
                    }]
                msg = "取消分享成功!"
            }
            
            this.SM.H.ScenetsRScenarioUser(obj).then(
                (res) => {
                    this.$message.success(msg);
                    qtPluginsManager.refs.qtSceneManagements.getClassifyScenarioTree();
                    this.close();
                }
            );
        },
        //标绘图
        SavePlot() {
            //访问接口
            let viewIds = "";
            let writeIds = "";
            if (this.checkInfo.type == "share") {
                viewIds = this.checkedList.toString();
            } else {
                writeIds = this.checkedList.toString();
            }
            let parmas = {
                viewIds: viewIds,
                writeIds: writeIds,
                nodeId: this.checkMapId,
            };
            // 共享走老接口，协同走新的按组接口
            const api = this.checkInfo.type == "share" ? nodeToShare : nodeToShareGroup
            api(this.http,this.baseUrl,parmas).then((res) => {
                if (res && res.data.code == 200) {
                    this.$message({ message: "分享成功", type: "success" });
                    qtPluginsManager.refs.qtSceneManagements.getPlotList();
                }
            });
            //关闭窗口
            this.close();
        },
        close() {
            this.contentCheck = false;
        },
        open() {
            this.contentCheck = true;
        },
        nodeObj(val, checked) {
            if (checked) {
                this.checkedList.push(val.userId);
            } else {
                this.checkedList = this.checkedList.filter(function (item) {
                    return item != val.userId;
                });
            }
        },
        fuzzySearch(query,data){
            if(!query) return data;
            const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")
            const regex = new RegExp(escapedQuery.split('').join('.*'),'i')
            return data.filter(item=>regex.test(item.nickName))
        }
    },
    beforeDestroy() {},
};
</script>

<style lang="scss" scoped>
.qtShare {
    position: absolute;
    top: 100px;
    left: 780px;
    border: #0d5da4 1.5px solid;
}
.shareHeader {
    height: 34px;
    width: 320px;
    background: #0d5da4;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 10px 0 16px;
    .shareHeaderTitle {
        font-size: 20px;
        font-weight: bold;
        color: #f9fff2;
    }
}

.shareContainer {
    width: calc(100% - 60px);
    height: 540px;
    background: #f3f3f3;
    padding: 14px 30px 20px 30px;
    .containerTop {
        margin-top: 10px;
        height: 86%;
        .treeBorder {
            border: #666 1.5px solid;
            height: 100%;
            overflow-y: auto;
            overflow-x: hidden;
            &::-webkit-scrollbar {
                width: 6px;
            }
            &::-webkit-scrollbar-track {
                width: 6px;
                background: rgba(218, 218, 218);
            }
            &::-webkit-scrollbar-thumb {
                background-color: rgb(146, 146, 146);
                background-clip: padding-box;
                min-height: 28px;
                transition: background-color 0.3s;
                cursor: pointer;
            }
            &::-webkit-scrollbar-thumb:hover {
                background-color: rgb(146, 146, 146);
            }
        }
    }
    .containerBottom {
        height: 20%;
        display: flex;
    }
    .plotMapManagementBtn {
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
        margin-top: 6px;
    }
}
</style>