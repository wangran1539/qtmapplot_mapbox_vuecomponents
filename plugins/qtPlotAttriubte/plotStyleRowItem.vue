<template>
    <div class="plotStyleRowItem">
        <qtTextInput
            v-if="styleUiConfig[item.type] === styleUiConfig.textInput"
            v-model="newValue"
            @change="styleChange($event,item)"
            class="qtPlotAttriubteStyleEditRowItemUi"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
        />

        <tsbhTextArea
            v-if="styleUiConfig[item.type] === styleUiConfig.textArea"
            v-model="newValue"
            @change="styleChange($event,item)"
            class="qtPlotAttriubteStyleEditRowItemUi qtPlotAttriubteStyleEditRowItemUiTextArea"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
        />

        <qtColorEdit :http="http" :baseUrl="baseUrl"
            v-if="styleUiConfig[item.type] === styleUiConfig.color"
            :colorPicker="true"
            :isColorByCountry="isColorByCountry"
            :selectCountry='selectCountry.country'
            @change="styleChange($event,item)"
            v-model="newValue"
            class="qtPlotAttriubteStyleEditRowItemUi qtPlotAttriubteStyleEditRowItemUiColor"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
        />

        <div 
            v-if="styleUiConfig[item.type] === styleUiConfig.sliderNumber" 
            class="qtPlotAttriubteStyleEditRowItemUi"
        >
            <tsbhSlider
                @change="styleChange($event,item)"
                v-model="newValue"
                class="qtPlotAttriubteStyleEditRowItemUiItem qtPlotAttriubteStyleEditRowItemUiItemSlider"
                :minNum="item.range && item.range[0]"
                :maxNum="item.range && item.range[1]"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
            />
            <qtNumberInput
                @change="styleChange($event,item)"
                v-model="newValue"
                class="qtPlotAttriubteStyleEditRowItemUiItem"
                :unit="item.unit"
                :minNum="item.range && item.range[0]"
                :maxNum="item.range && item.range[1]"
                :step="item.step"
                :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
            />
        </div>

        <qtSelect
            v-if="styleUiConfig[item.type] === styleUiConfig.select"
            v-model="newValue"
            @change="styleChange($event,item)"
            class="qtPlotAttriubteStyleEditRowItemUi"
            :selectList="item.range"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
        />

        <qtPlotSelect
            v-if="styleUiConfig[item.type] === styleUiConfig.plotSelect"
            v-model="newValue"
            @change="styleChange($event,item)"
            class="qtPlotAttriubteStyleEditRowItemUi"
            :selectList="item.range"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
        />

        <qtPlotSelect
            v-if="styleUiConfig[item.type] === styleUiConfig.plotTypeSelect"
            type="plotType"
            v-model="newValue"
            @change="styleChange($event,item)"
            class="qtPlotAttriubteStyleEditRowItemUi"
            :http="http"
            :baseUrl="baseUrl"
            :selectList="item.range"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
        />

        <qtNumberInput
            v-if="styleUiConfig[item.type] === styleUiConfig.numberInput"
            v-model="newValue"
            @change="styleChange($event,item)"
            class="qtPlotAttriubteStyleEditRowItemUi"
            :unit="item.unit"
            :minNum="item.range && item.range[0]"
            :maxNum="item.range && item.range[1]"
            :step="item.step"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
        />
        <div
            v-if="styleUiConfig[item.type] === styleUiConfig.doubleNumberInput" 
            class="qtPlotAttriubteStyleEditRowItemUi"
        >
            <qtNumberInput
                v-for="(j,i) in modelValue[item.defaultValue.panelId][item.defaultValue.key]"
                :key="i"
                @change="styleChange(modelValue[item.defaultValue.panelId][item.defaultValue.key],item)"
                v-model="newValue[i]"
                class="qtPlotAttriubteStyleEditRowItemUiItem"
                :unit="item.unit"
                :minNum="item.range && item.range[0]"
                :maxNum="item.range && item.range[1]"
                :step="item.step"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
            />
            <!-- <qtNumberInput
                @change="styleChange(modelValue[item.defaultValue.panelId][item.defaultValue.key],item)"
                v-model="newValue[1]"
                class="qtPlotAttriubteStyleEditRowItemUiItem"
                :unit="item.unit"
                :minNum="item.range && item.range[0]"
                :maxNum="item.range && item.range[1]"
                :step="item.step"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
            /> -->
        </div>

        <qtArrayInput
            v-if="styleUiConfig[item.type] === styleUiConfig.arrayInput"
            v-model="newValue"
            @change="styleChange($event,item)"
            class="qtPlotAttriubteStyleEditRowItemUi"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
        />
        <qtRichTextAttribute
            v-if="styleUiConfig[item.type] === styleUiConfig.richText"
            sliderNumber
            v-model="newValue"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
            @change="styleChange($event,item)"></qtRichTextAttribute>
        <div
            v-if="styleUiConfig[item.type] === styleUiConfig.text"
            :class="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled ? 'qtPlotAttriubteStyleEditRowItemUiTextDisable' : 'qtPlotAttriubteStyleEditRowItemUiText'"
        >
            {{ item.name }}
        </div>

        <tsbhEditGradientPopup
            class="qtPlotAttriubteStyleEditRowItemBox"
            v-model="gradientValue"
            @change="gradientChange($event,item)"
            v-if="styleUiConfig[item.type] === styleUiConfig.gradient && gradientValue"
            :http="http"
            :baseUrl="baseUrl"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
        />
        <qtImageAttribute
            v-if="styleUiConfig[item.type] === styleUiConfig.imagePath"
            v-model="newValue"
            :http="http" :baseUrl="baseUrl"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
            @change="styleChange($event,item)"></qtImageAttribute>
        <tsbhCheckbox
          v-if="styleUiConfig[item.type] === styleUiConfig.check"
          v-model="newValue"
          :node="item"
          @nodeCheckObj="nodeCheckObj"
          :style="[{pointerEvents: (item.id && disabledList.indexOf(item.id) !== -1) || isDisabled ?'none':''}]"
          class="outTextIsBackground" />
    </div>
