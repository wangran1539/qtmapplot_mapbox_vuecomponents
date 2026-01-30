<template>
  <div class="qtThreeStatueCheckBox"
       :class="{qtMiniCheckBox:size==='mini',qtDisableCheckBox:isDisabled}"
       @click="checkChange">
    <div :class="`qtThreeStatueCheckBoxInput checkBoxSize${size}`">
      <div class="qtThreeStatueCheckBoxInputSelect"
           v-show="value">
        <span v-html="isDisabled?svgConfig.checkTrueDisable: svgConfig.checkTrue"></span>
      </div>
       <div v-show="isThreeStatu && !value" class="circle"></div>
    </div>
    <div class="qtThreeStatueCheckBoxLabel"
        :class="{'qtThreeStatueCheckBoxDisableLabel':isDisabled}"
         v-if="label">
      {{ label }}
    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {//复选框1
  name: 'qtThreeStatueCheckBox',
  props: ['label', 'value', 'size','disabled','isThreeStatu'],
  // size:mini
  model: {
    prop: "value",
    event: "change",
  },
  data () {
    return {
      svgConfig,
      isCheck: true,
      isDisabled: false,
    }
  },
  created () {
    this.refreshDisabledStatus()
  },
  watch: {
    disabled () {
      this.refreshDisabledStatus()
    }
  },
  methods: {
    checkChange () {
      if(this.isDisabled)return
      this.$emit('change', !this.value)
    },
    refreshDisabledStatus () {
      if (this.disabled === '') {
        this.isDisabled = true
      } else {
        this.isDisabled = Boolean(this.disabled)
      }
    },
  }

}
</script>

<style lang="scss" scoped>
.qtThreeStatueCheckBox {
  display: flex;
  height: 16px;
  align-items: center;
  cursor: pointer;
  user-select: none;
  .qtThreeStatueCheckBoxInput {
    width: 16px;
    height: 16px;
    border: solid 1px #000;
    box-sizing: border-box;
    position: relative;
    .qtThreeStatueCheckBoxInputSelect {
      position: absolute;
      top: -3px;
      left: 0;
      font-weight: bold;
      width: 18px;
      height: 18px;
    }
    .circle{
        width: 5px;
        height: 5px;
        border-radius: 5px;
        background: #000;
        position: absolute;
        top: 5px;
        left: 5px;
   
    }
  }
  .checkBoxSizemini {
    border-width: 1px;
    .qtThreeStatueCheckBoxInputSelect {
      top: -3px;
    }
  }
  .qtThreeStatueCheckBoxLabel {
    margin-left: 6px;
    white-space: nowrap;
  }
}
.qtMiniCheckBox{
   .qtThreeStatueCheckBoxInput {
    width: 12px;
    height: 12px;
    .qtThreeStatueCheckBoxInputSelect {
      font-size: 12px;
      width: 16px;
      height: 16px;
    }
  }
  .qtThreeStatueCheckBoxLabel {
    font-size: 12px;
    white-space: nowrap;
  }

}
.qtDisableCheckBox{
  .qtThreeStatueCheckBoxLabel {
   color: #c0c0c0;
  }
  .qtThreeStatueCheckBoxInput{
     border: solid 1px #c0c0c0;
  }

}
</style>