<template>
  <!-- <div class="colorPagePopup"> -->
  <qtDialogWrapper
    class="qtColorManageDialog"
    :dialogTitle="dialogTitle"
    :isShowClose="true"
    @close="closeScenarioManageDialog"
  >
    <div class="qtColorManageDialogContent">
      <div class="qtColorManageDialogItem">
        <label class="qtColorManageDialogItemlabel">方案名称</label>
        <qtTextInput
          class="qtColorManageDialogItemInput"
          v-model="inputValue"
          @change="changeName"
          :placeholder="`请输入名称`"
        />
      </div>
      <div
        class="qtColorManageDialogBtn qtColorManageDialogBtn_xjlc"
        @click="addColorPage"
      >
        新建立场
      </div>
      <div class="qtColorManageDialogBodyContainer">
        <standColorOption
          ref="standColorOption"
          :schemePositionValue="schemePositionValue"
          :http="http"
          :baseUrl="baseUrl"
          @changeList='changeList'
        />
      </div>
      <!-- <div class="qtColorManageDialogBtnContainer">
        <div class="qtColorManageDialogBtn" @click="addColorSave">保存</div>
        <div class="qtColorManageDialogBtn" @click="closeScenarioManageDialog">
          取消
        </div>
      </div> -->
    </div>
  </qtDialogWrapper>
  <!-- </div> -->
</template>

<script>
import standColorOption from "./standColorOption.vue";
export default {
  name: "colorPagePopup",
  components: {
    standColorOption,
  },
  props: {
    addColorData: {
      type: Object,
      default: () => {
        return {};
      },
    },
    schemePositionValue: {
      typeof: Object,
      default: () => {
        return {};
      },
    },
    http: {
      type: Function,
      default: () => {
        return function () {};
      },
    },
    baseUrl: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  created() {
    this.changeData(this.schemePositionValue);
  },
  data() {
    return {
      dialogTitle: "国家配色方案",
      inputValue: "",
    };
  },
  methods: {
    changeList(){
      this.$emit('changeList')
    },
    changeName() {
      if ((this.oldName && this.oldName !== this.inputValue) || !this.oldName) {
        this.oldName = JSON.parse(JSON.stringify(this.inputValue));
        this.$parent.editScheme({ name: this.inputValue });
        this.$emit('changeList')
      }
    },
    closeScenarioManageDialog() {
      this.$emit("close");
    },
    addColorSave() {},
    changeData(data) {
      if (data) {
        if (data.from && data.from.name) {
          this.inputValue = data.from.name;
        } else {
          this.inputValue = "";
        }
      } else {
        this.inputValue = "";
      }
    },
    addColorPage() {
      this.$refs.standColorOption.addSchemePosition();
    },
  },
  watch: {
    schemePositionValue: function (data) {
      // console.log(data);
      this.changeData(data);
    },
  },
};
</script>

<style lang="scss" scoped>
.qtColorManageDialog {
  width: 400px;
  .qtColorManageDialogBtn {
    text-align: center;
    padding: 6px 40px;
    cursor: pointer;
    background: #e6e6e6;
    user-select: none;
    border: 1px solid grey;
    border-radius: 8px;
  }
  .qtColorManageDialogBtn_xjlc {
    width: 30%;
    padding: 2px 20px;
    border-radius: 5px;
  }
  .qtColorManageDialogContent {
    padding: 20px;
    .qtColorManageDialogItem {
      display: flex;
      height: 30px;
      align-items: center;
      margin-bottom: 10px;
      .qtColorManageDialogItemlabel {
        width: 70px;
        // text-align: right;
        padding-right: 10px;
      }
      .qtColorManageDialogItemInput {
        height: 100%;
        flex: 1;
      }
    }
    .qtColorManageDialogBtnContainer {
      display: flex;
      justify-content: center;
      grid-gap: 30px;
      margin-top: 14px;
    }
    .qtPlotMapManagement,
    .qtScenarioManagement {
      height: 700px;
    }
  }
}
</style>