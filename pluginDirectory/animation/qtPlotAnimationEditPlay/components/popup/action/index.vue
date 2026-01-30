<template>
    <qtDialogWrapper class="qtPlotAnimationEditPlayActionPopupWrapper"
        v-if="actionItem && actionPopupConfig[actionItem] && loaded"
        :dialogTitle="actionFullName[actionItem]"
    >
        <div class="qtPlotAnimationEditPlayActionPopupContent">
            <div class="qtPlotAnimationEditPlayActionPopupItem"
                v-for="(item,index) in getPopUpList()"
                :key="index"
            >
                <div v-if="item.type === 'playControl'">
                    <div class="qtPlotAnimationEditPlayActionPopupItemContent">
                        <div class="qtPlotAnimationEditPlayActionPopupItemLabel">
                            {{ item.name }}
                        </div>
                        <qtSelect class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam[item.key]" :selectList="playControlList" :disabled=" A.insertAnimationItem || unUseCommon.includes(actionItem)"/>
                    </div>

                    <div class="qtPlotAnimationEditPlayActionPopupItemContent" v-if="actionParam[item.key] === 4">
                        <div class="qtPlotAnimationEditPlayActionPopupItemLabel">
                            开始时间
                        </div>
                        <qtTimeInput class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam['startTime']"  :disabled=" unUseCommon.includes(actionItem) "/>
                    </div>
                </div>

                <div class="qtPlotAnimationEditPlayActionPopupItemContent" v-else-if="['svgSelect','select','lineSelect','timeInput','numberInput','colorInput','getPlotInfoBtn','colorOpacity','getPlotIdBtn'].includes(item.type)">
                    <div class="qtPlotAnimationEditPlayActionPopupItemLabel" :class="{ qtPlotAnimationEditPlayActionPopupItemLabelDisabled:item.disabledKey && !actionParam[item.disabledKey] }">
                        {{ item.name }}
                    </div>
                    <qtTimeInput v-if="item.type === 'timeInput'" class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam[item.key]" :disabled="item.disabledKey && !actionParam[item.disabledKey]" />
                    <qtNumberInput v-if="item.type === 'numberInput'" class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam[item.key]" :disabled="item.disabledKey && !actionParam[item.disabledKey]" :maxNum="item.max" :minNum="item.min" :step="item.step" />
                    <qtSelect v-if="item.type === 'select'" class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam[item.key]" :selectList="item.selectList" :disabled="item.disabledKey && !actionParam[item.disabledKey]" />
                    <qtSelect v-if="item.type === 'lineSelect'" type="divLine" class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam[item.key]" :selectList="item.selectList" :disabled="item.disabledKey && !actionParam[item.disabledKey]" />
                    <qtColorEdit v-if="item.type === 'colorInput'" :http="A.R" :baseUrl="A.UC" class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam[item.key]" :colorPicker="true" :disabled="item.disabledKey && !actionParam[item.disabledKey]" />
                    <qtPlotSelect v-if="item.type === 'svgSelect'" class="qtPlotAnimationEditPlayActionPopupItemInput" type="plotType" :selectList="item.range" v-model="actionParam[item.key]" :http="A.R" :baseUrl="A.UC" :disabled="item.disabled || (item.disabledKey && !actionParam[item.disabledKey])" />
                    <div class="qtPlotAnimationEditPlayActionPopupItemInput qtPlotAnimationEditPlayActionPopupItemBtn" v-if="item.type === 'getPlotInfoBtn'" @click="getPlotInfoBtnClick(item)">
                        {{ item.btnName }}
                    </div>
                    <div class="qtPlotAnimationEditPlayActionPopupItemInput qtPlotAnimationEditPlayActionPopupItemBtn" v-if="item.type === 'getPlotIdBtn'" @click="getPlotIdBtnClick(item)">
                        {{ item.btnName}}
                    </div>
                    <qtColorEdit v-if="item.type === 'colorOpacity'" :http="A.R" :baseUrl="A.UC" class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam[item.colorKey]" :colorPicker="true" />
                    <qtNumberInput v-if="item.type === 'colorOpacity'" class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam[item.opacityKey]" :maxNum="1" :minNum="0" :step=".1"/>
                </div>

                <div v-else-if="item.type === 'scaleMode'">
                    <div class="qtPlotAnimationEditPlayActionPopupItemContent">
                        <div class="qtPlotAnimationEditPlayActionPopupItemLabel">
                            {{ item.name }}
                        </div>
                        <qtSelect class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam[item.key]" :selectList="item.selectList" @change="scaleModeChange(item.key,item.scaleKey)" />
                    </div>

                    <div class="qtPlotAnimationEditPlayActionPopupItemContent">
                        <div class="qtPlotAnimationEditPlayActionPopupItemLabel">
                            {{ item.scaleName }}
                        </div>
                        <qtNumberInput class="qtPlotAnimationEditPlayActionPopupItemInput" :maxNum="item[actionParam[item.key]].max" :minNum="item[actionParam[item.key]].min" :step="item[actionParam[item.key]].step" v-model="actionParam[item.scaleKey]" />
                    </div>
                </div>
                
                <div class="qtPlotAnimationEditPlayActionPopupItemContent" v-else-if="item.type === 'checkbox'">
                    <div class="qtPlotAnimationEditPlayActionPopupItemCheck">
                        <qtCheckBox v-model="actionParam[item.key]" :label="item.name" />
                    </div>
                </div>

                <div class="qtPlotAnimationEditPlayActionPopupItemContent" v-else-if="['checkTextInput','checkPlaceInput','checkNumberInput','checkTimeInput'].includes(item.type)">
                    <div class="qtPlotAnimationEditPlayActionPopupItemLabel">
                        <qtCheckBox v-model="actionParam[item.checkKey]" />
                        <div class="qtPlotAnimationEditPlayActionPopupItemCheckLabel" :class="{qtPlotAnimationEditPlayActionPopupItemLabelDisabled:!actionParam[item.checkKey]}">
                            {{ item.name }}
                        </div>
                    </div>
                    <qtTimeInput v-if="item.type === 'checkTimeInput'" :disabled="!actionParam[item.checkKey]" class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam[item.key]" />
                    <qtNumberInput v-if="item.type === 'checkNumberInput'" :disabled="!actionParam[item.checkKey]" class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam[item.key]" />
                    <qtNumberInput v-if="item.type === 'checkPlaceInput'" :disabled="!actionParam[item.checkKey]" class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam[item.key][0]" @change="calTimeBySpeed(actionParam)"/>
                    <qtNumberInput v-if="item.type === 'checkPlaceInput'" :disabled="!actionParam[item.checkKey]" class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam[item.key][1]" @change="calTimeBySpeed(actionParam)"/>
                    <qtTextInput v-if="item.type === 'checkTextInput'" :disabled="!actionParam[item.checkKey]" class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam[item.key]" />
                </div>

                <div v-else-if="item.type === 'superposeTimeModel'">
                    <div class="qtPlotAnimationEditPlayActionPopupItemContent" >
                        <div class="qtPlotAnimationEditPlayActionPopupItemLabel">
                            {{ item.name }}
                        </div>
                        <qtSelect class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam[item.key]" :selectList="item.selectList" />
                    </div>

                    <div class="qtPlotAnimationEditPlayActionPopupItemContent" v-if="actionParam[item.key] === 1">
                        <div class="qtPlotAnimationEditPlayActionPopupItemLabel">
                            持续时间
                        </div>
                        <qtTimeInput class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam[item.timeKey]" />
                    </div>


                </div>

                <div v-else-if="item.type === 'timeModel'">
                    <div class="qtPlotAnimationEditPlayActionPopupItemContent" >
                        <div class="qtPlotAnimationEditPlayActionPopupItemLabel">
                            {{ item.name }}
                        </div>
                        <qtSelect class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam[item.key]" :selectList="item.selectList" @change="calTimeBySpeed(actionParam)"/>
                    </div>

                    <div class="qtPlotAnimationEditPlayActionPopupItemContent" v-if="actionParam[item.key] === 'time'">
                        <div class="qtPlotAnimationEditPlayActionPopupItemLabel">
                            单次时间
                        </div>
                        <qtTimeInput class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam[item.timeKey]" />
                    </div>

                    <template v-else-if="actionParam[item.key] === 'speed'">
                        <div class="qtPlotAnimationEditPlayActionPopupItemContent">
                            <div class="qtPlotAnimationEditPlayActionPopupItemLabel">
                                基准速度
                            </div>
                            <qtSelect class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam[item.speedKey]" :selectList="speedOptionList" :defaultProps="{label:'label',value:'key'}" @change="calTimeBySpeed(actionParam)"/>
                        </div>
                        <div class="qtPlotAnimationEditPlayActionPopupItemContent">
                            <div class="qtPlotAnimationEditPlayActionPopupItemLabel">
                                倍数
                            </div>
                            <qtNumberInput class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam[item.speedNum]" :minNum="1" @change="calTimeBySpeed(actionParam)"/>
                            <qtTimeInput class="qtPlotAnimationEditPlayActionPopupItemInput" :disabled="true" v-model="actionParam[item.timeKey]" />
                        </div>
                    </template>
                </div>

                <div v-else-if="item.type === 'drawModel'">
                    <div class="qtPlotAnimationEditPlayActionPopupItemContent" >
                        <div class="qtPlotAnimationEditPlayActionPopupItemLabel">
                            {{ item.name }}
                        </div>
                        <qtSelect class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam[item.key]" :selectList="item.selectList" @change="drawModelChange(item)" />
                    </div>

                    <div v-if="actionParam[item.key] === 'line'">
                        <div class="qtPlotAnimationEditPlayActionPopupItemContent" >
                            <div class="qtPlotAnimationEditPlayActionPopupItemLabel">
                                {{ item.lineName }}
                            </div>
                            <qtSelect class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam[item.lineSelectKey]" :selectList="item.lineSelectList"  @change="drawModelLineTypeChange($event,item)" />
                        </div>

                        <div class="qtPlotAnimationEditPlayActionPopupItemContent" >
                            <div class="qtPlotAnimationEditPlayActionPopupItemLabel">
                            </div>
                            <div class="qtPlotAnimationEditPlayActionPopupItemInput qtPlotAnimationEditPlayActionPopupItemBtn" @click="drawModelLineBtn(item)">
                                {{ item.lineBtnName }}
                            </div>
                        </div>
                    </div>

                    <div v-if="actionParam[item.key] === 'obj'">
                        <div class="qtPlotAnimationEditPlayActionPopupItemContent" >
                            <div class="qtPlotAnimationEditPlayActionPopupItemLabel">
                                {{ item.objName }}
                            </div>
                            <qtTextInput class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam[item.objKey]" :disabled="true" />
                        </div>

                        <div class="qtPlotAnimationEditPlayActionPopupItemContent" >
                            <div class="qtPlotAnimationEditPlayActionPopupItemLabel">
                                
                            </div>
                            <div class="qtPlotAnimationEditPlayActionPopupItemInput qtPlotAnimationEditPlayActionPopupItemBtn" @click="drawModelObjBtn(item)">
                                {{ item.objBtnName }}
                            </div>
                        </div>

                        <div class="qtPlotAnimationEditPlayActionPopupItemContent" >
                            <div class="qtPlotAnimationEditPlayActionPopupItemLabel">
                                {{ item.heightName }}
                            </div>
                            <qtSelect class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="actionParam[item.heightSelectKey]" :selectList="item.heightSelectList"/>
                        </div>
                    </div>
                </div>

                <div class="qtPlotAnimationEditPlayActionPopupItemContent" v-else-if="item.type === 'li'">
                    <div class="qtPlotAnimationEditPlayActionPopupItemLi">
                        {{ item.name }}
                    </div>
                </div>

                <div class="qtPlotAnimationEditPlayActionPopupItemContent" v-else>
                    <div class="qtPlotAnimationEditPlayActionPopupItemLabel">
                        {{ item.name }}
                    </div>
                    <div class="qtPlotAnimationEditPlayActionPopupItemInput">
                        类型{{item.type}}
                    </div>
                </div>
            </div>
        </div>

        <div class="qtPlotAnimationEditPlayActionPopupFooter">
            <div class="qtPlotAnimationEditPlayActionPopupFooterBtn" @click="submitClick">
                确定
            </div>
            <div class="qtPlotAnimationEditPlayActionPopupFooterBtn" @click="closeClick">
                取消
            </div>
        </div>
    </qtDialogWrapper>
