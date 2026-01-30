<template>
    <div class="qtLayerOrderTree" @mousedown.stop >
        <div v-for="(item, index) in treeData" :key="index" >
            <div
                :id="item.id"
                :class="{
                    qtLayerOrderTreeChildren: !item.children,
                    qtLayerOrderTreeItemisDeafault: item.isDeafault == 1,
                    qtLayerOrderTreeItem: true,
                    qtLayerOrderTreeBg: bgList.includes(item.id),
                    qtLayerOrderTreeBorderTop: borderList.top.includes(item.id),
                    qtLayerOrderTreeBorderBottom: borderList.bottom.includes(item.id),
                }"
                @mousedown="mouseDown($event, item, index)"
                @mousemove.stop="mouseMove($event, item, index)"
                @mouseup="mouseUp($event, item, index)"
                @click="nodeClick($event, item)"
                @contextmenu.prevent="itemContextmenu($event, item, index)"
            >
                <div class="qtLayerOrderTreeExpandWrapper" v-if="item.children && item.children.length" @click="ExpandClick(item)">
                    <div :class="{
                            qtLayerOrderTreeBtn: true,
                            qtLayerOrderTreeExpandBtn: expandIds.includes(item.id),
                            qtLayerOrderTreecollapseBtn: !expandIds.includes(item.id),
                        }">
                    </div>
                </div>
                <div class="qtLayerOrderTreeBtnElse" v-if="!item.content && !(item.children && item.children.length)"></div>
                <div class="qtLayerOrderSvgIcon" v-if="item.content" v-html="svgConfig[item.content]"></div>
                <input
                    v-show="renameInfo.type && renameInfo.nodeInfo.id === item.id"
                    v-model="renameInfo.nodeInfo.name"
                    @blur="InputBlur"
                    @keyup.enter="$event.target.blur()"
                />
                <div v-show="!renameInfo.type || renameInfo.nodeInfo.id != item.id">{{ item.name }}</div>
                <div class="assignedToLayerIcon" v-html="svgConfig.assignLabels" v-if="item.isDeafault===0&&!item.content" @click="assignmentLayer(item)"></div>
            </div>
            <qtLayerOrderTree
                :treeData="item.children"
                :selectList="selectList"
                :borderList="borderList"
                :PM="PM"
                :renameInfo="renameInfo"
                :bgList='bgList'
                v-show="expandIds.includes(item.id)"
                @treeEvent="treeEvent"
            />
        </div>
    </div>
</template>

<script>
import svgConfig from "@p/svgConfig";

export default {
    name: "qtLayerOrderTree",
    props: ["treeData", "selectList", "PM", "borderList", "renameInfo",'bgList'],
    data() {
        return {
            svgConfig,
            expandIds: [],
        };
    },
    methods: {
        assignmentLayer(item){
            this.$bus.$emit('assignmentLayer',item)
        },
        InputBlur() {
            this.treeEvent({type: "reNameLayer",val: {},});
        },
        mouseDown(e, item, index) {
            this.treeEvent({
                type: "mouseDown",
                val: { e: e, item: item, index: index },
            });
        },
        mouseUp(e, item, index) {
            this.treeEvent({
                type: "mouseUp",
                val: { e: e, item: item, index: index },
            });
        },
        mouseMove(e, item, index) {
            this.treeEvent({
                type: "mouseMove",
                val: { e: e, item: item, index: index },
            });
        },
        ExpandClick(item) {
            if (this.expandIds.includes(item.id)) {
                this.expandIds = this.expandIds.filter((i) => i !== item.id);
                return;
            }
            this.expandIds.push(item.id);
        },
        nodeClick(e, item) {
            this.treeEvent({ type: "nodeClick", val: { e: e, item: item } });
        },
        treeEvent({ type, val }) {
            this.$emit("treeEvent", { type, val });
        },
        itemContextmenu(e, item, index) {
            this.$bus.$emit("qtLayerOrderMenu", e, item, index);
        },
    },
};
</script>

<style lang="scss" scoped>
.assignedToLayerIcon{
    width: 20px;
    height: 100%;
    position: absolute;
    top: 10px;
    right: 5px;
}
.qtLayerOrderTree {
    user-select: none;
    input{
        font-size: 16px;
        font-weight: bold;
        outline: none;
    }
    .qtLayerOrderTreeItem {
        position: relative;
        font-size: 16px;
        display: flex;
        align-items: center;
        height: 30px;
        padding: 4px 0px;
        font-weight: bold;
        color: #2c2c2c;
        &:hover {
            cursor: pointer;
        }
    }
    .qtLayerOrderTreeItemisDeafault {
        font-size: 16px;
        font-weight: bold;
        color: #284977;
        display: flex;
        align-items: center;
        height: 30px;
        padding: 4px 0px;
        &:hover {
            cursor: pointer;
        }
    }
    .qtLayerOrderTreeChildren {
        margin-bottom: 0px;
        padding-left: 16px;
        color: #303030;
        font-weight: normal;
    }
    .qtLayerOrderTreeBg {
        background-color: #ffe699;
    }
    .qtLayerOrderTreeBorderTop {
        border-top: #284977 solid 1px;
    }
    .qtLayerOrderTreeBorderBottom {
        border-bottom: #284977 solid 1px;
    }
    .qtLayerOrderTreeExpandWrapper {
        height: 20px;
        display: flex;
        justify-content: center;
        align-items: center;
        .qtLayerOrderTreeBtn {
            width: 8px;
            height: 8px;
            border-left: 1px solid #303030;
            border-top: 1px solid #303030;
            margin-right: 10px;
            margin-left: 10px;
            transform: rotate(225deg);
            &:hover {
                cursor: pointer;
            }
        }
        .qtLayerOrderTreeExpandBtn {
            transform: rotate(225deg);
        }
        .qtLayerOrderTreecollapseBtn {
            transform: rotate(135deg);
        }
    }
    .qtLayerOrderTreeBtnElse {
        margin-right: 10px;
        margin-left: 10px;
        width: 8px;
        height: 8px;
    }
    .qtLayerOrderSvgIcon {
        width: 18px;
        height: 18px;
        margin:0 6px 0 5px;
    }
}
</style>>
