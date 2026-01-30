<template>
  <div class="qtPrintViewSetWrapper">
    <div class="qtPrintContainer" v-if="diglogType === 'font'">
      <div class="qtPrintformItem">
        <div class="qtPrintformLabel"><span>字体</span></div>
        <qtSelect
          class="qtPrintformOptionItem"
          v-model="styleObj.font"
          :selectList="fontList"
        />
      </div>
      <div class="qtPrintformItem">
        <div class="qtPrintformLabel"><span>大小</span></div>
        <qtNumberInput  class="qtPrintformOptionItem"  v-model="styleObj.size" :step="1"/>
      </div>
    </div>
    <div class="qtPrintContainer" v-else>
      <div class="qtPrintformItem">
        <div class="qtPrintformLabel"><span>样式</span></div>
        <div class="qtPrintformOptionItem">
          <div :class="activeIndex===index ? 'qtPrintactiveIcon' : 'qtPrintstyleListItem'"  v-html="item.icon"  v-for="(item,index) in styleList" :key="index" @click="handChoose(item,index)">
             
          </div>
        </div>
      </div>
      <div class="qtPrintformItem">
        <div class="qtPrintformLabel"><span>大小</span></div>
        <qtNumberInput  class="qtPrintformOptionItem" v-model="styleObj.size" :step="1" />
      </div>
    </div>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
export default {
  props: ['diglogType','styleObj','itemlabel'],
  data() {
    return {
      svgConfig,
      coorText: "",
      placeholder: "输入图幅左上角、右下角2个坐标",
      fontList: [
        {
          label: '小标宋',
          value:'Arial'
        }
      ],
      styleList:[
        {
          icon:svgConfig.toNorthF,
          value:'arrow'

        },
        {
          icon:svgConfig.toNorthS,
          value:'circle'
        },
        {
          icon:svgConfig.toNorthT,
          value:'navigator'
        }
      ],
      activeIndex:0,
      indexList:['']
    };
  },
  beforeDestroy(){
    this.$emit('changeStyle',this.itemlabel,this.styleObj)
  },
  methods: {
    handChoose(item,index){
      this.activeIndex = index
      const _styleObj=this.styleObj
      this.styleObj={
        positon:_styleObj.positon,
        style:item.value,
        size:_styleObj.size
      }
    }
  },
};
</script>

<style lang="scss" scoped>
.qtPrintViewSetWrapper {
  border: 1px solid #000;
  background: #f3f3f3;
  width: 220px;
  .qtPrintContainer {
    padding: 20px 10px 20px 20px;
    display: flex;
    flex-wrap: wrap;
    grid-gap: 10px;
    .qtPrintformOptionItem {
      flex: 1;
      display: flex;
      height: 100%;
      align-items: center;
      justify-content: space-between;
      .qtPrintstyleListItem{
        width: 40px;
        height: 40px;
        border: 1px solid #c8c8c8;
        border-radius: 5px;
        cursor: pointer;
      }
      .qtPrintactiveIcon{
        width: 40px;
        height: 40px;
        border: 1px solid #000000;
        border-radius: 5px;
        cursor: pointer;
      }
      .item_btn {
        width: calc(50% - 5px);
      }
      .item_btn_auto {
        width: auto;
        margin-left: 10px;
      }
    }
    .qtPrintformItem {
      display: flex;
      align-items: center;
      width: 100%;
      box-sizing: border-box;
      height: 30px;
      .qtPrintformLabel {
        display: block;
        margin-right: 10px;
        -moz-text-align-last: justify;
        text-align-last: end;
      }
    }
  }
}
</style>
