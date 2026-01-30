<template>
  <div class="qtZzsjFacilityDataInformation">
    <div class="head">
      <div class="head_list head_list_ssmc">
        <div class="head_list_ssmc_left">
          <label style="min-width: 33px;">名称</label>
          <div class="formOptionItem_ssmc" :title="nowChooseDataItem.name">{{ nowChooseDataItem.name }}</div>
        </div>
        <div class="head_list_ssmc_right">
          <!-- <div class="qt-button" style="width:200px;" v-if="nowChooseDataItem.type === 'DataSet'">覆盖本级下所有配置</div>
          <div class="qt-button" v-if="nowChooseDataItem.type === 'DataEntry'">使用本级/型配置</div> -->
          <div class="qt-button" v-if="nowChooseDataItem.type === 'DataEntry'" @click="copyTo">复制到···</div>
        <!-- <div class="qt-button">覆盖本级下所有配置</div> -->
        </div>
      </div>
    </div>
    <qtQuickPage :title="'标注信息'">
      <div class="head_list_ssmc_left_main">
        <div class="head_list_li">
          <label>显示等级</label>
          <qtSelect
            v-model="pxValue"
            :selectList="options"
            @change="selectChange"
            class="qtSelect"
          >
          </qtSelect>
        </div>
        <div class="head_list_li">
          <label>注记简称</label>
          <div class="formOptionItem_ssmc">
            <qtTextInput class="plotSearchInput" v-model="searchText" @keydownEnter="plotSearchInputBtnClick" @change="plotSearchInputBtnClick"/></div>
        </div>
      </div>
      <div class="head_list_ssmc_left_main_next">
        <div class="head_list_li">
          <label>象形标号</label>
          <div class="iconBox" v-if="this.mediaList !== null && this.mediaList && this.mediaList['1'] && this.mediaList['1'].icon">
            <div class="plotLibraryListItemPlotItem" v-html="eachSearchRes(this.mediaList['1'].icon)" @contextmenu.prevent="itemContextmenu($event,'plotListPopupFlag')"></div>
          </div>
          <div class="iconBox" v-else>
            <span class="btn add" @click="plotListPopupFlag = true">+</span>
          </div>
        </div>
        <div class="head_list_li">
          <label>三维简模</label>
          <div class="iconBox" v-if="this.mediaList !== null && this.mediaList && this.mediaList['2'] && this.mediaList['2'].icon">
            <img :src="baseUrl.modelFileServerUrl + this.mediaList['2'].icon" alt="" style="width: 100%;height: 100%;" @contextmenu.prevent="itemContextmenu($event,'swPlotListPopupFlag')">
          </div>
          <div class="iconBox" v-else>
            <span class="btn add" @click="swPlotListPopupFlag = true">+</span>
          </div>
        </div>
        <div class="head_list_li">
          <label>三维精模</label>
          <div class="iconBox" v-if="this.mediaList !== null && this.mediaList && this.mediaList['3'] && this.mediaList['3'].icon">
            <img :src="baseUrl.modelFileServerUrl + this.mediaList['3'].icon" alt="" style="width: 100%;height: 100%;" @contextmenu.prevent="itemContextmenu($event,'swjplotListPopupFlag')">
          </div>
          <div class="iconBox" v-else>
            <span class="btn add" @click="swjplotListPopupFlag = true">+</span>
          </div>
        </div>
      </div>
    </qtQuickPage>
    <div class="qtZzsjFacilityDataInformation_content">
      <div
        class="qtZzsjFacilityDataInformation_content_li"
        v-for="(item, index) in getRelationData"
        :key="index"
      >
        <div class="qtZzsjFacilityDataInformation_content_li_title">
          {{
            index === "1" ? "探测能力" : index === "2" ? "打击能力" : "搭载平台"
          }}
        </div>
        <div class="qtZzsjFacilityDataInformation_content_li_content">
          <qtTable2
            :tableColumn="tableColumn"
            :tableData="item"
            @deleteTr="deleteTr($event, index)"
            @addTr="addTr(index)"
          />
        </div>
      </div>
    </div>
    <qtFormPopup
      v-if="popupFlag"
      :http="http"
      :baseUrl="baseUrl"
      :title="popupTitle"
      :types="popupType"
      @nodeClick="nodeClick"
      @checkRadio="checkRadio"
      @confirm='confirm'
      @cancel='popupFlag = !popupFlag'
      :treeData="treeData"
      :countryValue="countryValue"
    />
    <qtPlotListPopup 
      v-if="plotListPopupFlag"
      :title="'象形标号'"
      :http="http"
      :baseUrl="baseUrl"
      @checkXxPLotIcon='checkXxPLotIcon'
      @cancel='plotListPopupFlag = !plotListPopupFlag'
    />
    <qtSwPlotListPop 
      v-if="swPlotListPopupFlag"
      :title="'三维简模'"
      :http="http"
      :baseUrl="baseUrl"
      @checkSwPLotIcon="checkSwPLotIcon"
      @cancel='swPlotListPopupFlag = !swPlotListPopupFlag'
    />
    <qtSwjPlotListPop 
      v-if="swjplotListPopupFlag"
      :title="'三维精模'"
      :http="http"
      :baseUrl="baseUrl"
      @checkSwjPLotIcon="checkSwjPLotIcon"
      @cancel='swjplotListPopupFlag = !swjplotListPopupFlag'
    />
    <qtZbptCopyList v-if="copyListPopupFlag"
      :title="'单装列表'"
      :http="http"
      :baseUrl="baseUrl"
      :countryValue="countryValue"
      :nowChooseDataItem="nowChooseDataItem"
      @copyToBro='copyToBro'
      @cancel='copyListPopupFlag = !copyListPopupFlag'/>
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
  </div>
  
