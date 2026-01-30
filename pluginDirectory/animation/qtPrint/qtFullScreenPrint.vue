<template>
    <div class="qtFullScreenPrintWrapper">
        
        <div class="qtFullScreenPrintTitle">输出设置</div>
        <div class="qtFullScreenContent">
            <div class="qtFullScreenItem">
                <span class="qtFullScreenItemLabel">标题名称</span>
                <el-input class="qtFullScreenInput" placeholder="态势图名称" size="small" v-model="title" />
            </div>
            <div class="qtFullScreenItem">
                <span class="qtFullScreenItemLabel">密级</span>
                <el-autocomplete class="qtFullScreenInput" placeholder="请输入密级" size="small" v-model="level" :fetch-suggestions="querySearch" @focus="inputFocus" @blur="inputBlur">
                    <i class="el-input__icon el-icon-arrow-down" :class="isFocus ? 'up' : 'down'" slot='suffix'></i>
                    <template slot-scope="{ item }">
                        <div>{{item.value}}</div>
                    </template>
                </el-autocomplete>
            </div>
            <div class="qtFullScreenItem">
                <span class="qtFullScreenItemLabel">图片大小</span>
                <el-select class="qtFullScreenInput" v-model="selelctedSize" size="small" >
                    <el-option v-for="item in imageSize" :key="item.value" :label="item.label" :value="item.value">
                    </el-option>
                </el-select>
            </div>
            <div class="qtFullScreenItem">
                <span class="qtFullScreenItemLabel">文件格式</span>
                <el-input class="qtFullScreenInput"  size="small" v-model="fomat"  disabled/>
            </div>
            <div class="qtFullScreenItemBtn">
                   <div class="qrPrintbtn" @click="preView">输出态势图</div>
                 
            </div>
        </div>
        <el-dialog title="图片预览" :visible.sync="isShow" width="70%" append-to-body top="5vh" >
            <div class="pdfTitle">{{title}}</div>
            <div class="pdfDesc">{{level}}</div>
            <div class="imgPreview">
                <img :src="imgUrl"/>
            </div>
            <span slot="footer" class="dialog-footer">
                <el-button type="primary" @click="exportPDF">导出PDF</el-button>
            </span>
        </el-dialog>
    </div>
