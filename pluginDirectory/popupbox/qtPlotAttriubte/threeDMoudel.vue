<template>
  <div class="qtModelSelectStyleEditRowItem2">
    <div class="qtModelSelectStyleEditRowItemMainLeft">
      {{item.name}}
      <div class="qtModelSelectStyleEditRowItemMainLeftMain">
        <div class="iconBox" @click="swPlotListPopupFlag = true">
          <img v-show="showIcon" :src="baseUrl.modelFileServerUrl + iconUrl" alt="" style="width: 100%;height: 100%;">
        </div>
      </div>
    </div>
    <div class="qtModelSelectStyleEditRowItemMainRight">
      <div class="qtModelSelectStyleEditRowItemMainRightTop">
        {{item.name2}}
        <div class="qtModelSelectStyleEditRowItemMainRightTopMain">
          <qtColorEdit :http="http" :baseUrl="baseUrl"
            v-model="iconColor"
            :colorPicker="true"
            @change="styleChange2"
            class="qtPlotAttriubteStyleEditRowItemUi qtPlotAttriubteStyleEditRowItemUiColor"
        />
        </div>
      </div>
      <div class="qtModelSelectStyleEditRowItemMainRightBottom">
        {{item.name3}}
        <div class="qtModelSelectStyleEditRowItemMainRightBottomMain">
          <qtSelect
            v-model="type1"
            @change="styleChange3"
            class="qtPlotAttriubteStyleEditRowItemUi"
            :selectList="item.defaultValue3.range"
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
  props: ["itemValue", "modelTexture","http", "baseUrl", 'item'],
  data(){
    return{
      iconUrl:"",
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
      type1:[1,0],
      iconColor:'',
      showIcon:false
    }
  },
  created () {
    if(this.itemValue && window.ModelDict[this.itemValue]){
        this.iconUrl = window.ModelDict[this.itemValue].icon
        this.showIcon = true
    }
    this.iconColor = this.modelTexture
  },
  methods: {
    checkSwPLotIcon(val){
      if(!val.id) return;
      this.swPlotListPopupFlag = false
      this.iconUrl = val.icon
      this.showIcon = true
      this.$emit('styleChange',{
        value:val.id,
        item:{ "name":this.item.name, "defaultValue":this.item.defaultValue, "styleNodes":this.item.styleNodes }
      })
    },
    styleChange2(value){
      this.$emit('styleChange',{
        value,
        item:{ "name":this.item.name2, "defaultValue":this.item.defaultValue2, "styleNodes":this.item.styleNodes2 }
      })
    },
    styleChange3(value){
      this.$emit('styleChange',{
        value,
        item:{ "name":this.item.name3, "defaultValue":item.defaultValue3, "styleNodes":this.item.styleNodes3 }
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