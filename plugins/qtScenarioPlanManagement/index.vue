<template>
  <div class="qtScenarioPlanManagement">
    <div class="qtScenarioPlanManagementWrapper" style="flex:1">
      <span class="qtScenarioPlanManagementHeader">态势场景管理</span>
      <div class="qtScenarioPlanManagementContent">
         <qtScenarioManagement :http="http" :baseUrl="baseUrl"/>
      </div>
    </div>
    <div class="qtScenarioPlanManagementWrapper" style="height:400px">
      <span class="qtScenarioPlanManagementHeader">场景联播计划管理</span>
      <div class="qtScenarioPlanManagementContent">
        <qtScenarioSituationBroadcastPlanManagement :http="http" :baseUrl="baseUrl"/>
      </div>
    </div>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
export default {
  name: "qtScenarioPlanManagement",
  components: {},
  props: ["http", "baseUrl"],
  data() {
    return {
      svgConfig,
    };
  },
  mounted() {},
  methods: {},
};
</script>

<style lang="scss" scoped>
.qtScenarioPlanManagement {
    height: 100%;
    display: flex;
    flex-direction: column;
  .qtScenarioPlanManagementWrapper {
    display: flex;
    flex-direction: column;
    .qtScenarioPlanManagementHeader {
      color: #3074b0;
      font-weight: bold;
      display: flex;
      align-items: center;
    }
    .qtScenarioPlanManagementContent {
      flex: 1;
      padding: 10px 10px 0 20px;
      display: flex;
      flex-direction: column;
    }
  }
}
</style>