<template>
    <div class="qtBufferPopup" v-drag v-show="show">
        <div class="qtBufferPopupTitle">
            <span>{{ "缓冲区" }}</span>
            <span class="el-icon-close" @click="qtBufferPopupClose"></span>
        </div>
        <div class="qtBufferPopupContainer">
            <div class="qtBufferPopupDistance">
                <span>缓冲距离</span>
                <qtTextInput1 v-model="bufferParams.distance" inputPlaceholder="输入缓冲区距离（单位千米）" class="qtBufferPopupInput"
                    v-stopdrag />
            </div>
            <div class="qtBufferPopupDirection">
                <span>缓冲方向</span>
                <p class="lonlatFormat">
                    <qtRadio label="正向" radioKey="0" v-model="bufferParams.direction" />
                    <qtRadio label="反向" radioKey="1" v-model="bufferParams.direction" />
                </p>
            </div>
            <div class="qtBufferPopupPosition">
                <span>缓冲位置</span>
                <p class="lonlatFormat">
                    <qtRadio label="左侧" radioKey="left" v-model="bufferParams.position" />
                    <qtRadio label="右侧" radioKey="right" v-model="bufferParams.position" />
                </p>
            </div>
            <div class="qtBufferPopupButton" v-stopdrag>
                <div class="btn" @click="drawLine">绘制线</div>
                <div class="btn" @click="buffer">缓冲区</div>
            </div>
        </div>
    </div>
</template>
<script>
var objList = []
export default {
    name: "qtBufferPopup",
    data() {
        return {
            bufferParams: {
                distance: 500,
                direction: "0",
                position: "left"
            }
        }
    },
    props: {
        show: {
            type: Boolean,
            default: true,
        }
    },
    methods: {
        drawLine() {
            objList = []
            window.mapSDK._interactionManager.startInteraction(
                new QTMap.QTDrawPlotInteraction(window.mapSDK, 'polyline', function (feature) {
                    var featureObj = {
                        "id": QTMap.QTMapUtils.createUUID(),//唯一值
                        "plotType": "polyline",//绘制类型
                        "controlPoints": //目标控制点坐标
                            feature.geometry.coordinates,
                        "styles": [//必填
                            {
                                "rtti": "QTLineStyle",//线单元
                                "options": {
                                    "line-color": "#ff0000",//线颜色-建议16进制或者rgb格式
                                    "line-width": 2,//线宽度
                                    "line-dasharray": [1, 0],//虚线的间隔比例,如果为[1,0]则绘制的是实线
                                    'line-opacity': 1,//线透明度
                                    // "line-offset": 20//线偏移量，像素单位
                                }
                            }
                        ]
                    }
                    var plotTemp = new QTMap.QTMapObject(window.mapSDK, featureObj);
                    plotTemp._options.attributes = {
                        plotName: "缓冲线"
                    }
                    plotTemp.addToMap()
                    window.mapSDK._commandManager.do(new QTCommandAdd(window.mapSDK).bindObject(plotTemp));
                    objList.push(plotTemp)
                })
            )

            // objList = []
            // PlotUtils.drawLineByType(null, null, function (res) {
            //     if (res && res.length) {
            //         // let sList = [
            //         //     {
            //         //         "plotType": "polyline",
            //         //         "styles": [
            //         //             {
            //         //                 "rtti": "QTLineStyle",
            //         //                 "options": {
            //         //                     "line-color": "#ff0000",
            //         //                     "line-width": 2,
            //         //                 },
            //         //             }
            //         //         ],
            //         //         "controlPoints": res
            //         //     },
            //         // ]
            //         // for (let i = 0; i < sList.length; i++) {
            //         //     let obj = new qtmap.QTMapObject(window.mapSDK, sList[i])
            //         //     obj.addToMap()
            //         //     objList.push(obj)
            //         // }
            //     }
            // })
        },
        buffer() {
            // QTMap.QTAdvancedMapUtils.removeBuffer("buffer1")

            const featureObj = QTMap.QTAdvancedMapUtils.addBuffer({
                id: QTMap.QTMapUtils.createUUID(),
                objectList: objList,
                options: {
                    distance: this.bufferParams.distance, // 单位千米
                    direction: this.bufferParams.direction,  // 缓冲区方向 1:正向 | 0:反向
                    position: this.bufferParams.position, // 缓冲区位置 right:右侧 | left:左侧
                }
            })
            featureObj._options.attributes = {
                plotName: "缓冲区域"
            };
            window.mapSDK._commandManager.do(new QTCommandAdd(window.mapSDK).bindObject(featureObj));
        },
        qtBufferPopupClose() {
            this.$emit("close", false)
            this.bufferParams = {
                distance: 500,
                direction: "0",
                position: "left"
            }
        }
    }
}
</script>
<style lang="scss" scoped>
.qtBufferPopup {
    position: fixed;
    z-index: 5;
    left: 520px;
    top: 200px;
    background: #f3f3f3;
    border: solid 1px #0d5da4;
    width: 300px;
    height: 300px;

    .qtBufferPopupTitle {
        height: 34px;
        background: #0d5da4;
        color: #fff;
        font-weight: bold;
        font-size: 20px;
        padding: 0px 6px;
        display: flex;
        align-items: center;
        justify-content: space-between;
    }

    .qtBufferPopupContainer {
        padding: 10px;

        .qtBufferPopupDirection {
            margin-top: 10px;

            .lonlatFormat {
                margin-top: 10px;
                display: flex;
                grid-gap: 6px;
            }
        }

        .qtBufferPopupPosition {
            margin-top: 10px;

            .lonlatFormat {
                margin-top: 10px;
                display: flex;
                grid-gap: 6px;
            }
        }

        .qtBufferPopupInput {
            height: 30px;
            line-height: 30px;
            margin-top: 10px;
        }

        .qtBufferPopupButton {
            display: flex;
            justify-content: space-between;

            .btn {
                width: 80px;
                height: 25px;
                background-color: #E6E6E6;
                border: 1px solid #000;
                border-radius: 6px;
                cursor: pointer;
                text-align: center;
                line-height: 25px;
                margin: auto;
                margin-top: 10px;
            }
        }
    }
}
</style>