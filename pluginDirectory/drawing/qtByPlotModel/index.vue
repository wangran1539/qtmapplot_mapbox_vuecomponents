<template>
  <div class="qtByPlotModel">
    <div class="smallMode_head">自定义标号</div>
    <div class="qtByPlotModel_li">
      <div class="tsbhRadio_box">
        <tsbhRadio
          :label="item.label"
          v-model="checkRadioVal"
          :radioKey="item.value"
          @change="checkRadio(item)"
          class="tsbhMatchingLabelEditPopupDirectionRadio"
          v-for="(item, index) in types"
          :key="index"
        />
      </div>
    </div>
    <!-- <div class="qtByPlotModel_li" v-for="(item,index) in selectList" :key="index" v-show="checkRadioVal === 0">
        <label>{{item.label}}</label>
        <qtSelect
          v-model="item.value"
          :selectList="item.options"
          @change="selectChange"
          class="qtSelect"
        >
        </qtSelect>
    </div> -->
    <div class="qtByPlotModel_li" v-for="(key,value,index) in selectList" :key="index" v-show="checkRadioVal === 0">
        <label>{{selectList[value].label}}</label>
        <qtSelect
          v-model="selectList[value].value"
          :selectList="selectList[value].options"
          @change="selectChange"
          class="qtSelect"
        >
        </qtSelect>
    </div>
    <div class="qtByPlotModel_li" v-show="checkRadioVal === 0">
        <label>{{selectList.amplifier.options[selectList.amplifier.value].descriptors.label}}</label>
        <qtSelect
          v-model="selectList.amplifier.options[selectList.amplifier.value].descriptors.value"
          :selectList="selectList.amplifier.options[selectList.amplifier.value].descriptors.options"
          @change="selectChange"
          class="qtSelect"
        >
        </qtSelect>
    </div>
    <div class="qtByPlotModel_li" v-show="checkRadioVal === 0">
        <label>{{selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.label}}</label>
        <qtSelect
          v-model="selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.value"
          :selectList="selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options"
          @change="selectChange"
          class="qtSelect"
        >
        </qtSelect>
    </div>
    <div class="qtByPlotModel_li" v-show="checkRadioVal === 0">
        <label>{{selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options[getValueIndex(selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.value,selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options)].entityTypes.label}}</label>
        <qtSelect
          v-model="selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options[getValueIndex(selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.value,selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options)].entityTypes.value"
          :selectList="selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options[getValueIndex(selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.value,selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options)].entityTypes.options"
          @change="selectChange"
          class="qtSelect"
        >
        </qtSelect>
    </div>
    <div class="qtByPlotModel_li" v-show="checkRadioVal === 0">
        <label>{{selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options[getValueIndex(selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.value,selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options)].entityTypes.options[getValueIndex(selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options[getValueIndex(selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.value,selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options)].entityTypes.value,selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options[getValueIndex(selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.value,selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options)].entityTypes.options)].entitySubTypes.label}}</label>
        <qtSelect
          v-model="selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options[getValueIndex(selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.value,selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options)].entityTypes.options[getValueIndex(selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options[getValueIndex(selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.value,selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options)].entityTypes.value,selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options[getValueIndex(selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.value,selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options)].entityTypes.options)].entitySubTypes.value"
          :selectList="selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options[getValueIndex(selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.value,selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options)].entityTypes.options[getValueIndex(selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options[getValueIndex(selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.value,selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options)].entityTypes.value,selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options[getValueIndex(selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.value,selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].entities.options)].entityTypes.options)].entitySubTypes.options"
          @change="selectChange"
          class="qtSelect"
        >
        </qtSelect>
    </div>
    <div class="qtByPlotModel_li" v-show="checkRadioVal === 0">
        <label>{{selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].sectorOneModifiers.label}}</label>
        <qtSelect
          v-model="selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].sectorOneModifiers.value"
          :selectList="selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].sectorOneModifiers.options"
          @change="selectChange"
          class="qtSelect"
        >
        </qtSelect>
    </div>
    <div class="qtByPlotModel_li" v-show="checkRadioVal === 0">
        <label>{{selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].sectorTwoModifiers.label}}</label>
        <qtSelect
          v-model="selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].sectorTwoModifiers.value"
          :selectList="selectList.symbolSets.options[getValueIndex(selectList.symbolSets.value,selectList.symbolSets.options)].sectorTwoModifiers.options"
          @change="selectChange"
          class="qtSelect"
        >
        </qtSelect>
    </div>
    <div class="qtByPlotModel_li" v-show="checkRadioVal === 1">
        <label>标号代码</label>
        <qtTextInput
          class="qtTextInput"
          v-model="keyword"
          placeholder="标号代码"
          @change="inputChange"
        />
    </div>
    <div class="qtByPlotModel_li">
        <label>标号预览</label>
        <div class="qtByPlotModel_li_icon">
          <div class="plotLibraryListItemPlotItem" v-html="norIcon"></div>
        </div>
    </div>
    <div class="qtByPlotModel_li">
        <label>名称</label>
        <qtTextInput
          class="qtTextInput"
          v-model="plotName"
          placeholder="标号名称"
          @change="nameChange"
        />
    </div>
    <div class="qtByPlotModel_li">
        <label>保存类别</label>
        <qtSelect
          v-model="value"
          :selectList="options"
          @change="selectChangeSave"
          class="qtSelect"
        >
        </qtSelect>
    </div>
    <div class="botBtns button_engit">
      <div class="qt-button" @click="handelSave">保存标号</div>
    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import {getPlotIconSvg,savePlot} from '@p/http/qtZnbh.js'
