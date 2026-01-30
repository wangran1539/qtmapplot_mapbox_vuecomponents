<template>
    <div class="styleEditingWrapper">
        <div class="styleEditingContainer">
            <div class="styleEditingContainerTitle">图表框属性</div>
            <div class="styleEditingContent">
                <div class="styleEditingContentItem" style="width:30%">
                    <label class="styleEditingContentItemLabel">图框宽度</label>
                    <qtNumberInput class="styleEditingNumberInput" v-model="chartData.frame_width" @change="changeStyle"/>
                </div>
                <div class="styleEditingContentItem" style="width:30%">
                    <label class="styleEditingContentItemLabel" >图框高度</label>
                    <qtNumberInput class="styleEditingNumberInput" v-model="chartData.frame_height" @change="changeStyle"/>
                </div>
                <div class="styleEditingContentItem" style="width:100%">
                    <label class="styleEditingContentItemLabel">配色主题</label>
                    <themeSelect :selectList="themeDataMap" v-model="chartData.color_theme_id" @change="changeStyle" @delete="themeDelete"/>
                    <div class="styleEditingButton" @click="openColorTheme('add')">新建</div>
                    <div class="styleEditingButton" @click="openColorTheme('edit')">编辑</div>
                </div>
            </div>
        </div>
        <div class="styleEditingContainer" >
            <div class="styleEditingContainerTitle">图表类型与属性</div>
            <div class="styleEditingContent">
                <div class="styleEditingContentItem" style="width:42%">
                    <label class="styleEditingContentItemLabel">图表类型</label>
                    <chartTypeSelect class="styleEditingSelect" v-model="chartData.chart_type" @selectChange="selectChange"/>
                </div>
                <div class="styleEditingAttributeSetContainer">
                    <div class="styleEditingAttributeSetContent" v-for="(item, key) in chartTypeList" :key="key">
                        <div class="styleEditingAttributeSetTitle">{{ key }}</div>
                        <div class="styleEditingAttributeSetCon" >
                            <div class="styleEditingAttributeSetItemContent"  v-for="(attr, i) in item" :key="i">
                                <div class="styleEditingAttributeSetItem" v-if="attr.type != 'check'">
                                    <label class="styleEditingContentItemLabel">{{ attr.label }}</label>
                                    <qtNumberInput class="styleEditingNumberInput" v-if="attr.type === 'numberInput'" v-model="chartData[attr.code]" @change="changeStyle"/>
                                    <qtSelect class="styleEditingSelect" v-if="attr.type === 'select'" v-model="chartData[attr.code]" :selectList="attr.selectList" @selectChange="changeStyle"/>
                                    <qtTextInput class="styleEditingNumberTextInput" v-if="attr.type === 'textInput'" v-model="chartData[attr.code]" @change="changeStyle"/>
                                </div>
                                <div class="styleEditingAttributeSetItem" v-else>
                                    <qtCheckBox  v-model="chartData[attr.code]" :isNumber="true" @change="changeStyle"> </qtCheckBox>
                                    <label class="styleEditingContentItemLabel" >{{ attr.label }}</label>
                                </div>
                            </div>
                        </div>
                </div>
                </div>
               
            </div>
           
        </div>
    </div>
</template>
<script>
import { chartAttributes } from '../js/chartEnum'
import chartTypeSelect from '../components/chartTypeSelect/index.vue'
import themeSelect from '../components/themeSelect/index.vue'

export default {
    props:['SCT'],
    components: { chartTypeSelect,themeSelect },
    data() {
        return {
            chartTypeList: [],
            chartData:{},
            themeDataMap:{}
        }
    },
    created(){
        this.themeDataMap = this.SCT.D.themeDataMap
        this.SCT.on('statisticalChartThemesThemeDataChange', e => {
           this.themeDataMap = {...e}
        })
    },
    methods: {
        init(chartData) {
            this.chartData=chartData
            this.chartTypeList = chartAttributes[this.chartData.chart_type]
        },
        openColorTheme(type){
            this.$parent.openColorTheme(type)
        },
        selectChange(val){
            this.chartTypeList = chartAttributes[this.chartData.chart_type]
            this.changeStyle()
        },
        changeStyle() {
            this.SCT.D.chartUpdate(this.chartData)
        },
        themeDelete(item,key,index){
            this.SCT.D.themeDelete(key)
        }
    }
}
</script>
<style lang="scss" scoped>
.styleEditingWrapper {
    display: flex;
    flex-direction: column;
    grid-gap: 14px;
    height: 100%;
    width: 100%;
    .styleEditingContainer {
        .styleEditingContainerTitle {
            color: #0D5DA4;
            font-weight: bold;
            margin-bottom: 10px;
        }
        .styleEditingContent {
            padding-left: 16px;
            display: flex;
            grid-row-gap: 10px;
            grid-column-gap: 20px;
            flex-wrap: wrap;
            .styleEditingContentItem {
                display: flex;
                align-items: center;
                height: 30px;
                grid-gap: 6px;
                .styleEditingButton {
                    width: 60px;
                    height: 30px;
                    background-color: #E6E6E6;
                    border: 1PX solid #000;
                    text-align: center;
                    line-height: 30px;
                    border-radius: 6px;
                    margin-left: 4px;
                    cursor: pointer;
                    user-select: none;
                }
            }
            .styleEditingAttributeSetContainer{
                width: 100%;
                .styleEditingAttributeSetContent {
                    border-bottom: 1px solid #e0e0e0;
                    padding-bottom: 10px;
                    margin-top: 10px;
                    .styleEditingAttributeSetTitle {
                        color: #0D5DA4;
                        margin-bottom: 10px;
                    }
                    .styleEditingAttributeSetCon {
                        padding-left: 16px;
                        display: grid;
                        grid-template-columns: 1fr 1fr 1fr 1fr;
                        grid-row-gap:10px ;
                        grid-column-gap: 10px;
                    }
                    .styleEditingAttributeSetItemContent{
                        .styleEditingAttributeSetItem {
                            width: 100%;
                            display: flex;
                            align-items: center;
                            height: 30px;
                            grid-gap: 6px;
                        }
                    }
                }
                .styleEditingAttributeSetContent:first-child{
                    border-top: 1px solid #e0e0e0;
                    margin-top: 0;
                    padding: 10px 0;
                }
            }
            .styleEditingContentItemLabel {
                white-space: nowrap;
            }
            .styleEditingSelect,
            .styleEditingNumberTextInput,
            .styleEditingNumberInput {
                height: 100%;
                flex: 1;
            }
            
           
          
        }
       
    }

}
</style>