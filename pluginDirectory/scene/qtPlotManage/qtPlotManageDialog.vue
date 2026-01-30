<template>
  <div class="qtPlotManageDialogWrapper">
    <!-- 新增图层对话框 -->
    <qtDialogWrapper class="qtPlotManageDialogMarker" :style="customStyle" v-if="dialogFlag === 'addLayer'" :isShowClose="true" @close="dialogFlag = ''" dialogTitle="新建图层">
      <div class="qtPlotManageDialogAddThematicMap">
        <div class="qtPlotManageDialogAddThematicMapContent">
          名称：<qtTextInput
            ref="addLayerInput"
            class="qtPlotManageDialogAddThematicMapContentInput"
            v-model="addLayer.name"
          />
        </div>
        <div class="qtPlotManageDialogFooter">
            <div class="qtPlotManageDialogFooterBtn" @click="addLayerSave"> 确定 </div>
            <div class="qtPlotManageDialogFooterBtn" @click="dialogFlag = ''"> 取消 </div>
        </div>
      </div>
    </qtDialogWrapper>

    <qtDialogWrapper class="qtPlotManageDialogMarker" :style="customStyle" v-if="dialogFlag === 'org'" @close="dialogFlag = ''" dialogTitle="态势组织">
        <div class="qtPlotManageOrgDialogContainer">
            <div class="qtPlotManageOrgDialogHeader"> 选择态势数据 </div>
            <qtFlexScrollContainer class="qtPlotManageOrgDialogContent">
                <qtDragTree
                    ref="qtDragTree"
                    :treeData="orgTree" 
                    :isDrag="true" :isCheck="true"
                    :expandIds="orgTreeParam.expandIds"
                    :checkIds="orgTreeParam.checkIds"
                    @treeEvent="orgTreeEvent"
                    @setTreeSelect="setTreeSelect"
                    v-slot:default="slotProps"
                >
                    
                    <div class="qtWarDataListItemContent">
                        {{ slotProps.item.name }}
                    </div>
                </qtDragTree>
            </qtFlexScrollContainer>
            <div class="qtPlotManageDialogFooter">
                <div class="qtPlotManageDialogFooterBtn" @click="bindNodesToScene">  确定 </div>
                <div class="qtPlotManageDialogFooterBtn" @click="dialogFlag = ''">  取消  </div>
            </div>
        </div>
    </qtDialogWrapper>

    <!-- 显示层级控制 -->
    <qtDialogWrapper class="qtPlotManageDialogMarker" :style="customStyle" v-if="dialogFlag === 'setZoomInfo'" dialogTitle="显示层级控制" :isShowClose="true" @close="dialogFlag = ''">
      <div class="qtPlotManageDialogSetBaseZoom">
        <div class="qtPlotManageDialogSetBaseZoomContent">
          

          <div class="qtPlotManageDialogSetBaseZoomContentRow">
            <div class="qtPlotManageDialogSetBaseZoomContentRowTitle qtPlotManageDialogSetBaseZoomContentRowTitleBottom">
              显示
            </div>
            <qtTextInput
              ref="setBaseZoomInput"
              class="qtPlotManageDialogSetBaseZoomContentRowInput"
              v-model="zoomData.minZoom"
              placeholder="最小"
            />
            <div class="qtPlotManageDialogSetBaseZoomContentRowIcon" v-html="svgConfig.getMapZoomInfo" @click="getZoom('minZoom')">

            </div>
          </div>
          <div class="qtPlotManageDialogSetBaseZoomContentRow">
            <div class="qtPlotManageDialogSetBaseZoomContentRowTitle qtPlotManageDialogSetBaseZoomContentRowTitleTop">
              层级范围
            </div>
            <qtTextInput
              ref="setBaseZoomInput"
              class="qtPlotManageDialogSetBaseZoomContentRowInput"
              v-model="zoomData.maxZoom"
              placeholder="最大"
            />
            <div class="qtPlotManageDialogSetBaseZoomContentRowIcon" v-html="svgConfig.getMapZoomInfo" @click="getZoom('maxZoom')">

            </div>
          </div>
          <div class="qtPlotManageDialogSetBaseZoomContentRow" style="display: flex; align-items: center;">
            <tsbhCheckbox v-model="zoomData.zoomSettings" class="qtPlotManageDialogSetBaseZoomContentRowTitle" @change="fixScreenSizeSettingChange"/>
            <div class="qtPlotManageDialogSetBaseZoomContentRowInput" style="background: transparent;">
              缩放设置
            </div>
          </div>
         

          <template v-if="zoomData.zoomSettings">
            <div class="qtPlotManageDialogSetBaseZoomContentRow">
              <div class="qtPlotManageDialogSetBaseZoomContentRowTitle">
                依比例尺
              </div>
              <qtSelect 
                class="qtPlotManageDialogSetBaseZoomContentRowInput qtPlotManageDialogSetBaseZoomContentRowInputs"
                v-model="zoomData.fixScreenSize"
                :selectList="fixScreenSizeList" 
              />
            </div>
            <div class="qtPlotManageDialogSetBaseZoomContentRow">
              <div class="qtPlotManageDialogSetBaseZoomContentRowTitle">
                基准层级
              </div>
              <qtTextInput
                ref="setBaseZoomInput"
                class="qtPlotManageDialogSetBaseZoomContentRowInput"
                v-model="zoomData.baseZoom"
              />
              <div class="qtPlotManageDialogSetBaseZoomContentRowIcon" v-html="svgConfig.getMapZoomInfo" @click="getZoom('baseZoom')">
  
              </div>
            </div>
            <div class="qtPlotManageDialogSetBaseZoomContentRow" v-show="!zoomData.fixScreenSize">
              <div class="qtPlotManageDialogSetBaseZoomContentRowTitle qtPlotManageDialogSetBaseZoomContentRowTitleBottom">
                变化
              </div>
              <qtTextInput
                ref="setBaseZoomInput"
                class="qtPlotManageDialogSetBaseZoomContentRowInput"
                v-model="zoomData.scaleMinZoom"
                placeholder="最小"
              />
              <div class="qtPlotManageDialogSetBaseZoomContentRowIcon" v-html="svgConfig.getMapZoomInfo" @click="getZoom('scaleMinZoom')">
  
              </div>
            </div>
            <div class="qtPlotManageDialogSetBaseZoomContentRow" v-show="!zoomData.fixScreenSize">
              <div class="qtPlotManageDialogSetBaseZoomContentRowTitle qtPlotManageDialogSetBaseZoomContentRowTitleTop">
                层级范围
              </div>
              <qtTextInput
                ref="setBaseZoomInput"
                class="qtPlotManageDialogSetBaseZoomContentRowInput"
                v-model="zoomData.scaleMaxZoom"
                placeholder="最大"
              />
              <div class="qtPlotManageDialogSetBaseZoomContentRowIcon" v-html="svgConfig.getMapZoomInfo" @click="getZoom('scaleMaxZoom')">
  
              </div>
            </div>

          </template>

        </div>
        <div class="qtPlotManageDialogFooter">
          <div class="qtPlotManageDialogFooterBtn" @click="zoomSave(null)">确定</div>
          <div class="qtPlotManageDialogFooterBtn" @click="dialogFlag = ''"> 取消 </div>
        </div>
      </div>
    </qtDialogWrapper>

  </div>
