<template>
   <qtDialogWrapper class="actionPopup" :dialogTitle="defaultConfig.title" @close="close">
    <div class="actionPopupContainer">
      <div v-for="(item,index) in defaultConfig.options"
           :key="index">
        <!-- 数字输入框 -->
        <div class="actionPopupItem"
             v-if="item.type==='numberInput' && (!item.showCondition||(item.showCondition&&item.showCondition(defaultInfo)))">
          <div class="actionPopupItemLabel">
            {{item.name}}
          </div>
          <div class="actionPopupItemContent">
            <qtNumberInput class="actionPopupItemInput"
                             :step="0.1"
                             :maxNum='item.relationKey?(defaultInfo[item.relationKey]&&item.max(defaultInfo[item.relationKey])?item.max(defaultInfo[item.relationKey]):1):item.max'
                             :minNum='item.relationKey?(defaultInfo[item.relationKey]&&item.min(defaultInfo[item.relationKey])?item.min(defaultInfo[item.relationKey]):0):item.min'
                             v-model="defaultInfo[item.key]" />
          </div>
        </div>

        <!-- 文本输入框 -->
        <div class="actionPopupItem"
             v-if="item.type==='textInput'">
          <div class="actionPopupItemLabel">
            {{item.name}}
          </div>
          <div class="actionPopupItemContent">
             <qtTextInput
                class="actionPopupItemInput"
                v-model="defaultInfo[item.key]"/>
          </div>
        </div>
        <!-- 时长输入框 -->
        <div class="actionPopupItem"
             v-if="item.type==='timeInput'&& (!item.showCondition||(item.showCondition&&item.showCondition(defaultInfo)))">
          <div class="actionPopupItemLabel">
            {{item.name}}
          </div>
          <div class="actionPopupItemContent">
            <tsbhTimeInput v-model="defaultInfo[item.key]"
                           :pattern="`{h}:{i}:{s}`"
                           class="actionPopupItemInput" />
          </div>
        </div>
        <!-- 带checkbox的时长输入框 -->
        <div class="actionPopupItem"
             v-if="item.type==='checkTimeInput'">
          <div class="actionPopupItemLabel">
            <input type="checkbox"
                   v-model="item.checked">
            {{item.name}}
          </div>
          <div class="actionPopupItemContent">
            <tsbhTimeInput v-model="defaultInfo[item.key]"
                           :pattern="`{h}:{i}:{s}`"
                           class="actionPopupItemInput" />
          </div>
        </div>
        <!-- 带checkbox的文本输入框 -->
        <div class="actionPopupItem"
             v-if="item.type==='checkTextInput'">
          <div class="actionPopupItemLabel">
            <input type="checkbox"
                   v-model="item.checked">
            {{item.name}}
          </div>
          <div class="actionPopupItemContent">
             <qtTextInput
                class="actionPopupItemInput"
                v-model="defaultInfo[item.key]"/>
          </div>
        </div>
        <!-- 带checkbox的数字输入框 -->
        <div class="actionPopupItem"
             v-if="item.type==='checkNumberInput'">
          <div class="actionPopupItemLabel">
            <input type="checkbox"
                   v-if="item.relationControl"
                   v-model="relationControl[item.relationControlKey]">
            <input type="checkbox"
                   v-else
                   v-model="item.checked">
            {{item.name}}
          </div>
          <div class="actionPopupItemContent">
            <span v-if="item.valueName"
                  class="valueName">{{item.valueName}}</span>
            <qtNumberInput class="actionPopupItemInput"
                             :maxNum="item.max"
                             :minNum="item.min"
                             :step="0.1"
                             v-model="defaultInfo[item.key]" />
                             
          </div>
        </div>
        <!--带checkbox 的经纬度输入框  -->
        <div class="actionPopupItem"
             v-if="item.type==='checkPlaceInput'">
          <div class="actionPopupItemLabel">
            <input type="checkbox"
                   v-if="item.relationControl"
                   v-model="relationControl[item.relationControlKey]">
            <input type="checkbox"
                   v-else
                   v-model="item.checked">
            {{item.name}}
          </div>
          <div class="actionPopupItemContent">
             <qtNumberInput class="actionPopupItemInput"
                             :step="0.1"
                             :minNum="item.min"
                             :maxNum="item.max"
                             v-model="defaultInfo[item.key][0]" />
            <qtNumberInput class="actionPopupItemInput"
                             :step="0.1"
                             :minNum="item.min"
                             :maxNum="item.max"
                             v-model="defaultInfo[item.key][1]" />
          </div>
        </div>
        <!-- 动作动画转动 -->
        <div class="actionPopupItem actionPopupItem1"
             v-if="item.type==='actionrotate'">
          <div class="actionPopupItemLabel">
            <input type="checkbox"
                   v-model="defaultInfo[item.key]">
            {{item.name}}
          </div>
          <div class="actionPopupItemContent">
            <div v-for="(ite,ind) in item.list"
                 :key="ind"
                 class="actionPopupItemSize">
              <template v-if="ite.type==='numberInput'">
                <span class="valueName1"
                      :class="{'valueName1Disabled':!defaultInfo[item.key]}">{{ite.name}}</span>
                 <qtNumberInput class="actionPopupItemInput"
                                 :maxNum="ite.max"
                                 :minNum="ite.min"
                                 :disabled="!defaultInfo[item.key]"
                                 :step="0.1"
                                 v-model="defaultInfo[ite.key]" />
              </template>
              <template v-if="ite.type==='select'">
                <span class="valueName1"
                      :class="{'valueName1Disabled':!defaultInfo[item.key]}">{{ite.name}}</span>
                  <qtSelect v-model="defaultInfo[ite.key]" :disabled="!defaultInfo[item.key]" class="actionPopupItemSelect" :selectList="ite.selectList" />
              </template>

            </div>

          </div>
        </div>
        <!-- 选择框 -->
        <div class="actionPopupItem"
             v-if="item.type==='select'&& (!item.showCondition||(item.showCondition&&item.showCondition(defaultInfo)))">
          <div class="actionPopupItemLabel">
            {{item.name}}
          </div>
           <div class="actionPopupItemContent">
            <qtSelect v-model="defaultInfo[item.key]" class="actionPopupItemSelect" :selectList="item.selectList" />
          </div>
        </div>

        <div class="actionPopupItem"
             v-if="item.type==='svgSelect'&& (!item.showCondition||(item.showCondition&&item.showCondition(defaultInfo)))">
          <div class="actionPopupItemLabel">
            {{item.name}}
          </div>
          <div class="actionPopupItemContent">
             <qtPlotSelect
               class="actionPopupItemSelect"
               type="plotType"
               v-model="defaultInfo[item.key]"
               :http="http"
               :baseUrl="baseUrl"
             />
          </div>
        </div>
        <!-- 颜色输入框 -->
        <div class="actionPopupItem"
             v-if="item.type==='colorInput'">
          <div class="actionPopupItemLabel">
            {{item.name}}
          </div>
          <div class="actionPopupItemContent">
            <qtColorEdit :http="http" :baseUrl="baseUrl" class="qtColorBox"
                        v-model="defaultInfo[item.key]"
                        :colorPicker="true" />
          </div>
        </div>
        <!-- 数值范围输入框 -->
        <div class="actionPopupItem"
             v-if="item.type==='numberRangeInput'">
          <div class="actionPopupItemLabel">
            {{item.name}}
          </div>
          <div class="actionPopupItemContent">
            <qtNumberInput class="actionPopupItemInput"
                             :step="0.1"
                             :maxNum='defaultInfo[item.key1]?defaultInfo[item.key1]:item.max'
                             :minNum='item.min'
                             v-model="defaultInfo[item.key]" />
            <qtNumberInput class="actionPopupItemInput"
                             :step="0.1"
                             :maxNum='item.max'
                             :minNum='defaultInfo[item.key]?defaultInfo[item.key]:item.min'
                             v-model="defaultInfo[item.key1]" />
          </div>
        </div>
        <!--checkbox选择框  -->
        <div class="actionPopupItem"
             v-if="item.type==='singleCheckbox'">
          <div class="actionPopupItemLabel">
          </div>
          <div class="actionPopupItemContent">
            <input type="checkbox"
                   :disabled="item.relationKey?(item.disabled?item.disabled(defaultInfo[item.relationKey]):false):(item.disabled?item.disabled:false)"
                   v-model="defaultInfo[item.key]">
            <span :class="{'textEnable':true,'textDisabled':item.relationKey?(item.disabled?item.disabled(defaultInfo[item.relationKey]):false):(item.disabled?item.disabled:false)}">{{item.name}}</span>
          </div>
        </div>
        <!-- 按钮 -->
        <div class="actionPopupItem"
             :class="{'colunmTwoLabel':item.name,'colunmTwo':!item.name}"
             v-if="item.type==='btns'&& (!item.showCondition||(item.showCondition&&item.showCondition(defaultInfo)))">
          <div v-if="item.name"
               class="actionPopupItemLabel">
            {{item.name}}
          </div>
          <div class="btn"
               v-for="(ite,ind) in  item.btnList"
               :key="ind"
               @click="btnClick(ite)"
               :style="{'background':ite.disabled?'#ccc':'#c4d6e4'}">
            <span>{{ite.name}}</span>
          </div>
        </div>
        <!-- 仅label -->
        <div class="actionPopupItem"
             style="height:auto;"
             v-if="item.type==='onlyLabel'">
          <div class="actionPopupItemLabel">
            {{item.name}}
          </div>
        </div>

      </div>
    </div>
    <div class="actionPopupFooter">
      <div class="actionPopupBtn"
           @click="submitData">
        确定
      </div>
      <div class="actionPopupBtn"
           @click="closePopup">
        取消
      </div>
    </div>
  </qtDialogWrapper>

  