</template>

<script>
import {
  getDataRelationship,
  getDataSet,
  deleteDataRelationship,
  editDataEntry,
  createDataRelationship,
  getDataMoreNews,
  addPLotIcon,
  deletePLotIcon,
  copyRelationAndMedia
} from "@p/http/qtZzsj.js";
export default {
  name: "qtZzsjEquipmentDataEdit",
  props: ["http", "baseUrl","nowChooseDataItem","countryValue","zcssId"],
  data() {
    return {
      value: "",
      infoFlag: true,
      levelOptions: [
        {
          value: 1,
          label: "一级",
        },
        {
          value: 2,
          label: "二级",
        },
        {
          value: 3,
          label: "三级",
        },
        {
          value: 4,
          label: "四级",
        },
      ],
      options: [
        {
          value: 1,
          label: "一级",
        },
        {
          value: 2,
          label: "二级",
        },
        {
          value: 3,
          label: "三级",
        },
        {
          value: 4,
          label: "四级",
        },
      ],
      pxValue: 1,
      getRelationData: {},
      tableColumn: [
        {
          name: "类型",
          prop: "type",
        },
        {
          name: "型号名称",
          prop: "name",
        },
        {
          name: "探测距离",
          prop: "tcjl",
        },
        {
          name: "探测角度",
          prop: "tcjd",
        },
        {
          name: "俯仰角度",
          prop: "fyjd",
        },
      ],
      popupFlag: false,
      plotListPopupFlag: false,
      swPlotListPopupFlag: false,
      swjplotListPopupFlag: false,
      copyListPopupFlag: false,
      popupTitle: "",
      popupType: [],
      checknLType:'',
      treeData:[],
      searchText: '',
      mediaList:{},
      // plotListData:[]
      isShowTreeRightMenu: false,
      treeRightMenu: { top: 100, left: 100, index: [], listIndex: 0 },
      treeRightMenuList: [
        [
          { name: "替换" },
          { name: "删除" },
        ],
      ],
      nowChooseIconType:''
    };
  },
  created() {
    this.pxValue = JSON.parse(JSON.stringify(this.nowChooseDataItem.displayLevel))
    this.getDataList(this.nowChooseDataItem);
    this.getItemNews();
  },
  mounted() {},
  methods: {
    getItemNews(){
      getDataMoreNews(this.http, this.baseUrl,[this.nowChooseDataItem.id]).then(res => {
        if(res.data && res.data.code === 200 && res.data.result){
          if(res.data.result[0].abbreviation){
            this.searchText = JSON.parse(JSON.stringify(res.data.result[0].abbreviation))
          }else{
            this.searchText = ''
          }
          this.mediaList = res.data.result[0].mediaList
        }
      })
    },
    nodeClick(val) {
    },
    checkRadio(val) {
      getDataSet(this.http, this.baseUrl, val.id, true ,undefined,true).then((res) => {
        if (res.data && res.data.code === 200 && res.data.result) {
          this.treeData = res.data.result || [];
        } else {
          this.treeData = [];
        }
      });
    },
    confirm(val){
      let data = {
        associationObjectId: val.id,
        dataSetId: this.zcssId,
        objectId: this.nowChooseDataItem.id,
        type: this.checknLType,
      };
      this.popupFlag = false
      createDataRelationship(this.http, this.baseUrl, [data]).then((res) => {
        if (res.data && res.data.code === 200) {
          this.$message.success("添加成功!");
          this.getDataList(this.nowChooseDataItem);
        }
      });
    },
    checkXxPLotIcon(val){
      if(!val.id) return;
      let data = {
        "dataEntryId": this.nowChooseDataItem.id,
        "sourceData":val.id,
        "type": 1,
        "version":1,
      };
      if(this.mediaList !== null && this.mediaList['1']){
        data.version = this.mediaList['1'].version + 1
      }
      this.plotListPopupFlag = false
      addPLotIcon(this.http, this.baseUrl, [data]).then(res => {
        if (res.data && res.data.code === 200) {
          if(this.mediaList !== null && this.mediaList['1']){
            this.$message.success("修改成功!");
          }else{
            this.$message.success("添加成功!");
          }
          this.getItemNews();
        }
      })
    },
    checkSwPLotIcon(val){
      if(!val.id) return;
      let data = {
        "dataEntryId": this.nowChooseDataItem.id,
        "sourceData":val.id,
        "type": 2,
        "version":1,
      };
      if(this.mediaList !== null && this.mediaList['2']){
        data.version = this.mediaList['2'].version + 1
      }
      this.swPlotListPopupFlag = false
      addPLotIcon(this.http, this.baseUrl, [data]).then(res => {
        if (res.data && res.data.code === 200) {
          if(this.mediaList !== null && this.mediaList['2']){
            this.$message.success("修改成功!");
          }else{
            this.$message.success("添加成功!");
          }
          this.getItemNews();
        }
      })
    },
    checkSwjPLotIcon(val){
      if(!val.id) return;
      let data = {
        "dataEntryId": this.nowChooseDataItem.id,
        "sourceData":val.id,
        "type": 3,
        "version":1,
      };
      if(this.mediaList !== null && this.mediaList['3']){
        data.version = this.mediaList['3'].version + 1
      }
      this.swjplotListPopupFlag = false
      addPLotIcon(this.http, this.baseUrl, [data]).then(res => {
        if (res.data && res.data.code === 200) {
          if(this.mediaList !== null && this.mediaList['3']){
            this.$message.success("修改成功!");
          }else{
            this.$message.success("添加成功!");
          }
          this.getItemNews();
        }
      })
    },
    toggle(item) {
      item.flag = !item.flag;
    },
    changeLevel(val) {
      let changeVal = 0;
      if (val === "一级") {
        changeVal = 1;
      } else if (val === "二级") {
        changeVal = 2;
      } else if (val === "三级") {
        changeVal = 3;
      } else if (val === "四级") {
        changeVal = 4;
      }
      return changeVal;
    },
    selectChange(val) {
      if(this.nowChooseDataItem.displayLevel === val) return;
      editDataEntry(this.http,this.baseUrl,[{
        "id": this.nowChooseDataItem.id,
        "displayLevel": this.pxValue
      }]).then(res => {
        if(res.data && res.data.code === 200){
          this.$message.success("修改成功！")
          this.$emit("upDataTree")
        }
      })
    },
    deleteTr(e, index) {
      let data = {
        associationObjectId: e.id,
        dataSetId: this.zcssId,
        objectId: this.nowChooseDataItem.id,
        type: index,
      };
      deleteDataRelationship(this.http, this.baseUrl, data).then((res) => {
        this.$message.success("删除成功!");
        this.getDataList(this.nowChooseDataItem);
      });
    },
    addTr(e) {
      this.checknLType = e
      if (e === "1") {
        this.popupTitle = "探测雷达";
        getDataSet(
          this.http,
          this.baseUrl,
          "4971973988617027584",
          true,
          this.countryValue
        ).then((res) => {
          if (
            res.data &&
            res.data.code === 200 &&
            res.data.result &&
            res.data.result.length > 0
          ) {
            this.treeData = res.data.result
            this.treeData.forEach((j) => {
              j.open = false;
              j.isCheck = false;
              j.showCheckBox = false;
            });
          }
        });
      } else if (e === "2") {
        this.popupTitle = "打击能力";
        getDataSet(
          this.http,
          this.baseUrl,
          "5044031582654955520",
          true,
          this.countryValue
        ).then((res) => {
          if (
            res.data &&
            res.data.code === 200 &&
            res.data.result &&
            res.data.result.length > 0
          ) {
            this.treeData = res.data.result
            this.treeData.forEach((j) => {
              j.open = false;
              j.isCheck = false;
              j.showCheckBox = false;
            });
          }
        });
      }else {
        this.popupTitle = "搭载平台";
        getDataSet(
          this.http,
          this.baseUrl,
          "4755801206503243776",
          true,
          this.countryValue
        ).then((res) => {
          if (
            res.data &&
            res.data.code === 200 &&
            res.data.result &&
            res.data.result.length > 0
          ) {
            this.treeData = res.data.result
            this.treeData.forEach((j) => {
              j.open = false;
              j.isCheck = false;
              j.showCheckBox = false;
            });
          }
        });
      }
      this.popupFlag = true;
    },
    getDataList(val) {
      if (val && val.id) {
        let data = {
          type: "DataEntry",
          relationshipType: [1, 2, 3],
          id: val.id,
        };
        getDataRelationship(this.http, this.baseUrl, val.id, data).then(
          (res) => {
            if (res.data && res.data.code === 200 && res.data.result) {
              this.getRelationData = res.data.result;
            }
          }
        );
      }
    },
    copyTo(){
      this.copyListPopupFlag = true
    },
    plotSearchInputBtnClick(val){
      this.searchText = val
      editDataEntry(this.http,this.baseUrl,[{
        "id": this.nowChooseDataItem.id,
        "abbreviation": this.searchText
      }]).then(res => {
        if(res.data && res.data.code === 200){
          this.$message.success("修改成功！")
        }
      })
    },
    eachSearchRes(item){
      let html = item.replace(/<color>/g, "red").replace(new RegExp("{text}", 'g'), "").replace(/<text-fill>/g, "#000000").replace(/<inner-lining-color>/g, "#00000000").replace(/<outer-lining-color>/g, "#00000000")
      var reg = new RegExp("(?<=stroke-width:).*?(?=<stroke-width>)", "g")
      var swArr = html.match(reg)
      if (swArr && swArr.length) {
      for (var i = 0; i < swArr.length; i++) {
          var sw = swArr[i].replace("*", "")
          html = html.replace(sw + "*<stroke-width>", Number(sw) * 1);
      }
      }
      return html
    },
    itemContextmenu(e,type){
      this.nowChooseIconType = type
      this.treeRightMenu.top = e.clientY;
      this.treeRightMenu.left = e.clientX;
      this.$refs.treeRightMenuHideInput.focus();
    },
    treeRightMenuItemClick(item){
      switch (item.name) {
        case "替换":
          if(this.nowChooseIconType === 'plotListPopupFlag'){
            this.plotListPopupFlag = true
          }else if(this.nowChooseIconType === 'swPlotListPopupFlag'){
            this.swPlotListPopupFlag = true
          }else if(this.nowChooseIconType === 'swjplotListPopupFlag'){
            this.swjplotListPopupFlag = true
          }
          break;
        case "删除":
          if(this.nowChooseIconType === 'plotListPopupFlag'){
            deletePLotIcon(this.http,this.baseUrl,this.mediaList['1'].id).then(res => {
              if(res.data && res.data.code === 200){
                this.$message.success("删除成功！")
                this.getItemNews();
              }
            })
          }else if(this.nowChooseIconType === 'swPlotListPopupFlag'){
            deletePLotIcon(this.http,this.baseUrl,this.mediaList['2'].id).then(res => {
              if(res.data && res.data.code === 200){
                this.$message.success("删除成功！")
                this.getItemNews();
              }
            })
          }else if(this.nowChooseIconType === 'swjplotListPopupFlag'){
            deletePLotIcon(this.http,this.baseUrl,this.mediaList['3'].id).then(res => {
              if(res.data && res.data.code === 200){
                this.$message.success("删除成功！")
                this.getItemNews();
              }
            })
          }
          break;
      }
    },
    closeMenu() {
      this.isShowTreeRightMenu = false;
    },
    openMenu() {
      this.isShowTreeRightMenu = true;
    },
    copyToBro(val){
      copyRelationAndMedia(this.http,this.baseUrl,this.nowChooseDataItem.id,val).then(res => {
        if(res.data && res.data.code === 200){
          this.$message.success("复制成功！")
          this.copyListPopupFlag = false
        }
      })
    }
  },
  watch: {
    nowChooseDataItem: {
      handler(val) {
        this.getDataList(this.nowChooseDataItem);
        this.getItemNews();
        this.pxValue = JSON.parse(JSON.stringify(this.nowChooseDataItem.displayLevel))
      },
    },
  },
};
</script>

