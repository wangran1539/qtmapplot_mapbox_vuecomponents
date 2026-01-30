<template>
  <div class="qtIntelligentPlot">
    <div class="resultTitle">标绘图名称
      <tsbhTextInput class="tsbhTextInput"
        v-model="plotMapName"
        disabled
        ></tsbhTextInput>
    </div>
    <tsbhTextArea class="tsbhTextArea" v-model="value" @change="change" disabled/>
    <div class="botBtns button_engit">
      <label class="qt-button" for="qtFile">打开文本文件</label>
      <input class="qt-file" id="qtFile" type="file" name="file" @change="showFile($event)" style="display:none;"/>
      <div class="qt-button" @click="handlePlot">智能分析</div>
    </div>
    <div class="resultTitle">解析结果</div>
    <div class="qtTxcjSystemData_table">
      <qtTable
        class="qtTable"
        :tableHeadObj="tableHeadObj"
        :desserts="desserts"
        @handleTr="handleTr"
        :closePagination="true"
        :includesSelect="true"
        :isShowCheck="false"
        :tableChooseList="tableChooseList"
      />
    </div>
    <div class="botBtns button_engit">
      <div class="qt-button" @click="handleAddPlotToMap">智能标绘</div>
      <div class="qt-button" @click="clearPlot">清除标绘</div>
    </div>
  </div>
</template>

<script>
var mapPlotListObj = {};
let morningAndEventing;
import { findPlotTreeDataItemById } from '@p/utils'
import {getPlotData} from '@p/http/qtZnbh.js'
import { redata } from './data.js'
export default {
  name: "qtIntelligentPlot",
  props: ["http", "baseUrl"],
  data() {
    return {
      text3:"我情:JTJ担负进攻作战任务;1TJQ在虎尾溪突破;在建成路南侧、虎尾溪北侧一线展开向林内乡实施主要攻击;2TJQ在莉桐乡以北一线展开，向竹山镇实施辅助攻击;两TJQ的作战分界线为学府路北侧、中山高速公路、油車路之间连线，除二仑乡、土库镇外，接合部由1TJQ负责保障;JQPBQ部署在三和路区域，云29乡道附近、科虎路地域;地空导弹1Y在新社路边部署;地空导弹2Y在新崙路;地空导弹3Y在二仑乡北侧部署;敌情：蓝军1U在和平路东北侧、莿桐北路一段东侧、云林县组织防御，防御前沿在云林路段、云科路三段、莿桐北路一段东侧、和平路东北侧;蓝军1U指挥所开设在触口里;",
      value: [
        "我情:JTJ担负进攻作战任务;1TJQ在虎尾溪突破;在建成路南侧、虎尾溪北侧一线展开向林内乡实施主要攻击;",
        "2TJQ在莉桐乡以北一线展开，向林内國小实施辅助攻击;",//替换语句："2TJQ在莉桐乡以北一线展开，向竹山镇实施辅助攻击;"
        "两TJQ的作战分界线为学府路北侧、中山高速公路、油車路之间连线，除二仑乡、土库镇外，接合部由1TJQ负责保障;",
        "JQPBQ部署在三和路区域，云29乡道附近、科虎路地域;",
        "地空导弹1Y在新社路边部署;",
        "地空导弹2Y在新崙路;",
        "地空导弹3Y在中山路北侧部署;",//替换语句："地空导弹3Y在二仑乡北侧部署;"
        "敌情：蓝军1U在和平路东北侧、莿桐北路一段东侧、云林县组织防御，防御前沿在云林路段、云科路三段、莿桐北路一段东侧、和平路东北侧;",
        "蓝军1U指挥所开设在触口里;"
      ],
      tableHeadObj: {
        id: "表头",
        isCheck: false,
        tableHeadList: [
          {
            text: "#",
            code: "index",
          },
          {
            text: "标号对象",
            // code: "plotObject",
            code: "plotObject",
          },
          {
            text: "标号名称",
            // code: "plotName",
            code: "name",
          },
          {
            text: "位置",
            // code: "location",
            code: "location",
          },
        ],
      },
      desserts: [],
      tableChooseList: [],
      plotMapName:"未打开标绘图",
      plotObjList:{},
      
    };
  },
    mounted() {
        if(qtPluginsManager.QP.DATAPASSAGE('plotManage','activateThematicMapId')){
            findPlotTreeDataItemById(qtPluginsManager.QP.DATAPASSAGE('plotManage','treeData'),qtPluginsManager.QP.DATAPASSAGE('plotManage','activateThematicMapId'),1,(findItem)=>{
                this.plotMapName = findItem.name
            });
        }
    },
  methods: {
    change(val){
    },
    showFile(input){
      // if(window.FileReader && input.target.files[0].type === "text/plain"){
      //   var file = input.target.files[0];
      //   var reader = new FileReader();
      //   reader.onload = ((event) => {
      //     // 显示文件
      //     this.value = event.target.result;
      //   })
      //   reader.readAsText(file);
      // }else{
      //   this.$message.warning("请上传文本文件！")
      // }
    },
    handlePlot(){
      // let textList = this.value.split("。")
      // this.desserts = []
      // this.plotObjList = {}
      // textList.forEach(item => {
      //   getPlotData(this.http, this.baseUrl, item).then(res => {
      //     if(res.data && res.data.code === 200 && res.data.result){
            // this.plotObjList = Object.assign(this.plotObjList,res.data.result.qtMapObjectList)
            // this.desserts = [...this.desserts,...res.data.result.analysisResults]
            // this.desserts.forEach((j,index) => {
            //   j.index = index + 1
            // })
      //     }
      //   })
      // })
      this.desserts = []
      this.desserts = [...this.desserts,...redata.result]
      this.desserts.forEach((j,index) => {
        j.index = index + 1
      })
    },
    handleAddPlotToMap(){
      // let plotList = Object.values(this.plotObjList)
      // this.dataAddToMap(plotList)
      this.addToMap()
    },
    dataAddToMap(data) {
      data.forEach((item) => {
        if (item.id) {
          if (mapPlotListObj[item.id]) {
          } else {
            if(item.plotType !== "attackarrow" || (item.plotType === "attackarrow" && item.controlPoints.length > 1)){
              var featureObj = item;
              var plotTemp = new QTMap.QTMapObject(mapSDK, featureObj);
              mapPlotListObj[plotTemp.id] = plotTemp;
              plotTemp.addToMap();
            }
          }
        }
      });
    },
    clearPlot(){
      // for(let k in mapPlotListObj){
      //   mapPlotListObj[k].remove();
      //   delete mapPlotListObj[k];
      // }
      this.remove()
    },
    handleTr(val) {
      
    },

    addGeojson (json) {
      if (!window.znbhDatas) {
        window.znbhDatas=[]
      }
      let style=JSON.parse(json.style)
      let option = style.properties
      var plot = new QTMap.QTMapObject(QTMap.mapSDK, option);
      plot.addToMap()  
      window.znbhDatas.push(plot)
    },
    //输入完了或修改了地名之后调用这个，传入的参数得是当前输入的全部文字，注意分号是英文的！
    createAll (content) {
      if (!window.znbhDatas) {
        window.znbhDatas=[]
      }
      this.remove()
      // window.znbhDatas.forEach(function (obj) {//删除之前的
      //   obj.remove()
      //   obj=undefined
      // })
      let _this=this
      setTimeout(function () {
        
        let datas = content.split(';')
        datas.forEach(function (data) {
          _this.checkTextAndAddData(data)
        })
      },2000)
      
    },
    //逐行输入的时候调用这个
    checkTextAndAddData (text) {
      let _this=this
      let results = this.results
      for (let i = 0; i < results.length; i++){
        // console.log("results[i].name",results[i].name)
        if (text.indexOf(results[i].name)>-1) {
          let children = results[i].children
          children.forEach(element => {
            _this.addGeojson(element)
          });
        }
      }
    },
    addToMap () {
      this.visible = true
      window.map.setCenter([120.3526083695283, 23.77328380679232])
      window.map.setZoom(11.4718)
      let results = this.results = redata.result
      let i = 0
      let _this=this
      // setInterval(function () {
      //   _this.checkTextAndAddData( _this.test[i])
      //  i++ 
      // },1000)
      this.createAll(this.text3)
      // setTimeout(function () {
      //   _this.createAll(_this.text2)
      // }, 4000)
      // setTimeout(function () {
      //   _this.createAll(_this.text)
      // },4000)
    },
    remove () {
      for (let i = 0; i < window.znbhDatas.length; i++){
        if (window.znbhDatas[i]) {
          window.znbhDatas[i].remove()
          window.znbhDatas[i]=undefined
        }
        
      }
      window.znbhDatas=[]
    }
  },
};
</script>

