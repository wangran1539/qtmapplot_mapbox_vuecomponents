<template>
  <div class="tsbhTextPopup">
    <div class="tsbhTextPopupTitle">
      <div class="titleText">
        {{title}}
      </div>
      <div class="tsbhTextPopupTitleClose"
           @click="closePopup">
        <span class="tsbhButtonImg"
              v-html="svgConfig.closeBtn"></span>
      </div>
    </div>
    <div class="tsbhTextPopupContainer">
      <div>{{text}}</div>
      <tsbhTextInput v-model="typeName"
                     clearable
                     @change="inputChange"
                     class="tsbhTextPopupInput"></tsbhTextInput>
    </div>
    <div class="tsbhTextPopupBtns">
      <div class="tsbhTextPopupBtn"
           @click="submitPopup">
        确定
      </div>
      <div class="tsbhTextPopupBtn"
           @click="closePopup">
        取消
      </div>
    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
export default {
  name: 'tsbhTextPopup',
  data () {
    return {
      svgConfig,
      typeName: this.value
    }
  },
  props: ['value', 'title', 'text'],
  methods: {
    // 确认事件
    submitPopup () {
      this.$emit('submitTypeName', this.typeName)
      this.typeName = ""
    },
    // 取消事件
    closePopup () {
      this.$emit('closeTypePopop')
      this.typeName = ""
    },
    inputChange (val) {
      this.typeName = val
    }
  },
}
</script>

<style lang="scss" scoped>
.tsbhTextPopup {
  width: 300px;
  border: solid 1px #0d5da4;
  background: #f3f3f3;
  .tsbhTextPopupTitle {
    .tsbhButtonImg {
      width: 20px;
      height: 20px;
    }
    height: 34px;
    background: #0d5da4;
    color: #fff;
    font-weight: bold;
    font-size: 20px;
    padding-left: 6px;
    display: flex;
    align-items: center;
    .titleText {
      flex: 1;
      cursor: pointer;
      user-select: none;
    }
    .tsbhTextPopupTitleClose {
      width: 20px;
      height: 20px;
      margin-right: 5px;
      cursor: pointer;
      user-select: none;
    }
  }
  .tsbhTextPopupContainer {
    font-size: 15px;
    color: #000;
    padding: 0 15px;
    margin-bottom: 15px;
    margin-top: 10px;
    .tsbhTextPopupInput {
      margin: 8px 0;
      height: 26px;
    }
  }
  .tsbhTextPopupBtns {
    display: flex;
    margin-bottom: 10px;
    justify-content: center;
    .tsbhTextPopupBtn {
      font-size: 15px;
      border: solid 1px #8f8f8f;
      padding: 1px 25px;
      background: #e6e6e6;
      border-radius: 4px;
      cursor: pointer;
      user-select: none;
      &:first-child {
        margin-right: 10px;
      }
    }
  }
}
</style>