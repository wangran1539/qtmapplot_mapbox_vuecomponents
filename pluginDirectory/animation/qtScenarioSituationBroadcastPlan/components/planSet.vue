<template>
  <qtDialogWrapper class="planSet" dialogTitle="计划">
    <div class="planContainer">
      <div class="formItem">
        <label class="formItemLabel">计划名称</label>
        <qtTextInput class="forItemInput" v-model="plan.name" />
      </div>
    </div>
    <div class="planSetFooter">
      <div class="planSetBtn" @click="addPlan">确定</div>
      <div class="planSetBtn" @click="close()">取消</div>
    </div>
  </qtDialogWrapper>
</template>

<script>
import svgConfig from "@p/svgConfig";
import { addEditScenarioPlan } from '@p/js/qtSituationBroadcast'
export default {
  components: {},
  props: ["http", "baseUrl"],
  data() {
    return {
      svgConfig,
      plan: {
        name: null,
      },
    };
  },
  methods: {
    close() {
     this.$parent.dialogVisible = 'none'
    },
    addPlan() {
      addEditScenarioPlan(this.http, this.baseUrl, this.plan).then(res => {
        if (res.data.code===200) {
          this.$message.success("添加计划成功!")
          this.$parent.dialogVisible = 'none'
         if(res.data.result) this.$parent.openPlan(res.data.result)
        } else {
          console.error(res)
        }
      }).catch(res => {
        console.error(res)
      })
    }
    }
};
</script>

<style lang="scss" scoped>
.planSet {
  width: 400px;
  .planContainer {
    padding: 20px 20px 0 20px;
    background: #f3f3f3;
    display: flex;
    flex-direction: column;
    grid-gap: 10px;
    .formItem {
      display: grid;
      grid-template-columns: auto 1fr;
      grid-gap: 10px;
      height: 30px;
      align-items: center;
      .forItemInput{
        height: 100%;
      }
      label {
        width: 66px;
      }
    }
  }
  .planSetFooter {
    display: flex;
    justify-content: center;
    grid-gap: 30px;
    margin: 20px 0;
    .planSetBtn {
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