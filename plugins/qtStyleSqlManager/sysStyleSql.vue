<!--
 * @Date: 2023-10-21 18:33:08
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-11-10 18:46:22
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\qtStyleSqlManager\sysStyleSql.vue
-->
<template>
    <qtQuickPage :title="'标号样式库'" class="sysStyleSql_box">
        <div class="head">
            <label>样式类型</label>
            <qtSelect v-model="value" :selectList="options" @change="selectChange"> </qtSelect>
        </div>
        <!-- 列表展示组件 -->
        <iconGrid
            class="iconList"
            ref="grid-list"
            :gridData="gridData"
            :props="defaultProps"
            :imgBaseUrl="baseUrl.imgUrl + 'situationsys/'"
            :showType="showType"
        ></iconGrid>

        <!-- 按钮列表 -->
        <div class="botBtns">
            <div
                class="qt-button"
                v-html="svgConfig.qtGridMode"
                :title="'网格结构'"
                @click="showType = false"
            ></div>
            <div
                class="qt-button"
                v-html="svgConfig.qtTreeMode"
                :title="'树结构'"
                @click="showType = true"
            ></div>
            <div class="qt-button infoedit">
                <div v-html="svgConfig.qtEdit" style="width:20px"></div>
                信息编辑
            </div>
            <div
                class="qt-button"
                v-html="svgConfig.qtClose"
                @click="removeGrid"
            ></div>
        </div>
        <div class="qt-button footbtn" @click="createStyle">
            <div v-html="svgConfig.qtColorAddBtn"></div>
            创建样式
        </div>
		<importExport></importExport>
        <!-- 创建样式弹窗 -->
        <qtBorderDialog
            class="qtBorderDialog"
            v-if="createStyleVisible"
            :title="'创建样式'"
            @close="createStyleVisible = false"
        >
            <div class="formContent">
                <div class="formItem">
                    <div class="formItemLabel">样式类型</div>
                    <select
                        v-model="styleType"
                        @change="styleTypeChange"
                        class="formItemSelect"
                    >
                        <option
                            v-for="(item, index) in plotDictList"
                            :key="index"
                            :value="item"
                        >
                            {{ item.name }}
                        </option>
                    </select>
                </div>
                <div class="formItem">
                    <div class="formItemLabel">样式名称</div>
                    <input
                        class="formItemInput"
                        type="text"
                        v-model="styleName"
                    />
                </div>

                <div
                    class="formItemWrapper"
                    v-for="(item, index) in styleType.styles"
                    :key="index"
                >
                    <div class="formItem" v-if="item.type === 'textInput'">
                        <div class="fornItemLabel">
                            {{ item.name }}
                        </div>
                        <div class="formItemContent">
                            <input
                                class="formItemInput"
                                type="text"
                                v-model="form[item.key]"
                            />
                        </div>
                    </div>
                    <div class="formItem" v-if="item.type === 'numberInput'">
                        <div class="formItemLabel">
                            {{ item.name }}
                        </div>
                        <div class="formItemContent">
                            <tsbhNumberInput
                                class="formItemInput"
                                :step="0.1"
                                :maxNum="item.max"
                                :minNum="item.min"
                                v-model="form[item.key]"
                            />
                        </div>
                    </div>
                    <div class="formItem" v-if="item.type === 'colorInput'">
                        <div class="formItemLabel">
                            {{ item.name }}
                        </div>
                        <div class="formItemContent">
                            <input type="color" v-model="form[item.key]" />
                        </div>
                    </div>
                    <div class="formItem" v-if="item.type === 'select'">
                        <div class="formItemLabel">
                            {{ item.name }}
                        </div>
                        <div class="formItemContent">
                            <select
                                v-model="form[item.key]"
                                class="formItemSelect"
                            >
                                <option
                                    v-for="(ite, ind) in item.selectList"
                                    :key="ind"
                                    :value="ite.value"
                                >
                                    {{ ite.label }}
                                </option>
                            </select>
                        </div>
                    </div>
                </div>
                <div class="formItem formItemUpload">
                    <div class="formItemLabel">缩略图</div>
                    <div class="smallImg">
                        <el-image :src="imageUrl" fit="fill"></el-image>
                        <el-upload
                            class="upload-demo"
                            action="https://jsonplaceholder.typicode.com/posts/"
                            :on-change="handleChange"
                            :before-upload="beforeUpload"
                            :show-file-list="false"
                            :file-list="fileList"
                            :auto-upload="false"
                            list-type="picture"
                        >
                            <el-button class="qt-button">替换</el-button>
                        </el-upload>
                    </div>
                </div>
                <div class="formButton">
                    <div class="btn" @click="onSubmit">
                        <span>确认</span>
                    </div>
                    <div class="btn" @click="cancel">
                        <span>取消</span>
                    </div>
                </div>
            </div>
        </qtBorderDialog>
    </qtQuickPage>
