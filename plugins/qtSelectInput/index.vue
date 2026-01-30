<template>
  <div class="qtSelectInput"
       :style="isDisabled ? `cursor: not-allowed;` : ''">
    <span class="qtSelectInputLable"
          :style="isDisabled ? 'color:#c0c4cc;' : ''"
          v-if="label">
      {{ label }}
    </span>
    <selectContainer  
        v-model="copyValue"
        :isDisabled="isDisabled"
        :showLabel="showLabel"
        :selectList="selectList"
        :opacityAllow="opacityAllow"
        :placeholder="placeholder"
        :selectSize="selectSize" 
        :defaultProps="defaultProps"
        />
  </div>
</template>

<script>
import selectContainer from './select.vue'

export default {//本页主要用于排版主要逻辑在./select.vue
  name: 'qtSelectInput',
  props: ['label', 'value', 'showLabel', 'selectSize', 'disabled', 'selectList', 'opacityAllow', 'placeholder','defaultProps'],
  model: {
    prop: "value",
    event: "change",
  },
  components: {
    selectContainer
  },
  watch: {
    copyValue () {
      this.$emit('change', this.copyValue)
    },
    value () {
      this.copyValue = this.value
    },
    disabled () {
      this.refreshDisabledStatus()
    }
  },
  created () {
    this.refreshDisabledStatus()
  },
  data () {
    return {
      copyValue: this.value,
      isDisabled: false
    }
  },
  methods: {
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
.qtSelectInput {
  display: flex;
  align-items: center;
  .qtSelectInputLable {
    font-size: 15px;
    margin-right: 5px;
  }
}
</style>