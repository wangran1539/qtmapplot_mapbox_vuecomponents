<template>
    <qtContextMenu
        ref="qtContextMenu"
        contextMenuType="contextMenuType"
        :contextMenuList="contextMenuList"
        :contextMenuTypeConfig="[1,2,3,4,5,6,7]"
        @contextMenuItemClick="contextMenuItemClick"
    />
</template>

<script>
export default {
    props:["manageType","SM"],
    data(){
        return{
            contextMenuItem:null,
            contextMenuList: [
                [ //标绘图
                    { name: "打开" , code:"openPlotMap"},
                    { type: "Dashline" },
                    { name: "重命名", code:"renamePlotMap"},
                    { name: "协同", code:"synergiaLayerPlotMap"},
                    { name: "共享", code:"sharePlotMap"},
                    { name: "导出", code:"exportPlotMap"},
                    { type: "Dashline" },
                    // { name: "导入", code:"importPlotMap"},
                    // { type: "Dashline" },
                    { name: "删除", code:"deletePlotMap" }
                ],
                [ //标绘图分类
                    { name: "新建分类", code:"addPlotMapClassify"},
                    { type: "Dashline" },
                    { name: "重命名", code:"renamePlotMapClassify"},
                    { type: "Dashline" },
                    { name: "导入", code:"importPlotMap"},
                    { type: "Dashline" },
                    { name: "删除", code:"deletePlotMapClassify"},
                ],
                [ //我的标绘图
                    { name: "新建分类", code:"addPlotMapClassify"},
                    { name: "导入", code:"importPlotMap"},
                ],
                [ //我的态势场景
                    { name: "新建分类", code:"addSceneClassify"},
                ],
                [ //态势场景分类
                    { name: "新建分类", code:"addSceneClassify"},
                    { type: "Dashline" },
                    { name: "重命名", code:"renameSceneClassify"},
                    { type: "Dashline" },
                    { name: "导入", code:"importScene"},
                    { type: "Dashline" },
                    { name: "删除", code:"deleteSceneClassify"},
                ],
                [ //态势场景
                    { name: "打开" , code:"openScene"},
                    { type: "Dashline" },
                    { name: "重命名", code:"renameScene"},
                    { name: "协同", code:"synergiaLayerScene"},
                    { name: "共享", code:"shareScene"},
                    { name: "导出", code:"exportScene"},
                    { type: "Dashline" },
                    // { name: "导入", code:"importScene"},
                    // { type: "Dashline" },
                    { name: "删除", code:"deleteScene" }
                ],
                [ //场景联播计划
                    { name: "打开",code:"openScenarioBroadcastPlan"},
                    { type: "Dashline" },
                    { name: "重命名",code:"renameScenarioBroadcastPlan"},
                    { name: "导出",code:"exportScenarioBroadcastPlan"},
                    { type: "Dashline" },
                    { name: "导入",code:"importScenarioBroadcastPlan"},
                    { type: "Dashline" },
                    { name: "删除",code:"deleteScenarioBroadcastPlan"},
                ]
            ],
        }
    },
    methods:{
        deletePlotMapClassify(contextMenu){
            const obj={
                id:contextMenu.item.id
            }
            this.SM.H.deletePlotMapClassify(obj).then(res=>{
                qtPluginsManager.refs.qtSceneManagements.getPlotList();
            })
        },
        deleteSceneClassify(contextMenu){
            const obj={
                id:contextMenu.item.id
            }
            this.SM.H.deleteSceneClassify(obj).then(res=>{
                qtPluginsManager.refs.qtSceneManagements.getClassifyScenarioTree();
            })
        },
        itemContextmenu(e,item,index) {
            if(this.manageType === 'draw'){
                if(index.length <=1) {
                    item.contextMenuType = 3
                }else if(!item.type){
                    item.contextMenuType = 2 
                }else{
                    item.contextMenuType = 1
                }
            }else if(this.manageType === 'scene'){
                if(index.length <=1) {
                    item.contextMenuType = 4
                }else if(index.length===2){
                    item.contextMenuType = 5 
                }else if(index.length === 3){
                    item.contextMenuType = 6
                } 
            }else if(this.manageType === 'plan'){
                item.contextMenuType = 7
            }
            this.$refs.qtContextMenu.itemContextmenu(e, item, index);
        },
        contextMenuItemClick(item, contextMenu,e) {
            this.contextMenuItem=contextMenu;
            if(this[item.code])this[item.code](contextMenu,e)
        },
        //#region 标绘图
        //标绘图分类重命名
        renamePlotMapClassify(contextMenu){
            this.SM.changeNameType({ nodeInfo: contextMenu.item,type: true});
        },
        //标绘图新建分类
        addPlotMapClassify() {
            qtPluginsManager.refs.qtSceneManagements.OpenAddTypeDialog("plot");
        },
        //打开标绘图
        openPlotMap(contextMenu) {
            let list = [contextMenu.item]
            qtPluginsManager.refs.qtPlotManage.scenesAddPlotTree1(list);
        },
        renamePlotMap(contextMenu,item){
            let nodeInfo
            if(contextMenu){
                nodeInfo = contextMenu.item
            }else{
                nodeInfo = item
            }
            this.SM.changeNameType({
                nodeInfo: nodeInfo,
                type: true,
            });
        },
        //协同
        synergiaLayerPlotMap(contextMenu) {
            qtPluginsManager.refs.qtSceneManagements.showSynergiaOrShareLayerDialog( "plot", "synergiaLayer", contextMenu.item.id );
        },
        //共享
        sharePlotMap(contextMenu) {
            qtPluginsManager.refs.qtSceneManagements.showSynergiaOrShareLayerDialog( "plot", "share", contextMenu.item.id );
        },
        downloadFile(data, filename) {
            let blob = new Blob([data], { type: "text/plain;charset=utf-8" });
            let url = URL.createObjectURL(blob);
            let a = document.createElement("a");
            a.href = url;
            a.download = filename;
            a.click();
        },
        //导出标绘图
        exportPlotMap(contextMenu) {
            this.SM.H.nodeExpData(contextMenu.item.id).then((res) => {
                this.downloadFile( res.data, contextMenu.item.name + "备份" + ".qtd" );
            });
        },
         //标绘图导入
        importPlotMap(contextMenu) {
            //是否保留原有objid
            this.SM.U.importFile((fe)=>{
                let file = fe.target.files[0];
                let classifyId = ""
                if(contextMenu.item.children){
                    classifyId=contextMenu.item.id
                }else{
                    classifyId=contextMenu.item.classifyId
                }
                const obj={
                    file:file,
                    classifyId:classifyId
                }
                this.$parent.loading = true
                this.SM.H.nodeRestoreData(obj)
                .then((res) => {
                    qtPluginsManager.refs.qtSceneManagements.getPlotList();
                    this.$parent.loading = false
                    this.$message.success("标绘图导入成功");
                })
                .catch(()=>{
                    this.$message.error("标绘图导入失败，请确认您导入的文件。");
                    this.$parent.loading = false;
                })
                ; 
            },".qtd")
        },
        //删除标绘图
        deletePlotMap(contextMenu) {
            if(qtPluginsManager.QP.DATAPASSAGE('plotManage:PMT','treeDataMap')[contextMenu.item.id]){
                this.$message.warning("当前场景中不存在此标绘图才能删除")
                return
            }
            
            this.$confirm("确定要删除吗?","提示",{
              confirmButtonText: "确定",
                  cancelButtonText:"取消",
                  type: "warning",
            }).then(res=>{
             this.SM.H.deletePlotting( contextMenu.item.id, { sourceUser: "admin",}).then((res) => {
                  qtPluginsManager.refs.qtSceneManagements.getPlotList();
                  this.$message.success("删除成功!");
              });
            }).finally(()=>{
              this.$refs.qtContextMenu.closeMenu()
            })  
        },
        //#endregion

        //#region 态势场景
        //态势场景新建分类
        addSceneClassify() {
            qtPluginsManager.refs.qtSceneManagements.OpenAddTypeDialog("Scenario");
        },
        //态势场景分类重命名
        renameSceneClassify(contextMenu){
            this.SM.changeNameType({ nodeInfo: contextMenu.item, type: true,});
        },
        openScene(contextMenu){
            qtPluginsManager.QP.METHODPASSAGE( "plotManage", "changeScenes", contextMenu.item);
        },
        renameScene(contextMenu){
            this.SM.changeNameType({ nodeInfo: contextMenu.item, type: true,});
        },
        synergiaLayerScene(contextMenu){
            qtPluginsManager.refs.qtSceneManagements.showSynergiaOrShareLayerDialog("Scene", "synergiaLayer",contextMenu.item.id);
        },
        shareScene(contextMenu){
            qtPluginsManager.refs.qtSceneManagements.showSynergiaOrShareLayerDialog("Scene", "Share",contextMenu.item.id);
        },
        exportScene(contextMenu){
            let combatDataIds = [];
            let setUpIds = [];
            let data = { id: contextMenu.item.id, combatDataIds, setUpIds };
            this.SM.H.exportScenario(data)
            this.$message.success("导出成功，请到浏览器下载文件处查看!")
        },
        importScene(){
            this.SM.U.importFile((e)=>{
                let files = e.target.files;
                if (files.length > 0) {
                    const fileNameArray = files[0].name?.split(".");
                    const fileType = fileNameArray[fileNameArray.length-1];
                    let formData = new FormData();
                    formData.append("file", files[0]);
                    if(this.contextMenuItem.item.children)
                    {
                        formData.append("classifyId", this.contextMenuItem.item.id); 
                    }else{
                        formData.append("classifyId", this.contextMenuItem.item.classifyId);
                    }
                    this.$parent.loading = true
                    let fun =  null;
                    if(fileType === 'qtz'){
                      fun = this.SM.H.importScenarioZip(formData)
                    }else{
                      fun =  this.SM.H.importScenario(formData)
                    }
                    fun &&  fun.then((res) => {
                        this.$parent.loading = false
                        if (res.data.code === 200){
                            this.$message.success("导入成功");
                            qtPluginsManager.refs.qtSceneManagements.getClassifyScenarioTree();
                        }
                    })
                    .catch(()=>{
                        this.$message.error("导入失败，请确认您导入的文件。");
                        this.$parent.loading = false;
                    });
                }
            }, ".qt*")
        },
        deleteScene(contextMenu){
            let scenarioId = this.SM.DATAPASSAGE('plotManage','scenesInfo') ? this.SM.DATAPASSAGE('plotManage','scenesInfo').id : null;
            if(scenarioId && scenarioId === contextMenu.item.id){
                this.$message.warning("当前场景不能删除!")
                return
            }
            this.$confirm("确定要删除吗?","提示",{
              confirmButtonText: "确定",
                  cancelButtonText:"取消",
                  type: "warning",
            }).then(res=>{
              this.SM.H.deleteScenario(contextMenu.item.id ).then((res) => {
                this.$message.success("删除成功!");
                qtPluginsManager.refs.qtSceneManagements.getClassifyScenarioTree();
            });
            }).finally(()=>{
              this.$refs.qtContextMenu.closeMenu()
            })  
        },

        //#endregion

        //#region 场景联播
        openScenarioBroadcastPlan(contextMenu){
            this.$bus.$emit("newopenBroadcastPlan", contextMenu.item);
        },
        renameScenarioBroadcastPlan(contextMenu){
            this.SM.changeNameType({ nodeInfo: contextMenu.item, type: true, });
        },
        exportScenarioBroadcastPlan(contextMenu){
            this.SM.H.exportScenesPlan(contextMenu.item.id).then((res) => {
                if (res.status === 200) {
                    this.$message.success("导出成功!");
                     if (typeof res.data !== "string") {
                         res.data = JSON.stringify(res.data, null, 4);
                    }
                    this.jsonToDownloadPlan( res.data, contextMenu.item.name );
                    }
                });
        },
        jsonToDownloadPlan(jsonData, name) {
            let blob = new Blob([jsonData], { type: "Application/json" });
            if ("msSaveOrOpenBlob" in navigator) {
                window.navigator.msSaveOrOpenBlob(blob, name);
            } else {
                const elink = document.createElement("a");
                elink.download = "联播计划" + name + "备份.qtd";
                elink.style.display = "none";
                elink.href = URL.createObjectURL(blob);
                document.body.appendChild(elink);
                elink.click();
                URL.revokeObjectURL(elink.href);
                document.body.removeChild(elink);
                }
        },
        importScenarioBroadcastPlan(){
            this.SM.U.importFile((e)=>{
                let files = e.target.files;
                if (files.length > 0) {
                    let formData = new FormData();
                    formData.append("file", files[0]);
                    formData.append("classifyId", this.contextMenuItem.item.classifyId);
                    this.$parent.loading = true
                    this.SM.H.importScenesPlan( formData ).then((res) => {
                        this.$parent.loading = false
                        if (res.data.code === 200){
                            this.$message.success("导入成功");
                            qtPluginsManager.refs.qtSceneManagements.getScenarioPlanList();
                        }
                    })
                    .catch(()=>{
                        this.$message.error("导入失败，请确认您导入的文件。");
                        this.$parent.loading = false;
                    });
                }
            }, ".qtd")
        },
        deleteScenarioBroadcastPlan(contextMenu){
            this.SM.H.deleteScenarioPlan(contextMenu.item.id).then((res) => {
                qtPluginsManager.refs.qtSceneManagements.getScenarioPlanList();
                this.$message.success("删除成功");
            });
        }

        //#endregion

    }
}
</script>

<style lang='scss' scoped>

</style>
