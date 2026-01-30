<template>
  <div class="timeListEdit">
    <div class="timeEditMainLeft" v-if="false">
        <qtSelect class="tsbhLabelAttributeContainerCommonNameSelect mgb"
          v-if="isShowTimeEditTabelType"
          :selectList="selectList"
          @change="typeChangeEvent"
          v-model="selectType" />
        排序
        <qtSelect class="tsbhLabelAttributeContainerCommonNameSelect mgb"
          :selectList="selectSortList"
          @change="sortChangeEvent"
          v-model="selectSort" />
        筛选
        <qtSelect class="tsbhLabelAttributeContainerCommonNameSelect mgb"
          :selectList="selectCountryList"
          :isMoreChoose="true"
          @change="countryChangeEvent"
          v-model="selectCountry" />
        <qtSelect class="tsbhLabelAttributeContainerCommonNameSelect mgb"
          :selectList="selectTypeList"
          :isMoreChoose="true"
          @change="typeChooseChangeEvent"
          v-model="selectTypeChoose" />
        <qtSelect class="tsbhLabelAttributeContainerCommonNameSelect"
          :selectList="selectStageList"
          :isMoreChoose="true"
          @change="stageChangeEvent"
          v-model="selectStage" />
      </div>
      <div class="timeEditMainRight">
        <tsbhTimeLineEditor class="tsbhStudioEditorEditor"
          ref="tsbhTimeLineEditor"
          :studioData="studioData" 
          :isShowMoudel="isShowMoudel" 
          :isShowRadio="isShowRadio" 
          :key="componentKey"
          :http="http" :baseUrl="baseUrl" 
          :chooseMapId="chooseMapId" 
          :selectNodeItem="selectNodeItem" 
          :timeLineData="timeLineData"
          :plotObjData="plotObjData"
          @changeStudioDataNum="changeStudioDataNum" 
          @timeLineEvent="timeLineEvent"
         />
      </div>
  </div>
</template>

<script>

export default {
  name:'qtTimeListEdit',
  props:['studioData','isShowMoudel','isShowRadio','http','baseUrl','chooseMapId','selectNodeItem','isShowTimeEditTabelType','componentKey','plotObjData','selectCountryList','selectStageList','selectTypeList','timeLineData'],
  data () {
    return {
      selectType:'阶段',
      selectSort:'自定义',
      selectCountry:'',
      selectTypeChoose:'',
      selectStage:'',
      selectList:[
        {label:'阶段'},
        {label:'声音'}
      ],
      selectSortList:[
        {label:'自定义'},
        {label:'起始时间'},
        {label:'国家'},
      ],
    }
  },
  methods: {
    qtActionPlanEditorEvent(param){
      this.$refs.tsbhTimeLineEditor.qtActionPlanEditorEvent(param)
    },
    timeLineEvent(param){
      this.$emit('timeLineEvent',param)
    },
    setNowTime(time){
      this.$refs.tsbhTimeLineEditor.setNowTime(time)
    },
    changeStudioDataNum(val){
      this.$emit('changeStudioDataNum',val)
    },
    playFromBeginning(){
      this.$refs.tsbhTimeLineEditor.playFromBeginning();
    },
    playFromSelect(){
      this.$refs.tsbhTimeLineEditor.playFromSelect();
    },
    playFromScope(){
      this.$refs.tsbhTimeLineEditor.playFromScope();
    },
    stopBtnClick(){
      this.$refs.tsbhTimeLineEditor.stopBtnClick();
    },
    countryChangeEvent(val){
      this.$bus.$emit('changeCountries',val)
    },
    typeChooseChangeEvent(val){
      this.$bus.$emit('changePlotTypes',val)
    },
    stageChangeEvent(val){
      this.$bus.$emit('changeStageVOS',val)
    },
    sortChangeEvent(val){
      switch (val) {
        case '自定义':
          this.$bus.$emit('changeOrders',0)
        break;
        case '起始时间':
          this.$bus.$emit('changeOrders',1)
        break;
        case '国家':
          this.$bus.$emit('changeOrders',2)
        break;
      }
    },
    changeSpeed(val){
      this.$refs.tsbhTimeLineEditor.changeSpeed(val);
    }
  }
}
</script>

<style lang="scss" scoped>
.timeListEdit {
  width: 100%;
  height: 100%;
  display: flex;
  .timeEditMainLeft{
    width: 100px;
    height: calc(100% - 10px);
    padding-left: 10px;
    .tsbhLabelAttributeContainerCommonNameSelect {
      width: 100%;
      height: 28px;
    }
    .mgb{
      margin-bottom: 10px;
    }
  }
  .timeEditMainRight{
    width: 100%;
    // width: calc(100% - 130px);
    height: calc(100% - 10px);
    margin-left: 20px;
  }
}
</style>