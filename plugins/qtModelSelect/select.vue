<template>
    <div :class="`qtSelectContainer selectSize${selectSize}`" ref="qtSelectContainer">
        <div class="qtSelectContent" :style="isDisabled ? `cursor: not-allowed;color:#c0c4cc;` : ''"
            @click="toggleSelectListOpen" @mousedown="toggleIsOpened">
            <img :src="getSelectContent()" alt="">
        </div>
        <div :class="{ qtSelectBtn: true, opacityAllow: opacityAllow }"
            :style="(isDisabled ? `cursor: not-allowed;` : '') + `transform: rotate(${isOpen ? 45 : -135}deg);`"
            @click="toggleSelectListOpen" @mousedown="toggleIsOpened">
        </div>
        <!-- 如果下拉列表类型是svg则宽度为自适应，否则使用下拉框的宽度 -->
        <div class="qtSelectList" v-show="isOpen">
            <div :class="{ qtSelectListItem: true, qtSelectListItemDisabled: item.disabled, qtSelectListItemSelect: typeof (value) === 'object' && value !== null ? value.indexOf(item.label) !== -1 : value === item.label }"
                v-for="(item, index) in selectList" :key="index" @mousedown="qtSelectListItemClick(item, index)">
                <img :src="item.label" alt="">
            </div>
        </div>
        <input type="text" class="qtSelectContainerHideInput" @blur="closeSelectList" ref="qtSelectContainerRef">
    </div>
</template>
  
<script>
import svgConfig from '@p/svgConfig'

export default {
    props: ['type', 'value', 'showLabel', 'selectSize', 'isDisabled', 'selectList', 'opacityAllow', 'isMoreChoose'],
    model: {
        prop: "value",
        event: "change",
    },
    data() {
        return {
            svgConfig,
            isOpen: false,
            qtSelectListWidth: 100,
            isOpened: false,
            qtSelectListTop: 0,
            qtSelectListLeft: 0,
            nowValue: []
        }
    },
    created() {
    },
    mounted() {//这里想监听弹框元素的滚动事件，但是没有监听到
    },
    methods: {
        refCallBack(...param) {
            console.log(param)
        },
        toggleIsOpened() {//鼠标落下时记录当前的下拉状态
            this.isOpened = this.isOpen
        },
        toggleSelectListOpen() {
            this.qtSelectListWidth = this.$refs.qtSelectContainer.clientWidth
            this.qtSelectListTop = this.$refs.qtSelectContainer.getBoundingClientRect().top + this.$refs.qtSelectContainer.clientHeight
            this.qtSelectListLeft = this.$refs.qtSelectContainer.getBoundingClientRect().left + Math.abs(this.$refs.qtSelectContainer.clientLeft - 1)
            if (this.isDisabled) return
            if (!this.isOpened) {//判断下拉状态为关闭时打开，防止重复打开
                this.isOpen = true
                this.$refs.qtSelectContainerRef.focus()
            }
        },
        closeSelectList() {
            this.isOpen = false
        },
        qtSelectListItemClick(item, index) {
            console.log(item, 'item');
            if (item.disabled) return
            // let nowValue = []
            if (this.isMoreChoose) {
                if (this.nowValue.indexOf(item.label) !== -1) {
                    this.nowValue = this.nowValue.filter(j => j !== item.label)
                } else {
                    this.nowValue.push(item.label)
                    // if(Object.keys(item).includes('value'))this.nowValue.push(item.value)
                }
                this.$emit('change', this.nowValue)
            } else {
                this.nowValue = item.label
                if (Object.keys(item).includes('value')) this.nowValue = item.value
                this.$emit('change', this.nowValue)
                this.isOpen = false
            }
        },
        getSelectContent(type) {
            if (this.selectList.find(v => v.value === this.value))
                return this.selectList.find(v => v.value === this.value).label
        },
        compareArray(a1, a2) {
            if (a1 === a2) return true
            if ((!a1 && a2) || (a1 && !a2)) return false
            if (a1 === undefined || a2 === undefined) return false
            if (a1 === null || a2 === null) return false
            if (a1.length !== a2.length) return false
            for (let i = 0; i < a1.length; i++) {
                if (a1[i] !== a2[i]) return false
            }
            return false
        },
    }

}
</script>
  
<style lang="scss" scoped>
.selectListRow {
    display: flex;
    flex-direction: row;
    align-items: center;
    padding-left: 5px;

    .listsvg {
        width: 20px;
        height: 20px;
        margin-right: 3px;
    }
}

.qtSelectContainer {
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

    .qtSelectContent {
        box-sizing: border-box;
        width: 100px;
        height: 100%;
        cursor: pointer;
        user-select: none;
        padding-left: 6px;
        padding-right: 4px;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        display: flex;
        align-items: center;
        img{
            width: 100%;
            height: 100%;
        }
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

    .opacityAllow {
        border-color: transparent;
        background: unset;
    }

    .qtSelectList {
        padding: 4px 0;
        position: fixed;
        border: solid 1px #8e8e8e;
        border-top: 0;
        background: #fff;
        transition: all 0.4s;
        z-index: 400;
        border-radius: 0 0 6px 6px;
        max-height: 200px;
        overflow-y: auto;
        overflow-x: hidden;

        .qtSelectListItem {
            margin: 2px;
            padding: 2px 0;
            display: flex;
            align-items: center;
            cursor: pointer;
            user-select: none;
        }

        img {
            max-width: 100px;
            // max-height: 60px;
        }

        .qtSelectListItemDisabled {
            color: #ccc;
        }

        :hover {
            background: #ffe699;
        }
    }

    .qtSelectListItemSelect {
        background: #ffe699;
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

.selectSizemini {
    height: 21px;
    border: 0;

    .qtSelectBtn {
        width: 19px;
        height: 19px;
        top: 1px;
        right: 3px;
    }
}
</style>
  