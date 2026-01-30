<template>
    <div class="treeItemWrapper">
        <div class="treeItemContainer"  v-for="(item,index) in treeClass" :key="index">
            <div class="treeItemContent" :class="{treeItemContentFirst:indexs.length===0&&index===0}" :style="`padding-left:${10*indexs.length}%;`">
                <div class="treeItemExpandContainer" @click="expandClick(item)">
                    <div class="treeItemExpand" v-if="item.children && item.children.length" :style="`transform: rotate(${ expandIds.includes(item.id) ? 225 : 135 }deg);`"></div>
                </div>
                <div class="treeItemContainer">
                    <slot :item="item" :indexs="[...indexs,index]">
                        {{ item.name }}
                    </slot>
                </div>
            </div>
            
            <treeItem
                v-if="item.children && item.children.length"
                v-show="expandIds.includes(item.id)"
                :treeClass="item.children"
                :indexs="[...indexs,index]"
                :expandIds="expandIds"
                @treeEvent="treeEvent"
                v-slot:default="slotProps"
            >
                <slot :item="slotProps.item" :indexs="slotProps.indexs"></slot>
            </treeItem>


        </div>
    </div>
</template>

<script>
export default {
    name:'treeItem',
    props:['treeClass', 'indexs', 'expandIds' ],
    methods:{
        treeEvent(param){
            this.$emit('treeEvent',param)
        },
        expandClick(item){
            this.treeEvent({
                type:'expandClick',
                val:item.id
            })
        }
    }
}
</script>

<style lang="scss" scoped>
.treeItemWrapper{
    .treeItemContainer{
        .treeItemContent{
            height: 50px;
            background: #fff;
            border-bottom: 1px solid #595959;
            border-right: 1px solid #595959;
            box-sizing: border-box;
            display: flex;
            .treeItemExpandContainer{
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                width: 20px;
                cursor: pointer;
                user-select: none;
                .treeItemExpand{
                    width: 6px;
                    height: 6px;
                    border-left: 1px solid #303030;
                    border-top: 1px solid #303030;
                }
            }
            .treeItemContainer{
                flex: 1;
                height: 100%;
                display: flex;
                align-items: center;
            }
        }

        .treeItemContentFirst{
        }
    }
    
}
</style>