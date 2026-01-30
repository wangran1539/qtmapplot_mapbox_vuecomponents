<template>
  <div class="tsbhSelect"
       :style="isDisabled ? `cursor: not-allowed;` : ''">
    <span class="tsbhSelectLabel"
          :style="isDisabled ? 'color:#c0c4cc;' : ''"
          v-if="label">
      {{ copyValue === '' ? '' : label }}
    </span>
    <selectContainer :type="type"
                     :isDisabled="isDisabled"
                     :showLabel="showLabel"
                     v-model="copyValue"
                     :opacityAllow="opacityAllow"
                     :selectList="selectList"
                     :isMoreChoose="isMoreChoose"
                     :selectSize="selectSize" 
                     :defaultProps="defaultProps"
                     :selectPlaceholder="selectPlaceholder"
                     @selectChange="selectChange"/>
  </div>
</template>

<script>
import selectContainer from './select.vue'

export default {//本页主要用于排版主要逻辑在./select.vue
  name: 'qtSelect',
  props: ['label', 'type', 'value', 'showLabel', 'selectSize', 'disabled', 'selectList', 'opacityAllow','isMoreChoose','defaultProps','selectPlaceholder'],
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
      isDisabled: false,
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
    selectChange(val){
      this.$emit("selectChange",val)
    }
  }
}
</script>

<style lang="scss" scoped>
.tsbhSelect {
  display: flex;
  align-items: center;
  .tsbhSelectLabel {
    font-size: 15px;
    margin-right: 5px;
  }
}
</style>