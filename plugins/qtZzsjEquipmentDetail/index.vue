<template>
  <div class="qtZzsjBattlefieldFacilitiesDetail">
    <div class="zzsjBattlefieldFacilitiesDetail_title">
      装备平台
      <div
        class="qtColorDeleteBtn"
        @click="qtZzsjBattlefieldFacilitiesDetailOpen()"
        v-html="svgConfig.qtColorDeleteBtn"
      ></div>
    </div>
    <div class="zzsjBattlefieldFacilitiesDetail_tab">
      <div
        :class="{
          zzsjBattlefieldFacilitiesDetail_tab_li: true,
          zzsjBattlefieldFacilitiesDetail_tab_li_active: item === checkTabItem,
        }"
        v-for="(item, index) in tabDataList"
        :key="index"
        @click="checkTabClick(item)"
      >
        {{ item }}
        <div
          v-if="item === '设施数据信息' || item === '设施关联数据'"
          class="qtColorDeleteBtn qtColorDeleteBtn_small"
          @click="closeTab(item)"
          v-html="svgConfig.qtColorDeleteBtn"
        ></div>
      </div>
    </div>
    <div class="zzsjBattlefieldFacilitiesDetail_content">
      <qtZzsjEquipmentDataEdit
        :baseUrl="baseUrl"
        :http="http"
        v-if="checkTabItem === '关联数据配置'"
        :nowChooseDataItem="nowChooseDataItem"
        :countryOptions="countryOptions"
        :countryValue="countryValue"
        @tableChange="tableChange"
        @clearPlot="clearPlot"
        @openPopup="openPopup"
        @checkTabTo="addTabLabel"
        @updataListNum="updataListNum"
        @upDataTree="upDataTree"
        :zcssId="zcssId"
        :creatDataOptions='creatDataOptions'
      />
      <qtZzsjEquipmentData
        :baseUrl="baseUrl"
        :http="http"
        v-if="checkTabItem === '基础数据'"
        :nowChooseDataItem="nowChooseDataItem"
        :countryOptions="countryOptions"
        @tableChange="tableChange"
        @clearPlot="clearPlot"
        :zcssId="zcssId"
        @openPopup="openPopup"
        @updataListNum="updataListNum"
        @checkTabTo="addTabLabel"
        :creatDataOptions='creatDataOptions'
      />
    </div>

    <qtPublicPopup
      class="actionPopup"
      v-if="dialogVisible"
      :baseUrl="baseUrl"
      :http="http"
      :defaultConfig="actionConfig"
      @close="dialogVisible = !dialogVisible"
      @submitData="addDataSetName"
      @editData="editDataSetName"
    />
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import { getDataSet } from "@p/http/qtZzsj.js";
export default {
  name: "qtZzsjEquipmentDetail",
  props: ["countryOptions", "http", "baseUrl", "nowChooseDataItem","zcssId","countryValue"],
  data() {
    return {
      svgConfig,
      tabDataList: ["关联数据配置", "基础数据"],
      checkTabItem: "关联数据配置",
      sssjxxData: {},
      ssglsjData: {},
      dialogVisible: false,
      creatDataOptions:undefined
    };
  },
  created() {
  },
  mounted() {},
  methods: {
    addDataSetName(val) {
      this.creatDataOptions = val
    },
    editDataSetName(val) {
      this.creatDataOptions = val
    },
    openPopup(val) {
      this.actionConfig = val;
      this.dialogVisible = true;
    },
    closeTab(item) {
      this.tabDataList = this.tabDataList.filter((r) => r !== item);
      if (!this.tabDataList.includes(this.checkTabItem)) {
        this.checkTabItem = this.tabDataList[this.tabDataList.length - 1];
      }
    },
    clearPlot() {
      this.$emit("clearPlot");
    },
    checkTabClick(item) {
      this.checkTabItem = item;
    },
    qtZzsjBattlefieldFacilitiesDetailOpen(falg) {
      this.$emit("qtZzsjBattlefieldFacilitiesDetailOpen", falg);
    },
    tableChange(val) {
      this.$emit("tableChange", val);
    },
    addTabLabel(type, data) {
      if (type) {
        if (!this.tabDataList.includes(type)) {
          this.tabDataList.push(type);
        }
        this.checkTabItem = type;
        if (type === "设施数据信息") {
          this.sssjxxData = data;
        }else if (type === "设施关联数据") {
          this.ssglsjData = data;
        }
      }
    },
    changePlotLevel(val) {
      this.$emit("changePlotLevel", val);
    },
    updataListNum(val){
      this.$emit('updataListNum',val)
    },
    upDataTree(){
      this.$emit('upDataTree')
    }
  },
};
</script>

<style lang="scss" scoped>
.actionPopup {
  position: fixed;
  top: 220px;
  left: 1190px;
}
.qtZzsjBattlefieldFacilitiesDetail {
  // width: 100%;
  padding: 20px;
  background: rgba(243, 243, 243);
  // border: 1px solid red;
  display: flex;
  flex-direction: column;
  overflow-y: hidden;
  height: 100%;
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
  .zzsjBattlefieldFacilitiesDetail_title {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    font-size: 24px;
    padding: 10px 0;
    border-bottom: 1px solid #808080;
    margin-bottom: 20px;
  }
  .zzsjBattlefieldFacilitiesDetail_tab {
    margin-top: 15px;
    display: flex;
    font-size: 16px;
    font-weight: 600;
    border-bottom: 0.5px solid #999;
    height: 44px;
    line-height: 44px;
    .zzsjBattlefieldFacilitiesDetail_tab_li {
      padding: 0 20px;
      margin-right: 5px;
      color: rgb(181, 181, 181);
      cursor: pointer;
      user-select: none;
      position: relative;
    }
    .zzsjBattlefieldFacilitiesDetail_tab_li_active {
      color: rgb(13, 93, 164);
      border-bottom: 2px solid rgb(13, 93, 164);
    }
  }
  .zzsjBattlefieldFacilitiesDetail_content {
    flex: 1;
    overflow: hidden;
  }
}
</style>