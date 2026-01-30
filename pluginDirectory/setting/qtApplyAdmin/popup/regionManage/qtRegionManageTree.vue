<template>
    <div class="qtRegionManageTree" @contextmenu.prevent="bgClick($event)">
        <div v-for="(item, index) in treeData" :key="index">
            <div
                :class="{
                    qtRegionManageTreeItem: true,
                    qtRegionManageTreeChildren: !item.children,
                    qtRegionManageTreeSelected: selectList.includes(item),
                }"
                @click="nodeClick($event, item, index)"
                @contextmenu.prevent="itemContextMenu($event, item, index)"
            >
                <div v-if="item.children" class="qtRegionManageBtn" :style="`transform: rotate(${expandIds.includes(item.id) ? 225 : 135}deg);`"></div>
                <div
                    class="qtRegionManageTreeIsshow"
                    v-if="!item.children"
                    v-html="getStatusSvg(item)"
                    @click="changeSvgStatus(item)"
                ></div>
                <div v-if="item.id == reNameobj.id">
                    <input
                        type="text"
                        v-model="item.name"
                        @blur="InputBlur(item)"
                        @keyup.enter="$event.target.blur()"
                    />
                </div>
                <div v-else>{{ item.name }}</div>
            </div>
            <qtRegionManageTree
                v-show="expandIds.includes(item.id)"
                v-if="item.children"
                :treeData="item.children"
                :selectList="selectList"
                :RM="RM"
                :showIds="showIds"
                @treeEvent="treeEvent"
            />
        </div>
    </div>
</template>

<script>
import svgConfig from "@p/svgConfig";

export default {
    name: "qtRegionManageTree",
    props: ["treeData", "selectList", "RM", "showIds"],
    data() {
        return {
            svgConfig,
            expandIds: [],
            reNameobj: { id: "", name: "" },
        };
    },
    created() {
        this.RM.on("reNameObjChange", (e) => {
            this.reNameobj = e;
        });
    },
    methods: {
        bgClick(e) {
            if (this.treeData.length == 0) {
                this.itemContextMenu(e, { children: [] }, 0);
            }
        },
        InputBlur(item) {
            if (item.children) {
                const obj = {
                    id: item.id,
                    name: item.name,
                };
                this.RM.H.upsertAreaCategory(obj).then((res) => {
                    this.RM.refreshTree();
                });
            } else {
                const obj = {
                    id: item.id,
                    name: item.name,
                    geoJson: item.geoJson,
                    categoryId: item.categoryId,
                };
                this.RM.H.upsertArea(obj).then((res) => {
                    this.RM.refreshTree();
                });
            }
            this.RM.changeData("reNameObj", { id: "", name: "" });
        },
        changeSvgStatus(item) {
            this.treeEvent({ type: "changeShowIds", val: { item: item } });
        },
        getStatusSvg(item) {
            // let itemInArr = false;
            // this.showIds.map((item) => {
            //     if (item.id == id) {
            //         itemInArr = true;
            //     }
            // });
            return item.show ? svgConfig.qtPlotManageShow : svgConfig.qtPlotManageHide;
        },
        itemContextMenu(e, item, index) {
            this.$bus.$emit("qtRegionManageitemContextmenu", {e: e,item: item,index: index,});
        },
        nodeClick(e, item) {
            this.ExpandClick(item)
            this.treeEvent({ type: "nodeClick", val: { e: e, item: item } });
            this.RM.getNowNodeClick(e,item)
        },
        treeEvent({ type, val }) {
            this.$emit("treeEvent", { type, val });
        },
        ExpandClick(item) {
            if (this.expandIds.includes(item.id)) {
                this.expandIds = this.expandIds.filter((i) => i != item.id);
            } else {
                this.expandIds.push(item.id);
            }
        },
    },
};
</script>

<style lang='scss' scoped>
.qtRegionManageTree {
    position: relative;
    margin: 0 auto;
    input {
        height: 20px;
        font-size: 16px;
    }
    .qtRegionManageTreeItem {
        font-weight: bold;
        display: flex;
        font-size: 16px;
        align-items: center;
        margin-top: 10px;
        padding-left: 10px;
    }
    .qtRegionManageBtn {
        width: 6px;
        height: 6px;
        border-left: 1px solid #303030;
        border-top: 1px solid #303030;
        margin-right: 6px;
        &:hover {
            cursor: pointer;
        }
    }
    .qtRegionManageTreeChildren {
        margin-top: 0px;
        height: 40px;
        font-weight: normal;
        padding-left: 28px;
        &:hover {
            cursor: pointer;
        }
    }
    .qtRegionManageTreeSelected {
        background-color: #ffe699;
    }
    .qtRegionManageTreeIsshow {
        width: 16px;
        height: 16px;
        margin-right: 6px;
    }
}
</style>