<style lang="scss" scoped>

.qtIntelligentPlot {
  display: flex;
  height: calc(100% - 50px);
  background-color: rgb(243, 243, 243);
  padding-bottom: 50px;
  width: 100%;
  flex-direction: column;
  overflow: hidden;
  .tsbhTextArea{
    width: 100%;
    height: 350px;
    font-size: 18px;
    font-weight: 600;
    margin-top: 10px;
  }
  .button_engit {
    width: 100%;
    margin: 10px auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    .qt-file{
      width: 30%;
      font-size: 18px;
    }
    .qt-button{
      width: 40%;
    }
  }
  .resultTitle{
    font-size: 18px;
    display: flex;
    justify-content: space-between;
    .tsbhTextInput{
      width: calc(100% - 95px);
      border-radius: 5px;
    }
  }
  .qtTxcjSystemData_table {
    flex: 1;
    overflow: hidden;
    // border: 1px solid red;
    margin-top: 20px;
    max-height: 503px;
  }
}
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  width: 6px;
  background: rgba(218, 218, 218);
}
::-webkit-scrollbar-thumb {
  background-color: rgb(146, 146, 146);
  background-clip: padding-box;
  min-height: 28px;
  transition: background-color 0.3s;
  cursor: pointer;
}
::-webkit-scrollbar-thumb:hover {
  background-color: rgb(146, 146, 146);
}
</style>