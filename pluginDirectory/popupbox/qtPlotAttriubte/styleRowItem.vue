<template>
    <div class="qtPlotAttriubtePlotStyleRowItem"
        v-if="isLoad"
        :style="getItemStyle()"
    >
        <div class="qtPlotAttriubtePlotStyleRowItemMarker" v-show="isDisable">

        </div>
        <div class="qtPlotAttriubtePlotStyleRowItemMarker" v-if="modelValue.countryColorInfo && ['color'].includes(item.type)" :style="`background:${modelValue.countryColorInfo.color};`">
            {{ modelValue.countryColorInfo.singleName }}
        </div>
        <div v-if="styleUiConfig[item.type] === styleUiConfig.text">
            {{ item.name }}
        </div>

        <qtTextInput class="qtPlotAttriubteStyleEditRowItemUi"
            v-if="styleUiConfig[item.type] === styleUiConfig.textInput"
            v-model="itemValue"
            @change="styleChange"
        />

        <tsbhTextArea class="qtPlotAttriubteStyleEditRowItemUi qtPlotAttriubteStyleEditRowItemUiTextArea"
            v-if="styleUiConfig[item.type] === styleUiConfig.textArea"
            v-model="itemValue"
            @change="styleChange"
        />

        <qtColorEdit class="qtPlotAttriubteStyleEditRowItemUi qtPlotAttriubteStyleEditRowItemUiColor"
            v-if="styleUiConfig[item.type] === styleUiConfig.color"
            :http="http" :baseUrl="baseUrl"
            :colorPicker="true"
            @change="styleChange"
            @colorPreview="unSaveStyleChange"
            v-model="itemValue"
        />

        <div class="qtPlotAttriubteStyleEditRowItemUi" v-if="styleUiConfig[item.type] === styleUiConfig.sliderNumber">
            <tsbhSlider class="qtPlotAttriubteStyleEditRowItemUiItem qtPlotAttriubteStyleEditRowItemUiItemSlider"
                v-model="itemValue"
                :minNum="item.range && item.range[0]"
                :maxNum="item.range && item.range[1]"
                @change="unSaveStyleChange"
                @upChange="styleChange"
            />
            <qtNumberInput class="qtPlotAttriubteStyleEditRowItemUiItem"
                v-model="itemValue"
                :unit="item.unit"
                :minNum="item.range && item.range[0]"
                :maxNum="item.range && item.range[1]"
                :step="item.step"
                @change="styleChange"
                ref="numberInput"
                @focus="inputFocus"
            />
        </div>

        <qtSelect class="qtPlotAttriubteStyleEditRowItemUi"
            v-if="styleUiConfig[item.type] === styleUiConfig.lineSelect"
            type="divLine"
            v-model="itemValue"
            :selectList="item.range"
            @change="styleChange"
        />
        <qtSelect class="qtPlotAttriubteStyleEditRowItemUi"
            v-if="styleUiConfig[item.type] === styleUiConfig.select"
            v-model="itemValue"
            :selectList="item.range"
            @change="styleChange"
        />

        <qtNumberInput class="qtPlotAttriubteStyleEditRowItemUi"
            v-if="styleUiConfig[item.type] === styleUiConfig.numberInput"
            v-model="itemValue"
            :unit="item.unit"
            :minNum="item.range && item.range[0]"
            :maxNum="item.range && item.range[1]"
            :step="item.step"
            @change="styleChange"
            ref="numberInput"
            @focus="inputFocus"
        />

        <div class="qtPlotAttriubteStyleEditRowItemUi" v-if="styleUiConfig[item.type] === styleUiConfig.doubleNumberInput && itemValue && itemValue.length">
            <qtNumberInput class="qtPlotAttriubteStyleEditRowItemUiItem"
                v-for="(v,i) in itemValue" :key="i"
                v-model="itemValue[i]"
                :unit="item.unit"
                :minNum="item.range && item.range[0]"
                :maxNum="item.range && item.range[1]"
                :step="item.step"
                @change="styleChange(i)"
                ref="numberInput"
                @focus="inputFocus"
            />
        </div>

        <qtArrayInput class="qtPlotAttriubteStyleEditRowItemUi"
            v-if="styleUiConfig[item.type] === styleUiConfig.arrayInput"
            v-model="itemValue"
            @change="styleChange"
        />

        <tsbhEditGradientPopup class="qtPlotAttriubteStyleEditRowItemBox"
            v-if="styleUiConfig[item.type] === styleUiConfig.gradient && gradientValue.length"
            v-model="gradientValue"
            :http="http" :baseUrl="baseUrl"
            :defaultSelectIndex="gradientSelectIndex"
            @change="styleChange"
            @selectIndexChange="selectIndexChange"
        />

        <qtPlotSelect class="qtPlotAttriubteStyleEditRowItemUi"
            v-if="styleUiConfig[item.type] === styleUiConfig.plotSelect"
            v-model="itemValue"
            :selectList="item.range"
            @change="styleChange"
        />

        <qtPlotSelect class="qtPlotAttriubteStyleEditRowItemUi"
            v-if="styleUiConfig[item.type] === styleUiConfig.plotTypeSelect"
            type="plotType"
            v-model="itemValue"
            :http="http" :baseUrl="baseUrl"
            :selectList="item.range"
            @change="styleChange"
        />

        <qtRichTextAttribute v-if="styleUiConfig[item.type] === styleUiConfig.richText"
            sliderNumber
            v-model="itemValue"
            @change="styleChange"
        />

        <qtImageAttribute
            v-if="styleUiConfig[item.type] === styleUiConfig.imagePath"
            v-model="itemValue"
            :http="http" :baseUrl="baseUrl"
            @change="styleChange"
        />

        <qtGraphEditor class="qtPlotAttriubteStyleEditRowItemBox" 
            v-if="styleUiConfig[item.type] === styleUiConfig.curveEdit"
            :value="itemValue"
            :portionsData="portionsData"
            @styleChange="styleChange"
        />

        <tsbhCheckbox  v-if="styleUiConfig[item.type] === styleUiConfig.check"
            :range="item.range"
            v-model="itemValue"
            @change="styleChange"
        />

        <tsbhCheckbox  v-if="styleUiConfig[item.type] === styleUiConfig.connectionCheck"
            v-model="itemValue"
            @change="styleChange"
        />

        <qtThreeMoudel  class="qtPlotAttriubteStyleEditRowItemThreeMoudel" 
            v-if="styleUiConfig[item.type] === styleUiConfig.moudel && itemValue !== null && modelTexture !== null"
            :http="http" :baseUrl="baseUrl"
            :itemValue="itemValue"
            :item="item"
            :modelTexture="modelTexture"
            @styleChange="emitStyleChange"
        />

        <selectNumber class="qtPlotAttriubteStyleEditRowItemUi"
            v-if="styleUiConfig[item.type] === styleUiConfig.selectNumber"
            v-model="itemValue"
            :selectList="item.range"
            @change="styleChange"
            :step="item.step"
            ref="selectNumber"
        />
    </div>
