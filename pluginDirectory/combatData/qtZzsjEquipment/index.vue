<template>
  <div class="zzsj_zchj">
    <qtZzsjQuickPage :title="'数据列表'">
      <div class="head">
        <div class="control_list">
          <label>国家地区</label>
          <qtSelect
            v-model="countryValue"
            :selectList="countryOptions"
            @change="selectChange"
            class="qtSelect"
          >
          </qtSelect>
        </div>
        <div class="control_list">
        <label>平台类型</label>
          <qtSelect
            v-model="equipmentTypeValue"
            :selectList="equipmentTypeList"
            @change="selectEquipmentChange"
            class="qtSelect"
          >
          </qtSelect>
        </div>
        <div class="control_list">
          <label>搜索</label>
          <div class="plotSearchInputWrapper">
              <qtTextInput class="plotSearchInput" v-model="searchText" @keydownEnter="plotSearchInputBtnClick($event,true)" placeholder="关键字" />
              <div class="plotSearchInputBtn" v-html="searching?svgConfig.inputClear:svgConfig.qtPlotLibrarySearch" @click="plotSearchInputBtnClick(searchText,true)"></div>
          </div>
        </div>
      </div>
      <div class="tree_box">
        <qtTree
          class="qtTree"
          :treeData="treeData"
          @nodeObj="nodeObj"
          :checkIdList="checkIdList"
          @contextmenu="contextmenu"
          @changeOpen="changeOpen"
          :isShowLevel="false"
          :isShowIcon="false"
          :activeChooseList="activeChooseList"
        />
      </div>
    </qtZzsjQuickPage>
    <qtZzsjEquipmentDetail
      v-if="qtZzsjBattlefieldFacilitiesDetailFlag"
      :countryOptions="copyCountryOptions"
      :baseUrl="baseUrl"
      :http="http"
      :countryValue="countryValue"
      class="qtZzsjBattlefieldFacilitiesDetail"
      :nowChooseDataItem="nowChooseDataItem"
      :zcssId="zcssId"
      @tableChange="tableChange"
      @changePlotLevel="changePlotLevel"
      @clearPlot="clearPlot"
      @updataListNum="updataListNum"
      @upDataTree="upDataTree"
      @qtZzsjBattlefieldFacilitiesDetailOpen="
        qtZzsjBattlefieldFacilitiesDetailOpen
      "
    />
    <div
      class="treeRightMenu"
      v-show="isShowTreeRightMenu"
      :style="`top:${treeRightMenu.top}px;left:${treeRightMenu.left}px;`"
    >
      <div
        v-for="(item, index) in treeRightMenuList[treeRightMenu.listIndex]"
        :key="index"
        @mousedown="treeRightMenuItemClick(item)"
        :class="`treeRightMenuRow${item.type || ''}`"
        :style="{ color: item.disabled ? '#ccc' : '#000000' }"
      >
        <span v-html="item.icon" class="btnImg"></span>
        {{ item.name || "" }}
      </div>
    </div>
    <!-- 隐藏input用于实现失焦 -->
    <input
      class="treeRightMenuHideInput"
      ref="treeRightMenuHideInput"
      @blur="closeMenu"
      @focus="openMenu"
      type="text"
    />
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import {
  getDataSet,
  getDataEntryMap,
  getDataSetMap,
  editDataEntry,
  editDataSet,
} from "@p/http/qtZzsj.js"
import { getCountryList } from "@p/http/qtColorOption";
import qtZzsjQuickPage from "./qtZzsjQuickPage.vue";

