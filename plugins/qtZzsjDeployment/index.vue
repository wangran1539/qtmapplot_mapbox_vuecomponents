<template>
  <div class="zzsj_zchj">
    <qtQuickPage :title="'数据集'">
      <div class="head">
        <label>国家地区</label>
        <qtSelect
          v-model="countryValue"
          :selectList="countryOptions"
          @change="selectChange"
          class="qtSelect"
        >
        </qtSelect>
      </div>
      <div class="tree_box">
        <qtTree
          class="qtTree"
          :treeData="treeData"
          @nodeObj="nodeObj"
          :checkIdList="checkIdList"
          @contextmenu="contextmenu"
          @changeOpen="changeOpen"
          :isShowLevel="true"
          :activeChooseList="activeChooseList"
        />
      </div>
    </qtQuickPage>
    <div class="qt-button" @click="checkTo()">兵力部署数据管理</div>
    <qtQuickPage :title="'兵力部署层级样式'">
      <qtZzsjHierarchicalStyle :leaveData="leaveData" :styleData="styleData" :http="http" 
        :baseUrl="baseUrl"
        :oldStyleDataObj="oldStyleDataObj"
        @styleDataObj="styleDataObj"/>
    </qtQuickPage>
    <div
      class="treeRightMenu"
      v-show="isShowTreeRightMenu"
      :style="`top:${treeRightMenu.top}px;left:${treeRightMenu.left}px;`"
    >
      <div
        v-for="(item, index) in treeRightMenuList[0]"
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

    <qtZzsjBattlefieldFacilitiesDetail
      v-if="qtZzsjBattlefieldFacilitiesDetailFlag"
      :countryOptions="copyCountryOptions"
      :baseUrl="baseUrl"
      :http="http"
      class="qtZzsjBattlefieldFacilitiesDetail"
      :nowChooseDataItem="nowChooseDataItem"
      :zcssId="zcssId"
      @tableChange="tableChange"
      @changePlotLevel="changePlotLevel"
      @clearPlot="clearPlot"
      @updataListNum="updataListNum"
      @qtZzsjBattlefieldFacilitiesDetailOpen="
        qtZzsjBattlefieldFacilitiesDetailOpen
      "
    />
    <qtPublicPopup
      class="actionPopup"
      v-if="dialogVisible === 'action'"
      :baseUrl="baseUrl"
      :http="http"
      :defaultConfig="actionConfig"
      :defaultData="actionDefaultData"
      @close="closeActionPopup"
      @submitData="addDataSetName"
      @editData="editDataSetName"
    />
  </div>
</template>

