<template>
    <div class="qtChartSelectWrapper"  @mouseover="chartPickerOver" @mouseout="chartPickerOut">
        <div class="qtChartSelect" @click="toggleSelectListOpen" @mousedown="toggleIsOpened">
          <span class="qtChartSelectText">{{getCheckedText()}}</span>
        </div> 
        <div class="qtChartList" v-show="isOpen">
            <span class="wu">无</span>
            <div class="chartListItem" v-for="(item,index) in selectList" :key="index">
                <div class="chartListParentItemRow" @click="expandItem(item)">
                    <div class="chartListItemExpandBtnContainer">
                         <div class="chartListItemExpandBtn" v-if="item.children && item.children.length > 0" :style="`transform: rotate(${item.isExpand ? 225 : 135}deg);`"> </div>
                    </div>
                    <span class="chartTypeName">{{item.name}}</span>
                </div>
                <div class="chartListChildrenItemRow" v-if="item.isExpand">
                    <div :class="{chartListChildrenItem:true,chartListChildrenItemSelected:value===ite.id}" v-for="(ite,ind) in item.children" :key="ind" @click="selectChartItem(ite)">
                        <img :src="ite.picPath" alt="">
                    </div>
                </div>
          </div> 
        </div>
         <input
            class="qtChartSelectHideInput"
            ref="qtChartSelectHideInput"
            @blur="closeFrame"
            type="text"
        />
    </div>
</template>

<script>
export default {
    components:{},
    props: ['value', "selectList"],
    model: {
        prop: "value",
        event: "change",
    },
    data(){
        return {
            isOpen:false,
            isOpened: false,
            isOnFocus:false
        }
    },
    methods:{
        getCheckedText(){
          let str=""
          for(let i=0;i<this.selectList.length;i++){
            if(this.selectList[i].children&&this.selectList[i].children.length){
              let item=  this.selectList[i].children.find(item=>item.id===this.value)
              if(item){
                str=this.selectList[i].name
                break
              }
            }
          }
          return str
        },
        toggleSelectListOpen () {
            if (!this.isOpened) {//判断下拉状态为关闭时打开，防止重复打开
                this.isOpen = true
                this.$refs.qtChartSelectHideInput.focus()
            }else{
                this.isOpen = false
                this.isOnFocus=false
            }
        },
        toggleIsOpened () {//鼠标落下时记录当前的下拉状态
            this.isOpened = this.isOpen
        },
        expandItem(item){
            item.isExpand=!item.isExpand
            this.$forceUpdate()
        },
        selectChartItem(item){
            this.isOpen=false
            this.isOnFocus=false
            this.$emit("change",item.id)
        },
        closeFrame(){
            if(this.isOnFocus){

            }else{
                this.isOpen=false
            }
        },
        chartPickerOver(){
            this.isOnFocus=true
        },
        chartPickerOut(){
            this.isOnFocus=false
        }
      
       
    },
}
</script>

<style lang="scss" scoped>
.qtChartSelectWrapper{
    border: 1px solid #8e8e8e;
    border-radius: 6px;
    background: #fff;
    width: 100%;
    height: 100%;
    position: relative;
    box-sizing: border-box;
    position: relative;
    .qtChartSelect{
        height: 100%;
        padding-left: 6px;
        display: flex;
        align-items: center;
        cursor: pointer;
        user-select: none;
        .qtChartSelectText{
          width: calc(100% - 12px);
          height: 100%;
          line-height: 30px;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
        }
    }
    .qtChartList{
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
        overflow-y: auto;
        
        .chartListItem{
          .chartListParentItemRow{
            display: flex;
            grid-gap: 10px;
            align-items: center;
            .chartListItemExpandBtnContainer{
                width: 20px;
                height: 30px;
                display: flex;
                justify-content: center;
                align-items: center;
                cursor: pointer;
                user-select: none;
                .chartListItemExpandBtn {
                    width: 6px;
                    height: 6px;
                    border-left: 1px solid #303030;
                    border-top: 1px solid #303030;
                }
            }
            .chartTypeName{
                cursor: pointer;
            }

          }
          .chartListChildrenItemRow{
            display: flex;
            padding-left: 30px;
            .chartListChildrenItem{
                border: 1px solid #2f528f;
                height: 40px;
                width: 40px;
                cursor: pointer;
                img{
                    width: 100%;
                    height: 100%;
                }
            }
            .chartListChildrenItemSelected{
                border: 1px solid #39bfe0;
            }
          }
        }
        .wu{
            padding-left: 30px;
            cursor: pointer;
            user-select: none;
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
    .qtChartSelectHideInput {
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