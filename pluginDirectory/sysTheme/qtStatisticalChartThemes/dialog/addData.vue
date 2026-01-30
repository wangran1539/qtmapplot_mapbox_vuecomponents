<template>
    <qtDialogWrapper class="qsctAddDataWrapper" v-if="isShow" :dialogTitle="title"  :isShowClose="true" @close="close">
        <div class="qsctAddDataContainer">
            <div class="qsctAddDataFileInputContainer" v-if="from==='file'">
                <label >文件</label> 
                <input type="file" id="qsctAddDataFileInputRef" class="qsctAddDataFileInput" @change="parseExcel">
                <div class="qsctAddDataFileName">{{ fileName }}</div>
                <label for="qsctAddDataFileInputRef" class="qsctAddDataFileInputBtn">...</label>
            </div>
            <div class="qsctAddDataSQLListContainer" v-else-if="from==='sql'">
                <div class="qsctAddDataSQLItem" :class="{qsctAddDataSQLItemActive:SQLFile && item.id===SQLFile.id}" v-for="(item,key,index) in sheetList" :key="index" @click="selectSQLFile(item)">{{item.name}}</div>
            </div>
            <div class="qsctAddDataUrlContainer" v-else-if="from==='url'">
                <div class="qsctAddDataUrlRadio">
                    <qtCheckBox label="http" v-model="http" :isNumber="true" class="qsctAddDataUrlRadioButton"/>
                    <qtTextInput class="qsctAddDataUrlTextInput" v-model="url" :disabled="!http"/>
                </div>
                <div class="qsctAddDataUrlRadio">
                    <qtCheckBox label="websockt" v-model="websocket" :isNumber="true" class="qsctAddDataUrlRadioButton" :disabled="!http"/>
                    <qtTextInput class="qsctAddDataUrlTextInput" v-model="ws_url" :disabled="!websocket"/>
                </div>
            </div>
            <div class="qsctAddDataBtnContainer">
                <div class="qsctAddDataBtn" @click="save">增加数据</div>
            </div>
        </div>
    </qtDialogWrapper>
</template>

<script>

export default {
    props:["SCT","chartData"],
    components:{},
    data(){
        return{
            isShow: false,
            excelData: [],
            fileName:"",
            from:"file",
            title:"",
            sheetList:{},
            SQLFile:null,
            url:"",
            http:0,
            websocket:0,
            ws_url:""
        }
    },
    methods: {
        selectSQLFile(item){
            this.SQLFile = item
        },
        async open(val) {
            this.SQLFile = null;
            this.isShow = true; 
            this.fileName = ""
            this.excelData = []
            this.url = ""
            this.http = 0
            this.websocket = 0
            this.ws_url = ""
            this.from = val;
            switch (val) {
                case "file":
                    this.title = '从Excel文件新增'
                    break;
                case "sql":
                    this.title = '从数据库新增'
                    this.sheetList =  await this.SCT.D.getDataSheetList();
                    break;
                case "url":
                    this.title = '从url新增'
                    this.chartData.url && (this.url = this.chartData.url)
                    this.chartData.http && (this.http = this.chartData.http)
                    this.chartData.websocket && (this.websocket = this.chartData.websocket)
                    this.chartData.ws_url && (this.ws_url = this.chartData.ws_url)
                    break;
            }   
        },
        parseExcel(event) {
            const file = event.target.files[0]
            if (file) {
                this.fileName = file.name
                const reader = new FileReader()
                reader.onload = (e) => {
                    const data = new Uint8Array(e.target.result)
                    const workbook = XLSX.read(data, { type: "array" });
                    const firstSheetName = workbook.SheetNames[0]
                    const worksheet = workbook.Sheets[firstSheetName]
                    const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 })
                    this.excelData = jsonData
                }
                reader.readAsArrayBuffer(file)
            }
        },
        save() {
            if(this.from === "file"){
                this.SCT.D.fileSheetSave(this.excelData,this.fileName,this.chartData)
            }else if(this.SQLFile){
                this.SCT.D.sqlSheetSave(this.SQLFile.id,this.chartData)
            }else if(this.from === "url"){
                // if(!this.url){
                //     return this.$message.error("请输入url路径")
                // }
                this.chartData.url = this.url
                this.chartData.http = this.http
                this.chartData.websocket = this.websocket
                this.chartData.ws_url = this.ws_url
                this.SCT.D.urlSheetSave(this.chartData)
            }else{
                return
            }
            this.close()
        },
        close() {
            this.isShow=false
        }
    }
}
</script>

<style lang='scss' scoped>
.qsctAddDataWrapper {
    .qsctAddDataContainer{
        padding: 20px;
        display: flex;
        flex-direction: column;
        grid-gap: 14px;
        .qsctAddDataFileInputContainer{
            display: flex;
            height: 30px;
            grid-gap: 10px;
            align-items: center;
            .qsctAddDataFileInput{
                width: 0;
                height: 0;
                position: absolute;
                border: 0;
                outline: none;
                right: 0;
                box-sizing: border-box;
                z-index: -100;
            }

            .qsctAddDataFileName{
                flex: 1;
                box-sizing: border-box;
                height: 100%;
                border: 1px solid #8e8e8e;
                border-radius: 6px;
                background: #fff;
                display: flex;
                align-items: center;
                padding-left: 6px;
            }
            .qsctAddDataFileInputBtn{
                width: 30px;
                height: 30px;
                border: 1px solid #8e8e8e;
                border-radius: 6px;
                background: #e6e6e6;
                cursor: pointer;
                user-select: none;
                text-align: center;

            }
        }
        .qsctAddDataSQLListContainer{
            display: flex;
            flex-direction: column;
            background: #fff;
            border: 1px solid #7f7f7f;
            padding: 10px 14px;
            overflow-y: auto;
            height: 400px;
            .qsctAddDataSQLItem{
                height: 30px; 
                line-height: 30px;
                cursor: pointer;

            }
            .qsctAddDataSQLItemActive{
                background: #ffe699;
            }
        }
        .qsctAddDataUrlContainer{
            .qsctAddDataUrlRadio{
                display: flex;
                align-items: center;
                height:30px;
                margin-top: 10px;
                .qsctAddDataUrlRadioButton{
                    margin-right: 10px;
                }
                .qsctAddDataUrlTextInput{
                    flex: 1;
                    box-sizing: border-box;
                    height: 100%;
                }
            }
            label{
                width: 40px;
            }
        }
        .qsctAddDataBtnContainer{
            display: flex;
            justify-content: center;
            .qsctAddDataBtn{
                padding: 4px 30px;
                background-color: #E6E6E6;
                border: 1PX solid #000;
                text-align: center;
                border-radius: 6px;
                box-sizing: border-box;
                cursor: pointer;
                user-select: none;
            }
        }
    }
}

</style>
