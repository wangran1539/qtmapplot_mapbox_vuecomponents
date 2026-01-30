<template>
    <div class="qtAggregationSearchWrapper">
        <input type="text" class="qtAggregationSearchInput" v-model="searchKey" placeholder="关键字">
        <div class="qtAggregationSearchBtnContainer" v-if="searchKey">
            <div class="qtAggregationSearchBtnBorder"></div>
            <div class="qtAggregationSearchPreNextBtn" style="transform: rotate(45deg);margin-top:4px" @click="preHighlightIndex"></div>
            <div class="qtAggregationSearchPreNextBtn" style="transform: rotate(-135deg);margin-top:-4px" @click="nextHighlightIndex"></div>
            <div  class="qtAggregationSearchCloseBtn" v-html="svgConfig.qtsearchClearIcon" @click="clear"></div>
            <div class="qtAggregationSearchBtnBorder"></div>
        </div>
        <div  class="qtAggregationSearchBtn" v-html="svgConfig.qtPlotLibrarySearch" @click="search"></div>
    </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {
    props: ["value", "placeholder", "disabled", "clearable","treeData","AE"],
    model: {
        prop: "value",
        event: "change",
    },
    data(){
        return{
            svgConfig,
            searchKey:"",
            highlightIndexs:[],
            highlightIndex:0,
        }
    },
    methods:{
        search(){
            this.getHighlightIndexs(this.searchKey)
            this.$emit('search',this.searchKey)
        },
        getHighlightIndexs(searchKey) {
            this.highlightIndexs = []
            if (searchKey) {
                let regex = new RegExp(searchKey,'gi');
                this.AE.U.eachTreeData({ tree:this.treeData, callback:((v,i)=>{ v.name.replace(regex,(text)=>{ this.highlightIndexs.push(i)})})})
            }
            this.highlightIndex = 0
            this.$emit('searchHighlightIndexChange',this.highlightIndexs[0])
        },
        preHighlightIndex() {
            if (this.highlightIndex <= 0) {
                this.highlightIndex = this.highlightIndexs.length - 1;
            } else {
                this.highlightIndex--
            }
            this.$emit('searchHighlightIndexChange',this.highlightIndexs[this.highlightIndex])
        },
        nextHighlightIndex() {
            if (this.highlightIndex >=this.highlightIndexs.length-1) {
                this.highlightIndex = 0
            } else {
                this.highlightIndex++
            }
            this.$emit('searchHighlightIndexChange',this.highlightIndexs[this.highlightIndex])
        },
        clear(){
            this.searchKey = ""
            this.getHighlightIndexs(this.searchKey)
            this.$emit('search',this.searchKey)
        }
        

    }

}
</script>

<style lang='scss' scoped>
.qtAggregationSearchWrapper{
    display: flex;
    height: 32px;
    width: 200px;
    border: 1px solid #8e8e8e;
    border-radius: 6px;
    background: #fff;
    padding-right: 6px;
    box-sizing: border-box;
    align-items: center;
    .qtAggregationSearchInput{
        flex: 1;
        color:inherit;
        width: 100%;
        height: 100%;
        outline: none;
        border: none;
        padding-left: 8px;
        font-size: unset;
        box-sizing: border-box;
        background: transparent;
        &:disabled {
            cursor: no-drop;
        }
    }
    .qtAggregationSearchBtnContainer{
        display: flex;
        grid-gap: 8px;
        align-items: center;
        height: 100%;
        .qtAggregationSearchPreNextBtn{
            width: 6px;
            height: 6px;
            cursor: pointer;
            user-select: none;
            box-sizing: unset;
            border-top: 0.0625rem solid #181818;
            border-left: 0.0625rem solid #181818;
            -webkit-user-select: none;
            -moz-user-select: none;
            user-select: none;
           
        }
        .qtAggregationSearchBtnBorder{
            border-right: 1px solid #ccc;
            height: 70%;
        }
        
        .qtAggregationSearchCloseBtn{
            width: 20px;
            height: 20px;
            cursor: pointer;

        }
    }
    .qtAggregationSearchBtn{
        width: 24px;
        height: 24px;
        cursor: pointer;
        margin-left: 8px;
    }
    
       

}

</style>
