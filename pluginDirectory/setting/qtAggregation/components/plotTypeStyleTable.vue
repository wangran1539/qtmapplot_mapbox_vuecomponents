<template>
    <div class="qtAggregationTreeTableWrapper" :class="{qtAggregationTreeTableOutWrapper:treeIndex.length <=0}">
        <div class="qtAggregationTableThItemContainer" v-if="treeIndex.length <=0">
            <div class="qtAggregationTableThItem" v-for="(head,index) in headList" :key="index">
                <span>{{head.label}}</span>
            </div>
        </div>
        <div class="qtAggregationTableTrItemContainer" v-for="(item,index) in value" :key="index">
            <div class="qtAggregationTableTdItemContainer" v-if="item.showed!==1">
                <div 
                    class="qtAggregationTableTdItem" 
                    :style="{background:treeIndex.length>0?index%2===0?'#f0f0f0':'#ffffff':'#dee7f4'}" 
                    v-for="(head,ind) in headList" :key="ind"  
                    @click="tdItemClick($event,item,head,index,ind),expandChange([item.id],!expandIds.includes(item.id),ind)" 
                    @contextmenu.prevent="itemContextmenu($event,item,head,index,ind)" >
                    <div class="qtAggregationTreeTableExpandBtnContainer" v-if="ind===0">
                        <div class="qtAggregationTreeTableExpandBtn" :style="`transform: rotate(${expandIds.includes(item.id)? 225 : 135}deg);`"  v-if="item.children && item.children.length > 0 && item.children[0].showed!==1"></div>
                    </div>
                    <div class="qtAggregationTreeTableItemContent" v-if="ind===0">
                        <span class="qtAggregationTreeTableItemText" ref="qtAggregationTreeTableItemName" v-html="getHighLightName(item,[...treeIndex,index])"></span>
                    </div>
                    <div class="qtAggregationTreeTableItemContent" v-else-if="head.type==='groupLevel'">
                        <cell v-if="item" :AE="AE" type="text" :cell="item" :cellKey="head.code" continueText="按类型"  />
                    </div>
                    <div class="qtAggregationTreeTableItemContent" v-else-if="head.type==='option'" >
                        <span style="font-size:30px;color:#dedede" v-if="!item[head.label].id">+</span>
                        <span style="font-size:16px;color:#4b77c7" v-else>编辑</span>
                    </div>
                    <div class="qtAggregationTreeTableItemContent" v-else-if="head.type==='model'" >
                        <cell v-if="item[head.label]" :AE="AE" type="model" :cell="item[head.label]" :cellKey="head.code" continueText="按类型"  />
                    </div>
                    <div class="qtAggregationTreeTableItemContent" v-else>
                        <cell v-if="item[head.label]" :AE="AE" type="plot" :cell="item[head.label]" :cellKey="head.code" continueText="按类型"  />
                    </div>
                </div>
            </div>
            <qtAggregationTreeTable class="qtAggregationTreeTableChildNode"
                v-if="item.children && item.children.length > 0 "
                v-show="expandIds.includes(item.id)"
                v-model="item.children"
                :treeIndex="[...treeIndex,index]"
                :headList="headList"
                :AE="AE"
                :searchKey="searchKey"
                :highlightIndex="highlightIndex"
                :expandIds="expandIds"
                @tdItemClick="tdItemClick"
                @itemContextmenu="itemContextmenu"
                @expandChange="expandChange"
               />
        </div>
    </div>
</template>

