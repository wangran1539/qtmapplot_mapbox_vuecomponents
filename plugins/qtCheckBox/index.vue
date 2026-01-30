<template>
    <div class="qtCheckBox" :class="{qtMiniCheckBox:size==='mini',qtDisableCheckBox:isDisabled}" @click="checkChange">
        <div :class="`qtCheckboxInput checkBoxSize${size}`">
            <div class="qtCheckboxInputSelect">
                <span v-html="isDisabled?svgConfig.checkTrueDisable: svgConfig.checkTrue" v-show="value"></span>
                <span class='customCheckbox' v-show="isIndeterminate"></span>
            </div>
        </div>
        <div class="qtCheckboxLabel" :class="{'qtCheckboxDisableLabel':isDisabled}" v-if="label">
            {{ label }}
        </div>
    </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {//复选框1
  name: 'qtCheckBox',
  props: ['label', 'value', 'size','disabled','isNumber', 'isIndeterminate'],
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
      if (this.isDisabled) return
      this.$emit('checkClick')
      if (this.isNumber) {
        this.$emit('change', !this.value?1:0)
      } else {
        this.$emit('change', !this.value)
      }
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
.customCheckbox{
    position: relative;
    width: 10px;
    height: 2px;
    background-color: #000;
    display: inline-block;
    top: -4px;

}
.qtCheckBox {
  display: flex;
  height: 16px;
  align-items: center;
  cursor: pointer;
  user-select: none;
  .qtCheckboxInput {
    width: 16px;
    height: 16px;
    border: solid 1px #000;
    box-sizing: border-box;
    position: relative;
    .qtCheckboxInputSelect {
      position: absolute;
      top: -3px;
      left: 0;
      font-weight: bold;
      width: 18px;
      height: 18px;
    }
  }
  .checkBoxSizemini {
    border-width: 1px;
    .qtCheckboxInputSelect {
      top: -3px;
    }
  }
  .qtCheckboxLabel {
    margin-left: 6px;
    white-space: nowrap;
  }
}
.qtMiniCheckBox{
   .qtCheckboxInput {
    width: 12px;
    height: 12px;
    .qtCheckboxInputSelect {
      font-size: 12px;
      width: 16px;
      height: 16px;
    }
  }
  .qtCheckboxLabel {
    font-size: 12px;
    white-space: nowrap;
  }

}
.qtDisableCheckBox{
  .qtCheckboxLabel {
   color: #c0c0c0;
  }
  .qtCheckboxInput{
     border: solid 1px #c0c0c0;
  }

}
</style>