import { selectList } from './data.js'

export default {
  name: "qtByPlotModel",
  props: ["http", "baseUrl"],
  data() {
    return {
      svgConfig,
      checkRadioVal: 0,
      types:[
        {
          label: "逐项输入",
          value: 0,
        },
        {
          label: "代码输入",
          value: 1,
        },
      ],
      value:542,
      options:[
        {
        value: 542,
        label: '类别一',
        },
        {
        value: 543,
        label: '类别二',
        },
        {
        value: 544,
        label: '类别三',
        },
      ],
      selectList,
      // selectList:[
      //   {
      //     label:"上下文",
      //     value:'0',
      //     options:[
      //       {
      //       value: '0',
      //       label: '0 Reality',
      //       },
      //       {
      //       value: '1',
      //       label: '1 Exercise',
      //       },
      //       {
      //       value: '2',
      //       label: '2 Simulation',
      //       },
      //     ],
      //   },
      //   {
      //     label:"标准身份",
      //     value:'0',
      //     options:[
      //       {
      //       value: '0',
      //       label: '0 Pending',
      //       },
      //       {
      //       value: '1',
      //       label: '1 Unknown',
      //       },
      //       {
      //       value: '2',
      //       label: '2 Assumed Friend',
      //       },
      //       {
      //       value: '3',
      //       label: '3 Friend',
      //       },
      //       {
      //       value: '4',
      //       label: '4 Neutral',
      //       },
      //       {
      //       value: '5',
      //       label: '5 Suspect/Joker',
      //       },
      //       {
      //       value: '6',
      //       label: '6 Hositile/Faker',
      //       },
      //     ],
      //   },
      //   {
      //     label:"符号集",
      //     value:'01',
      //     options:[
      //       {
      //       value: '01',
      //       label: '01 Air',
      //       },
      //       {
      //       value: '02',
      //       label: '02 Air Missile',
      //       },
      //       {
      //       value: '05',
      //       label: '05 Space',
      //       },
      //       {
      //       value: '06',
      //       label: '06 Space Missile',
      //       },
      //       {
      //       value: '10',
      //       label: '10 Land Units',
      //       },
      //       {
      //       value: '11',
      //       label: '11 Land Civilian',
      //       },
      //       {
      //       value: '15',
      //       label: '15 Land Equipment',
      //       },
      //       {
      //       value: '20',
      //       label: '20 Land Installation',
      //       },
      //     ],
      //   },
      //   {
      //     label:"状态",
      //     value:'0',
      //     options:[
      //       {
      //       value: '0',
      //       label: '0 Present',
      //       },
      //       {
      //       value: '1',
      //       label: '1 Planned/Anticipated/Suspect',
      //       },
      //       {
      //       value: '2',
      //       label: '2 Present/Fully Capable',
      //       },
      //       {
      //       value: '3',
      //       label: '3 present/Damaged',
      //       },
      //       {
      //       value: '4',
      //       label: '4 present/Destroyed',
      //       },
      //       {
      //       value: '5',
      //       label: '5 present/Full to Capacity',
      //       },
      //     ],
      //   },
      //   {
      //     label:"HQTFDummy",
      //     value:'0',
      //     options:[
      //       {
      //       value: '0',
      //       label: '0 Not Applicable',
      //       },
      //       {
      //       value: '1',
      //       label: '1 Feint/Dummy',
      //       },
      //       {
      //       value: '2',
      //       label: '2 Headquarters',
      //       },
      //       {
      //       value: '3',
      //       label: '3 Feint/Dummy HeadQuarters',
      //       },
      //       {
      //       value: '4',
      //       label: '4 Task Force',
      //       },
      //       {
      //       value: '5',
      //       label: '5 Feint/Dummy Task Force',
      //       },
      //       {
      //       value: '6',
      //       label: '6 Task Force Headquarters',
      //       },
      //       {
      //       value: '7',
      //       label: '7 Feint/Dummy Task Force Headquarters',
      //       },
      //     ],
      //   },
      //   {
      //     label:"放大器",
      //     value:'0',
      //     options:[
      //       {
      //       value: '0',
      //       label: '0 Not AppLicable',
      //       },
      //       {
      //       value: '1',
      //       label: '1 Echelon at brigade and below',
      //       },
      //       {
      //       value: '2',
      //       label: '2 Echelon at division and above',
      //       },
      //       {
      //       value: '3',
      //       label: '3 Equipment mobility on land',
      //       },
      //       {
      //       value: '4',
      //       label: '4 Equipment mobility on snow',
      //       },
      //       {
      //       value: '5',
      //       label: '5 Equipment mobility on water',
      //       },
      //       {
      //       value: '6',
      //       label: '6 Naval towed array',
      //       },
      //     ],
      //   },
      //   {
      //     label:"",
      //     value:'1',
      //     options:[
      //       {
      //       value: '1',
      //       label: '1 Team/Crew',
      //       },
      //       {
      //       value: '2',
      //       label: '2 Squad',
      //       },
      //       {
      //       value: '3',
      //       label: '3 Section',
      //       },
      //       {
      //       value: '4',
      //       label: '4 Platoon/Detachment',
      //       },
      //       {
      //       value: '5',
      //       label: '5 Company/Battery/Troop',
      //       },
      //       {
      //       value: '6',
      //       label: '6 Battalion/Squadron',
      //       },
      //       {
      //       value: '7',
      //       label: '7 Regiment/Group',
      //       },
      //       {
      //       value: '8',
      //       label: '8 Brigade',
      //       },
      //     ],
      //   },
      //   {
      //     label:"实体",
      //     value:'11',
      //     options:[
      //       {
      //       value: '11',
      //       label: '11 Command and Control',
      //       },
      //       {
      //       value: '12',
      //       label: 'Movement and Maneuver',
      //       },
      //       {
      //       value: '13',
      //       label: '13 Fires',
      //       },
      //       {
      //       value: '14',
      //       label: '14 Protection',
      //       },
      //       {
      //       value: '15',
      //       label: '15 Intelligence',
      //       },
      //     ],
      //   },
      //   {
      //     label:"实体类型",
      //     value:'00',
      //     options:[
      //       {
      //       value: '00',
      //       label: '00',
      //       },
      //       {
      //       value: '01',
      //       label: '01 Air Assault with Organic Lift',
      //       },
      //       {
      //       value: '02',
      //       label: '02 Air Traffic Services/Airfield Operations',
      //       },
      //       {
      //       value: '03',
      //       label: '03 Amphibious',
      //       },
      //     ],
      //   },
      //   {
      //     label:"实体型",
      //     value:'00',
      //     options:[
      //       {
      //       value: '00',
      //       label: '00',
      //       },
      //       {
      //       value: '95',
      //       label: '95 Headquarters Element',
      //       },
      //     ],
      //   },
      //   {
      //     label:"营修改1",
      //     value:'00',
      //     options:[
      //       {
      //       value: '00',
      //       label: '00',
      //       },
      //       {
      //       value: '01',
      //       label: '01 Air Mobile/Air Assault(US Only)',
      //       },
      //       {
      //       value: '02',
      //       label: '02 Area',
      //       },
      //       {
      //       value: '03',
      //       label: '03 Attack',
      //       },
      //     ],
      //   },
      //   {
      //     label:"营修改2",
      //     value:'00',
      //     options:[
      //       {
      //       value: '00',
      //       label: '00',
      //       },
      //       {
      //       value: '01',
      //       label: '01 Airborne',
      //       },
      //       {
      //       value: '02',
      //       label: '02 Arctic',
      //       },
      //     ],
      //   },
      // ],
      keyword:"",
      norIcon:svgConfig.ByPlotModelIcon,
      plotCode:"",
      plotName:"",
      amplifierVal:0,
    };
  },
  mounted() {
    // getPlotIconSvg(this.http, this.baseUrl, this.getCode()).then(res => {
    //   let newIcon = res.data.slice(res.data.indexOf('<svg'))
    //   this.norIcon = newIcon
    //   this.plotCode = this.getCode()
    // })
  },
  methods: {
    getCode(){
      let code = '10'
      code = code + this.selectList.contexts.value + this.selectList.standardIdentities.value + this.selectList.symbolSets.value + this.selectList.statuses.value + this.selectList.hqtfDummies.value + this.selectList.amplifier.value + this.selectList.amplifier.options[this.selectList.amplifier.value].value + this.selectList.symbolSets.options[this.getValueIndex(this.selectList.symbolSets.value,this.selectList.symbolSets.options)].entities.value + this.selectList.symbolSets.options[this.getValueIndex(this.selectList.symbolSets.value,this.selectList.symbolSets.options)].entities.options[this.getValueIndex(this.selectList.symbolSets.options[this.getValueIndex(this.selectList.symbolSets.value,this.selectList.symbolSets.options)].entities.value,this.selectList.symbolSets.options[this.getValueIndex(this.selectList.symbolSets.value,this.selectList.symbolSets.options)].entities.options)].entityTypes.value + this.selectList.symbolSets.options[this.getValueIndex(this.selectList.symbolSets.value,this.selectList.symbolSets.options)].entities.options[this.getValueIndex(this.selectList.symbolSets.options[this.getValueIndex(this.selectList.symbolSets.value,this.selectList.symbolSets.options)].entities.value,this.selectList.symbolSets.options[this.getValueIndex(this.selectList.symbolSets.value,this.selectList.symbolSets.options)].entities.options)].entityTypes.options[this.getValueIndex(this.selectList.symbolSets.options[this.getValueIndex(this.selectList.symbolSets.value,this.selectList.symbolSets.options)].entities.options[this.getValueIndex(this.selectList.symbolSets.options[this.getValueIndex(this.selectList.symbolSets.value,this.selectList.symbolSets.options)].entities.value,this.selectList.symbolSets.options[this.getValueIndex(this.selectList.symbolSets.value,this.selectList.symbolSets.options)].entities.options)].entityTypes.value,this.selectList.symbolSets.options[this.getValueIndex(this.selectList.symbolSets.value,this.selectList.symbolSets.options)].entities.options[this.getValueIndex(this.selectList.symbolSets.options[this.getValueIndex(this.selectList.symbolSets.value,this.selectList.symbolSets.options)].entities.value,this.selectList.symbolSets.options[this.getValueIndex(this.selectList.symbolSets.value,this.selectList.symbolSets.options)].entities.options)].entityTypes.options)].entitySubTypes.value + this.selectList.symbolSets.options[this.getValueIndex(this.selectList.symbolSets.value,this.selectList.symbolSets.options)].sectorOneModifiers.value + this.selectList.symbolSets.options[this.getValueIndex(this.selectList.symbolSets.value,this.selectList.symbolSets.options)].sectorTwoModifiers.value
      return code
    },
    getValueIndex(val,arr){
      let valNum;
      arr.forEach((item,index) => {
        if(item.value === val){
          valNum = index
        }
      })
      return valNum
    },
    checkRadio(item) {
      if(item.value === 1){
        if(this.keyword.length === 20){
          // getPlotIconSvg(this.http, this.baseUrl, this.keyword).then(res => {
          //   let newIcon = res.data.slice(res.data.indexOf('<svg'))
          //   this.norIcon = newIcon
          //   this.plotCode = this.keyword
          // })
        }
      }else{
      //   getPlotIconSvg(this.http, this.baseUrl, this.getCode()).then(res => {
      //   let newIcon = res.data.slice(res.data.indexOf('<svg'))
      //   this.norIcon = newIcon
      //   this.plotCode = this.getCode()
      // })
      }
    },
    selectChange(val){
      // getPlotIconSvg(this.http, this.baseUrl, this.getCode()).then(res => {
      //   let newIcon = res.data.slice(res.data.indexOf('<svg'))
      //   this.norIcon = newIcon
      //   this.plotCode = this.getCode()
      // })
    },
    handelSave(){
      let strIcon = JSON.stringify("'"+ this.norIcon +"'")
      strIcon.replace('xmlns=\\"http://www.w3.org/2000/svg\\" xmlns:xlink=\\"http://www.w3.org/1999/xlink\\"','')
      const size = strIcon.slice(strIcon.indexOf('width'),strIcon.indexOf('overflow'))
      const sizeArr = size.split('"')
      let data = {
        "category": "北约",
        "code": this.plotCode,
        "geomType": "点",
        "htFactor": 1,
        "html": `<div class='10:${this.plotCode}Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'>\n ${JSON.parse(strIcon).slice(1,JSON.parse(strIcon).length - 1)} \n</div>`,
        "name": this.plotName,
        "pid": this.value,
        "ver": "10",
        "width": Number(sizeArr[1].slice(0,sizeArr[1].length-1)) * 0.1,
        "height": Number(sizeArr[3].slice(0,sizeArr[3].length-1)) * 0.1,
        "xAnchor": 50,
        "yAnchor": 50,
        "animateAllow": "attack,range,action,scaleIn,scaleOut,show,fadeIn,fadeOut,moveIn,moveOut,hide,flick,wave,focus,superpose,gridentColor,motion,move,pause",
        "drawType": null,
        "rotation": 0
      }
      data.html = data.html.replace('xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"','')
      savePlot(this.http, this.baseUrl, [data]).then(res => {
        if (res.data && res.data.code === 200){
          this.$message.success("保存成功！")
        }
      })
    },
    inputChange(val){
      this.keyword = val
      if(this.keyword.length === 20){
        // getPlotIconSvg(this.http, this.baseUrl, this.keyword).then(res => {
        //   let newIcon = res.data.slice(res.data.indexOf('<svg'))
        //   this.norIcon = newIcon
        //   this.plotCode = this.keyword
        // })
      }
    },
    nameChange(val){
      this.plotName = val
    },
    selectChangeSave(val){
      this.value = val
    }
  },
};
</script>