<style lang="scss" scoped>
.qtZzsjFacilityDataInformation {
  display: flex;
  width: 100%;
  height: calc(100%);
  box-sizing: border-box;
  // border: 1px solid red;
  padding-bottom: 50px;
  flex-direction: column;
  .qtSelectBtn {
    box-sizing: unset;
    width: 8px;
    height: 8px;
    border-top: 1px solid #000;
    border-left: 1px solid #000;
    transition: all 0.4s;
    cursor: pointer;
    user-select: none;
    margin-right: 10px;
  }
  .qtZzsjFacilityDataInformation_content_li_list_box {
    padding-left: 30px;
    padding-right: 10px;
    .qtZzsjFacilityDataInformation_content_li_list {
      width: 100%;
      display: flex;
      flex-direction: row;
      margin-bottom: 8px;
      justify-content: space-between;
      height: 36px;
      align-items: center;
      margin: 10px 0;
      // border: 1px solid red;
      .formOptionItem_ssmc {
        flex: 1;
        height: 36px;
        margin-left: 5px;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      label {
        width: 120px;
      }
    }
  }
  .head {
    margin: 20px 0 10px 0;
    width: 100%;
    .head_list {
      display: flex;
      flex-direction: row;
      margin-bottom: 8px;
      justify-content: space-between;
      .head_list_label {
        width: 91px;
        margin-right: 0;
      }
      .head_list_li {
        display: flex;
        flex-direction: row;
        width: 33%;
        overflow-x: hidden;
        justify-content: space-between;
      }
      label {
        display: flex;
        align-items: center;
        margin: 0 5px 0 15px;
      }
      .formOptionItem {
        width: 70px;
        flex: 1;
      }
      .formOptionItem,
      .formOptionItem_ssmc {
        height: 36px;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      .formOptionItem_ssmc {
        width: auto;
        min-width: 200px;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
    }
    .head_list_ssmc {
      justify-content: space-between;
      .head_list_ssmc_left{
        display: flex;
        max-width: 55%;
        .head_list_li {
          display: flex;
          flex-direction: row;
          width: 33%;
          overflow-x: hidden;
          justify-content: space-between;
        }
      }
      .head_list_ssmc_right{
        display: flex;
        justify-content: space-between;
        .qt-button {
          width: auto;
          margin-left: 10px;
        }
      }
    }
  }
  .formOptionItem,
  .formOptionItem_ssmc {
    height: 36px;
    line-height: 36px;
    border: 1px solid #8e8e8e;
    border-radius: 6px;
    padding-left: 8px;
    font-size: unset;
    outline: none;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  ::-webkit-scrollbar {
    width: 6px;
    height: 10px;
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
  .head_list_ssmc_left_main{
    display: flex;
    justify-content: space-between;
    width: 100%;
    .head_list_li {
      display: flex;
      flex-direction: row;
      width: 45%;
      overflow-x: hidden;
      justify-content: space-between;
      align-items: center;
      .qtSelect{
        width: 70%;
        height: 100%;
      }
      .formOptionItem_ssmc{
        width: 67%;
        height: 36px;
        line-height: 36px;
        border: none;
        background: none;
        border-radius: 6px;
        padding-left: 0;
        font-size: unset;
        outline: none;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        .plotSearchInput{
          flex: 1;
          height: 100%;
        }
      }
    }
  }
  .head_list_ssmc_left_main_next{
    display: flex;
    justify-content: space-between;
    width: 100%;
    padding: 10px 0;
    .head_list_li{
      display: flex;
      flex-direction: row;
      width: 27%;
      overflow-x: hidden;
      justify-content: space-between;
      align-items: center;
      .iconBox{
        width: 75px;
        height: 75px;
        border: 1px solid #8e8e8e;
        background: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        ::v-deep div {
          width: 100%;
          height: 100%;
          svg {
              width: 100%;
              height: 100%;
          }
        }
        .btn {
          width: 12px;
          height: 12px;
          border: 1px solid;
          border-radius: 50%;
          text-align: center;
          line-height: 10px;
          display: inline-block;
          cursor: pointer;
        }
        .delete {
          border-color: #C81414;
          color: #C81414;
        }

        .add {
          border-color: #284977;
          color: #284977;
        }
      }
    }
  }
  .qtZzsjFacilityDataInformation_content {
    .qtZzsjFacilityDataInformation_content_li {
      .qtZzsjFacilityDataInformation_content_li_title {
        display: flex;
        flex-direction: row;
        color: #0d5da4;
        font-weight: 600;
        align-items: center;
        margin: 5px 0;
        user-select: none;
        cursor: pointer;
      }
      .qtZzsjFacilityDataInformation_content_li_content {
        padding: 0 0 0 15px;
        // border: 1px solid red;
        max-height: 233px;
        overflow-y: auto;
      }
    }
  }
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
</style>