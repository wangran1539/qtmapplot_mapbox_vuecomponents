<template>
  <qtDialogWrapper
    class="qtPublicPopup"
    :dialogTitle="defaultConfig.title"
    @close="close"
  >
    <div class="qtPublicPopupContainer">
      <div v-for="(item, index) in defaultConfig.options" :key="index">
        <div
          class="qtPublicPopupItem"
          v-if="
            item.type === 'numberInput' &&
            (!item.showCondition ||
              (item.showCondition && item.showCondition(defaultInfo)))
          "
        >
          <div class="qtPublicPopupItemLabel">
            {{ item.name }}
          </div>
          <div class="qtPublicPopupItemContent">
            <qtNumberInput
              class="qtPublicPopupItemInput"
              :step="0.1"
              :maxNum="
                item.relationKey
                  ? defaultInfo[item.relationKey] &&
                    item.max(defaultInfo[item.relationKey])
                    ? item.max(defaultInfo[item.relationKey])
                    : 1
                  : item.max
              "
              :minNum="
                item.relationKey
                  ? defaultInfo[item.relationKey] &&
                    item.min(defaultInfo[item.relationKey])
                    ? item.min(defaultInfo[item.relationKey])
                    : 0
                  : item.min
              "
              v-model="defaultInfo[item.key]"
            />
          </div>
        </div>
        <!-- 文本输入框 -->
        <div class="qtPublicPopupItem" v-if="item.type === 'textInput'">
          <div class="qtPublicPopupItemLabel">
            {{ item.name }}
          </div>
          <div class="qtPublicPopupItemContent">
            <qtTextInput
              class="qtPublicPopupItemInput"
              v-model="defaultInfo[item.key]"
            />
          </div>
        </div>
        <!-- 输入搜索框 -->
        <div class="qtPublicPopupItem" v-if="item.type === 'selectInput'">
          <div class="qtPublicPopupItemLabel">
            {{ item.name }}
          </div>
          <div class="qtPublicPopupItemContent">
            <qtSelectInput
              class="qtPublicPopupItemInput"
              v-model="defaultInfo[item.key]"
              :selectList="item.selectList"
            />
          </div>
        </div>
        <!-- textArea输入框 -->
        <div class="qtPublicPopupItem" v-if="item.type === 'textArea'">
          <div class="qtPublicPopupItemLabel">
            {{ item.name }}
          </div>
          <div class="qtPublicPopupItemContent">
            <tsbhTextArea
              class="tsbhTextArea"
              v-model="defaultInfo[item.key]"
            />
          </div>
        </div>
        <!-- 带checkbox的文本输入框 -->
        <div class="qtPublicPopupItem" v-if="item.type === 'checkTextInput'">
          <div class="qtPublicPopupItemLabel">
            <input type="checkbox" v-model="item.checked" />
            {{ item.name }}
          </div>
          <div class="qtPublicPopupItemContent">
            <qtTextInput
              class="qtPublicPopupItemInput"
              v-model="defaultInfo[item.key]"
            />
          </div>
        </div>
        <!-- 带checkbox的数字输入框 -->
        <div class="qtPublicPopupItem" v-if="item.type === 'checkNumberInput'">
          <div class="qtPublicPopupItemLabel">
            <input
              type="checkbox"
              v-if="item.relationControl"
              v-model="relationControl[item.relationControlKey]"
            />
            <input type="checkbox" v-else v-model="item.checked" />
            {{ item.name }}
          </div>
          <div class="qtPublicPopupItemContent">
            <span v-if="item.valueName" class="valueName">{{
              item.valueName
            }}</span>
            <qtNumberInput
              class="qtPublicPopupItemInput"
              :maxNum="item.max"
              :minNum="item.min"
              :step="0.1"
              v-model="defaultInfo[item.key]"
            />
          </div>
        </div>
        <!-- 选择框 -->
        <div
          class="qtPublicPopupItem"
          v-if="
            item.type === 'select' &&
            (!item.showCondition ||
              (item.showCondition && item.showCondition(defaultInfo)))
          "
        >
          <div class="qtPublicPopupItemLabel">
            {{ item.name }}
          </div>
          <div class="qtPublicPopupItemContent">
            <qtSelect
              v-model="defaultInfo[item.key]"
              class="qtPublicPopupItemSelect qtPublicPopupItemInput"
              :selectList="item.selectList"
            />
          </div>
        </div>

        <div
          class="qtPublicPopupItem"
          v-if="
            item.type === 'svgSelect' &&
            (!item.showCondition ||
              (item.showCondition && item.showCondition(defaultInfo)))
          "
        >
          <div class="qtPublicPopupItemLabel">
            {{ item.name }}
          </div>
          <div class="qtPublicPopupItemContent">
            <qtPlotSelect
              class="qtPublicPopupItemSelect qtPublicPopupItemInput"
              type="plotType"
              v-model="defaultInfo[item.key]"
              :http="http"
              :baseUrl="baseUrl"
            />
          </div>
        </div>
        <!-- 颜色输入框 -->
        <div class="qtPublicPopupItem" v-if="item.type === 'colorInput'">
          <div class="qtPublicPopupItemLabel">
            {{ item.name }}
          </div>
          <div class="qtPublicPopupItemContent">
            <qtColorEdit :http="http" :baseUrl="baseUrl"
              class="qtColorBox"
              v-model="defaultInfo[item.key]"
              :colorPicker="true"
            />
          </div>
        </div>
        <!--checkbox选择框  -->
        <div class="qtPublicPopupItem" v-if="item.type === 'singleCheckbox'">
          <div class="qtPublicPopupItemLabel"></div>
          <div class="qtPublicPopupItemContent">
            <input
              type="checkbox"
              :disabled="
                item.relationKey
                  ? item.disabled
                    ? item.disabled(defaultInfo[item.relationKey])
                    : false
                  : item.disabled
                  ? item.disabled
                  : false
              "
              v-model="defaultInfo[item.key]"
            />
            <span
              :class="{
                textEnable: true,
                textDisabled: item.relationKey
                  ? item.disabled
                    ? item.disabled(defaultInfo[item.relationKey])
                    : false
                  : item.disabled
                  ? item.disabled
                  : false,
              }"
              >{{ item.name }}</span
            >
          </div>
        </div>
        <!-- 按钮 -->
        <div
          class="qtPublicPopupItem"
          :class="{ colunmTwoLabel: item.name, colunmTwo: !item.name }"
          v-if="
            item.type === 'btns' &&
            (!item.showCondition ||
              (item.showCondition && item.showCondition(defaultInfo)))
          "
        >
          <div v-if="item.name" class="qtPublicPopupItemLabel">
            {{ item.name }}
          </div>
          <div
            class="btn"
            v-for="(ite, ind) in item.btnList"
            :key="ind"
            @click="btnClick(ite)"
            :style="{ background: ite.disabled ? '#ccc' : '#c4d6e4' }"
          >
            <span>{{ ite.name }}</span>
          </div>
        </div>
        <!-- 仅label -->
        <div
          class="qtPublicPopupItem"
          style="height: auto"
          v-if="item.type === 'onlyLabel'"
        >
          <div class="qtPublicPopupItemLabel">
            {{ item.name }}
          </div>
        </div>
      </div>
    </div>
    <div class="qtPublicPopupFooter">
      <div class="qtPublicPopupBtn" @click="submitData">确定</div>
      <div class="qtPublicPopupBtn" @click="closePopup">取消</div>
    </div>
  </qtDialogWrapper>