</template>

<script>
import pluginsManager from '@p/js/manager'
import { extDataKeys, notSubmitDirectly, actionFullName, playControlList, actionPopupConfig, commonActionPopupConfig, actionDefaultValue, commonActionDefaultValue, unUseCommon ,speedOptionList,singleLoopActionList} from '../../../js/config/enum'

export default {
    props:['actionItem','popupData','A','playTime'],
    watch:{
        async actionItem(){
            this.loaded = false
            if(this.actionItem && actionPopupConfig[this.actionItem]){
                // this.A.AP.createSnapshot()                                                                            
                this.setSelectPlot()
                await this.setDefaultVal()
                this.initByType()
                this.submitByType()
                this.loaded = true
            }
        }
    },
    data(){
        return{
            unUseCommon,
            loaded:false,
            playControlList,
            actionPopupConfig,
            actionFullName,
            actionParam:{},
            config:{ isPopup:false , defaultParams: 'lasted' }, //isPopup 是否弹窗 defaultParams:lasted 最近 default 默认 
            speedFactor:1,// 速度系数
            speedOptionList
        }
    },
    created(){
        this.A.on('changeActionPopupConfig', (config) => {
            this.config = config
        })
        this.MV = pluginsManager.addClass({
            CLASS: "mapViewAdmin",
        });
        this.MV.on("userConfigListChange",e=>{
            for (const key in e.defaultSpeedSetting) {
                if(key === "speedFactor"){
                    this.speedFactor = e.defaultSpeedSetting[key]
                    return
                }
                const option =this.speedOptionList.find(o=>o.key === key)
                option && (option.value = e.defaultSpeedSetting[key])
            }
        })
    },
    methods:{
        setSelectPlot(){
            if(this.popupData){
                this.A.setSelectPlot(this.popupData.props.targetObjectId)
            }else{
                this.A.setSelectPlot()
            }
        },
        submitByType(){
            if(this.popupData)return
            if(this.config.isPopup) return
            if(!notSubmitDirectly.includes(this.actionItem)){
                this.submitClick()
            }
        },
        drawModelChange(item){
            if(this.actionParam[item.key] === 'line'){
               const linePlot = this.A.drawModelLineAddToMap(this.actionParam[item.lineKey])
               linePlot?.on("shapechanged",(val)=> this.handleLineChange(val,item))
            }
        },
        initByType(){
            if(!["deform","morph"].includes(this.actionItem) && notSubmitDirectly.includes(this.actionItem)){
                this.A.IU.setDefaultInteraction(true,true)
            }
            if(unUseCommon.includes(this.actionItem) && this.popupData){
                this.A.setTimePlay(this.popupData.props.startTime)
            }
            if(singleLoopActionList.includes(this.actionItem) && this.popupData){
                let countCode = this.actionItem==="flick"?'flickerNum':'loopCount'
                this.actionParam.singleTime=this.actionParam.lapsedTime/this.actionParam[countCode]
            }
            this.getPopUpList().forEach(item=>{
                if(item.type === 'li'){
                    if(item.liType === 'controlPoints')this.liControlPoints(item)
                    if(item.liType === 'shapeEdit')this.liShapeEdit(item)
                }
                if(item.type === 'drawModel'){
                    this.drawModelChange(item)
                }
                if(item.type === 'getPlotIdBtn'){
                    this.A.drawTargetLineAddToMap(item,this.actionParam)
                }
            })
        },
        liControlPoints(item){
            this.$message("请调整控制点实现变形!")
            const interaction = this.A.IU.changeControlPoints(true, this.A.selectPlot)
            const { controlPoints } = this.A.MU.getPlotInfo(this.A.selectPlot)
            this.actionParam[item.key] = JSON.stringify(controlPoints)
            interaction.on('controlpointupdated',  (context, object)=> {
                if (object && object.controlPoints) {
                    this.actionParam[item.key] = JSON.stringify(object.controlPoints)
                }
            })
        },
        liShapeEdit(item){
            this.$message("请调整占领区控制点实现演变!")
            const interaction = this.A.IU.changeShapeEdit(true, this.A.selectPlot)
            interaction.on('willStop',((context, interaction)=>{
                this.actionParam[item.key] = JSON.stringify([{
                    geom:interaction.getMaskedGeom(),
                    controlPoints:interaction.getControlPoints(),
                    geomBeforeMask:interaction.getGeomBeforeMask()
                }])
            }))
        },
        getPlotIdBtnClick(item){
            this.$message.info('单击地图或图上标号完成标定。')
            this.A.IU.onceClick(e=>{
                this.actionParam[item.positionKey] = null
                this.actionParam[item.plotIdKey] = null
                if(e.type === 'lnglat'){
                    this.actionParam[item.positionKey] = JSON.stringify(e.lnglat)
                }
                if(e.type === 'plot'){
                    this.actionParam[item.plotIdKey] = e.plot.id
                    this.actionParam[item.positionKey] = JSON.stringify(e.plot.controlPoints)
                }
                this.A.drawTargetLineAddToMap(item,this.actionParam)
            })
        },
        drawModelObjBtn(item){
            this.$message.info('单击选择图上标号。')
            this.A.IU.selectPlot(plot=>{
                if(this.A.MU.getPlotType(plot) === "Point"){
                    this.$message.warning("请选择线面类标号")
                    return
                }
                this.A.IU.setDefaultInteraction()
                this.$set(this.actionParam,item.objKey,plot.attributes.plotName)
                this.$set(this.actionParam,item.objIdKey,plot.id)
                this.$set(this.actionParam,item.objLineKey,plot.geometry.coordinates)
                this.$set(this.actionParam,item.objLineControlPointsKey,plot.controlPoints)
            })
        },
        drawModelLineBtn(item){
            const { center } = this.A.MU.getPlotInfo(this.A.selectPlot)
            this.$message.info('单击绘制路径，双击结束绘制。')
            this.A.IU.drawLine(this.actionParam[item.lineSelectKey]).then(res=>{
                this.actionParam[item.lineControlPointsKey] = res.properties.coordinates
                this.actionParam[item.lineKey] = res.geometry.coordinates
                const linePlot = this.A.drawModelLineAddToMap(this.actionParam[item.lineKey])
                this.A.IU.setDefaultInteraction(true)
                this.calTimeBySpeed(this.actionParam)
                linePlot?.on("shapechanged",(val)=> this.handleLineChange(val,item))
            })
            window._PlotDraw.points.push(center)
        },
        drawModelLineTypeChange(val,item){
            if(!this.actionParam[item.lineControlPointsKey] || !this.actionParam[item.lineKey]) return
            const drawLineType = val === 'curve'?QTMap.PlotTypes.CURVE_ARROW:QTMap.PlotTypes.POLYLINE_ARROW;
            let lineFeature = {
                geometry:{ coordinates:this.actionParam[item.lineKey], type:"LineString" },
                properties:{ coordinates:this.actionParam[item.lineControlPointsKey], isplot:true, },
                type:"Feature"
            }
            PlotUtils.curvePolylineTransform(lineFeature, drawLineType)
            this.actionParam[item.lineControlPointsKey] = lineFeature.properties.coordinates
            this.actionParam[item.lineKey] = lineFeature.geometry.coordinates
            const linePlot = this.A.drawModelLineAddToMap(this.actionParam[item.lineKey])
            this.calTimeBySpeed(this.actionParam)
            linePlot?.on("shapechanged",(val)=> this.handleLineChange(val,item))
        },
        handleLineChange(val,item){
            this.actionParam[item.lineControlPointsKey] = val.controlPoints
            this.actionParam[item.lineKey] = val.controlPoints
        },
        getPlotInfoBtnClick(item){
            const nowSelectPlot = this.A.MU.getSelectPlot()
            if(nowSelectPlot){
                const plotInfo = JSON.parse(JSON.stringify(this.A.MU.getPlotInfo(nowSelectPlot)))
                this.actionParam[item.position] = plotInfo.center
                this.actionParam[item.angle] = plotInfo.rotation
                this.actionParam[item.scale] = plotInfo.scale
                this.calTimeBySpeed(this.actionParam)
            }
        },
        closeClick(){
            if(notSubmitDirectly.includes(this.actionItem))this.A.IU.setDefaultInteraction(true)
            // this.A.AP.recoverSnapshot()
            // if(e&&this.A.AP.isPlay)this.A.AP.readyPlay()
            this.A.drawModelLineRemove()
            this.$emit('close')
        },
        submitClick() {
            this.A.setDataByType(this.actionItem, this.actionParam)//在closeClick 前面，getPlotInfo 在interaction 恢复之前获取状态
            if(this.A.emptyJudge(this.actionItem, this.actionParam))return
            this.closeClick()
            const copyParam = JSON.parse(JSON.stringify(this.actionParam))
            this.getPopUpList().forEach(item=>{
                if(item.disabledKey){
                    if(!copyParam[item.disabledKey]){
                        delete copyParam[item.key]
                    }
                }
                if(item.type === 'drawModel'){
                    if(copyParam[item.moveModel] === 'line'){
                        delete copyParam[item.objIdKey]
                        delete copyParam[item.objKey]
                    }
                    if(copyParam[item.moveModel] === 'obj'){
                        delete copyParam[item.lineKey]
                        delete copyParam[item.lineSelectKey]
                    }
                }
                if(item.type === 'superposeTimeModel'){
                    if(copyParam[item.key] === 0){
                        if(item.bindTimeKeys){
                            item.bindTimeKeys.forEach(i=>{
                                if(item.ifFadeInKey&&copyParam[item.ifFadeInKey]===true){
                                    copyParam[i] = copyParam['fadeInLastTime']
                                }else{
                                    copyParam[i] = 0
                                }
                            })
                        }
                        if(item.countKey && item.oneTimeKey){
                            copyParam['lapsedTime'] = copyParam[item.countKey] * copyParam[item.oneTimeKey]
                        }
                    }
                    if(copyParam[item.key] === 1){
                        if(item.bindTimeKeys){
                            item.bindTimeKeys.forEach(i=>{
                                copyParam[i] = copyParam[item.timeKey]
                            })
                        }
                        if(item.countKey && item.oneTimeKey){
                            copyParam['lapsedTime'] = copyParam[item.timeKey] + copyParam[item.countKey] * copyParam[item.oneTimeKey]
                        }
                    }
                }
                if(item.key === "timeModel"){
                    this.calTimeBySpeed(copyParam)
                }
            })
            for(let i in copyParam){
                if(Array.isArray(copyParam[i])){
                    copyParam[i] = JSON.stringify(copyParam[i])
                }
            }
            this.A.isMoveBotton = !this.popupData
            if(copyParam.playControl === 5){//当前演播时刻
                copyParam.startTime = this.playTime
            }
            let extData = {}
            if(copyParam.extData){
                extData = copyParam.extData
            }
            extDataKeys.forEach(item=>{
                if(copyParam.hasOwnProperty(item)){
                    extData[item] = copyParam[item]
                }
            })
            copyParam.extData = extData
            if(this.popupData){
                this.A.editAnimation(this.actionItem,copyParam)
            }else{
                this.A.saveAnimation(this.actionItem,copyParam)
            }    
        },
        // 基于速度及距离计算时间
        calTimeBySpeed(param){
            const item = this.getPopUpList().find(p=>p.type === "timeModel")
            if(!item) return
            if(param[item.key]!=="speed") return
            let lineArray = []
            if(this.actionItem === "motion"){
                lineArray = [param.startPosition,param.endPosition]
            }else if(this.actionItem === "move" && param.moveModel === "line" && param.line){
                lineArray = param.line
            }else{
                return
            }
            const line = turf.lineString(lineArray)
            let distance = turf.length(line)
            // 单个动作的速度 = （选择的基准速度 × 速度系数 ） × 倍数
            const option = this.speedOptionList.find(o=>o.key === param[item.speedKey])
            const speed = option.value*this.speedFactor*param[item.speedNum]
            // 节转千米/小时
            if(option.unit === "knots") distance*=1.852
            // 距离/速度
            param[item.timeKey] = distance/speed*60*60000
        },
        getPopUpList(){
            if(unUseCommon.includes(this.actionItem)){
                return this.actionPopupConfig[this.actionItem]
            }else{
                return [...commonActionPopupConfig,...this.actionPopupConfig[this.actionItem]]
            }
        },
        scaleModeChange(key,scaleKey){
            let scaleDefaultDict = {
                scaleIn:{'放大':0.1,'缩小':3},
                scaleOut:{'放大':3,'缩小':0.1},
            }
            this.actionParam[scaleKey] = scaleDefaultDict[this.actionParam.type][this.actionParam[key]]
        },
        async setDefaultVal(){
            let actionParamTemp = {}
            if(this.popupData){
                actionParamTemp = {
                    ...commonActionDefaultValue,
                    ...actionDefaultValue[this.actionItem],
                    ...this.A.U.filterObjectNull(this.popupData.props)
                }
                if(actionParamTemp.playControl === 5)actionParamTemp.playControl = 4

            }else{
                actionParamTemp = await this.getDefaultVal()
            }
            for(let i in actionParamTemp){
                if(this.A.U.isJsonArrayString(actionParamTemp[i])){
                    actionParamTemp[i] = JSON.parse(actionParamTemp[i])
                }
            }
            this.actionParam = actionParamTemp
        },
        async getDefaultVal(){
            let lastAnimationVal = {}
            if(this.config.defaultParams === 'lasted')lastAnimationVal =  await this.A.H.getLastedActionConfig(this.actionItem)
            return {
                ...commonActionDefaultValue,
                ...actionDefaultValue[this.actionItem],
                ...lastAnimationVal,
                ...this.A.getDefaultDataByType(this.actionItem),
                ...this.A.getPlayControlByInsertAnimation()
            }
        }
    }
}
</script>

