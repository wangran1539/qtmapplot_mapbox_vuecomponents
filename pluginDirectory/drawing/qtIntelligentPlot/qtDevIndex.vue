<template>
  <div class="qtIntelligentPlot">
    <div class="resultTitle">标绘图名称
      <tsbhTextInput class="tsbhTextInput"
        v-model="plotMapName"
        disabled
        ></tsbhTextInput>
    </div>
    <div class="resultTitle">
        示例场景
        <qtSelect class="resultTitleSelect" v-model="valueNum" :selectList="selectList" @change="changeValue" />
    </div>
    <tsbhTextArea class="tsbhTextArea" v-model="value" @change="change" />
    <div class="botBtns button_engit">
      <label class="qt-button qtIntelligentPlotBtn" for="qtFile">打开文本文件</label>
      <input class="qt-file" id="qtFile" type="file" name="file" @change="showFile($event)" style="display:none;"/>
      <div class="qt-button qtIntelligentPlotBtn" @click="handlePlot">智能分析</div>
    </div>
    <div  class="tableTitle">
        <div class="resultTitle">解析结果</div>
        <div v-if="loading === 2" class="waitingData">加载中请稍等{{loadingDots}}</div>
        <div  v-if="loading === 3" class="waitingData">数据加载完成</div>
    </div>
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
      <div class="qt-button qtIntelligentPlotBtn" @click="handleAddPlotToMap">智能标绘</div>
      <div class="qt-button qtIntelligentPlotBtn" @click="clearPlot">清除标绘</div>
    </div>
  </div>
</template>

<script>
var mapPlotListObj = {};
let morningAndEventing;
import { findPlotTreeDataItemById } from '@p/utils'
import {getPlotData} from '@p/http/qtZnbh.js'
import pluginsManager from "@p/js/manager";