</template>

<script>
export default {
  props: ["http", "baseUrl", "defaultConfig", "defaultData"],
  name: "qtPublicPopup",
  data() {
    return {
      defaultInfo: {},
      relationControl: {
        positionChecked: false,
        angleChecked: false,
        scaleChecked: false,
      },
    };
  },
  created() {
    this.initDefaultInfo(this.defaultData);
  },
  mounted() {},
  methods: {
    initDefaultInfo(val) {
      if (val && val.id) {
        this.defaultInfo = val;
        for (let i = 0; i < this.defaultConfig.options.length; i++) {
          //默认值回显
          if (
            this.defaultConfig.options[i].defaultValue &&
            this.defaultInfo[this.defaultConfig.options[i].key] !== 0 &&
            this.defaultInfo[this.defaultConfig.options[i].key] !== false &&
            !this.defaultInfo[this.defaultConfig.options[i].key]
          ) {
            let value = this.defaultConfig.options[i].defaultValue;
            this.$set(
              this.defaultInfo,
              this.defaultConfig.options[i].key,
              value
            );
          }
          if (
            JSON.stringify(this.defaultConfig.options[i].defaultValue) === "[]"
          ) {
            this.defaultInfo[this.defaultConfig.options[i].key] = JSON.parse(
              this.defaultInfo[this.defaultConfig.options[i].key]
            )
              ? JSON.parse(this.defaultInfo[this.defaultConfig.options[i].key])
              : [];
          }
          if (
            this.defaultConfig.options[i].type === "checkNumberInput" ||
            this.defaultConfig.options[i].type === "checkTextInput"
          ) {
            if (this.defaultConfig.options[i].relationControl) {
              this.relationControl[
                this.defaultConfig.options[i].relationControlKey
              ] = this.defaultInfo[this.defaultConfig.options[i].key]
                ? true
                : false;
            } else {
              this.defaultConfig.options[i].checked = this.defaultInfo[
                this.defaultConfig.options[i].key
              ]
                ? true
                : false;
            }
          }
        }
      } else {
        for (let i = 0; i < this.defaultConfig.options.length; i++) {
          if (
            this.defaultConfig.options[i].defaultValue ||
            this.defaultConfig.options[i].defaultValue === false ||
            this.defaultConfig.options[i].defaultValue === 0
          ) {
            let value = this.defaultConfig.options[i].defaultValue;
            this.$set(
              this.defaultInfo,
              this.defaultConfig.options[i].key,
              value
            );
          }
          if (
            this.defaultConfig.options[i].defaultValue1 ||
            this.defaultConfig.options[i].defaultValue1 === false ||
            this.defaultConfig.options[i].defaultValue1 === 0
          ) {
            let value = this.defaultConfig.options[i].defaultValue1;
            this.$set(
              this.defaultInfo,
              this.defaultConfig.options[i].key1,
              value
            );
          }
          if (
            this.defaultConfig.options[i].list &&
            this.defaultConfig.options[i].list.length > 0
          ) {
            this.defaultConfig.options[i].list.forEach((item) => {
              if (
                item.defaultValue ||
                item.defaultValue === false ||
                item.defaultValue === 0
              ) {
                let value = item.defaultValue;
                this.$set(this.defaultInfo, item.key, value);
              }
            });
          }
        }
      }
    },
    btnClick(ite) {
      switch (ite.name) {
        case "": {
          break;
        }
      }
    },
    closePopup() {
      this.$emit("close");
    },
    close(val) {
      this.$emit("close");
    },
    submitData() {
      let returnData = JSON.parse(JSON.stringify(this.defaultInfo));
      for (let i = 0; i < this.defaultConfig.options.length; i++) {
        if (this.defaultConfig.options[i].type === "checkNumberInput") {
          if (!this.defaultConfig.options[i].relationControl) {
            if (
              !this.defaultConfig.options[i].checked &&
              this.defaultInfo[this.defaultConfig.options[i].key]
            ) {
              returnData[this.defaultConfig.options[i].key] = 0;
            }
          } else {
            if (
              !this.relationControl[
                this.defaultConfig.options[i].relationControlKey
              ] &&
              this.defaultInfo[this.defaultConfig.options[i].key]
            ) {
              returnData[this.defaultConfig.options[i].key] = 0;
            }
          }
        } else if (this.defaultConfig.options[i].type === "checkTextInput") {
          if (
            !this.defaultConfig.options[i].checked &&
            this.defaultInfo[this.defaultConfig.options[i].key]
          ) {
            returnData[this.defaultConfig.options[i].key] = "";
          }
        }
      }

      if (returnData.id) {
        this.$emit("editData", returnData);
      } else {
        this.$emit("submitData", returnData);
      }
      this.closePopup();
    },
  },
};
</script>

