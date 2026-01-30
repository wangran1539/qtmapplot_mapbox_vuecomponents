<template>
    <div class="newRegionDialogWrapper">
        <div class="newRegionDialogTitle">{{ dialogType }}区域</div>
        <div class="newRegionDialogContainer">
            <div v-for="(item, index) in listData" :key="index">
                <div class="newRegionDialogItem" v-if="!item.dialogType || item.dialogType == dialogType">
                    {{ item.label }}
                    <qtTextInput class="qtInput" v-if="item.type === 'input'" v-model="regionForm[item.key]"/>
                    <qtSelectInput class="qtInputSelect" v-if="item.type === 'inputSelect'" v-model="regionForm[item.key]" @change="selectChange(item.key)"  :selectList="item.selectList" />
                    <qtSelect
                        class="qtSelect"
                        v-if="item.type === 'select'"
                        v-model="regionForm[item.key]"
                        :selectList="item.selectList"
                        @change="selectChange(item.key)"
                    />
                </div>
            </div>
            <div class="newRegionDialogItem qtSelectInputItem" v-if="regionForm.type == 1">
                坐标
                <div>
                    <textarea class="qtSelectInput" v-model="regionForm.geoJson" placeholder="123，43，111，31，54，33"/>
                    <button @click="preview">预览</button>
                   
                </div>
                
            </div>
            <div class="newRegionDialogItem" v-if="regionForm.type == 0">
                工具
                <div class="regionSvgContainer">
                    <div
                        class="regionSvgItem"
                        v-html="item.svg"
                        v-for="(item, index) in svgList"
                        :key="index"
                        :style="{background:drawType == item.type ? '#c1ddff' : '#e6e6e6',}"
                        @click="draw(item.type)"
                    ></div>
                </div>
            </div>
            <div class="newRegionDialogItem" v-if="regionForm.type == 2">
                文件
                <div class="fileContainer">
                    <qtTextInput class="qtInput" v-model="fileName" readonly />
                    <div class="fileBtn" @click="openFile">...</div>
                </div>
            </div>
             <div class="textContainer" v-if="regionForm.type == 1&&dialogType=='编辑'">
                        双击区域进入控制点模式可以直接修改区域范围
                </div>
        </div>
        
        <div class="newRegionDialogBtnContainer" >
            <button @click="saveOrUpdate">确定</button>
            <button @click="close">取消</button>
        </div>
    </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
