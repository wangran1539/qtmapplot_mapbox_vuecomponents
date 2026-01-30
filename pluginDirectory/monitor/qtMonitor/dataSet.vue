<template>
  <!-- 地图数据 -->
  <div class="smallMode">
    <div class="smallMode_head">数据集</div>
    <div class="smallMode_body">
      <qtTree
        class="smallMode_body_tree"
        :treeData="treeData"
        @nodeObj="nodeObj"
        @changeOpen="changeOpen"
        :checkIdList="checkIdList"
        :isShowLevel="false"
        @contextmenu="contextmenu"
        :activeChooseList="activeChooseList"
      />
    </div>
  </div>
</template>
 
<script>
import * as mapStyleApi from "@p/http/qtMapStyleApi";
import qtTree from "@pd/common/qtTree";
import svgConfig from "@p/svgConfig";
import { addJkToScenario, deleteJkNode } from "@p/http/qtPlotManage";
import pluginsManager from '@p/js/manager'

export default {
  props: ["http", "baseUrl"],
  components: {
    qtTree,
  },
  data() {
    return {
      svgConfig,
      value: "",
      options: [],
      countryValue: "000",
      countryOptions: [],
      activeChooseList: [],
      activeChooseObjList: [],
      isShowTreeRightMenu: false,
      treeRightMenu: { top: 100, left: 100, index: [], listIndex: 0 },
      treeRightMenuList: [
        [
          { name: "修改名称" },
          { name: "编辑" },
          // { name: "导出" },
          { name: "删除" },
        ],
        [
          { name: "修改名称" },
          // { name: "导出" },
          { name: "删除" },
        ],
      ],
      exportVal: false,
      isMoreChoose: false,
      qtTxcjSystemsManagementDetailFlag: false,
      popupFlag: false,
      defaultConfig: {},
      defaultData: {},
      treeData: [],
      treeDataTypeList: [],
      dataDetail: {},
      txgcData: [],
      txgcId: "",
      searchText: "",
      searching: false,
      checkedData: [],
      copyData: [],
      checkIdList: [],
      plotObjList: [],
      a: 0,
      titleList: [
        { name: "开源数据", id: "openData" },
        { name: "内部数据", id: "innerData" },
      ],
    };
  },
  watch: {},
  created(){
    this.AE = pluginsManager.addClass({ 
        REQUEST:this.http, 
        URLCONFIG:this.baseUrl,
        CLASS:'aggregationEdit'
    })
    this.MR = pluginsManager.addClass({ 
        REQUEST:this.http, 
        URLCONFIG:this.baseUrl,
        CLASS:'monitor'
    })
  },
  mounted() {
    //this.$bus.$on("getMapLayerData", this.getData);
    this.getData();
  },
  methods: {
    //获取地图数据
    getData() {
      const res = mapStyleApi.getMonitor(this.http, this.baseUrl, param);
      res.then((item) => {
        if (item.data.code == "200") {
          let newTreeData = [];
          //const response = JSON.parse(item.request.response);
          newTreeData = JSON.parse(JSON.stringify(item.data.data));
          this.treeDataTypeList = [];
          newTreeData.forEach((j) => {
            this.treeDataTypeList.push({
              label: j.channelName,
              value: j.channelId,
            });
            j.open = true;
            j.isCheck = false;
            j.showCheckBox = true;
            j.id = j.channelId;
            j.name = j.channelName;
            j.type = 2;
            if (j.children) {
              j.children.forEach((i) => {
                i.open = false;
                i.isCheck = false;
                i.showCheckBox = true;
                if (i.children) {
                  i.children.forEach((k) => {
                    k.open = false;
                    k.isCheck = false;
                    k.showCheckBox = true;
                  });
                }
              });
            }
          });
          let newTreeDataId = [];
          newTreeData.forEach((itema) => {
            if (itema.channelName.includes(this.searchText)) {
              newTreeDataId.push(itema.channelId);
            }
            if (itema.children) {
              itema.children.forEach((j) => {
                if (j.channelName.includes(this.searchText)) {
                  newTreeDataId.push(j.channelId);
                }
                if (j.children) {
                  j.children.forEach((i) => {
                    if (i.channelName.includes(this.searchText)) {
                      newTreeDataId.push(i.channelId);
                    }
                  });
                }
              });
            }
          });
          newTreeData.forEach((itemc, index) => {
            if (itemc.children) {
              itemc.children.forEach((j, indexJ) => {
                if (j.children) {
                  for (let i = j.children.length - 1; i >= 0; i--) {
                    if (newTreeDataId.indexOf(j.children[i].id) === -1) {
                      j.children.splice(i, 1);
                    }
                  }
                }
              });
              setTimeout(() => {
                for (let k = itdem.children.length - 1; k >= 0; k--) {
                  if (
                    (!itemd.children[k].children ||
                      itemd.children[k].children.length === 0) &&
                    newTreeDataId.indexOf(itemd.children[k].channelId) === -1
                  ) {
                    itemd.children.splice(k, 1);
                  }
                }
              }, 50);
            }
          });
          setTimeout(() => {
            for (let q = newTreeData.length - 1; q >= 0; q--) {
              if (
                (!newTreeData[q].children ||
                  newTreeData[q].children.length === 0) &&
                newTreeDataId.indexOf(newTreeData[q].channelId) === -1
              ) {
                newTreeData.splice(q, 1);
              }
            }
            this.titleList[0].children = newTreeData;
            this.treeData = this.titleList;  
            //this.changeCheckIdList();
            this.changeCheckIdList();
          }, 100);
        }
      });
    },
    changeCheckIdList() {
      let chooseIdList = [];
      if (
        qtPluginsManager.refs.qtPlotManageTree.treeData &&
        qtPluginsManager.refs.qtPlotManageTree.treeData[1] &&
        qtPluginsManager.refs.qtPlotManageTree.treeData[1].children &&
        qtPluginsManager.refs.qtPlotManageTree.treeData[1].children.length > 0
      ) {
        qtPluginsManager.refs.qtPlotManageTree.treeData[1].children.forEach(
          (item) => {
            if (item.type === 3) {
              chooseIdList.push(item.id);
              if (item.children) {
                item.children.forEach((j) => {
                  chooseIdList.push(j.id);
                });
              }
            }
          }
        );
      }
      this.checkIdList = chooseIdList;
      if (this.treeData.length > 0) {
        this.changeOpen(this.treeData[0]);
      }
    },
    pushObj(val, newArr) {
      let isPush = true;
      if (newArr.length === 0) newArr.push(val);
      newArr.forEach((item) => {
        if (item.id === val.id) {
          isPush = false;
        }
      });
      if (isPush) {
        newArr.push(val);
      }
    },
    deleteObj(oldArr, val) {
      oldArr.forEach((item, index) => {
        if (item.id === val.id) {
          oldArr.splice(index, 1);
        }
      });
    },
    nodeObj(val) {
        this.MR.getConfigData(val)
        this.changeOpen(val);
    },
    contextmenu(val) {
      if (val.item.type === 1) {
        this.treeRightMenu.listIndex = 1;
      } else {
        this.treeRightMenu.listIndex = 0;
      }
      this.treeRightMenu.item = val.item;
      this.treeRightMenu.index = val.index;
      this.treeRightMenu.top = val.e.clientY;
      this.treeRightMenu.left = val.e.clientX;
      this.$refs.treeRightMenuHideInput.focus();
      this.activeChooseObjList = [];
      this.activeChooseObjList.push(val.item);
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
        } else {
          if (item.children) {
            item.children.forEach((j) => {
              if (j.id === val.id) {
                j.open = !j.open;
                this.activeChooseList.push(j.id);
              } else {
                if (j.children) {
                  j.children.forEach((i) => {
                    if (i.id === val.id) {
                      i.open = !i.open;
                      this.activeChooseList.push(i.id);
                    }
                  });
                }
              }
            });
          }
        }
      });
    },
    deletePlane() {
      /* for (const val of this.plotObjList) {
        val.remove();
      } */
      this.plotObjList.forEach((item) => {
        item.remove();
      });
    },
    goMap(itemId, itemStyle, item) {
      return new Promise((resolve) => {
        if(this.plotObjList[itemId]){
            this.plotObjList[itemId].controlPoints = itemStyle.properties.controlPoints
        }else{
            this.plotObjList[itemId] = window.qtmap.instantiateQTMapObject(
                window.mapSDK,
                itemStyle
            );
            this.plotObjList[itemId].aggregationZoomType = 'AE动态目标与力量'
            this.plotObjList[itemId].aggregationInfo = [
                { "category": "A6", "equipType": "高性能飞机", 'workLevel':'一级', 'country':'美国', 'equipModel':'型号1', 'trafficType':1, 'bdLevel':1 },
                { "category": "A5", "equipType": "重型飞机", 'workLevel':'二级', 'country':'中国', 'equipModel':'型号2', 'trafficType':2, 'bdLevel':2 },
                { "category": "A4", "equipType": "高涡流大飞机", 'workLevel':'三级', 'country':'美国', 'equipModel':'型号3', 'trafficType':3, 'bdLevel':3 },
                { "category": "A3", "equipType": "大型飞机", 'workLevel':'四级', 'country':'中国', 'equipModel':'型号1', 'trafficType':1, 'bdLevel':1 },
                { "category": "A2", "equipType": "小型飞机", 'workLevel':'五级', 'country':'美国', 'equipModel':'型号2', 'trafficType':2, 'bdLevel':2 },
                { "category": "A1", "equipType": "轻型飞机", 'workLevel':'一级', 'country':'中国', 'equipModel':'型号3', 'trafficType':3, 'bdLevel':3 },
                { "category": "A7", "equipType": "直升机", 'workLevel':'二级', 'country':'美国', 'equipModel':'型号1', 'trafficType':1, 'bdLevel':1 },
                { "category": "B1", "equipType": "滑翔机", 'workLevel':'三级', 'country':'中国', 'equipModel':'型号2', 'trafficType':2, 'bdLevel':2 },
                { "category": "B2", "equipType": "飞行器", 'workLevel':'四级', 'country':'美国', 'equipModel':'型号3', 'trafficType':3, 'bdLevel':3 },
                { "category": "B6", "equipType": "无人机", 'workLevel':'五级', 'country':'中国', 'equipModel':'型号1', 'trafficType':1, 'bdLevel':1 },
                { "category": "C1", "equipType": "地面紧急车辆", 'workLevel':'一级', 'country':'美国', 'equipModel':'型号2', 'trafficType':2, 'bdLevel':2 },
                { "category": "C2", "equipType": "地面服务车辆", 'workLevel':'二级', 'country':'中国', 'equipModel':'型号3', 'trafficType':3, 'bdLevel':3 }
            ][Object.keys(this.plotObjList).length%12]
            this.plotObjList[itemId].addToMap();
        }
        resolve("done");
      });
    },
    async updateAllPlane(itemId, itemStyle, item) {
      await this.goMap(itemId, itemStyle, item);
      var date = new Date();
      var minute = date.getMinutes();
      var second = date.getSeconds();
      this.a++;
    },
    receiveCooperateMsg(val) {
        const that = this
        const updateAllPlane = this.updateAllPlane;
        const deletePlane = this.deletePlane;
        const ws = new WebSocket(this.baseUrl.moniUrl);
        if (val.isCheck) {
            ws.onopen = function () {
                console.log("连接成功");
                that.setPlotStateInterval = setInterval(()=>{
                    that.AE.ZE.setPlotState()
                    that.AE.ZE.zoomHandle()
                },5000)
            };
        }
        ws.onmessage = function (e) {
            if (val.isCheck) {
                const item = JSON.parse(e.data);
                const itemStyle = item.data.style;
                const itemId = item.data.qtPlotManageTreeId;
                itemStyle.properties.dataSourceName = undefined;
                updateAllPlane(itemId, itemStyle, item);
            } else {
                ws.close();
                clearInterval(that.setPlotStateInterval)
                console.log("连接关闭");
                deletePlane();
            }
        };
    },
  },
  beforeDestroy() {},
};
</script>

