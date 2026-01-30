<template>
    <div class="qtWrapper">
        <!-- <div class="testMenu">
            <qtPlotLibrary class="qtPlotLibrary" />


        </div>
        <div class="testMenu">
            <div class="testMenuContent">

            </div>
            <qtPlotManage class="qtPlotManage" />
        </div>
        <qtPlotAttriubte :styles="styles" @styleChange="styleChange" :styleDataConfig="styleDataConfig" />
        <div class="testMenu">
            <qtMapManage />
        </div> -->
        <!-- <qtMapStyle></qtMapStyle> -->
        <!-- 颜色配置 -->
        <!-- <qtColorOption :http="http" :baseUrl="baseUrl"></qtColorOption>
        <qtLabelManage>
        </qtLabelManage>
        <qtStyleSqlManager :http="http" :baseUrl="baseUrl"></qtStyleSqlManager> -->
        <!-- <qtModelManager></qtModelManager> -->
        <!-- <tsbhLabelAttribute></tsbhLabelAttribute> -->
        <qtPlotAttriubte :http="http" :baseUrl="baseUrl" :styleDataConfig="styleDataConfig" :styles="styles"></qtPlotAttriubte>
        <qtModelAttriubte :http="http" :baseUrl="baseUrl"/>
        <!-- 战场环境 -->
        <!-- <qtBattleGround :http="http" :baseUrl="baseUrl"></qtBattleGround> -->
        <!-- 标号管理 -->
        <!-- <qtNumberManagement></qtNumberManagement> -->
    </div>
</template>

<script>
import request from "@/utils/request.js";