export default {
    name: "newRegionDialog",
    props: ["RM", "dialogType", "formData"],
    data() {
        return {
            drawType: "",
            regionForm: {
                categoryId: "",
                name: "",
                geoJson: "",
                type: 1,
            },
            fileName: "",
            svgConfig,
            svgList: [
                { svg: svgConfig.regionDrawCircle, type: "circle" },
                { svg: svgConfig.regionDrawPolygon, type: "polygon" },
                { svg: svgConfig.regionDrawPolyline, type: "rectangle" },
            ],
            listData: [
                { label: "名称", type: "input", key: "name" },
                { label: "类别", type: "inputSelect", key: "categoryId", selectList: []},
                {
                    label: "方式",
                    type: "select",
                    key: "type",
                    dialogType: "新建",
                    selectList: [
                        { label: "坐标输入", value: 1 },
                        { label: "手动绘制", value: 0 },
                        { label: "文件导入(*.geoJson)", value: 2 },
                    ],
                },
            ],
        };
    },
    created() {
        this.init();
    },
    methods: {
        init() {
            this.regionMakerList = {};
            this.regionForm = JSON.parse(JSON.stringify(this.formData));
            this.listData[1].selectList = this.RM.listCategory;
        },
        //选择框change事件，清空geoJSon和地图maker
        selectChange(key) {
            if (key == "categoryId") {
                return;
            }
            this.regionForm["geoJson"] = "";
            this.cleraMaker();
        },
        //清空地图marker
        cleraMaker() {
            for (const key in this.regionMakerList) {
                this.regionMakerList[key].remove();
            }
            if (this.plotTemp) {
                this.drawType = "";
                this.plotTemp.remove();
                this.plotTemp = null;
            }
            this.regionMakerList = {};
        },
        //将输入的内容转换成坐标数组
        convertToCoordinates(val) {
            if (Object.prototype.toString.call(val) == "[object Array]") {
                return val;
            }
            let newVal = val;
            let coordinates = newVal.split("").includes(",") ? val.split(",") : val.split("，");
            let newcoordinates = [];
            coordinates.map((item, index) => {
                if (index % 2 == 0) {
                    newcoordinates.push([Number(coordinates[index]),Number(coordinates[index + 1]),]);
                }
            });
            return newcoordinates;
        },
        //新建,编辑
        saveOrUpdate() {
            const obj = {
                ...this.regionForm,
            };
            for (const key in obj) {
                if (obj[key] === "") {
                    this.$message.warning("新建信息不能为空！");
                    return;
                }
            }
            obj.geoJson = this.convertToCoordinates(obj.geoJson);
            if (obj.geoJson.length <= 2) {
                this.$message.warning("至少需要输入3个坐标！");
                return;
            }
            let allDifferent = true;
            this.RM.listCategory.forEach(element => {
                if(element.value === this.regionForm.categoryId.value){
                    allDifferent = false;
                }
            });
            if (allDifferent) {
                this.newAreaCategory(obj);
            }else{
                obj.categoryId = obj.categoryId.value
                this.addBarrier(obj)
            }
        },
        //新建分类
        newAreaCategory(obj) {
            const object = {
                name:this.regionForm.categoryId.value,
            };
            this.RM.H.upsertAreaCategory(object).then((res) => {
                this.$message.success("新建分类成功");
                this.RM.refreshTree()
                obj.categoryId = res.data.data.id
                this.addBarrier(obj)
            });
        },
        // 新建范围
        addBarrier(obj){
            obj.type == 1 ? obj.geoJson.push(obj.geoJson[0]) : obj.geoJson.pop()
            obj.geoJson = JSON.stringify(obj.geoJson);
            this.RM.H.upsertArea(obj).then((res) => {
                const regionItem = {
                        id: res.data.data.id,
                        controlPoints: JSON.parse(obj.geoJson),
                };
                if (this.dialogType == "新建") {
                    this.$parent.showIds.push(regionItem);
                }else{
                    this.$parent.removeRegion(obj.id)
                }
                this.$emit("showRegions", [regionItem]);
                this.$message.success(`${this.dialogType}区域成功`);
                this.RM.refreshTree();
                this.close();
            });
        },
        //坐标预览
        preview() {
            //先判断坐标位数是否正确
            // if (this.convertToCoordinates(this.regionForm.geoJson).length %2!=0) {
            //     this.$message.warning("");
            //     return;
            // }
            this.cleraMaker();
            const interaction = new QTMap.QTDynamicShapeEditInteraction(this.RM.MS);
            this.RM.MS.interactionManager.startInteraction(interaction);
            const controlPointsArray = this.convertToCoordinates(this.regionForm.geoJson);
            if (controlPointsArray.length <= 2) {
                this.$message.warning("请输入正确的坐标位数");
                return;
            }
            const style = {
                id: "QTFillColorStyle",
                plotType: "polygon",
                styles: [
                    {
                        name: "2D样式",
                        rtti: "QT2DStyleNode",
                        visible: true,
                        options: {
                            "layer-opacity": 1,
                        },
                        children: [
                            {
                                rtti: "QTFillColorStyle",
                                options: {
                                    visible: true,
                                    "fill-color": "#FF0000",
                                    "fill-opacity": 0.5,
                                },
                            },
                        ],
                    },
                ],
                controlPoints: controlPointsArray,
                attributes: {},
                baseZoom: this.RM.MS.getDrawPlotZoom(),
            };
            const o = new QTMap.QTMapObject(this.RM.MS,Object.assign({}, style));
            o.addToMap();
            interaction.on("controlpointupdated", (s, o) => {
                this.regionForm.geoJson = o._options.controlPoints;
            });
            this.regionMakerList[o.id] = o;
        },
        draw(drawType) {
            this.drawType = drawType;
            var _this = this;
            if (_this.plotTemp) {
                _this.plotTemp.remove();
                _this.plotTemp = null;
                _this.drawType = "";
                return;
            }
            _this.RM.MS._interactionManager.startInteraction(new QTMap.QTDrawPlotInteraction(_this.RM.MS,drawType,function (feature) {
                        var featureObj = {
                            id: QTMap.QTMapUtils.createUUID(), //唯一值
                            plotType: "polyline", //绘制类型
                            //目标控制点坐标
                            controlPoints: feature.geometry.coordinates[0],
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
                        _this.plotTemp = new QTMap.QTMapObject(_this.RM.MS,featureObj);
                        _this.plotTemp.addToMap();
                        //给form geoJson赋值
                        _this.regionForm.geoJson =feature.geometry.coordinates[0];
                        _this.RM.MS._interactionManager.startInteraction(new QTMap.QTDynamicEditInteraction(_this.RM.MS));
                    }
                )
            );
        },
        openFile() {
            let file = document.createElement("input");
            file.type = "file";
            file.addEventListener("change", (fe) => {
                const reader = new FileReader();
                reader.readAsText(fe.target.files[0]);
                reader.onload = (e) => {
                    try {
                        const fileContent = JSON.parse(e.target.result);
                        this.fileName = fileContent.name;
                        this.regionForm.geoJson =fileContent.features[0].geometry.coordinates;
                    } catch (error) {
                        this.$message.warning("文件格式有误！");
                        console.error("Error parsing JSON:", error);
                    }
                };
            });
            file.click();
        },
        close() {
            this.cleraMaker();
            this.$parent.isShowNewRegionDialog = false;
        },
    },
};
</script>

<style lang='scss' scoped>
.newRegionDialogWrapper {
    border: #7d7d7d solid 1px;
    width: 260px;
    position: absolute;
    left: 320px;
    top: 0px;
    background-color: #f1f1f1;
    .textContainer{
        width: 70%;
        font-size: 14px;
        margin-left: 60px;
        margin-top: 10px;
    }
    .newRegionDialogBtnContainer {
        width: 70%;
        margin: 20px auto;
        display: flex;
        justify-content: space-between;
        button {
            width: 80px;
            height: 30px;
            border: 1px solid #4d4d4d;
            background: #e6e6e6;
            border-radius: 6px;
            cursor: pointer;
            user-select: none;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 0 20px;
        }
    }
    .newRegionDialogTitle {
        width: 100%;
        height: 38px;
        background-color: #284977;
        font-size: 18px;
        color: #ffffff;
        display: flex;
        align-items: center;
        box-sizing: border-box;
        justify-content: space-between;
        padding: 0px 8px;
    }
    .newRegionDialogContainer {
        width: 85%;
        margin: 20px auto;
    }
    .newRegionDialogItem {
        display: flex;
        justify-content: space-between;
        margin-top: 10px;
        align-items: center;
        .fileContainer {
            display: flex;
            width: 170px;
            .fileBtn {
                width: 30px;
                height: 30px;
                border-radius: 5px;
                display: flex;
                justify-content: center;
                background: #e6e6e6;
                border: 1px solid #4d4d4d;
                box-sizing: border-box;
                margin-left: 5px;
            }
            .qtInput {
                flex: 1;
            }
        }
        .regionSvgContainer {
            width: 170px;
            height: 30px;
            display: flex;
            align-items: center;
            .regionSvgItem {
                display: flex;
                justify-content: center;
                align-items: center;
                width: 20px;
                height: 20px;
                background: #e6e6e6;
                border: 1px solid #4d4d4d;
                padding: 5px;
                border-radius: 5px;
                margin-right: 5px;
                cursor: pointer;
            }
        }
        .qtSelect {
            width: 170px;
            height: 30px;
        }
        .qtInput {
            width: 170px;
            height: 30px;
        }
        .qtSelectInput {
            width: 170px;
            height: 30px;
        }
    }
    .qtSelectInputItem {
        align-items: flex-start;
        button {
            width: 100%;
            height: 26px;
            border: 1px solid #4d4d4d;
            background: #e6e6e6;
            border-radius: 6px;
            cursor: pointer;
            user-select: none;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 0 20px;
            margin-top: 20px;
        }
    }
    .qtSelectInputBtn {
        width: 120px;
        height: 30px;
        border: 1px solid #4d4d4d;
        background: #e6e6e6;
        border-radius: 6px;
        cursor: pointer;
        user-select: none;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 0 20px;
    }
}
</style>