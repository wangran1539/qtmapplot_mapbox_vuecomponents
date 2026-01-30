<template>
    <div class="qtPrintWrapper">
        <div class="qtPrintWrapper">
            <div class="qtPrinttitle">输出设置</div>
            <div class="qtPrintformContainer">
                <div class="qtPrintformItem">
                    <div class="qtPrintformLabel"><span>图幅范围</span></div>
                    <div class="qtPrintformOptionItem">
                        <button class="qtPrintItemBtn" @click="drawPrintRange">手动绘制</button>
                        <button class="qtPrintItemBtn" @click="isShowcoorSetdialog = true">坐标输入</button>
                    </div>
                </div>
                <div class="qtPrintformItem" style="width: 59%">
                    <div class="qtPrintformLabel"><span>图幅比例</span></div>
                    <qtSelect
                        class="qtPrintformOptionItem"
                        v-model="preViewOptions.output.propoertion"
                        :selectList="option.rangeObj.range"
                    />
                </div>
                <div class="qtPrintformItem" style="width: calc(38% - 2px)">
                    <div class="qtPrintformLabel"><span>角度</span></div>
                    <div class="qtPrintformOptionItem">
                        <qtNumberInput v-model="preViewOptions.output.mapBearing" :step="1"/>
                    </div>
                </div>
                <div class="qtPrintformItem">
                    <div class="qtPrintformLabel"><span>地图精度</span></div>
                    <div class="qtPrintformOptionItem" style="width: 60%">
                        <qtNumberInput v-model="preViewOptions.output.mapScale" :step="0.01"/>
                    </div>
                    <button style="width:calc(38% - 2px)" class="qtPrintItemBtn qtPrintBtnauto" @click="getZoom">当前</button>
                </div>
                <div class="qtPrintformItem" style="width: 59%">
                    <div class="qtPrintformLabel"><span>文件格式</span></div>
                    <qtSelect
                        class="qtPrintformOptionItem"
                        v-model="preViewOptions.output.suffix"
                        :selectList="option.fileType.type"
                    />
                </div>
                <div class="qtPrintformItem" style="width: calc(37%)">
                    <div class="qtPrintformLabel" style="margin-right:5px"><span>存储</span></div>
                    <qtSelect
                        class="qtPrintformOptionItem"
                        v-model="preViewOptions.output.layers"
                        :selectList="option.saveTypeObj.saveType"
                    />
                </div>
                <div class="qtPrintformItem" style="width: 59%">
                    <div class="qtPrintformLabel"><span>长边像素</span></div>
                    <qtSelect
                        class="qtPrintformOptionItem"
                        v-model="preViewOptions.output.longEdgePixels"
                        :selectList="option.pxObj.px"
                    />
                </div>
                <div class="qtPrintformItem" style="width: calc(38% - 2px)">
                    <div class="qtPrintformLabel"><span>纸张</span></div>
                    <qtSelect
                        class="qtPrintformOptionItem"
                        v-model="preViewOptions.output.paper"
                        :selectList="option.parperObj.parper"
                    />
                </div>
            </div>

            <div class="qtPrinttitle">制图信息</div>
            <div class="qtPrintformContainer qtPrintformContentZtxx">
                <div
                    class="qtPrintformItem"
                    v-for="(item, index) in tabListData"
                    :key="index"
                    :style="{ width: item.width || '100%' }"
                >
                    <div
                        class="qtPrintformLabel qtPrintformLabelW"
                        :style="{ width: item.labelwidth }"
                    >
                        <span>{{ item.label }}</span>
                    </div>
                    <div class="qtPrintformOptionItem">
                        <qtTextInput
                            class="qtPrintformOptionItems"
                            v-if="item.type === 'input'"
                            v-model="item.value"
                            :disabled="!isDisabled"
                        />
                        <qtSelect
                            class="qtPrintformOptionItems"
                            v-if="item.type === 'select'"
                            v-model="item.value"
                            :selectList="item.selectData"
                            :disabled="!isDisabled"
                        />
                        <qtNumberInput
                            class="qtPrintformOptionItem"
                            v-model="item.value"
                            v-if="item.type === 'numberInput'"
                            :step="1"
                            :disabled="!isDisabled"
                            :min="0"
                        />
                        <div v-if="item.type === 'checkBox'" class="qtPrintformOptionItems">
                            <qtCheckBox
                                v-model="item.value"
                                class="qtPrintCheckBoxItem"
                                @change="changeCheck(item)"
                            />
                            <button class="qtPrinthistoryBtn" @click="handeHistory">载入历史配置</button>
                        </div>
                        <button
                            class="qtPrintItemControl"
                            v-html="svgConfig.fontSetIcon"
                            v-if="item.setting"
                            @click="handChange(item)"
                        ></button>
                        <button
                            class="qtPrintItemControl"
                            v-html="svgConfig.northSetIcon"
                            v-if="item.northIcon"
                            @click="handChange(item)"
                        ></button>
                    </div>
                </div>
            </div>
            <div class="qtBtnWrapper">
                <div class="qrPrintbtn" @click="preView">输出态势图</div>
            </div>
        </div>
        <qtPrintPreview
            ref="qtPrintPreview"
            v-show="qtPrintPreviewVisible"
            :preViewOptions="preViewOptions"
            :fileName="fileName"
            @close="cancel"
        />
        <!--图幅范围弹窗 -->
        <coorSetdialog
            v-if="isShowcoorSetdialog"
            @closeCoorSetDialog="closeCoorSetDialog"
        />
        <!-- 字体大小弹窗 -->
        <viewSetdialog
            class="viewSetdialog"
            v-if="isShowViewSetDialog"
            :diglogType="diglogType"
            :style="`top: ${topPx}px;`"
            :styleObj="styleObj"
            :itemlabel="itemlabel"
        />
        <!-- 历史配置弹窗 -->
        <historyPage
            class="historyPageC"
            v-if="isShowHistory"
            @closeHistory="closeHistory"
        />
    </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import qtPrintPreview from "./components/qtPrintPreview.vue";
