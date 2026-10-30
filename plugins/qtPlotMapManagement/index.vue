<template>
  <div class="plotMapManagement">
    <div class="plotMapManagementSearchInputWrapper">
      <qtTextInput
        class="plotMapManagementSearchInput"
        v-model="plotMapSearchKey"
        @change="plotSearchInputBtnClick($event, true)"
        @keydownEnter="plotSearchInputBtnClick"
        placeholder="请输入搜索关键字"
      />
      <div
        class="plotMapManagementSearchInputBtn"
        v-html="
          searching ? svgConfig.inputClear : svgConfig.qtPlotLibrarySearch
        "
        @click="plotSearchInputBtnClick"
      ></div>
    </div>
    <div class="plotMapManagementTreeWrapper">
      <qtTree
        v-model="plotMapTreeList"
        @itemContextmenu="itemContextmenu"
        @selectNodeChange="selectNodeChange"
        @getChooseItemList="getChooseItemList"
        :selectNodeIndex="selectNodeIndex"
        :treeConfig="treeConfig"
        :plotMapSearchKey='plotMapSearchKey'
        :copyValues='copyPlotMapTreeList'
        :treeLevel="1"
        form='scenarioManagement'
      />
      <qtContextMenu
        :contextMenuList="contextMenuList"
        ref="qtContextMenu"
        @contextMenuItemClick="contextMenuItemClick"
      />
    </div>
    <div class="plotMapManagementBtnWrapper">
      <div class="plotMapManagementBtn" v-if="btns && btns.includes('open')" @click="plotMapManagementBtnClick">打开标绘图</div>
      <div class="plotMapManagementBtn" v-if="btns && btns.includes('import')" @click="uploadFile(false)">导入标绘图</div>
      <!-- <div class="plotMapManagementBtn" v-if="btns && btns.includes('import')" @click="uploadFile(true)">导入标绘图（不影响动画）</div> -->
    </div>
    <div class="qtBhShare">
      <qtBhShare ref="qtBhShare" :headerText="headerText" :checkType="checkType" :checkMapId="checkMapId" :treeData="treeMap" :http="http" :baseUrl="baseUrl"/>
    </div>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import qtTree from "./../qtScenarioPlanManagement/components/qtTree.vue";