</template>

<script>
import svgConfig from '@p/svgConfig';
import { utils } from '@p/js/class/utils/utils.js'

export default {
  props: ["http", "baseUrl", "scenesInfo",'PM','MST',"customStyle"],
  data() {
    return {
        orgTree:[],
        orgTreeParam:{
            expandIds:[],
            checkIds:[]
        },
      svgConfig,
      dialogFlag: "",
      // 新增图层所需数据
      addLayer: {},
      addLayerInfo: {}, //插入到树结构数据所需要的信息
      // 层级相关
      zoomData: {},
      oldBaseZoom: "4",
      fixScreenSizeList:[
        { label:'是', value:false},
        { label:'否', value:true},
      ],
      timer:'',
      // zoomInfo 存放zoom相关右键菜单的信息，在后面使用this赋值不受vue监听
    };
  },
  watch: {
    dialogFlag(val) {
      if (val) {
        // 这里本来应该用nextTick做，但是用nextTick之后dom还是没有加载完，导致设置焦点失败
        // 暂时先用延时把
        setTimeout(() => {
          if(this.$refs[`${val}Input`]){
            this.$refs[`${val}Input`].$el.focus();
          }
        }, 300);
      }
    },
  },
  created(){
    this.U = new utils;
    this.PM.JU.scene.on('sceneUserInfoMapChange', e => {
        let checkIds = []
        for(let i in this.PM.JU.scene.bindSourceDict){
            checkIds.push(...this.PM.JU.scene.getBindListBySource(i).map(v=>v.bind_id))
        }
        this.orgTreeParam.checkIds = checkIds
        this.setTreeSelect(checkIds)
        clearTimeout(this.timer)
        this.timer =  setTimeout(()=>{
            if(this.$parent.nodeNames){
              this.setSelcetCheckIds(this.$parent.nodeNames);
            }
          },3000)
    })
    this.PM.JU.cluster.on('classTreeMapChange', e => {
        this.orgTree = this.processTreeNodes(JSON.parse(JSON.stringify(this.PM.JU.cluster.classTreeData)))
        
        let list = this.orgTree.find(item=>["eventTopic"].includes(item.bind_source))//事件数据显示一级
        list.children.forEach(item => { item.children = [] });
    })
  },
  mounted(){
    
  },
  methods: {
    fixScreenSizeSettingChange(){
      let item = JSON.parse(JSON.stringify(this.zoomInfo.item))
        if(this.zoomData.zoomSettings ){
          Object.assign(this.zoomData,{
            baseZoom: item.baseZoom, fixScreenSize:item.fixScreenSize, scaleMinZoom:item.scaleMinZoom, scaleMaxZoom:item.scaleMaxZoom,
          })
        }else{
          Object.assign(this.zoomData,{
             baseZoom: '', fixScreenSize:undefined, scaleMinZoom:'', scaleMaxZoom:'',
          })
        }
    },
    // 设置选中ID
    setTreeSelect(checkIds){
        const treeDataObj = this.setProcessTreeSelect(this.orgTree, checkIds);
        this.orgTree = treeDataObj.tree;
        const currentCheckIds = treeDataObj.checkedIds;
        setTimeout(()=>{
            this.orgTreeParam.checkIds = currentCheckIds;
        },0)
    },
    // 设置树形结构选中状态
    setProcessTreeSelect(treeData, checkIds){
        if(!Array.isArray(treeData)){
            return []
        }
        const actualCheckedIds = new Set(checkIds);
        const processNode = (node)=>{
            const hasChildren = node.children && node.children.length > 0;
            const isChecked = actualCheckedIds.has(node.id);

            let checked = isChecked;
            let indeterminate = false;

            if(hasChildren){
                // 先处理子节点
                node.children.forEach(child => processNode(child))

                //检查子节点状态
                const childStates = node.children.reduce((acc, child) =>{
                    if (child.checked) acc.checkedCount++;
                    if (child.indeterminate) acc.indeterminate = true;
                    return acc;
                },{ checkedCount: 0, indeterminate: false});

                const allChecked = node.children.length === childStates.checkedCount;
                const someChecked = childStates.checkedCount > 0;

                //设置当前节点状态
                checked = allChecked || isChecked;
                indeterminate = !allChecked && (someChecked || childStates.indeterminate);   
                
                // 如果所有子节点被选中,确保父节点在checkedIds中
                if(allChecked){
                    actualCheckedIds.add(node.id);
                }else{
                    actualCheckedIds.delete(node.id);
                }
            }

            //更新节点状态
            node.checked = checked;
            if(hasChildren){
                node.indeterminate = indeterminate;
            }
            return node;
        }

        const  processedTree =  treeData.map(node => processNode(node));
        return {
            tree: processedTree,
            checkedIds: Array.from(actualCheckedIds)
        }
        
    },
    processTreeNodes(treeData){
        if(!Array.isArray(treeData)){
            return []
        };
        return treeData.map(node =>{
            const hasChildren = node.children && node.children.length > 0;
            // 创建处理后的节点
            const processedNode = {
                ...node
            }
            if(hasChildren){
                processedNode.indeterminate = false;
            }
            //递归处理子节点
            if(hasChildren){
                processedNode.children = this.processTreeNodes(node.children);
            }
            
            return processedNode;
        })
    },
    async orgTreeEvent({ type, val }){
        switch (type) {
            case 'expandBtnClick':
                this.orgTreeParam.expandIds = val.ids
                break;
            case 'checkClick':
                this.orgTreeParam.checkIds = val.ids
                break;
            case 'itemContextmenu':
                break;
            default:
                break;
        }
    },
    bindNodesToScene(){
        let bindNodesMap = {}
        let unbindNodesMap = {}

        for(let i in this.PM.JU.cluster.classTreeMap){
            const item = this.PM.JU.cluster.classTreeMap[i]
            item.bind_id = item.id
            if(this.orgTreeParam.checkIds.includes(i)){
                if(bindNodesMap[item.bind_source]){
                    bindNodesMap[item.bind_source].push(item)
                }else{
                    bindNodesMap[item.bind_source] = [item]
                }
            }else{
                if(unbindNodesMap[item.bind_source]){
                    unbindNodesMap[item.bind_source].push(item)
                }else{
                    unbindNodesMap[item.bind_source] = [item]
                }
            }
        }
        for(let i in bindNodesMap){
            this.PM.JU.scene.bindNodesToScene(bindNodesMap[i],i)
        }
        for(let i in unbindNodesMap){
            this.PM.JU.scene.unBindNodesToScene(unbindNodesMap[i],i)
        }
        this.dialogFlag = ''
    },
    getZoom(type){
        let num = Math.round(this.PM.MS.getZoomLevel() * 100) / 100
        this.zoomData[type] = num.toString()
    },
    zoomSave(dialogType) {
        this.dialogFlag = "";
        if(this.zoomInfo.item.bind_source){
            this.zoomInfo.item.zoom_info = JSON.stringify(this.zoomData);
            this.PM.JU.scene.scene_user_infoUpdate(this.zoomInfo.item);
            this.PM.PMT.refreshPlotByBindSource(this.zoomInfo.item.bind_source)
        }else{
            let zoomData = {
              maxzoom:Number(this.zoomData.maxZoom) || undefined,
              minzoom:Number(this.zoomData.minZoom) || undefined,
              scaleMaxZoom:Number(this.zoomData.scaleMaxZoom) || undefined,
              scaleMinZoom:Number(this.zoomData.scaleMinZoom) || undefined,
              baseZoom:Number(this.zoomData.baseZoom) || undefined,
              fixScreenSize:this.zoomData.fixScreenSize
            }
            if(!zoomData.maxzoom && !zoomData.minzoom && !zoomData.scaleMaxZoom && !zoomData.scaleMinZoom && !zoomData.baseZoom) zoomData.fixScreenSize = undefined

            if (this.zoomInfo.item.id === this.PM.activateThematicMapId) this.PM.MS.setDrawPlotInfo(zoomData);
            let updateList = []
            this.PM.U.eachTreeData({ tree:[this.zoomInfo.item], callback:e=>{ updateList.push({  ...this.zoomData, id:e.id }) }})
            this.PM.PMT.tdUpdate(updateList).then(res=>{ this.PM.refreshTreeDataPlot() })
        }
    },
    openOrgDialog(){
        this.dialogFlag = "org";
    },
    // 显示层级控制
    setZoomInfoDialog(event, info){ 
        let item = JSON.parse(JSON.stringify(info.item))
        this.zoomInfo = info;
        if(item.bind_source){
            item =Object.assign(item,JSON.parse(item.zoom_info?item.zoom_info:"{}")) 
        }
        this.zoomData = { id: item.id, maxZoom: item.maxZoom || "", minZoom: item.minZoom || "", baseZoom: item.baseZoom, fixScreenSize:item.fixScreenSize, scaleMinZoom:item.scaleMinZoom, scaleMaxZoom:item.scaleMaxZoom,zoomSettings:item.zoomSettings };
        this.dialogFlag = "setZoomInfo";
    },
    // 新增图层对话框-显示
    showAddLayerFlag(event, item, indexs) {
      this.addLayer = {
        name: "",
        pid: item.id,
        pnodeType: item.nodeType,
        sourceUser: "admin",
      };
      this.addLayerInfo = { item, indexs };
      this.dialogFlag = "addLayer";
    },
    // 新增图层对话框-保存
    addLayerSave() {
        this.dialogFlag = "";
        const nodeId = this.PM.U.uuid()
        this.PM.PMT.tdAdd([{ id:nodeId, name:this.addLayer.name, pid:this.addLayer.pid, type:2 }])
        this.PM.changeTreeNodeShowIds([nodeId])
        this.PM.changeExpandIds([nodeId])
    },
  setSelcetCheckIds(nameArr=[]){
      // nameArr = ["监控态势","近期世界军事行动"]
      if(nameArr.length === 0) return
      let idsArr = [];
      for (let it of this.orgTree) {
        if(nameArr.includes(it.name)){
            idsArr.push(it.id);
            it.children?.forEach(el=>{
              idsArr.push(el.id)
            })
            continue;
        }else{
          it.children?.forEach(el=>{
             if(nameArr.includes(el.name)){
              idsArr.push(el.id)
             }
          })
        }
      }
     this.setTreeSelect(idsArr)
    setTimeout(()=>{
      this.bindNodesToScene();
     },1000)
  
    }
  },
};
</script>