import coorSetdialog from "./components/coorSetdialog.vue";
import viewSetdialog from "./components/viewSetdialog.vue";
import historyPage from "./components/historyPage.vue";

export default {
    name: "qtImagePrint",
    components: { qtPrintPreview, coorSetdialog, viewSetdialog, historyPage },
    props: ["http", "baseUrl","IV"],
    data() {
        return {
            mapRangeObj: {},
            itemlabel: "",
            styleObj: {},
            svgConfig,
            secretList: [{label: "秘 密",},{label: "机 密",},{label: "绝 密",}],
            option: {
                labelCenter: { text: "", top: null, font: "100px serif" }, // title
                labelLeft: {text: "",left: null,top: null,font: "28px serif",}, // 左边文字
                labelRight: {text: "",right: 100,top: null,font: "28px serif",}, // 右边文字
                width: 1000,
                height: 750,
                inside: {
                    top: null,
                    rightTop: [1200, 900],
                    leftBottom: [0, 0],
                    width: 1000,
                    height: 750,
                    labelNames: [],
                    labelTime: {
                        text: "",
                        right: 100,
                        bottom: 50,
                    },
                },
                rangeObj: {
                    range: [
                        {label: "16:9",value: 16 / 9,},
                        {label: "16:10",value: 16 / 10,},
                        {label: "32:9",value: 32 / 9,},
                        {label: "A4横向",value: 12.4 / 22.45,},
                        {label: "A4纵向",value: 22.45 / 12.4,},
                        {label: "A3横向",value: 19.2 / 15.5,},
                        {label: "A3纵向",value: 15.5 / 19.2,},
                        {label: "无固定比例",value: 0,},
                    ],
                    text: "16:9",
                },
                mapNumObj: {},
                fileType: {type: [{label: "png",value: "png",},{label: "jpg",value: "jpg",},]},
                saveTypeObj: {
                    saveType: [{label: "合并图",value: "combine",},
                            {label: "只底图",value: "map",},
                            {label: "只标绘",value: "draw",},
                            {label: "独立文件",value: "separate",}],
                },
                pxObj: {
                    px: [{label: "1000",value: 1000,},
                        {label: "1920",value: 1920,},
                        {label: "2000",value: 2000,},
                        {label: "3000",value: 3000,},
                        {label: "3840",value: 3840,},
                        {label: "7680",value: 7680,}],
                },
                parperObj: {
                    parper: [
                        {label: "无",value: "无",},
                        {label: "A4横向",value: "A4横向",},
                        {label: "A4纵向",value: "A4纵向",},
                        {label: "A3横向",value: "A3横向",},
                        {label: "A3纵向",value: "A3纵向",},
                    ],
                    text: "无",
                },
            },
            preViewOptions: {
                width: 1000,
                height: 750,
                output: {
                    propoertion: 16 / 9,
                    mapRange: {min: [],max: [],}, //地图范围
                    mapScale: 4, //地图精度
                    mapBearing: 0, //角度
                    suffix: "png", //文件格式
                    layers: "combine", //存储
                    longEdgePixels: 1920, //长边像素
                    paper: "无", //纸张
                    orientation: "landscape", //纸张方向
                },
                elements: {
                    title: "", //图文第一行
                    title2: "", //图文第二行
                    publisher: "", //发文字体
                    classify: "秘 密", //密级
                    signature: "", //署名第一行
                    signature2: "", //署名第二行
                    signature3: "", //署名第三行
                    dateAndLocation: "", //时间地点
                    frame: "double", //图廓
                    navigator: {position: "topright",style:'arrow',size:24},
                    scalerStyle: "center", //比例尺样式
                    margin: {top: 0,bottom: 0,left: 0,right: 0,},
                    titleFont: {font: "Arial",size: 24,},
                    publisherFont: {font: "Arial",size: 24,},
                    signatureFont: {font: "Arial",size: 24,},
                    dateAndLocationFont: {font: "Arial",size: 24,},
                    scalerFont: {font: "Arial",size: 24,},
                },
            },
            signNames: "",
            qtPrintPreviewVisible: false,
            fileName: "图片",
            boxSelectFlag: false,
            tabListData: [
                {label: "制图要素",width: "100%",type: "checkBox",code: "ztys",value: false,},
                {label: "图名第一行",width: "100%",type: "input",code: "tmdyh",value: "",setting: true,settingType: "font",topPx: 435,styleType: "titleFont",},
                {label: "图名第二行",width: "100%",type: "input",code: "tmdeh",value: "",},
                {label: "发文字号",width: "100%",type: "input",code: "tmdsh",value: "",setting: true,settingType: "font",topPx: 510,styleType: "publisherFont",},
                {label: "密级",width: "100%",type: "select",code: "miji",value: "秘 密",selectData: [{label: "秘 密",value: "秘 密",},{label: "机 密",value: "机 密",},{label: "绝 密",value: "绝 密",},],},
                {label: "署名第一行",width: "100%",type: "input",code: "smdyh",value: "",setting: true,settingType: "font",topPx: 595,styleType: "signatureFont",},
                {label: "署名第二行",width: "100%",type: "input",code: "smdeh",value: "",},
                {label: "署名第三行",width: "100%",type: "input",code: "smdsh",value: "",},
                {label: "时间地点",width: "100%",type: "input",code: "sjdd",value: "",setting: true,settingType: "font",topPx: 710,styleType: "dateAndLocationFont",},
                {label: "图廓",width: "100%",type: "select",code: "tk",value: "double",selectData: [{label: "内细外粗双线",value: "double",},{label: "单线",value: "single",},{label: "花边",value: "curly",}],},
                {label: "指北矢标",width: "100%",type: "select",code: "zbsb",value: 'topright',selectData: [{label: "右上角",value: 'topright',},{label: "左上角",value: 'topleft'}],northIcon: true,settingType: "zhibei",topPx: 800,styleType: "navigator",},
                {label: "比例尺",width: "100%",type: "select",code: "blc",value: "center",selectData: [{label: "底部居中",value: "center"},{label: "底部居左",value: "left"},{label: "底部居右",value: "right"},],setting: true,settingType: "font",topPx: 840,styleType: "scalerFont",},
                {label: "边距：上",width: "53%",type: "numberInput",code: "bj_t",value: 0,},
                {label: "下",width: "calc(47% - 50px)",type: "numberInput",code: "bj_b",value: 0,labelwidth: "15px",},
                {label: "边距：左",width: "53%",type: "numberInput",code: "bj_l",value: 0,},
                {label: "右",width: "calc(47% - 50px)",type: "numberInput",code: "bj_r",value: 0,labelwidth: "15px",},
            ],
            topPx: 435,
            isShowViewSetDialog: false,
            isShowHistory: false,
            isDisabled: false,
            isShowcoorSetdialog: false,
        };
    },
    mounted() {
        document.addEventListener("click", this.isClick, true);
    },
    beforeDestroy() {
        document.removeEventListener("click", this.isClick);
    },
    methods: {
        getZoom() {
            this.preViewOptions.output.mapScale = this.IV.MS.getZoomLevel();
        },
        changeStyle(label, value) {
            this.preViewOptions.elements[label] = value;
        },
        isClick(e) {
            let isSelf = document.getElementsByClassName("viewSetdialog")[0];
            if (isSelf) {
                if (!isSelf.contains(e.target)) {
                    this.isShowViewSetDialog = false;
                }
            }
        },
        //打印选择范围框
        drawPrintRange() {
            var _this = this;
            if (!this.IV.M) {
                this.$message.warning("等待地图加载!");
                return;
            }
            if (_this.boxSelectFlag) {
                _this.plotTemp.remove();
                _this.boxSelectFlag = false;
                return;
            }
            if (this.preViewOptions.output.propoertion == 0) {
                var preoptions = {
                    type: "rectangle",
                };
            } else {
                var preoptions = {
                    type: "rectangle",
                    options: {
                        xyratio: this.preViewOptions.output.propoertion,
                    },
                };
            }

            _this.IV.MS._interactionManager.startInteraction(
                new QTMap.QTDrawPlotInteraction(_this.IV.MS, preoptions, function (feature) {
                    var featureObj = {
                        id: QTMap.QTMapUtils.createUUID(), //唯一值
                        plotType: "polyline", //绘制类型
                        //目标控制点坐标
                        controlPoints: feature.geometry.coordinates[0],
                        fixScreenSize:true, //无尽缩放 默认值是false时 放大地图会导致边框变形   
                        styles: [
                            //必填
                            {
                                rtti: "QTLineStyle", //线单元
                                options: {
                                    "line-color": "blue", //线颜色-建议16进制或者rgb格式
                                    "line-width": 5, //线宽度
                                    "line-dasharray": [1, 1], //虚线的间隔比例,如果为[1,0]则绘制的是实线
                                    "line-opacity": 0.5, //线透明度
                                    // "line-offset": 20//线偏移量，像素单位
                                },
                            },
                        ],
                    };
                    _this.plotTemp = new QTMap.QTMapObject(_this.IV.MS, featureObj);
                    _this.plotTemp.addToMap();
                    _this.boxSelectFlag = true;
                    _this.IV.MS._interactionManager.startInteraction(
                        new QTMap.QTDynamicEditInteraction(_this.IV.MS)
                    );
                })
            );
             // 添加缩放事件监听器
    this.IV.MS.on('zoomend', () => {
        if (_this.plotTemp) {
            _this.plotTemp.removeFromMap();
        }
        drawPrintRange.call(_this);
    });
        },
        preView() {
            if (!this.IV.M) {
                this.$message.warning("等待地图加载!");
                return;
            }
            let rangeCoor;
            if (this.plotTemp) {
                var line = turf.lineString(
                    this.plotTemp._options.controlPoints
                );
                var bbox = turf.bbox(line);
                var lnglat1 = [bbox[2], bbox[3]];
                var lnglat2 = [bbox[0], bbox[1]];
                rangeCoor = [lnglat1, lnglat2];
            } else {
                rangeCoor = [this.mapRangeObj.leftB, this.mapRangeObj.rightT];
            }
            if (rangeCoor) {
                this.preViewOptions.output.mapRange.min = rangeCoor[1]; //图幅范围
                this.preViewOptions.output.mapRange.max = rangeCoor[0];
                this.preViewOptions.elements.title = this.tabListData[1].value; //图文第一行
                this.preViewOptions.elements.title2 = this.tabListData[2].value; //图文第二行
                this.preViewOptions.elements.publisher =this.tabListData[3].value; //发文字号
                this.preViewOptions.elements.classify =this.tabListData[4].value; //密级
                this.preViewOptions.elements.signature =this.tabListData[5].value; //署名第一行
                this.preViewOptions.elements.signature2 =this.tabListData[6].value; //署名第二行
                this.preViewOptions.elements.signature3 =this.tabListData[7].value; //署名第三行
                this.preViewOptions.elements.dateAndLocation =this.tabListData[8].value; //时间地点
                this.preViewOptions.elements.frame = this.tabListData[9].value; //图廓
                this.preViewOptions.elements.navigator.position =this.tabListData[10].value; //指北失标
                this.preViewOptions.elements.scalerStyle =this.tabListData[11].value; //比例尺
                this.preViewOptions.elements.margin.top =this.tabListData[12].value;
                this.preViewOptions.elements.margin.bottom =this.tabListData[13].value;
                this.preViewOptions.elements.margin.left =this.tabListData[14].value;
                this.preViewOptions.elements.margin.right =this.tabListData[15].value;
                switch (this.preViewOptions.output.paper) {
                    case "无":
                        this.preViewOptions.output.paper = "";
                        this.preViewOptions.output.orientation = "";
                        break;
                    case "A4横向":
                        this.preViewOptions.output.paper = "a4";
                        this.preViewOptions.output.orientation = "landscape";
                        break;
                    case "A4纵向":
                        this.preViewOptions.output.paper = "a4";
                        this.preViewOptions.output.orientation = "portrait";
                        break;
                    case "A3横向":
                        this.preViewOptions.output.paper = "a3";
                        this.preViewOptions.output.orientation = "landscape";
                        break;
                    case "A3纵向":
                        this.preViewOptions.output.paper = "a3";
                        this.preViewOptions.output.orientation = "portrait";
                        break;
                }
                this.qtPrintPreviewVisible = true;
                this.addPrintImage();
            }
        },
        addPrintImage() {
            if (this.boxSelectFlag) {
                this.plotTemp.remove();
                this.boxSelectFlag = false;
            }
            this.fileName = this.preViewOptions.elements.title || "图片";
            var container = this.$refs.qtPrintPreview.$refs.qrPrinttemplateContainer;
            QTMap.exportImage(this.IV.MS, this.preViewOptions, (image) => {
                if (container.firstChild) {
                    container.removeChild(container.firstChild);
                }
                container.appendChild(image);
                image.style.width = 800 + "px";
            });
        },
        cancel() {
            this.qtPrintPreviewVisible = false;
            this.signNames = "";
        },
        handChange(item) {
            if (!this.isDisabled) return;
            this.diglogType = item.settingType;
            this.topPx = item.topPx;
            this.isShowViewSetDialog = true;
            this.styleObj = this.preViewOptions.elements[item.styleType];
            this.itemlabel = item.styleType;
        },
        handeHistory() {
            this.isShowHistory = true;
        },
        closeHistory(val) {
            if (val) {
                this.preViewOptions = val;
                this.tabListData[1].value = this.preViewOptions.elements.title; //图文第一行
                this.tabListData[2].value = this.preViewOptions.elements.title2; //图文第二行
                this.tabListData[3].value =this.preViewOptions.elements.publisher; //发文字号
                this.tabListData[4].value =this.preViewOptions.elements.classify; //密级
                this.tabListData[5].value =this.preViewOptions.elements.signature; //署名第一行
                this.tabListData[6].value =this.preViewOptions.elements.signature2; //署名第二行
                this.tabListData[7].value =this.preViewOptions.elements.signature3; //署名第三行
                this.tabListData[8].value =this.preViewOptions.elements.dateAndLocation; //时间地点
                this.tabListData[9].value = this.preViewOptions.elements.frame; //图廓
                this.tabListData[10].value =this.preViewOptions.elements.navigator; //指北失标
                this.tabListData[11].value =this.preViewOptions.elements.scalerStyle; //比例尺
                this.tabListData[12].value =this.preViewOptions.elements.margin.top;
                this.tabListData[13].value =this.preViewOptions.elements.margin.bottom;
                this.tabListData[14].value =this.preViewOptions.elements.margin.left;
                this.tabListData[15].value =this.preViewOptions.elements.margin.right;
            }
            this.isShowHistory = false;
        },
        changeCheck(item) {
            this.isDisabled = item.value;
        },
        closeCoorSetDialog(val) {
            if (val) {
                for (const key in val) {
                    val[key] = val[key].split(",");
                }
                val.leftB[0] = Number(val.leftB[0]);
                val.leftB[1] = Number(val.leftB[1]);
                val.rightT[0] = Number(val.rightT[0]);
                val.rightT[1] = Number(val.rightT[1]);
                this.mapRangeObj = val;
            }
            this.isShowcoorSetdialog = false;
        },
    },
};
</script>