</template>
 
<script>
import * as styleManageApi from "../http/qtStyleManagerApi";
import svgConfig from "@p/svgConfig";
import importExport from './importExport.vue'
export default {
    props: ["http", "baseUrl"],
	components:{
		importExport
	},
    data() {
        return {
            options: [
                {
                    value: "point",
                    label: "点标号样式",
                },
                {
                    value: "line",
                    label: "线标号样式",
                },
                {
                    value: "fill",
                    label: "面标号样式",
                },
                {
                    value: "arrow",
                    label: "箭头标号样式",
                },
                {
                    value: "label",
                    label: "注记样式",
                },
            ],
            plotDictList: [
                {
                    name: "点标号样式",
                    value: "point",
                    styles: [
                        {
                            name: "颜色",
                            key: "color",
                            type: "colorInput",
                        },
                        {
                            name: "大小",
                            key: "scale",
                            type: "numberInput",
                        },
                        {
                            name: "透明度",
                            key: "opacity",
                            type: "numberInput",
                        },
                    ],
                },
                {
                    name: "线标号样式",
                    value: "line",
                    styles: [
                        {
                            name: "线宽",
                            key: "line-width",
                            type: "numberInput",
                        },
                        {
                            name: "线型",
                            key: "line-dasharray",
                            type: "select",
                            selectList: [
                                {
                                    label: "实线",
                                    value: [1, 0],
                                },
                                {
                                    label: "短划线",
                                    value: [2, 1],
                                },
                                {
                                    label: "方点线",
                                    value: [1, 2],
                                },
                                {
                                    label: "点划线",
                                    value: [4, 2, 1, 2],
                                },
                                {
                                    label: "双点线",
                                    value: [4, 2, 1, 2, 1, 2],
                                },
                                {
                                    label: "常规虚线1",
                                    value: [6, 2],
                                },
                                {
                                    label: "常规虚线2",
                                    value: [6, 2, 3, 2, 3, 2],
                                },
                                {
                                    label: "常规虚线3",
                                    value: [6, 2, 3, 2, 3, 2, 3, 2],
                                },
                            ],
                        },
                        {
                            name: "颜色",
                            key: "line-color",
                            type: "colorInput",
                        },
                        {
                            name: "透明度",
                            key: "line-opacity",
                            type: "numberInput",
                        },
                    ],
                },
                {
                    name: "面标号样式",
                    value: "fill",
                    styles: [
                        {
                            name: "边线颜色",
                            key: "line-color",
                            type: "colorInput",
                        },
                        {
                            name: "边线透明度",
                            key: "line-opacity",
                            type: "numberInput",
                        },
                        {
                            name: "线型",
                            key: "line-dasharray",
                            type: "select",
                            selectList: [
                                {
                                    label: "实线",
                                    value: [1, 0],
                                },
                                {
                                    label: "短划线",
                                    value: [2, 1],
                                },
                                {
                                    label: "方点线",
                                    value: [1, 2],
                                },
                                {
                                    label: "点划线",
                                    value: [4, 2, 1, 2],
                                },
                                {
                                    label: "双点线",
                                    value: [4, 2, 1, 2, 1, 2],
                                },
                                {
                                    label: "常规虚线1",
                                    value: [6, 2],
                                },
                                {
                                    label: "常规虚线2",
                                    value: [6, 2, 3, 2, 3, 2],
                                },
                                {
                                    label: "常规虚线3",
                                    value: [6, 2, 3, 2, 3, 2, 3, 2],
                                },
                            ],
                        },
                        {
                            name: "填充颜色",
                            key: "fill-color",
                            type: "colorInput",
                        },
                        {
                            name: "填充明度",
                            key: "fill-opacity",
                            type: "numberInput",
                        },
                    ],
                },
                {
                    name: "箭头标号样式",
                    value: "arrow",
                    styles: [
                        {
                            name: "边线颜色",
                            key: "line-color",
                            type: "colorInput",
                        },
                        {
                            name: "边线透明度",
                            key: "line-opacity",
                            type: "numberInput",
                        },
                        {
                            name: "线型",
                            key: "line-dasharray",
                            type: "select",
                            selectList: [
                                {
                                    label: "实线",
                                    value: [1, 0],
                                },
                                {
                                    label: "短划线",
                                    value: [2, 1],
                                },
                                {
                                    label: "方点线",
                                    value: [1, 2],
                                },
                                {
                                    label: "点划线",
                                    value: [4, 2, 1, 2],
                                },
                                {
                                    label: "双点线",
                                    value: [4, 2, 1, 2, 1, 2],
                                },
                                {
                                    label: "常规虚线1",
                                    value: [6, 2],
                                },
                                {
                                    label: "常规虚线2",
                                    value: [6, 2, 3, 2, 3, 2],
                                },
                                {
                                    label: "常规虚线3",
                                    value: [6, 2, 3, 2, 3, 2, 3, 2],
                                },
                            ],
                        },
                        {
                            name: "线宽",
                            key: "line-width",
                            type: "numberInput",
                        },
                        {
                            name: "填充颜色",
                            key: "fill-color",
                            type: "colorInput",
                        },
                        {
                            name: "填充明度",
                            key: "fill-opacity",
                            type: "numberInput",
                        },
                    ],
                },
                {
                    name: "注记样式",
                    value: "label",
                    styles: [
                        {
                            name: "颜色",
                            key: "label-color",
                            type: "colorInput",
                        },
                        {
                            name: "大小",
                            key: "label-size",
                            type: "numberInput",
                        },
                        {
                            name: "底衬",
                            key: "label-halo-color",
                            type: "colorInput",
                        },
                    ],
                },
            ],
            form: {},
            styleName: "",
            styleType: {
                name: "点标号样式",
                value: 0,
                styles: [
                    {
                        name: "颜色",
                        key: "color",
                        type: "colorInput",
                    },
                    {
                        name: "大小",
                        key: "scale",
                        type: "numberInput",
                    },
                    {
                        name: "透明度",
                        key: "opacity",
                        type: "numberInput",
                    },
                ],
            },
            fileList: [],
            createStyleVisible: false,
            url: "",
            gridData: [],
            value: "",
            stylesByPlotData: {}, //从棋子上获取的styles数据
            defaultProps: {
                label: "name",
                img: "picPath",
            },
            showType: false,
            svgConfig: svgConfig,
        };
    },
    mounted() {
        this.getAllStyle();
    },
    methods: {
        handleChange(files, fileList) {
            if (fileList.length > 1) {
                fileList.splice(0, 1);
            }
            this.fileList = fileList;
            let file = this.fileList[0];
            this.imageUrl = file.url;
        },
        beforeUpload(file) {
            this.fileName = file.name;
        },
        styleTypeChange() {
            this.form = {};
        },
        //确认创建
        // onSubmit () {
        //   this.createStyleVisible = false;
        //   let formData = new FormData();
        //   formData.append('file', this.fileList[0].raw);
        //   formData.append('labelStyle', this.stylesByPlotData);
        //   formData.append('name', this.form.styleName, this.stylesByPlotData);
        //   formData.append('type', 0);//this.form.plotType
        //   styleManageApi.editStyle(this.http,this.baseUrl,formData).then(res=>{
        //       if(res.data.code === 200){
        //           this.$message('创建成功');
        //           this.getAllStyle();
        //       };
        //       this.form= {
        //           styleName:'',
        //           plotType:0,
        //       };
        //       this.fileList = [];
        //       this.stylesByPlotData = [];
        //   });
        // },
        onSubmit() {
            let stylesByPlotData = this.form;
            stylesByPlotData.plotType = this.styleType.value;
            this.stylesByPlotData = JSON.stringify(stylesByPlotData);
            let formData = new FormData();
            formData.append("file", this.fileList[0].raw);
            formData.append("labelStyle", this.stylesByPlotData);
            formData.append("name", this.styleName);
            formData.append("type", this.styleType.value); //this.form.plotType
            styleManageApi
                .editStyle(this.http, this.baseUrl, formData)
                .then((res) => {
                    if (res.data.code === 200) {
                        this.$message("创建成功");
                        this.createStyleVisible = false;
                        this.clear();
                        this.getAllStyle();
                    }
                });
        },
        cancel() {
            this.createStyleVisible = false;
            this.clear();
        },
        clear() {
            this.form = {};
            this.fileList = [];
            this.stylesByPlotData = {};
            this.styleName = "";
            this.styleType = this.plotDictList[0];
        },
        //选中值发生变化时
        selectChange(val) {
            this.getAllStyle(val);
        },
        //打开创建样式弹窗
        openDialog() {
            this.createStyleVisible = !this.createStyleVisible;
            //修改点击事件选中标号时弹出标号属性
        },
        // createStyle () {
        //   this.$message('请先选择一个标号');
        //   window.mapSDK && window.mapSDK.once('click', (a, b, c) => {
        //     console.log(a, b, c);
        //     let plotDict = {
        //       "point": 0,
        //       "复合": 1,
        //       "polygon": 2,
        //     };
        //     let plot = b[0];
        //     if (plot) {
        //       console.log(plot._options.styles);
        //       let styles = plot._options.styles;
        //       let plotType = JSON.parse(JSON.stringify(plot._options.plotType));
        //       this.$message('样式获取成功');
        //       console.log('获取的样式为', JSON.stringify(styles));
        //       this.stylesByPlotData = JSON.stringify(styles);
        //       this.form.plotType = mapSDK.getDataFromPlotDict(plotType);
        //       this.createStyleVisible = !this.createStyleVisible;
        //     };
        //   });
        // },
        createStyle() {
            this.createStyleVisible = !this.createStyleVisible;
        },
        //获取所有样式
        getAllStyle(type) {
            let param = {
                type: type,
            };
            styleManageApi
                .getStyleListByType(this.http, this.baseUrl, param)
                .then((res) => {
                    let data = res.data.result;
                    this.gridData = data;
                });
        },
        //点击关闭按钮时
        removeGrid() {
            let checked = this.$refs["grid-list"].checked;
            if (checked) {
                // this.gridData = this.gridData.filter(item=>{
                //     return !checked.includes(item);
                // });
                let params = [];
                checked.forEach((item) => {
                    params.push(item.id);
                });
                styleManageApi
                    .removeStyleByIds(this.http, this.baseUrl, params)
                    .then((res) => {
                        if (res.data.code === 200) {
                            this.getAllStyle(this.value ? this.value : null);
                        }
                    });
            } else {
                this.$message("请选择数据!");
            }
        },
    },
    beforeDestroy() {},
};
</script>

