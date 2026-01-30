<template>
    <div class="qtSeniorSearchSelectWrapper">
        <div class="inputWrapper" @click="isShowInfo = !isShowInfo">
            <input type="text" readonly :value="selectLabel" />
            <div
                class="expandBtn"
                :style="{ transform: isShowInfo ? 'rotate(45deg)' : 'rotate(225deg)'}"
            ></div>
        </div>
        <div class="selectData" v-show="isShowInfo">
            <div class="translationBlock"></div>
            <div
                class="selectInfo"
                v-for="(item, index) in selectList"
                :key="index"
            >
                <div
                    class="selectItem"
                    v-for="(initem, inindex) in item"
                    :key="inindex"
                    @click="itemClick(initem.value)"
                >
                    <input type="checkbox" :checked="valueList.includes(initem.value)"/>
                    {{ initem.label }}
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: "qtSeniorSearchSelect",
    props: ["selectList", "value"],
    data() {
        return {
            isShowInfo: false,
            valueList: [],
        };
    },
    created() {
        if(this.value){
            this.valueList.push(...this.value)
        }
    },
    mounted() {
        document.body.addEventListener("click", this.closeSelect);
    },
    computed: {
        selectLabel() {
            let _selectLabel = [];
            this.valueList.map((item) => {
                this.selectList.map((listItem) => {
                    listItem.map((labelItem) => {
                        if (item == labelItem.value) {
                            _selectLabel.push(labelItem.label);
                        }
                    });
                });
            });
            return _selectLabel;
        },
    },
    methods: {
        itemClick(itemVal) {
            if (this.valueList.includes(itemVal)) {
                this.valueList = this.valueList.filter((i) => i != itemVal);
                this.updateValue(this.valueList);
                return;
            }
            if (itemVal == "all" || this.valueList[0] == "all") {
                this.valueList = [];
            }
            this.valueList.push(itemVal);
            this.updateValue(this.valueList);
        },
        updateValue(valueList) {
            this.$emit("input", valueList);
        },
        //点击其他地方关闭下拉框
        closeSelect(event) {
            if (!this.$el.contains(event.target)) {
                this.isShowInfo = false;
            }
        },
    },
};
</script>

<style lang='scss' scoped>
.qtSeniorSearchSelectWrapper {
    width: 150px;
    .inputWrapper {
        position: relative;
        width: 100%;
        height: 100%;
        input {
            user-select: none;
            box-sizing: border-box;
            width: 100%;
            height: 100%;
            border-radius: 5px;
            border: rgb(162, 162, 162) solid 1px;
            outline: none;
            background-color: #fff;
            font-size: 16px;
            &:hover {
                cursor: pointer;
            }
            padding: 0 8px;
            // overflow: hidden;
            // white-space: nowrap;
            // text-overflow: ellipsis;
        }
    }
    .expandBtn {
        border-left: rgb(97, 97, 97) solid 1px;
        border-top: rgb(97, 97, 97) solid 1px;
        width: 6px;
        height: 6px;
        position: absolute;
        right: 6px;
        top: 10px;
        transition: all 0.4s;
        transform-origin: center !important;
    }
    .selectData {
        overflow-y: auto;
        max-height: 260px;
        width: 100%;
        // margin-top: 14px;
        position: relative;
        background-color: #fff;
        z-index: 2024;
        border: rgb(178, 178, 178) solid 1px;
        border-radius: 5px;
        &::-webkit-scrollbar {
            width: 6px;
        }
        &::-webkit-scrollbar-thumb {
            background: #cdcdcd;
        }
        .translationBlock {
            width: 20px;
            height: 20px;
            background-color: #fff;
            transform: rotate(135deg);
            position: absolute;
            left: 16px;
            top: -10px;
            border-left: rgb(178, 178, 178) solid 1px;
            border-bottom: rgb(178, 178, 178) solid 1px;
        }
        .selectInfo {
            border-top: rgb(148, 148, 148) solid 1px;
            padding: 8px;
            .selectItem {
                padding: 4px;
                font-size: 12px;
                display: flex;
                align-items: center;
                height: 22px;
                input {
                    margin-right: 8px;
                }
            }
        }
    }
}
</style>