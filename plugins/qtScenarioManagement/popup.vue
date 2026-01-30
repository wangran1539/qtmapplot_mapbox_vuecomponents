<template>
    <qtDialogWrapper class="qtScenarioManagementPopupWrapper" :dialogTitle="title" v-if="visible">
        <div class="qtScenarioManagementPopupContainer">
            <div class="qtScenarioManagementPopupTreeWrapper">
                <qtTree
                    v-model="treeList"
                    :treeConfig="treeConfig"/>
        </div>
            <div class="qtScenarioManagementPopupBtnContainer">
                <div class="qtScenarioManagementPopupBtn" @click="save">确定</div>
                <div class="qtScenarioManagementPopupBtn" @click="close">取消</div> 
            </div>
        </div>
    </qtDialogWrapper>
</template>

<script>
import qtTree from "../qtScenarioPlanManagement/components/qtTree.vue";
import { exportScenario, copyScenario, tsRScenarioNodeListWithName, tsScenesScenarioGetSetAndSetupData } from "../http/qtPlotManage.js"


export default {
    props:['http','baseUrl'],
    components:{ qtTree },
    data(){
        return{
            treeConfig:[{checkbox:true}],
            treeList:[],
            visible:false,
            title:'',
            type:'',
            scenarioId:'',
            scenarioName:''
        }
    },
    mounted(){

    },
    methods:{
        showExportScenarioPopup(scenarioId,scenarioName){
            // this.title = "导出场景"
            // this.type = 'export'
            // this.visible = true
            this.scenarioId =scenarioId
            // this.scenarioName = scenarioName
            // this.getDataAndTXTreeList(scenarioId)
            this.exportScenario(scenarioId);
        },
        showCopyScenarioPopup(scenarioId,scenarioName){
            this.title = "复制场景"
            this.type = 'copy'
            this.visible = true
            this.scenarioId = scenarioId
            this.scenarioName = scenarioName
            this.getPlotTreeList(scenarioId)
        },
        getPlotTreeList(scenarioId){
            tsRScenarioNodeListWithName(this.http,this.baseUrl,scenarioId).then(res=>{
                this.treeList = res.data.result?res.data.result:[]
            })
        },
        getDataAndTXTreeList(scenarioId){
            tsScenesScenarioGetSetAndSetupData(this.http,this.baseUrl,scenarioId).then(res=>{
                this.treeList = res.data.result?res.data.result:[]
            })
        },
        save(){
            this[this.type+'Scenario'](this.scenarioId)
        },
        copyScenario(scenarioId){
            let plotIds = this.treeList.reduce((pre,cur)=>{
                if(cur.select)pre.push(cur.nodeId)
                return pre
            },[])
            let data = {
                id:scenarioId,
                plotIds
            }
            copyScenario(this.http,this.baseUrl,data).then(res=>{
                if(res.data.code===200){
                    this.$message.success("复制成功!")
                    this.close()
                    this.$parent.getClassifyScenarioTree() 
                }
            })
        },
        exportScenario(scenarioId){
            //type 3 体系 setUpIds type 4 作战数据 combatDataIds
            let combatDataIds = []
            let setUpIds = []
            this.treeList.forEach(item=>{
                if(item.select && item.type === 3) setUpIds.push(item.id)
                if(item.select && item.type === 4) combatDataIds.push(item.id)
            })
            let data = { id:scenarioId, combatDataIds, setUpIds }
            exportScenario(this.http,this.baseUrl,data)
            this.$message.success("导出成功，请到浏览器下载文件处查看!")
        },
        // jsonToDownload(jsonData,name){
        //     let blob = new Blob([jsonData], { type: "Application/json" });
        //     if ("msSaveOrOpenBlob" in navigator) {
        //         window.navigator.msSaveOrOpenBlob( blob, name );
        //     } else {
        //         const elink = document.createElement("a");
        //         elink.download ='场景_' + name + "备份.qtz";
        //         elink.style.display = "none";
        //         elink.href = URL.createObjectURL(blob);
        //         document.body.appendChild(elink);
        //         elink.click();
        //         URL.revokeObjectURL(elink.href);
        //         document.body.removeChild(elink);
        //     }
        // },
        close(){
            this.visible = false
        }
    }
}
</script>

<style lang='scss' scoped>
    .qtScenarioManagementPopupWrapper{
        width: 320px;   
        .qtScenarioManagementPopupContainer{
            padding: 20px;
            background: #f3f3f3;
            .qtScenarioManagementPopupTreeWrapper{
                background: #fff;
                border: 1px solid #000;
                height: 600px;
                overflow-y: auto;
                padding: 10px 0;
            }
            .qtScenarioManagementPopupBtnContainer{
                display: flex;
                justify-content: center;
                grid-gap: 30px;
                margin-top: 14px;
                .qtScenarioManagementPopupBtn{
                    text-align: center;
                    padding: 6px 36px;
                    cursor: pointer;
                    background: #e6e6e6;
                    user-select: none;
                    border: 1px solid grey;
                    border-radius: 8px;
                }
            }

        }
    }

</style>