<script>
import cell from '../components/cell/index.vue';
export default {
    name:"qtAggregationTreeTable",
    components:{cell},
    props: {
        treeIndex: { type: Array, default: (() => { return [] })},
        value: { type: Array, default:(() => { return [] }) },
        headList: { type: Array, default:(() => { return [] })},
        AE: { type: Object, default:(() => { return {} })},
        searchKey:{ type: String, default: () => { return ''} },
        highlightIndex: { type: Array, default: () => { return undefined; } },
        expandIds: { type: Array, default: (() => { return [] })},
    },
    model: {
        prop: "value",
        event: "change",
    },
    data () {
        return {}
    },
    methods:{
        itemContextmenu(e,item,head,index,ind) {
            if(ind) this.$emit("itemContextmenu", e,item,head,index,ind);
        },
        expandChange(ids,flag,tdIndex){
            if(tdIndex) return
            this.$emit('expandChange',ids,flag)
        },
        tdItemClick(e,item,head,index,ind){
            if(ind) this.$emit("tdItemClick", e,item,head,index,ind);
        },
        getHighLightName(item,index){
            let name = item.name;
            if(this.searchKey){
                let regex = new RegExp(this.searchKey,'gi');
                    name = name.replace(regex,(text)=>{
                        let str = `<span style="background:#b2ffff">${text}</span>`;
                        if(JSON.stringify(index)==JSON.stringify(this.highlightIndex)){
                            str = `<span style="background:orange">${text}</span>`;
                            this.jumpToHighlightPlace()
                            // this.hilightItem = item;
                        }
                        return str
                    })
            }
            return name;
        },
        jumpToHighlightPlace(){
            const rowDom = this.$refs.qtAggregationTreeTableItemName[this.highlightIndex[this.highlightIndex.length-1]]
            const containerDom = this.eachParentPlotTypeStyleTableRef();
            const rowContainerTop = rowDom.offsetTop - containerDom.offsetTop;
            const containerScrollTop = containerDom.scrollTop;
            const containerHeight = containerDom.offsetHeight;
            if(rowContainerTop<containerScrollTop || rowContainerTop > containerScrollTop + containerHeight){
                containerDom.scrollTo({top:rowContainerTop-containerHeight/2})
            }
        },
        // 向上递归PlotTypeStyleTableRef
        eachParentPlotTypeStyleTableRef() {
            if(!this.$parent.$refs.qtAggregationPlotTypeStyleTable){
               return this.$parent.eachParentPlotTypeStyleTableRef()
            }else{
                return this.$parent.$refs.qtAggregationPlotTypeStyleTable.$el
            }
        },
        

    }
}
</script>

<style lang='scss' scoped>
.qtAggregationTreeTableWrapper {
    .qtAggregationTableThItemContainer{
        display: flex;
        position: sticky;
        top: 0;
        z-index: 2;
        .qtAggregationTableThItem {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 74px;
            height: 40px;
            border-top: 1px solid #9ca0a7;
            border-right: 1px solid #9ca0a7;
            border-bottom: 1px solid #9ca0a7;
            box-sizing: border-box;
            background: #cccccc;
            flex-shrink: 0;
        }
        .qtAggregationTableThItem:first-of-type{
            width: 202px;
            border-left:  1px solid #9ca0a7;
            position: sticky;
            left: 0;
            z-index: 1;
        }
    }
    .qtAggregationTableTrItemContainer {
        .qtAggregationTableTdItemContainer{
            display: flex;
            .qtAggregationTableTdItem {
                display: flex;
                align-items: center;
                width: 74px;
                height: 50px;
                border-right: 1px solid #9ca0a7;
                border-bottom: 1px solid #9ca0a7;
                box-sizing: border-box;
                flex-shrink: 0;
                .qtAggregationTreeTableExpandBtnContainer {
                    width: 20px;
                    height: 30px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    cursor: pointer;
                    user-select: none;
                    .qtAggregationTreeTableExpandBtn {
                        width: 6px;
                        height: 6px;
                        border-left: 1px solid #303030;
                        border-top: 1px solid #303030;
                    }
                }
                .qtAggregationTreeTableItemContent{
                    flex: 1;
                    height: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    .qtAggregationTreeTableItemText {
                        white-space: nowrap;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        cursor: pointer;
                        user-select: none;
                    }
                }
            }
            .qtAggregationTableTdItem:first-of-type{
                width: 202px;
                border-left:  1px solid #9ca0a7;
                position: sticky;
                left: 0;
                z-index: 1;
            }
        }       
        .qtAggregationTreeTableChildNode {
            .qtAggregationTableTdItem:first-of-type {
                padding-left: 20px;
            }
        }
    }
}
.qtAggregationTreeTableOutWrapper{
    overflow: auto;
}
::-webkit-scrollbar {
    width: 6px;
    height: 6px;
}
::-webkit-scrollbar-track {
    width: 6px;
    height: 6px;
    background: rgba(218, 218, 218);
}
::-webkit-scrollbar-thumb {
    background-color: rgb(146, 146, 146);
    background-clip: padding-box;
    min-height: 28px;
    transition: background-color 0.3s;
    cursor: pointer;
}
::-webkit-scrollbar-thumb:hover {
    background-color: rgb(146, 146, 146);
}
</style>