import { nodeListForRoot, deleteNode, deleteShare } from"../http/qtPlotManage.js"
import { nodeCopyAs, nodeExpData,nodeBackupData, nodeImpData,nodeAdmin,nodeMyPlotGroupId,nodeRestoreData } from '../http/qtPlotMapManagement'
import qtBhShare from  "../../plugins/qtBhShare"
import { eachTreeDataAndSet } from '../utils'
import pluginsManager from "@p/js/manager";
export default {
  name:"qtPlotMapManagement",
  components: { qtTree ,qtBhShare},
  props:{
    btns:{
      type:Array,
      default:(()=>{
        return ['import']
      })
    },
    http:{
        type: Function,
        default: (() => {
            return function(){}
        })
    },
    baseUrl:{
      type: Object,
      default: (() => {
          return {}
      })
    },
  },
  data() {
    return {
        headerText:'共享',
        checkType:1,
        checkMapId:"",
        treeMap:[],
        svgConfig,
        treeConfig:[{contextMenu:'none'}],
        plotMapSearchKey: null,
        searching: false,
        contextMenuList:[],
        contextMenu: [
            [
            { name: "打开"},
            { name: "协同" },
            { name: "共享" },
            { name: "导出"},
            { name: "删除" },
            ],
        ],
        contextMenuListShare:[
            [
            { name: "导出"},
            { name: "删除" },
            ]
        ],
        selectNodeIndex:[],
        selectNodeItem: null,
        plotMapTreeList: [],
        copyPlotMapTreeList: [],
        treeType:0,
        selectNodeItemList:[],
    };
  },
  created(){
    pluginsManager.add(this)
  },
  mounted() {
    this.getPlotMapTree()
  },
  beforeDestroy(){
    pluginsManager.remove(this)
  },
  methods: {
    plotMapManagementBtnClick(){
      if(this.selectNodeIndex && this.selectNodeIndex[0].length > 1 && this.selectNodeItemList.length === 0){
        qtPluginsManager.refs.qtPlotManageTree.scenesAddPlotTree([this.selectNodeItem])
        this.$parent.$parent.closeScenarioManageDialog()
      }else{
        qtPluginsManager.refs.qtPlotManageTree.scenesAddPlotTree(this.selectNodeItemList)
        this.$parent.$parent.closeScenarioManageDialog()
      }
    },
    getPlotMapTree(){
      let expandFlag = this.plotMapTreeList.map(v=>v.isExpand)
        nodeListForRoot(this.http,this.baseUrl).then(res=>{
            if(res.data.code===200){
                this.copyPlotMapTreeList = res.data.result.map((v,i)=>{
                  return{
                    ...v,
                    isExpand:expandFlag[i]
                  }
                })
                this.plotMapTreeList = JSON.parse(JSON.stringify(this.copyPlotMapTreeList))
            }
        })
    },
    plotSearchInputBtnClick() {
      if(this.copyPlotMapTreeList && this.copyPlotMapTreeList.length){
        this.plotMapTreeList = [
          {
            children:[],
            id: this.copyPlotMapTreeList[0].id,
            isExpand: this.copyPlotMapTreeList[0].isExpand,
            name: this.copyPlotMapTreeList[0].name
          },
          {
            children:[],
            id: this.copyPlotMapTreeList[1].id,
            isExpand: this.copyPlotMapTreeList[1].isExpand,
            name: this.copyPlotMapTreeList[1].name
          },
          {
            children:[],
            id: this.copyPlotMapTreeList[2].id,
            isExpand: this.copyPlotMapTreeList[2].isExpand,
            name: this.copyPlotMapTreeList[2].name
          }
        ]
        this.copyPlotMapTreeList.forEach((item,index)=>{
          item.children.forEach(j => {
            if(j.name && j.name.includes(this.plotMapSearchKey)){
              this.plotMapTreeList[index].children.push(j)
            }
          })
        })
        this.$forceUpdate()
        // console.log('uhosdada',this.plotMapTreeList)
      }
    },
    itemContextmenu(e, item, index) {
      if(item.shareType && item.shareType !== 0){
        this.contextMenuList=this.contextMenuListShare
      }else{
         this.contextMenuList=this.contextMenu
      }
      this.$refs.qtContextMenu.itemContextmenu(e, item, index);
    },
     selectNodeChange(index, item) {
      this.selectNodeIndex = [];
      this.selectNodeIndex.push(index);
      this.selectNodeItem = item;
    },
    getChooseItemList(list){
      this.selectNodeItemList = list
    },
    downloadFile(data,filename){
      let blob = new Blob([data],{type:'text/plain;charset=utf-8'})
      let url = URL.createObjectURL(blob)
      let a = document.createElement('a')
      a.href = url
      a.download = filename
      a.click()
    },
    uploadFile(flag){//是否保留原有objid
      let fileInput = document.createElement('input')
      fileInput.type = 'file'
      fileInput.accept = '.qtd'
      fileInput.addEventListener('change',fe=>{
        let file = fe.target.files[0]
        if(flag){
          nodeImpData(this.http,this.baseUrl,{file}).then(res=>{
            this.getPlotMapTree()
          })
        }else{
          nodeRestoreData(this.http,this.baseUrl,{file}).then(res=>{
            this.getPlotMapTree()
          })
        }
      })
      fileInput.click()
    },
    // 获取当前登录用户所在的协同组（需要传入登录用户 id）
    async getCollaborationUserList(){
      const JU = qtPluginsManager.QP.JU
      await JU.initCompleted()
      const res = await nodeMyPlotGroupId(this.http, JU.userInfo.userId)
      // res.data 是 axios 包装的服务器返回体，数组在 res.data.data
      this.treeMap = (res.data.data || []).map(item => ({
        userId: item.plotGroupId,
        nickName: item.plotGroupName,
      }))
    },
    async contextMenuItemClick(item, contextMenu) {
      switch (item.name) {
        case "打开":
          qtPluginsManager.refs.qtPlotManageTree.scenesAddPlotTree([contextMenu.item])
          qtPluginsManager.refs.qtPlotManageTree.activateThematicMap(contextMenu.item.id)
          // await eachTreeDataAndSet(qtPluginsManager.refs.qtPlotManageTree.treeData,(citem,cindex,cindexs,czoomInfo)=>{
          //   return new Promise(resolve=>{
          //     if(citem.id === contextMenu.item.id){
          //       // console.log(citem,cindex,cindexs,contextMenu.item.id)
          //       qtPluginsManager.refs.qtPlotManageTree.activateThematicMap(cindexs)
          //       return
          //     }
          //     resolve()
          //   })
          // })
          break;
        case "共享":
          //打开页面
          this.$refs.qtBhShare.open()
          this.headerText="共享" //标题
          this.checkType=1  //类型
          this.checkMapId=contextMenu.item.id  //选中标绘图id
          nodeAdmin(this.http).then(res=>{
            this.treeMap=res.data.rows
          })
          break;
        case "协同":
          //打开页面
          this.$refs.qtBhShare.open()
          this.headerText="协同" //标题
          this.checkType=2  //类型
          this.checkMapId=contextMenu.item.id  //选中标绘图id
          this.getCollaborationUserList()
          break;
        case "导出":
          nodeBackupData(this.http,this.baseUrl,[contextMenu.item.id]).then(res=>{
            this.downloadFile(res.data,contextMenu.item.name+'备份'+'.qtd')
          })
        break;
        case "删除":
          if(qtPluginsManager.QP.DATAPASSAGE('plotManage:PMT','treeDataMap')[contextMenu.item.id]){
              this.$message.warning("当前场景中不存在此标绘图才能删除")
              return
          }
          this.$confirm("您确定删除吗?", "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
              if(contextMenu.item.shareType == 0 || !contextMenu.item.shareType){
                deleteNode(this.http,this.baseUrl,contextMenu.item.id,{ sourceUser:'admin' }).then(res=>{
                  this.getPlotMapTree()
                  this.$message({message:"删除成功",type:"success"})
                })
              }else{
                deleteShare(this.http,this.baseUrl,contextMenu.item.id,{ sourceUser:'admin' },contextMenu.item.shareType).then(res=>{
                  this.getPlotMapTree()
                    if(res && res.data.code == 200){
                      this.$message({message:"删除成功",type:"success"})
                    }
                })
              }
            }).finally(() => {
                this.$refs.qtContextMenu.closeMenu()
            });
          break;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.plotMapManagement {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  grid-gap: 10px;
  .plotMapManagementSearchInputWrapper {
    height: 30px;
    display: flex;
    position: relative;
    .plotMapManagementSearchInput {
      flex: 1;
      height: 100%;
    }
    .plotMapManagementSearchInputBtn {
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
  .plotMapManagementTreeWrapper {
    background: #fff;
    border: 1px solid #a8a8a8;
    flex: 0.94;
    padding: 4px 0 4px 4px;
    overflow-y: auto;
  }
  .plotMapManagementBtnWrapper {
    // display: flex;
    // justify-content: center;
    .plotMapManagementBtn {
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
      margin-top: 6px;
    }
  }
}
</style>