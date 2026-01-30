<template>
    <div class="qtSceneManagementTreeWrapper">
        <div class="qtSceneManagementTreeItem" v-for="(item, index) in treeData" :key="index">
            <div
                :id="item.id"
                :class="{
                    qtSceneManagementtreeRowbg: bgList.includes(item) && !item.children,
                    qtSceneManagementtreeRowparent: item.children,
                    qtSceneManagementtreeRowchildren: !item.children,
                    qtSceneManagementtreeRowborderTop: borderListIds.top.includes(item.id),
                    qtSceneManagementtreeRowborderBottom: borderListIds.bottom.includes(item.id),
                }"
                @click="NodeClick(item, $event)"
                @mousemove="MouseMove(item, $event)"
                @mouseup="MouseUp(item)"
                @mousedown="MouseDown(item, $event)"
                @contextmenu.prevent="itemContextmenu($event, item, [...treeIndex,index])"
                @dblclick="resetName(item)"
            >
                <!-- 展开收起按钮-->
                <div class="qtSceneManagementTreebtnWrapper"  v-if="item.children && item.children.length"  @click="ExpandClick(item)">
                     <div
                        :class="{
                            qtSceneManagementTreebtn: true,
                            qtSceneManagementTreeExpandBtn: controls.expandIds.includes(item.id),
                            qtSceneManagementTreecollapseBtn: !controls.expandIds.includes(item.id),
                        }"
                    ></div>
                </div>
                <div v-else class="qtSceneManagementTreeBtnElse"></div>
                <div v-if="reNameobj.type && item.id == reNameobj.nodeInfo.id">
                    <input
                        type="text"
                        ref="changeNameInput"
                        class="qtSceneManagementTreechangeNameInput"
                        v-model="reNameobj.nodeInfo.name"
                        :class="item.id"
                        @blur="InputBlur"
                        @keyup.enter="$event.target.blur()"
                    />
                </div>
                <div v-show="!reNameobj.type || item.id != reNameobj.nodeInfo.id">
                    {{ item.name }}
                </div>
                <!-- 协同分享按钮-->
                <div class="qtSceneManegmentSvgWrapper" v-if="!item.children && manageType != 'plan'">
                    <div class="qtSceneManagementTreeSvg" v-if="item.collaborationed" v-html="getNodeSvgIcon().synergism"></div>
                    <div class="qtSceneManagementTreeSvg" v-if="item.shared" v-html="getNodeSvgIcon().share"></div>
                </div>
                <div v-if="!item.children && manageType == 'plan'" class="qtSceneManagementTreePlanTime">
                    {{ item.createTime }}
                </div>
            </div>
            <qtSceneManagementTree
                v-if="item.children && item.children.length"
                v-show="controls.expandIds.includes(item.id)"
                :controls="controls"
                :treeData="item.children"
                :manageType="manageType"
                :http="http"
                :baseUrl="baseUrl"
                :borderListIds="borderListIds"
                :bgList="bgList"
                :treeIndex="[...treeIndex,index]"
                @treeEvent="treeEvent"
                @resetName="resetName"
            />
        </div>
    </div>
</template>

<script>
import pluginsManager from "@p/js/manager";
import svgConfig from "@p/svgConfig";

