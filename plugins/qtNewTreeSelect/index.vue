<template>
    <div class="qtTreeSelectWrapper">
        <div class="qtTreeSelect" @click="toggleSelectListOpen" @mousedown="toggleIsOpened">
          <span class="qtTreeSelectText">{{this.checkedList.toString()}}</span>
            <!-- {{ fixLabel ? fixLabel : this.findSelectLabel(treeData)}} -->
        </div> 
        <div class="qtTreeList" v-show="isOpen">
          <qtTree
            class="qtTree"
            :treeData="treeData"
            @nodeObj="nodeObj"
            :checkIdList="checkIdList"
            @changeOpen="changeOpen"
            :activeChooseList="activeChooseList"
          />
            <!-- <qtTreeSelectItemTree :treeZ="0" :showLabel="this.findSelectLabel(treeData)" :value="value" @qtTreeSelectItemTreeClick="qtTreeSelectItemTreeClick" :item="treeData" /> -->
        </div>
        <div class="qtTreeSelectAllow">

        </div>
        <!-- <input type="text"
           class="tsbhSelectContainerHideInput"
           @blur="closeSelectList"
           ref="tsbhSelectContainerRef"> -->
    </div>
</template>

<script>
import {
  getDataSet,
} from "@p/http/qtZzsj.js"
export default {
    name:'qtNewTreeSelect',
    props: ['value', 'fixLabel','treeData', "http", "baseUrl"],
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
                // this.$refs.tsbhSelectContainerRef.focus()
            }else{
                this.isOpen = false
            }
        },
        toggleIsOpened () {//鼠标落下时记录当前的下拉状态
            this.isOpened = this.isOpen
        },
        nodeObj(val) {
          this.checkedList = []
          this.checkedIdList = []
          this.treeData.forEach((item) => {
            if (item.id === val.id) {
              item.isCheck = val.isCheck;
              if (item.children) {
                item.children.forEach((j) => {
                  j.isCheck = item.isCheck;
                });
              }
            } else {
              if (item.children) {
                item.children.forEach((j) => {
                  if (j.id === val.id) {
                    j.isCheck = val.isCheck;
                  }
                });
              }
            }
          });
          this.treeData.forEach((item) => {
            if (item.children) {
              let check = false;
              item.children.forEach((j) => {
                if (j.isCheck === true) {
                  check = true;
                  this.checkedList.push(j.name)
                  this.checkedIdList.push(j.id)
                }
              });
              item.isCheck = check;
            }
          });
          this.isOpen = false
          this.checkedList = [...new Set(this.checkedList)];
          this.checkedIdList = [...new Set(this.checkedIdList)];
          this.$emit('chooseObj',{chooseText:this.checkedList,chooseId:this.checkedIdList})
          this.changeOpen(val);
        },
        changeOpen(val) {
          this.activeChooseList = [];
          this.treeData.forEach((item) => {
            if (item.id === val.id) {
              item.open = !item.open;
              this.activeChooseList.push(item.id);
              if (item.children) {
                item.children.forEach((i) => {
                  this.activeChooseList.push(i.id);
                });
              } else {
                getDataSet(this.http, this.baseUrl, item.id, true).then((res) => {
                  console.log(res);
                  if (
                    res.data &&
                    res.data.code === 200 &&
                    res.data.result &&
                    res.data.result.length > 0
                  ) {
                    item.children = res.data.result;
                    item.children.forEach((j) => {
                      j.open = false;
                      j.isCheck = item.isCheck;
                      this.activeChooseList.push(j.id);
                    });
                  }
                });
              }
            } else {
              if (item.children) {
                item.children.forEach((j) => {
                  if (j.id === val.id) {
                    j.open = !j.open;
                    this.activeChooseList.push(j.id);
                  }
                });
              }
            }
          });
          this.activeChooseList = [...new Set(this.activeChooseList)];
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
        padding-left: 6px;
        display: flex;
        align-items: center;
        cursor: pointer;
        user-select: none;
        .qtTreeSelectText{
          width: calc(100% - 12px);
          height: 100%;
          line-height: 35px;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
        }
    }
    .qtTreeList{
        position: absolute;
        top: 35px;
        left: -1px;
        z-index: 8;
        background: #fff;
        width: calc(100% + 2px);
        max-height: 240px;
        border-radius: 0 0 6px 6px;
        border-top: 0;
        box-sizing: border-box;
        .qtTree {
          border: 1px solid red;
          width: 180px;
          height: 100%;
          background: #fff;
          overflow-x: hidden;
          overflow-y: auto;
          padding: 0 20px 0 0;
          margin-top: 0px;
          border: 1px solid #8e8e8e;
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