let mapPlotListObj = {};
export default {
  name: "qtZzsjEquipment",
  props: ["leaveData", "http", "baseUrl"],
  components: {
    qtZzsjQuickPage,
  },
  data() {
    return {
      svgConfig,
      qtZzsjBattlefieldFacilitiesDetailFlag: false,
      styleData: [
        {
          check: true,
          checkVal: true,
          label: "图标",
          type: "numberInput",
        },
        {
          check: false,
          label: "图标替代",
          type: "select",
          data: [
            {
              value: "point",
              label: "地域",
            },
          ],
        },
        {
          check: true,
          checkVal: true,
          label: "描边",
          type: "numberInput",
        },
        {
          check: false,
          label: "描边颜色",
          type: "numberInput",
        },
        {
          check: true,
          checkVal: true,
          label: "注记",
          type: "numberInput",
        },
        {
          check: false,
          label: "注记间隔",
          type: "numberInput",
        },
      ],
      treeData: [],
      countryValue: "107",
      countryOptions: [],
      copyCountryOptions: [],
      activeChooseList: [],
      treeRightMenu: { top: 100, left: 100, index: [], listIndex: 0 },
      treeRightMenuList: [
        [
          { name: "单装编辑" },
        ],
        [
          { name: "级/型编辑" },
        ],
        [
          { name: "编辑" },
        ],
      ],
      isShowTreeRightMenu: false,
      checkIdList: [],
      checkIdList1: [],
      isMoreChoose: false,
      activeChooseObjList: [],
      activeChooseObjList1: [],
      sjjData: [
        {
          id: "常用环境1",
          name: "常用环境",
          isCheck: false,
        },
        {
          id: "常用环境2",
          name: "常用环境",
          isCheck: false,
        },
        {
          id: "常用环3",
          name: "常用环境",
          isCheck: false,
        },
        {
          id: "常用环境4",
          name: "常用环境",
          isCheck: false,
        },
        {
          id: "常用环3",
          name: "常用环境",
          isCheck: false,
        },
        {
          id: "常用环境4",
          name: "常用环境",
          isCheck: false,
        },
      ],
      nowSelect: "",
      dialogVisible: "none", //none 关闭
      actionConfig: {},
      actionDefaultData: {},
      nowChooseDataItem: "",
      zcssId: "",
      mapData:[],
      searchText:"",
      searching:false,
      equipmentTypeValue: "4683743612465315840",
      equipmentTypeList:[],
      treeTypeData:[],
      oldTreeData:[],
      isSelect:true
    };
  },
  created() {},
  mounted() {
    this.getTabList();
    this.getCountryList();
  },
  methods: {
    clearPlot() {
      for (const key in mapPlotListObj) {
        if (mapPlotListObj[key] && mapPlotListObj[key].remove()) {
          mapPlotListObj[key].remove();
          delete mapPlotListObj[key];
        }
      }
    },
    qtZzsjBattlefieldFacilitiesDetailOpen(falg) {
      this.qtZzsjBattlefieldFacilitiesDetailFlag = falg;
    },
    checkTo() {
      this.qtZzsjBattlefieldFacilitiesDetailFlag = true;
    },
    getTabList() {
      getDataSet(this.http, this.baseUrl, 0, true, this.countryValue).then(
        (res) => {
          if (res.data && res.data.code === 200 && res.data.result) {
            res.data.result.forEach((item) => {
              if (item.name === "装备平台") {
                this.zcssId = item.id;
              }
            });
            this.getTreeData();
          }
        }
      );
    },
    getTreeData(val) {
      let flag = true;
      this.equipmentTypeList = []
      if (val && val === "000") {
        flag = false;
      }
      getDataSet(
        this.http,
        this.baseUrl,
        this.zcssId,
        flag,
        flag ? this.countryValue : undefined
      ).then((res) => {
        if (res.data && res.data.code === 200 && res.data.result) {
          this.treeTypeData = res.data.result;
          this.treeTypeData.forEach((j) => {
            j.open = false;
            j.isCheck = false;
            j.showCheckBox = false;
            this.equipmentTypeList.push({
              value: j.id,
              label: j.name,
              key: j.id,
            })
          });
          this.equipmentTypeValue = this.equipmentTypeList[0].value
          getDataSet(
            this.http,
            this.baseUrl,
            this.equipmentTypeValue,
            flag,
            flag ? this.countryValue : undefined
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
                j.showCheckBox = false;
              });
              if(this.isSelect)this.oldTreeData = JSON.parse(JSON.stringify(this.treeData));
            }
          });
        }
      });
    },
    getCountryList() {
      getCountryList(this.http, this.baseUrl).then((res) => {
        if (res.data.code == "200") {
          this.countryOptions = res.data.result.map((v) => ({
            value: v.id,
            label: v.name,
            key: v.id,
          }));
          this.copyCountryOptions = JSON.parse(
            JSON.stringify(this.countryOptions)
          );
          // this.countryOptions.unshift({
          //   value: "000",
          //   label: "自定义",
          //   key: "000",
          // });
        }
      });
    },
    //选中值发生变化时
    selectChange(val) {
      this.nowSelect = val;
      this.getTreeData(val);
    },
    selectEquipmentChange(val){
      this.equipmentTypeValue = val
      this.treeData = []
      getDataSet(
        this.http,
        this.baseUrl,
        this.equipmentTypeValue,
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
            j.showCheckBox = false;
          });
          if(this.isSelect)this.oldTreeData = JSON.parse(JSON.stringify(this.treeData));
        }
      });
    },
    nodeObj(val) {
      // let mapData = [];
      // this.treeData.forEach((item) => {
      //   if (item.id === val.id) {
      //     item.isCheck = val.isCheck;
      //     if (item.children) {
      //       item.children.forEach((j) => {
      //         j.isCheck = item.isCheck;
      //         if (j.isCheck) {
      //           mapData.push(j.id);
      //         }
      //       });
      //     }else{
      //       if (item.isCheck) {
      //         mapData.push(item.id);
      //       }
      //     }
      //   } else {
      //     if (item.children) {
      //       item.children.forEach((j) => {
      //         if (j.id === val.id) {
      //           j.isCheck = val.isCheck;
      //           if (j.isCheck) {
      //             mapData.push(j.id);
      //           }
      //         }
      //       });
      //     }
      //   }
      // });
      // this.treeData.forEach((item) => {
      //   if (item.children) {
      //     let check = false;
      //     item.children.forEach((j) => {
      //       if (j.isCheck === true) {
      //         check = true;
      //       }
      //     });
      //     item.isCheck = check;
      //   }
      // });
      this.changeOpen(val);
      if(this.mapData.indexOf(val.id)!==-1){
        this.mapData.splice(this.mapData.indexOf(val.id),1)
      }else{
        this.mapData.push(val.id);
      }
      let mapPlots = Object.keys(mapSDK._objectMap)
      let isNotDeleteList = []
      if(this.countryValue !== '000'){
        getDataSetMap(this.http, this.baseUrl, this.mapData,true,this.countryValue).then((res) => {
          if (
            res.data &&
            res.data.code === 200 &&
            res.data.result &&
            res.data.result.length > 0
          ) {
            if(val.isCheck){
              this.dataAddToMap(res.data.result);
            }else{
              res.data.result.forEach((i) => {
                isNotDeleteList.push(i.id)
              });
            }
          }
        });
      }else{
        getDataSetMap(this.http, this.baseUrl, this.mapData,false).then((res) => {
          if (
            res.data &&
            res.data.code === 200 &&
            res.data.result &&
            res.data.result.length > 0
          ) {
            if(val.isCheck){
              this.dataAddToMap(res.data.result);
            }else{
              res.data.result.forEach((i) => {
                isNotDeleteList.push(i.id)
              });
            }
          }
        });
      }
      mapPlots.forEach(i => {
        if(isNotDeleteList.indexOf(i) === -1){
          mapSDK._objectMap[i].remove();
        }
      })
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
            if(val.type === "DataSet"){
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
                  if(val.type === "DataSet"){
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
                    });
                  }
                }
              }
            });
          }
        }
      });
      if(this.isSelect)this.oldTreeData = JSON.parse(JSON.stringify(this.treeData));
      this.activeChooseList = [...new Set(this.activeChooseList)];
    },
    closeMenu() {
      this.isShowTreeRightMenu = false;
    },
    openMenu() {
      this.isShowTreeRightMenu = true;
    },
    contextmenu(val) {
        if (this.activeChooseList.indexOf(val.item.id) === -1) {
          this.activeChooseList.push(val.item.id);
        }
        if(val.item.type === "DataSet"){
          // this.treeRightMenu.listIndex = 1
          return
        }else if(val.item.type === "DataEntry"){
          this.treeRightMenu.listIndex = 0
        }
        this.treeRightMenu.item = val.item;
        this.treeRightMenu.index = val.index;
        this.treeRightMenu.top = val.e.clientY;
        this.treeRightMenu.left = val.e.clientX;
        this.$refs.treeRightMenuHideInput.focus();
        this.activeChooseObjList = [];
        this.treeData.forEach((j) => {
          if (j.children) {
            j.children.forEach((i) => {
              if (this.activeChooseList.indexOf(i.id) !== -1) {
                this.activeChooseObjList.push(i);
              }
            });
          } else {
            if (this.activeChooseList.indexOf(j.id) !== -1) {
              this.activeChooseObjList.push(j);
            }
          }
        });
    },
    closeActionPopup() {
      this.dialogVisible = "none";
      this.actionDefaultData = {};
    },
    addDataSetName(data) {},
    editDataSetName(data) {
      editDataSet(this.http, this.baseUrl, data.id, data).then((res) => {
        if (res.data && res.data.code === 200) {
          this.$message.success("修改成功!");
          this.changeOpen(
            this.activeChooseObjList[this.activeChooseObjList.length - 1]
          );
        }
      });
    },
    treeRightMenuItemClick(item) {
      switch (item.name) {
        case "单装编辑":
          this.nowChooseDataItem = this.treeRightMenu.item;
          this.checkTo()
        break;
        case "级/型编辑":
          this.nowChooseDataItem = this.treeRightMenu.item;
          this.checkTo()
        break;
      }
    },
    editDataEntry(val, data) {
      if (!data) {
        this.activeChooseObjList.forEach((j) => {
          j.displayLevel = val;
        });
        data = this.activeChooseObjList;
      }
      editDataEntry(this.http, this.baseUrl, data).then((res) => {
        if (res.data && res.data.code === 200) {
          this.$message.success("修改成功!");
          if (!data) {
            this.changeOpen(
              this.activeChooseObjList[this.activeChooseObjList.length - 1]
            );
          }
        }
      });
    },
    dataAddToMap(data, id) {
      data.forEach((item) => {
        if (id) {
          if (mapPlotListObj[id]) {
            mapPlotListObj[id].push(item.id);
          } else {
            mapPlotListObj[id] = [item.id];
          }
        }
        var featureObj = item;
        var plotTemp = new QTMap.QTMapObject(mapSDK, featureObj);
        if (!item.attributes.movable) {
          // plotTemp.activity = false;
        }
        mapPlotListObj[plotTemp.id] = plotTemp;
        plotTemp.addToMap();
      });
    },
    tableChange(val) {
      if (val.isCheck) {
        getDataEntryMap(this.http, this.baseUrl, [val.id]).then((res) => {
          if (
            res.data &&
            res.data.code === 200 &&
            res.data.result &&
            res.data.result.length > 0
          ) {
            this.dataAddToMap(res.data.result);
          }
        });
      } else {
        mapPlotListObj[val.id].remove();
        delete mapPlotListObj[val.id];
      }
    },
    changePlotLevel(val) {
      this.editDataEntry(val.val, [{ id: val.id, displayLevel: val.val }]);
    },
    updataListNum(val){
      this.getTreeData("000");
    },
    upDataTree(){
      this.getTreeData();
    },
    plotSearchInputBtnClick(val,isEnter){
      if(val === ""){
        this.isSelect = true
      }else{
        this.isSelect = false
      }
      this.searchText = val
      this.treeData = []
      let newTreeData = []
      newTreeData = JSON.parse(JSON.stringify(this.oldTreeData));
      newTreeData.forEach((j) => {
        j.open = true;
        j.isCheck = false;
        j.showCheckBox = false;
        if(j.children){
          j.children.forEach(i => {
            i.open = false;
            i.isCheck = false;
            i.showCheckBox = false;
            if(i.children){
              i.children.forEach(k => {
                k.open = false;
                k.isCheck = false;
                k.showCheckBox = false;
              })
            }
          })
        }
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
    },
  },
};
</script>

