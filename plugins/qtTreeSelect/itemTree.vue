<template>
    <div class="qtTreeSelectItemTree">
        <div :class="{qtTreeSelectItemLabel:true,qtTreeSelectItemLabelSelect:(value === item.value)&&treeZ!=0}" @mousedown="qtTreeSelectItemTreeClick(item,treeZ)">
            {{ treeZ === 0 ? showLabel : item.label }}
        </div>
        <qtTreeSelectItemTree :treeZ="treeZ+1" :value="value" @qtTreeSelectItemTreeClick="qtTreeSelectItemTreeClick" class="qtTreeSelectItemTreeChildren" v-for="(citem,cindex) in item.children" :key="cindex" :item="citem" />
    </div>
</template>

<script>
export default {
    name:"qtTreeSelectItemTree",
    props:['item','value','treeZ','showLabel'],
    methods:{
        qtTreeSelectItemTreeClick(item,z){
            if(z === 0)return
            this.$emit('qtTreeSelectItemTreeClick', item,z)
        }
    }
}
</script>

<style lang="scss" scoped>
.qtTreeSelectItemTree{
    .qtTreeSelectItemLabel{
        cursor: pointer;
        user-select: none;
        &:hover{
            background: #f5f7fa;
        }
    }
    .qtTreeSelectItemLabelSelect{
        color: #125e9e;
        font-weight: bold;
        position: relative;
        &::after{
            content: '';
            border-top: 1px solid #125e9e;
            border-left: 1px solid #125e9e;
            width: 5px;
            height: 10px;
            position: absolute;
            right: 8px;
            transform: rotate(225deg);
        }
    }
    .qtTreeSelectItemTreeChildren{
        padding: 0px 0 0px 32px;
        position: relative;
        &::after{
            content: '';
            position: absolute;
            width: 1px;
            height: 100%;
            background: #d5d5d5;
            left: 8px;
            top: -10px;
        }
        &::before{
            content: '';
            position: absolute;
            background: #d5d5d5;
            width: 18px;
            height: 1px;
            left: 9px;
            top: 10px;
        }
        &:nth-child(2){
            margin-top: 10px;
        }
    }
}
</style>