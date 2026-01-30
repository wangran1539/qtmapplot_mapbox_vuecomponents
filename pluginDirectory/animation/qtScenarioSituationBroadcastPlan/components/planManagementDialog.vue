<template>
  <qtDialogWrapper class="qtPlanManagementDialog" dialogTitle="场景联播计划管理" :isShowClose="true" @close="close">
    <div class="qtPlanManagementDialogContent" >
        <qtScenarioSituationBroadcastPlanManagement class="qtScenarioSituationBroadcastPlanManagement" :http="http" :baseUrl="baseUrl" :btns="['open']" @openBroadcastPlan="openPlan"/>
    </div>
 </qtDialogWrapper>
</template>

<script>
export default {
  components: {},
  props: ["http", "baseUrl"],
  data() {
    return {
      plan: {
        name: null,
      },
    };
  },
  created(){
  },
  methods: {
    close() {
      this.$parent.dialogVisible = 'none'
    },
    openPlan(item){
      console.log(item);
      this.$emit("openBroadcastPlan",item)
      this.$parent.dialogVisible = "none";
    },
    }
};
</script>

<style lang="scss" scoped>
 .qtPlanManagementDialog{
     width: 400px;
     .qtPlanManagementDialogContent{
        padding: 20px;
        .qtScenarioSituationBroadcastPlanManagement{
            height: 700px;
        }
     }
   }
</style>