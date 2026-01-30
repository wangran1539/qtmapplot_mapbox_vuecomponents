<template>
    <div class="qtFlexScrollContainerContainer">
            <div class="qtFlexScrollContainerContainerScroll" 
                :class="{qtFlexScrollContainerContainerScrollHide:hideScroll, qtFlexScrollContainerContainerScrollShow:showScroll}" 
                ref="qtFlexScrollContainerContainerScroll"
                @scroll="flexScroll"
            >
                <div class="qtFlexScrollContainerContent" :class="{qtFlexScrollContainerContentX:isXScroll}">
                    <slot></slot>
                </div>
            </div>
        </div>
</template>

<script>
// 此组件有一个特点，必须由内容的宽高撑起来否则会换行变形
export default {
    name:'qtFlexScrollContainer',
    props:{
        // 此值为false时关闭横向滚动条每行可以使用width:100%，否则反之
        isXScroll: { type: Boolean, default: () => { return false } },
        hideScroll:{ type: Boolean, default: () => { return false } },
        showScroll:{ type: Boolean, default: () => { return false } },
    },
    methods:{
        getRef(){
            return this.$refs.qtFlexScrollContainerContainerScroll
        },
        flexScroll(e){
            this.$emit('flexScroll',e)
        }
    }
}
</script>

<style lang="scss" scoped>
.qtFlexScrollContainerContainer{
    flex: 1;
    .qtFlexScrollContainerContainerScroll{
        width: 100%;
        height: 100%;
        max-height: 100%;
        overflow: auto;
        &::-webkit-scrollbar {
            background-color: #f0f0f0;
            width: 8px;
            height: 8px;
        }

        &::-webkit-scrollbar-thumb {
            background: #ccc;
            border-radius: 20px;
            &:hover {
                background: #aaa;
            }
        }
        .qtFlexScrollContainerContent{
            height: 0;
            // height: 100%;
        }
        .qtFlexScrollContainerContentX{
            width: 0;
            // width: 100%;
        }
        &:hover{
            &::-webkit-scrollbar:hover {
                width: 10px;
                transition: all 1s;
            }
        }
    }
    .qtFlexScrollContainerContainerScrollHide{
        &::-webkit-scrollbar {
            width: 0;
            height: 0;
        }
    }
    .qtFlexScrollContainerContainerScrollShow{
        overflow: scroll;
    }
}
</style>