<style lang="scss" scoped>
.previewformItem {
    width: 100%;
    display: flex;
    justify-content: left;
    align-items: center;
    .previewformItemTitle {
        width: 30%;
        text-align: right;
    }
    .qtPrintformOptionItem {
        width: 200px;
        height: 30px;
    }
}
.viewSetdialog {
    position: absolute;
    left: 370px;
    top: 800px;
}
.historyPageC {
    position: absolute;
    left: 600px;
    top: 200px;
}

.qtPrintWrapper {
    background: #f3f3f3;
    margin-top: 30px;
    .iconbtnContainer {
        display: flex;
        .iconbtn {
            width: 30px;
            height: 30px;
            cursor: pointer;
            user-select: none;
            box-sizing: border-box;
        }
        .iconbtnActive {
            border: 1px solid #0d5da4;
        }
        .iconbtn:hover {
            border: 1px solid #0d5da4;
        }
    }

    .qtPrintWrapper {
        display: flex;
        flex-direction: column;

        .qtPrinttitle {
            color: #3074b0;
            font-weight: bold;
            display: block;
            padding: 10px 0;
            &:nth-of-type(1) {
                padding-top: 0;
            }
        }
        .qtPrintformContentZtxx {
            .qtPrintformOptionItems {
                width: calc(100% - 40px);
                display: flex;
                line-height: 30px;
                justify-content: space-between;
            }
            .qtPrintCheckBoxItem {
                height: 30px;
            }
            .qtPrinthistoryBtn {
                width: 80%;
                border: 1px solid #000000;
                border-radius: 6px;
                cursor: pointer;
            }
            .qtPrintItemControl {
                width: 30px;
                cursor: pointer;
            }
        }
        .qtPrintformContainer {
            padding: 0 10px 0px 20px;
            display: flex;
            flex-wrap: wrap;
            grid-gap: 10px;

            .qtPrintformItem {
                display: flex;
                align-items: center;
                width: 100%;
                box-sizing: border-box;
                height: 30px;
                .qtPrintformLabel {
                    display: block;
                    margin-right: 10px;
                    -moz-text-align-last: justify;
                    text-align-last: end;
                }
                .qtPrintformLabelW {
                    width: 86px;
                }
                .qtPrintformOptionItem {
                    flex: 1;
                    display: flex;
                    height: 100%;
                    justify-content: space-between;
                }
                .qtPrintItemBtn {
                    width: calc(50% - 5px);
                    border: 1px solid #000000;
                    border-radius: 6px;
                    cursor: pointer;
                }
                .qtPrintBtnauto {
                    padding: 5px 10px;
                    width: auto;
                    margin-left: 10px;
                }
                .unit {
                    margin-left: 6px;
                }
            }
            .formItemTextarea {
                height: auto;
                .qtPrintformLabel {
                    align-self: self-start;
                }
                textArea {
                    border: 0px;
                    width: 100%;
                    height: 100%;
                    padding-left: 6px;
                    padding-top: 6px;
                    padding-right: 6px;
                    border: 1px solid #8e8e8e;
                    border-radius: 6px;
                }
                textArea:focus-visible {
                    outline: none;
                }
            }
        }
    }
    .qtBtnWrapper {
        display: flex;
        grid-gap: 20px;
        justify-content: center;
        margin-right: 10px;
        margin-top: 20px;
        .qrPrintbtn {
            padding: 4px 30px;
            border: 1px solid #000000;
            border-radius: 6px;
            cursor: pointer;
            user-select: none;
            background: #e6e6e6;
        }
    }
}
</style>