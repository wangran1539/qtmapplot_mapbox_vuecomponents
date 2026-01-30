<template>
    <div class="qtTreeSelectWrapper">
        <div class="qtTreeSelect" @click="toggleSelectListOpen" @mousedown="toggleIsOpened">
            {{ fixLabel ? fixLabel : this.findSelectLabel(treeData)}}
        </div> 
        <div class="qtTreeList" v-show="isOpen">
            <qtTreeSelectItemTree :treeZ="0" :showLabel="this.findSelectLabel(treeData)" :value="value" @qtTreeSelectItemTreeClick="qtTreeSelectItemTreeClick" :item="treeData" />
        </div>
        <div class="qtTreeSelectAllow">

        </div>
        <input type="text"
           class="tsbhSelectContainerHideInput"
           @blur="closeSelectList"
           ref="tsbhSelectContainerRef">
    </div>
</template>

<script>
import qtTreeSelectItemTree from './itemTree.vue'

export default {
    name:'qtTreeSelect',
    props: ['value', 'fixLabel','treeData'],
    model: {
        prop: "value",
        event: "change",
    },
    components:{
        qtTreeSelectItemTree
    },
    data(){
        return {
            isOpen:false,
            isOpened: false,
            // data:{
            //     label:'主标号',
            //     value:'1',
            //     children:[
            //         {
            //             label:'子1',
            //             value:'1-1',
            //             children:[
            //                 {
            //                     label:'孙1',
            //                     value:'1-1-1'
            //                 },
            //                 {
            //                     label:'孙2',
            //                     value:'1-1-2'
            //                 }
            //             ]
            //         },
            //         {
            //             label:'子2',
            //             value:'1-2'
            //         }
            //     ]
            // }
        }
    },
    methods:{
        findSelectLabel(data){
            if(data.value === this.value){
                return data.label
            }else{
                if(data.children){
                    let returnLabel = false
                    for(let i=0;i<data.children.length;i++){
                        const itemFindSelectLabel = this.findSelectLabel(data.children[i])
                        if(itemFindSelectLabel){
                            returnLabel = itemFindSelectLabel
                        }
                    }
                    if(returnLabel)return returnLabel
                }
            }
        },
        qtTreeSelectItemTreeClick(item){
            this.$emit('change', item.value)
        },
        closeSelectList () {
            this.isOpen = false
        },
        toggleSelectListOpen () {
            if (!this.isOpened) {//判断下拉状态为关闭时打开，防止重复打开
                this.isOpen = true
                this.$refs.tsbhSelectContainerRef.focus()
            }
        },
        toggleIsOpened () {//鼠标落下时记录当前的下拉状态
            this.isOpened = this.isOpen
        },
    }
}
</script>

<style lang="scss" scoped>
.qtTreeSelectWrapper{
    border: 1px solid #8e8e8e;
    border-radius: 6px;
    background: #fff;
    width: 100%;
    height: 100%;
    position: relative;
    box-sizing: border-box;
    position: relative;
    .qtTreeSelect{
        height: 100%;
        padding-left: 18px;
        display: flex;
        align-items: center;
        cursor: pointer;
        user-select: none;
    }
    .qtTreeList{
        position: absolute;
        top: 20%;
        left: -1px;
        z-index: 8;
        background: #fff;
        width: calc(100% + 2px);
        border: 1px solid #8e8e8e;
        border-radius: 0 0 6px 6px;
        border-top: 0;
        padding-left: 18px;
        padding-bottom: 8px;
        box-sizing: border-box;
    }
    .tsbhSelectContainerHideInput {
        width: 0;
        height: 0;
        position: absolute;
        border: 0;
        outline: none;
        right: 0;
        box-sizing: border-box;
        z-index: -100;
    }
    .qtTreeSelectAllow{
        box-sizing: unset;
        width: 6px;
        height: 6px;
        border-top: 1px solid #000;
        border-left: 1px solid #000;
        transition: all 0.4s;
        position: absolute;
        right: 8px;
        top:calc(50% - 6px);
        transform: rotate(225deg);
        cursor: pointer;
        user-select: none;
    }
}
</style>