export default {
    data() {
        return {
            http: request,
            baseUrl: {
                // tshtBaseUrl: 'http://192.168.3.11:17981/',
                plotBaseUrl: "http://192.168.3.11:28088/",
                optionBaseUrl: "", //设置
                // broadcastingUrl: "http://192.168.3.11:17981/",//演播
                tshtBaseUrl: "situationsys/", //标绘
                broadcastingUrl: "situationsys/", //演播
                attributeUrl: "api/", //属性
                ddtfUrl: "http://192.168.3.11/demo1/#/", //导弹突防
                ylzhUrl: "http://192.168.3.11/demo/#/", //以陆制海
                modelUrl: "api/", //模型管理
                styleManagerUrl: "api", //样式库管理
                colorOptionUrl: "api", //颜色配置
                imgUrl: "dev-api/",
            },
            testNum: 6,
            styleDataConfig: {
                QTTreeEquleMultiLineStyle: {
                    rtti: "QTTreeEquleMultiLineStyle",
                    simplifyStyleData: [
                        [
                            {
                                name: "颜色",
                                width: 30,
                                type: "color",
                                key: "line-color",
                            },
                            {
                                name: "透明度",
                                range: [0, 1],
                                step: 0.1,
                                type: "sliderNumber",
                                key: "line-opacity",
                            },
                        ],
                        [
                            {
                                name: "宽度",
                                type: "numberInput",
                                key: "line-width",
                            },
                            {
                                name: "线型",
                                range: [
                                    {
                                        label: "实线",
                                        value: [1, 0],
                                    },
                                    {
                                        label: "虚线",
                                        value: [1, 1],
                                    },
                                ],
                                type: "select",
                                key: "line-dasharray",
                            },
                        ],
                    ],
                    name: "QTTreeEquleMultiLineStyle",
                    styleData: [
                        [
                            {
                                name: "颜色",
                                width: 30,
                                type: "color",
                                key: "line-color",
                            },
                            {
                                name: "透明度",
                                range: [0, 1],
                                step: 0.1,
                                type: "sliderNumber",
                                key: "line-opacity",
                            },
                        ],
                        [
                            {
                                name: "宽度",
                                type: "numberInput",
                                key: "line-width",
                            },
                            {
                                name: "线型",
                                range: [
                                    {
                                        label: "实线",
                                        value: [1, 0],
                                    },
                                    {
                                        label: "虚线",
                                        value: [1, 1],
                                    },
                                ],
                                type: "select",
                                key: "line-dasharray",
                            },
                        ],
                        [
                            {
                                name: "偏移量",
                                type: "numberInput",
                                key: "line-offset",
                            },
                        ],
                        [
                            {
                                name: "两端线高",
                                type: "numberInput",
                                key: "line-height",
                            },
                        ],
                        [
                            {
                                name: "组合线间距",
                                type: "numberInput",
                                key: "line-space",
                            },
                        ],
                    ],
                },
            },
            styles: [
                {
                    name: "",
                    rtti: "QTTreeEquleMultiLineStyle",
                    id: "79f8952f3636a588feecd0af47c29593QTTreeEquleMultiLineStyle0",
                    objectId: "79f8952f3636a588feecd0af47c29593",
                    visible: true,
                    options: {
                        "line-color": "red",
                        "line-opacity": 1,
                        "line-width": 2,
                        "line-dasharray": [1, 0],
                        "line-smooth": false,
                        "line-offset": 0,
                        "line-number": 2,
                        "line-space": 5,
                        "line-start-type": "line-open",
                        "line-end-type": "line-open",
                        "line-height": 24,
                        "line-equal-type": "insertSpace",
                        "line-equal-number": 35,
                        "line-equal-space": 0,
                        "mid-fill": 0,
                    },
                    children: [
                        {
                            name: "",
                            rtti: "QTMultiSymbolStyle",
                            id: "fe18bd070be9f198e5fcab98ea37d4bb",
                            objectId: "79f8952f3636a588feecd0af47c29593",
                            visible: true,
                            options: {
                                "layer-opacity": 1,
                                type: "10:001010104000",
                                width: 20,
                                height: 20,
                                color: "red",
                                opacity: 1,
                                isMirror: false,
                                rotation: 0,
                                offset: [0, 0],
                                scale: 1,
                            },
                            children: [],
                        },
                    ],
                },
            ],
            testTreeList: [
                {
                    name: "1",
                    children: [
                        {
                            name: "2",
                            children: [
                                {
                                    name: "3",
                                    children: [
                                        {
                                            name: "4",
                                            children: [
                                                {
                                                    name: "5",
                                                },
                                            ],
                                        },
                                    ],
                                },
                            ],
                        },
                    ],
                },
                {
                    name: "1-1",
                    children: [
                        {
                            name: "2-2",
                            children: [
                                {
                                    name: "3-3",
                                    children: [
                                        {
                                            name: "4-4",
                                            children: [
                                                {
                                                    name: "5-5",
                                                },
                                                {
                                                    name: "5-5",
                                                },
                                                {
                                                    name: "5-5",
                                                },
                                                {
                                                    name: "5-5",
                                                },
                                                {
                                                    name: "5-5",
                                                },
                                            ],
                                        },
                                    ],
                                },
                            ],
                        },
                    ],
                },
            ],
        };
    },
    async created() {
        await this.eachTreeDataAndSet(this.testTreeList, async (res) => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve();
                }, 1000);
            });
        });
        console.log("over");
    },
    methods: {
        // 递归循环树结构并对每一项进行操作
        eachTreeDataAndSet(list, callback) {
            return new Promise(async (resolve) => {
                const eachPromiseList = list.map((item) => {
                    return new Promise(async (listResolve) => {
                        await callback(item);
                        if (item.children && item.children.length) {
                            await this.eachTreeDataAndSet(
                                item.children,
                                callback
                            );
                        }
                        listResolve();
                    });
                });
                await Promise.all(eachPromiseList);
                resolve();
            });
        },
        asyncMethod() {
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve();
                }, 3000);
            });
        },
        styleChange(styles, param) {
            console.log(param);
            console.log(styles);
        },
    },
};
</script>

<style lang="scss" scoped>
.qtWrapper {
    width: 100%;
    height: 100%;
    display: flex;
    .testMenu {
        width: 400px;
        height: 100%;
        background: pink;
        .testMenuContent {
            width: 100%;
            height: 30%;
        }
        .qtPlotManage {
            width: 100%;
            height: 70%;
            padding: 40px 20px;
            box-sizing: border-box;
        }
        .qtPlotLibrary {
            padding: 40px 20px;
            width: 100%;
            height: 100%;
            box-sizing: border-box;
        }
    }
}
</style>