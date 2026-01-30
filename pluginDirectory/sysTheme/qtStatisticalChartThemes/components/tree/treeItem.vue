<template>
    <div class="qtStatisticalChartThemesTreeItemWrapper">
        <div class="statisticalChartThemesTreeItemContainer" v-for="(item, index) in treeData" :key="index">
            <div :class="{ statisticalChartThemesTreeItemRow: true, statisticalChartThemesTreeItemZeroRow: treeIndex.length === 0,statisticalChartThemesTreeItemOneRow: treeIndex.length === 1}">
                <div class="treeExpandBtnContainer" @click="treeExpandClick(item, index)">
                    <div class="treeExpandBtn" v-if="item && item.children && item.children.length" :style="`transform: rotate(${treeExpandIds.includes(item.id) ? 225 : 135}deg);`"></div>
                </div>
                <!-- 名称 -->
                <div 
                    :class="{
                        treeExpandRow: true,
                        treeExpandRowDraggingTop: treeRowMouseMoveId === item.id && isDragging && bottomFlag === 'top',
                        treeExpandRowDraggingBottom: treeRowMouseMoveId === item.id && isDragging && bottomFlag === 'bottom',
                    }" 
                    :style="getTreeExpandRowStyle(item,index)"
                    @click="treeExpandClick(item, index)" 
                    @mousedown="treeExpandRowMousedown(item, index)"
                    @mousemove="treeExpandRowMousemove($event, item, index)"
                    @contextmenu.prevent="itemContextmenu($event, item, [...treeIndex,index.index])">
                    <qtCheckBox class="treeExpandRowCheckbox" v-if="treeIndex.length>1"  :value="checkIds.includes(item.id)" @checkClick="itemSelectChange(item)" > </qtCheckBox>
                    <div class="treeExpandRowName">{{ item.name }}</div>
                    <div class="treeExpandRowChartType" v-if="item.chart_type">{{getChartType(item.chart_type)}}</div>
                    <div class="treeExpandRowTime" v-if="item.chart_type">{{dateFormat(item.create_time)}}</div>
                </div>
            </div>
            <qtStatisticalChartThemesTreeItem 
                class="qtStatisticalChartThemesTreeItemchildren"
                v-if="item.children && item.children.length"
                v-show="treeExpandIds.includes(item.id)" 
                :selectNodeIndex="selectNodeIndex"
                :treeData="item.children" 
                :treeIndex="[...treeIndex, index]" 
                :isDragging="isDragging" 
                :treeRowMouseMoveId="treeRowMouseMoveId" 
                :bottomFlag="bottomFlag"
                :controls="controls" 
                :SCT="SCT"
                :checkIds="checkIds"
                @itemContextmenu="itemContextmenu"
                @selectNodeChange="selectNodeChange" 
                @setIsDragging="setIsDragging"
                @treeRowMouseMove="treeRowMouseMove" 
                @itemSelectChange="itemSelectChange"
               />
        </div>
    </div>
</template>

<script>
import draggable from "vuedraggable";
import svgConfig from "@p/svgConfig";
import { chartTypes } from "../../js/chartEnum"
import {parseTime} from "@p/commonUtils.js"

