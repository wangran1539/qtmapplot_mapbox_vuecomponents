<template>
  <div class="qtZbptCopyList">
    <div class="qtZbptCopyList-head">
      <span>{{ title }}</span>
    </div>
    <div class="qtZbptCopyList-body">
      <div class="qtFormPopup_li">
        <span>{{ "搜索" }}</span>
        <qtTextInput
          class="qtTextInput"
          v-model="keyword"
          placeholder="关键词"
          @change="inputChange"
          @keydownEnter="inputChange"
        />
      </div>
      <div class="tree">
        <qtTree
          class="qtTree"
          :treeData="treeData"
          @nodeObj="nodeObj"
          @changeOpen="changeOpen"
          :activeChooseList="activeChooseList"
        />
      </div>
      <div class="button">
        <div class="btn" @click="confirm">确定</div>
        <div class="btn" @click="cancel">取消</div>
      </div>
    </div>
  </div>
</template>
<script>
import {
  getDataSet,
} from "@p/http/qtZzsj.js"
import svgConfig from '@p/svgConfig'
export default {
  name: "qtZbptCopyList",
  props: ["http", "baseUrl","nowChooseDataItem","countryValue","title"],
  data() {
    return {
      svgConfig,
      keyword: "",
      checkRadioVal: 0,
      treeDataClone: [],
      selectInfo:{},
      treeData:[],
      chooseList:[],
      activeChooseList: [],
      isSelect: true,
      oldTreeData:[],
    };
  },
  created() {
    // if (this.plotListData) {
    //   this.treeDataClone = JSON.parse(JSON.stringify(this.plotListData));
    // }
  },
  mounted(){
    this.getTree()
  },
  watch:{
    // plotListData(val){
    //   if (val) {
    //     this.treeDataClone = JSON.parse(JSON.stringify(val));
    //   }
    // }
  },
  methods: {
    getTree(){
      getDataSet(
        this.http,
        this.baseUrl,
        this.nowChooseDataItem.pid,
        true,
        this.countryValue
      ).then((res) => {
        if (
          res.data &&
          res.data.code === 200 &&
          res.data.result &&
          res.data.result.length > 0
        ) {
          this.treeData = res.data.result;
          this.treeData.forEach((j) => {
            j.open = false;
            j.isCheck = false;
            j.showCheckBox = true;
          });
          this.oldTreeData = JSON.parse(JSON.stringify(this.treeData))
        }
      });
    },
    handlePlotIcon(val){
      this.selectInfo = val
    },
    eachSearchRes(list){
        return list.map(v=>{
            let html = v.html.replace(/<color>/g, "red").replace(new RegExp("{text}", 'g'), "").replace(/<text-fill>/g, "#000000").replace(/<inner-lining-color>/g, "#00000000").replace(/<outer-lining-color>/g, "#00000000")
            var reg = new RegExp("(?<=stroke-width:).*?(?=<stroke-width>)", "g")
            var swArr = html.match(reg)
            if (swArr && swArr.length) {
            for (var i = 0; i < swArr.length; i++) {
                var sw = swArr[i].replace("*", "")
                html = html.replace(sw + "*<stroke-width>", Number(sw) * 1);
            }
            }
            return {
                ...v,
                html:html
            }
        })
        
    },
    inputChange(val) {
      this.keyword = val
      if(this.keyword === ""){
        this.isSelect = true
        this.treeData = JSON.parse(JSON.stringify(this.oldTreeData))
      }else{
        this.isSelect = false
        let newTreeData = []
        this.oldTreeData.forEach(item => {
          if(item.name.includes(this.keyword)){
            newTreeData.push(item)
          }
        })
        this.treeData = newTreeData
      }
    },
    confirm() {
      this.$emit("copyToBro", this.chooseList);
    },
    cancel() {
      this.$emit("cancel");
    },
    nodeObj(val){
      let mapData1 = [];
      this.treeData.forEach((item) => {
        if (item.id === val.id) {
          item.isCheck = val.isCheck;
        }
      });
      this.chooseList = mapData1
      if(this.isSelect){
        this.oldTreeData = JSON.parse(JSON.stringify(this.treeData))
      }
      this.oldTreeData.forEach((item) => {
        if (item.id === val.id) {
          item.isCheck = val.isCheck;
        }
        if (item.isCheck) {
          mapData1.push(item.id);
        }
      });
      this.changeOpen(val);
    },
    changeOpen(val) {
      this.activeChooseList = [];
      this.treeData.forEach(item => {
        if(item.id === val.id){
          item.open = !item.open
          this.activeChooseList.push(item.id)
        }
      })
      if(this.isSelect){
        this.oldTreeData = JSON.parse(JSON.stringify(this.treeData))
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.qtZbptCopyList {
  width: 260px;
  border: 1px solid #0d5da4;
  position: fixed;
  left: 1200px;
  top: 200px;

  .qtZbptCopyList-head {
    width: 100%;
    height: 25px;
    background-color: #284977;
    color: #fff;
    line-height: 25px;
    font-size: 14px;

    span {
      padding-left: 5px;
    }
  }

  .qtZbptCopyList-body {
    width: calc(100% - 20px);
    height: calc(100% - 45px);
    background-color: #f3f3f3;
    padding: 10px;

    .qtFormPopup_li > span {
      width: 35px;
    }
    .qtFormPopup_li {
      display: flex;
      justify-content: flex-start;
      font-size: 12px;
      line-height: 30px;

      .tsbhRadio_box {
        flex: 1;
        display: flex;
        flex-wrap: wrap;
      }
      ::v-deep .tsbhMatchingLabelEditPopupDirectionRadio {
        line-height: 24px;
        width: 50%;

        .tsbhRadioInput {
          width: 12px;
          height: 12px;
        }

        .tsbhRadioLabel {
          font-size: 12px;
        }
      }
    }

    .tree {
      width: 100%;
      height: 150px;
      border: 1px solid #808080;
      margin: 10px 0;
      overflow-y: auto;
      overflow-x: hidden;
      &::-webkit-scrollbar {
        width: 5px;
      }

      &::-webkit-scrollbar-thumb {
        background-color: rgba(0, 0, 0, 0.6);
      }

      &::-webkit-scrollbar-thumb:hover {
        background-color: rgba(0, 0, 0, 0.6);
      }
      .plotListBox{
        width: 100%;
        height: 100%;
        display: flex;
        flex-wrap: wrap;
        .plotListBoxLi{
          width: 39px;
          height: 39px;
          user-select: none;
          position: relative;
          cursor: pointer;
          box-sizing: border-box;
          border-right: 1px solid #808080;
          border-bottom: 1px solid #808080;
          padding: 2px;
          ::v-deep div {
            width: 100%;
            height: 100%;
            svg {
                width: 100%;
                height: 100%;
            }
          }
          .plotLibraryListItemPlotItemSelectBorder{
            position: absolute;
            left: -1px;
            top: -1px;
            width: calc(100% - 2px);
            height: calc(100% - 2px);
            border: 2px solid red;
            box-shadow:none;
          }
          // :active{
          //   border: 1px solid red;
          // }
        }
        .plotLibraryListItemPlotItemSelect{
          background:#ffffcc;
        }
      }
      .qtTree1 {
        width: 100%;
        max-height: 118px;
        min-height: 118px;
      }
    }
  }

  .button {
    width: 100%;
    height: 30px;
    display: flex;
    justify-content: space-around;
    align-items: center;

    .btn {
      width: 70px;
      height: 20px;
      background-color: #e6e6e6;
      border: 1px solid rgba(0, 0, 0, 0.8);
      border-radius: 4px;
      font-size: 12px;
      text-align: center;
      line-height: 20px;
    }
  }

  .qtTextInput {
    height: 25px;
    margin-left: 10px;
    flex: 1;
  }
}
</style>