<template>
    <div class="plotStyleRowItem">
        <qtTextInput
            v-if="styleUiConfig[item.type] === styleUiConfig.textInput"
            v-model="modelValue[item.defaultValue.indexs.join('-')][item.defaultValue.key]"
            @change="styleChange($event,item)"
            class="qtPlotAttriubteStyleEditRowItemUi"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
        />

        <tsbhTextArea
            v-if="styleUiConfig[item.type] === styleUiConfig.textArea"
            v-model="modelValue[item.defaultValue.indexs.join('-')][item.defaultValue.key]"
            @change="styleChange($event,item)"
            class="qtPlotAttriubteStyleEditRowItemUi qtPlotAttriubteStyleEditRowItemUiTextArea"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
        />

        <!-- <qtColorBox
            v-if="styleUiConfig[item.type] === styleUiConfig.color"
            :colorPicker="true"
            :isColorByCountry="isColorByCountry"
            @change="styleChange($event,item)"
            v-model="modelValue[item.defaultValue.indexs.join('-')][item.defaultValue.key]"
            class="qtPlotAttriubteStyleEditRowItemUi qtPlotAttriubteStyleEditRowItemUiColor"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
        /> -->
        <qtColorEdit :http="http" :baseUrl="baseUrl"
            v-if="styleUiConfig[item.type] === styleUiConfig.color"
            v-model="modelValue[item.defaultValue.indexs.join('-')][item.defaultValue.key]"
            :colorPicker="true"
            @change="styleChange($event,item)"
            class="qtPlotAttriubteStyleEditRowItemUi qtPlotAttriubteStyleEditRowItemUiColor"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
            :isColorByCountry="isColorByCountry"
        />

        <div 
            v-if="styleUiConfig[item.type] === styleUiConfig.sliderNumber" 
            class="qtPlotAttriubteStyleEditRowItemUi"
        >
            <tsbhSlider
                @change="styleChange($event,item)"
                v-model="modelValue[item.defaultValue.indexs.join('-')][item.defaultValue.key]"
                class="qtPlotAttriubteStyleEditRowItemUiItem qtPlotAttriubteStyleEditRowItemUiItemSlider"
                :minNum="item.range && item.range[0]"
                :maxNum="item.range && item.range[1]"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
            />
            <qtNumberInput
                @change="styleChange($event,item)"
                v-model="modelValue[item.defaultValue.indexs.join('-')][item.defaultValue.key]"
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
            v-model="modelValue[item.defaultValue.indexs.join('-')][item.defaultValue.key]"
            @change="styleChange($event,item)"
            class="qtPlotAttriubteStyleEditRowItemUi"
            :selectList="item.range"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
        />

        <qtPlotSelect
            v-if="styleUiConfig[item.type] === styleUiConfig.plotSelect"
            v-model="modelValue[item.defaultValue.indexs.join('-')][item.defaultValue.key]"
            @change="styleChange($event,item)"
            class="qtPlotAttriubteStyleEditRowItemUi"
            :selectList="item.range"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
        />

        <qtPlotSelect
            v-if="styleUiConfig[item.type] === styleUiConfig.plotTypeSelect"
            type="plotType"
            v-model="modelValue[item.defaultValue.indexs.join('-')][item.defaultValue.key]"
            @change="styleChange($event,item)"
            class="qtPlotAttriubteStyleEditRowItemUi"
            :http="http"
            :baseUrl="baseUrl"
            :selectList="item.range"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
        />

        <qtNumberInput
            v-if="styleUiConfig[item.type] === styleUiConfig.numberInput"
            v-model="modelValue[item.defaultValue.indexs.join('-')][item.defaultValue.key]"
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
                v-for="(j,i) in modelValue[item.defaultValue.indexs.join('-')][item.defaultValue.key]"
                :key="i"
                @change="styleChange(modelValue[item.defaultValue.indexs.join('-')][item.defaultValue.key],item)"
                v-model="modelValue[item.defaultValue.indexs.join('-')][item.defaultValue.key][i]"
                class="qtPlotAttriubteStyleEditRowItemUiItem"
                :unit="item.unit"
                :minNum="item.range && item.range[0]"
                :maxNum="item.range && item.range[1]"
                :step="item.step"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
            />
            <!-- <qtNumberInput
                @change="styleChange(modelValue[item.defaultValue.indexs.join('-')][item.defaultValue.key],item)"
                v-model="modelValue[item.defaultValue.indexs.join('-')][item.defaultValue.key][0]"
                class="qtPlotAttriubteStyleEditRowItemUiItem"
                :unit="item.unit"
                :minNum="item.range && item.range[0]"
                :maxNum="item.range && item.range[1]"
                :step="item.step"
            />
            <qtNumberInput
                @change="styleChange(modelValue[item.defaultValue.indexs.join('-')][item.defaultValue.key],item)"
                v-model="modelValue[item.defaultValue.indexs.join('-')][item.defaultValue.key][1]"
                class="qtPlotAttriubteStyleEditRowItemUiItem"
                :unit="item.unit"
                :minNum="item.range && item.range[0]"
                :maxNum="item.range && item.range[1]"
                :step="item.step"
            /> -->
        </div>

        <qtArrayInput
            v-if="styleUiConfig[item.type] === styleUiConfig.arrayInput"
            v-model="modelValue[item.defaultValue.indexs.join('-')][item.defaultValue.key]"
            @change="styleChange($event,item)"
            class="qtPlotAttriubteStyleEditRowItemUi"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
        />
        <qtRichTextAttribute
            v-if="styleUiConfig[item.type] === styleUiConfig.richText"
            sliderNumber
            v-model="modelValue[item.defaultValue.indexs.join('-')][item.defaultValue.key]"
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
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
        />
        <qtImageAttribute
            v-if="styleUiConfig[item.type] === styleUiConfig.imagePath"
            v-model="modelValue[item.defaultValue.indexs.join('-')][item.defaultValue.key]"
            :http="http" :baseUrl="baseUrl"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
            @change="styleChange($event,item)"></qtImageAttribute>
        <!-- <qtModelSelect 
             v-if="styleUiConfig[item.type] === styleUiConfig.model" class="qtModelSelectStyleEditRowItem" 
            v-model="modelValue[item.defaultValue.indexs.join('-')][item.defaultValue.key]"
            @change="styleChange($event,item)"
            :selectList="item.range"/> -->
        <qtThreeMoudel  class="qtModelSelectStyleEditRowItem2" 
        :item="item" :styleUiConfig="styleUiConfig" :modelValue="modelValue"
        :isColorByCountry="isColorByCountry" :http="http" :baseUrl="baseUrl"
        v-if="styleUiConfig[item.type] === styleUiConfig.moudel"
        @styleChange="styleChange"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
        />
        <qtGraphEditor class="qtPlotAttriubteStyleEditRowItemUiItem qtPlotAttriubteStyleEditRowItemBox" 
        :item="item" :styleUiConfig="styleUiConfig"
        v-model="modelValue[item.defaultValue.indexs.join('-')][item.defaultValue.key]"
        :isColorByCountry="isColorByCountry" :http="http" :baseUrl="baseUrl"
        v-if="styleUiConfig[item.type] === styleUiConfig.curveEdit"
        @styleChange="styleChange($event,item)"
            :disabled="(item.id && disabledList.indexOf(item.id) !== -1) || isDisabled"
        />
        <tsbhCheckbox
          v-if="styleUiConfig[item.type] === styleUiConfig.check"
          v-model="modelValue[item.defaultValue.indexs.join('-')][item.defaultValue.key]"
          :node="item"
          @nodeCheckObj="nodeCheckObj"
          :style="[{pointerEvents: (item.id && disabledList.indexOf(item.id) !== -1) || isDisabled ?'none':''}]"
          class="outTextIsBackground" />
    </div>
