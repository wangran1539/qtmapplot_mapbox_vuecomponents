<template>
  <div class="qtTabsWrapper">
    <div class="qtTabsContainer" :class="{ qtTabsContainerLeft:isLeft, qtTabsContainerRight:isRight }">
        <div :class="{qtTabItem:true,qtTabItemSelect:item.name === value, qtTabItemLarge:size==='large' }" v-for="(item,index) in tabsList" :key="index" @click="tabItemClick(item)">
            {{ item.label }}
        </div>
    </div>
  </div>
</template>

<script>
export default {
    name:'qtTabs',
    props: ['value', 'tabsList', 'isLeft', 'isRight', 'size'],
    model: {
        prop: "value",
        event: "change",
    },
    methods:{
        tabItemClick(item){
            this.$emit('change', item.name)
        }
    }
}
</script>

<style lang="scss" scoped>
.qtTabsWrapper{
    width: 100%;
    display: flex;
    justify-content: center;
    .qtTabsContainer{
        display: flex;
        justify-content: center;
        width: 100%;
        border-bottom: 2px solid #b8b8b8;
        .qtTabItem{
            color: #b8b8b8;
            padding: 0 20px;
            border-bottom: 2px solid transparent;
            // border-bottom: 2px solid #b8b8b8;
            cursor: pointer;
            user-select: none;
        }
        .qtTabItemSelect{
            color: #125e9e;
            border-color: #125e9e;
            font-weight: bold;
        }
        .qtTabItemLarge{
            font-size: 20px;
            font-weight: bold;
        }
    }
    .qtTabsContainerLeft{
        justify-content: start;
    }
    .qtTabsContainerRight{
        justify-content: end;
    }
}
</style>