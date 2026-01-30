<template>
  <!-- 其他配置管理 -->
  <div class="smallMode">
    <div class="smallMode_head">其他配置管理</div>
    <div class="smallMode_body">
      <div class="button_box" style="border: 1px solid red">
        <div class="qt-button">国家/地区管理</div>
        <div class="qt-button">标号样式管理</div>
        <div class="qt-button" @click="openMapLevelManagePopup">地图层级管理</div>
      </div>
    </div>
  </div>
</template>
 
<script>
export default {
    props: ["http", "baseUrl"],
    data() {
        return {};
    },
    mounted() {},
    methods: {
        openMapLevelManagePopup(){
            this.$parent.$refs.popupRef.openMapLevelManagePopup()
        }
    },
};
</script>

<style lang="scss" scoped>

.smallMode {
  width: 100%;
  display: flex;
  flex-direction: column;
  margin-top: 20px;
  .smallMode_head {
    color: #3074b0;
    font-weight: bold;
  }
  .smallMode_body {
    width: 100%;
    padding: 10px 10px 0px 20px;
    box-sizing: border-box;
    flex: 1;
    .button_box {
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      .qt-button {
        width: 40%;
        margin-bottom: 10px;
      }
    }
  }
}
</style>