</template>

<script>
export default {
    props: ["item", "styleUiConfig", "modelValue", 'isColorByCountry',"http", "baseUrl", "selectCountry","disabledList","isDisabled"],
    data(){
        return{
            gradientValue:[],
            newValue:null
        }
    },
    created () {
        if(this.item.defaultValue && (this.modelValue[this.item.defaultValue.indexs.join('-')]||this.modelValue[this.item.defaultValue.panelId]) && Object.keys((this.modelValue[this.item.defaultValue.indexs.join('-')]||this.modelValue[this.item.defaultValue.panelId])).includes(this.item.defaultValue.key)){
          this.newValue = (this.modelValue[this.item.defaultValue.indexs.join('-')]||this.modelValue[this.item.defaultValue.panelId])[this.item.defaultValue.key]
        }
        if(this.newValue === undefined){
          this.newValue = null
        }
        if(this.styleUiConfig[this.item.type] === this.styleUiConfig.gradient){
            this.gradientValue = this.getGradientDefault(this.item)
        }
    },
    methods: {
      nodeCheckObj(val,check){
        this.$emit('styleChange',check,val)
      },
        styleChange(value,item){
            this.$emit('styleChange',value,item)
        },
        gradientChange(value,item){
            let colors = []
            let positions = []
            let copyValue = JSON.parse(JSON.stringify(value))
            copyValue.sort((a,b)=>a.position - b.position)
            copyValue.forEach(item=>{
                colors.push(this.rgba2hex(item))
                positions.push(item.position/100)
            })
            if(item.defaultColors.panelId){
                if(this.modelValue[item.defaultColors.panelId]){
                    this.modelValue[item.defaultColors.panelId][item.defaultColors.key] = colors
                }else{
                    this.modelValue[item.defaultColors.panelId]={}
                    this.modelValue[item.defaultColors.panelId][item.defaultColors.key] = colors
                }
                if(this.modelValue[item.defaultPositions.panelId]){
                    this.modelValue[item.defaultPositions.panelId][item.defaultPositions.key] = colors
                }else{
                    this.modelValue[item.defaultPositions.panelId]={}
                    this.modelValue[item.defaultPositions.panelId][item.defaultPositions.key] = positions
                }
                // this.modelValue[item.defaultColors.panelId][item.defaultColors.key] = colors
                // this.modelValue[item.defaultPositions.panelId][item.defaultPositions.key] = positions
            }else{
                // this.modelValue[item.defaultColors.indexs.join('-')][item.defaultColors.key] = colors
                // this.modelValue[item.defaultPositions.indexs.join('-')][item.defaultPositions.key] = positions
                if(this.modelValue[item.defaultColors.indexs.join('-')]){
                    this.modelValue[item.defaultColors.indexs.join('-')][item.defaultColors.key] = colors
                }else{
                    this.modelValue[item.defaultColors.indexs.join('-')]={}
                    this.modelValue[item.defaultColors.indexs.join('-')][item.defaultColors.key] = colors
                }
                if(this.modelValue[item.defaultPositions.indexs.join('-')]){
                    this.modelValue[item.defaultPositions.indexs.join('-')][item.defaultPositions.key] = colors
                }else{
                    this.modelValue[item.defaultPositions.indexs.join('-')]={}
                    this.modelValue[item.defaultPositions.indexs.join('-')][item.defaultPositions.key] = positions
                }
            }
            var groupCommand = new QTCommandGroup(mapSDK)
            if(this.$parent.$parent.plotStyleChange){
                groupCommand.commands = [...groupCommand.commands,...this.$parent.$parent.plotStyleChange(colors,{styleNodes:this.item.colorStyleNodes},false).commands]
                groupCommand.commands = [...groupCommand.commands,...this.$parent.$parent.plotStyleChange(positions,{styleNodes:this.item.positionStyleNodes},false).commands]
                mapSDK._commandManager.do(groupCommand)
            }
            if(this.$parent.$parent.$parent.gradientChange){
                this.$parent.$parent.$parent.gradientChange(colors, this.item.colorStyleNodes)
                this.$parent.$parent.$parent.gradientChange(positions, this.item.positionStyleNodes)
            }
        },
        getGradientDefault(item){
            let returnList = []
            let colors
            let positions
            if(this.modelValue[item.defaultColors.panelId]){
                colors = this.modelValue[item.defaultColors.panelId][item.defaultColors.key]
                positions = this.modelValue[item.defaultPositions.panelId][item.defaultPositions.key]
            }else{
                colors = this.modelValue[item.defaultColors.indexs.join('-')][item.defaultColors.key]
                positions = this.modelValue[item.defaultPositions.indexs.join('-')][item.defaultPositions.key]
            }
            for(let i=0;i<colors.length;i++){
                returnList.push({
                    ...this.hex2rgba(colors[i]),
                    position:positions[i] * 100
                })
            }
            return returnList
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
                transparent:alph * 100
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
    },
    watch:{
        selectCountry(val){
            if(this.modelValue){
                if(this.item.type === 'color'){
                    this.$emit('styleChange',val.color,this.item)
                }
            }
        }
    }
}
</script>

<style lang="scss" scoped>
.plotStyleRowItem{
    display: flex;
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
        .qtPlotAttriubteStyleEditRowItemUiColor{
            margin-top: 4px;
            height: 28px;
        }
    }
    .qtPlotAttriubteStyleEditRowItemUiText{
        flex: 1;
        display: flex;
        justify-content: center;
        align-items: center;
    }
    .qtPlotAttriubteStyleEditRowItemUiTextDisable{
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      color: #8e8e8e;
    }
    .qtPlotAttriubteStyleEditRowItemBox{
        width: 100%;
    }
    .qtPlotAttriubteStyleEditRowItemUiTextArea{
        height: 60px;
        border-radius: 6px;
    }
}
</style>