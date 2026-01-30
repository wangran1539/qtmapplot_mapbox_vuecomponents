<template>
  <div class="zzsj_zchj">
    <div class="smallMode_head">数据列表</div>
    <!-- <qtQuickPage :title="'数据列表'" class="sjlb_box"> -->
    <div class="qtQuickPage_box sjlb_box">
      <div class="head">
        <label>数据类型</label>
        <qtSelect
          v-model="value"
          :selectList="options"
          @change="selectChange"
          class="qtSelect"
        >
        </qtSelect>
      </div>
      <qtTree
        class="qtTree qtTree_list"
        :treeData="treeData"
        @nodeObj="nodeObj"
        :checkIdList="checkIdList"
        @changeOpen="changeOpen"
        :isShowLevel="true"
        @contextmenu="contextmenu"
        @resetName="resetName"
        :activeChooseList="activeChooseList"
      />
      <!-- 按钮列表 -->
      <div class="botBtns button_engit">
        <!-- <div class="qt-button">导入战场环境数据</div> -->
      </div>
    </div>
    <!-- </qtQuickPage> -->
    <qtQuickPage :title="'数据集'">
      <div class="sjj_box">
        <div class="botBtns button_engit">
          <div class="qt-button" @click="creatDataSet">
            将当前显示创建数据集
          </div>
        </div>
        <qtTree
          class="qtTree1"
          :treeData="sjjData"
          @nodeObj="nodeObj1"
          :checkIdList="checkIdList1"
          @changeOpen="changeOpen1"
          :isShowLevel="true"
          @contextmenu="contextmenu1"
          :activeChooseList="activeChooseList1"
          @resetName="resetName"
        />
        <!-- <div class="qt-button qt_button_bottom">战场设施数据管理</div> -->
      </div>
    </qtQuickPage>
    <div
      class="treeRightMenu"
      v-show="isShowTreeRightMenu"
      :style="`top:${treeRightMenu.top}px;left:${treeRightMenu.left}px;`"
    >
      <div
        v-for="(item, index) in treeRightMenuList[checkIndex]"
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
    <qtZzsjStyleEdit
      v-if="qtZzsjStyleEditFlag"
      :plotStyleData="plotStyleData"
      :styleOption="chooseStyles"
      class="qtZzsjStyleEditBox"
      @closeLabelAttribute='closeLabelAttribute'
      @changePlotStyleFun="changePlotStyleFun"
    />
  </div>
</template>

<script>
import {
  getDataSet,
  getDataEntryMap,
  editDataEntry,
  addDataSet,
  getDataSetMap,
  deletDataSet,
  editDataSet,
  getDataEntryIds,
} from "@p/http/qtZzsj.js";
import { addZzToScenario, deleteSjNode } from '@p/http/qtPlotManage'
var mapPlotListObj = {};
import pluginsManager from '@p/js/manager'