<style lang="scss" scoped>
.qtTree {
  width: 100%;
  height: 200px;
  box-sizing: border-box;
  border: 1px solid black;
  background-color: #fff;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 10px 25px 10px 0;
  margin: 0;
  flex: 1;
}
.smallMode {
  width: 100%;
  display: flex;
  flex-direction: column;
  margin-top: 20px;
  font-size: 20px;
  // flex: 1;
  .smallMode_head {
    color: #3074b0;
    font-weight: bold;
  }
  .smallMode_body {
    width: 100%;
    padding: 10px 10px 0px 20px;
    box-sizing: border-box;
    flex: 1;
    .smallMode_body_tree {
      // height: 100%;
      width: 100%;
      border: 1px solid black;
      background: white;
      display: flex;
      flex-direction: column;
      font-size: 16px;
      height: 440px;
      overflow-y: auto;
    }
    .qtcheckbox {
      color: black;
      .el-checkbox__input {
        .el-checkbox__inner {
          border: 1px solid #000000 !important;
        }
      }
    }
  }
  ::v-deep .el-tree-node__label {
    font-size: 16px !important;
  }
}
::-webkit-scrollbar {
  width: 8px;
  height: 10px;
}
::-webkit-scrollbar-track {
  width: 6px;
  // background: rgba(#101F1C,0.5);
}
::-webkit-scrollbar-thumb {
  background-color: rgba(144, 147, 153, 0.5);
  background-clip: padding-box;
  min-height: 28px;
  transition: background-color 0.3s;
  cursor: pointer;
}
::-webkit-scrollbar-thumb:hover {
  background-color: rgba(144, 147, 153, 0.3);
}
</style>