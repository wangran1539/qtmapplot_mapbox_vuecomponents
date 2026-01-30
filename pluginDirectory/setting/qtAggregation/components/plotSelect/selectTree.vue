<template>
    <div class="qtAggregationTreeWrapper">
        <div class="qtAggregationTreeItem" v-for="(item,index) in treeData" :key="index">
            <!-- 树节点容器 -->
            <div class="qtAggregationTreeItemContainer" @click.stop="expandItem(item, index)">
                <!-- 树节点箭头 -->
                <div class="qtAggregationTreeExpandBtnContainer">
                    <div class="qtAggregationTreeExpandBtn" :style="`transform: rotate(${item.isExpand ? 225 : 135}deg);`" v-if="item.children && item.children.length > 0"></div>
                </div>
                <div class="qtAggregationTreeItemContent" :style="getTreeItemStyle(item,index)">
                    <!-- 树节点文字 -->
                    <span class="qtAggregationTreeItemText">{{ item.name }}</span>
                </div>
            </div>
             <!-- 如果有子节点则调用组件本身形成递归 -->
            <qtAggregationTree class="qtAggregationTreeChildNode"
                v-if="item.children && item.children.length > 0"
                v-show="item.isExpand"
                :treeData="item.children"
                :treeIndex="[...treeIndex,index]"
                :selectNodeIndex="selectNodeIndex"
                @selectNodeChange="selectNodeChange"/>
        </div>
    </div>
</template>

<script>
export default {
    name:"qtAggregationTree",
    props: {
        selectNodeIndex: {
            type: Array,
            default: (() => {
                return []
            })
        },
        treeIndex: {
            type: Array,
            default: (() => {
                return []
            })
        },
        treeData: {
            type: Array,
            default: (() => {
                return []
            })
        }
    },
    data () {
        return {
        
        }
    },
    methods:{
        getTreeItemStyle (item, index) {//设置选中的树节点样式
            let styleCode = ''
            if ([...this.treeIndex, index].join(',') === this.selectNodeIndex.join(',')) {
                styleCode += 'background-color:#ffe699;'
            }
            return styleCode
        },
        selectNodeChange (val, item) {//树结构中选中节点改变了
            this.$emit('selectNodeChange', val, item)
        },
        expandItem (item, index) {//展开并选中节点
            this.treeData[index].isExpand = !item.isExpand
            this.selectNodeChange([...this.treeIndex, index], item)
        },
    }
}
</script>

<style lang='scss' scoped>
.qtAggregationTreeWrapper {
    &::-webkit-scrollbar {
        background-color: #dadada;
        width: 5px;
        height: 5px;
    }
    &::-webkit-scrollbar-thumb {
        background: #c4c4c4;
    }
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
                }
            }
            
        }
        .qtAggregationTreeChildNode {
            margin-left: 20px;
        }
  }
}
</style>
