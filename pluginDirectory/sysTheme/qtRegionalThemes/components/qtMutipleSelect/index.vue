<template>
    <div class="qtTreeSelectWrapper" @mouseover="treePickerOver" @mouseout="treePickerOut">
        <div class="qtTreeSelect" @click="toggleSelectListOpen" @mousedown="toggleIsOpened">
          <span class="qtTreeSelectText">{{getCheckedText()}}</span>
        </div> 
        <div class="qtTreeList" v-show="isOpen">
          <div class="selectListItem" v-for="(item,index) in selectList" :key="index">
                <tsbhCheckbox 
                    v-model="item.selected"
                    @change="itemSelectChange($event,item,index)"/>
                <span class="selectListItemName" :title="item.label">{{item.label}}</span>
          </div> 
        </div>
        <input
            class="qtTreeSelectHideInput"
            ref="qtTreeSelectHideInput"
            @blur="closeFrame"
            type="text"
        />
    </div>
</template>

<script>
import qtTree from "../regionalThemesTree.vue"
export default {
    components:{
      qtTree
    },
    props: ['value', "selectList"],
    model: {
        prop: "value",
        event: "change",
    },
    data(){
        return {
            isOpen:false,
            isOpened: false,
            checkIdList:[],
            activeChooseList:[],
            checkedList:[],
            checkedIdList:[],
            isOnFocus:false
        }
    },
    methods:{
        getCheckedText(){
            let str=""
            let data= this.selectList.filter(item=>item.selected===true);
            data.forEach(item=>{
                str=str+item.label+","
            })
            return str
        },
        itemSelectChange(e,item,index){
            let list=this.selectList.filter(item=>item.selected).map((item)=>{
                return item.value
            });
            this.$emit("change",list)
            this.$emit("changeItem",item)
            this.$forceUpdate()
        },
        toggleSelectListOpen () {
            if (!this.isOpened) {//判断下拉状态为关闭时打开，防止重复打开
                this.isOpen = true
                this.$refs.qtTreeSelectHideInput.focus()
            }else{
                this.isOnFocus=false
                this.isOpen = false
            }
        },
        toggleIsOpened () {//鼠标落下时记录当前的下拉状态
            this.isOpened = this.isOpen
        },
        closeFrame(){
            if(this.isOnFocus){
                this.$refs.qtTreeSelectHideInput.focus()
            }else{
                this.isOpen=false
            }
        },
        treePickerOver(){
            this.isOnFocus=true
        },
        treePickerOut(){
            this.isOnFocus=false
        }  
    },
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
        padding-left: 6px;
        display: flex;
        align-items: center;
        cursor: pointer;
        user-select: none;
        .qtTreeSelectText{
          width: calc(100% - 12px);
          height: 100%;
          line-height: 30px;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
        }
    }
    .qtTreeList{
        position: absolute;
        top: 90%;
        left: -1px;

        z-index: 8;
        background: #fff;
        width: calc(100% + 2px);
        max-height: 240px;
        border-radius: 0 0 6px 6px;
        border: 1px solid #8e8e8e;
        border-top: 0;
        box-sizing: border-box;
        
        .selectListItem{
          display: flex;
          height: 30px;
          align-items: center;
          padding-left: 10px;
          grid-gap: 6px;
          .selectListItemName{
            display: block;
            white-space: nowrap;
            text-overflow: ellipsis;
            overflow: hidden;
          }
        }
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
     .qtTreeSelectHideInput {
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