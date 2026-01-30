<template>
    <qtDialogWrapper class="qtStyleLibraryDialog" :dialogTitle="dialogTitle" v-if="showFlag">
        <div class="qtStyleLibraryDialogControl">
            <div v-if="!saveId">样式类型</div>
            <qtSelect class="qtStyleLibraryDialogControlInputItem" v-model="dialogType" :selectList="dialogTypeList" @change="dialogTypeChange" v-if="!saveId" />
            <div>样式名称</div>
            <qtTextInput class="qtStyleLibraryDialogControlInputItem" v-model="dialogData.styleName" />
        </div>
        <qtPlotAttriubtePlotStyle class="qtPlotAttriubtePlotStyle" :http="http" :baseUrl="baseUrl" :styleUiConfig="styleUiConfig" :uiConfig="dialogData.uiConfig" :modelValue="dialogData.modelValue" @styleChange="styleChange" v-if="showStyleUiFlag" :selectCountry='selectCountry' />
        <div class="qtStyleLibraryDialogTip">
            注：可以点选图上标号吸取样式
        </div>
        <div class="qtStyleLibraryDialogImg" ref="qtStyleLibraryDialogImg" v-html="getSvg()"></div>
        <div class="qtStyleLibraryDialogFooter">
            <div class="qtStyleLibraryDialogBtn" @click="saveStyle">
                确定
            </div>
            <div class="qtStyleLibraryDialogBtn" @click="showFlag = false">
                取消
            </div>
        </div>
    </qtDialogWrapper>
</template>

<script>
import qtPlotAttriubtePlotStyle from '../qtPlotAttriubte/plotStyle.vue'
import dialogConfig from './dialogConfig'
import { editStyle } from '../http/qtStyleManagerApi'
import svgConfig from '@p/svgConfig'
import { eachTreeDataAndSet } from '../utils'