<style lang="scss" scoped>

.qtZzsjBattlefieldFacilitiesDetail {
  position: fixed;
  left: 470px;
  top: 0;
  width: 590px;
}
.qtTree {
  width: 100%;
  // max-height: 850px;
  box-sizing: border-box;
  border: 1px solid black;
  background-color: #fff;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 10px 25px 10px 0;
  margin: 0;
  // min-height: 500px;
}
.treeRightMenu {
  position: fixed;
  background: #fff;
  border: solid 1px #7f7f7f;
  padding: 10px;
  z-index: 2;
  display: flex;
  flex-direction: column;
  grid-gap: 10px;
  .treeRightMenuRow {
    display: flex;
    cursor: pointer;
    user-select: none;
    &:hover {
      background: #ffe699;
    }
  }
  .treeRightMenuRowDashline {
    height: 1px;
    border-bottom: 1px solid #d9d9d9;
  }
}
.treeRightMenuHideInput {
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
.smallMode_head {
  color: #3074b0;
  font-weight: bold;
  margin-top: 20px;
}
.zzsj_zchj {
  // border: 1px solid red;
  display: flex;
  height: calc(100% - 50px);
  padding-bottom: 50px;
  width: 100%;
  flex-direction: column;
  overflow: hidden;
  .tree_box {
    flex: 1;
    width: 100%;
    overflow: hidden;
    // border: 1px solid rgb(0, 255, 98);
    .qtTree {
      height: 100%;
      width: 100%;
      // border: 1px solid rgb(234, 255, 0);
    }
  }
}
.zzsj_zchj {
  // border: 1px solid red;
  .head {
    width: 100%;
    .control_list {
      margin: 10px 0;
      width: 100%;
      display: flex;
      height: 30px;
      flex-direction: row;
      label {
        display: flex;
        align-items: center;
        margin-right: 15px;
      }
      .plotSearchInputWrapper{
          flex: 1;
          height: 100%;
          display: flex;
          position: relative;
          .plotSearchInput{
              flex: 1;
              height: 100%;
          }
          .plotSearchInputBtn{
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
    }
  }
  .qtSelect {
    height: 30px;
    flex: 1;
  }
  .button_engit {
    width: 80%;
    margin: 10px 0;
  }
  .sjj_box {
    width: 100%;
  }
  .qt-button {
    margin-top: 10px;
    width: 60%;
    margin: 10px auto 0 auto;
  }
}
::-webkit-scrollbar {
    background-color: #f0f0f0;
    width: 8px;
    height: 8px;
}
::-webkit-scrollbar-track {
  background: initial
}
::-webkit-scrollbar-thumb {
    background: #ccc;
    border-radius: 20px;
    &:hover {
        background: #aaa;
    }
}

.actionPopup {
  position: absolute;
  top: 20px;
  left: 450px;
}
</style>