</template>

<script>
import qtThreeMoudel from './threeDMoudel.vue'
import selectNumber from './selectNumber.vue'

export default {
    props:['item', 'modelValue', 'E', 'baseUrl', 'http', 'isDisable', 'gradientSelectIndex'],
    components:{ qtThreeMoudel, selectNumber },
    data(){
        return{
            isLoad:false,
            itemValue:null,
            modelTexture:null,
            gradientValue:[],
            refreshFlag:null,
            styleUiConfig:{
                "text": "文字",
                "textInput": "文本输入框",
                "textArea": "文本域输入框",
                "color": "颜色",
                "sliderNumber": "滑块数值选择器",
                "select": "下拉",
                "lineSelect": "线型下拉",
                "numberInput": "数值调整框",
                "doubleNumberInput": "双数值调整框",
                "arrayInput": "数组输入框",
                "gradient": "渐变色",
                "plotSelect": "标号下拉",
                "plotTypeSelect": "标号分类下拉",
                "richText": "富文本",
                "imagePath": "图片路径",
                "moudel": "模型",
                "model": "模型",
                "curveEdit": "曲线编辑",
                "check": "复选框",
                "connectionCheck":"关联节点名称的复选框",
                "selectNumber":"下拉与数值联动",
            },
            portionsData:[],
            timer:'',
        }
    },
    created(){
        this.E.on('refreshValue',e=>{
            this.refreshValue()
        })
        this.E.on('beforeRefresh',e=>{
            this.isLoad = false
        })
    },
    methods:{
        selectIndexChange(index){
            this.E.emit('selectIndexChange',index)
        },
        styleChange(value, isPreview){
            if(this.refreshFlag)return
            const copyValue = JSON.parse(JSON.stringify(value))
            if(this.item.type === 'gradient'){
                let colors = [], positions = []
                copyValue.sort((a,b)=>{return a.position - b.position}).forEach(v=>{
                    colors.push(this.rgba2hex(v))
                    positions.push(v.position/100)
                })
                if(this.gradientColor.join('-') === colors.join('-') && this.gradientPositions.join('-') === positions.join('-')){

                }else{
                    this.emitStyleChange({ value:colors, item:{ ...this.item, "defaultValue": this.item.defaultColors, "styleNodes": this.item.colorStyleNodes }, isPreview })
                    this.emitStyleChange({ value:positions, item:{ ...this.item, "defaultValue": this.item.defaultPositions, "styleNodes": this.item.positionStyleNodes }, isPreview })
                }
            }else if(this.item.type === 'doubleNumberInput'){
                const copyItemValue = JSON.parse(JSON.stringify(this.itemValue))
                this.emitStyleChange({ value:copyItemValue, item:this.item })
            }else{
                this.emitStyleChange({ value:copyValue, item:this.item })
            }
        },
        inputFocus(){
            this.$refs.numberInput.changeScoFn = (e)=>{
            clearTimeout(this.timer)
            if(e.wheelDelta > 0){
              this.$refs.numberInput.numberInputAddClick()
            }else{
              this.$refs.numberInput.numberInputReduceClick()
            }
            this.timer =  setTimeout(()=>{
              this.$refs.numberInput.$refs.nmberInputIndex.focus()
            },500)
          }
        },
        emitStyleChange(param){
            if(this.item.type === 'select'){
                const selectItem = this.item.range.find(v=>v.value === param.value)
                if(selectItem && selectItem.styleNodes){
                    this.$emit('styleChange', { value:selectItem.nodeValue || selectItem.value, item:{ ...this.item, "styleNodes": selectItem.styleNodes } })
                }
            }
            if(this.item.type === 'plotSelect'){
                if(this.item.valueDict){
                    param.value = this.item.valueDict[param.value]
                }
            }
            this.$emit('styleChange', param)
        },
        unSaveStyleChange(e){
            this.emitStyleChange({ value:e, item:this.item , isPreview:true})
        },
        refreshValue(dvKey = 'defaultValue', ivKey = 'itemValue', flag){
            this.refreshTimeOut()
            const dv = this.item[dvKey]
            const mvKeys = Object.keys(this.modelValue)
            if(this.getOtherTypeValue(mvKeys)){

            }else if(dv){
                this[ivKey] = this.deepKey(this.getItemModelValue(dv),dv.key.split('.'))
            }else{
                if(this.item.type !== 'text')console.error('配置错误',this.item)
            }
            this.isLoad = true
            if(this.item.type === 'moudel' && !flag){
                this.refreshValue('defaultValue2','modelTexture',true)
            }
        },
        getItemModelValue(dv){
            const mvKeys = Object.keys(this.modelValue)
            if(mvKeys.includes(dv.panelId)){
                return this.modelValue[dv.panelId]
            }else if(mvKeys.includes(dv.indexs.join('-'))){
                return this.modelValue[dv.indexs.join('-')]
            }
        },
        deepKey(obj,key){
            if(!obj){
                console.error(`错误modelValue pluginDirectory/popupbox/qtPlotAttriubte/styleRowItem.vue`)
                return 'error'
            }
            const copyKey = JSON.parse(JSON.stringify(key))
            if(key.length === 1){
                return obj[key[0]]
            }else{
                const itemKey = copyKey.shift()
                return this.deepKey(obj[itemKey],copyKey)
            }
        },
        getOtherTypeValue(mvKeys){
            let returnFlag = true
            if(this.item.type === 'gradient'){
                this.refreshGradientValue(mvKeys)
            }else if(this.item.type === 'plotSelect' && this.item.valueDict){
                const itemValue = this.getItemModelValue(this.item.defaultValue)[this.item.defaultValue.key]
                for(let i in this.item.valueDict){
                    if(JSON.stringify(this.item.valueDict[i]) === JSON.stringify(itemValue)){
                        this.itemValue = i
                    }
                }
            }else{
                returnFlag = false
            }
            return returnFlag
        },
        refreshTimeOut(){
            clearTimeout(this.refreshFlag)
            this.refreshFlag = setTimeout(()=>{
                this.refreshFlag = null
            },100)
        },
        refreshGradientValue(mvKeys){
            let returnList = [], colors, positions
            const dc = this.item.defaultColors
            const dp = this.item.defaultPositions
            if(mvKeys.includes(dc.panelId)){
                colors = this.modelValue[dc.panelId][dc.key]
                positions = this.modelValue[dp.panelId][dp.key]
            }else{
                colors = this.modelValue[dc.indexs.join('-')][dc.key]
                positions = this.modelValue[dp.indexs.join('-')][dp.key]
            }
            this.gradientColor = colors
            this.gradientPositions = positions
            for(let i=0;i<colors.length;i++){
                returnList.push({ ...this.hex2rgba(colors[i]), position:positions[i] * 100 })
            }
            this.gradientValue = returnList
        },
        getItemStyle(){
            const widthStyle = this.item.width ? 'width:' + this.item.width + '%;' : (this.styleUiConfig[this.item.type] === this.styleUiConfig.text ? '' : 'flex:1;')
            const ml = `margin-left:${this.item.marginLeft?this.item.marginLeft:'2'}%;`
            const mr = `margin-right:${this.item.marginRight?this.item.marginRight:'2'}%;`
            return `${widthStyle}${ml}${mr}`
        },
        hex2rgba(color){
            const hex = color.replace('#','')
            const r = parseInt(hex.substring(0,2),16)
            const g = parseInt(hex.substring(2,4),16)
            const b = parseInt(hex.substring(4,6),16)
            const alphaHex = hex.substring(6,8)
            const alph = parseInt(alphaHex,16) / 255
            return {
                color:`rgb(${r},${g},${b})`,
                transparent:Math.round(alph * 100)
            }
        },
        rgba2hex(item){
            const rgbValue = item.color.replaceAll(' ','').substring(item.color.indexOf('(')+1,item.color.lastIndexOf(')')).split(',')
            const r = parseInt(rgbValue[0].trim())
            const g = parseInt(rgbValue[1].trim())
            const b = parseInt(rgbValue[2].trim())

            const hexR = r.toString(16).padStart(2,'0')
            const hexG = g.toString(16).padStart(2,'0')
            const hexB = b.toString(16).padStart(2,'0')

            var alphaHex = Math.round(item.transparent / 100 * 255).toString(16).padStart(2,'0')
            return `#${hexR}${hexG}${hexB}${alphaHex}`
        }
    }
}
</script>