export default {
    components:{ qtPlotAttriubtePlotStyle },
    props: ['http', 'baseUrl'],
    data(){
        return{
            eventAdded:false,
            saveId:'',
            dialogData:{},
            labelStyle:{},
            dialogType:'point',
            styleName:'点样式',
            showFlag:false,
            showStyleUiFlag:true,
            dialogTitle:'创建样式',
            dialogTypeList:[
                { label: "点", value: "point" },
                { label: "线", value: "line" },
                { label: "面", value: "fill" },
                { label: "箭头", value: "arrow" },
                { label: "注记", value: "label" },
            ],
            styleUiConfig:{
                "text": "文字",
                "textInput": "文本输入框",
                "color": "颜色",
                "sliderNumber": "滑块数值选择器",
                "select": "下拉",
                "numberInput": "数值调整框",
                "doubleNumberInput": "双数值调整框",
                "arrayInput": "数组输入框",
                "gradient": "渐变色"
            },
            selectCountry: {
                country: "中国",
                color: "rgb(210,0,0)",
                text: "#000",
                abbreviation: "中",
            }, //国别选择器
        }
    },
    methods:{
        gradientChange(value,config){
            config.forEach(item=>{
                this.dialogData.modelValue[item.indexs.join('-')][item.key] = value
            })
            this.getLabelStyle()
            this.svg2bgi()
        },
        addPlotClickEvent(){
            if(!this.eventAdded){
                this.eventAdded = true
                window.mapSDK._selectSet.EventSelectSetChanged.addEventHandler(async (...param)=>{
                    let clickPlot = param[1].objectArray[0]
                    if(clickPlot){
                        const plotJSonProp = clickPlot.toJson().properties
                        const plotVerCode = plotJSonProp.attributes.plotVerCode
                        const plotStyles = plotJSonProp.styles
                        if(plotVerCode && plotStyles){
                            this.showStyleUiFlag = false
                            let modelValue = {}
                            await eachTreeDataAndSet(plotStyles,(cItem,cIndex,cindexs)=>{
                                return new Promise(resolve=>{
                                    modelValue[cindexs.join('-')] = JSON.parse(JSON.stringify(cItem.options))
                                    resolve()
                                })
                            })
                            let setKeys = []
                            for(let a in this.dialogData.modelValue){
                                for(let b in this.dialogData.modelValue[a]){
                                    for(let c in modelValue){
                                        for(let d in modelValue[c]){
                                            if(d === b && (!setKeys.includes(d))){
                                                setKeys.push(d)
                                                this.dialogData.modelValue[a][b] = modelValue[c][d]
                                            }
                                        }
                                    }       
                                }
                            }
                            this.getLabelStyle()
                            this.$nextTick(()=>{
                                this.showStyleUiFlag = true
                                this.$nextTick(()=>{
                                    this.svg2bgi()
                                })
                            })
                        }
                    }
                });
            }
        },
        getGradientColor(){
            let returnColor = ''
            if(this.labelStyle['fill-gradient-colors']){
                for(let i=0;i<this.labelStyle['fill-gradient-colors'].length;i++){
                    returnColor += `<stop  offset="${this.labelStyle['fill-gradient-stops'][i]*100}%" style="stop-color:${this.labelStyle['fill-gradient-colors'][i]}"/>`
                }
            }
            return returnColor
        },
        getSvg(){
            return {
                'point':svgConfig.qtStyleLibraryMangerPoint
                    .replaceAll('replaceColor',this.labelStyle.color || 'red')
                    .replaceAll('replaceOpacity',this.labelStyle.opacity || 1)
                    .replaceAll('replaceRotation',this.labelStyle.rotation || 0),
                'line':svgConfig.qtStyleLibraryMangerLine
                    .replaceAll('replaceLine-width',this.labelStyle['line-width'])
                    .replaceAll('replaceLine-dasharray',this.labelStyle['line-dasharray'] && this.labelStyle['line-dasharray'].join(','))
                    .replaceAll('replaceLine-color',this.labelStyle['line-color'])
                    .replaceAll('replaceLine-opacity',this.labelStyle['line-opacity']),
                'fill':svgConfig.qtStyleLibraryMangerFill
                    .replaceAll('replaceLine-width',this.labelStyle['line-width'])
                    .replaceAll('replaceLine-dasharray',this.labelStyle['line-dasharray'] && this.labelStyle['line-dasharray'].join(','))
                    .replaceAll('replaceLine-color',this.labelStyle['line-color'])
                    .replaceAll('replaceLine-opacity',this.labelStyle['line-opacity'])
                    .replaceAll('replaceFill-color',this.labelStyle['fill-color'])
                    .replaceAll('replaceFill-opacity',this.labelStyle['fill-opacity']),
                'arrow':svgConfig.qtStyleLibraryMangerAllow
                    .replaceAll('replaceLine-width',this.labelStyle['line-width'])
                    .replaceAll('replaceLine-dasharray',this.labelStyle['line-dasharray'] && this.labelStyle['line-dasharray'].join(','))
                    .replaceAll('replaceLine-color',this.labelStyle['line-color'])
                    .replaceAll('replaceLine-opacity',this.labelStyle['line-opacity'])
                    .replaceAll('replaceGradientColor',this.getGradientColor())
                    .replaceAll('replaceFill-opacity',this.labelStyle['fill-opacity']),
                'label':svgConfig.qtStyleLibraryMangerLabel
                    .replaceAll('replaceLabel-halo-color',this.labelStyle['label-halo-color'])
                    .replaceAll('replaceLabel-halo-width',this.labelStyle['label-halo-width'] || 0)
                    .replaceAll('replaceLabel-type',this.labelStyle['label-type'])
                    .replaceAll('replaceLabel-opacity',this.labelStyle['label-opacity'])
                    .replaceAll('replaceLabel-color',this.labelStyle['label-color'])
                    .replaceAll('replaceRotation',this.labelStyle['label-rotation'] || 0)
                    .replaceAll('replaceLabel-size',this.labelStyle['label-size'] + "px")
                    .replaceAll('replaceLabel-spacing',this.labelStyle['label-spacing'] + "px")
                    .replaceAll('replaceLabel-x', (40-this.labelStyle['label-size']) + "px")
            }[this.dialogType]
        },
        styleChange(value,styleInfo){
            styleInfo.styleNodes.forEach(item=>{
                this.dialogData.modelValue[item.indexs.join('-')][item.key] = value
            })
            this.getLabelStyle()
            this.svg2bgi()
        },
        openDialog(param){
            this.addPlotClickEvent()
            this.showStyleUiFlag = false
            this.saveId = ''
            if(param)this.dialogType = param.type
            this.dialogTypeChange()
            this.dialogTitle = '创建样式'
            if(param){
                this.dialogTitle = '修改样式'
                const labelStyle = JSON.parse(param.labelStyle)
                const labelStyleKeys = Object.keys(labelStyle)
                this.saveId = param.id
                for(let i in this.dialogData.modelValue){
                    for(let j in this.dialogData.modelValue[i]){
                        if(labelStyleKeys.includes(j)){
                            this.dialogData.modelValue[i][j] = labelStyle[j]
                        }
                    }
                }
            }
            this.getLabelStyle()
            this.$nextTick(()=>{
                this.showStyleUiFlag = true
                this.showFlag = true
                this.$nextTick(()=>{
                    this.svg2bgi()
                })
            })
        },
        dialogTypeChange(){
            this.dialogData = JSON.parse(JSON.stringify(dialogConfig))[this.dialogType]
            this.getLabelStyle()
            this.$nextTick(()=>{
                this.svg2bgi()
            })
        },
        getLabelStyle(){   
            if(!this.dialogData){
                this.$message['warning']('请选择一个样式!')
                return
            }
            const { modelValue, uiConfig } = this.dialogData
            let labelStyle = {}
            this.eachUiConfig(uiConfig,item=>{
                if(item.defaultValue){
                    labelStyle[item.defaultValue.key] = modelValue[item.defaultValue.indexs.join('-')][item.defaultValue.key]
                }
                if(item.type === 'gradient'){
                    labelStyle[item.defaultColors.key] = modelValue[item.defaultColors.indexs.join('-')][item.defaultColors.key]
                    labelStyle[item.defaultPositions.key] = modelValue[item.defaultPositions.indexs.join('-')][item.defaultPositions.key]
                }
            })
            this.labelStyle = labelStyle
            return labelStyle
        },
        svg2bgi(){
            if(this.$refs.qtStyleLibraryDialogImg){
                if(this.dialogType === 'arrow'){
                    this.svgToImage().then(img64=>{
                        this.$refs.qtStyleLibraryDialogImg.style.backgroundImage = `url(${img64})`
                        // this.$refs.qtStyleLibraryDialogImg.getElementsByTagName('svg')[0].style.opacity = 0
                    })
                }else{
                    this.$refs.qtStyleLibraryDialogImg.style.backgroundImage = ``
                    // this.$refs.qtStyleLibraryDialogImg.getElementsByTagName('svg')[0].style.opacity = 1
                }
            }
        },
        async saveStyle(){
            const { styleName } = this.dialogData
            let labelStyle = this.getLabelStyle()
            let formData = new FormData();
            const imgFile = await this.svgToImage()
            formData.append("pic", imgFile);
            formData.append("labelStyle", JSON.stringify(labelStyle));
            formData.append("name", styleName);
            formData.append("type", this.dialogType);
            if(this.saveId) formData.append("id", this.saveId);
            editStyle(this.http, this.baseUrl, formData).then(res=>{
                this.showFlag = false
                this.$parent.$refs.qtStyleLibraryMangerList.getAllStyle()
            })
        },
        eachUiConfig(uiConfig,callback){
            uiConfig.forEach(a=>{
                a.children.forEach(b=>{
                    b.children.forEach(c=>{
                        c.forEach(item=>{
                            callback(item)
                        })
                    })
                })
            })
        },
        svgToImage() {
            return new Promise(resolve=>{
                const svg = this.$refs.qtStyleLibraryDialogImg.getElementsByTagName('svg')[0]
                var canvas = document.createElement('canvas');
                var context = canvas.getContext('2d');

                // 设置Canvas的宽度和高度与SVG相同
                canvas.width = svg.clientWidth;
                canvas.height = svg.clientHeight;

                // 创建一个新的Image对象
                var image = new Image();

                // 当Image对象加载完成后
                image.onload = function() {
                    // 将SVG绘制到Canvas上
                    context.drawImage(image, 0, 0);

                    // 将Canvas转换为DataURL
                    var dataURL = canvas.toDataURL('image/png');

                    resolve(dataURL)

                    // // 创建一个新的Image对象，用于显示PNG图像
                    // var pngImage = new Image();
                    // pngImage.src = dataURL;

                    // canvas.toBlob(blob=>{
                    //     resolve(blob)
                    // })
                };
                // 将SVG转换为data URL
                var svgData = new XMLSerializer().serializeToString(svg);
                image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgData);
            })
        },
    }
}
</script>

