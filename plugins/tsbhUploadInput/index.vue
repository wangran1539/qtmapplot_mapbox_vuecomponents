<template>
  <div class="tsbhUploadInput">
    <span class="tsbhUploadInputLabel">
      文件
    </span>
    <div type="text"
         class="tsbhUploadInputContent"
         disabled
         @click="uploadFile">
      {{ fileName || '未选择文件'}}
    </div>
    <div class="tsbhUploadInputBtn"
         @click="uploadFile">
      ...
    </div>
    <!-- 隐藏input用于实现文件上传 -->
    <input type="file"
           ref="tsbhUploadInputFile"
           class="tsbhUploadInputFile"
           @change="fileChange" />
  </div>
</template>

<script>
export default {//上传input
  name: 'tsbhUploadInput',
  data () {
    return {
      fileName: ''
    }
  },
  methods: {
    uploadFile () {//调用隐藏input的上传事件
      this.$refs.tsbhUploadInputFile.click()
    },
    fileChange (e) {
      this.fileName = e.target.value
      this.$emit('change', e)
    }
  }
}
</script>

<style lang="scss" scoped>
.tsbhUploadInput {
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;
  .tsbhUploadInputLabel {
    font-size: 15px;
    margin-right: 5px;
  }
  .tsbhUploadInputContent {
    border: solid 1px #747474;
    border-radius: 0;
    background: #fff;
    padding-left: 6px;
    box-sizing: border-box;
    flex: 1;
    height: 100%;
    border-right: 0;
    cursor: pointer;
    user-select: none;
    font-size: 15px;
    display: flex;
    align-items: center;
  }
  .tsbhUploadInputBtn {
    width: 28px;
    height: 28px;
    background: #e6e6e6;
    display: flex;
    justify-content: center;
    box-sizing: border-box;
    border: solid 2px #747474;
    cursor: pointer;
    user-select: none;
  }
  .tsbhUploadInputFile {
    display: none;
  }
}
</style>