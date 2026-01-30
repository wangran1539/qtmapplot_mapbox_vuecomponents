<template>
    <div class="chartSelectWrapper" ref="chartSelectWrapper">
        <div class="chartSelectDisplay"  v-html="getSelectDisplay()" @click="toggleSelectListOpen"> </div>
        <div class="chartSelectListWrapper"
            ref="chartSelectListWrapper" 
            v-if="isOpen"  
            :style="{top: selectListTop, left: selectListLeft,}" 
            @mouseenter="pickerOver" 
            @mouseleave="pickerOut" >
            <selectList  v-model="copyValue" @selectChange="selectChange"/>
        </div>
        <input type="text" class="chartSelectHideInput" ref="chartSelectHideInput" @blur="closeMenu">
    </div>
</template>

<script>
import selectList from './selectList.vue' 
import {chartTypes} from "../../js/chartEnum"

export default {
    props: ['value'],
    model: {
        prop: "value",
        event: "change",
    },
    components:{selectList},
    data(){
        return {
            isOpen:false,
            isIn: false,
            copyValue: this.value,
        }
    },
    watch: {
        copyValue () {
            this.$emit('change', this.copyValue)
        },
        value () {
            this.copyValue = this.value
        },
    },
    methods:{
        pickerOver(){ this.isIn = true },
        pickerOut(){ this.isIn = false },
        selectChange(val){
            this.$emit("selectChange",val)
        },
        getSelectDisplay() {
            let chartName = ""
            if (this.value) {
                const typeCode = this.value.slice(0, 3);
                chartName = chartTypes[typeCode].children[this.value].label
               
            }
            return chartName
        },
        toggleSelectListOpen(event) {
            this.selectListTop = this.$refs.chartSelectWrapper.getBoundingClientRect().top + this.$refs.chartSelectWrapper.clientHeight  + 'px'
            this.selectListLeft = this.$refs.chartSelectWrapper.getBoundingClientRect().left + Math.abs(this.$refs.chartSelectWrapper.clientLeft - 1) + 'px'
            this.isOpen = true
            this.$refs.chartSelectHideInput.focus()
        },
        closeMenu(){
            //判断鼠标是否在弹框内
            if (this.isIn) {
                //在：不关闭弹框并使input再次聚焦
                this.$refs.chartSelectHideInput.focus()
            } else {
                //不在：关闭弹框
                this.isOpen = false;
            }
        },

    }
}
</script>

<style lang="scss" scoped>
.chartSelectWrapper{
    box-sizing: border-box;
    min-width: 70px;
    height: 100%;
    border: 1px solid #8e8e8e;
    border-radius: 6px;
    background: #fff;
    .chartSelectDisplay{
        box-sizing: border-box;
        width: calc(100% - 27px);
        height: 100%;
        cursor: pointer;
        user-select: none;
        padding-left: 6px;
        padding-right: 4px;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        line-height: 28px;
    } 
    .chartSelectListWrapper{
        height: 330px;
        z-index: 1;
        position: fixed;
    }
    .chartSelectHideInput{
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