export default {
  name: "qtDevIntelligentPlot",
  props: ["http", "baseUrl"],
  data() {
    return {
        value:null,
        text3:"我情:JTJ担负进攻作战任务;1TJQ在虎尾溪突破;在建成路南侧、虎尾溪北侧一线展开向林内乡实施主要攻击;2TJQ在莉桐乡以北一线展开，向竹山镇实施辅助攻击;两TJQ的作战分界线为学府路北侧、中山高速公路、油車路之间连线，除二仑乡、土库镇外，接合部由1TJQ负责保障;JQPBQ部署在三和路区域，云29乡道附近、科虎路地域;地空导弹1Y在新社路边部署;地空导弹2Y在新崙路;地空导弹3Y在二仑乡北侧部署;敌情：蓝军1U在和平路东北侧、莿桐北路一段东侧、云林县组织防御，防御前沿在云林路段、云科路三段、莿桐北路一段东侧、和平路东北侧;蓝军1U指挥所开设在触口里;",
        value2:"1艘航空母舰部署在宫古海峡。1艘巡洋舰部署在巴士海峡。1艘核动力潜艇部署在台湾海峡。1个登陆舰部署在钓鱼岛。1个船坞登陆舰部署在澎湖岛。1个通用船舶部署在巴林塘海峡。1艘登陆艇部署汕头。1艘登陆艇部署东山县。1艘登陆艇部署金门县。1艘登陆艇部署连江县。1艘登陆艇部署连江县。1艘登陆艇部署霞浦县。1架轰炸机从台州市起飞经钓鱼岛，到巴士海峡飞行到广州。1个陆基弹道式近程导弹打击从南昌市，飞向台北市。1个陆基弹道式近程导弹打击从新余市，飞向台北市。1个陆基弹道式近程导弹打击从丽水市，飞向桃园市。1个陆基弹道式近程导弹打击从衡阳市，飞向台中市。1个陆基弹道式近程导弹打击从吉安市，飞向彰化市。1个陆基弹道式近程导弹打击从梅州市，飞向台南市。1个陆基弹道式近程导弹打击从河源市，飞向高雄市。1个陆基弹道式近程导弹打击从惠州市，飞向高雄市。1个陆基弹道式近程导弹打击从三明市，飞向台中市。",
        value1:"11月21日，蓝方的B-2型轰炸机进驻冲绳，部署阿利·伯克级驱逐舰于宫古海峡，部署“罗斯福”号航空母舰于大隅海峡。11月21日，红方在上海市部署地空导弹，派遣警-2000预警机驻扎台州市。在宁波市布设临时四级机场，在温州市洞头区布设海军基地。11月20日-22日，蓝方阿利·伯克级驱逐舰从宫古海峡出发，经钓鱼岛进入基隆港。11月21日-24日，红方“辽宁”号航空母舰从泉州市泉州港出发，经台湾海峡前往温州市洞头区基地。11月27日，蓝方“罗斯福”号航空母舰集中主要力量从大隅海峡、上海市方向进攻。11月27日，蓝方B-2型轰炸机集中主要力量从冲绳、宁波市基地方向进攻。11月27日，红方J-20歼击机集阻止蓝方B-2型轰炸机从冲绳至宁波市突破，沿南京市、杭州市、向宁波市市方向抵御进攻",
      tableHeadObj: {
        id: "表头",
        isCheck: false,
        tableHeadList: [
          {
            text: "#",
            code: "index",
          },
          {
            text: "标号名称",
            code: "plotName",
          },
          {
            text: "实体名称",
            code: "plotText",
          },
          {
            text: "位置",
            code: "location",
          },
        ],
      },
      desserts: [],
      tableChooseList: [],
      plotMapName:"未打开标绘图",
      plotObjList:{},
      loading:1,
      loadingDots: ".",
      intervalId:null,
      openPlotMap:null,
      valueNum:0,
      selectList:[{label:"示例1",value:0},{label:"示例2",value:1},{label:"示例3",value:2}]
    };
  },
    created(){
        this.PM = pluginsManager.addClass({ 
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'plotManage'
        })
        this.PM.on('activateThematicMapIdChange',e=>{ this.activateThematicMapIdLoop(e) })
        //场景切换了
        this.PM.on('scenesInfoChange',e=>{ 
            // setTimeout(() => {
            //     if (Object.values(mapPlotListObj).length) {
            //         for(let k in mapPlotListObj){
            //             mapPlotListObj[k].remove();
            //             if(this.plotMapName !== "未打开标绘图"){
            //                 QTMap.mapSDK._commandManager.do(new QTCommandRemove(QTMap.mapSDK).bindObject(mapPlotListObj[k]));
            //             }
            //             delete mapPlotListObj[k];
            //         }
            //     }
            // }, 1000);
            mapPlotListObj = {}
        })
    },
    mounted() {
          const thematicMapId = qtPluginsManager.QP.DATAPASSAGE('plotManage', 'activateThematicMapId');
          this.activateThematicMapIdLoop(thematicMapId)
          this.changeValue()
    },
    watch: {
        loading(newVal, oldVal) {
            if (newVal !== oldVal) {
                this.startLoadingDots();
            }
        },
    },
    methods: {
        startLoadingDots() {
            if (this.loading === 2) {
                 this.intervalId =  setInterval(() => {
                    this.loadingDots += ".";
                    if (this.loadingDots.length > 3) {
                        this.loadingDots = ".";
                    }
                }, 1000)}
            else{
                clearInterval(this.intervalId);
            }
        },
        change(val){},
        showFile(input){
            if(window.FileReader && input.target.files[0].type === "text/plain"){
                var file = input.target.files[0];
                var reader = new FileReader();
                reader.onload = ((event) => {
                // 显示文件
                this.value = event.target.result;
                })
                reader.readAsText(file);
            }else{
                this.$message.warning("请上传文本文件！")
            }
        },
        handlePlot(){
            if(this.value === ""){
                this.$message.warning("请打开报文文件或输入报文！");
                return
            }
            let textList = this.value.split("。")
            this.desserts = []
            this.plotObjList = {}
            this.loading = 2
            const promises = textList.map((item,index) => {
                if (item !== "") {
                    // item = encodeURIComponent(item)
                    item = item.replace(/\s+/g, '');   //去除空格和换行
                    return getPlotData(this.http, this.baseUrl, item).then(response => {
                        if (response.data && response.data.code === 200 && response.data.result) {
                            this.plotObjList = Object.assign(this.plotObjList, response.data.result.qtMapObjectList);
                            const analysisResults = response.data.result.analysisResults;
                            analysisResults.forEach((j, idx) => {
                                j.index = index + 1; // 使用传入的索引不再是按返回顺序拿index
                            });
                            this.desserts = [...this.desserts, ...analysisResults];
                        }
                    });
                }
                return Promise.resolve(); // 返回一个 resolved 的 promise
            });
            Promise.allSettled(promises).then(() => {}).finally(error => {
                this.loading = 3; 
                this.desserts.sort((a, b) => a.index - b.index);    
                this.desserts.forEach((item,index) =>{
                    item.index = index + 1
                })
            });
        },
        handleAddPlotToMap(){
            if(this.plotMapName === "未打开标绘图"){
                this.$message.warning("当前未打开标绘图，绘制标号不会保存！");
            }
            let plotList = Object.values(this.plotObjList)
            if(this.valueNum === 0){
                this.PM.M.jumpTo({
                    center:[125,28],
                    zoom:5,
                })
            }else if(this.valueNum === 1){
                this.PM.M.jumpTo({
                    center:[125,28],
                    zoom:5,
                })
            }else{
                this.PM.M.jumpTo({
                    center:[125,28],
                    zoom:5,
                })
            }
            this.dataAddToMap(plotList)
        },
        dataAddToMap(data) {
            let hasShownWarning = false;
            const datas = JSON.parse(JSON.stringify(data))
            datas.forEach((item) => {
                if (item.id) {
                    if (mapPlotListObj[item.id]) {
                        if (!hasShownWarning) { 
                            this.$message.warning("当前标绘已存在,请先点击清除标绘！");
                            hasShownWarning = true;
                        }
                    } 
                    else {
                        //fixScreenSize   不依比例尺缩放  拿到标号实例 然后把标号的这个属性修改为true
                        if(item.plotType !== "attackarrow" || (item.plotType === "attackarrow" && item.controlPoints.length > 1)){
                            var featureObj = item;
                            var plotTemp = new QTMap.QTMapObject(mapSDK, featureObj);
                            plotTemp.fixScreenSize = true
                            plotTemp._options.attributes.qtCountry = item.attributes.countryName
                            mapPlotListObj[plotTemp.id] = plotTemp;
                            plotTemp.addToMap();
                            if(this.plotMapName !== "未打开标绘图"){
                                QTMap.mapSDK._commandManager.do(new QTCommandAdd(QTMap.mapSDK).bindObject(plotTemp));
                            }
                        }
                    }
                }
            });
        },
     
        clearPlot(){
            for(let k in mapPlotListObj){
                mapPlotListObj[k].remove();
                if(this.plotMapName !== "未打开标绘图"){
                    QTMap.mapSDK._commandManager.do(new QTCommandRemove(QTMap.mapSDK).bindObject(mapPlotListObj[k]));
                }
                delete mapPlotListObj[k];
            }
        },
        handleTr(val) {0
        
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
            // let results = this.results = redata.result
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
        },
        activateThematicMapIdLoop(thematicMapId){
            if (thematicMapId !== null && qtPluginsManager.QP.DATAPASSAGE('plotManage','treeData').length ) {
                findPlotTreeDataItemById(qtPluginsManager.QP.DATAPASSAGE('plotManage','treeData'),qtPluginsManager.QP.DATAPASSAGE('plotManage','activateThematicMapId'),1,(findItem)=>{
                    this.plotMapName = findItem.name
                });
            }else{
                this.plotMapName = "未打开标绘图"
            }
        },
        changeValue(){
            if(this.valueNum === 0){
                this.value = this.value2
            }else if(this.valueNum === 1 ){
                this.value = this.value1
            }else{
                this.value = this.text3
            }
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
    margin-top: 10px;
    .tsbhTextInput{
      width: calc(100% - 95px);
      border-radius: 5px;
    }
    .resultTitleSelect{
        width: calc(100% - 95px);
        border-radius: 5px;
        height: 25px;
        font-size: 14px;
    }
  }
  .qtTxcjSystemData_table {
    flex: 1;
    overflow: hidden;
    // border: 1px solid red;
    margin-top: 20px;
    max-height: 503px;
  }
   .qtIntelligentPlotBtn {
        border: 1px solid #4d4d4d;
        background: #e6e6e6;
        border-radius: 6px;
        cursor: pointer;
        user-select: none;
        padding: 5px 8px;
        text-align: center;
    }
    .tableTitle{
        display: flex;
        align-items:flex-end ;
        .waitingData{
            margin-left: 10px;
            font-weight: 600;
        }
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