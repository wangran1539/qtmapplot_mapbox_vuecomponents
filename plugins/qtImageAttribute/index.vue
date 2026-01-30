<template>
  <div class="qtImageAttribute">
    <div class="qtImageAttributeContainer">
      
        <div class="tsbhUploadInput">
          
          <div type="text"
              class="tsbhUploadInputContent"
              disabled
              @click="uploadFile">
            {{ fileName || '未选择文件'}}
          </div>
          <div class="tsbhUploadInputBtn"
              @click="uploadFile">
            上传
          </div>
          <!-- 隐藏input用于实现文件上传 -->
          <input type="file"
                ref="tsbhUploadInputFile"
                accept="image/png, image/jpeg, image/gif"
                class="tsbhUploadInputFile"
                @change="onChange" />
        </div>
        
    </div>

  </div>
</template>

<script>
import {uploadImg} from "../http/qtPlotAttributes"
export default {
  name: 'qtImageAttribute',
  props: ["value",'defaultAttribute','http','baseUrl'],
  model: {
    prop: "value",
    event: "change",
  },
  components: {
    
  },
  data () {
    return {
      fileName: ''
    }
  },
  watch: {
    imgUrl (val) {
      console.log("imgUrl",val)
      
    },
    value (val) {
      // console.log("传过来的处理结果时",val)
      // this.html=(val)
    }
  },
  created () {
    let values=this.value.split('/')
    this.fileName=values[values.length-1]
  },
  methods: {
   
    uploadFile () {//调用隐藏input的上传事件
      this.$refs.tsbhUploadInputFile.click()
    },
    onChange (file) {
      let _this=this
      let files=this.$refs.tsbhUploadInputFile.files

      let fromData = new FormData();
      fromData.append("file", files[0]);
      
      uploadImg(_this.http, _this.baseUrl, fromData).then((res) => {
        if (res.data.code == "200") {
          let imgurl = res.data.data.url
          _this.fileName=res.data.data.name
          _this.$message.success("导入成功");
          let plot=window.QTMap.mapSDK._selectSet.objectArray[0];
          if(plot){
            const style2d = plot.styleNodeManager.style2d;
            if (style2d) {
              if (style2d.childNodes[0].rtti === 'QTGifStyle') {
                style2d.childNodes[0].updateImage(imgurl);
              } else {
                for (let i = 0; i < style2d.childNodes.length; i++) {
                  if (style2d.childNodes[i].rtti ==='QTImageFeatureStyle') {
                    style2d.childNodes[i].updateImgShow(imgurl);
                  }
                }
              }
            }
          }
          console.log("imgurl",imgurl)
          _this.$emit('change', imgurl)
          // _this.imgUrl=imgurl
          }
      })
    },

  },
  beforeDestroy() {
        
  },
}
</script>

<style lang="scss" scoped>
.tsbhUploadInput {
  // display: flex;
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
    width: 48px;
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