<style lang="scss" scoped>
.qtPublicPopup {
  width: 400px;
  .tsbhTextArea {
    width: 100%;
    font-size: unset;
    max-width: 100%;
    min-width: 100%;
    max-height: 260px;
    min-height: 160px;
  }
  .qtPublicPopupContainer {
    padding: 20px;
    padding-bottom: 0;
    .qtPublicPopupItem {
      display: flex;
      line-height: 30px;
      align-items: flex-start;
      margin-bottom: 10px;
      .qtPublicPopupItemLabel {
        width: 80px;
        text-align: right;
        padding-right: 10px;
      }
      .textEnable {
        padding-left: 6px;
      }
      .textDisabled {
        color: #ccc;
        display: flex;
        align-items: center;
        padding-left: 6px;
        cursor: no-drop;
      }

      .qtPublicPopupItemContent {
        height: 100%;
        flex: 1;
        display: flex;
        position: relative;
        overflow: hidden;
        ::v-deep .qtPublicPopupItemInput {
          flex: 1;
          // height: 100%;
          height: 30px;
          .timeContent {
            border-radius: 6px;
          }
        }
        .qtColorBox {
          width: 24%;
          height: 100%;
        }
        .valueName {
          margin-right: 10px;
        }

        .qtPublicPopupItemSelect {
          flex: 1;
        }
      }
      .btn {
        border: 1px solid #7f93b7;
        background: #c5d5e3;
        text-align: center;
        padding: 6px;
        cursor: pointer;
      }
    }
    .qtPublicPopupItem1 {
      height: auto;
      .qtPublicPopupItemContent {
        flex-direction: column;
        grid-gap: 10px;
        .qtPublicPopupItemSize {
          width: 100%;
          height: 30px;
          display: flex;
          .valueName1 {
            width: 40px;
          }
          .valueName1Disabled {
            color: #e8e8e8;
          }
        }
      }
    }
    .colunmTwo {
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-gap: 10px;
    }
    .colunmTwoLabel {
      display: grid;
      grid-template-columns: auto 1fr;
    }
  }
  .qtPublicPopupFooter {
    display: flex;
    justify-content: center;
    grid-gap: 30px;
    margin: 20px 0;
    .qtPublicPopupBtn {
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