<template>
    <div class="qtPlotAttriubtePlotInfoWrapper">
        <div class="qtPlotAttriubtePlotControlContainer" v-if="isPlotInfoChange">
            <div class="qtPlotAttriubtePlotControlTitle">层级显控</div>
            <div class="qtPlotAttriubtePlotItem" v-for="(item, index) in ControlList" :key="index">
                <div class="qtPlotAttriubtePlotItemTitle">
                    <div>{{ item.category }}</div>
                    <qtCheckBox class="qtPlotAttriubtePlotItemTitleCheckBox" v-if="item.showCheckbox" v-model="plotInfo.fixScreenSize" @change="checkChange"  />
                    <!-- <input type="checkbox" class="qtPlotAttriubtePlotItemTitleCheckBox" v-if="item.showCheckbox" v-model="plotInfo.fixScreenSize" @change="checkChange()" > -->
                </div>
                <div class="qtPlotAttriubtePlotItemContainer" v-for="initem in item.valueList" :key="initem.label">
                    {{ initem.label }}
                    <qtNumberInput class="qtNumberInput" :disabled="!plotInfo.fixScreenSize &&item.category == '依比例尺缩放'" v-model="plotInfo[initem.key]" @change="setZoom(initem.key)"/>
                    <div class="qtPlotAttriubtePlotSvgContainer" v-if="!plotInfo.fixScreenSize&&item.category == '依比例尺缩放'">
                        <div class="qtPlotAttriubtePlotSvg" v-html="svgConfig.qtPlotAttriubtePlotControlDisalbed"></div>
                        <div class="qtPlotAttriubtePlotSvg" v-html="svgConfig.qtPlotAttriubtePlotClearDisabled"></div>
                    </div>
                    <div class="qtPlotAttriubtePlotSvgContainer" v-else>
                        <div class="qtPlotAttriubtePlotSvg" v-html="svgConfig.qtPlotAttriubtePlotControl" @click="setZoom(initem.key, 'set')"></div>
                        <div class="qtPlotAttriubtePlotSvg" v-html="svgConfig.qtPlotAttriubtePlotClear" @click="setZoom(initem.key, 'clear')"></div>
                    </div>
                </div>
            </div>
        </div>

        <div class="qtPlotAttriubtePlotCoord qtPlotAttriubtePlot23d" v-if="isPlotInfoChange">
            <div class="qtPlotAttriubtePlotCoordTitle">二三维状态显控
                <div class="qtPlotAttriubtePlotCoordItem">
                    状态
                    <div class="qtPlotAttriubtePlotCoordContainer">
                        <qtSelect class="qtSelect" v-model="plotInfo.showMode" :selectList="twentyThirdSelectList" @change="twentyThirdChange" />
                    </div>
                </div>
            </div>
        </div>

        <div class="qtPlotAttriubtePlotCoord" v-show="controlPoints.length" v-if="isPlotInfoChange">
            <div class="qtPlotAttriubtePlotCoordTitle">控制点坐标</div>
            <div class="qtPlotAttriubtePlotCoordItem">
                格式
                <div class="qtPlotAttriubtePlotCoordContainer">
                    <qtSelect class="qtSelect" v-model="cpType" :selectList="coordSelectList" />
                    <button @click="controlPointsRevese">边线方向反转</button>
                </div>
            </div>

            <plotInfoControlPoints :controlPoints="controlPoints" @save="saveControlPoints" :indexs="[]" :PA="PA" :type="cpType" />
        </div>
    </div>
</template>

<script>
import svgConfig from "@p/svgConfig.js";
import plotInfoControlPoints from './plotInfoControlPoints.vue'