</template>

<script>
import qtThreeMoudel from './threeDMoudel.vue'

export default {
    props: ["item", "styleUiConfig", "modelValue", 'isColorByCountry',"http", "baseUrl","disabledList","isDisabled"],
    components:{
      qtThreeMoudel
    },
    data(){
        return{
            gradientValue:[]
        }
    },
    created () {
        if(this.styleUiConfig[this.item.type] === this.styleUiConfig.gradient){
            this.gradientValue = this.getGradientDefault(this.item)
        }
        if(this.item.range){
          // console.log(this.item.range,'item.range',this.modelValue[this.item.defaultValue.indexs.join('-')][this.item.defaultValue.key]);
          if(this.item.range.length > 0){
            this.item.range.forEach(j => {
              if(this.modelValue[this.item.defaultValue.indexs.join('-')][this.item.defaultValue.key] === j.value){
                if(j.changeObj){
                  if(j.changeObj.changeType === 'hide'){
                    this.$emit('addChangList',j.changeObj.changeList)
                  }else if(j.changeObj.changeType === 'disabled'){
                    this.$emit('addChangDisabledList',j.changeObj.changeList)
                  }
                }
              }
            })
          }
        }
        // console.log(this.modelValue[this.item.defaultValue.indexs.join('-')][this.item.defaultValue.key],this.item.defaultValue.key,this.isColorByCountry);
    },
    methods: {
      nodeCheckObj(val,check){
        // console.log(val,check,'val<==============');
        // this.$emit('nodeObj',val)
        this.$emit('styleChange',check,val)
      },
        styleChange(value,item){
            // console.log(value,item,'item');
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
            this.modelValue[item.defaultColors.indexs.join('-')][item.defaultColors.key] = colors
            this.modelValue[item.defaultPositions.indexs.join('-')][item.defaultPositions.key] = positions

            var groupCommand = new QTCommandGroup(mapSDK)
            groupCommand.commands = [...groupCommand.commands,...this.$parent.$parent.plotStyleChange(colors,{styleNodes:this.item.colorStyleNodes},false).commands]
            groupCommand.commands = [...groupCommand.commands,...this.$parent.$parent.plotStyleChange(positions,{styleNodes:this.item.positionStyleNodes},false).commands]
            mapSDK._commandManager.do(groupCommand)
        },
        getGradientDefault(item){
            let returnList = []
            const colors = this.modelValue[item.defaultColors.indexs.join('-')][item.defaultColors.key]
            const positions = this.modelValue[item.defaultPositions.indexs.join('-')][item.defaultPositions.key]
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
    .qtModelSelectStyleEditRowItem{
        flex: 1;
        display: flex;
        align-items: center;
        width: 0;
        height: 60px;
        justify-content: space-between;
    }
    .qtModelSelectStyleEditRowItem2{
        flex: 1;
        display: flex;
        align-items: center;
        width: 0;
        height: 70px;
        justify-content: space-between;
        .qtModelSelectStyleEditRowItemMainLeft{
          width: 49.5%;
          height: 100%;
          line-height: 60px;
          display: flex;
          justify-content: space-between;
          .qtModelSelectStyleEditRowItemMainLeftMain{
            width: calc(100% - 40px);
            height: 100%;
            border: 1px solid #8e8e8e;
            border-radius: 6px;
          }
        }
        .qtModelSelectStyleEditRowItemMainRight{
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
              border: 1px solid #8e8e8e;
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
              border: 1px solid #8e8e8e;
              border-radius: 6px;
            }
          }
        }
    }
}
</style>