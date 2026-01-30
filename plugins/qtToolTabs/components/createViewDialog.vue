<template>
  <qtDialogWrapper class="viewSet" dialogTitle="创建视图" >
    <div class="viewContainer">
      <div class="formItem">
        <label class="formItemLabel">视图名称</label>
       <qtTextInput
          v-model="viewAddParam.name"
        />
      </div>
    </div>
     <div class="viewFooter">
        <div class="viewBtn" @click="createView">确定</div>
        <div class="viewBtn" @click="close()">取消</div>
      </div>
  </qtDialogWrapper>
</template>
<script>
import svgConfig from "@p/svgConfig";
import Enum from "@p/js/qtSimuationBroadcastEnum";

import {
  viewSaveOrUpdate,
} from "../../http/qtMapManage";
export default {
  props: [ "http", "baseUrl"],
  data() {
    return {
      Enum,
      svgConfig,
      viewAddParam:{
        name:"",
        type: "0",
      }
      
    };
  },
  created() {
  },
  methods: {
    createView() {
        let mapData = {
            center: [
            mapSDK._coreMap._mapboxMap.getCenter().lng,
            mapSDK._coreMap._mapboxMap.getCenter().lat,
            ],
            pitch: mapSDK._coreMap._mapboxMap.getPitch(),
            zoom: mapSDK._coreMap._mapboxMap.getZoom(),
            bearing: mapSDK._coreMap._mapboxMap.getBearing(),
        };
        this.viewAddParam.geoLocation=JSON.stringify(mapData);
        viewSaveOrUpdate(this.http, this.baseUrl, this.viewAddParam).then(
            (res) => {
                if(res.data.code===200){
                this.$message.success("添加成功!")
                this.$parent.createViewDialogVisible=false;
                }
            }
        );
    },
    close(){
        this.$parent.createViewDialogVisible=false;
    }
  },
};
</script>

<style lang="scss" scoped>
.viewSet {
  width: 400px;
  .viewContainer {
    padding: 20px 20px 0 20px;
    background: #f3f3f3;
    display: flex;
    flex-direction: column;
    grid-gap: 10px;
    ::v-deep .formItem {
      display: grid;
      grid-template-columns: auto 1fr;
      grid-gap: 10px;
      height: 30px;
      label {
        width: 66px;
      }
    }
  }
  .viewFooter {
    display: flex;
    justify-content: center;
    grid-gap: 30px;
    margin: 20px 0;
    .viewBtn {
      text-align: center;
      padding: 6px 36px;
      cursor: pointer;
      background: #e6e6e6;
      user-select: none;
      border: 1px solid grey;
      border-radius: 8px;
    }
  }
}
</style>