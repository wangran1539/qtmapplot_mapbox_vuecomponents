<template>
  <div class="qtModelSelectStyleEditRowItem2">
    <div :class="disabled ? 'qtModelSelectStyleEditRowItemMainLeftDisable' : 'qtModelSelectStyleEditRowItemMainLeft'">
      {{item.name}}
      <div :class="disabled ? 'qtModelSelectStyleEditRowItemMainLeftMainDisabled' : 'qtModelSelectStyleEditRowItemMainLeftMain'" >
        <div class="iconBox" @click="disabled ? swPlotListPopupFlag = false : swPlotListPopupFlag = true">
          <!-- <img :src="baseUrl.modelFileServerUrl + iconUrl" alt="" style="width: 100%;height: 100%;"> -->
          <img v-show="showIcon" :src="baseUrl.modelFileServerUrl + iconUrl" alt="" style="width: 100%;height: 100%;">
          <!-- <img :src="'http://192.168.3.11' + iconUrl" alt="" style="width: 100%;height: 100%;"> -->
        </div>
      </div>
    </div>
    <div :class="disabled ? 'qtModelSelectStyleEditRowItemMainRightDisable' : 'qtModelSelectStyleEditRowItemMainRight'">
      <div class="qtModelSelectStyleEditRowItemMainRightTop">
        {{item.name2}}
        <div class="qtModelSelectStyleEditRowItemMainRightTopMain">
          <!-- <qtPlotSelect
            v-model="type"
            @change="styleChange($event,item)"
            class="qtPlotAttriubteStyleEditRowItemUi"
            :selectList="range"
          /> -->
          <!-- <qtColorBox
            :colorPicker="true"
            :isColorByCountry="isColorByCountry"
            @change="styleChange2($event,item)"
            v-model="iconColor"
              class="qtPlotAttriubteStyleEditRowItemUi qtPlotAttriubteStyleEditRowItemUiColor"
            :disabled="disabled"
          /> -->
          <qtColorEdit :http="http" :baseUrl="baseUrl"
            v-model="iconColor"
            :colorPicker="true"
            @change="styleChange2($event,item)"
            class="qtPlotAttriubteStyleEditRowItemUi qtPlotAttriubteStyleEditRowItemUiColor"
            :disabled="disabled"
            :isColorByCountry="isColorByCountry"
        />
        </div>
      </div>
      <div class="qtModelSelectStyleEditRowItemMainRightBottom">
        {{item.name3}}
        <div class="qtModelSelectStyleEditRowItemMainRightBottomMain">
          <qtSelect
            v-model="type1"
            @change="styleChange3($event,item)"
            class="qtPlotAttriubteStyleEditRowItemUi"
            :selectList="item.defaultValue3.range"
            :disabled="disabled"
        />
        </div>
      </div>
    </div>
    <qtSwPlotListPop 
      v-if="swPlotListPopupFlag"
      :title="'三维简模'"
      :http="http"
      :baseUrl="baseUrl"
      @checkSwPLotIcon="checkSwPLotIcon"
      @cancel='swPlotListPopupFlag = !swPlotListPopupFlag'
    />
  </div>
</template>

