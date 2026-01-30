<template>
    <div class="treeItemWrapper">
        <div class="treeItemContainer" :class="contentClassName"  v-for="(item,index) in treeClass" :key="index">
            <div class="treeItemContent" :class="{treeItemContentFirst:indexs.length===0&&index===0}">
                <div class="treeItemColumn" v-for="(cv,ci) in column" :key="ci">
                    <slot :item="item" :column="cv" :index="index" :indexs="[...indexs, index]"></slot>
                </div>
            </div>
            
            <treeItem
                v-if="item.children && item.children.length"
                v-show="expandIds.includes(item.id)"
                :treeClass="item.children"
                :indexs="[...indexs,index]"
                :column="column"
                :contentClassName="contentClassName"
                :expandIds="expandIds"
                v-slot:default="slotProps"
            >
                <slot :item="slotProps.item" :column="slotProps.column" :index="slotProps.index" :indexs="slotProps.indexs"></slot>
            </treeItem>


        </div>
    </div>
</template>

<script>
export default {
    name:'treeItem',
    props:['treeClass', 'indexs', 'column', 'contentClassName', 'expandIds']
}
</script>

<style lang="scss" scoped>
.treeItemWrapper{
    .treeItemContainer{
        .treeItemContent{
            height: 50px;
            background: #fff;
            border-bottom: 1px solid #595959;
            box-sizing: border-box;
            display: flex;
            align-items: center;
            .treeItemColumn{
                flex: 1;
                height: 100%;
                width: 100px;
                border-right: 1px solid #595959;
                &:last-child{
                    border-right: 0;
                }
            }
        }

        .treeItemContentFirst{
        }
    }
    
}
</style>