<style lang="scss" scoped>

.head {
    margin: 10px;
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 5px;
    label {
        display: flex;
        align-items: center;
    }
}
.qtBorderDialog {
    min-width: 15vw;
}
.formContent {
    padding: 20px;
    display: flex;
    flex-direction: column;
    grid-gap: 10px;
}
.formItem {
    display: grid;
    grid-template-columns: auto 1fr;
    height: 30px;
    align-items: center;
    .formItemContent {
        height: 100%;
    }

    .formItemLabel {
        width: 80px;
        font-size: 14px;
    }
    .formItemInput {
        width: 100%;
        height: 100%;
    }
    .formItemSelect {
        width: 100%;
        height: 100%;
    }
}
.formItemUpload {
    height: auto;
}
.formButton {
    display: flex;
    justify-content: center;
    grid-gap: 40px;
    .btn {
        display: flex;
        font-size: 14px;
        flex-direction: row;
        align-items: center;
        justify-content: space-evenly;
        border-radius: 5px;
        background: rgb(230, 230, 230);
        border: 1px solid #000;
        padding: 8px 30px;
    }
}
.iconList {
    width: 100%;
    margin: 10px;
}
// .qt-button {
//     width: auto !important;
    // display: flex;
    // font-size: 0.5rem;
    // flex-direction: row;
    // align-items: center;
    // justify-content: space-evenly;
    // border-radius: 5px;
    // background: rgb(230, 230, 230);
    // border: 1px solid #000;
// }
.botBtns {
    width: 100%;
    margin: 10px;
    display: grid;
    gap: 5px;
    grid-template-columns: repeat(8, 1fr);
    .infoedit {
        grid-column: 4/8;
    }
}
.footbtn {
	width:auto !important;
	padding: 0 10px;
    margin: 10px;
    display: flex;
    left: 30%;
    position: relative;
}
.form {
    margin: 10px;
    color: #000;
}
.checkbox {
    border: 1px solid #000;
    border-radius: 5px;
    color: #000;
    .el-input {
        color: #000 !important;
    }
}
.smallImg {
    display: grid;
    gap: 10px;
    grid-template-columns: 100px 1fr;
    grid-template-rows: 100px;
    .upload-demo {
        display: flex;
        align-items: center;
    }
}
</style>