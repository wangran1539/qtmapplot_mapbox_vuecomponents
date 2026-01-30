<template>
    <div class="qtPlotT3dEditorWrapper" v-show="modelUrl">
        <iframe v-if="modelUrl" class="qtPlotT3dEditorFrame" :src="`${baseUrl.qtT3dEditorFrameUrl}?fileUrl=${modelUrl.indexOf(baseUrl.modelFileServerUrl)>-1?modelUrl:baseUrl.modelFileServerUrl+modelUrl}`" frameborder="0"></iframe>
    </div>
</template>

<script>
import { sdkLoaded } from '@p/utils'
import pluginsManager from '@p/js/manager'
import { nodeRestoreData } from '@p/http/qtPlotT3dEditor'

export default {
    name:'qtPlotT3dEditor',
    props: ["http", "baseUrl"],
    data(){
        return{
            modelUrl:''
        }
    },
    created(){
        pluginsManager.add(this,'qtPlotT3dEditor')
        // QTT3dModelStyle实例
        this.t3dPlotStyle = null
        // 整个标号实例
        this.plotObject = null
    },
    mounted(){
        this.addPlotClickEvent()
    },
    beforeDestroy(){
        pluginsManager.remove(this,'qtPlotT3dEditor')
    },
    methods:{
        saveT3dJson(json){
            // file: 文件体
            // fileName：文件名，自己命名
            // bucketName：桶名，为空就用默认桶，建议不要写
            // pathName：路径名，可以考虑写死，比方写成c3d
            const t3dBlob = new Blob([JSON.stringify(json)],{
                type:'application/json'
            })
            const t3dFile = new File([t3dBlob],"scene.json",{
                type:'application/json'
            })
            nodeRestoreData(this.http,this.baseUrl,{
                file:t3dFile,
                fileName:this.plotObject.qtPlotManageTreeId,
                pathName:'t3d'
            }).then(res=>{
                if(res.data && res.data.code === 200){
                    var data = [{
                        name: 'modelUrl',
                        val: res.data.data
                    }]
                    var command = new QTCommandModifyProperties(mapSDK).bindObject(this.t3dPlotStyle).modifyProperties(data)
                    mapSDK._commandManager.do(command)
                }
            })
        },
        showPlotAttriubte(clickPlot){
            this.modelUrl = ''
            if (clickPlot && clickPlot.rtti !== "QTObjectManagementGroup") {
                let isT3d = false
                QTStyleGeneralVisitor(clickPlot._styleNodeManager.rootNode, (style) => {
                    // 刘子安
                    if(['QTT3dSceneStyle', 'QTT3dModelStyle'].includes(style.rtti)){
                        isT3d = style.serialize().options["model-url"]
                        this.t3dPlotStyle = style
                        this.plotObject = clickPlot
                    }
                }).visit()
                if(isT3d){
                    this.modelUrl = isT3d
                }
            }
        },
        closeLabelAttribute(){
            this.modelUrl = ''
        },
        addPlotClickEvent() {
            sdkLoaded(() => {
                window.mapSDK._selectSet.EventSelectSetChanged.addEventHandler(
                    (...param) => {
                        if (param[1].objectArray.length === 0) {
                            this.closeLabelAttribute();
                        } else if (param[1].objectArray.length === 1) {
                            let clickPlot = param[1].objectArray[0];
                            this.showPlotAttriubte(clickPlot);
                        } else {
                            this.closeLabelAttribute();
                        }
                    }
                );
            });
        },
    }
}
</script>

<style lang="scss" scoped>
.qtPlotT3dEditorWrapper{
    width: 1000px;
    height: 600px;
    .qtPlotT3dEditorFrame{
        width: 100%;
        height: 100%;
    }
}
</style>