export default {
    name: "qtSceneManagementTree",
    props: [ "bgList", "treeData", "controls", "manageType", "http", "baseUrl", "borderListIds", "treeIndex"],
    data() {
        return {
            selectList: [],
            isshowInput: false,
            treeNodeInfo: {},
            sharedIds: [],
            synergiaLayerIds: [],
            reNameobj: {
                nodeInfo: { name: "",},
                type: false,
            },
        };
    },
    created() {
        this.SM = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: "SceneManagement",
        });
        this.SM.on("reNameobjChange", (e) => {
            this.reNameobj = e;
        });
    },
    methods: {
        InputBlur() {
            const obj = {
                id: this.reNameobj.nodeInfo.id,
                name: this.reNameobj.nodeInfo.name,
            };
            switch (this.manageType) {
                case "draw":
                    if (this.reNameobj.nodeInfo.children) {
                        this.SM.H.PlotClassReName(obj).then((res) => {
                            qtPluginsManager.refs.qtSceneManagements.getPlotList();
                        });
                    } else {
                        this.SM.H.PlotReName(obj).then((res) => {
                                qtPluginsManager.refs.qtSceneManagements.getPlotList();
                        });
                    }
                    break;
                case "scene":
                    if (this.reNameobj.nodeInfo.children) {
                        this.SM.H.SceneClassReName(obj).then((res) => {
                            qtPluginsManager.refs.qtSceneManagements.getClassifyScenarioTree();
                        });
                    } else {
                        this.SM.H.SceneReName(obj).then((res) => {
                            qtPluginsManager.refs.qtSceneManagements.getClassifyScenarioTree();
                        });
                    }
                    break;
                case "plan":
                    this.SM.H.PlanReName(obj).then((res) => {
                            qtPluginsManager.refs.qtSceneManagements.getScenarioPlanList();
                        });
                    break;
            }
            this.SM.changeNameType({ nodeInfo: {}, type: false });
        },
        //树组件传递事件
        treeEvent({ type, val }) {
            this.$emit("treeEvent", { type, val });
        },
        //鼠标单击事件
        NodeClick(item, event) {
            if (this.manageType != "plan") {
                if (item.children) {
                    return;
                }
                if (!event.ctrlKey) {
                    this.selectList = [];
                }
                this.selectList.push(item);
                this.treeEvent({ type: "NodeClick", val: this.selectList });
            }
        },
        //鼠标按下事件，向父组件传递节点数据
        MouseDown(item, event) {
            if (this.manageType != "plan") {
                if (item.children) {
                    return;
                }
                this.treeEvent({ type: "MouseDown", val: true });
            }
        },
        //鼠标滑动事件
        MouseMove(item, event) {
            if (this.manageType != "plan") {
                this.treeEvent({
                    type: "MouseMove",
                    val: { nodeInfo: item , event: event,},
                });
            }
        },
        //鼠标抬起事件
        MouseUp(item) {
            if (this.manageType != "plan") {
                this.treeEvent({ type: "MouseUp", val: item });
            }
        },
        getNodeSvgIcon() {
            return svgConfig;
        },
        ExpandClick(item) {
            if (this.controls.expandIds.includes(item.id)) {
                this.controls.expandIds = this.controls.expandIds.filter((i) => i !== item.id);
                return;
            }
            if (item.children && item.children.length) {
                this.ExpandClick(item.children);
            }
            this.controls.expandIds.push(item.id);
        },
        //右键菜单点击事件
        itemContextmenu(e,item,index){
            this.treeEvent({ type:'itemContextmenu', val:{e,item,index} })
        },
        resetName(item){
            this.$emit("resetName",item)
            setTimeout(()=>{
                if(this.$refs.changeNameInput && this.$refs.changeNameInput[0]){
                    this.$refs.changeNameInput[0].focus()
                }
            })
        },
    },
};
</script>
<style scoped lang='scss'>
.qtSceneManagementTreeWrapper{
    user-select: none;
    .qtSceneManagementTreeItem {
        position: relative;
        margin-left: 10px;
        .qtSceneManagementTreebtnWrapper{
            width: 27px;
            height: 27px;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        input {
            height: 20px;
            font-size: 16px;
        }
        .qtSceneManagementTreeBtnElse {
            width: 8px;
            margin-right: 10px;
            margin-left: 10px;
            height: 8px;
        }
        .qtSceneManagementTreechangeNameInput{
            outline: none;
            width: 100%;
        }
        .qtSceneManagementTreebtn {
            width: 6px;
            height: 6px;
            border-left: 1px solid #303030;
            border-top: 1px solid #303030;
            margin-right: 10px;
            margin-left: 10px;
            transform: rotate(225deg);
        }
        .qtSceneManagementtreeRowparent {
            display: flex;
            align-items: center;
            cursor: pointer;
            font-weight: 600;
            margin-top: 6px;
        }
        .qtSceneManagementtreeRowchildren {
            display: flex;
            align-items: center;
            cursor: pointer;
            font-weight: normal;
            margin-left: -6px;
            height: 30px;
            padding-left: 10px;
        }
        .qtSceneManagementtreeRowbg {
            background-color: #ffe699;
        }
        .qtSceneManagementTreeSvg {
            width: 20px;
            height: 20px;
            margin-right: 10px;
        }
        .qtSceneManegmentSvgWrapper {
            display: flex;
            position: absolute;
            right: 10px;
        }
        .qtSceneManagementTreePlanTime {
            position: absolute;
            right: 4px;
        }
        .qtSceneManagementtreeRowborderTop {
            border-top: #0d5da4 solid 2px;
        }
        .qtSceneManagementtreeRowborderBottom {
            border-bottom: #0d5da4 solid 2px;
        }
        .qtSceneManagementTreeExpandBtn {
            transform: rotate(225deg);
        }
        .qtSceneManagementTreecollapseBtn {
            transform: rotate(135deg);
        }
    }
}


</style>