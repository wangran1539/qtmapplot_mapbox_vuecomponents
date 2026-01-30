<template>
  <div class="qtTxcjSystemData">
    <div class="qtTxcjSystemData_control">
      <div class="qt-button" @click="addSystem">新建子系统</div>
      <div class="qt-button" @click="checkTabList('设施目标数据')">
        从设施目标新增
      </div>
      <!-- <div class="qt-button" @click="checkTabList('力量部署数据')">
        从力量部署新增
      </div> -->
      <div class="qt-button" @click="checkTabList('装备平台数据')">
        从装备平台新增
      </div>
    </div>
    <div class="qtTxcjSystemData_table">
      <qtTable
        class="qtTable"
        :tableHeadObj="tableHeadObj"
        :desserts="desserts"
        @nodeCheckObj="nodeCheckObj"
        @changPosition="changPosition"
        :isShowCheck="true"
        @handleTr="handleTr"
        :closePagination="true"
        :includesSelect="true"
        :tableChooseList="tableChooseList"
        @contextmenu="contextmenu"
      />
    </div>
    <div class="qtTxcjSystemData_cjys" v-if="false">
      <div class="smallMode_head">战场设施层级样式</div>
      <div class="sjlb_box">
        <div class="sjlb_box_left">
          <div class="control_list">
            <label>层级分类</label>
            <qtSelect
              v-model="defaultZoom"
              :selectList="options"
              @change="selectChange"
              class="qtSelect"
            >
            </qtSelect>
            <!-- <qtTextInput class="formOptionItem" :value="chooseText" /> -->
          </div>
          <div class="control_list">
            <label>重要程度：</label>
            <div class="formOptionItem">
              <tsbhRadio
                label="要害"
                v-model="defaultLevel"
                :radioKey="'4'"
                class="control_list_radio"
              />
              <tsbhRadio
                label="关键"
                v-model="defaultLevel"
                :radioKey="'3'"
                class="control_list_radio"
              />
              <tsbhRadio
                label="重要"
                v-model="defaultLevel"
                :radioKey="'2'"
                class="control_list_radio"
              />
              <tsbhRadio
                label="一般"
                v-model="defaultLevel"
                :radioKey="'1'"
                class="control_list_radio"
              />
            </div>
          </div>
        </div>
        <div class="sjlb_box_right">
          <qtZzsjHierarchicalStyle
            v-if="isShow"
            :headShow="true"
            :xsszShow="true"
            :styleData="styleData"
            :http="http" 
            :baseUrl="baseUrl"
            :oldStyleDataObj="nowStyleDataObj"
            @styleDataObj="styleDataObj"
            :changeDefaultZoom="changeDefaultZoom"
            :changeDefaultLevel="changeDefaultLevel"
          />
        </div>
      </div>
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
    <qtPublicPopup
      class="actionPopup"
      v-if="popupFlag"
      :baseUrl="baseUrl"
      :http="http"
      :defaultConfig="defaultConfig"
      :defaultData="defaultData"
      @close="popupFlag = false"
      @submitData="addDataSetName"
    />
  </div>
</template>

