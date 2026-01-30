<template>
  <div class="qtZzsjFacilityRelatedData">
    <div class="head">
      <div class="head_list">
        <label>设施名称</label>
        <qtTextInput class="formOptionItem" :value="infoData.name" />
      </div>
    </div>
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
      :baseUrl="baseUrl"
      :http="http"
      :title="popupTitle"
      :types="popupType"
      @nodeClick="nodeClick"
      @checkRadio="checkRadio"
      @confirm='confirm'
      @cancel='popupFlag = !popupFlag'
      :treeData="treeData"
      :countryValue="countryValue"
    />
  </div>
</template>

<script>
import {
  getDataRelationship,
  getDataSet,
  deleteDataRelationship,
  getDataEntryMap,
  createDataRelationship
} from "@p/http/qtZzsj.js";
export default {
  name: "qtZzsjFacilityRelatedData",
  props: ["http", "baseUrl", "infoData", "zcssId","countryValue"],
  data() {
    return {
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
      popupTitle: "",
      popupType: [],
      checknLType:'',
      treeData:[]
    };
  },
  created() {
    this.getDataList(this.infoData);
  },
  mounted() {},
  methods: {
    nodeClick(val) {
    },
    deleteTr(e, index) {
      let data = {
        associationObjectId: e.id,
        dataSetId: this.zcssId,
        objectId: this.infoData.id,
        type: index,
      };
      deleteDataRelationship(this.http, this.baseUrl, data).then((res) => {
        this.$message.success("删除成功!");
        this.getDataList(this.infoData);
      });
    },
    addTr(e) {
      this.checknLType = e
      // getDataSet(
      //   this.http,
      //   this.baseUrl,
      //   "2449958197289549824",
      //   true,
      //   "107"
      // ).then((res) => {
      //   if (
      //     res.data &&
      //     res.data.code === 200 &&
      //     res.data.result &&
      //     res.data.result.length > 0
      //   ) {
      //     this.popupType = []
      //     res.data.result.forEach((j) => {
      //       this.popupType.push({
      //         ...j,
      //         label: j.name,
      //         value: j.id,
      //       });
      //     });
      //   }
      // });

      if (e === "1") {
        this.popupTitle = "探测雷达";
        getDataSet(
          this.http,
          this.baseUrl,
          "2449958197289549824",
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
          "2598576984992776192",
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
          "2603080584620146688",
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
        objectId: this.infoData.id,
        type: this.checknLType,
      };
      this.popupFlag = false
      createDataRelationship(this.http, this.baseUrl, [data]).then((res) => {
        if (res.data && res.data.code === 200) {
          this.$message.success("添加成功!");
          this.getDataList(this.infoData);
        }
      });
    }
  },
  watch: {
    infoData: {
      deep: true,
      handler(val) {
        if (val && val.id) {
          this.getDataList(val);
        }
      },
    },
  },
};
</script>

<style lang="scss" scoped>
.qtZzsjFacilityRelatedData {
  display: flex;
  width: 100%;
  height: 100%;
  flex-direction: column;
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
  .head {
    margin: 20px 0 10px 0;
    width: 100%;
    .head_list {
      display: flex;
      flex-direction: row;
      margin-bottom: 8px;
      justify-content: flex-start;
      label {
        display: flex;
        align-items: center;
        margin: 0 5px 0 15px;
      }
      .formOptionItem {
        width: 55%;
        height: 36px;
      }
    }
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
}
</style>