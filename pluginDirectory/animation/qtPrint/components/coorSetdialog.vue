<template>
  <qtDialogWrapper class="qtPrintplanSet" dialogTitle="输出图幅范围">
    <div class="qtPrintplanContainer">
      <div class="qtPrintformItem">
        左上角:
        <qtTextInput class="qtPrintforItemInput" placeholder="左下角经纬度，逗号分隔" v-model="coorText.leftB"/>
      </div>
      <div class="qtPrintformItem">
        右下角:
        <qtTextInput class="qtPrintforItemInput" placeholder="右上角经纬度，逗号分隔" v-model="coorText.rightT"/>
      </div>
    </div>
    <div class="qtPrintplanSetFooter">
      <div class="qtPrintplanSetBtn" @click="cancel">确定</div>
      <div class="qtPrintplanSetBtn" @click="close">取消</div>
    </div>
  </qtDialogWrapper>
</template>

<script>
export default {
  props: [],
  data() {
    return {
      coorText: {
        leftB:"",
        rightT:""
      },
    };
  },
  methods: {
    close(){
      this.$emit("closeCoorSetDialog")
    },
    cancel(){
      this.$emit("closeCoorSetDialog",this.coorText)
    }
  },
};
</script>

<style lang="scss" scoped>
.qtPrintplanSet {
  width: 320px;
  position: fixed;
  left: 500px;
  top: 100px;
  .qtPrintplanContainer {
    padding: 20px 20px 0 20px;
    background: #f3f3f3;
    display: flex;
    flex-direction: column;
    grid-gap: 10px;
    .qtPrintformItem {
      display: flex;
      height: 30px;
      line-height: 30px;
      align-items: center;
      label {
        width: 66px;
      }
      .qtPrintforItemInput{
        height: 100%;
        margin: 8px;
      }
    }
  }
  .qtPrintplanSetFooter {
    display: flex;
    justify-content: center;
    grid-gap: 30px;
    margin: 20px 0;
    .qtPrintplanSetBtn {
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
