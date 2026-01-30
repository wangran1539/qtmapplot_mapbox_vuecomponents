<template>
    <div :class="{qtPlotSelectTreeWrapper:true,qtPlotSelectTreeWrapperZero:treeIndexs.length===0}">
        <div v-for="(item,index) in treeData" :key="index" class="qtPlotSelectTreeWrapperItem">
            <div class="qtPlotSelectTreeContainer" @click="qtPlotSelectTreeContainerClick(item,index)">
                <div class="qtPlotSelectTreeContainerBtn" :style="`transform: rotate(${selectIndexs[treeIndexs.length] === index?225:135}deg);opacity:${item.children.length?1:0};`"></div>
                <div class="qtPlotSelectTreeContainerName">
                    {{ item.name }}
                </div>
            </div>
            <qtPlotSelectTreeWrapper :treeData="item.children" :treeIndexs="[...treeIndexs,index]" :selectIndexs="selectIndexs" v-show="selectIndexs[treeIndexs.length] === index" />
        </div>
    </div>
</template>

<script>
export default {
    name:'qtPlotSelectTreeWrapper',
    props:{
        selectIndexs:{
            type:Array
        },
        treeData:{
            type:Array
        },
        treeIndexs:{
            type:Array,
            default:(()=>{
                return []
            })
        }
    },
    methods:{
        qtPlotSelectTreeContainerClick(item,index){
            this.changeSelectIndexs(item,[...this.treeIndexs,index])
        },
        changeSelectIndexs(item,selectIndexs){
            this.$parent.changeSelectIndexs(item,selectIndexs)
        }
    }
}
</script>

<style lang="scss" scoped>
.qtPlotSelectTreeWrapper{
    padding-right: 6px;
    padding-left:20px;
    .qtPlotSelectTreeWrapperItem{
        .qtPlotSelectTreeContainer{
            display: flex;
            align-items: center;
            cursor: pointer;
            user-select: none;
            .qtPlotSelectTreeContainerBtn{
                box-sizing: unset;
                width: 6px;
                height: 6px;
                border-top: 1px solid #000;
                border-left: 1px solid #000;
                transition: all 0.4s;
                cursor: pointer;
                user-select: none;
                margin-right: 6px;
            }
        }
    }
}
.qtPlotSelectTreeWrapperZero{
    max-height: 300px;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 6px;
    border-bottom: solid 1px #8e8e8e;
    &::-webkit-scrollbar {
        background-color: #dadada;
        width: 5px;
        height: 2px;
    }
    &::-webkit-scrollbar-thumb {
        background: #c4c4c4;
    }
    .qtPlotLibraryBodyContent{
        height: 0;
    }
}
</style>