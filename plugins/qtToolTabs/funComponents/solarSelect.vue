<template>
    <div id="solarSelect">
        <div class="title" @mouseenter="openList" @mouseleave="handleSelectOption" >
            <span>{{copyValue}}</span>
            <i class="el-icon-arrow-down" style="float:right;line-height:30px;margin-right:10px" v-show="isDown"></i>
            <i class="el-icon-arrow-up" style="float:right;line-height:30px;margin-right:10px" v-show="!isDown"></i>
        </div>
        <div class="selecOption" v-show="!isDown" @mouseover="enterSelect"  @mouseout="handleSelectOption">
            <div class="selectionItem" v-for="(item,index) in viewList" :key="index" @click="optionSelect(item)">{{ item.name }}</div>
        </div>
    </div>
</template>

<script>
import { viewList } from "../../http/qtMapManage";
export default {//本页主要用于排版主要逻辑在./select.vue
  props:['http','baseUrl'],    
  mounted(){
     this.getViewList()
  },
  data () {
    return {
      copyValue: '请选择',
      isDisabled: false,
      isDown:true,
      selectTimer:null,
      viewList:[],
      timer:null
    }
  },
  methods: {
    openList(){
        this.isDown = false
        this.getViewList()
    },
    optionSelect(data) {
      this.copyValue = data.name
      this.isDown = false  
      console.log("openview",data)
      let mapData = JSON.parse(data.geoLocation);
      //data.geoLocation && window.map &&window.map.fitBounds(JSON.parse(data.geoLocation));
      if (mapData.earth === false){
        mapSDK._extension.solar && mapSDK._extension.solar.engine && mapSDK._extension.solar.engine.goTo(mapData);
      }else{
        data.geoLocation &&
        window.map &&
        mapData.center &&
        window.map.setCenter(mapData.center);
        data.geoLocation &&
        window.map &&
        mapData.zoom &&
        window.map.setZoom(mapData.zoom);
        data.geoLocation &&
        window.map &&
        mapData.pitch &&
        window.map.setPitch(mapData.pitch);
        data.geoLocation &&
        window.map &&
        mapData.bearing &&
        window.map.setBearing(mapData.bearing);
      }
    },
    getViewList(){
      console.log("获取视图列表");
      viewList(this.http, this.baseUrl).then((res) => {
          console.log("获取视图列表",res);
          this.viewList = res.data.result
          console.log("viewList",this.viewList);
      });
    },
    handleSelectOption(){
       clearTimeout(this.timer)
       this.timer = null
       this.timer =  setTimeout(()=>{
           this.isDown = true
        },1000)
    },
    enterSelect(){
        console.log("触发进入事件");
        clearTimeout(this.timer)
        this.timer = null
    }
  }
}
</script>

<style lang="scss" scoped>
#solarSelect{
  display: flex;
  width: 100%;
  flex-direction: column;
  align-items: center;
  .title{
    padding-left: 10px;
    line-height: 30px;
    width: calc((80% - 10px));
    height: 30px;
    font-size: 15px;
    background-color: #fff;
    border-radius: 5px;
    border: 1px solid #A8B8C1;
  }
  .selecOption{
    background-color: #fff;
    padding: 5px;
    width: 130px;
    z-index: 100;
    position: fixed;
    margin-top: 35px;
    border: 1px solid #A8B8C1;
    border-radius: 5px;
    .selectionItem{
        padding-bottom: 5px;
        &:hover{
            cursor: pointer;
            background-color: #A8B8C1;
        }
    }
  }

}
</style>