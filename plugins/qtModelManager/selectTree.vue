<template>
    <div class="qtTreeSelectWrapper">
        <div class="qtTreeSelect" @click="toggleSelectListOpen" @mousedown="toggleIsOpened">
            <span class="qtTreeSelectText">{{ selectText }}</span>
        </div>
        <div class="qtTreeList" v-show="isOpen">
            <tree class="qtTree" :treeData="treeData" @nodeClick="nodeClick"></tree>
            <!-- <qtTreeSelectItemTree :treeZ="0" :showLabel="this.findSelectLabel(treeData)" :value="value" @qtTreeSelectItemTreeClick="qtTreeSelectItemTreeClick" :item="treeData" /> -->
        </div>
        <div class="qtTreeSelectAllow" @click="toggleSelectListOpen" @mousedown="toggleIsOpened">

        </div>
    </div>
</template>
<script>
import tree from "./tree.vue"
export default {
    name: "selectTree",
    components: { tree },
    model: {
        prop: "value",
        event: "input"
    },
    props: {
        value: {
            type: String,
            default: ""
        },
        http: {
            type: Function,
            default: () => {
                return function () { };
            },
        },
        baseUrl: {
            type: Object,
            default: () => {
                return {};
            },
        },
        treeData: {
            type: Array,
            default: () => {
                return []
            }
        }
    },
    data() {
        return {
            isOpen: false,
            isOpened: false,
            selectText: ""
        }
    },
    methods: {
        nodeClick(node) {
            this.$emit("nodeClick", node)
            // if (!node.children || !node.children.length) {
                this.selectText = node.name
                this.$emit("input", node.id)
            // }
        },
        toggleIsOpened() {//鼠标落下时记录当前的下拉状态
            this.isOpened = this.isOpen
        },
        toggleSelectListOpen() {
            if (!this.isOpened) {//判断下拉状态为关闭时打开，防止重复打开
                this.isOpen = true
            } else {
                this.isOpen = false
            }
        },
    }
}
</script>
<style lang="scss" scoped>
.qtTreeSelectWrapper {
    border: 1px solid #8e8e8e;
    border-radius: 6px;
    background: #fff;
    width: 100%;
    height: 100%;
    position: relative;
    box-sizing: border-box;
    position: relative;

    .qtTreeSelect {
        height: 100%;
        padding-left: 6px;
        display: flex;
        align-items: center;
        cursor: pointer;
        user-select: none;

        .qtTreeSelectText {
            width: calc(100% - 12px);
            height: 100%;
            line-height: 30px;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
        }
    }

    .qtTreeList {
        position: absolute;
        top: 35px;
        left: -1px;
        z-index: 8;
        background: #fff;
        width: calc(100% + 2px);
        max-height: 240px;
        border-radius: 0 0 6px 6px;
        border-top: 0;
        box-sizing: border-box;

        .qtTree {
            border: 1px solid red;
            width: 180px;
            background: #fff;
            overflow-x: hidden;
            overflow-y: auto;
            padding: 0 20px 0 0;
            margin-top: 0px;
            border: 1px solid #8e8e8e;
            position: fixed;
            height: 150px;
        }
    }

    .qtTreeSelectAllow {
        box-sizing: unset;
        width: 6px;
        height: 6px;
        border-top: 1px solid #000;
        border-left: 1px solid #000;
        transition: all 0.4s;
        position: absolute;
        right: 8px;
        top: calc(50% - 6px);
        transform: rotate(225deg);
        cursor: pointer;
        user-select: none;
    }
}
</style>