<template>
    <div class="qtAggregationTreeWrapper">
        <div class="qtAggregationTreeItem" v-for="(item,index) in value" :key="index">
            <!-- 树节点容器 -->
            <div class="qtAggregationTreeItemContainer" :class="{minWidth:form==='formation'}"  @contextmenu.prevent="itemContextmenu($event,item,[...treeIndex,index])"   @click="expandItem(item, index)">
                <!-- 树节点箭头 -->
                <div class="qtAggregationTreeExpandBtnContainer" v-if="treeChildrenIndex!==3 || form!=='formation'">
                    <div class="qtAggregationTreeExpandBtn" :style="`transform: rotate(${expandAll||item.isExpand ? 225 : 135}deg);`"  v-if="item.children && item.children.length > 0 && ([...treeIndex,index].length < 2 || form)"></div>
                </div>
                <div class="qtAggregationTreeItemContent" :style="getTreeItemStyle(item,index)">
                    <!-- 树节点文字 -->
                    <tsbhCheckbox v-model="item.check" v-if="treeChildrenIndex === 1 && form === 'formation'" />
                    <span class="qtAggregationTreeItemSvg" v-if="form ==='formation' && item.children" v-html="svgConfig.qtAggregationGrouping" :class="{marginLeft:treeChildrenIndex===2}"></span>
                    <span class="qtAggregationTreeItemSvg" style="margin-left:12px" v-if="form==='formation' && !item.children" v-html="svgConfig.qtAggregationGroupingCollection"></span>
                    <span class="qtAggregationTreeItemText" :class="{minWidth:form==='formation'}" :title="item.name">{{ item.name }}</span>
                    <span class="qtAggregationTreeItemBtn" v-if="[...treeIndex,index].length>1 && !form " @click="treeItemBtnClick(item,[...treeIndex,index])">{{item.name==='组织关系'?'查看':'编辑'}}</span>
                    <span class="qtAggregationTreeItemCountry" v-if="item.country" :class="{minWidth:form}" :title="item.country">{{ item.country }}</span>
                    <span class="qtAggregationTreeItemCountry" v-if="item.weaponsType" :class="{minWidth:form}" :title="item.weaponsType">{{ item.weaponsType }}</span>
                </div>
            </div>
            <!-- 如果有子节点则调用组件本身形成递归 -->
            <qtAggregationTree class="qtAggregationTreeChildNode"
                v-if="(item.children && item.children.length > 0 && [...treeIndex,index].length <2) || form "
                v-show="expandAll||item.isExpand"
                v-model="item.children"
                :treeIndex="[...treeIndex,index]"
                :selectNodeIndex="selectNodeIndex"
                :form="form"
                :treeChildrenIndex ="treeChildrenIndex + 1"
                :highLightFlag="highLightFlag"
                @treeItemBtnClick="treeItemBtnClick"
                @selectNodeChange="selectNodeChange"
                @itemContextmenu="itemContextmenu"/>
        </div>
    </div>
</template>

<script>
import svgConfig from "@p/svgConfig";

export default {
    name:"qtAggregationTree",
    props: {
        selectNodeIndex: { type: Array, default: (() => { return [] }) },
        treeIndex: { type: Array, default: (() => { return [] }) },
        value: { type: Array, default: (() => { return [] }) }, 
        form: { type: String, default: null },
        treeChildrenIndex:{ type: Number, default: 0, },
        expandAll:{ type: Boolean, default: false, },
        highLightFlag:{ type: Boolean, default: true, },
    },
    model: {
        prop: "value",
        event: "change",
    },
    data () {
        return {
            svgConfig,
        }
    },
    methods:{
        itemContextmenu (e, item, index) {//树节点右键事件
            this.$emit('itemContextmenu', e, item, index)
        },
        treeItemBtnClick (item, index) {//树节点操作按钮item点击事件
            this.$emit('treeItemBtnClick', item, index)
        },
        getTreeItemStyle (item, index) {//设置选中的树节点样式
            let styleCode = ''
            if (this.highLightFlag&&[...this.treeIndex, index].join(',') === this.selectNodeIndex.join(',')) {
                styleCode += 'background-color:#ffe699;'
            }
            return styleCode
        },
        selectNodeChange (val, item) {//树结构中选中节点改变了
            this.$emit('selectNodeChange', val, item)
        },
        expandItem (item, index) {//展开并选中节点
            let copyValue = JSON.parse(JSON.stringify(this.value))
            copyValue[index].isExpand = !item.isExpand
            this.$emit('change', copyValue)
            this.selectNodeChange([...this.treeIndex, index], item)
        },
    }
}
</script>

<style lang='scss' scoped>
.qtAggregationTreeWrapper {
    .qtAggregationTreeItem {
        .qtAggregationTreeItemContainer {
            display: flex;
            align-items: center;
            padding-left: 4px;
            height: 30px;
            .qtAggregationTreeExpandBtnContainer {
                width: 20px;
                height: 30px;
                display: flex;
                justify-content: center;
                align-items: center;
                cursor: pointer;
                user-select: none;
                .qtAggregationTreeExpandBtn {
                    width: 6px;
                    height: 6px;
                    border-left: 1px solid #303030;
                    border-top: 1px solid #303030;
                }
            }
            .qtAggregationTreeItemContent{
                flex: 1;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: space-between;
                .qtAggregationTreeItemBtn{
                    margin-left: auto;
                    margin-right: 26px;
                    cursor: pointer;
                    user-select: none;
                }
                .qtAggregationTreeItemText {
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    cursor: pointer;
                    user-select: none;
                    text-align: center;
                }
                .qtAggregationTreeItemCountry{
                    text-align: center;
                    text-overflow: ellipsis;
                    overflow: hidden;
                    white-space: nowrap;
                }
                .minWidth{
                    width: 62px;
                }
                .marginLeft{
                    margin-left: 12px;
                }
            }
            
        }
        .qtAggregationTreeChildNode {
            margin-left: 20px;
        }
  }
}
</style>
