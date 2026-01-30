<template>
    <div class="qtSelectTreeWrapper">
        <div class="qtSelectTreeContainer" ref="qtSelectTreeContainer" @click="toggleSelectListOpen"
            @mousedown="toggleIsOpened">
            <div class="qtSelectTreeLabel" :title="value">{{ value }}</div>
            <div :class="{ qtSelectBtn: true, }" :style="`transform: rotate(${isOpen ? 45 : -135}deg);`"
                @click="toggleSelectListOpen" @mousedown="toggleIsOpened">
            </div>
            <div class="qtSelectList" ref="qtSelectList" v-if="isOpen" :style="{
                width: (qtSelectListWidth + 'px'), top: qtSelectListTop, left: qtSelectListLeft,
                '--beforeBottom': qtSelectListBeforeStyle.bottom, '--beforeTop': qtSelectListBeforeStyle.top,
                '--afterBottom': qtSelectListAfterStyle.bottom, '--afterTop': qtSelectListAfterStyle.top,
                '--beforeBorderColor': qtSelectListBeforeStyle.borderColor, '--afterBorderColor': qtSelectListAfterStyle.borderColor
            }">
                <qtTree v-model="selectListCopy" :treeConfig="treeConfig" :selectNodeIndex="selectNodeIndex"
                    @selectNodeChange="selectNodeChange" @childSelectChange="treeSelectChange" />
            </div>
        </div>
        <input type="text" class="qtSelectContainerHideInput" @blur="closeSelectList" ref="qtSelectContainerRef">
    </div>
</template>
<script>
import qtTree from './qtTree.vue'
export default {
    props: ["value", "selectList", "treeConfig"],
    model: {
        prop: "value",
        event: "change",
    },
    components: { qtTree },
    watch: {
        selectList: {
            handler() {
                this.selectListCopy = JSON.parse(JSON.stringify(this.selectList))
            },
            immediate: true
        }
    },
    data() {
        return {
            selectNodeIndex: [],
            isOpen: false,
            qtSelectListWidth: 100,
            qtSelectType: "",
            isOpened: false,
            qtSelectListTop: '0',
            qtSelectListLeft: '0',
            qtSelectListAfterStyle: {
                top: "-12px",
                bottom: "auto",
                borderColor: "transparent transparent #fff"
            },
            qtSelectListBeforeStyle: {
                top: "-14px",
                bottom: "auto",
                borderColor: "transparent transparent #8e8e8e"
            },
            selectListCopy: [],
            selectChangeList: []
        }
    },
    methods: {
        treeSelectChange(index, flag, item) {
            if (flag) {
                this.selectChangeList.push(item)
            } else {
                this.selectChangeList = this.selectChangeList.filter(p => p.id !== item.id);
            }
            this.$emit("treeSelectChange", index, flag, item, this.selectChangeList)
        },
        selectNodeChange(index, item) {
            this.selectNodeIndex = [];
            this.selectNodeIndex.push(index);
        },
        closeSelectList() {
            this.isOpen = false
        },
        toggleIsOpened(event) {//鼠标落下时记录当前的下拉状态
            this.isOpened = this.isOpen
        },
        toggleSelectListOpen(event) {
            this.triangleBottom = "auto"
            this.qtSelectListWidth = this.$refs.qtSelectTreeContainer.clientWidth
            this.qtSelectListTop = this.$refs.qtSelectTreeContainer.getBoundingClientRect().top + this.$refs.qtSelectTreeContainer.clientHeight + 10 + 'px'
            this.qtSelectListLeft = this.$refs.qtSelectTreeContainer.getBoundingClientRect().left + Math.abs(this.$refs.qtSelectTreeContainer.clientLeft - 1) + 'px'
            this.qtSelectListAfterStyle.top = '-12px'
            this.qtSelectListAfterStyle.bottom = 'auto'
            this.qtSelectListAfterStyle.borderColor = 'transparent transparent #fff'
            this.qtSelectListBeforeStyle.top = '-14px'
            this.qtSelectListBeforeStyle.bottom = 'auto'
            this.qtSelectListBeforeStyle.borderColor = 'transparent transparent #8e8e8e'
            if (this.isDisabled) return
            if (!this.isOpened) {//判断下拉状态为关闭时打开，防止重复打开
                this.isOpen = true
                this.$refs.qtSelectContainerRef.focus()
            }
            this.$nextTick(() => {
                // 判断底部是否能放下
                if (this.isOpen) {
                    let screenBound = document.documentElement.clientHeight - (event.screenY + 10)
                    let baseHeight = this.$refs.qtSelectList.clientHeight
                    if (screenBound - baseHeight <= 0) {
                        this.qtSelectListTop = "auto"
                        this.qtSelectListTop = this.$refs.qtSelectTreeContainer.getBoundingClientRect().top + this.$refs.qtSelectTreeContainer.clientHeight - 40 - this.$refs.qtSelectList.clientHeight + 'px'
                        this.qtSelectListAfterStyle.top = 'auto'
                        this.qtSelectListAfterStyle.bottom = '-12px'
                        this.qtSelectListAfterStyle.borderColor = '#fff transparent transparent'
                        this.qtSelectListBeforeStyle.top = 'auto'
                        this.qtSelectListBeforeStyle.bottom = '-14px'
                        this.qtSelectListBeforeStyle.borderColor = '#8e8e8e transparent transparent'
                    }
                }
            })
        },
    }
}
</script>
<style lang="scss" scoped>
.qtSelectTreeWrapper {
    display: flex;
    align-items: center;

    .qtSelectTreeContainer {
        flex: 1;
        box-sizing: border-box;
        min-width: 70px;
        height: 100%;
        border: 1px solid #8e8e8e;
        border-radius: 6px;
        background: #fff;
        position: relative;
        display: flex;
        align-items: center;
        cursor: pointer;

        .qtSelectList {
            padding: 4px 0;
            position: fixed;
            border: solid 1px #8e8e8e;
            // border-top: 0;
            background: #fff;
            // transition: all 0.4s;
            z-index: 400;
            border-radius: 6px;

            &::after,
            &::before {
                position: absolute;
                left: 8px;
                border: 7px solid;
                content: '';
            }

            &::after {
                top: var(--afterTop);
                bottom: var(--afterBottom);
                border-color: var(--afterBorderColor);
            }

            &::before {
                top: var(--beforeTop);
                bottom: var(--beforeBottom);
                border-color: var(--beforeBorderColor);
            }

        }

        .qtSelectTreeLabel {
            padding-left: 5px;
            width: 165px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .qtSelectBtn {
            box-sizing: unset;
            width: 6px;
            height: 6px;
            border-top: 1px solid #000;
            border-left: 1px solid #000;
            transition: all 0.4s;
            position: absolute;
            right: 8px;
            cursor: pointer;
            user-select: none;
        }
    }

    .qtSelectContainerHideInput {
        width: 0;
        height: 0;
        position: absolute;
        border: 0;
        outline: none;
        right: 0;
        box-sizing: border-box;
        z-index: -100;
    }
}
</style>