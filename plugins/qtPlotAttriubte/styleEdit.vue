<template>
  <div class="qtPlotAttriubteStyleEdit">
    <div class="qtPlotAttriubteStyleEditContainer">
        <div class="qtPlotAttriubteStyleEditRow" v-for="(rowItem,rowIndex) in styleData" :key="rowIndex">
            <div class="qtPlotAttriubteStyleEditRowItem" 
                v-for="(item,index) in rowItem" :key="index"
                :style="item.width?`width:${item.width}%;`:`flex:1;`"
            >
                <div class="qtPlotAttriubteStyleEditRowItemTitle">
                    {{ item.name }}
                </div>
                <qtTextInput
                    v-if="styleUiConfig[item.type] === styleUiConfig.textInput"
                    v-model="_style.options[item.key]"
                    @change="styleChange($event,item)"
                    class="qtPlotAttriubteStyleEditRowItemUi qtPlotAttriubteStyleEditRowItemUiTextInput"
                />

                <qtColorEdit :http="http" :baseUrl="baseUrl"
                    v-if="styleUiConfig[item.type] === styleUiConfig.color"
                    v-model="_style.options[item.key]"
                    :colorPicker="true"
                    @change="styleChange($event,item)"
                    class="qtPlotAttriubteStyleEditRowItemUi qtPlotAttriubteStyleEditRowItemUiColor"
                />

                <div 
                    v-if="styleUiConfig[item.type] === styleUiConfig.sliderNumber" 
                    class="qtPlotAttriubteStyleEditRowItemUi"
                >
                    <tsbhSlider
                        v-model="_style.options[item.key]"
                        @change="styleChange($event,item)"
                        class="qtPlotAttriubteStyleEditRowItemUiItem"
                        :minNum="item.range && item.range[0]"
                        :maxNum="item.range && item.range[1]"
                    />
                    <qtNumberInput
                        v-model="_style.options[item.key]"
                        @change="styleChange($event,item)"
                        class="qtPlotAttriubteStyleEditRowItemUiItem"
                        :unit="item.unit"
                        :minNum="item.range && item.range[0]"
                        :maxNum="item.range && item.range[1]"
                        :step="item.step"
                    />
                </div>

                <qtSelect
                    v-if="styleUiConfig[item.type] === styleUiConfig.select"
                    v-model="_style.options[item.key]"
                    @change="styleChange($event,item)"
                    class="qtPlotAttriubteStyleEditRowItemUi"
                    :selectList="item.range"
                />

                <qtNumberInput
                    v-if="styleUiConfig[item.type] === styleUiConfig.numberInput"
                    v-model="_style.options[item.key]"
                    @change="styleChange($event,item)"
                    class="qtPlotAttriubteStyleEditRowItemUi"
                    :unit="item.unit"
                    :minNum="item.range && item.range[0]"
                    :maxNum="item.range && item.range[1]"
                    :step="item.step"
                />
                <div
                    v-if="styleUiConfig[item.type] === styleUiConfig.doubleNumberInput" 
                    class="qtPlotAttriubteStyleEditRowItemUi"
                >
                    <qtNumberInput
                        v-model="_style.options[item.key][0]"
                        @change="styleChange(_style.options[item.key],item)"
                        class="qtPlotAttriubteStyleEditRowItemUiItem"
                        :unit="item.unit"
                        :minNum="item.range && item.range[0]"
                        :maxNum="item.range && item.range[1]"
                        :step="item.step"
                    />
                    <qtNumberInput
                        v-model="_style.options[item.key][1]"
                        @change="styleChange(_style.options[item.key],item)"
                        class="qtPlotAttriubteStyleEditRowItemUiItem"
                        :unit="item.unit"
                        :minNum="item.range && item.range[0]"
                        :maxNum="item.range && item.range[1]"
                        :step="item.step"
                    />
                </div>

                <qtArrayInput
                    v-if="styleUiConfig[item.type] === styleUiConfig.arrayInput"
                    v-model="_style.options[item.key]"
                    @change="styleChange($event,item)"
                    class="qtPlotAttriubteStyleEditRowItemUi qtPlotAttriubteStyleEditRowItemUiTextInput"
                />



            </div>
        </div>
    </div>
  </div>
</template>

<script>
export default {
    props:['styleUiConfig', '_style', 'styleData', 'type','http','baseUrl'],
    methods:{
        styleChange(val,item){
            const id = this._style.id
            if(this.type === 'simplify'){
                this.$emit('simplifyStyleChange',{val,item,id})
            }else{
                this.$emit('styleChange',{id,val,key:item.key})
            }
            this.$forceUpdate()
        }
    }
}
</script>

<style lang="scss" scoped>
.qtPlotAttriubteStyleEdit{
    width: 100%;
    .qtPlotAttriubteStyleEditContainer{
        width: 100%;
        .qtPlotAttriubteStyleEditRow{
            width: 100%;
            display: flex;
            .qtPlotAttriubteStyleEditRowItem{
                margin-left: 5%;
                display: flex;
                height: 36px;
                margin-bottom: 22px;
                .qtPlotAttriubteStyleEditRowItemTitle{
                    display: flex;
                    align-items: center;
                    padding-right: 6px;
                }
                .qtPlotAttriubteStyleEditRowItemUi{
                    flex: 1;
                    display: flex;
                    align-items: center;
                    .qtPlotAttriubteStyleEditRowItemUiItem{
                        flex: 1;
                        height: 100%;
                        margin-right: 10px;
                        &:last-child{
                            margin: 0;
                        }
                    }
                }
                .qtPlotAttriubteStyleEditRowItemUiColor{
                    margin-top: 4px;
                    height: 28px;
                }
            }
        }
    }
}
</style>