</template>

<script>
import Enum from "@p/js/qtSimuationBroadcastEnum"
export default {
  props: ['http', 'baseUrl','defaultConfig', 'defaultData'],
  data () {
    return {
      Enum,
      defaultInfo: {},
      relationControl: {
        positionChecked: false,
        angleChecked: false,
        scaleChecked: false
      },
    }
  },
  created () {
    this.initDefaultInfo(this.defaultData);
    this.plotSelectItem = window.QTMap.mapSDK._selectSet.objectArray[0];
  },
  mounted () {
    if (this.defaultConfig.type === "deform") {
      this.$message("请调整控制点实现变形!")
      this.deformCount = 0
      this.controlInteraction = new QTMap.QTDynamicShapeEditInteraction(mapSDK, (feature, tool) => {
        console.log("控制点", feature[0].properties);
        if (feature[0] && feature[0].properties) {
          if (!this.doneDeform) {
            this.doneDeform = true;
            this.defaultInfo.deformControls = []
          }
          this.deformCount++
          this.defaultInfo.deformControls.push(feature[0].properties.controlPoints);
        }
      })
      this.controlInteraction.noSaveUpdate=true;//控制点变化不保存
      mapSDK._interactionManager.startInteraction(this.controlInteraction, true);
    }
  },
  methods: {
    initDefaultInfo (val) {
      if (val && val.id) {
        this.defaultInfo = val;
        for (let i = 0; i < this.defaultConfig.options.length; i++) {
          //默认值回显
          if (this.defaultConfig.options[i].defaultValue && this.defaultInfo[this.defaultConfig.options[i].key] !== 0 && this.defaultInfo[this.defaultConfig.options[i].key] !== false && !this.defaultInfo[this.defaultConfig.options[i].key]) {
            let value = this.defaultConfig.options[i].defaultValue;
            this.$set(this.defaultInfo, this.defaultConfig.options[i].key, value)
          }
          if (JSON.stringify(this.defaultConfig.options[i].defaultValue) === '[]') {
            // this.defaultConfig.options[i].defaultValue = JSON.parse(this.defaultConfig.options[i].defaultValue) ? JSON.parse(this.defaultConfig.options[i].defaultValue) : [];
            this.defaultInfo[this.defaultConfig.options[i].key]=JSON.parse(this.defaultInfo[this.defaultConfig.options[i].key]) ? JSON.parse(this.defaultInfo[this.defaultConfig.options[i].key]) : [];
          }
          if (this.defaultConfig.options[i].type === 'timeInput') {
            if (this.defaultInfo[this.defaultConfig.options[i].key]) {
              this.defaultInfo[this.defaultConfig.options[i].key] = new Date(Number(this.defaultInfo[this.defaultConfig.options[i].key]) + 57600000);
            } else {
              this.defaultInfo[this.defaultConfig.options[i].key] = new Date(57600000);
            }
          }
          else if (this.defaultConfig.options[i].type === 'checkTimeInput') {
            if (this.defaultInfo[this.defaultConfig.options[i].key]) {
              this.defaultConfig.options[i].checked = true;
              this.defaultInfo[this.defaultConfig.options[i].key] = new Date(Number(this.defaultInfo[this.defaultConfig.options[i].key]) + 57600000);
            } else {
              this.defaultConfig.options[i].checked = false;
              this.defaultInfo[this.defaultConfig.options[i].key] = new Date(57600000);

            }
          } else if (this.defaultConfig.options[i].type === 'checkNumberInput' || this.defaultConfig.options[i].type === "checkTextInput") {
            if (this.defaultConfig.options[i].relationControl) {
              this.relationControl[this.defaultConfig.options[i].relationControlKey] = this.defaultInfo[this.defaultConfig.options[i].key] ? true : false
            } else {
              this.defaultConfig.options[i].checked = this.defaultInfo[this.defaultConfig.options[i].key] ? true : false;
            }
          }
          else if (this.defaultConfig.options[i].type === 'checkPlaceInput') {
            if (this.defaultInfo[this.defaultConfig.options[i].key] && this.defaultInfo[this.defaultConfig.options[i].key] !== "[]") {
              if (this.defaultConfig.options[i].relationControl) {
                this.relationControl[this.defaultConfig.options[i].relationControlKey] = true
              } else {
                this.defaultConfig.options[i].checked = true;
              }
              this.defaultInfo[this.defaultConfig.options[i].key] = JSON.parse(this.defaultInfo[this.defaultConfig.options[i].key]);
            } else {
              if (this.defaultConfig.options[i].relationControl) {
                this.relationControl[this.defaultConfig.options[i].relationControlKey] = false
              } else {
                this.defaultConfig.options[i].checked = false;
              }
              this.defaultInfo[this.defaultConfig.options[i].key] = [0, 0]
            }
          }  
          if(this.defaultConfig.options[i].key === 'line'){
            let controlPoints=JSON.parse(this.defaultInfo[this.defaultConfig.options[i].key]);
            this.linePlotObject= this.lineAddToMap(controlPoints);
          }
         else if(this.defaultConfig.options[i].key === 'endPos'){
            let controlPoints=JSON.parse(this.defaultInfo[this.defaultConfig.options[i].key]);
            var obj = window.mapSDK.getObjFromMapById(val.targetObjectId) 
            var center= this.getObjCenter(obj)
            this.linePlotObject= this.lineAddToMap([center,controlPoints]);
          }
        }
      } else {
        for (let i = 0; i < this.defaultConfig.options.length; i++) {
          if (this.defaultConfig.options[i].defaultValue || this.defaultConfig.options[i].defaultValue === false || this.defaultConfig.options[i].defaultValue === 0) {
            let value = this.defaultConfig.options[i].defaultValue
            this.$set(this.defaultInfo, this.defaultConfig.options[i].key, value)
          }
          if (this.defaultConfig.options[i].defaultValue1 || this.defaultConfig.options[i].defaultValue1 === false || this.defaultConfig.options[i].defaultValue1 === 0) {
            let value = this.defaultConfig.options[i].defaultValue1
            this.$set(this.defaultInfo, this.defaultConfig.options[i].key1, value)
          }
          if (this.defaultConfig.options[i].list && this.defaultConfig.options[i].list.length > 0) {
            this.defaultConfig.options[i].list.forEach(item => {
              if (item.defaultValue || item.defaultValue === false || item.defaultValue === 0) {
                let value = item.defaultValue;
                this.$set(this.defaultInfo, item.key, value)
              }
            });
          }
        }
        if(window.PlotDict&&this.plotSelectItem&&this.plotSelectItem._options.attributes&&this.plotSelectItem._options.attributes.plotVerCode&&window.mapSDK.getDataFromPlotDict(this.plotSelectItem._options.attributes.plotVerCode)
        &&window.mapSDK.getDataFromPlotDict(this.plotSelectItem._options.attributes.plotVerCode).animation){
          let animation=JSON.parse(window.mapSDK.getDataFromPlotDict(this.plotSelectItem._options.attributes.plotVerCode).animation)
          if(animation[this.defaultConfig.type]){
            let options= animation[this.defaultConfig.type][0].options
            for(let key in options){
              this.$set(this.defaultInfo, key, options[key])
            }
            console.log(222222,this.defaultInfo)
          }
        }
      }
    },
    btnClick (ite) {
      switch (ite.name) {
        case "绘制路径":
          this.drawPath();
          break;
        case "标定瞄准点":
          this.setAimPoint()
          break;
        case "选择对象":
          this.selectObj();
          break
        case "当前状态": {
          this.getPositionAngleSize(ite)
          break
        }
      }
    },
    //绘制路径
    drawPath () {
      if (!this.plotSelectItem) {
        this.$message.success('标号选择失效!')
        return
      }
      if (!this.defaultInfo['lineType']) {
        this.$message.success('请选择路径类型!')
        return
      }
      this.$message.success('请开始绘制！')
        this.drawLine(this.defaultInfo['lineType'], this.plotSelectItem, (res,object) => {
        this.linePlotObject=object;
        QTMap.mapSDK._interactionManager.startInteraction(
            new QTMap.QTDynamicEditInteraction(QTMap.mapSDK)
        )
      },QTMap.mapSDK)
    },
    drawLine(type, plot, callBack, mapSDK) {
      var _this=this;
      if(this.linePlotObject&&this.linePlotObject.remove)this.linePlotObject.remove()
      var plotTypes = type == 'curve' ? QTMap.PlotTypes.CURVE_ARROW : QTMap.PlotTypes.POLYLINE_ARROW
      mapSDK._interactionManager.startInteraction(
      new QTMap.QTDrawPlotInteraction(mapSDK, plotTypes, function (feature) {
        if (!PlotUtils.drawCurveLayer) {
          PlotUtils.drawCurveLayer = new QTMap.QTLayer(mapSDK)
        }
       var plotTemp= _this.lineAddToMap(feature.geometry.coordinates)
        if (feature && callBack) {
          callBack(feature.geometry.coordinates,plotTemp)
        }
      })
    )
    if (plot) {
      var coor = undefined
      if (PlotUtils.checkIsPoint(plot)) {
        coor = plot._options.geometry.coordinates
      } else {
        coor = calculationCenterPolygon(plot._boundarybox)
      }
      window._PlotDraw.points.push(coor)
    }
    function calculationCenterPolygon (boundarybox) {
      var rt = boundarybox.max
      var lb = boundarybox.min
      return [(rt[0] + lb[0]) / 2, (rt[1] + lb[1]) / 2]
    }
    },
    lineAddToMap(coordinates){
      if(this.linePlotObject&&this.linePlotObject.remove)this.linePlotObject.remove()
        var featureObj = {
          "id": QTMap.QTMapUtils.createUUID(),//唯一值
          "plotType": "polyline",//绘制类型
          "controlPoints": //目标控制点坐标
            coordinates,
          "styles": [//必填
            {
              "rtti": "QTLineStyle",//线单元
              "options": {
                "line-color": "blue",//线颜色-建议16进制或者rgb格式
                "line-width": 5,//线宽度
                "line-dasharray": [1, 1],//虚线的间隔比例,如果为[1,0]则绘制的是实线
                'line-opacity': 0.5,//线透明度
              }
            }
          ]
        }
        var plotTemp = new QTMap.QTMapObject(mapSDK, featureObj);
        plotTemp.addToMap()
        return plotTemp
    },
    //标定瞄准点
    setAimPoint () {
      this.$message.warning("开启点击地图获取瞄准点!");
      window.map.on("click", this.aimPointClickHandler)
    },
    aimPointClickHandler (e) {
      let lngLat = [e.lngLat.lng, e.lngLat.lat];
      this.defaultInfo.endPos = JSON.stringify(lngLat);
      var center = this.getObjCenter(this.plotSelectItem)
      this.linePlotObject=this.lineAddToMap([center, lngLat]);
    },
    aimObjClickHandler (param, sender) {
      if (sender && sender.objectArray && sender.objectArray[0] && sender.objectArray[0]._options && sender.objectArray[0]._options.controlPoints) {
        let controlPoints = sender.objectArray[0]._options.controlPoints
        this.defaultInfo.endPos = JSON.stringify(controlPoints);
        var selectObjCenter = this.getObjCenter(sender.objectArray[0]);
        var center = this.getObjCenter(this.plotSelectItem)
        this.linePlotObject= this.lineAddToMap([center, selectObjCenter])
      }
    },
    //选择对象
    selectObj () {
      this.$message.warning("开启选择地图上的标号对象!");
      window.mapSDK._selectSet.EventSelectSetChanged.addEventHandler((this.aimObjClickHandler));
    },
    //获取位置角度大小
    getPositionAngleSize (item) {
      var obj = QTMap.mapSDK._selectSet.getObject(0);
      var objJson
      if (obj) {
        objJson = obj.toJson()
      }
      var center = this.getObjCenter(obj)
      if (center) this.defaultInfo[item.type + 'Position'] = center
      let style
      if (objJson && objJson.properties && objJson.properties.styles) {
        let symbol = objJson.properties.styles.find(item => item.rtti === 'QTSymbolStyle');
        style = symbol ? symbol.options : null
      }
      if (style && style.rotation) { this.defaultInfo[item.type + 'Angle'] = Number(Number(style.rotation).toFixed(2)) } else {
        this.defaultInfo[item.type + 'Angle'] = 0
      };
      if (style && style.scale) { this.defaultInfo[item.type + 'Scale'] = Number(Number(style.scale).toFixed(2)) } else {
        this.defaultInfo[item.type + 'Scale'] = 0
      }
    },
    //获取对象中心点
    getObjCenter (obj) {
      var center
      if (PlotUtils.checkIsPoint(obj)) {
        center = [Number(Number(obj._options.geometry.coordinates[0]).toFixed(2)), Number(Number(obj._options.geometry.coordinates[1]).toFixed(2))]
      } else {
        if (obj && obj.boundarybox) {
          var rt = obj.boundarybox.max
          var lb = obj.boundarybox.min
          center = [Number(Number((rt[0] + lb[0]) / 2).toFixed(2)), Number(Number((rt[1] + lb[1]) / 2).toFixed(2))]
        }
      }
      return center
    },
    //取消控制点
    cancelControlPoints () {
      if (this.controlInteraction) {
        this.controlInteraction = undefined;
        QTMap.mapSDK._interactionManager.startInteraction(
          new QTMap.QTDynamicEditInteraction(QTMap.mapSDK)
        )
      }
    },
    closePopup () {
      if (mapSDK && mapSDK._interactionManager && mapSDK._interactionManager.framework && mapSDK._interactionManager.framework.plotExtension && mapSDK._interactionManager.framework.plotExtension._plotEditTool && mapSDK._interactionManager.framework.plotExtension._plotEditTool.plotDraw.deactivate) {
        mapSDK._interactionManager.framework.plotExtension._plotEditTool.plotDraw.deactivate()
      }
      this.cancelControlPoints()
      window.map.off("click", this.aimPointClickHandler)
      window.mapSDK._selectSet.EventSelectSetChanged.removeEventHandler((this.aimObjClickHandler));
      if(this.linePlotObject&&this.linePlotObject.remove)this.linePlotObject.remove()//路径的取消
      this.$emit('close')
    },
    close(val){
      this.$emit('close')
    },
    submitData () {
      let returnData = JSON.parse(JSON.stringify(this.defaultInfo));
      for (let i = 0; i < this.defaultConfig.options.length; i++) {
        if (this.defaultConfig.options[i].type === 'timeInput' && this.defaultInfo[this.defaultConfig.options[i].key]) {
          returnData[this.defaultConfig.options[i].key] = this.defaultInfo[this.defaultConfig.options[i].key].getTime() - 57600000;
        }
        else if (this.defaultConfig.options[i].type === 'checkTimeInput') {
          if (this.defaultConfig.options[i].checked && this.defaultInfo[this.defaultConfig.options[i].key]) {
            returnData[this.defaultConfig.options[i].key] = this.defaultInfo[this.defaultConfig.options[i].key].getTime() - 57600000;
          } else {
            returnData[this.defaultConfig.options[i].key] = 0
          }
        } else if (this.defaultConfig.options[i].type === 'checkNumberInput') {
          if (!this.defaultConfig.options[i].relationControl) {
            if (!this.defaultConfig.options[i].checked && this.defaultInfo[this.defaultConfig.options[i].key]) {
              returnData[this.defaultConfig.options[i].key] = 0
            }
          } else {
            if (!this.relationControl[this.defaultConfig.options[i].relationControlKey] && this.defaultInfo[this.defaultConfig.options[i].key]) {
              returnData[this.defaultConfig.options[i].key] = 0
            }
          }
        } else if (this.defaultConfig.options[i].type === 'checkTextInput') {
          if (!this.defaultConfig.options[i].checked && this.defaultInfo[this.defaultConfig.options[i].key]) {
            returnData[this.defaultConfig.options[i].key] = ""
          }

        }
        else if (this.defaultConfig.options[i].type === 'checkPlaceInput') {
          if (!this.defaultConfig.options[i].relationControl) {
            if (!this.defaultConfig.options[i].checked && this.defaultInfo[this.defaultConfig.options[i].key]) {
              returnData[this.defaultConfig.options[i].key] = []
            }
          } else {
            if (!this.relationControl[this.defaultConfig.options[i].relationControlKey] && this.defaultInfo[this.defaultConfig.options[i].key]) {
              returnData[this.defaultConfig.options[i].key] = []
            }
          }
          if (this.defaultInfo[this.defaultConfig.options[i].key]) {
            returnData[this.defaultConfig.options[i].key] = JSON.stringify(returnData[this.defaultConfig.options[i].key])
          }
        }
        if(this.defaultConfig.options[i].key==='line'){
           if(this.linePlotObject&&this.linePlotObject._options) returnData['line']=this.linePlotObject._options.controlPoints;
           if(!returnData['line']||returnData['line'].length<=0){
           this.$message("请先绘制路径或导入轨迹线!")
           return
           }else{
            returnData['line']=JSON.stringify(returnData['line'])
           }
        }
      }

      if (this.defaultConfig.type === "deform") {
        if (!this.defaultInfo.deformControls || this.defaultInfo.deformControls.length <= 0) {
          this.$message("请改变控制点变形!");
          return
        } else {
          if (typeof (this.defaultInfo.deformControls) !== "string") {
            returnData.deformControls = JSON.stringify(this.defaultInfo.deformControls);
          }
          if (this.deformCount && this.deformCount > 0) {
            returnData['lapsedTime'] = 1000 * this.deformCount
          }
        }
      }
      if (this.defaultConfig.type === "motion") {
        if (Object.values(this.relationControl).every(item => item === false)) {
          this.$message.warning("位置、角度、大小至少选择一项!")
          return
        }
      }
      if (this.defaultConfig.type === "action" || this.defaultConfig.type === "attack" || (this.defaultConfig.type === "range" && this.defaultInfo.shapeType === 'sector' && this.defaultInfo.shapeHead !== "0")) {
        if (!this.defaultInfo.endPos) {
          if (this.defaultInfo.shapeHead === "2") {
            this.$message.warning("请选择对象!")
          } else {
            this.$message.warning("请标定瞄准点!")
          }
          return
        }
      }
      if (returnData.id) {
        this.$emit('editData', returnData)
      } else {
        this.$emit('submitData', returnData)
      }
      this.closePopup()
    }
  }
}
</script>

