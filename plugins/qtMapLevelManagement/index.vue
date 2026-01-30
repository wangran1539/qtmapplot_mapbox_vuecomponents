<template>
  <div>
    <div class="smallMode mapData">
      <div class="smallMode_head">地图层级管理</div>
      <div class="smallMode_body">
        <div class="btn" @click="openPopup">地图层级管理</div>
      </div>
    </div>
    <qtDialogWrapper class="dialog" :dialogTitle="title" v-if="visible">
      <levelPppup
        :levelList="levelList"
        @confirm="confirm"
        @cancel="cancel"
      ></levelPppup>
    </qtDialogWrapper>
    <!-- <levelPppup
      v-if="visible"
      :levelList="levelList"
      :title="popupTitle"
      @confirm="confirm"
      @cancel="cancel"
    ></levelPppup> -->
  </div>
</template>

<script>
import levelPppup from "./levelPppup.vue";
import { getLevelList, submitLevelList } from "../http/qtMapLevelManage";

export default {
  name: "qtLevelManagement",
  data() {
    return {
      visible: false,
      title: "地图层级管理",
      levelList: [
        {
          name: "全球视野层级",
          startValue: 0,
          endValue: 5.6,
        },
        {
          name: "国家周边层级",
          startValue: 5.6,
          endValue: 8.9,
        },
        {
          name: "重要方向层级",
          startValue: 8.9,
          endValue: 12.7,
        },
        {
          name: "局部区域层级",
          startValue: 12.7,
          endValue: 18,
        },
      ],
    };
  },
  props: ["popupTitle", "http", "baseUrl"],
  components: {
    levelPppup,
  },
  mounted() {},
  methods: {
    confirm(value) {
      this.submitLevelList(value);
    },
    cancel() {
      this.visible = false;
    },
    openPopup() {
      this.getLevelList();
      // this.visible = true;
    },
    getLevelList() {
      getLevelList(this.http, this.baseUrl).then((res) => {
        if (res.data.code == "200") {
          this.levelList = res.data.result;
          this.visible = true;
        }
      });
    },
    submitLevelList(params) {
      submitLevelList(this.http, this.baseUrl, params).then((res) => {
        if (res.data.code == "200") {
          this.$emit("confirm", res.data.data);
          this.visible = false;
        }
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.smallMode {
  //   width: 400px;
  width: 100%;
  display: flex;
  flex-direction: column;
  // margin-top: 20px;
  // flex: 1;
  .smallMode_head {
    color: #3074b0;
    font-weight: 700;
  }
  .smallMode_body {
    width: 100%;
    padding: 10px 10px 0px 20px;
    box-sizing: border-box;
    flex: 1;
    display: flex;
    justify-content: center;
    margin-top: 8px;
    .btn {
      display: flex;
      align-items: center;
      border: 1px solid #000;
      border-radius: 6px;
      padding: 8px 30px;
      cursor: pointer;
      user-select: none;
      background: #f3f3f3;
    }
  }
}
.dialog {
  width: 315px;
  border: 1px solid #0d5da4;
  position: fixed;
  left: 636px;
  top: 10%;
  // height: 400px;
  // max-height: 314px;
}
</style>
