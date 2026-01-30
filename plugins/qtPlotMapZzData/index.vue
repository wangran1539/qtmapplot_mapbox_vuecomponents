<template>
  <div class="plotMapManagement">
    <div class="plotMapManagementSearchInputWrapper">
      <qtTextInput
        class="plotMapManagementSearchInput"
        v-model="searchText"
        @keydownEnter="plotSearchInputBtnClick($event, true)"
        placeholder="请输入搜索关键字"
      />
      <div
        class="plotMapManagementSearchInputBtn"
        v-html="
          searching ? svgConfig.inputClear : svgConfig.qtPlotLibrarySearch
        "
        @click="plotSearchInputBtnClick(searchText,true)"
      ></div>
    </div>
    <div class="plotMapManagementTreeWrapper">
      <qtTree
        class="qtTree qtTree_list"
        :treeData="treeData"
        @nodeObj="nodeObj"
        @changeOpen="changeOpen"
        :isShowLevel="false"
        :activeChooseList="activeChooseList"
      />
    </div>
    <div class="plotMapManagementBtnWrapper">
      <div class="plotMapManagementBtn" @click="plotMapManagementBtnClick">添加数据图</div>
    </div>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import {
  getDataSet,
} from "@p/http/qtZzsj.js";
import { addZzToScenario } from '@p/http/qtPlotManage'