<script>
export default {
  props: ["item", "styleUiConfig", "modelValue", 'isColorByCountry',"http", "baseUrl","disabled"],
  data(){
    return{
      iconUrl:"",
      // modelValue[item.defaultValue.key]
      swPlotListPopupFlag:false,
      range:[
        "10:001010106100",
        "10:001010106200",
        "10:001010106300",
        "10:001010106400",
        "10:001010106500",
        "10:001010106600"
      ],
      type:"10:001010106100",
      range1:[
                      {
                        "label": "实线",
                        "value": [
                          1,
                          0
                        ]
                      },
                      {
                        "label": "短划线",
                        "value": [
                          2,
                          1
                        ]
                      },
                      {
                        "label": "方点线",
                        "value": [
                          1,
                          2
                        ]
                      },
                      {
                        "label": "点划线",
                        "value": [
                          4,
                          2,
                          1,
                          2
                        ]
                      },
                      {
                        "label": "双点线",
                        "value": [
                          4,
                          2,
                          1,
                          2,
                          1,
                          2
                        ]
                      },
                      {
                        "label": "常规虚线1",
                        "value": [
                          6,
                          2
                        ]
                      },
                      {
                        "label": "常规虚线2",
                        "value": [
                          6,
                          2,
                          3,
                          2,
                          3,
                          2
                        ]
                      },
                      {
                        "label": "常规虚线3",
                        "value": [
                          6,
                          2,
                          3,
                          2,
                          3,
                          2,
                          3,
                          2
                        ]
                      }
      ],
      type1:[1,0],
      iconColor:'',
      showIcon:false
    }
  },
  created () {
      // console.log(this.item,this.item.defaultValue,"item",this.styleUiConfig, "styleUiConfig",this.modelValue);
      // console.log(this.modelValue,'modelValue',this.item,'item',this.modelValue[this.item.defaultValue.indexs.join('-')][this.item.defaultValue.key],'<=======');
      if(this.modelValue[this.item.defaultValue.indexs.join('-')][this.item.defaultValue.key] !== ""){
        this.iconUrl = window.ModelDict[this.modelValue[this.item.defaultValue.indexs.join('-')][this.item.defaultValue.key]].icon
      }
      this.iconColor = this.modelValue[this.item.defaultValue2.indexs.join('-')][this.item.defaultValue2.key]
      // this.type1 = this.modelValue[this.item.defaultValue3.indexs.join('-')][this.item.defaultValue3.key]
      if(this.modelValue[this.item.defaultValue.indexs.join('-')][this.item.defaultValue.key] !== ''){
        this.showIcon = true
      }
  },
  methods: {
    checkSwPLotIcon(val){
      // console.log(val,'val<=================');
      if(!val.id) return;
      this.swPlotListPopupFlag = false
      this.iconUrl = val.icon
      this.showIcon = true
      this.$emit('styleChange',val.id,{
        "name":this.item.name,
        "defaultValue":this.item.defaultValue,
        "styleNodes":this.item.styleNodes
      })
    },
    styleChange2(value,item){
      this.$emit('styleChange',value,{
        "name":item.name2,
        "defaultValue":item.defaultValue2,
        "styleNodes":this.item.styleNodes2
      })
    },
    styleChange3(value,item){
      this.$emit('styleChange',value,{
        "name":item.name3,
        "defaultValue":item.defaultValue3,
        "styleNodes":this.item.styleNodes3
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.qtModelSelectStyleEditRowItem2{
  flex: 1;
  display: flex;
  align-items: center;
  width: 0;
  height: 70px;
  justify-content: space-between;
  position: relative;
  .qtModelSelectStyleEditRowItemMainLeft,.qtModelSelectStyleEditRowItemMainLeftDisable{
    width: 49.5%;
    height: 100%;
    text-align: center;
    align-items: center;
    display: flex;
    justify-content: space-between;
    .qtModelSelectStyleEditRowItemMainLeftMain,.qtModelSelectStyleEditRowItemMainLeftMainDisabled{
      width: calc(100% - 40px);
      height: 100%;
      border: 1px solid #8e8e8e;
      border-radius: 6px;
      background: #fff;
      display: flex;
      justify-content: center;
      .iconBox{
        width: 70px;
        height: 68px;
        background: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        ::v-deep div {
          width: 100%;
          height: 100%;
          svg {
              width: 100%;
              height: 100%;
          }
        }
      }
    }
    .qtModelSelectStyleEditRowItemMainLeftMainDisabled{
      background: #8e8e8e !important;
    }
  }
  .qtModelSelectStyleEditRowItemMainLeftDisable{
    color: #8e8e8e !important;
  }
  .qtModelSelectStyleEditRowItemMainRight,.qtModelSelectStyleEditRowItemMainRightDisable{
    width: 49.5%;
    height: 100%;
    .qtModelSelectStyleEditRowItemMainRightTop{
      width: 100%;
      height: 30px;
      line-height: 30px;
      display: flex;
      justify-content: space-between;
      margin-bottom: 10px;
      .qtModelSelectStyleEditRowItemMainRightTopMain{
        width: calc(100% - 40px);
        height: 100%;
        border-radius: 6px;
      }
    }
    .qtModelSelectStyleEditRowItemMainRightBottom{
      width: 100%;
      height: 30px;
      line-height: 30px;
      display: flex;
      justify-content: space-between;
      .qtModelSelectStyleEditRowItemMainRightBottomMain{
        width: calc(100% - 40px);
        height: 100%;
        border-radius: 6px;
      }
    }
  }
  .qtModelSelectStyleEditRowItemMainRightDisable{
    color: #8e8e8e !important;
  }
}
.qtPlotAttriubteStyleEditRowItemUiColor{
  height: 30px;
}
</style>