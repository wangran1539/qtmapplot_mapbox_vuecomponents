<template>
  <div class="qtTxcjSystemsManagementDetail">
    <div class="qtTxcjSystemsManagementDetail_title">
      体系编辑
      <div
        class="qtColorDeleteBtn"
        @click="qtTxcjSystemsManagementDetailOpen()"
        v-html="svgConfig.qtColorDeleteBtn"
      ></div>
    </div>
    <div class="qtTxcjSystemsManagementDetail_control">
      <div class="control_list sixty">
        <label>体系名称</label>
        <qtTextInput
          class="formOptionItem"
          v-model="copyDataDetail.name"
          @change="selectChange('name')"
        />
      </div>
      <div class="control_list fourty">
        <label>体系分类</label>
        <!-- <qtTextInput
          class="formOptionItem"
          :value="copyDataDetail.classifyId"
        /> -->
        <qtSelect
          v-model="copyDataDetail.classifyId"
          :selectList="typeData"
          @change="selectChange('classifyId')"
          class="formOptionItem"
        >
        </qtSelect>
      </div>
      <div class="control_list tenty">
        <label>体系概述</label>
        <qtTextInput
          class="formOptionItem formOptionItem_desc"
          v-model="copyDataDetail.describe"
          @change="selectChange('describe')"
        />
      </div>
      <div class="control_list fourty">
        <label>体系构成</label>
        <!-- v-model="copyDataDetail.txgc" -->
        <qtSelect
          v-model="txgcId"
          :selectList="txgcData"
          @change="changeTxgc"
          class="formOptionItem"
        >
        </qtSelect>
      </div>
    </div>
    <div class="qtTxcjSystemsManagementDetail_tab">
      <div
        :class="{
          qtTxcjSystemsManagementDetail_tab_li: true,
          qtTxcjSystemsManagementDetail_tab_li_active: item === checkTabItem,
        }"
        v-for="(item, index) in tabDataList"
        :key="index"
        @click="checkTabClick(item)"
      >
        {{ item }}
        <div
          v-if="
            item === '设施目标数据' ||
            item === '力量部署数据' ||
            item === '装备平台数据' || item === '设施数据信息'
          "
          class="qtColorDeleteBtn qtColorDeleteBtn_small"
          @click="closeTab(item)"
          v-html="svgConfig.qtColorDeleteBtn"
        ></div>
      </div>
    </div>
    <div class="qtTxcjSystemsManagementDetail_content">
      <qtTxcjSystemData v-if="checkTabItem === '体系数据'"
        :baseUrl="baseUrl"
        :http="http"
        :countryOptions="countryOptions"
        :dataDetail='copyDataDetail'
        :txgcId='txgcId'
        :txgcData="txgcData"
        @createSystem='createSystem'
        @tableChange='tableChange'
        @nowStyleDataObj="nowStyleDataObj"
        @clearTxPlot="clearTxPlot"
        @changeTreeData="changeTreeData"
        @checkTabList='checkTabList'/>
      <qtSelectTabel
        v-show="
          checkTabItem === '设施目标数据' ||
          checkTabItem === '力量部署数据'
        "
        :tableHeadObj="tableHeadObj"
        :desserts="desserts"
        :selectList="selectList"
        @nodeCheckObj="nodeCheckObj"
        :tableChooseList="tableChooseList"
        @contextmenu="contextmenu"
        :countryOptions="countryOptions"
        :options="options"
        :countryValue="countryValue"
        :pxValue="pxValue"
        :chooseText="chooseText"
        :treeData="treeData"
        @selectChange="selectChangeTb"
        @selectChangePx="selectChangePx"
        @chooseObj="chooseObj"
        :changeSelectTabelNum="changeSelectTabelNum"
        @addTo="addTo"
        @selectValue="selectValue"
        :current="currentPage"
        @currentChange="currentChange"
        @sizeChange="sizeChange"
        :total="total"
        :sizePage="sizePage"
        @clearPlot="clearPlot"
      />
      <qtSelectTabel
        v-show="
          checkTabItem === '装备平台数据'
        "
        :tableHeadObj="tableHeadObj1"
        :desserts="desserts1"
        :selectList="selectList1"
        @nodeCheckObj="nodeCheckObj"
        :tableChooseList="tableChooseList1"
        @contextmenu="contextmenu"
        :countryOptions="countryOptions"
        :options="options1"
        :countryValue="countryValue1"
        :pxValue="pxValue1"
        :chooseText="chooseText1"
        :treeData="treeData1"
        @selectChange="selectChangeTb"
        @selectChangePx="selectChangePx"
        @chooseObj="chooseObj"
        :changeSelectTabelNum="changeSelectTabelNum1"
        @addTo="addTo"
        @selectValue="selectValue"
        :current="currentPage1"
        @currentChange="currentChange"
        @sizeChange="sizeChange"
        :total="total1"
        :sizePage="sizePage1"
        @clearPlot="clearPlot1"
      />
      <qtZzsjFacilityDataInformation
        v-if="
          checkTabItem === '设施数据信息' &&
          tabDataList.includes('设施数据信息')
        "
        :infoData="sssjxxData"
      />
    </div>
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
        <div v-if="item.children" class="treeRightMenuRightPop">
          <div
            class="treeRightMenuRightPopLi"
            v-for="(j, index) in item.children"
            :key="index"
            @mousedown="treeRightMenuItemClick(j)"
          >
            {{ j.name }}
          </div>
        </div>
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
let mapPlotListObj = {}
import {
  zzsjGetDefaultList,
  getDataSet,
  getDataEntryMap,
} from "@p/http/qtZzsj.js";
import { getTxListData , addOrUpdataSetupData , getTxPlotData} from "@p/http/qtTxcj.js";
import svgConfig from "@p/svgConfig";
export default {
  name: "qtTxcjSystemsManagementDetail",
  props: ["http", "baseUrl","countryOptions","dataDetail", "typeData", "txgcData", "txgcId"],
  data() {
    return {
      treeData: [],
      treeData1: [],
      svgConfig,
      tabDataList: ["体系数据", "设施目标数据",
      //  "力量部署数据", 
       "装备平台数据"
       ],
      checkTabItem: "体系数据",
      treeRightMenu: { top: 100, left: 100, index: [], listIndex: 0 },
      treeRightMenuList: [
        [
          { name: "查看数据" },
        ],
      ],
      isShowTreeRightMenu: false,
      checkIdList: [],
      checkIdList1: [],
      isMoreChoose: false,
      activeChooseList: [],
      activeChooseList1: [],
      activeChooseObjList: [],
      activeChooseObjList1: [],
      tableHeadObj: {
        id: "表头",
        isCheck: false,
        // tableHeadList: ["序号", "设施名称", "国家/地区", "显示等级"],
        tableHeadList: [
          {
            text: "序号",
            code: "index",
          },
          {
            text: "设施名称",
            code: "name",
          },
          {
            text: "国家/地区",
            code: "country",
          },
          {
            text: "显示等级",
            code: "displayLevel",
          },
        ],
      },
      tableHeadObj1: {
        id: "表头",
        isCheck: false,
        // tableHeadList: ["序号", "设施名称", "国家/地区", "显示等级"],
        tableHeadList: [
          {
            text: "序号",
            code: "index",
          },
          {
            text: "设施名称",
            code: "name",
          },
          {
            text: "国家/地区",
            code: "country",
          },
          {
            text: "显示等级",
            code: "displayLevel",
          },
        ],
      },
      selectList: [
        {
          text: "自定数据项",
          value: 0,
        },
        {
          text: "所属面积",
          value: "protein",
        },
        {
          text: "简要描述",
          value: "calories",
        },
      ],
      selectList1: [
        {
          text: "自定数据项",
          value: 0,
        },
        {
          text: "所属面积",
          value: "protein",
        },
        {
          text: "简要描述",
          value: "calories",
        },
      ],
      desserts: [],
      desserts1: [],
      tableChooseList: [],
      tableChooseList1: [],
      tableChooseObjList: [],
      tableChooseObjList1: [],
      options: [
        {
          value: "country",
          label: "国家",
        },
        {
          value: "name",
          label: "名称",
        },
        {
          value: "displayLevel",
          label: "显示等级",
        },
        {
          value: "zdy",
          label: "自定数据项",
        },
      ],
      options1: [
        {
          value: "country",
          label: "国家",
        },
        {
          value: "name",
          label: "名称",
        },
        {
          value: "displayLevel",
          label: "显示等级",
        },
        {
          value: "zdy",
          label: "自定数据项",
        },
      ],
      countryValue: "",
      countryValue1: "",
      pxValue: "country",
      pxValue1: "country",
      chooseText: "",
      chooseText1: "",
      changeSelectTabelNum: 0,
      changeSelectTabelNum1: 0,
      copyDataDetail: {},
      sizePage: 10,
      sizePage1: 10,
      total: 10,
      total1: 10,
      currentPage: 1,
      currentPage1: 1,
      checkDataSetId: "",
      tabelCheckedList: [],
      tabelCheckedList1: [],
      selectValueText: "",
      selectValueText1: "",
      sssjxxData: {},
      nowStylesDataObj:{},
      ssmbData:{
        countryValue:'',
        pxValue:"country",
        chooseText:"",
        checkIdList:["2454461796916920320"],
        currentPage:1,
        sizePage: 10,
        selectValueText:""
      },
      zbptData:{
        countryValue:'',
        pxValue:"country",
        chooseText:"",
        checkIdList:["4688827754232152064"],
        currentPage:1,
        sizePage: 10,
        selectValueText:""
      },
    };
  },
  created() {
    if (this.dataDetail) {
      this.copyDataDetail = JSON.parse(JSON.stringify(this.dataDetail));
    }
  },
  mounted() {
  },
  methods: {
    changeTreeData(){
      this.$emit('changeTreeData')
    },
    createSystem(){
      this.$emit('createSystem')
    },
    tableChange(val) {
      if (val.isCheck) {
        if(val.type === "ssmb"){
          getDataEntryMap(this.http, this.baseUrl, [val.id]).then((res) => {
          if (
            res.data &&
            res.data.code === 200 &&
            res.data.result &&
            res.data.result.length > 0
          ) {
            this.dataAddToMap(res.data.result,val.dataId,val.type);
          }
        });
        }else if(val.type === "txsj"){
          getTxPlotData(this.http, this.baseUrl, {ids:[val.id]}).then((res) => {
            if (
              res.data &&
              res.data.code === 200 &&
              res.data.result &&
              res.data.result.length > 0
            ) {
              this.dataAddToMap(res.data.result,val.dataId,val.type);
            }
          });
        }
      } else {
        if(mapPlotListObj[val.type][val.dataId] && mapPlotListObj[val.type][val.dataId].remove){
          mapPlotListObj[val.type][val.dataId].remove();
          delete mapPlotListObj[val.type][val.dataId];
        }
      }
    },
    clearTxPlot(val){
      for(let k in mapPlotListObj["txsj"]){
        mapPlotListObj["txsj"][k].remove();
        delete mapPlotListObj["txsj"][k];
      }
    },
    // 数据集数据上图
    dataAddToMap(data, id,type) {
      if (data && data.length) {
        data.forEach((item) => {
          var featureObj = item;
          if(!mapPlotListObj[type] || mapPlotListObj[type] === undefined){
              mapPlotListObj[type] = {}
              var plotTemp = new QTMap.QTMapObject(mapSDK, featureObj);
              plotTemp.activity = true
              if (!item.attributes.movable) {
                plotTemp.geometryImmutable = true;
              }
              plotTemp.addToMap();
              mapPlotListObj[type][id] = plotTemp;
              if(type === "txsj"){
                this.changePlotFromZoom()
              }
          }else{
            if (
              !mapPlotListObj[type][id] ||
              mapPlotListObj[type][id] === undefined
            ) {
              var plotTemp = new QTMap.QTMapObject(mapSDK, featureObj);
              plotTemp.activity = true
              if (!item.attributes.movable) {
                plotTemp.geometryImmutable = true;
              }
              plotTemp.addToMap();
              mapPlotListObj[type][id] = plotTemp;
              if(type === "txsj"){
                this.changePlotFromZoom()
              }
            }
          }
        });
      }
      
    },
    checkTabList(val){
      this.checkTabItem = val
      // this.changeSelectTabelNum += 1;
      if(this.checkTabItem === '设施目标数据'){
        if(this.ssmbData.countryValue){
          this.countryValue = this.ssmbData.countryValue
        }
        if(this.ssmbData.pxValue){
          this.pxValue = this.ssmbData.pxValue
        }
        if(this.ssmbData.chooseText){
          this.chooseText = this.ssmbData.chooseText
        }
        if(this.ssmbData.checkIdList){
          this.checkIdList = this.ssmbData.checkIdList
        }
        if(this.ssmbData.currentPage){
          this.currentPage = this.ssmbData.currentPage
        }
        if(this.ssmbData.sizePage){
          this.sizePage = this.ssmbData.sizePage
        }
        if(this.ssmbData.selectValueText){
          this.selectValueText = this.ssmbData.selectValueText
        }
        if(this.tabDataList.indexOf("设施目标数据") === -1){
          this.tabDataList.push("设施目标数据")
        }
        this.getTreeData("战场设施")
        this.getList(this.checkTabItem)
      }else if(this.checkTabItem === '装备平台数据'){
        if(this.zbptData.countryValue){
          this.countryValue1 = this.zbptData.countryValue
        }
        if(this.zbptData.pxValue){
          this.pxValue1 = this.zbptData.pxValue
        }
        if(this.zbptData.chooseText){
          this.chooseText1 = this.zbptData.chooseText
        }
        if(this.zbptData.checkIdList){
          this.checkIdList1 = this.zbptData.checkIdList
        }
        if(this.zbptData.currentPage){
          this.currentPage1 = this.zbptData.currentPage
        }
        if(this.zbptData.sizePage){
          this.sizePage1 = this.zbptData.sizePage
        }
        if(this.zbptData.selectValueText){
          this.selectValueText1 = this.zbptData.selectValueText
        }
        if(this.tabDataList.indexOf("装备平台数据") === -1){
          this.tabDataList.push("装备平台数据")
        }
        this.getTreeData("装备平台")
        this.getList(this.checkTabItem)
      }
    },
    qtTxcjSystemsManagementDetailOpen(falg) {
      this.$emit("qtTxcjSystemsManagementDetailOpen", falg);
    },
    checkTabClick(item) {
      this.checkTabItem = item;
      // this.changeSelectTabelNum += 1;
      if(this.checkTabItem === '设施目标数据'){
        if(this.ssmbData.countryValue){
          this.countryValue = this.ssmbData.countryValue
        }
        if(this.ssmbData.pxValue){
          this.pxValue = this.ssmbData.pxValue
        }
        if(this.ssmbData.chooseText){
          this.chooseText = this.ssmbData.chooseText
        }
        if(this.ssmbData.checkIdList){
          this.checkIdList = this.ssmbData.checkIdList
        }
        if(this.ssmbData.currentPage){
          this.currentPage = this.ssmbData.currentPage
        }
        if(this.ssmbData.sizePage){
          this.sizePage = this.ssmbData.sizePage
        }
        if(this.ssmbData.selectValueText){
          this.selectValueText = this.ssmbData.selectValueText
        }
        this.getTreeData("战场设施")
        this.getList(this.checkTabItem)
      }else if(this.checkTabItem === '装备平台数据'){
        if(this.zbptData.countryValue){
          this.countryValue1 = this.zbptData.countryValue
        }
        if(this.zbptData.pxValue){
          this.pxValue1 = this.zbptData.pxValue
        }
        if(this.zbptData.chooseText){
          this.chooseText1 = this.zbptData.chooseText
        }
        if(this.zbptData.checkIdList){
          this.checkIdList1 = this.zbptData.checkIdList
        }
        if(this.zbptData.currentPage){
          this.currentPage1 = this.zbptData.currentPage
        }
        if(this.zbptData.sizePage){
          this.sizePage1 = this.zbptData.sizePage
        }
        if(this.zbptData.selectValueText){
          this.selectValueText1 = this.zbptData.selectValueText
        }
        this.getTreeData("装备平台")
        this.getList(this.checkTabItem)
      }
    },
    closeTab(item) {
      this.tabDataList = this.tabDataList.filter((r) => r !== item);
      if (!this.tabDataList.includes(this.checkTabItem)) {
        this.checkTabItem = this.tabDataList[this.tabDataList.length - 1];
      }
    },
    closeMenu() {
      this.isShowTreeRightMenu = false;
    },
    openMenu() {
      this.isShowTreeRightMenu = true;
    },
    contextmenu(val) {
      this.treeRightMenu.listIndex = 0;
      this.treeRightMenu.item = val.item;
      this.treeRightMenu.index = val.index;
      this.treeRightMenu.top = val.e.clientY;
      this.treeRightMenu.left = val.e.clientX;
      this.$refs.treeRightMenuHideInput.focus();
      if(this.checkTabItem === '设施目标数据'){
        this.activeChooseObjList = [];
        this.tableChooseObjList = [];
        this.treeData.forEach((j) => {
          if (j.children) {
            if (j.id === val.item.id) {
              j.children.forEach((i) => {
                this.activeChooseObjList.push(i);
              });
            } else {
              j.children.forEach((i) => {
                if (this.activeChooseList.indexOf(i.id) !== -1) {
                  this.activeChooseObjList.push(i);
                } else if (i.id === val.item.id) {
                  this.activeChooseObjList.push(i);
                }
              });
            }
          } else {
            if (this.activeChooseList.indexOf(j.id) !== -1) {
              this.activeChooseObjList.push(j);
            } else if (j.id === val.item.id) {
              this.activeChooseObjList.push(j);
            }
          }
        });
        this.desserts.forEach((k) => {
          if (this.tableChooseList.indexOf(k.id) !== -1) {
            this.tableChooseObjList.push(k);
          } else if (k.id === val.item.id) {
            this.tableChooseObjList.push(k);
          }
        });
      }else if(this.checkTabItem === '装备平台数据'){
        this.activeChooseObjList1 = [];
        this.tableChooseObjList1 = [];
        this.treeData1.forEach((j) => {
          if (j.children) {
            if (j.id === val.item.id) {
              j.children.forEach((i) => {
                this.activeChooseObjList1.push(i);
              });
            } else {
              j.children.forEach((i) => {
                if (this.activeChooseList.indexOf(i.id) !== -1) {
                  this.activeChooseObjList1.push(i);
                } else if (i.id === val.item.id) {
                  this.activeChooseObjList1.push(i);
                }
              });
            }
          } else {
            if (this.activeChooseList1.indexOf(j.id) !== -1) {
              this.activeChooseObjList1.push(j);
            } else if (j.id === val.item.id) {
              this.activeChooseObjList1.push(j);
            }
          }
        });
        this.desserts1.forEach((k) => {
          if (this.tableChooseList1.indexOf(k.id) !== -1) {
            this.tableChooseObjList1.push(k);
          } else if (k.id === val.item.id) {
            this.tableChooseObjList1.push(k);
          }
        });
      }
    },
    treeRightMenuItemClick(item) {
      if (this.treeRightMenu.listIndex === 0) {
        switch (item.name) {
          case "查看数据":
            this.addTabLabel("设施数据信息",
            this.tableChooseObjList[0])
            break;
        }
      }
    },
    addTabLabel(type, data) {
      if (!this.tabDataList.includes(type)) {
        this.tabDataList.push(type);
      }
      this.checkTabItem = type;
      this.sssjxxData = data;
    },
    nodeCheckObj(val) {
      if(this.checkTabItem === '设施目标数据'){
        this.tabelCheckedList = []
        if (val.id !== this.tableHeadObj.id) {
          let changeAllCheck = true;
          this.desserts.forEach((item) => {
            if (item.id === val.id) {
              item.isCheck = val.isCheck;
            }
            if (item.isCheck === false) {
              changeAllCheck = false;
            } else {
              this.tabelCheckedList.push(item.id)
            }
          });
          this.tableChange({ id: val.id, dataId: val.id, isCheck: val.isCheck ,type: "ssmb" })
          this.tableHeadObj.isCheck = changeAllCheck;
        } else {
          this.desserts.forEach((item) => {
            item.isCheck = val.isCheck;
            if (item.isCheck === true) {
              this.tabelCheckedList.push(item.id)
            }
            this.tableChange({ id: item.id, dataId: item.id, isCheck: item.isCheck, type: "ssmb" })
          });
        }
      }else if(this.checkTabItem === '装备平台数据'){
        this.tabelCheckedList1 = []
        if (val.id !== this.tableHeadObj1.id) {
          let changeAllCheck = true;
          this.desserts1.forEach((item) => {
            if (item.id === val.id) {
              item.isCheck = val.isCheck;
            }
            if (item.isCheck === false) {
              changeAllCheck = false;
            } else {
              this.tabelCheckedList1.push(item.id)
            }
          });
          this.tableHeadObj1.isCheck = changeAllCheck;
        } else {
          this.desserts1.forEach((item) => {
            item.isCheck = val.isCheck;
            if (item.isCheck === true) {
              this.tabelCheckedList1.push(item.id)
            }
          });
        }
      }
    },
    selectChange(type) {
      let data = {
        id: this.copyDataDetail.id,
      };
      data[type] = this.copyDataDetail[type];
      this.$emit("changeData", data);
    },
    selectChangeTb(val) {
      if(this.checkTabItem === '设施目标数据'){
        this.ssmbData.countryValue = val
        this.countryValue = val
      }else if(this.checkTabItem === '装备平台数据'){
        this.zbptData.countryValue = val
        this.countryValue1 = val
      }
      this.getList(this.checkTabItem)
    },
    selectChangePx(val){
      if(this.checkTabItem === '设施目标数据'){
        this.ssmbData.pxValue = val
        this.pxValue = val
      }else if(this.checkTabItem === '装备平台数据'){
        this.zbptData.pxValue = val
        this.pxValue1 = val
      }
      this.getList(this.checkTabItem)
    },
    chooseObj(val) {
      if(this.checkTabItem === '设施目标数据'){
        this.ssmbData.chooseText = val.chooseText
        this.ssmbData.checkIdList = val.chooseId
        this.chooseText = val.chooseText
        this.checkIdList = val.chooseId;
      }else if(this.checkTabItem === '装备平台数据'){
        this.zbptData.chooseText = val.chooseText
        this.zbptData.checkIdList = val.chooseId
        this.chooseText1 = val.chooseText
        this.checkIdList1 = val.chooseId;
      }
      this.getList(this.checkTabItem)
    },
    selectValue(val) {
      if(this.checkTabItem === '设施目标数据'){
        this.ssmbData.selectValueText = val
        this.selectValueText = val;
      }else if(this.checkTabItem === '装备平台数据'){
        this.zbptData.selectValueText = val
        this.selectValueText1 = val;
      }
    },
    currentChange(val) {
      if(this.checkTabItem === '设施目标数据'){
        this.ssmbData.currentPage = val
        this.currentPage = val;
      }else if(this.checkTabItem === '装备平台数据'){
        this.zbptData.currentPage = val
        this.currentPage1 = val;
      }
      this.getList(this.checkTabItem);
    },
    sizeChange(val) {
      if(this.checkTabItem === '设施目标数据'){
        this.ssmbData.sizePage = val
        this.sizePage = val;
      }else if(this.checkTabItem === '装备平台数据'){
        this.zbptData.sizePage = val
        this.sizePage1 = val;
      }
      this.getList(this.checkTabItem);
    },
    getTreeData(val) {
      getDataSet(this.http, this.baseUrl, 0, true, "107").then((res) => {
        if (res.data && res.data.code === 200 && res.data.result) {
          res.data.result.forEach((item) => {
            if (item.name === val) {
              getDataSet(this.http, this.baseUrl, item.id, true, "107").then(
                (res) => {
                  if (res.data && res.data.code === 200 && res.data.result) {
                    if(this.checkTabItem === '设施目标数据'){
                      this.treeData = res.data.result;
                      this.treeData.forEach((j) => {
                        j.open = false;
                        j.isCheck = false;
                        j.showCheckBox = true;
                        getDataSet(this.http, this.baseUrl, j.id, true, "107").then(
                          (r) => {
                            if (
                              r.data &&
                              r.data.code === 200 &&
                              r.data.result &&
                              r.data.result.length > 0
                            ) {
                              j.children = r.data.result;
                              j.children.forEach((w) => {
                                w.open = false;
                                w.isCheck = false;
                                w.showCheckBox = true;
                              });
                            }
                          }
                        );
                      });
                    }else if(this.checkTabItem === '装备平台数据'){
                      this.treeData1 = res.data.result;
                      this.treeData1.forEach((j) => {
                        j.open = false;
                        j.isCheck = false;
                        j.showCheckBox = true;
                        getDataSet(this.http, this.baseUrl, j.id, true, "107").then(
                          (r) => {
                            if (
                              r.data &&
                              r.data.code === 200 &&
                              r.data.result &&
                              r.data.result.length > 0
                            ) {
                              j.children = r.data.result;
                              j.children.forEach((w) => {
                                w.open = false;
                                w.isCheck = false;
                                w.showCheckBox = true;
                              });
                            }
                          }
                        );
                      });
                    }
                    
                  }
                }
              );
            }
          });
        }
      });
    },
    getList(val) {
      if(this.checkTabItem === '体系数据') return;
      let data = []
      if(this.checkTabItem === '设施目标数据'){
        let countryValue = [];
        this.countryOptions.forEach((item) => {
          if (this.countryValue.indexOf(item.label) !== -1) {
            countryValue.push(item.value);
          }
        });
        if (this.checkIdList.length === 0){
          this.checkIdList = ["2454461796916920320"];
          this.ssmbData.checkIdList = this.checkIdList
        }
        if (this.pxValue == "zdy") {
          this.pxValue = this.selectValueText;
        }
        data = {
          countries: countryValue,
          currentPage: this.currentPage,
          dataSetIds: this.checkIdList,
          pageSize: this.sizePage,
          customOrderParams: [
            {
              customCol: this.pxValue,
              customOrderMode: 1,
            },
          ],
        };
      }else if(this.checkTabItem === '装备平台数据'){
        let countryValue1 = [];
        this.countryOptions.forEach((item) => {
          if (this.countryValue1.indexOf(item.label) !== -1) {
            countryValue1.push(item.value);
          }
        });
        if (this.checkIdList.length === 0){
          this.checkIdList = ["4688827754232152064"];
          this.zbptData.checkIdList = this.checkIdList
        }
        if (this.pxValue1 == "zdy") {
          this.pxValue1 = this.selectValueText1;
        }
        data = {
          countries: countryValue1,
          currentPage: this.currentPage1,
          dataSetIds: this.checkIdList1,
          pageSize: this.sizePage1,
          customOrderParams: [
            {
              customCol: this.pxValue1,
              customOrderMode: 1,
            },
          ],
        };
      }
      zzsjGetDefaultList(this.http, this.baseUrl, data).then((res) => {
        if (res.data && res.data.code === 200 && res.data.result) {
          let data = res.data.result;
          data.forEach((item, index) => {
            item.index = index + 1;
            if (item.displayLevel === 1) {
              item.displayLevel = "一级";
            } else if (item.displayLevel === 2) {
              item.displayLevel = "二级";
            } else if (item.displayLevel === 3) {
              item.displayLevel = "三级";
            } else if (item.displayLevel === 4) {
              item.displayLevel = "四级";
            }
            item.isCheck = false
            let getCountry = this.countryOptions.find(
              (r) => r.value == item.country
            );
            if (getCountry) {
              item.country = getCountry.label;
            }
          });
          if(this.checkTabItem === '设施目标数据'){
            this.desserts = data;
            this.selectList = [
              {
                text: "自定数据项",
                value: 0,
              },
            ];
            if (data[0] && data[0].featureField) {
              data[0].featureField.forEach((j) => {
                this.selectList.push({
                  text: j.fieldAlias,
                  value: j.fieldName,
                });
              });
            }
            if (res.data.page) {
              this.total = res.data.page.total;
              this.sizePage = res.data.page.pageSize;
              this.currentPage = res.data.page.page;
            }
          }else if(this.checkTabItem === '装备平台数据'){
            this.desserts1 = data;
            this.selectList1 = [
              {
                text: "自定数据项",
                value: 0,
              },
            ];
            if (data[0] && data[0].featureField) {
              data[0].featureField.forEach((j) => {
                this.selectList1.push({
                  text: j.fieldAlias,
                  value: j.fieldName,
                });
              });
            }
            if (res.data.page) {
              this.total1 = res.data.page.total;
              this.sizePage1 = res.data.page.pageSize;
              this.currentPage1 = res.data.page.page;
            }
          }
        }
      });
    },
    addTo(){
      let newTabelCheckedList = []
      if(this.checkTabItem === '设施目标数据'){
        newTabelCheckedList = this.tabelCheckedList
      }else if(this.checkTabItem === '装备平台数据'){
        newTabelCheckedList = this.tabelCheckedList1
      }
      newTabelCheckedList.forEach((item,index) => {
        addOrUpdataSetupData(this.http, this.baseUrl,{
          subsystemId: this.txgcId,
          movable: this.checkTabItem === '装备平台数据' ? true : false,
          dataId: item,
          importance: 1,
        }).then(res => {
          if (res.data && res.data.code === 200){
            if(newTabelCheckedList.length - 1 === index){
              this.$message.success("添加成功！")
            }
          }
        })
      })
    },
    clearPlot() {
      this.tableHeadObj.isCheck = false
      this.desserts.forEach((item) => {
        item.isCheck = false;
      });
      for(let k in mapPlotListObj["ssmb"]){
        mapPlotListObj["ssmb"][k].remove();
        delete mapPlotListObj["ssmb"][k];
      }
    },
    clearPlot1() {
      this.tableHeadObj1.isCheck = false
      this.desserts1.forEach((item) => {
        item.isCheck = false;
      });
    },
    nowStyleDataObj(val){
      this.nowStylesDataObj = val
      if(mapPlotListObj["txsj"] && Object.keys(mapPlotListObj["txsj"]).length > 0 && Object.keys(val).length > 0){
        // this.changeMapPlot(val,mapPlotListObj["txsj"])
        // qtPluginsManager.changePlotIdList = [...qtPluginsManager.changePlotIdList,...Object.keys(mapPlotListObj["txsj"])]
        // qtPluginsManager.changePlotIdList = [...new Set(qtPluginsManager.changePlotIdList)]
        qtPluginsManager.changePlotIdList = Object.keys(mapSDK._objectMap)
        Object.keys(mapPlotListObj["txsj"]).forEach(item => {
          qtPluginsManager.changePlotStyleSet[item] = val
        })
      }
    },
    changePlotFromZoom(){
      if(mapPlotListObj["txsj"] && Object.keys(mapPlotListObj["txsj"]).length > 0){
        // this.changeMapPlot(this.nowStylesDataObj,mapPlotListObj["txsj"])
        // qtPluginsManager.changePlotIdList = [...qtPluginsManager.changePlotIdList,...Object.keys(mapPlotListObj["txsj"])]
        // qtPluginsManager.changePlotIdList = [...new Set(qtPluginsManager.changePlotIdList)]
        qtPluginsManager.changePlotIdList = Object.keys(mapSDK._objectMap)
        Object.keys(mapPlotListObj["txsj"]).forEach(item => {
          qtPluginsManager.changePlotStyleSet[item] = this.nowStylesDataObj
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
  },
  watch: {
    dataDetail(val) {
      if (val) {
        this.copyDataDetail = JSON.parse(JSON.stringify(val));
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.qtTxcjSystemsManagementDetail {
  padding: 40px 30px 50px 40px;
  background: rgba(243, 243, 243);
  // border: 1px solid red;
  display: flex;
  flex-direction: column;
  overflow-y: hidden;
  height: 100%;
  box-sizing: border-box;
  .qtTxcjSystemsManagementDetail_control {
    display: flex;
    flex-wrap: wrap;
    line-height: 30px;
    .fourty {
      width: 45%;
    }
    .sixty {
      width: calc(55% - 20px);
      margin-right: 20px;
    }
    .tenty {
      width: 100%;
    }
    .control_list {
      display: flex;
      flex-direction: row;
      margin-bottom: 10px;
      label {
        width: 80px;
      }
      .formOptionItem_desc {
        height: 60px;
        line-height: 30px;
      }
      .formOptionItem {
        flex: 1;
      }
    }
  }
  .qtColorDeleteBtn {
    width: 20px;
    height: 20px;
    user-select: none;
    cursor: pointer;
  }
  .qtColorDeleteBtn_small {
    position: absolute;
    top: -5px;
    right: 0;
    width: 10px;
    height: 10px;
  }
  .qtTxcjSystemsManagementDetail_title {
    display: flex;
    flex-direction: row;
    align-items: center;
    font-size: 24px;
    padding: 10px 0;
    margin-bottom: 20px;
    .qtColorDeleteBtn {
      display: flex;
      margin-left: 10px;
    }
  }
  .qtTxcjSystemsManagementDetail_tab {
    // border: 2px solid greenyellow;
    margin-top: 15px;
    display: flex;
    font-size: 16px;
    font-weight: 600;
    border-bottom: 0.5px solid #999;
    height: 44px;
    line-height: 44px;
    .qtTxcjSystemsManagementDetail_tab_li {
      padding: 0 20px;
      margin-right: 5px;
      color: rgb(181, 181, 181);
      cursor: pointer;
      user-select: none;
      position: relative;
    }
    .qtTxcjSystemsManagementDetail_tab_li_active {
      color: rgb(13, 93, 164);
      border-bottom: 2px solid rgb(13, 93, 164);
    }
  }
  .qtTxcjSystemsManagementDetail_content {
    flex: 1;
    overflow: hidden;
    // border: 2px solid gold;
  }
  .treeRightMenu {
    position: fixed;
    background: #fff;
    border: solid 1px #7f7f7f;
    padding: 10px;
    z-index: 11;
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
      .treeRightMenuRightPop {
        position: absolute;
        right: -172px;
        margin-top: -10px;
        width: 150px;
        background: #fff;
        border: solid 1px #7f7f7f;
        padding: 10px;
        .treeRightMenuRightPopLi {
          width: 100%;
          height: 25px;
          line-height: 25px;
          text-align: center;
          &:hover {
            background: #ffe699;
          }
        }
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
}
</style>