<script>
import { createTsChildrenSetup, getTxListData ,addOrUpdataSetupData , deleteSetupData} from "@p/http/qtTxcj.js";
import { getLevelList } from "../http/qtMapLevelManage";
import {createTsSetup} from "@p/http/qtTxcj.js"
import pluginsManager from '@p/js/manager'
export default {
  name: "qtTxcjSystemData",
  props: ["baseUrl", "http", "dataDetail", "txgcId","txgcData","countryOptions"],
  data() {
    return {
      defaultZoom: "5705b1eff238e79707b8e340301b363d",
      defaultLevel: "1",
      popupFlag: false,
      tableHeadObj: {
        id: "表头",
        isCheck: false,
        tableHeadList: [
          {
            text: "序号",
            code: "index",
          },
          {
            text: "名称",
            code: "name",
          },
          {
            text: "国家/地区",
            code: "country",
          },
          {
            text: "重要程度",
            code: "importance",
          },
          {
            text: "定位",
            code: "position",
          },
          {
            text: "配置",
            code: "configuration",
          },
        ],
      },
      treeRightMenu: { top: 100, left: 100, index: [], listIndex: 0 },
      treeRightMenuList:[
        [
          { name: "重要程度" },
          { name: "要害节点" },
          { name: "关键节点" },
          { name: "重要节点" },
          { name: "一般节点" },
          { type: "Dashline" },
          {
            name: "移入子系统 >",
            children: [
            ],
          },
          { type: "Dashline" },
          { name: "删除" },
        ],
      ],
      tableChooseList: [],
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
        // },
      ],
      activeChooseList: [],
      activeChooseObjList: [],
      chooseText: "",
      desserts: [],
      tabelCheckedList: [],
      txgcDataList:[],
      isShowTreeRightMenu:false,
      oldStyleDataObj:{},
      nowStyleDataObj:{},
      options:[],
      isShow:false,
    };
  },
  created() {
    pluginsManager.add(this)
    this.getLevelList()
  },
  mounted() {
    this.changeTxgc();
  },
  watch: {
    txgcId(val) {
      this.changeTxgc();
    },
    defaultZoom(val){
      this.changeDefaultZoom = val
    },
    defaultLevel(val){
      this.changeDefaultLevel = val
    }
  },
  methods: {
    closeMenu() {
      this.isShowTreeRightMenu = false;
    },
    openMenu() {
      this.isShowTreeRightMenu = true;
    },
    selectChange(val) {
    },
    getLevelList() {
      getLevelList(this.http, this.baseUrl).then((res) => {
        if (res.data && res.data.code == "200" && res.data.result) {
          res.data.result.forEach((item,index) => {
            if(index === 0){
              this.defaultZoom = item.id
            }
            this.options.push({
              value: item.id,
              label: item.name,
              startValue: item.startValue,
              endValue: item.endValue
            })
          })
        }
      });
    },
    changeTxgc() {
      getTxListData(this.http, this.baseUrl, this.txgcId).then((res) => {
        if (res.data && res.data.code === 200 && res.data.result) {
          let newTreeData = []
          newTreeData = res.data.result;
          newTreeData.forEach((item,index) => {
            item.index = index + 1;
            if (item.importance === "1") {
              item.importance = "一般节点";
            } else if (item.importance === "2") {
              item.importance = "重要节点";
            } else if (item.importance === "3") {
              item.importance = "关键节点";
            } else if (item.importance === "4") {
              item.importance = "要害节点";
            }
            let getCountry = this.countryOptions.find(
              (r) => r.value == item.country
            );
            if (getCountry) {
              item.country = getCountry.label;
            }
            item.isCheck = false
          })
          if(this.dataDetail.displayConfiguration){
            this.oldStyleDataObj = JSON.parse(this.dataDetail.displayConfiguration);
            this.nowStyleDataObj = JSON.parse(this.dataDetail.displayConfiguration);
            this.$emit("nowStyleDataObj",this.nowStyleDataObj)
            this.isShow = true
          }else{
            this.oldStyleDataObj = {}
            this.nowStyleDataObj = {}
            this.$emit("nowStyleDataObj",this.nowStyleDataObj)
            this.isShow = true
          }
          this.desserts = newTreeData
        }
      });
    },
    addSystem() {
      this.defaultConfig = {
        title: "新建子系统",
        type: "name",
        options: [
          {
            name: "子系统名称",
            type: "textInput",
            key: "name",
          },
        ],
      };
      this.popupFlag = true;
    },
    addDataSetName(val) {
      createTsChildrenSetup(this.http, this.baseUrl, {
        name: val.name,
        setupId: this.dataDetail.id,
      }).then((res) => {
        if (res.data && res.data.code === 200 && res.data.result) {
          this.$emit("createSystem");
        }
      });
    },
    checkTabList(type) {
      this.$emit("checkTabList", type);
    },
    contextmenu(val) {
      let childrenList = []
      if(this.txgcData && this.txgcData.length > 0){
        this.txgcData.forEach(i => {
          childrenList.push({
            name:i.label
          })
          this.txgcDataList.push(i.label)
        })
        this.treeRightMenuList[0][6].children = childrenList
      }
      this.treeRightMenu.listIndex = 0;
      this.treeRightMenu.item = val.item;
      this.treeRightMenu.index = val.index;
      this.treeRightMenu.top = val.e.clientY;
      this.treeRightMenu.left = val.e.clientX;
      this.$refs.treeRightMenuHideInput.focus();
      this.activeChooseObjList = [];
      this.desserts.forEach((j) => {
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
      this.tableChooseObjList = [];
      this.desserts.forEach((k) => {
        if (this.tableChooseList.indexOf(k.id) !== -1) {
          this.tableChooseObjList.push(k);
        } else if (k.id === val.item.id) {
          this.tableChooseObjList.push(k);
        }
      });
    },
    nodeCheckObj(val) {
      this.tabelCheckedList = [];
      if (val.id !== this.tableHeadObj.id) {
        let changeAllCheck = true;
        this.desserts.forEach((item) => {
          if (item.id === val.id) {
            item.isCheck = val.isCheck;
          }
          if (item.isCheck === false) {
            changeAllCheck = false;
          } else {
            this.tabelCheckedList.push(item.id);
          }
        });
        this.$emit("tableChange", {
          id: val.id,
          dataId: val.dataId,
          isCheck: val.isCheck,
          type: "txsj",
        });
        this.tableHeadObj.isCheck = changeAllCheck;
      } else {
        this.desserts.forEach((item) => {
          item.isCheck = val.isCheck;
          if (item.isCheck === true) {
            this.tabelCheckedList.push(item.id);
          }
          this.$emit("tableChange", {
            id: item.id,
            dataId: item.dataId,
            isCheck: item.isCheck,
            type: "txsj",
          });
        });
      }
    },
    handleTr(val) {
      if (this.isMoreChoose) {
      } else {
        this.tableChooseList = [];
      }
      if (val.id === this.tableHeadObj.id) {
      } else {
        this.tableChooseList.push(val.id);
      }
    },
    treeRightMenuItemClick(item) {
      if (this.treeRightMenu.listIndex === 0) {
        switch (item.name) {
          case "要害节点":
            this.tableChooseObjList[0].importance = "要害节点"
            this.editTxData()
            break;
          case "关键节点":
            this.tableChooseObjList[0].importance = "关键节点"
            this.editTxData()
            break;
          case "重要节点":
            this.tableChooseObjList[0].importance = "重要节点"
            this.editTxData()
            break;
          case "一般节点":
            this.tableChooseObjList[0].importance = "一般节点"
            this.editTxData()
            break;
          case "删除":
            deleteSetupData(this.http, this.baseUrl,{id:this.tableChooseObjList[0].id}).then(res => {
              if (res.data && res.data.code === 200){
                this.$message.success("删除成功！")
                this.changeTxgc()
                if(qtPluginsManager.refs.qtPlotManageTree) qtPluginsManager.refs.qtPlotManageTree.refreshTreeData(undefined,[3000]);
              }
            })
            break;
        }
        if(this.txgcDataList.indexOf(item.name) !== -1){
          this.tableChooseObjList[0].subsystemId = this.txgcData[this.txgcDataList.indexOf(item.name)].value
          this.editTxData()
        }
      }
    },
    changPosition(val){
      let data = {
        dataId: val.dataId,
        importance: val.importance,
        id:val.id,
        subsystemId: val.subsystemId,
        movable: val.movable,
        position: JSON.stringify(val.position)
      }
      if (val.importance === "一般节点") {
        data.importance = "1";
      } else if (val.importance === "重要节点") {
        data.importance = "2";
      } else if (val.importance === "关键节点") {
        data.importance = "3";
      } else if (val.importance === "要害节点") {
        data.importance = "4";
      }
      let getCountry = this.countryOptions.find(
        (r) => r.lebel == data.country
      );
      if (getCountry) {
        data.country = getCountry.value;
      }
      addOrUpdataSetupData(this.http, this.baseUrl, data).then(res => {
        if (res.data && res.data.code === 200){
          this.$message.success("选点成功！")
          this.changeTxgc()
        }
      })
    },
    editTxData(){
      let data = {
        dataId: this.tableChooseObjList[0].dataId,
        importance: this.tableChooseObjList[0].importance,
        id:this.tableChooseObjList[0].id,
        subsystemId: this.tableChooseObjList[0].subsystemId,
        movable: this.tableChooseObjList[0].movable
      }
      if (this.tableChooseObjList[0].importance === "一般节点") {
        data.importance = "1";
      } else if (this.tableChooseObjList[0].importance === "重要节点") {
        data.importance = "2";
      } else if (this.tableChooseObjList[0].importance === "关键节点") {
        data.importance = "3";
      } else if (this.tableChooseObjList[0].importance === "要害节点") {
        data.importance = "4";
      }
      let getCountry = this.countryOptions.find(
        (r) => r.lebel == data.country
      );
      if (getCountry) {
        data.country = getCountry.value;
      }
      addOrUpdataSetupData(this.http, this.baseUrl, data).then(res => {
        if (res.data && res.data.code === 200){
          this.$message.success("修改成功！")
          this.changeTxgc()
        }
      })
    },
    clearPlot(){
      this.$emit("clearTxPlot", {
        type: "txsj",
      });
    },
    styleDataObj(val){
      this.oldStyleDataObj = JSON.parse(JSON.stringify(val))
      this.nowStyleDataObj = val
      this.$emit("nowStyleDataObj",this.nowStyleDataObj)
      let item = {
        id:this.dataDetail.id,
        displayConfiguration:JSON.stringify(val)
      }
      createTsSetup(this.http, this.baseUrl, item)
        .then((res) => {
          if (res.data && res.data.code === 200) {
            this.$message.success("修改成功!");
            this.$emit('changeTreeData')
          }
        })
      // this.changeMapPlot(val,mapPlotListObj[this.countryValue])
      // editDataSet(this.http, this.baseUrl, this.zcssId, {
      //   "id":this.zcssId,
      //   "additionalInfo":JSON.stringify(val),
      // }).then((res) => {
      //     if (res.data && res.data.code === 200) {
      //       this.$message.success("修改成功!");
      //     }
      //   });
    },
  },
  beforeDestroy(){
    pluginsManager.remove(this)
    this.clearPlot()
  },
};
</script>

<style lang="scss" scoped>
.actionPopup {
  position: fixed;
  top: 110px;
  left: 1150px;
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
.qtTxcjSystemData {
  padding-top: 20px;
  background: rgba(243, 243, 243);
  display: flex;
  flex-direction: column;
  overflow-y: hidden;
  height: 100%;
  box-sizing: border-box;
  .qtTxcjSystemData_table {
    flex: 1;
    overflow: hidden;
    // border: 1px solid red;
    margin-top: 20px;
  }
  .qtTxcjSystemData_cjys {
    .smallMode_head {
      color: #3074b0;
      font-weight: bold;
      margin-top: 20px;
    }
    .sjlb_box {
      width: 100%;
      display: flex;
      flex: 1;
      flex-direction: row;
      // align-items: center;
      padding: 10px 0 0px 20px;
      box-sizing: border-box;
      overflow: hidden;
      .sjlb_box_left {
        width: 40%;
        padding-right: 10px;
        border-right: 2px solid #dcdcdc;
        .control_list {
          display: flex;
          line-height: 30px;
          flex-direction: row;
          margin-bottom: 10px;
          label {
            width: 80px;
          }
          .qtSelect {
            height: 30px;
            flex: 1;
          }
          .formOptionItem {
            flex: 1;
            display: flex;
            flex-wrap: wrap;
            .control_list_radio {
              width: 50%;
              margin-bottom: 10px;
            }
          }
        }
      }
      .sjlb_box_right {
        width: 60%;
        padding-left: 10px;
      }
    }
  }
  .qtTxcjSystemData_control {
    display: flex;
    flex-direction: row;
    .qt-button {
      width: 25%;
      margin-left: 5px;
    }
    .qt-button:first-child {
      margin-left: 0;
      margin-right: 10px;
      padding: 0 6px;
    }
  }
}
</style>