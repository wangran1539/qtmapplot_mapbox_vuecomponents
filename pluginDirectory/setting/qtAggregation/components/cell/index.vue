<template>
    <div class="qtAggregationCellWrapper">
        <div class="qtAggregationCell" v-html="replacePlotHtml()"></div>
    </div>
</template>

<script>
import { replacePlotHtml } from '@p/utils.js'

export default {
    props:['cell','cellKey','continueText','type','AE','plotTypeSvgConfig',],
    data(){
        return {
            levelDict:{ 1:"一级",2:"二级",3:"三级",4:"四级" }
        }
    },
    methods:{
        replacePlotHtml(){
            let template = ""
            if(!this.cell[this.cellKey]){
                this.cell.continue? template = `<span style="font-size:16px;color:#dedede">${this.continueText}</span>`: template =`<span style="font-size:30px;color:#dedede">+</span>`
            }else{
                if(this.type === 'line'){
                    template = `<div style="height:0;border-top:${this.cell.edgeWidth || 0}px solid red;width:100%"></div>`
                    if(this.cell.textMark) template += `<div style="background:#FFF;font-size:${this.cell.markZoom*10 || 0}px;position:absolute;white-space: nowrap;">注记</div>`
                }else if(this.type === 'text'){
                     template =  `<span style="font-size:20px;color:#333">${this.levelDict[this.cell[this.cellKey]]}</span>`
                }else if(this.type==='model'){
                    const url=this.AE.UC.modelFileServerUrl + window.ModelDict[this.cell[this.cellKey]].icon
                    template=`<img src=${url} alt="" style="width: 100%;height: 100%;">`
                }else if(this.type==='plot'){
                    if(window.PlotDict && this.cell[this.cellKey]) {
                        template = replacePlotHtml(this.AE.MS.getDataFromPlotDict(this.cell[this.cellKey]).html).replace('<%=height%>px',`${30}px`).replace('<%=width%>px',`${30}px`)
                    } 
                    if(this.isAbility)template+=replacePlotHtml(this.AE.MS.getDataFromPlotDict("10:202030001900").html).replace('<%=height%>px',`${30}px`).replace('<%=width%>px',`${30}px;position:absolute;`)
                }else if(this.type==='svg'){
                    if(window.PlotDict && this.cell.plotId) {
                       template = replacePlotHtml(this.AE.MS.getDataFromPlotDict(this.cell.plotId).html).replace('<%=height%>px',`${this.cell.plotZoom*20 || 20}px`).replace('<%=width%>px',`${this.cell.plotZoom*20 || 20}px`)
                    } else if(window.PlotDict && this.plotTypeSvgConfig && this.plotTypeSvgConfig[this.cell.typeId])  {
                        template = replacePlotHtml(this.AE.MS.getDataFromPlotDict(this.plotTypeSvgConfig[this.cell.typeId]).html).replace('<%=height%>px',`${this.cell.plotZoom*20 || 20}px`).replace('<%=width%>px',`${this.cell.plotZoom*20 || 20}px`)
                    }
                    if(this.cell.textMark) template += `<div style="background:#FFF;font-size:${this.cell.markZoom*10 || 0}px;white-space: nowrap;">注记</div>`
                }
            }
            if(template)return template
        },
    }
}
</script>

<style lang="scss" scoped>
.qtAggregationCellWrapper{
    width:100%;
    height:100%;
    position: relative;
    box-sizing: border-box;
    cursor: pointer;
    user-select: none;
    .qtAggregationCell{
        height: 100%;
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        grid-gap: 4px;
        ::v-deep div {
            display: flex;
            align-items: center;
            justify-content: center;
            svg {
                height: 100%;
                width: 100%;
            }
        }
    }
}





</style>