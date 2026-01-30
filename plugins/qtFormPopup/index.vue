<template>
  <div class="qtFormPopup">
    <div class="qtFormPopup-head">
      <span>{{ title }}</span>
    </div>
    <div class="qtFormPopup-body">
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
      <!-- <div class="qtFormPopup_li" v-if="types.length">
        <span>{{ "类型" }}</span>
        <div class="tsbhRadio_box">
          <tsbhRadio
            :label="item.label"
            v-model="checkRadioVal"
            :radioKey="item.value"
            @change="checkRadio(item)"
            class="tsbhMatchingLabelEditPopupDirectionRadio"
            v-for="(item, index) in types"
            :key="index"
          />
        </div>
      </div> -->
      <div class="tree">
        <!-- <tree :treeData="treeDataClone" @nodeClick="nodeClick"></tree> -->
        <qtTree
          class="qtTree"
          :treeData="treeDataClone"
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
export default {
  name: "qtFormPopup",
  props: {
    http: {
      type: Function,
      default: () => {
        return function () {};
      },
    },
    baseUrl: {
      type: Object,
      default: () => {
        return {};
      },
    },
    title: {
      type: String,
      default: "打击导弹/弹药",
    },
    countryValue: {
      type: String,
      default: "107",
    },
    types: {
      type: Array,
      default: () => {
        return [
          {
            label: "对空",
            value: 0,
          },
          {
            label: "对海",
            value: 1,
          },
          {
            label: "弹药",
            value: 2,
          },
          {
            label: "对空",
            value: 0,
          },
          {
            label: "对海",
            value: 1,
          },
          {
            label: "弹药",
            value: 2,
          },
        ];
      },
    },
    treeData: {
      type: Array,
      // default:[{
      //     id: -1,
      //     name: "类别A",
      //     open: true,
      //     children: [{
      //         id: 1,
      //         name: "AIM-9短程空空导弹",
      //         open: true,
      //     }, {
      //         id: 2,
      //         name: "AIM-120短程空空导弹",
      //         open: true,
      //     }, {
      //         id: 3,
      //         name: "AIM-132短程空空导弹",
      //         open: true,
      //     }]
      // }, {
      //     id: -2,
      //     name: "类别B",
      //     open: true,
      //     children: [{
      //         id: 4,
      //         name: "AGM-88高速反辐射导弹",
      //         open: true,
      //     }, {
      //         id: 5,
      //         name: "AGM-154滑翔炸弹",
      //         open: true,
      //     }, {
      //         id: 6,
      //         name: "AGM-158巡航导弹",
      //         open: true,
      //     }]
      // }]
    },
  },
  data() {
    return {
      keyword: "",
      checkRadioVal: 0,
      treeDataClone: [],
      activeChooseList:[],
      oldTreeList:[]
    };
  },
  created() {
    if (this.treeData) {
      this.treeDataClone = JSON.parse(JSON.stringify(this.treeData));
      this.oldTreeList = JSON.parse(JSON.stringify(this.treeData));
    }
  },
  watch:{
    treeData(val){
      if (val) {
        this.treeDataClone = JSON.parse(JSON.stringify(val));
        this.oldTreeList = JSON.parse(JSON.stringify(val));
      }
    }
  },
  methods: {
    inputChange(val) {
      this.keyword = val
      this.searchTree(this.treeDataClone, val);
    },
    searchTree(tree, keyword, includeChildren = false) {
      let newTreeDataId = []
      let newTreeData = JSON.parse(JSON.stringify(this.oldTreeList))
      newTreeData.forEach(item => {
        if(item.name.includes(keyword)){
          newTreeDataId.push(item.id)
        }
        if(item.children){
          item.children.forEach(j => {
            if(j.name.includes(keyword)){
              newTreeDataId.push(j.id)
            }
            if(j.children){
              j.children.forEach(i => {
                if(i.name.includes(keyword)){
                  newTreeDataId.push(i.id)
                }
              })
            }
          })
        }
      })
      newTreeData.forEach((item,index) => {
        if(item.children){
          item.children.forEach((j,indexJ) => {
            if(j.children){
              for(let i = j.children.length - 1 ; i >= 0 ; i--){
                if(newTreeDataId.indexOf(j.children[i].id) === -1){
                  j.children.splice(i,1)
                }
              }
            }
          })
          setTimeout(() => {
            for(let k = item.children.length - 1 ; k >= 0 ; k--){
              if((!item.children[k].children || item.children[k].children.length === 0) && newTreeDataId.indexOf(item.children[k].id) === -1){
                item.children.splice(k,1)
              }
            }
          }, 50);
        }
      })
      setTimeout(() => {
        for(let q = newTreeData.length - 1 ; q >= 0 ; q--){
          if((!newTreeData[q].children || newTreeData[q].children.length === 0) && newTreeDataId.indexOf(newTreeData[q].id) === -1){
            newTreeData.splice(q,1)
          }
        }
        if (!keyword) {
          this.treeDataClone = JSON.parse(JSON.stringify(this.oldTreeList));
        } else this.treeDataClone = newTreeData;
      }, 100);
      // const newTree = [];
      // for (let index = 0; index < tree.length; index++) {
      //   const node = tree[index];
      //   if (node.name.includes(keyword)) {
      //     newTree.push({
      //       ...node,
      //       children: includeChildren
      //         ? this.searchTree(node.children || [], "", true)
      //         : [],
      //     });
      //   } else if (node.children) {
      //     const result = this.searchTree(node.children, keyword, true);
      //     if (result.length > 0) {
      //       newTree.push({ ...node, children: result });
      //     }
      //   }
      // }
    },
    nodeClick(val) {
      this.checkList = val;
      this.$emit("nodeClick", val);
    },
    confirm() {
      this.$emit("confirm", { type: this.checkRadioVal, id:this.activeChooseList[0] });
    },
    cancel() {
      this.$emit("cancel");
    },
    checkRadio(item) {
      this.$emit("checkRadio", item);
    },
    changeOpen(val) {
      this.activeChooseList = [];
      this.treeDataClone.forEach((item) => {
        if (item.id === val.id) {
          item.open = !item.open;
          this.activeChooseList.push(item.id);
          if (item.children) {
            item.children.forEach((i) => {
              this.activeChooseList.push(i.id);
            });
          } else {
            if(val.type === "DataSet" && this.keyword === ""){
              getDataSet(
                this.http,
                this.baseUrl,
                item.id,
                true,
                this.countryValue
              ).then((res) => {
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
                    j.showCheckBox = false;
                    this.activeChooseList.push(j.id);
                  });
                }
                if(this.keyword === ""){
                  this.oldTreeList = JSON.parse(JSON.stringify(this.treeDataClone));
                }
              });
            }
          }
        } else {
          if (item.children) {
            item.children.forEach((j) => {
              if (j.id === val.id) {
                j.open = !j.open;
                this.activeChooseList.push(j.id);
                if (j.children) {
                  j.children.forEach((i) => {
                    this.activeChooseList.push(i.id);
                  });
                } else {
                  if(val.type === "DataSet" && this.keyword === ""){
                    getDataSet(
                      this.http,
                      this.baseUrl,
                      j.id,
                      true,
                      this.countryValue
                    ).then((res) => {
                      if (
                        res.data &&
                        res.data.code === 200 &&
                        res.data.result &&
                        res.data.result.length > 0
                      ) {
                        j.children = res.data.result;
                        j.children.forEach((i) => {
                          i.open = false;
                          i.isCheck = j.isCheck;
                          i.showCheckBox = false;
                          this.activeChooseList.push(i.id);
                        });
                      }
                      if(this.keyword === ""){
                        this.oldTreeList = JSON.parse(JSON.stringify(this.treeDataClone));
                      }
                    });
                  }
                }
              }else{
                if (j.children){
                  j.children.forEach(i => {
                    if (i.id === val.id){
                      i.open = !i.open;
                      this.activeChooseList.push(i.id);
                    }
                  })
                }
              }
            });
          }
        }
      });
      this.activeChooseList = [...new Set(this.activeChooseList)];
    },
  },
};
</script>
<style lang="scss" scoped>
.qtFormPopup {
  width: 260px;
  border: 1px solid #0d5da4;
  position: fixed;
  left: 1200px;
  top: 200px;

  .qtFormPopup-head {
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

  .qtFormPopup-body {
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