export default {
    components:{ plotInfoControlPoints },
    props: ["PA", "http", "baseUrl"],
    data() {
        return {
            isPlotInfoChange:true,
            cpType:'coord',
            controlPoints:[],
            checkboxTag:true,
            plotInfo: { controlPoints: [], pointType: "coord" },
            coordSelectList: [{ label: "度", value: "coord" },{ label: "度分秒", value: "dms" }],
            // 1：2d模式，2：3d模式，3：跟随场景模式
            twentyThirdSelectList: [{ label: "自动二三维状态", value: 3 }, { label: "始终二维状态", value: 1 }, { label: "始终三维状态", value: 2 } ],
            plotList: ["baseZoom","maxzoom","minzoom","scaleMaxZoom","scaleMinZoom"],
            svgConfig,
            ControlList: [
                {
                    category: "基准层级",
                    showCheckbox: false,
                    valueList: [{ label: "基准", key: "baseZoom" }],
                },
                {
                    category: "显示层级范围",
                    showCheckbox: false,
                    valueList: [{ label: "最小", key: "minZoom" },{ label: "最大", key: "maxZoom" }],
                },
                {
                    category: "依比例尺缩放",
                    showCheckbox: true,
                    valueList: [{ label: "最小", key: "scaleMinZoom" },{ label: "最大", key: "scaleMaxZoom" }],
                },
            ],
        };
    },
    created() {
        this.PA.on("plotInfoChange", (e) => {
            this.isPlotInfoChange = false
            e.fixScreenSize=!e.fixScreenSize
            this.plotInfo = e;
            const copyControlPoints = this.PA.U.jps(e.controlPoints)
            this.PA.U.eachControlPoints(copyControlPoints,v=>{
                v[0] = +v[0].toFixed(6)
                v[1] = +v[1].toFixed(6)
            })
            this.controlPoints = copyControlPoints
            setTimeout(()=>{
                this.isPlotInfoChange = true
            })
        });
    },
    methods: {
        twentyThirdChange(){
            this.PA.twentyThirdChange(this.plotInfo.showMode)
        },
        saveControlPoints({ value, indexs }){
            const copyValue = this.PA.U.jps(value)
            if(indexs.length){
                this.PA.U.deepSetValue(this.controlPoints, indexs, value)
            }else{
                this.controlPoints = copyValue
            }
            this.saveCmd(this.controlPoints)
        },
        saveCmd(value){
            const pointCommand = new QTCommandModifyProperties(this.PA.MS).bindObject(this.PA.selectPlot).modifyProperties([{ name: "controlPoints", val: value },]);
            this.PA.MS._commandManager.do(pointCommand);
        },
        //边线方向反转
        controlPointsRevese() {
            this.PA.U.reverseControlPoints(this.controlPoints)
            this.saveCmd(this.controlPoints)
        },
        checkChange() {
            this.PA.changePlotControls("fixScreenSize",!this.plotInfo.fixScreenSize);
        },
        setZoom(key, val) {
            if (val) {
                if (val == "set") {
                    this.plotInfo[key] = this.PA.MS.getZoomLevel();
                } else {
                    this.plotInfo[key] = null;
                }
            }
            this.PA.changePlotControls(key, this.plotInfo[key]);
        },
    },
};
</script>

<style lang="scss" scoped>
.qtPlotAttriubtePlotInfoWrapper {
    width: 100%;
    padding: 0 20px 20px 20px;
    max-height: 1000px;
    overflow-y: auto;
    box-sizing: border-box;
    &::-webkit-scrollbar {
        background-color: #dadada;
        width: 5px;
        height: 2px;
    }

    &::-webkit-scrollbar-thumb {
        background: #c4c4c4;
    }
    .qtPlotAttriubtePlotControlContainer {
        width: 100%;
        .qtPlotAttriubtePlotControlTitle {
            box-sizing: border-box;
            width: 100%;
            background-color: #80a8cb;
            color: #fff;
            height: 24px;
            padding-left: 6px;
        }
        .qtPlotAttriubtePlotItem {
            border-top: #737373 solid 1px;
            margin: 30px 0px;
            color: #0d5da4;
            .qtPlotAttriubtePlotItemTitle {
                display: flex;
                align-items: center;
                transform: translate(10px, -60%);
                background-color: #f3f3f3;
                width: fit-content;
                padding: 0 5px;
                .qtPlotAttriubtePlotItemTitleCheckBox {
                    margin-left: 8px;
                }
            }
            .qtPlotAttriubtePlotItemContainer {
                color: #000;
                margin-bottom: 10px;
                display: flex;
                align-items: center;
                padding-left: 10px;
                .qtPlotAttriubtePlotSvgContainer {
                    display: flex;
                    .qtPlotAttriubtePlotSvg {
                        margin-right: 10px;
                        box-sizing: border-box;
                        border: #000 solid 1px;
                        background-color: #e6e6e6;
                        border-radius: 5px;
                        padding: 4px;
                        width: 30px;
                        height: 30px;
                        &:hover {
                            cursor: pointer;
                        }
                    }
                }

                .qtNumberInput {
                    width: 120px;
                    height: 30px;
                    margin-left: 16px;
                    margin-right: 16px;
                }
            }
        }
    }
    .qtPlotAttriubtePlotCoord {
        width: 100%;
        .qtPlotAttriubtePlotCoordTitle {
            box-sizing: border-box;
            width: 100%;
            background-color: #80a8cb;
            color: #fff;
            height: 24px;
            padding-left: 6px;
        }
        .qtPlotAttriubtePlotCoordItem {
            margin-top: 10px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            .qtPlotAttriubtePlotCoordContainer {
                width: 86%;
                display: flex;
                justify-content: space-between;
                button:hover {
                    cursor: pointer;
                }
                .qtSelect {
                    width: 40%;
                    height: 30px;
                }
                button {
                    width: 50%;
                    font-size: 16px;
                    border: #000 solid 1px;
                    border-radius: 5px;
                }
                .qtTextInput {
                    width: 100%;
                    height: 30px;
                }
            }
        }
    }
    .qtPlotAttriubtePlot23d{
        height: 70px;
        .qtPlotAttriubtePlotCoordItem{
            color: #000;
            .qtPlotAttriubtePlotCoordContainer{
                .qtSelect{
                    width: 200px;
                }
            }
        }
    }
}
</style>