export default {
  name:"qtPlotMapZzData",
  props:['http', 'baseUrl', 'scenesInfo'],
  data() {
    return {
      svgConfig,
      searchText: "",
      searching: false,
      treeData: [],
      countryValue: "107",
      activeChooseList: [],
      checkedData:[],
      zchjId:"",
    };
  },
  mounted() {
    this.getSjjData();
  },
  methods: {
    plotMapManagementBtnClick(){
      let txDataList = []
      if(this.checkedData.length > 0){
        this.checkedData.forEach(item => {
          txDataList.push({
            "scenarioId": this.scenesInfo.id,
            "setId": item.id
          })
        })
      }
      addZzToScenario(this.http,this.baseUrl,txDataList).then(async res => {
        if(res && res.data && res.data.code === 200){
          this.$message.success("添加成功！")
          this.$parent.$parent.closeScenarioManageDialog()
          if(qtPluginsManager.refs.qtPlotManageTree)await qtPluginsManager.refs.qtPlotManageTree.refreshTreeData(undefined,[3000]);
          if(qtPluginsManager.refs.qtZzsjBattlefieldEnvironment)qtPluginsManager.refs.qtZzsjBattlefieldEnvironment.changeCheckIdList1();
          setTimeout(() => {
            qtPluginsManager.refs.qtZzsjBattlefieldEnvironment.getSjjData();
            qtPluginsManager.refs.qtTxcjSystemsManagement.getTreeData(qtPluginsManager.refs.qtTxcjSystemsManagement.countryValue);
          },500);
        }
      })
    },
    plotSearchInputBtnClick(val) {
      this.searchText = val
      this.getSjjData();
    },
    getSjjData() {
      getDataSet(this.http, this.baseUrl, 0, true).then((res) => {
        if (res.data && res.data.code === 200 && res.data.result) {
          res.data.result.forEach((item) => {
            if (item.name === "战场环境") {
              this.zchjId = item.id;
              getDataSet(this.http, this.baseUrl, item.id, false).then((res) => {
                if (res.data && res.data.code === 200 && res.data.result) {
                  let newTreeData = []
                  newTreeData = res.data.result;
                  newTreeData.forEach((j) => {
                    j.open = false;
                    j.isCheck = false;
                    j.showCheckBox = true;
                  });
                  let newTreeDataId = []
                  newTreeData.forEach(item => {
                    if(item.name.includes(this.searchText)){
                      newTreeDataId.push(item.id)
                    }
                    if(item.children){
                      item.children.forEach(j => {
                        if(j.name.includes(this.searchText)){
                          newTreeDataId.push(j.id)
                        }
                        if(j.children){
                          j.children.forEach(i => {
                            if(i.name.includes(this.searchText)){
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
                    this.treeData = newTreeData
                  }, 100);
                }
              });
            }else if(item.name === "战场设施"){
              getDataSet(
                this.http,
                this.baseUrl,
                item.id,
                false,
                undefined
              ).then((res) => {
                if (res.data && res.data.code === 200 && res.data.result) {
                  let newData = res.data.result
                  newData.forEach((j) => {
                    j.open = false;
                    j.isCheck = false;
                    j.showCheckBox = true;
                  });
                  setTimeout(() => {
                    this.treeData = [...this.treeData,...newData]
                  }, 200);
                }
              });
            }
          });
        }
      });
      
    },
    nodeObj(val) {
      if(val.isCheck){
        this.pushObj(val,this.checkedData)
      }else{
        this.deleteObj(this.checkedData,val)
      }
      if (val.children) {
        val.children.forEach((i) => {
          i.isCheck = val.isCheck;
          if(val.isCheck){
            this.pushObj(i,this.checkedData)
          }else{
            this.deleteObj(this.checkedData,i)
          }
          if (i.children) {
            i.children.forEach((j) => {
              j.isCheck = val.isCheck;
              if(val.isCheck){
                this.pushObj(j,this.checkedData)
              }else{
                this.deleteObj(this.checkedData,j)
              }
            });
          }
        });
      }
      this.changeOpen(val);
    },
    deleteObj(oldArr,val){
      oldArr.forEach((item,index) => {
        if(item.id === val.id){
          oldArr.splice(index,1)
        }
      })
    },
    pushObj(val,newArr){
      let isPush = true
      if(newArr.length === 0) newArr.push(val);
      newArr.forEach(item => {
        if(item.id === val.id){
          isPush = false
        }
      })
      if(isPush){
        newArr.push(val)
      }
    },
    changeOpen(val) {
      this.activeChooseList = [];
      this.treeData.forEach(item => {
        if(item.id === val.id){
          item.open = !item.open
          this.activeChooseList.push(item.id)
        }else{
          if(item.children){
            item.children.forEach(j => {
              if(j.id === val.id){
                j.open = !j.open
                this.activeChooseList.push(j.id)
              }else{
                if(j.children){
                  j.children.forEach(i => {
                    if(i.id === val.id){
                      i.open = !i.open
                      this.activeChooseList.push(i.id)
                    }
                  });
                }
              }
            });
          }
        }
      })
    },
  },
};
</script>

<style lang="scss" scoped>
.plotMapManagement {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  grid-gap: 10px;
  .plotMapManagementSearchInputWrapper {
    height: 30px;
    display: flex;
    position: relative;
    .plotMapManagementSearchInput {
      flex: 1;
      height: 100%;
    }
    .plotMapManagementSearchInputBtn {
      position: absolute;
      right: 10px;
      top: 50%;
      width: 18px;
      height: 18px;
      transform: translateY(-50%);
      cursor: pointer;
      user-select: none;
    }
  }
  .plotMapManagementTreeWrapper {
    background: #fff;
    border: 1px solid #a8a8a8;
    flex: 1;
    padding: 4px 0 4px 4px;
    overflow-y: auto;
    .qtTree {
      width: 100%;
      box-sizing: border-box;
      overflow-y: auto;
      overflow-x: hidden;
      padding: 10px 25px 10px 0;
      margin: 0;
      flex: 1;
    }
  }
  .plotMapManagementBtnWrapper {
    display: flex;
    justify-content: center;
    .plotMapManagementBtn {
      height: 30px;
      border: 1px solid #4d4d4d;
      background: #e6e6e6;
      border-radius: 6px;
      cursor: pointer;
      user-select: none;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 0 20px;
    }
  }
}
</style>