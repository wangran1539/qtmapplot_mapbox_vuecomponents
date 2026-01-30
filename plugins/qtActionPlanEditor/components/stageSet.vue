<template>
  <qtDialogWrapper class="stageSet" dialogTitle="阶段设置">
    <div class="stageContainer">
      <div class="formItem">
        <label class="formItemLabel">阶段名称</label>
        <qtTextInput v-model="stage.name" />
      </div>
      <div class="formItem">
        <label class="formItemLabel">选择视图</label>
        <qtSelect
          v-model="stage.viewId"
          :selectList="viewSelectList"
        />
      </div>
      <div class="formItem">
        <label class="formItemLabel">切换模式</label>
        <qtSelect
          v-model="stage.switchMode"
          :selectList="Enum.switchMoldeList"
        />
      </div>
      <div class="formItem">
        <label class="formItemLabel">切换时长</label>
        <tsbhTimeInput v-model="stage.switchTime" :pattern="`{h}:{i}:{s}`" />
      </div>
     
    </div>
     <div class="stageFooter">
        <div class="stageBtn" @click="submit">确定</div>
        <div class="stageBtn" @click="close()">取消</div>
      </div>
  </qtDialogWrapper>
</template>
<script>
import svgConfig from "@p/svgConfig";
import { getViewList } from "@p/js/qtSituationBroadcast";
import Enum from "@p/js/qtSimuationBroadcastEnum";
export default {
  props: ["chooseMapId", "http", "baseUrl", "stageData"],
  data() {
    return {
      Enum,
      svgConfig,
      stage: {
        name: null,
        viewId: null,
        switchMode: "0",
        switchTime: new Date(57600000),
        parentId: 0,
        infoId: this.chooseMapId,
        manageId: this.chooseMapId,
      },
      viewSelectList: [],
    };
  },
  created() {
    this.getViewList();
    this.initStage(this.stageData);
  },
  methods: {
    //获取视图列表
    getViewList() {
      this.viewSelectList = [];
      getViewList(this.http, this.baseUrl)
        .then((res) => {
          if (res.data && res.data.code===200 && res.data.result) {
            let result = res.data.result;
            for (let key in result) {
              if (result[key] && result[key].length>0) {
                result[key].forEach(item => {
                  item.label = item.name;
                  item.value = item.id;
                  this.viewSelectList.push(item);
                });
              }
            }
          }
          this.viewSelectList=[...this.viewSelectList]
        })
        .catch((res) => {
          console.error("获取视图列表失败");
        });
    },
    //编辑时初始化阶段数据
    initStage(val) {
      if (val && val.id) {
        this.stage = {
          id: val.id,
          infoId:val.infoId,
          name: val.name,
          viewId: val.viewId,
          switchMode: val.switchMode,
          switchTime: new Date(57600000 + Number(val.switchTime)),
        };
      }
    },
    submit() {
      let copyStage = JSON.parse(JSON.stringify(this.stage));
      if (this.stage.switchTime)
        copyStage.switchTime = this.stage.switchTime.getTime() - 57600000;
      this.$emit("submit", copyStage);
    },
    close() {
      this.$emit("close");
    },
  },
};
</script>

<style lang="scss" scoped>
.stageSet {
  width: 400px;
  .stageContainer {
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
      .timeContent {
        border-radius: 6px;
      }
    }
  }
  .stageFooter {
    display: flex;
    justify-content: center;
    grid-gap: 30px;
    margin: 20px 0;
    .stageBtn {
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