<style lang="scss" scoped>

.qtByPlotModel {
  display: flex;
  height: calc(100% - 50px);
  background-color: rgb(243, 243, 243);
  width: 100%;
  flex-direction: column;
  overflow: hidden;
  .smallMode_head {
    color: #3074b0;
    font-weight: bold;
  }
  .qtByPlotModel_li{
    display: flex;
    justify-content: flex-start;
    font-size: 14px;
    line-height: 30px;
    margin-top: 10px;
    align-items: center;
    .tsbhRadio_box {
      flex: 1;
      display: flex;
      justify-content: end;
      ::v-deep .tsbhMatchingLabelEditPopupDirectionRadio {
        line-height: 40px;
        width: 45%;

        .tsbhRadioInput {
          width: 16px;
          height: 16px;
        }

        .tsbhRadioLabel {
          font-size: 16px;
        }
      }
    }
    label {
      width: 60px;
      text-align: center;
      margin-right: 15px;
    }
    .qtSelect {
      height: 30px;
      flex: 1;
    }
    .qtByPlotModel_li_icon{
      width: 130px;
      height: 130px;
      border: 1px solid #000;
      background-color: #fff;
      ::v-deep div {
        width: 100%;
        height: 100%;
        svg {
            width: 100%;
            height: 100%;
        }
      }
    }
    .qtTextInput {
      height: 30px;
      flex: 1;
    }
  }
  .button_engit {
    width: 70%;
    margin: 20px auto;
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