<template>
  <div class="qtStyleLibraryMangerWrapper">
    <!-- <div class="qtStyleLibraryMangerTitle">
            导入/导出
        </div>
        <div class="qtStyleLibraryMangerContainer">
            <div class="qtStyleLibraryMangerBtns">
                <div class="qtStyleLibraryMangerBtn">
                    导入样式库
                </div>
                <div class="qtStyleLibraryMangerBtn">
                    导出样式库
                </div>
            </div>
        </div> -->
    <div class="qtStyleLibraryMangerTitle" v-if="form !=='qtPlotControlMenu'&& form !=='qtApplyAdmin' ">
      系统样式库
    </div>
    <div class="qtStyleLibraryMangerContainer qtStyleLibraryMangerListWrapper">
        <qtStyleLibraryMangerList 
            :form = form
            :http="http"
            :baseUrl="baseUrl"
            ref="qtStyleLibraryMangerList" 
        />
    </div>
    <qtStyleLibraryDialog
        class="qtStyleLibraryDialog" 
        ref="qtStyleLibraryDialog"
        :http="http"
        :baseUrl="baseUrl" 
    />
    <qtStyleLibraryDialog1 
        ref="qtStyleLibraryDialog1" 
        class="qtStyleLibraryDialog1"
        :http="http"
        :baseUrl="baseUrl" 
    />
  </div>
</template>

<script>
import qtStyleLibraryMangerList from './qtStyleLibraryMangerList.vue'
import qtStyleLibraryDialog from './qtStyleLibraryDialog.vue'
import qtStyleLibraryDialog1 from './qtStyleLibraryDialog1.vue'

export default {
  name: 'qtStyleLibraryManger',
  components: { qtStyleLibraryMangerList, qtStyleLibraryDialog, qtStyleLibraryDialog1 },
  props: ['http', 'baseUrl','form'],
  methods: {
    openDialog (param) {
      // this.$refs.qtStyleLibraryDialog.openDialog(param);
      this.$refs.qtStyleLibraryDialog1.openDialog();
    },
     editDialog (param) {
      // this.$refs.qtStyleLibraryDialog.editDialog(param);
      this.$refs.qtStyleLibraryDialog1.openDialog(param);
    },
  }
}
</script>

<style lang="scss" scoped>
.qtStyleLibraryMangerWrapper {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  .qtStyleLibraryMangerTitle {
    color: #0d5da4;
    font-weight: bold;
  }
    .qtStyleLibraryMangerDiaTitle {
        width: 100%;
        height: 30px;
        background-color: #003f76;
        font-size: 16px;
        color: #e3e3e3;
        display: flex;
        align-items: center;
        p {
            margin-left: 6px;
        }
    }
  .qtStyleLibraryMangerContainer {
    padding: 20px;
    padding-top: 10px;
    // padding-right: 10px;
    display: flex;
    flex-direction: column;
    .qtStyleLibraryMangerBtns {
      display: flex;
      justify-content: space-between;
      .qtStyleLibraryMangerBtn {
        width: 150px;
        height: 30px;
        display: flex;
        justify-content: center;
        align-items: center;
        border: 1px solid #575757;
        border-radius: 4px;
        background: #e6e6e6;
        cursor: pointer;
        user-select: none;
      }
    }
  }
  .qtStyleLibraryMangerListWrapper {
    flex: 1;
  }
  .qtStyleLibraryDialog{
    position: absolute;
    left: calc(100% + 10px);
  }
  .qtStyleLibraryDialog1{
    position: absolute;
    left: calc(100% + 10px);
  }
}
</style>