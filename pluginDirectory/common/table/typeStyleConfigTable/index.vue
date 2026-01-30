<template>
    <div class="typeStyleConfigTableWrapper">
        <div class="typeStyleConfigTableTopContainer">
            <div class="typeStyleConfigTableTopLeft">{{columnLeftName}}</div>
            <div class="typeStyleConfigTableTopRight" ref="typeStyleConfigTableTopRight">
                <div class="typeStyleConfigTableTopRightContainer" :class="contentClassName">
                    <div class="typeStyleConfigTableTopRightItem" v-for="(item,index) in column" :key="index" >
                        {{ item.name }}
                    </div>
                </div>
            </div>
        </div>
        <div class="typeStyleConfigTableBottomContainer">
            <div class="typeStyleConfigTableLeft">
                <qtFlexScrollContainer :hideScroll="true" ref="leftScrollRefContainer" @flexScroll="leftScroll" >
                    <treeLeftItem :treeClass="treeClass" :column="column" :indexs="[]" :expandIds="expandIds" @treeEvent="treeEvent" v-slot:default="slotProps">
                        <slot name="leftItem" :item="slotProps.item" :indexs="slotProps.indexs"></slot>
                    </treeLeftItem>
                </qtFlexScrollContainer>
            </div>
            <div class="typeStyleConfigTableRight">
                <qtFlexScrollContainer :showScroll="true" ref="rightScrollRefContainer" @flexScroll="rightScroll" :isXScroll="true" >

                    <treeRightItem :treeClass="treeClass" 
                        :column="column" 
                        :indexs="[]" 
                        :contentClassName="contentClassName" 
                        :expandIds="expandIds"
                        v-slot:default="slotProps"
                    >
                        <slot :item="slotProps.item" :column="slotProps.column" :index="slotProps.index" :indexs="slotProps.indexs"></slot>
                    </treeRightItem>
                </qtFlexScrollContainer>
            </div>
            <div class="typeStyleConfigTableBottomRightLine">
                
            </div>
            <div class="typeStyleConfigTableBottomBottomLine">
                
            </div>
        </div>
    </div>
</template>

<script>
import treeLeftItem from './treeLeftItem.vue'
import treeRightItem from './treeRightItem.vue'

export default {
    name:'typeStyleConfigTable',
    props:{
        treeClass:{ type:Array, default:(()=>{ return [] })},
        column:{ type:Array },
        columnLeftName:{ type:String, default:""},
        contentClassName:{ type:String },
    },
    components:{ treeLeftItem, treeRightItem },
    data(){
        return{
            expandIds:[]
        }
    },
    mounted(){
        // this.leftScrollRef = this.leftScrollRefContainer.getRef()
        // this.rightScrollRef = this.rightScrollRefContainer.getRef()
    },
    methods:{
        treeEvent({ type, val }){
            switch (type) {
                case 'expandClick':
                    if(this.expandIds.includes(val)){
                        this.expandIds = this.expandIds.filter(v=>v!==val)
                    }else{
                        this.expandIds.push(val)
                    }
                    break;
                default:
                    console.error(`无效类型${type}pluginDirectory/common/table/typeStyleConfigTable/index.vue`)
                    break;
            }
        },
        leftScroll(e){
            this.$refs.rightScrollRefContainer.getRef().scrollTop = e.target.scrollTop
        },
        rightScroll(e){
            this.$refs.typeStyleConfigTableTopRight.scrollLeft = e.target.scrollLeft
            this.$refs.leftScrollRefContainer.getRef().scrollTop = e.target.scrollTop
        }
    }
}
</script>

<style lang="scss" scoped>
.typeStyleConfigTableWrapper{
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    border-left:1px solid #000;
    .typeStyleConfigTableTopContainer{
        height: 50px;
        display: flex;
        .typeStyleConfigTableTopLeft{
            display: flex;
            border-top:1px solid #000;
            border-right:1px solid #000;
            width: 160px;
            border-bottom:1px solid #000;
            box-sizing: border-box;
            background: #cccccc;
            justify-content: center;
            align-items: center;
        }
        .typeStyleConfigTableTopRight{
            border-top:1px solid #000;
            background: #cccccc;
            width: calc(100% - 165px);
            height: 100%;
            overflow-x: auto;
            border-right:1px solid #000;
            border-bottom:1px solid #000;
            box-sizing: border-box;
            &::-webkit-scrollbar {
                width: 0;
                height: 0;
            }
            .typeStyleConfigTableTopRightContainer{
                display: flex;
                height: 100%;
                .typeStyleConfigTableTopRightItem{
                    flex: 1;
                    border-right:1px solid #000;
                    height: 100%;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    &:last-child{
                        border-right: 0;
                    }
                }
            }
        }
    }
    .typeStyleConfigTableBottomContainer{
        flex: 1;
        display: flex;
        position: relative;
        .typeStyleConfigTableLeft{
            width: 160px;
            display: flex;
        }
        .typeStyleConfigTableRight{
            flex: 1;
            display: flex;
            height: calc(100% + 5px);
        }
        .typeStyleConfigTableBottomRightLine{
            width: 1px;
            height: 100%;
            background: #000;
            position: absolute;
            right: 5px;
            top: 0;
            pointer-events: none;
        }
        .typeStyleConfigTableBottomBottomLine{
            width: calc(100% - 5px);
            height: 1px;
            background: #000;
            position: absolute;
            left: 0px;
            bottom: 0px;
            pointer-events: none;
        }
    }
}
</style>