<style lang="scss" scoped>
.qtStyleLibraryDialog{
    z-index: 100;
    .qtStyleLibraryDialogControl{
        display: flex;
        align-items: center;
        margin: 6px 20px;
        .qtStyleLibraryDialogControlInputItem{
            height: 30px;
            margin: 0 4%;
            width: 20%;
            flex: unset;
            &:last-child{
                flex: 1;
                width: 0;
                margin-right: 0;
            }
        }
    }
    .qtPlotAttriubtePlotStyle{
        width: 360px;
        padding: 0 20px;
    }
    .qtStyleLibraryDialogImg{
        width: 200px;
        margin: 10px auto;
        height: 200px;
        display: flex;
        justify-content: center;
        align-items: center;
    }
    .qtStyleLibraryDialogFooter{
        display: flex;
        justify-content: center;
        grid-gap: 30px;
        margin-bottom: 20px;
        .qtStyleLibraryDialogBtn{
            text-align: center;
            padding: 4px 40px;
            cursor: pointer;
            background: #e6e6e6;
            user-select: none;
            border: 1px solid grey;
            border-radius: 8px;
        }
    }
    .qtStyleLibraryDialogTip{
        width: 100%;
        user-select: none;
        font-size: 12px;
        color: #888;
        padding: 0 20px;
    }
}
</style>