<style lang="scss" scoped>
.qtPlotManageDialogMarker {
    position: absolute;
    left: calc(100% + 40px);
    top: 20%;
}

.qtPlotManageDialogFooter {
    display: flex;
    justify-content: center;
    margin-bottom: 20px;
    .qtPlotManageDialogFooterBtn {
        padding: 2px 28px;
        border: 1px solid #8f8f8f;
        background: #e6e6e6;
        border-radius: 6px;
        cursor: pointer;
        user-select: none;
        margin: 0 6px;
    }
}

.qtPlotManageDialogWrapper {
  .qtPlotManageDialogAddThematicMap {
    width: 300px;
    .qtPlotManageDialogAddThematicMapContent {
      padding: 20px;
      height: 24px;
      display: flex;
      align-items: center;
      .qtPlotManageDialogAddThematicMapContentInput {
        flex: 1;
        height: 100%;
      }
    }
  }
    .qtPlotManageOrgDialogContainer{
        width: 300px;
        height: 600px;
        display: flex;
        flex-direction: column;
        padding: 20px 20px 0 20px;
        box-sizing: border-box;
      
        .qtPlotManageOrgDialogHeader{
            margin-bottom: 10px;
        }
        .qtPlotManageOrgDialogContent{
            background: #fff;
            border: 1px solid #7f7f7f;
            margin-bottom: 20px;
            padding: 10px 0;
        }
    }
  .qtPlotManageDialogSetBaseZoom {
    width: 280px;
    .qtPlotManageDialogSetBaseZoomContent {
      padding: 20px;
      .qtPlotManageDialogSetBaseZoomContentRow {
        display: flex;
        height: 30px;
        line-height: 30px;
        margin-bottom: 10px;
        &:last-child {
          margin-bottom: 0;
        }
        .qtPlotManageDialogSetBaseZoomContentRowTitle {
          min-width: 80px;
          display: flex;
          justify-content: center;
          margin-right: 5px;
        }
        .qtPlotManageDialogSetBaseZoomContentRowTitleBottom{
          line-height: 50px;
        }
        .qtPlotManageDialogSetBaseZoomContentRowTitleTop{
          line-height: 8px;
        }
        .qtPlotManageDialogSetBaseZoomContentRowInput {
          flex: 1;
          height: 100%;
          width: 0;
          background: #fff;
        }
        .qtPlotManageDialogSetBaseZoomContentRowIcon{
          width: 30px;
          height: 30px;
          cursor: pointer;
          user-select: none;
          border: 1px solid #8e8e8e;
          border-radius: 6px;
          margin-left: 6px;
          padding: 4px;
          box-sizing: border-box;
          ::v-deep svg{
            width:100%;
            height: 100%;
          }
        }
        .qtPlotManageDialogSetBaseZoomContentRowInputs{
          margin-right: 38px;
        }
        .qtPlotManageDialogFooterBtn{
            padding: 0 5px;
            margin-left: 6px;
        }
      }
    }
  }
}
</style>