<template>
    <div class="scenarioManagement">
        <div class="scenarioManagementTreeWrapper" v-loading="loading">
            <qtTree
                style="height:0"
                v-model="scenarioTreeList"
                @itemContextmenu="itemContextmenu"
                @selectNodeChange="selectNodeChange"
                :selectNodeIndex="selectNodeIndex"
                :copyValues='copyScenarioTreeList'
                :plotMapSearchKey='scenarioSearchKey'
                form='scenarioManagement'
            />
            <qtContextMenu
            :contextMenuList="contextMenuList"
            :contextMenuTypeConfig="[1,2]"
            ref="qtContextMenu"
            @contextMenuItemClick="contextMenuItemClick"
            />
        </div>
        <div class="scenarioManagementBtnWrapper">
            <div class="scenarioManagementBtn" v-if="btns.includes('open')" style="padding: 0 70px;" @click="scenarioManagementBtnClick">打开场景</div>
        </div>
        <qtScenarioManagementPopup class="qtScenarioManagementPopupWrapper" ref="qtScenarioManagementPopupRef" :http="http" :baseUrl="baseUrl" />
    </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import pluginsManager from '@p/js/manager'
import { getClassifyScenarioTree, tsScenesScenarioDelete, tsScenesScenarioClassifyDelete, importScenario,importScenarioZip} from "../http/qtPlotManage.js"
import qtTree from "./../qtScenarioPlanManagement/components/qtTree.vue";
import qtScenarioManagementPopup from "./popup.vue"
export default {
    name:"qtScenarioManagement",
    components: { qtTree, qtScenarioManagementPopup},
    props:{
        http:{},
        baseUrl:{},
        btns:{
            type:Array,
            default:()=>{
                return ['import']
            }
        }
    },
    data() {
        return {
            svgConfig,
            scenarioSearchKey: null,
            searching: false,
            contextMenuList: [
                [
                    { name: "导入" },
                    { name: "删除" },
                ],
                [
                    { name: "复制" },
                    { name: "导出" },
                    { name: "删除" },
                ]
            ],
            selectNodeIndex:[],
            selectNodeItem: null,
            scenarioTreeList: [],
            copyScenarioTreeList: [],
            loading:true
        };
    },
    created(){
        this.MST = pluginsManager.addClass({ CLASS:'monitoringSituation' })
        this.BE = pluginsManager.addClass({ 
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'battlefieldEnvironment'
        })
    },
    mounted() {
        this.getClassifyScenarioTree();
    },
    methods: {
        async scenarioManagementBtnClick(){
            //这里打开新场景的时候 要清除掉原来场景中上图的 卫星 气象水文 测绘地理数据 等信息
            this.MST.getMapSatelliteData(false,true)
            this.MST.delMapData()
            Object.values(this.BE.mapStyleDataList).forEach(satellite => {
                const config = satellite
                config.remove()
            });
            Object.values(this.BE.objectData).forEach(satellite => {
                const config = satellite
                config.remove()
            });
            //勾选全部取消
            this.BE.delCheck()
            if(this.selectNodeIndex && this.selectNodeIndex[0].length > 1 ){
                qtPluginsManager.QP.METHODPASSAGE('plotManage','changeScenes',this.selectNodeItem);
                this.$emit("close")
            }
        },
        //获取全部场景
        getClassifyScenarioTree(){
            getClassifyScenarioTree(this.http,this.baseUrl).then(res=>{
                if(res.data.code===200){
                    this.copyScenarioTreeList=res.data.result?res.data.result:[]
                    this.scenarioTreeList = JSON.parse(JSON.stringify(this.copyScenarioTreeList))
                }
            }).finally(()=>{
              this.loading = false
            })
        },
        plotSearchInputBtnClick() {},
        itemContextmenu(e, item, index) {
            item.type = index.length
            this.$refs.qtContextMenu.itemContextmenu(e, item, index);
        },
        selectNodeChange(index, item) {
            this.selectNodeIndex = [];
            this.selectNodeIndex.push(index);
            this.selectNodeItem = item;
        },
        contextMenuItemClick(item, contextMenu) {
            this.contextMenu = contextMenu
            switch (item.name) {
                case "导入":
                    this.importScenarioFun();
                    break;
                case "导出":
                    this.$refs.qtScenarioManagementPopupRef.showExportScenarioPopup(contextMenu.item.id,contextMenu.item.name)
                    break;
                case "复制":
                    this.$refs.qtScenarioManagementPopupRef.showCopyScenarioPopup(contextMenu.item.id,contextMenu.item.name)
                    break;
                case "删除":
                      if(contextMenu.index.length===1){
                          this.deleteScenarioClassify(contextMenu)
                      }else if(contextMenu.index.length===2){
                          this.deleteScenario(contextMenu)
                      }
                    break;
            }
        },
        deleteScenario(contextMenu){
            let scenarioId = qtPluginsManager.QP.DATAPASSAGE('plotManage','scenesInfo') ? qtPluginsManager.QP.DATAPASSAGE('plotManage','scenesInfo').id : null;
            if(scenarioId && scenarioId === contextMenu.item.id){
                this.$message.warning("当前场景不能删除!")
                return
            }
            this.$confirm("您确定删除吗?", "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
                this.$refs.qtContextMenu.closeMenu()
                tsScenesScenarioDelete(this.http,this.baseUrl,contextMenu.item.id).then((res)=>{
                    this.$message.success("删除成功");
                    if(res && res.data && res.data.code === 200){
                        this.scenarioTreeList[contextMenu.index[0]].children.splice(contextMenu.index[1],1)
                    }
                }) 
            }).catch(() => {
                this.$refs.qtContextMenu.closeMenu()
            });
        },
        deleteScenarioClassify(contextMenu){
            let scenarioList = contextMenu.item.children
            let scenarioId = qtPluginsManager.QP.DATAPASSAGE('plotManage','scenesInfo') ? qtPluginsManager.QP.DATAPASSAGE('plotManage','scenesInfo').id : null;
            if(scenarioList && scenarioList.length && scenarioId && scenarioList.some(item=>item.id === scenarioId)){
                this.$message.warning("此分类含有当前场景，不能删除!")
                return
            }
            this.$confirm("您确定删除吗?", "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
                this.$refs.qtContextMenu.closeMenu()
                tsScenesScenarioClassifyDelete(this.http,this.baseUrl,contextMenu.item.id).then((res)=>{
                  this.$message.success("删除成功");
                    if(res && res.data && res.data.code === 200){
                        this.scenarioTreeList.splice(contextMenu.index[0],1)
                    }
                }) 
            }).catch(() => {
                this.$refs.qtContextMenu.closeMenu()
            });
        },
        importScenarioFun(){
          this.BE.U.importFile((e)=>{ 
              let files = e.target.files;
              if(files.length>0){
                const fileNameArray = files[0].name?.split(".");
                const fileType = fileNameArray[fileNameArray.length-1];
                  let formData = new FormData();
                  formData.append('file',files[0])
                  formData.append('classifyId',this.contextMenu.item.id)
                  let fun = importScenario
                  if(fileType === 'qtz'){
                    fun = importScenarioZip
                  }
                  this.loading = true;
                  this.$message.warning("导入中请稍后。。。")
                  fun(this.http,this.baseUrl,formData).then(res=>{
                      if(res.data.code===200){
                        this.getClassifyScenarioTree()
                        this.$message.success("导入成功！");
                      } 
                  }).finally(()=>{
                    this.loading = false
                  })
              }
          }, ".qt*")
        },
    },
};
</script>

<style lang="scss" scoped>
.scenarioManagement {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    grid-gap: 10px;
   

    .scenarioManagementSearchInputWrapper {
        height: 30px;
        display: flex;
        position: relative;
        .scenarioManagementSearchInput {
            flex: 1;
            height: 100%;
        }
        .scenarioManagementSearchInputBtn {
            position: absolute;
            right: 10px;
            top: 50%;
            width: 18px;
            height: 18px;
            transform: translateY(-50%);
            cursor: pointer;
            user-select: none;
        }
    }
    .scenarioManagementTreeWrapper {
        background: #fff;
        border: 1px solid #a8a8a8;
        flex: 1;
        padding: 4px 0 4px 4px;
        overflow-y: auto;
        &::-webkit-scrollbar {
            background-color: #dadada;
            width: 5px;
            height: 2px;
        }

        &::-webkit-scrollbar-thumb {
            background: #c4c4c4;
        }
    }
    .scenarioManagementBtnWrapper {
        display: flex;
        justify-content: center;
        .scenarioManagementBtn {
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
    .qtScenarioManagementPopupWrapper{
        position: absolute;
        left: calc(100% + 10px);
        top: 10px;
    }
}
</style>