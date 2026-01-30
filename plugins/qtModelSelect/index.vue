<template>
    <div class="qtModelSelect"
         :style="isDisabled ? `cursor: not-allowed;` : ''">
      <img class="qtModelSelectLabel"
            v-if="label" :src="label">
      <selectContainer :type="type"
                       :isDisabled="isDisabled"
                       :showLabel="showLabel"
                       v-model="copyValue"
                       :opacityAllow="opacityAllow"
                       :selectList="selectList"
                       :isMoreChoose="isMoreChoose"
                       :selectSize="selectSize" />
    </div>
  </template>
  
  <script>
  import selectContainer from './select.vue'
  
  export default {//本页主要用于排版主要逻辑在./select.vue
    name: 'qtModelSelect',
    props: ['label', 'type', 'value', 'showLabel', 'selectSize', 'disabled', 'selectList', 'opacityAllow','isMoreChoose'],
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
  .qtModelSelect {
    display: flex;
    align-items: center;
    .qtModelSelectLabel {
      font-size: 15px;
      margin-right: 5px;
    }
  }
  </style>