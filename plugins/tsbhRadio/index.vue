<template>
  <div class="tsbhRadio">
    <!-- 启用开始 -->
    <div class="tsbhRadioInput"
         v-if="!disable"
         @click="radioClick">
      <div class="tsbhRadioInputSelect"
           v-show="value === radioKey">
      </div>
    </div>
    <div class="tsbhRadioLabel"
         @click="radioClick"
         v-if="label && !disable">
      {{ label }}
    </div>
    <!-- 启用结束 -->
    <!-- 禁用开始 -->
    <div class="tsbhRadioInputDisable"
         v-if="disable">
    </div>
    <div class="tsbhRadioLabelDisable"
         v-if="label && disable">
      {{ label }}
    </div>
    <!-- 禁用结束 -->
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {
  name: 'tsbhRadio',
  props: ['label', 'value', 'radioKey', 'disable'],
  model: {
    prop: "value",
    event: "change",
  },
  data () {
    return {
      svgConfig,
    }
  },
  methods: {
    // 点击事件
    radioClick () {
      this.$emit('change', this.radioKey)
    }
  }
}
</script>

<style lang="scss" scoped>
.tsbhRadio {
  display: flex;
  align-items: center;
  .tsbhRadioInputDisable {
    display: flex;
    width: 16px;
    height: 16px;
    border: solid 2px #d7d7d7;
    box-sizing: border-box;
    position: relative;
    cursor: not-allowed;
    user-select: none;
    border-radius: 50%;
    flex-shrink: 0;
  }
  .tsbhRadioInput {
    display: flex;
    width: 16px;
    height: 16px;
    border: solid 2px #000;
    box-sizing: border-box;
    position: relative;
    cursor: pointer;
    user-select: none;
    border-radius: 50%;
    flex-shrink: 0;
    .tsbhRadioInputSelect {
      display: flex;
      position: absolute;
      width: 6px;
      height: 6px;
      background: #000;
      border-radius: 50%;
      top: 50%;
      left: 50%;
      transform: translateX(-50%) translateY(-50%);
      flex-shrink: 0;
    }
  }
  .tsbhRadioLabel {
    font-size: 15px;
    padding-left: 6px;
    cursor: pointer;
    user-select: none;
    white-space: nowrap;
  }
  .tsbhRadioLabelDisable {
    color: #d7d7d7;
    font-size: 15px;
    padding-left: 6px;
    cursor: not-allowed;
    user-select: none;
    white-space: nowrap;
  }
}
</style>