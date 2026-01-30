<template>
    <div class="qtEventThemesWrapper">
        <qtEventThemesList ref="qtEventThemesList" :http="http" :baseUrl="baseUrl" @childSelectChange="selectEventTheme"/>
        <div class="qtEventThemesEditingContainer">
            <!-- <qtEventThemesEditing class="qtEventThemesEditing" ref="qtEventThemesEditing" :http="http" :baseUrl="baseUrl" v-show="isShowEditing" :themesLevelClassifyList="themesLevelClassifyList" :echartTemplateList="echartTemplateList"/>
            <qtEventThemesDialog  ref="qtEventThemesDialog" class="qtEventThemesDialog" :http="http" :baseUrl="baseUrl" :echartTemplateList="echartTemplateList" /> -->
        </div>
        <qtEventWall :tableList="etableList" title="俄罗斯事件墙" class="eqtEventWall" ref="eqtEventWall" :contentStyle="`top:100px;right:100px;`" />
        <qtEventWall :tableList="wtableList" title="乌克兰事件墙" class="wqtEventWall" ref="wqtEventWall" :contentStyle="`top:100px;left:500px;`" />
    </div>
</template>

<script>
import qtEventThemesList from './list.vue'
import qtEventThemesDialog from './dialog.vue'
import qtEventThemesEditing from './editing.vue'
import { getEwEventData,deleteEventFromScenario,addEventToScenario } from "@p/http/qtEventThemes.js"
import { eventManager } from '@p/js/ew'
import pluginsManager from '@p/js/manager'
export default {
    name:'qtEventThemes',
    components:{ qtEventThemesList, qtEventThemesDialog, qtEventThemesEditing },
    props:['http','baseUrl'],
    data(){
        return{
            isShowEditing:false,
            etableList:{},
            wtableList:{}

        }
    },
    created(){
        pluginsManager.add(this)
    },
    mounted(){
        this.$nextTick(()=>{
            document.body.appendChild(this.$refs.eqtEventWall.$el)
            document.body.appendChild(this.$refs.wqtEventWall.$el)
        })
    },
    beforeDestroy () {
        pluginsManager.remove(this)
    },
    methods:{
        // 每个子组件想要调用其他子组件的方法的话可以像这样放在index.vue中，这样比较好找
        openDialog(key,param,param1){
            // this.$refs.qtEventThemesDialog.openDialog(key,param,param1)
        },
        closeEditing(){
            this.isShowEditing=false
        },
        openEditing(param){
            // if(param)this.$refs.qtEventThemesEditing.showEditing(param)
            // this.isShowEditing=true
        },
        refreshThemesList(){
            // this.$refs.qtEventThemesList.refreshThemesList()
        },
        refreshThemesEditingData(){
            // this.$refs.qtEventThemesEditing.refreshThemesData()
        },
        selectEventTheme(item,flag,fromScenario){
            if(flag){
                if(!fromScenario) this.addEventToScenario(item)
                getEwEventData(this.http,this.baseUrl).then(res=>{
                    this.etableList={}
                    this.wtableList={}
                    if(!this.eventManager)this.eventManager=new eventManager();
                    this.eventManager.init(res.data.result?res.data.result:[]);
                    this.$refs.eqtEventWall.dialogVisible=true;
                    this.$refs.wqtEventWall.dialogVisible=true;
                })
            }else{
                if(!fromScenario) this.deleteEventFromScenario(item)
                if(this.eventManager)this.eventManager.destroy() 
                this.$refs.eqtEventWall.dialogVisible=false;
                this.$refs.wqtEventWall.dialogVisible=false;
            }
        },
        setTime(e){        
            if(this.eventManager){
                this.eventManager.setTime(e,(item,index,type)=>{
                    if(type==='add'){
                        if(item.country==='俄罗斯'){
                            this.etableList=Object.assign({[index]:item},this.etableList)
                        }else if(item.country==='乌克兰'){
                            this.wtableList=Object.assign({[index]:item},this.wtableList)
                        }
                    }else{
                       delete this.etableList[index]
                       delete this.wtableList[index] 
                    }
                    this.$nextTick(()=>{
                        this.$refs.eqtEventWall.$refs.qtEventWallTable.scrollTop=Object.keys(this.etableList).length*88
                        this.$refs.wqtEventWall.$refs.qtEventWallTable.scrollTop=Object.keys(this.wtableList).length*88
                    })
                })  
            }                 
        },
        addEventToScenario(item){
            let data={
                scenarioId: qtPluginsManager.QP.DATAPASSAGE("plotManage","scenesInfo").id,
                eventTopicId: item.id,
                name: item.name,
            }
            addEventToScenario(this.http,this.baseUrl,data).then(res=>{
                if(res.data.code===200){
                    // let treeData = qtPluginsManager.QP.DATAPASSAGE("plotManage","treeData");
                    // if(!treeData[5].children)treeData[5].children=[]
                    let data={...res.data.result,type:8001}
                    // treeData[5].children.push(data)
                    qtPluginsManager.QP.METHODPASSAGE("plotManage","changeTreeNodeShowIds",[data.id],true);
                    qtPluginsManager.QP.METHODPASSAGE("plotManage:PMT","refreshOtherTreeData");//暂时请求接口，以后改为异步，不请求接口
                    
                }
            })
        },
        deleteEventFromScenario(item){
            let treeData = qtPluginsManager.QP.DATAPASSAGE("plotManage","treeData");
            if(treeData[5] && treeData[5].children){
                const eventIndex = treeData[5].children.findIndex(e=>e.eventTopicId === item.id);
                if(eventIndex === -1) return
                const eventItem = treeData[5].children[eventIndex]
                deleteEventFromScenario(this.http,this.baseUrl,eventItem.id).then(res=>{
                    if(res.data.code===200){
                        treeData[5].children.splice(eventIndex,1)
                        qtPluginsManager.QP.METHODPASSAGE("plotManage","changeTreeNodeShowIds",[eventItem.id],false);
                    }
                })
            }
        }
    }
}
</script>


<style lang="scss" scoped>
.qtEventThemesWrapper{
    flex: 1;
    background: #ccc;
    display: flex;
    flex-direction: column;
    position: relative;
    .qtEventThemesEditingContainer{
        position: fixed;
        left: 470px;
        top: 0;
        height: 100%;
        .qtEventThemesDialog{
            position: absolute;
            left: 100%;
            top: 0;
        }
    }
    .eqtEventWall{
        position: fixed;
        top:100px;
        right:100px;
    }
    .wqtEventWall{
        position: fixed;
        top:100px;
        left:500px;
    }
}
</style>