</template>
<script>
// const { jsPDF } = window.jspdf; 
export default {
    name: "qtFullScreenPrint",
    props: ["http", "baseUrl","IV"],
    data(){
        return{
            title:"",
            level: "非秘",
            selelctedSize: 1920,
            isFocus: false,
            isShow: false,
            loading: null,
            fomat: 'PDF',
            imgUrl: "",
            levelData: [
                {value: "非秘"},
                {value: "秘密★3年"},
                {value: "机密★5年"},
                {value: "绝密★20年"},
            ],
            imageSize:[
                {
                    value: 1920,
                    label: "普通尺寸"
                },
                {
                    value: 3840,
                    label: "中等尺寸"
                },
                {
                    value:  7680,
                    label: "大尺寸"
                },
                {
                    value: 12000,
                    label: "最大尺寸"
                }
            ]
        }
    },
    methods:{
        querySearch(queryString, callback){
            let allData = this.levelData;
            let result = queryString ? allData.filter(this.createFilter(queryString)) : allData;
            callback(this.levelData)
        },
        createFilter(queryString){
            return (item)=>{
               return ( item.value.toLowerCase().indexOf(queryString.toLowerCase()) === 0);
            }
        },
        inputFocus(){
            this.isFocus = true;
        },
        inputBlur(){
            this.isFocus = false;
        },
        preView(){
            if(this.title.trim().length === 0){
                this.$message({
                    message: '标题名称不能为空',
                    type: "error"
                })
                return;
            }
            this.loading = this.$loading({
                lock: true,
                text: '正在输出全屏态势…',
                spinner: 'el-icon-loading',
                background: 'rgba(0,0,0,0.8)'
            })
            let map = mapSDK._coreMap._mapboxMap;
            let bounds = map.getBounds();
            let sw =  bounds.getSouthWest();
            let ne = bounds.getNorthEast();
            let min = [sw.lng, sw.lat];
            let max = [ne.lng, ne.lat];
            let preViewOptions = {
                output:{
                     mapRange:{
                        min: min,
                        max: max
                    },
                    mapScale: map.getZoom(),
                    mapBearing: map.getBearing(),
                    suffix: "png",
                    layers: "noelements",
                    longEdgePixels: this.selelctedSize,
                    paper: "",
                    orientation: ""
                }
            }
             QTMap.exportImage(this.IV.MS, preViewOptions, (canvas,image) => {
                // this.isLoading = false;
                if(this.loading){
                    this.loading.close();
                    this.loading = null;
                }
                this.isShow = true;
                this.imgUrl = image.noelements;
            });
            // console.log('outPutObj===================', outPutObj, this.level)
        },
        exportPDF(){
            // 初始化PDF文档
            const pdf = new jsPDF({
                orientation: "landscape", // 设置为横向
                unit: "mm"
            });
            
            const pageWidth = pdf.internal.pageSize.getWidth(); // 横向宽度
            const pageHeight = pdf.internal.pageSize.getHeight(); // 纵向高度
            const margin = 10; // 页边距
            // 设置标题（顶部居中）
            pdf.setFontSize(22);
            pdf.setFont('微软雅黑', "bold")
            pdf.setTextColor(40, 40, 40);
            pdf.text(this.title, pageWidth / 2, margin + 10, {align: "center"});
            // 添加标题（水平居中）
            const titleWidth = pdf.getTextWidth(this.title);
            

            // 添加分割线
            pdf.setDrawColor(200, 200, 200);
            pdf.line(margin, margin + 20, pageWidth - margin, margin + 20);

            // 添加描述
            pdf.setFontSize(14);
            pdf.setFont('微软雅黑', "normal")
            pdf.text(this.level, 20, margin + 30);

            //添加图片
            if(this.imgUrl){
                try{
                    // 获取图片格式
                    const imageFormat = this.imgUrl.split(";")[0].split("/")[1];
                    // 计算图片显示尺寸（保持宽高比）
                    const imgProps = pdf.getImageProperties(this.imgUrl);
                    const imgMaxWidth = pageWidth - 2 * margin;
                    const imgMaxHeight = pageHeight - (margin + 30) - 2 * margin;

                    // 保持图片宽高比
                    const  imgRatio = imgProps.width / imgProps.height;
                    let imgWidth = imgMaxWidth;
                    let imgHeight = imgWidth / imgRatio;
                    if(imgHeight > imgMaxHeight){
                        imgHeight = imgMaxHeight;
                        imgWidth = imgHeight * imgRatio;
                    }

                    // 图片位置水平居中
                    const imgX = (pageWidth - imgWidth) / 2;
                    const imgY = margin + 45

                    pdf.addImage(this.imgUrl, imageFormat, imgX, imgY, imgWidth, imgHeight)
                }catch(error){
                    console.error("图片添加失败:", error)
                }
            }

            pdf.save("态势全屏.pdf")
        }
    },
}
</script>
<style lang='scss'>
    .pdfTitle{
        position: relative;
        text-align: center;
        font-size: 18px;
        font-weight: bold;
    }
    .pdfDesc{
        position: relative;
        margin-bottom: 10px;
    }
    .imgPreview{
        position: relative;
        height: 100%;
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        img{
            position: relative;
            width: 100%;
            height: 100%;
        }
    }
    .qtFullScreenInput{
        position: relative;
        .el-input.is-disabled .el-input__inner{
            color: inherit;
        }
        .el-input__inner, .el-select{
            border: 1px solid #8e8e8e !important;
            font-size: 14px;
            width: 230px;
        }
        .el-icon-arrow-down{
            transition:  all 0.3s ease-in-out;
            color: #000;
            font-size: 18px;
        }
        .el-input{
            .el-icon-arrow-up{
                color: #000;
                font-size: 18px;
            }
        }
        .up{
            transform:  rotate(-180deg);
        }
    } 
</style>
<style lang='scss' scoped>
    .qtFullScreenPrintWrapper{
        position: relative;
        margin-top: 30px;
        background-color: #f3f3f3;
        .qtFullScreenPrintTitle {
            position: relative;
            color: #3074b0;
            font-weight: bold;
            display: block;
            padding: 10px 0;
            &:nth-of-type(1) {
                padding-top: 0;
            }
        }
        .qtFullScreenContent{
            position: relative;
            width: 100%;
            display: flex;
            justify-content: center;
            flex-flow: column;
            .qtFullScreenItem{
                position: relative;
                margin: 0 auto;
                display: flex;
                align-items: center;
                justify-content: space-between;
                width: 320px;
                margin-bottom: 20px;
                .qtFullScreenItemLabel{
                    position: relative;
                    min-width: 80px;
                    text-align: end;
                    margin-right: 10px;
                }
            }
            .qtFullScreenItemBtn{
                position: relative;
                display: flex;
                width: 320px;
                align-items: center;
                justify-content: center;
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
    }
</style>