<style lang='scss' scoped>
.qtPlotAnimationEditPlayActionPopupWrapper{
    width: 300px;
    .qtPlotAnimationEditPlayActionPopupContent{
        padding: 20px 20px 10px 20px;
        .qtPlotAnimationEditPlayActionPopupItem{
            .qtPlotAnimationEditPlayActionPopupItemContent{
                margin-bottom: 6px;
                height: 30px;
                display: flex;
                .qtPlotAnimationEditPlayActionPopupItemLabel{
                    width: 64px;
                    margin-right: 6px;
                    display: flex;
                    align-items: center;
                    justify-content: right;
                    .qtPlotAnimationEditPlayActionPopupItemCheckLabel{
                        margin-left: 6px;
                    }
                }
                .qtPlotAnimationEditPlayActionPopupItemLi{
                    display: flex;
                    align-items: center;
                    position: relative;
                    padding-left: 18px;
                    &::before{
                        content: ' ';
                        width: 6px;
                        height: 6px;
                        border-radius: 50%;
                        background: #000;
                        position: absolute;
                        left: 4px;
                        top: 50%;
                        transform: translateY(-50%);
                    }
                }
                .qtPlotAnimationEditPlayActionPopupItemLabelDisabled{
                    color:rgb(192, 196, 204);
                    cursor: not-allowed;
                }
                .qtPlotAnimationEditPlayActionPopupItemInput{
                    flex: 1;
                }
                .qtPlotAnimationEditPlayActionPopupItemBtn{
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    background: #e6e6e6;
                    border: 1px solid #141414;
                    border-radius:6px;
                    cursor: pointer;
                    user-select: none;
                }
                .qtPlotAnimationEditPlayActionPopupItemCheck{
                    display: flex;
                    align-items: center;
                }
            }
        }
    }

    .qtPlotAnimationEditPlayActionPopupFooter{
        display: flex;
        padding: 0 20px 20px 20px;
        .qtPlotAnimationEditPlayActionPopupFooterBtn{
            flex: 1;
            height: 26px;
            display: flex;
            justify-content: center;
            align-items: center;
            border:1px solid #000;
            border-radius: 6px;
            margin: 0 24px;
            background: #e6e6e6;
            cursor: pointer;
            user-select: none;
        }
    }
}
</style>
