<template>
    <div class="listSelectWrapper">
        <div class="listContainer" v-if="isOpen">
            <div class="listItem" :title="item[title]" v-for="(item,index) in selectList" :key="index" @mousedown="selectItem(item)">{{item[title]}}</div>
        </div>
        <input
            class="listSelectHideInput"
            ref="listSelectHideInput"
            @blur="close"
            type="text"
        />
    </div>
</template>

<script>
export default {
    components:{},
    props: {
        selectList: {
            type: Array,
            default: (() => {
                return []
            })
        },
        title:{
            type: String,
            default: (() => {
                return "label"
            })
        }
    },
    data(){
        return {
            isOpen:false,
        }
    },
    methods:{
        open(){
            this.isOpen=true;
            this.$refs.listSelectHideInput.focus()
        },
        selectItem(item){
            this.close()
            this.$emit("select",item)
        },
        close(){
            this.isOpen=false
        },
    },
}
</script>

<style lang="scss" scoped>
.listSelectWrapper{
    .listContainer{
            background: #fff;
            border: 1px solid #000;
            padding: 10px 0;
            position: absolute;
            top: -1px;
            left: 100%;
            z-index: 1;
            .listItem{
                padding: 0 10px;
                white-space: nowrap;
                cursor: pointer;
                white-space: nowrap;
                max-width: 140px;
                text-overflow: ellipsis;
                overflow: hidden;
                &:hover{
                    background: #ffe699;
                }
            }

        }
    .listSelectHideInput {
        position: fixed;
        width: 0px;
        height: 0px;
        overflow: hidden;
        max-width: 0px;
        max-height: 0px;
        border: 0;
        left: -100%;
        top: -100%;
    }
}
</style>