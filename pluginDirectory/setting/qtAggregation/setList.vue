<template>
    <div class="qtAggregationSLContainer">
        <div class="qtAggregationSLTitle">{{typeObj[type].name}}{{typeObj[type].nameb}}</div>
        <div class="qtAggregationSLContent">
            <qtAggregationTree
                v-model="treeData"
                :highLightFlag="activeType===type"
                :selectNodeIndex="selectNodeIndex"
                :expandAll="true"
                @treeItemBtnClick="treeItemBtnClick"
                @selectNodeChange="selectNodeChange"
            />
        </div>
       
    </div>
</template>
 
<script>
import qtAggregationTree from "./components/tree.vue"

export default {
    components:{qtAggregationTree},
    props:["type","AE","activeType"],
    data(){
        return{
            treeData:[],
            typeObj:{
                zoomLevel:{name:"分层分级",nameb:"聚合设置"},
                organization:{name:"组织关系",nameb:"聚合设置"},
                formation:{name:"编队关系",nameb:"聚合设置"},
            },
            selectNodeIndex:[],
        }
    },
    created(){
        this.AE.on('aggregationTreeDataChange',treeData =>{
            this.treeData=treeData[this.typeObj[this.type].name]
        })
    },
    methods:{
        selectNodeChange(index, item) {
            this.$emit("activeTypeChange",this.type)
            this.selectNodeIndex = [];
            this.selectNodeIndex.push(index);
        },
        treeItemBtnClick(item,index){
            const pitem = this.treeData[index[0]]
            this.$parent.$refs.qtAggregationEditing.openEditing(pitem,item)
        }
    }
};
</script>

<style scoped lang="scss">
.qtAggregationSLContainer {
    width: 100%;
    display: flex;
    flex-direction: column;
    grid-gap: 10px;
    .qtAggregationSLTitle{
        color: #3074b0;
        font-weight: bold;
        display: flex;
        align-items: center;
        
    }
    .qtAggregationSLContent{
        flex: 1;
        border: 1px solid #737373;
        background: #fff;
        margin-left: 20px;
        padding: 8px 2px;
    }
    
}
</style>