<style lang="scss" scoped>
.actionPopup {
   width: 400px;
  .actionPopupContainer {
    padding: 20px;
    padding-bottom: 0;
    .actionPopupItem {
      display: flex;
      height: 30px;
      align-items: center;
      margin-bottom: 10px;
      .actionPopupItemLabel {
        width: 80px;
        text-align: right;
        padding-right: 10px;
      }
      .textEnable{
        padding-left: 6px;
      }
      .textDisabled {
        color: #ccc;
        display: flex;
        align-items: center;
        padding-left: 6px;
        cursor: no-drop;
      }

      .actionPopupItemContent {
        height: 100%;
        flex: 1;
        display: flex;
        position: relative;
        align-items: center;

        ::v-deep .actionPopupItemInput {
          flex: 1;
          height: 100%;
          .timeContent{
            border-radius: 6px;
          }
        }
        .qtColorBox{
          width: 24%;
          height: 100%;
        }
        .valueName {
          margin-right: 10px;
        }

        .actionPopupItemSelect {
          height: 100%;
          flex: 1;
        }
      }
      .btn {
        border: 1px solid #7f93b7;
        background: #c5d5e3;
        text-align: center;
        padding: 6px;
        cursor: pointer;
      }
    }
    .actionPopupItem1 {
      height: auto;
      .actionPopupItemContent {
        flex-direction: column;
        grid-gap: 10px;
        .actionPopupItemSize {
          width: 100%;
          height: 30px;
          display: flex;
          .valueName1 {
            width: 40px;
          }
          .valueName1Disabled {
            color: #e8e8e8;
          }
        }
      }
    }
    .colunmTwo {
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-gap: 10px;
    }
    .colunmTwoLabel {
      display: grid;
      grid-template-columns: auto 1fr;
    }
  }
   .actionPopupFooter {
    display: flex;
    justify-content: center;
    grid-gap: 30px;
    margin: 20px 0;
    .actionPopupBtn {
      text-align: center;
      padding: 6px 36px;
      cursor: pointer;
      background: #e6e6e6;
      user-select: none;
      border: 1px solid grey;
      border-radius: 8px;
    }
  }
}
</style>