export default {
    name: "qtStatisticalChartThemesTreeItem",
    components: {draggable },
    props: {
        SCT: { type: Object },
        isDragging: { type: Boolean, default: () => { return false; } },
        bottomFlag: { type: String, default: () => { return 'bottom'; } },
        treeRowMouseMoveId: { type: String, default: () => { return ""; } },
        treeData: { type: Array, default: () => { return []; } },
        treeIndex: { type: Array, default: () => { return []; } },
        controls: { type: Object, default: () => { return { expandIds: [], lockIds: [], treeNodeShowIds: [] }; } },
        selectNodeIndex: { type: Array, default: (() => { return [] }) },
        checkIds: { type: Array, default: (() => { return [] }) },
    },
    data() {
        return {
            svgConfig,
            qtStatisticalChartThemesTreeItemFlag: true,
            treeExpandIds: []
        };
    },
    methods: {
        getTreeExpandRowStyle (item, index) {//设置选中的树节点样式
            let styleCode = ''
            if ([...this.treeIndex, index].join(',') === this.selectNodeIndex.join(',')) {
                styleCode += 'background-color:#ffe699;'
            }
            return styleCode
        },
        getChartType(chart_type){
            let chartType = ""
            if(chart_type){
                const typeCode = chart_type.slice(0, 3);
                chartType = chartTypes[typeCode].label
            }
            return chartType
        },
        dateFormat(val){
            return parseTime(val,'{y}-{m}-{d}')
        },
        itemContextmenu(e, item, indexs) {
            this.$emit("itemContextmenu",e, item, indexs)
        },
        treeExpandClick( item, index) {
            const isShow = this.treeExpandIds.includes(item.id)
            if (isShow) {
                this.treeExpandIds = this.treeExpandIds.filter(p => p != item.id);
            } else {
                this.treeExpandIds.push(item.id)
            }
            this.$emit("selectNodeChange",  [...this.treeIndex, index], item);
        },
        selectNodeChange(indexs, item) {
            this.$emit("selectNodeChange",indexs, item);
        },
        itemSelectChange(item) {  
            const flag = !this.checkIds.includes(item.id)
            this.$emit("itemSelectChange",item,flag);
        },
        treeExpandRowMousedown(item, index) {
            this.$emit("setIsDragging", true, item.id);
            this.SCT.U.mouseDown(e=>{},()=>{
                this.$emit("setIsDragging", false, item.id, [...this.treeIndex, index]);
            })
        },
        setIsDragging(flag, id, index) {
            this.$emit("setIsDragging", flag, id, index);
        },
        treeExpandRowMousemove(e, item, index, isMoveToChildren) {
            this.$emit("treeRowMouseMove", e, item, [...this.treeIndex, index], isMoveToChildren);
        },
        treeRowMouseMove(e, item, indexs, isMoveToChildren) {
            this.$emit("treeRowMouseMove", e, item, indexs, isMoveToChildren);
        },
    },
};
</script>

<style lang="scss" scoped>
.qtStatisticalChartThemesTreeItemWrapper {
  
    .statisticalChartThemesTreeItemContainer {
        .statisticalChartThemesTreeItemRow {
            width: 100%;
            height: 30px;
            display: flex;
            align-items: center;
            .treeExpandBtnContainer {
                width: 20px;
                height: 30px;
                display: flex;
                justify-content: center;
                align-items: center;
                cursor: pointer;
                user-select: none;
                .treeExpandBtn {
                    width: 6px;
                    height: 6px;
                    border-left: 1px solid #303030;
                    border-top: 1px solid #303030;
                }
            }
            .treeExpandRow {
                flex: 1;
                height: 100%;
                display: grid;
                align-items: center;
                cursor: pointer;
                user-select: none;
                position: relative;
                padding-left: 6px;
                grid-template-columns: auto 1fr auto auto;
                grid-gap: 14px;
                padding-right: 20px;
                // .treeExpandRowCheckbox{
                //     margin-right: 14px;
                // }
                .treeExpandRowName {
                    // flex: 1;
                    white-space: nowrap;
                    // width: 0;
                    text-overflow: ellipsis;
                    overflow: hidden;
                    line-height: 30px;
                }
            }
            .treeExpandRowDraggingTop {
                border-top: 4px solid #0d5da4;
            }
            .treeExpandRowDraggingBottom {
                border-bottom: 4px solid #0d5da4;
            }
        }
        .statisticalChartThemesTreeItemZeroRow {
            .treeExpandRow {
                background: #e2eaf5;
                .treeExpandRowName {
                    font-weight: bold;
                }
            }
        }
        .statisticalChartThemesTreeItemOneRow{
            .treeExpandRow {
                background: #f2f2f2;
            }
        }

        .qtStatisticalChartThemesTreeItemchildren {
            padding-left: 10px;
        }
    }
}
</style>