<script>
import {
  getDataSet,
  getDataEntryMap,
  getDataSetMap,
  editDataEntry,
  editDataSet,
  deletDataSet
} from "@p/http/qtZzsj.js"
import { getCountryList } from "@p/http/qtColorOption";
import { addZzToScenario, deleteSjNode } from '@p/http/qtPlotManage'
let mapPlotListObj = {};
export default {
  name: "qtZzsjDeployment",
  props: ["leaveData", "http", "baseUrl"],
  data() {
    return {
      qtZzsjBattlefieldFacilitiesDetailFlag: false,
      styleData: [
        {
          check: true,
          checkVal: true,
          code: "line-opacity",
          code1: "width",
          label: "图标",
          type: "numberInput",
          valueNum: 1,
        },
        // {
        //   check: false,
        //   label: "图标替代",
        //   type: "select",
        //   data: [
        //     {
        //       value: "point",
        //       label: "地域",
        //     },
        //   ],
        // },
        // {
        //   check: true,
        //   checkVal: true,
        //   label: "描边",
        //   type: "numberInput",
        // },
        // {
        //   check: false,
        //   label: "描边颜色",
        //   type: "numberInput",
        // },
        {
          check: true,
          checkVal: true,
          label: "注记",
          type: "numberInput",
          code: "label-visible",
          code1: "label-size",
          valueNum: 16,
        },
        // {
        //   check: false,
        //   label: "注记间隔",
        //   type: "numberInput",
        //   code: "label-visible",
        //   code1: "label-offset",
        //   valueNum: 1,
        // },
      ],
      treeData: [],
      countryValue: "107",
      countryOptions: [],
      copyCountryOptions: [],
      activeChooseList: [],
      treeRightMenu: { top: 100, left: 100, index: [], listIndex: 0 },
      treeRightMenuList: [
        [
          //阶段
          { name: "重命名" },
          { name: "编辑数据集" },
          { name: "删除" },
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
      chooseNum:0,
      pageCheckIdList:{},
      oldStyleDataObj:{},
      nowStyleDataObj:{},
    };
  },
  created() {},
  mounted() {
    let _this = this
    this.getTabList();
    this.getCountryList();
    document.addEventListener("keydown", (event) => {
      if (event.ctrlKey) {
        this.isMoreChoose = true;
      }
    });
    document.addEventListener("keyup", (event) => {
      if (!event.ctrlKey) {
        this.isMoreChoose = false;
      }
    });
    map.on('zoom',(e)=>{
      _this.changePlotFromZoom()
    })
  },
  methods: {
    styleDataObj(val){
      this.nowStyleDataObj = val
      this.changeMapPlot(val,mapPlotListObj[this.countryValue])
      editDataSet(this.http, this.baseUrl, this.zcssId, {
        "id":this.zcssId,
        "additionalInfo":JSON.stringify(val),
      }).then((res) => {
          if (res.data && res.data.code === 200) {
            this.$message.success("修改成功!");
          }
        });
    },
    changePlotFromZoom(){
      if(Object.keys(mapPlotListObj[this.countryValue]).length > 0){
        this.changeMapPlot(this.nowStyleDataObj,mapPlotListObj[this.countryValue])
      }
    },
    changeMapPlot(val,mapObj){
      let _this = this
      for(let i in val){
        if(mapSDK.getZoomLevel() >= val[i].startValue && mapSDK.getZoomLevel() <= val[i].endValue){
          for(let key in mapObj){
            if(val[i][String(mapObj[key]._options.attributes.displayLevel)].length > 0){
              val[i][String(mapObj[key]._options.attributes.displayLevel)].forEach(item => {
                mapObj[key]._options.styles.forEach(j => {
                  if(j.options[item.code1]){
                    if(item.code1 === "width"){
                      if(item.valueNum !== 0){
                        j.options["scale"] = item.valueNum
                      }
                    }else{
                      if(item.valueNum !== 0){
                        j.options[item.code1] = item.valueNum
                      }
                    }
                  }
                })
              })
              let newStyle = {}
              mapObj[key]._options.styles.forEach(i => {
                newStyle[i.rtti] = this.convertKeyToCamelCase(i.options)
              })
              QTStyleGeneralVisitor(mapObj[key]._styleNodeManager.rootNode, function (style) {
                if(newStyle[style._rtti]){
                  style = _this.updataObj(style,newStyle[style._rtti])
                }
              }).visit()
            }
          }
        }
      }
    },
    convertKeyToCamelCase(obj){
      const newObj = {};
      Object.keys(obj).forEach(key => {
        const camelCaseKey = key.replace(/-([a-z])/g,(match,letter) => letter.toUpperCase());
        newObj[camelCaseKey] = obj[key]
      })
      return newObj
    },
    updataObj(obj1,obj2){
      const keys = Object.keys(obj1).concat(Object.keys(obj2));
      for(let i = 0; i < keys.length; i++){
        const key = keys[i];
        if(obj1[key] && obj2[key]){
          obj1[key] = obj2[key]
        }
      }
      return obj1
    },
    clearPlot() {
      for (const i in mapPlotListObj){
        for (const key in mapPlotListObj[i]) {
          if (mapPlotListObj[i][key] && mapPlotListObj[i][key].remove()) {
            mapPlotListObj[i][key].remove();
            delete mapPlotListObj[i][key];
          }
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
              if (item.name === "兵力部署") {
                this.zcssId = item.id;
                if(item.additionalInfo){
                  this.oldStyleDataObj = JSON.parse(item.additionalInfo)
                  this.nowStyleDataObj = this.oldStyleDataObj
                }
              }
            });
            this.getTreeData();
          }
        }
      );
    },
    getTreeData(val) {
      let flag = true;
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
          this.treeData = res.data.result;
          this.treeData.forEach((j) => {
            j.open = false;
            j.isCheck = false;
            j.showCheckBox = true;
          });
          if(!mapPlotListObj[this.countryValue]){
            mapPlotListObj[this.countryValue] = {}
          }
          if(!this.pageCheckIdList[this.countryValue]){
            this.pageCheckIdList[this.countryValue] = []
            if(this.countryValue === "000"){
              let chooseIdList = []
              if(qtPluginsManager.refs.qtPlotManageTree.treeData&&qtPluginsManager.refs.qtPlotManageTree.treeData[1]&&qtPluginsManager.refs.qtPlotManageTree.treeData[1].children && qtPluginsManager.refs.qtPlotManageTree.treeData[1].children.length > 0){
                qtPluginsManager.refs.qtPlotManageTree.treeData[1].children.forEach(item => {
                  if(item.type === 4){
                    chooseIdList.push(item.id)
                  }
                })
              }
              this.pageCheckIdList[this.countryValue] = chooseIdList
              this.checkIdList = this.pageCheckIdList[this.countryValue]
            }
          }else{
            this.checkIdList = this.pageCheckIdList[this.countryValue]
          }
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
          this.countryOptions.unshift({
            value: "000",
            label: "自定义",
            key: "000",
          });
        }
      });
    },
    //选中值发生变化时
    selectChange(val) {
      this.nowSelect = val;
      this.getTreeData(val);
    },
    nodeObj(val) {
      let mapData = [];
      let chooseIDList = []
      this.treeData.forEach((item) => {
        if (item.id === val.id) {
          item.isCheck = val.isCheck;
          if (item.children) {
            item.children.forEach((j) => {
              j.isCheck = item.isCheck;
              if (j.isCheck) {
                mapData.push(j.id);
              }
            });
          }else{
            if (item.isCheck) {
              mapData.push(item.id);
            }
          }
        } else {
          if (item.children) {
            item.children.forEach((j) => {
              if (j.id === val.id) {
                j.isCheck = val.isCheck;
              }
              if (j.isCheck) {
                mapData.push(j.id);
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
              chooseIDList.push(j.id)
            }
          });
          item.isCheck = check;
        }
        if(item.isCheck){
          chooseIDList.push(item.id)
        }
      });
      // if(mapData.indexOf(val.id)!==-1){
      //   mapData.splice(this.mapData.indexOf(val.id),1)
      // }else{
      //   mapData.push(val.id);
      // }
      mapData = [...new Set(mapData)];
      chooseIDList = [...new Set(chooseIDList)];
      this.pageCheckIdList[this.countryValue] = chooseIDList
      let mapPlots = Object.keys(mapPlotListObj[this.countryValue])
      let isNotDeleteList = []
      if(this.countryValue !== '000'){
        // if (val.type === "DataSet") {
        //   getDataSetMap(this.http, this.baseUrl, this.activeChooseList,true,this.countryValue).then((res) => {
        //     if (
        //       res.data &&
        //       res.data.code === 200 &&
        //       res.data.result &&
        //       res.data.result.length > 0
        //     ) {
        //       if(val.isCheck){
        //         this.dataAddToMap(res.data.result);
        //       }else{
        //         res.data.result.forEach((i,index) => {
        //           isNotDeleteList.push(i.id)
        //           if(index === res.data.result.length - 1){
        //             mapPlots.forEach(j => {
        //               if(isNotDeleteList.indexOf(j) === -1){
        //                 mapPlotListObj[this.countryValue][j].remove();
        //               }
        //             })
        //           }
        //         });
        //       }
        //     }
        //   });
        // }else{
          getDataEntryMap(this.http, this.baseUrl, mapData,false).then((res) => {
            if (
              res.data &&
              res.data.code === 200 &&
              res.data.result &&
              res.data.result.length > 0
            ) {
              if(val.isCheck){
                this.dataAddToMap(res.data.result);
              }else{
                res.data.result.forEach((i,index) => {
                  isNotDeleteList.push(i.id)
                  if(index === res.data.result.length - 1){
                    mapPlots.forEach(j => {
                      if(isNotDeleteList.indexOf(j) === -1){
                        mapPlotListObj[this.countryValue][j].remove();
                      }
                    })
                  }
                });
              }
            }
          });
        // }
      }else{
        getDataSetMap(this.http, this.baseUrl, mapData,false).then((res) => {
          if (
            res.data &&
            res.data.code === 200 &&
            res.data.result &&
            res.data.result.length > 0
          ) {
            if(val.isCheck){
              this.dataAddToMap(res.data.result);
            }else{
              res.data.result.forEach((i,index) => {
                isNotDeleteList.push(i.id)
                if(index === res.data.result.length - 1){
                  mapPlots.forEach(j => {
                    if(isNotDeleteList.indexOf(j) === -1){
                      mapPlotListObj[this.countryValue][j].remove();
                    }
                  })
                }
              });
            }
          }
        });
        if(val.isCheck){
          addZzToScenario(this.http,this.baseUrl,
            [
              {
                scenarioId: qtPluginsManager.refs.qtPlotManage.scenesInfo.id,
                setId: val.id
              }
            ]
          ).then(res => {
            if(res && res.data && res.data.code === 200){
              if(qtPluginsManager.refs.qtPlotManageTree)qtPluginsManager.refs.qtPlotManageTree.refreshTreeData(undefined,[3000])
            }
          })
        }else{
          let data = {
            "id": val.id,
            "scenarioId": qtPluginsManager.refs.qtPlotManage.scenesInfo.id,
            "setId": val.id
          }
          deleteSjNode(this.http,this.baseUrl,data).then((res)=>{
              if(res && res.data && res.data.code === 200){
                if(qtPluginsManager.refs.qtPlotManageTree)qtPluginsManager.refs.qtPlotManageTree.refreshTreeData(undefined,[3000])
              }
          })
        }
      }
      if(mapData.length === 0){
        mapPlots.forEach(i => {
          if(isNotDeleteList.indexOf(i) === -1){
            mapPlotListObj[this.countryValue][i].remove();
          }
        })
      }
      this.changeOpen(val);
    },
    changeOpen(val) {
      if (this.isMoreChoose) {
      } else {
        this.activeChooseList = [];
      }
      this.treeData.forEach((item) => {
        if (item.id === val.id) {
          item.open = !item.open;
          this.activeChooseList.push(item.id);
          if (item.children) {
            item.children.forEach((i) => {
              this.activeChooseList.push(i.id);
            });
          } else {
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
                  if(this.pageCheckIdList[this.countryValue].length > 0){
                    if(this.pageCheckIdList[this.countryValue].indexOf(j.id) !== -1){
                      j.isCheck = true;
                    }else{
                      j.isCheck = false;
                    }
                  }else{
                    j.isCheck = item.isCheck;
                  }
                  j.showCheckBox = true;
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
    closeMenu() {
      this.isShowTreeRightMenu = false;
    },
    openMenu() {
      this.isShowTreeRightMenu = true;
    },
    contextmenu(val) {
      if (this.nowSelect === "000") {
        if (this.activeChooseList.indexOf(val.item.id) === -1) {
          this.activeChooseList.push(val.item.id);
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
      }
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
        case "重命名":
          this.actionConfig = {
            title: "重命名",
            type: "name",
            options: [
              {
                name: "名称",
                type: "textInput",
                key: "name",
              },
            ],
          };
          this.dialogVisible = "action";
          this.actionDefaultData = this.treeRightMenu.item;
          break;
        case "编辑数据集":
          this.checkTo()
          this.chooseNum  = this.chooseNum + 1;
          this.nowChooseDataItem = {
            nowDataObj: this.treeRightMenu.item,
            chooseNum: this.chooseNum
          };
          break;
        case "删除":
          this.deleteData();
          break;
      }
    },
    deleteData() {
      deletDataSet(this.http, this.baseUrl, this.activeChooseList[0]).then(
        (res) => {
          if (res.data && res.data.code === 200) {
            this.$message.success("删除成功!");
            this.getTreeData(this.nowSelect);
            this.changeOpen(
              this.activeChooseObjList[this.activeChooseObjList.length - 1]
            );
            if(qtPluginsManager.refs.qtPlotManageTree) qtPluginsManager.refs.qtPlotManageTree.refreshTreeData(undefined,[3000]);
          }
        }
      );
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
          if (mapPlotListObj[this.countryValue][id]) {
            mapPlotListObj[this.countryValue][id].push(item.id);
          } else {
            mapPlotListObj[this.countryValue][id] = [item.id];
          }
        }
        var featureObj = item;
        var plotTemp = new QTMap.QTMapObject(mapSDK, featureObj);
        plotTemp.activity = true
        if (!item.attributes.movable) {
          plotTemp.geometryImmutable = true;
        }
        mapPlotListObj[this.countryValue][plotTemp.id] = plotTemp;
        plotTemp.addToMap();
      });
      setTimeout(() => {
        this.changePlotFromZoom()
      }, 500);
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
        mapPlotListObj[this.countryValue][val.id].remove();
        delete mapPlotListObj[this.countryValue][val.id];
      }
    },
    changePlotLevel(val) {
      this.editDataEntry(val.val, [{ id: val.id, displayLevel: val.val }]);
    },
    updataListNum(val){
      this.getTreeData("000");
    }
  },
  destroyed(){
    this.clearPlot()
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
  max-height: 500px;
  box-sizing: border-box;
  border: 1px solid black;
  background-color: #fff;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 10px 25px 10px 0;
  margin: 0;
  min-height: 500px;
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
    margin: 10px;
    width: 100%;
    display: flex;
    flex-direction: row;
    label {
      display: flex;
      align-items: center;
      margin-right: 15px;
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
  width: 6px;
}
::-webkit-scrollbar-track {
  width: 6px;
  background: rgba(218, 218, 218);
}
::-webkit-scrollbar-thumb {
  background-color: rgb(146, 146, 146);
  background-clip: padding-box;
  min-height: 28px;
  transition: background-color 0.3s;
  cursor: pointer;
}
::-webkit-scrollbar-thumb:hover {
  background-color: rgb(146, 146, 146);
}
.actionPopup {
  position: absolute;
  top: 20px;
  left: 450px;
}
</style>