export default {
  name: "qtZzsjBattlefieldEnvironment",
  props: ["leaveData", "http", "baseUrl"],
  data() {
    return {
      checkIndex: 0,
      styleData: [
        {
          check: true,
          label: "边线",
          checkVal: true,
          type: "numberInput",
          code: "line-opacity",
          code1: "line-width",
          valueNum: 1,
        },
        {
          check: true,
          checkVal: true,
          label: "注记",
          type: "numberInput",
          code: "label-visible",
          code1: "label-size",
          valueNum: 16,
        },
      ],
      treeData: [],
      value: "1224979098644774912",
      options: [],
      props: {
        label: "name",
        children: "children",
      },
      activeChooseList: [],
      activeChooseList1: [],
      treeRightMenu: { top: 100, left: 100, index: [], listIndex: 0 },
      treeRightMenuList: [
        [
          //阶段
          { name: "显示等级设定" },
          { name: "一级" },
          { name: "二级" },
          { name: "三级" },
          { name: "四级" },
          { type: "Dashline" },
          // { name: "样式" },
          { name: "重命名" },
          // { type: "Dashline" },
          // { name: '选中阶段内所有对象' },
          // { name: "删除" },
        ],
        [{ name: "重命名" }, { name: "删除" }],
      ],
      isShowTreeRightMenu: false,
      checkIdList: [],
      checkIdList1: [],
      isMoreChoose: false,
      activeChooseObjList: [],
      activeChooseObjList1: [],
      sjjData: [],
      dialogVisible: "none", //none 关闭
      actionConfig: {},
      actionDefaultData: {},
      zchjId: "",
      plotStyleData: undefined,
      qtZzsjStyleEditFlag: false,
      CommandUpdateTimeOut:{},
      pageCheckIdList:{},
      chooseStyles:[
        {
          rtti: "QTFillStyle", //填充单元
          options: {
            "fill-opacity": 0.8, //填充透明度
            "fill-color": "#FFFF00", //填充颜色
          },
        },
        {
          rtti: "QTOutlineStyle", //外边框单元
          options: {
            "line-color": "red", //线颜色-建议16进制或者rgb格式
            "line-width": 2, //线宽度
            "line-dasharray": [1, 1], //虚线的间隔比例,如果为空则绘制的是实线
            "line-opacity": 1, //线透明度
          },
        },
        {
          name: "注记",
          rtti: "QTAlongLineLabelStyle",
          options: {
            "label-color": "#F00030",
            text: "注记",
            "label-size": 16,
            "label-type": "黑体",
            "label-anchor": "center",
            "label-halo-width": -1,
            "label-halo-color": "#fff",
            "label-visible": true,
            "line-placement": "line",
          },
        },
      ],
      oldStyleDataObj:{},
      nowStyleDataObj:{},
    };
  },
  created(){
    pluginsManager.add(this)
    this.AE = pluginsManager.addClass({ 
        REQUEST:this.http, 
        URLCONFIG:this.baseUrl,
        CLASS:'aggregationEdit'
    })
  },
  
  mounted() {
    // = window.mapPlotListObj
    let _this = this
    mapPlotListObj = {};
    this.choosePlotList = [];
    this.sjListIdObj = {};
    this.getTreeData();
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
    // sdkLoaded(()=>{
    //   map.on('zoom',(e)=>{
    //     _this.changePlotFromZoom()
    //   })
    // })
  },
  methods: {
    styleDataObj(val){
      this.nowStyleDataObj = val
      // this.changeMapPlot(val,mapPlotListObj)
      // qtPluginsManager.changePlotIdList = [...qtPluginsManager.changePlotIdList,...Object.keys(mapPlotListObj)]
      // qtPluginsManager.changePlotIdList = [...new Set(qtPluginsManager.changePlotIdList)]
      qtPluginsManager.changePlotIdList = Object.keys(mapSDK._objectMap)
      Object.keys(mapPlotListObj).forEach(item => {
        qtPluginsManager.changePlotStyleSet[item] = val
      })
      editDataSet(this.http, this.baseUrl, this.zchjId, {
        "id":this.zchjId,
        "additionalInfo":JSON.stringify(val),
      }).then((res) => {
          if (res.data && res.data.code === 200) {
            this.$message.success("修改成功!");
          }
        });
    },
    changePlotFromZoom(){
      if(Object.keys(mapPlotListObj).length > 0){
        // this.changeMapPlot(this.nowStyleDataObj,mapPlotListObj)
        // qtPluginsManager.changePlotIdList = [...qtPluginsManager.changePlotIdList,...Object.keys(mapPlotListObj)]
        // qtPluginsManager.changePlotIdList = [...new Set(qtPluginsManager.changePlotIdList)]
        qtPluginsManager.changePlotIdList = Object.keys(mapSDK._objectMap)
        Object.keys(mapPlotListObj).forEach(item => {
          qtPluginsManager.changePlotStyleSet[item] = this.nowStyleDataObj
        })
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
                    if(item.valueNum !== 0){
                        j.options[item.code1] = item.valueNum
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
    changeCheckIdList1(){
      let chooseIdList = []
      if(qtPluginsManager.refs.qtPlotManageTree.treeData&&qtPluginsManager.refs.qtPlotManageTree.treeData[1]&&qtPluginsManager.refs.qtPlotManageTree.treeData[1].children && qtPluginsManager.refs.qtPlotManageTree.treeData[1].children.length > 0){
        qtPluginsManager.refs.qtPlotManageTree.treeData[1].children.forEach(item => {
          if(item.type === 4){
            chooseIdList.push(item.id)
          }
        })
      }
      this.checkIdList1 = chooseIdList
      if(this.sjjData.length > 0){
        this.changeOpen1(this.sjjData[0])
      }
    },
    closeLabelAttribute(){
      this.qtZzsjStyleEditFlag = false
    },
    getTreeData() {
      getDataSet(this.http, this.baseUrl, 0, true).then((res) => {
        if (res.data && res.data.code === 200 && res.data.result) {
          res.data.result.forEach((item) => {
            if (item.name === "战场环境") {
              if(item.additionalInfo){
                  this.oldStyleDataObj = JSON.parse(item.additionalInfo)
                  this.nowStyleDataObj = this.oldStyleDataObj
                }
              this.zchjId = item.id;
              getDataSet(this.http, this.baseUrl, item.id, true).then((res) => {
                this.options = [{
                  value: '000',
                  label: '全部',
                }];
                res.data.result.forEach((i) => {
                  this.options.push({
                    value: i.id,
                    label: i.name,
                  });
                });
                this.value = '000';
                getDataSet(
                  this.http,
                  this.baseUrl,
                  this.zchjId, true,undefined,true,2
                ).then((res) => {
                  if (res.data && res.data.code === 200 && res.data.result) {
                    this.treeData = res.data.result;
                    this.treeData.forEach((j) => {
                      j.open = false;
                      j.isCheck = false;
                      j.showCheckBox = true;
                    });
                    if(!this.pageCheckIdList[this.value]){
                      this.pageCheckIdList[this.value] = []
                    }
                  }
                });
              });
              this.getSjjData();
            }
          });
        }
      });
    },
    getSjjData() {
      getDataSet(this.http, this.baseUrl, this.zchjId, false).then((res) => {
        if (res.data && res.data.code === 200 && res.data.result) {
          this.sjjData = res.data.result;
          this.sjjData.forEach((j,index) => {
            j.open = false;
            j.isCheck = false;
            j.showCheckBox = true;
            if(index === this.sjjData.length-1){
              this.changeCheckIdList1()
            }
          });
        }
      });
    },
    //选中值发生变化时
    selectChange(val) {
      if(val === '000'){
        getDataSet(this.http, this.baseUrl, this.zchjId, true,undefined,true,2).then((res) => {
          if (res.data && res.data.code === 200 && res.data.result) {
            this.treeData = res.data.result;
            this.treeData.forEach((j) => {
              j.open = false;
              j.isCheck = false;
              j.showCheckBox = true;
            });
            if(!this.pageCheckIdList[this.value]){
              this.pageCheckIdList[this.value] = []
            }else{
              this.checkIdList = this.pageCheckIdList[this.value]
            }
          }
        });
      }else{
        getDataSet(this.http, this.baseUrl, val, true).then((res) => {
          if (res.data && res.data.code === 200 && res.data.result) {
            this.treeData = res.data.result;
            this.treeData.forEach((j) => {
              j.open = false;
              j.isCheck = false;
              j.showCheckBox = true;
            });
            if(!this.pageCheckIdList[this.value]){
              this.pageCheckIdList[this.value] = []
            }else{
              this.checkIdList = this.pageCheckIdList[this.value]
            }
          }
        });
      }
    },
    isZoomChangeEvent() {},
    handleCheckChange() {},
    positionChange() {},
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
          }
        } else {
          if (item.children) {
            item.children.forEach((j) => {
              if (j.id === val.id) {
                j.isCheck = val.isCheck;
                if (j.isCheck) {
                  mapData.push(j.id);
                }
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
      mapData = [...new Set(mapData)];
      chooseIDList = [...new Set(chooseIDList)];
      this.pageCheckIdList[this.value] = chooseIDList
      if (val.isCheck) {
        if (val.type === "DataSet") {
          getDataSetMap(this.http, this.baseUrl, [val.id]).then(
            (res) => {
              if (
                res.data &&
                res.data.code === 200 &&
                res.data.result &&
                res.data.result.length > 0
              ) {
                this.dataAddToMap(res.data.result);
              }
            }
          );
        } else {
          getDataEntryMap(this.http, this.baseUrl, mapData).then((res) => {
            if (
              res.data &&
              res.data.code === 200 &&
              res.data.result &&
              res.data.result.length > 0
            ) {
              this.dataAddToMap(res.data.result);
            }
          });
        }
      } else {
        getDataEntryIds(this.http,this.baseUrl,[val.id]).then(res => {
          if(res.data &&
            res.data.code === 200 &&
            res.data.result &&
            res.data.result.length > 0){
              res.data.result.forEach(item => {
                if (mapPlotListObj[item]) {
                  mapPlotListObj[item].remove();
                  delete mapPlotListObj[item];
                }
              })
            }
        })
        // if (val.children) {
        //   val.children.forEach((i) => {
        //     if (mapPlotListObj[i.id]) {
        //       mapPlotListObj[i.id].remove();
        //       delete mapPlotListObj[i.id];
        //     }
        //   });
        // } else {
          if (mapPlotListObj[val.id]) {
            mapPlotListObj[val.id].remove();
            delete mapPlotListObj[val.id];
          }
        // }
      }
      this.changeOpen(val);
    },
    nodeObj1(val) {
      // let mapData1 = [];
      this.sjjData.forEach((item) => {
        if (item.id === val.id) {
          item.isCheck = val.isCheck;
          // if (item.isCheck) {
          //   mapData1.push(item.id);
          // }
        }
      });
      this.changeOpen1(val);
      if (val.isCheck) {
        // getDataSetMap(this.http, this.baseUrl, mapData1, false).then((res) => {
        //   if (
        //     res.data &&
        //     res.data.code === 200 &&
        //     res.data.result &&
        //     res.data.result.length > 0
        //   ) {
        //     this.dataAddToMap(res.data.result, val.id);
        //   }
        // });
        addZzToScenario(this.http,this.baseUrl,
          [
            {
              scenarioId: qtPluginsManager.refs.qtPlotManage.scenesInfo.id,
              setId: val.id
            }
          ]
        ).then(async res => {
          if(res && res.data && res.data.code === 200){
            if(qtPluginsManager.refs.qtPlotManageTree)await qtPluginsManager.refs.qtPlotManageTree.refreshTreeData(undefined,[3000]);
            qtPluginsManager.refs.qtPlotManageTree.treeData[1].children.forEach((item,index) => {
              if(item.id === val.id){
                qtPluginsManager.refs.qtPlotManageTree.treeChangeShow(item,index,true)
              }
            })
            // setTimeout(() => {
              
            // }, 3200);
          }
        })
      } else {
        // if (this.sjListIdObj[val.id]) {
        //   this.sjListIdObj[val.id].forEach((item) => {
        //     if (mapPlotListObj[item]) {
        //       mapPlotListObj[item].remove();
        //       delete mapPlotListObj[item];
        //     }
        //   });
        // }
        let data = {
          "id": val.id,
          "scenarioId": qtPluginsManager.refs.qtPlotManage.scenesInfo.id,
          "setId": val.id
        }
        deleteSjNode(this.http,this.baseUrl,data).then((res)=>{
            if(res && res.data && res.data.code === 200){
              if(qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.indexOf(data.setId) !== -1){
                qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.splice(qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.indexOf(data.setId),1);
              }
              if(qtPluginsManager.refs.qtPlotManageTree)qtPluginsManager.refs.qtPlotManageTree.refreshTreeData(undefined,[3000]);
            }
        })
      }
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
            getDataSet(this.http, this.baseUrl, item.id, true).then((res) => {
              if (
                res.data &&
                res.data.code === 200 &&
                res.data.result &&
                res.data.result.length > 0
              ) {
                item.children = res.data.result;
                item.children.forEach((j) => {
                  j.open = false;
                  if(this.pageCheckIdList[this.value].length > 0){
                    if(this.pageCheckIdList[this.value].indexOf(j.id) !== -1){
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
    changeOpen1(val) {
      this.activeChooseList1 = [];
      this.sjjData.forEach((item) => {
        if (item.id === val.id) {
          item.open = !item.open;
          this.activeChooseList1.push(item.id);
        }
      });
      this.activeChooseList1 = [...new Set(this.activeChooseList1)];
    },
    closeMenu() {
      this.isShowTreeRightMenu = false;
    },
    openMenu() {
      this.isShowTreeRightMenu = true;
    },
    contextmenu(val) {
      this.checkIndex = 0;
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
    },
    contextmenu1(val) {
      this.checkIndex = 1;
      this.treeRightMenu.item = val.item;
      this.treeRightMenu.index = val.index;
      this.treeRightMenu.top = val.e.clientY;
      this.treeRightMenu.left = val.e.clientX;
      this.$refs.treeRightMenuHideInput.focus();
      this.activeChooseObjList1 = [];
      this.sjjData.forEach((j) => {
        if (this.activeChooseList1.indexOf(j.id) !== -1) {
          this.activeChooseObjList1.push(j);
        }
      });
    },
    closeActionPopup() {
      this.dialogVisible = "none";
      this.actionDefaultData = {};
    },
    treeRightMenuItemClick(item) {
      switch (item.name) {
        case "一级":
          this.editDataEntry(1);
          break;
        case "二级":
          this.editDataEntry(2);
          break;
        case "三级":
          this.editDataEntry(3);
          break;
        case "四级":
          this.editDataEntry(4);
          break;
        case "样式":
          this.getDataSetStyle(this.treeRightMenu.item);
          break;
        case "重命名":
            this.resetName()
          // this.treeRightMenu.item
          break;
        case "删除":
          this.deleteData();
          break;
      }
    },
    addDataSetName(data) {
      let idList = Object.keys(mapPlotListObj);
      this.actionDefaultData = {
        pid: this.zchjId,
        name: data.name,
        dataEntries: idList,
        additionalInfo: "",
        dataSets: [],
        describe: "",
      };
      addDataSet(this.http, this.baseUrl, this.actionDefaultData).then(
        (res) => {
          if (res.data && res.data.code === 200) {
            this.$message.success("创建成功!");
            this.getSjjData();
          }
        }
      );
    },
    editDataSetName(data) {
      if (this.checkIndex === 1) {
        editDataSet(this.http, this.baseUrl, data.id, data).then((res) => {
          if (res.data && res.data.code === 200) {
            this.$message.success("修改成功!");
            this.checkIndex = 0;
            this.changeOpen1(
              this.activeChooseObjList1[this.activeChooseObjList1.length - 1]
            );
          }
        });
      } else {
        editDataEntry(this.http, this.baseUrl, [data]).then((res) => {
          if (res.data && res.data.code === 200) {
            this.$message.success("修改成功!");
            this.checkIndex = 0;
            this.changeOpen(
              this.activeChooseObjList[this.activeChooseObjList.length - 1]
            );
          }
        });
      }
    },
    editDataEntry(val) {
      this.activeChooseObjList.forEach((j) => {
        j.displayLevel = val;
      });
      editDataEntry(this.http, this.baseUrl, this.activeChooseObjList).then(
        (res) => {
          if (res.data && res.data.code === 200) {
            this.$message.success("修改成功!");
            this.changeOpen(
              this.activeChooseObjList[this.activeChooseObjList.length - 1]
            );
          }
        }
      );
    },
    // 数据集数据上图
    dataAddToMap(data, id) {
      if (data && data.length) {
        data.forEach((item) => {
          var featureObj = item;
          if (id) {
            if (this.sjListIdObj[id]) {
              this.sjListIdObj[id].push(item.id);
            } else {
              this.sjListIdObj[id] = [item.id];
            }
          }
          if (
            !mapPlotListObj[item.id] ||
            mapPlotListObj[item.id] === undefined
          ) {
            var plotTemp = new QTMap.QTMapObject(mapSDK, featureObj);
            plotTemp.activity = true
            if (!item.attributes.movable) {
              plotTemp.geometryImmutable = true;
            }
            plotTemp.aggregationZoomType = 'AE战场环境'
            plotTemp.aggregationInfo = {
                level:['','一级','二级','三级','四级'][item.attributes.displayLevel]
            }
            plotTemp.addToMap();
            mapPlotListObj[plotTemp.id] = plotTemp;
            this.changePlotFromZoom()
          }
        });
      }
      this.AE.ZE.setPlotState()
      this.AE.ZE.zoomHandle()
    },
    creatDataSet() {
      let idList = Object.keys(mapPlotListObj);
      this.actionConfig = {
        title: "创建数据集",
        type: "name",
        options: [
          {
            name: "数据集名称",
            type: "textInput",
            key: "name",
          },
        ],
      };
      this.dialogVisible = "action";
      this.actionDefaultData = {
        pid: this.zchjId,
        name: "",
        dataSets: idList,
      };
    },
    // 数据集数据样式获取
    getDataSetStyle(val) {
      // if (mapPlotListObj[val.id]){
      //   this.chooseStyles = mapPlotListObj[val.id]._options.styles
      // }
      // this.qtZzsjStyleEditFlag = true;
      mapSDK._selectSet.objectArray[0] = mapPlotListObj[val.id]
      qtPluginsManager.refs.qtPlotAttriubte.showPlotAttriubte(mapPlotListObj[val.id])
    },
    changePlotStyleFun(type, val) {
      let newData = [];
      let _this = this
      this.activeChooseObjList.forEach((item) => {
        if (mapPlotListObj[item.id]) {
          let plot = mapPlotListObj[item.id];
          let options = plot._options.styles;
          let copyStyle = []
          options.forEach((ite) => {
            if (ite.options[type] || ite.options[type] !== undefined) {
              ite.options[type] = val;
            }
            if(ite.id){
              delete ite.id
            }
            copyStyle.push(JSON.parse(JSON.stringify(ite)))
          });
          plot.update(plot._options);
          let newStyle = {}
          plot._options.styles.forEach(i => {
            newStyle[i.rtti] = this.convertKeyToCamelCase(i.options)
          })
          QTStyleGeneralVisitor(plot._styleNodeManager.rootNode, function (style) {
            if(newStyle[style._rtti]){
              style = _this.updataObj(style,newStyle[style._rtti])
            }
          }).visit()
          newData.push({
            id: item.id,
            plotStyle: JSON.stringify(copyStyle),
          });
        }
      });
      const timeOutKey = this.activeChooseList1.join('-')
      if(this.CommandUpdateTimeOut[timeOutKey]){
          clearTimeout(this.CommandUpdateTimeOut[timeOutKey])
          this.CommandUpdateTimeOut[timeOutKey] = null
      }
      this.CommandUpdateTimeOut[timeOutKey] = setTimeout(()=>{
        editDataEntry(this.http, this.baseUrl, newData).then((res) => {
          if (res.data && res.data.code === 200) {
            this.$message.success("修改成功!");
            this.changeOpen(
              this.activeChooseObjList[this.activeChooseObjList.length - 1]
            );
          }
        });
        this.CommandUpdateTimeOut[timeOutKey] = null
      },200)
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
    deleteData() {
      deletDataSet(this.http, this.baseUrl, this.activeChooseList1[0]).then(
        (res) => {
          if (res.data && res.data.code === 200) {
            this.$message.success("删除成功!");
            this.getSjjData();
            this.changeOpen(
              this.activeChooseObjList1[this.activeChooseObjList1.length - 1]
            );
            if(qtPluginsManager.refs.qtPlotManageTree) qtPluginsManager.refs.qtPlotManageTree.refreshTreeData(undefined,[3000]);
          }
        }
      );
    },
    resetName(node){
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
        if(!node){
            this.dialogVisible = "action";
            this.actionDefaultData = this.treeRightMenu.item;
        }else{
            this.dialogVisible = "action";
            this.actionDefaultData = node;
        }

    },
  },
  beforeDestroy() {
    pluginsManager.remove(this)
    for(let item in mapPlotListObj){
      if (mapPlotListObj[item]) {
        mapPlotListObj[item].remove();
        delete mapPlotListObj[item];
      }
    }
  },

};
</script>

<style lang="scss" scoped>

.qtTree {
  width: 100%;
  height: 100%;
  // max-height: 300px;
  box-sizing: border-box;
  border: 1px solid black;
  background-color: #fff;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 10px 25px 10px 0;
  margin: 0;
}
.qtTree_list {
  // min-height: 490px;
}
.qtTree1 {
  width: 100%;
  max-height: 118px;
  min-height: 118px;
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
  display: flex;
  height: calc(100% - 50px);
  background-color: rgb(243, 243, 243);
  padding-bottom: 50px;
  width: 100%;
  flex-direction: column;
  overflow: hidden;
  .sjlb_box {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 10px 10px 0px 20px;
    box-sizing: border-box;
    overflow: hidden;
    flex: 1;
    min-height: 0;
    .tree_box {
      flex: 1;
      width: 100%;
      overflow: hidden;
      .qtTree {
        height: 100%;
      }
    }
  }
}
.zzsj_zchj {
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
    margin: 10px auto;
  }
  .sjj_box {
    width: 100%;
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
.qtZzsjStyleEditBox {
  position: fixed;
  top: 50px;
  left: 82%;
}
</style>