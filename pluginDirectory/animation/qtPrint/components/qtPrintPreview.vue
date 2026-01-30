<template>
  <div class="qtPrintPreviewWrapper">
    <div class="qtPrintPreviewTitle"><span>打印预览</span></div>
    <div class="qtPrintPreviewContainer">
      <div class="printTemplate">
        <div class="qrPrinttemplateContainer"
             id="qrPrinttemplateContainer"
             ref="qrPrinttemplateContainer">
        </div>
      </div>
      <div class="qtPrintbtnWrapper">
        <div class="qtPrintbtn" @click="exportPrint">输出</div>
        <div class="qtPrintbtn" @click="cancel">取消</div>
      </div>
    </div>

  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import pluginsManager from "@p/js/manager";

export default {
  props: ['http', 'baseUrl', 'preViewOptions', 'fileName'],
  data () {
    return {
      svgConfig,
    }
  },
  created(){
    this.CM = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: 'countryManagement',
        });
  },
  mounted () {},
  methods: {
     exportPrint () {
      QTMap.exportImage(this.CM.MS, this.preViewOptions, (image)=>{
        const obj={
          situationOut:JSON.stringify(this.preViewOptions),
          name:this.fileName
        }
        this.CM.H.exportImgSaveOrUpdate(obj).then(res=>{})
        _UtilsMath.downloadCanvas(image, this.fileName)
      })
    },
    cancel () {
      this.$emit("close")
    }
  },
}
</script>

<style lang="scss" scoped>
.qtPrintPreviewWrapper {
  width: 1000px;
  background: #f3f3f3;
  box-shadow: 0 0 10px 0 #000;
  position: fixed;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  .qtPrintPreviewTitle {
    background: #284977;
    height: 38px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;
    font-weight: 600;
    color: #fff;
    font-size: 16px;
    user-select: none;
    cursor: pointer;
  }
  .qtPrintPreviewContainer {
    display: flex;
    flex-direction: column;
    padding: 20px;
    box-sizing: border-box;
    height: calc(100% - 38px);
    .printTemplate {
      display: flex;
      .qrPrinttemplateContainer {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        min-width: 800px;
        max-height: 600px;
        overflow-y: auto;
      }
    }
    .qtPrintbtnWrapper {
      display: flex;
      grid-gap: 30px;
      justify-content: center;
      margin-top: 30px;
      .qtPrintbtn {
        text-align: center;
        padding: 8px 40px;
        cursor: pointer;
        background: #e6e6e6;
        -webkit-user-select: none;
        -moz-user-select: none;
        user-select: none;
        border: 1px solid #808080;
        border-radius: 8px;
      }
    }
  }
}
</style>