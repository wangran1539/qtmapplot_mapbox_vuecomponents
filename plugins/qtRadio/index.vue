<template>
  <div :class="{ 'qtRadio': true, 'qtMiniRadio': size === 'mini' }">
    <!-- 启用开始 -->
    <div class="qtRadioInput" v-if="!disable" @click="radioClick">
      <div class="qtRadioInputSelect" v-show="value === radioKey"></div>
    </div>
    <div class="qtRadioLabel" @click="radioClick" v-if="label && !disable">
      {{ label }}
    </div>
    <!-- 启用结束 -->
    <!-- 禁用开始 -->
    <div class="qtRadioInputDisable" v-if="disable"></div>
    <div class="qtRadioLabelDisable" v-if="label && disable">
      {{ label }}
    </div>
    <!-- 禁用结束 -->
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";

export default {
  name: "qtRadio",
  props: ["label", "value", "radioKey", "disable", "size"],
  model: {
    prop: "value",
    event: "change",
  },
  data() {
    return {
      svgConfig,
    };
  },
  methods: {
    // 点击事件
    radioClick() {
      this.$emit("change", this.radioKey);
    },
  },
};
</script>

<style lang="scss" scoped>
.qtRadio {
  display: flex;
  align-items: center;
  .qtRadioInputDisable {
    display: flex;
    width: 16px;
    height: 16px;
    border: solid 1px #d7d7d7;
    box-sizing: border-box;
    position: relative;
    cursor: not-allowed;
    user-select: none;
    border-radius: 50%;
    flex-shrink: 0;
  }
  .qtRadioInput {
    display: flex;
    width: 16px;
    height: 16px;
    border: solid 1px #000;
    box-sizing: border-box;
    position: relative;
    cursor: pointer;
    user-select: none;
    border-radius: 50%;
    flex-shrink: 0;
    .qtRadioInputSelect {
      display: flex;
      position: absolute;
      width: 8px;
      height: 8px;
      background: #000;
      border-radius: 50%;
      top: 50%;
      left: 50%;
      transform: translateX(-50%) translateY(-50%);
      flex-shrink: 0;
    }
  }
  .qtRadioLabel {
    padding-left: 6px;
    cursor: pointer;
    user-select: none;
    white-space: nowrap;
  }
  .qtRadioLabelDisable {
    color: #d7d7d7;
    padding-left: 6px;
    cursor: not-allowed;
    user-select: none;
    white-space: nowrap;
  }
}
.qtMiniRadio {
  .qtRadioInputDisable {
    width: 12px;
    height: 12px;
  }
  .qtRadioInput {
    width: 12px;
    height: 12px;
    .qtRadioInputSelect {
      width: 6px;
      height: 6px;
    }
  }
  .qtRadioLabel {
    font-size: 12px;
  }
  .qtRadioLabelDisable {
    font-size: 12px;
  }
}
</style>