<style lang="scss" scoped>
.qtPlotAttriubtePlotStyleRowItem{
    display: flex;
    position: relative;
    .qtPlotAttriubtePlotStyleRowItemMarker{
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        bottom: 0;
        z-index: 3;
        cursor: no-drop;
        display: flex;
        justify-content: center;
        align-items: center;
        color: #fff;
    }
    .qtPlotAttriubteStyleEditRowItemUi{
        flex: 1;
        display: flex;
        align-items: center;
        width: 0;
        height: 30px;
        .qtPlotAttriubteStyleEditRowItemUiItem{
            flex: 1;
            height: 100%;
            margin-right: 10px;
            &:last-child{
                margin: 0;
            }
        }
        
        .qtPlotAttriubteStyleEditRowItemUiItemSlider{
            padding-right: 6px;
        }
        















    }
    .qtPlotAttriubteStyleEditRowItemBox{
        width: 100%;
    }
    .qtPlotAttriubteStyleEditRowItemThreeMoudel{
        flex: 1;
        display: flex;
        align-items: center;
        width: 0;
        height: 70px;
        justify-content: space-between;
    }
    .qtPlotAttriubteStyleEditRowItemUiTextArea{
        height: 60px;
        border-radius: 6px;
    }
    .qtPlotAttriubteStyleEditRowItemUiColor{
        margin-top: 4px;
        height: 28px;
    }

}
</style>