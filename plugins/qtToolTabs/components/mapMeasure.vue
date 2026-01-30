<template>
<div>
    <div class="mapMeasureWrapper" >
        <div class="mapMeasureRight" v-html="svgConfig.mapMeasureRight"></div>
            <div class="mapMeasuresmallbtnImg" v-for="item in listData" :key="item.type">
            <span 
                :class="{btnImg:true,mapMeasureIsSelected:selectType==item.type}"
                v-html="item.svgIcon"
                @click="measure(item.type)"
            ></span>
            <span class="mapMeasurebtnText" :class="{clearBtnText:item.type==='clear'}" >{{item.label}}</span>
        </div>
    </div>
</div>
    
</template>

<script>
import svgConfig from "@p/svgConfig";
import pluginsManager from "@p/js/manager";

export default {
    props:['baseUrl'],
    data(){
        return{
            selectType:"",
            svgConfig,
            listData:[
                {label:'测距', type:'distance',svgIcon:svgConfig.mapLengthMeasureBtnIcon},
                {label:'面积', type:'area',svgIcon:svgConfig.mapAreaMeasureBtnICon},
                {label:'坐标', type:'point',svgIcon:svgConfig.mapMeasureCoordICon},
                {label:'角度', type:'angle',svgIcon:svgConfig.mapMeasureGoniometerICon},
                {label:'高差', type:'elevation',svgIcon:svgConfig.mapMeasureHeighICon},
                {label:'通视', type:'visibility',svgIcon:svgConfig.mapMeasureWatchICon},
                {label:'关系', type:'general',svgIcon:svgConfig.mapMeasureAboutICon},
                {label:'清除', type:'clear',svgIcon:svgConfig.mapClearICon}
            ]
        }
    },
    created(){
        this.MV = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: "mapViewAdmin",
        });
    },
    methods:{
        escDown(e){
             if(e.key==='Escape'){
                this.finishInteraction()
            }
        },
        finishInteraction(){
            this.selectType=""
            document.removeEventListener('keydown',this.escDown)
            this.MV.MS.interactionManager.startInteraction(
                new QTMap.QTDynamicEditInteraction(this.MV.MS)
            );
        },
        measure(type) {
            if(type=='clear'){
                // this.selectType = type
            }else{
                if(this.selectType===type){
                    this.finishInteraction()
                    return
                }else{
                    document.addEventListener('keydown',this.escDown)
                    this.selectType = type
                }
            }
            switch (type) {
                case "distance":
                case 'area':
                case 'angle':
                case 'elevation':
                case 'general':
                    const interaction = new QTMap.QTMeasureInteraction(this.MV.MS,{type:type});
                    this.MV.MS.interactionManager.startInteraction(interaction)
                    break;
                case "point":
                    const pointinteraction = new QTMap.QTMeasurePointInteraction(this.MV.MS)
                    this.MV.MS.interactionManager.startInteraction(pointinteraction)
                    break;
                case 'elevation':
                    if(this.MV.MS.map.getSource('terrain-rgb')){
                        if(!this.MV.MS.map.getTerrain()){
                            const elevationInteraction= new QTMap.QTMeasurePointInteraction(this.MV.MS,{type:type})
                            this.MV.MS.interactionManager.startInteraction(elevationInteraction)
                        }
                    }
                    break;
                case 'general':
                    const generalInteraction = new QTMap.QTMeasureGeneralInteraction(this.MV.MS,{type:type})
                    this.MV.MS.interactionManager.startInteraction(generalInteraction)
                    break;
                case 'clear':
                    this.MV.MS.overlay.removeAllCanvasFeature()
                    break;
                case 'visibility':
                    const url= this.baseUrl.visUrl
                    const visibilitiyInteraction= new QTMap.QTMeasureInteraction(this.MV.MS,{type:type,serviceUri:url})
                    this.MV.MS.interactionManager.startInteraction(visibilitiyInteraction)
                break;
            }
        },
    }
}
</script>

<style lang="scss" scoped>
.mapMeasureWrapper {
    width: 250px;
    background: #f0f3f5;
    padding: 10px 10px 20px 20px;
    // border: 1px solid #c6c4c5;
    border-radius: 4px;
    box-shadow:1px 1px 5px 1px rgb(0 0 0 / 22%);
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    .mapMeasuresmallbtnImg {
      z-index: 2;
      margin: 10px 10px 0 0;
      display: flex;
      justify-content: center;
      align-items: center;
      user-select: none;
      flex-direction: column;
      cursor: pointer;
      .btnImg{
        height: 50px;
        width: 50px;
        padding: 10px;
        border: 1px solid #b3afaf;
        border-radius: 5px;
        box-sizing: border-box;
        display: flex;
        justify-content: center;
        align-items: center;
      }
      .mapMeasurebtnText{
        font-size: 14px;
        margin-top: 5px;
      }
      .clearBtnText{
        color: #c84040;
      }
    }
    .mapMeasureIsSelected{
        background: #c4e7ff;
        border: 1px solid #347efb !important ;
    }

    .mapMeasureRight {
        position: absolute;
        right: -25px;
        top: 0px;
    }
}
</style>