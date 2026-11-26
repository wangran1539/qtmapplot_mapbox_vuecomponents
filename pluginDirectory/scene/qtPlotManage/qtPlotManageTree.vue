<template>
    <div class="qtPlotManageTree">
        <div class="qtPlotManageTreeContent">
            <qtPlotManageTreeItem
                ref="qtPlotManageTreeItem"
                :treeData="treeData"
                :qtPlotManageTreeSelectIds="qtPlotManageTreeSelectIds"
                :activateThematicMapId="activateThematicMapId"
                :http="http"
                :baseUrl="baseUrl"
                :scenesInfo="scenesInfo"
                :controls="controls"
                :PM="PM"
                :isDragging="isDragging"
                :bottomFlag="bottomFlag"
                :treeRowMouseMoveId ="treeRowMouseMoveId"
                :searchText="searchText"
                :highlightIndex="highlightIndex"
                :shareMap="shareMap"
                :treeDataMap="treeDataMap"
                :showIds="showIds"
                :allLength="allLength"
                @treeRowClick="treeRowClick"
                @setIsDragging="setIsDragging"
                @treeRowMouseMove="treeRowMouseMove" 
                @activateThematicMap="activateThematicMap"
                @newLayer="newLayer"
                @treeEvent="treeEvent"
            />
        </div>
    </div>
</template>

<script>

import qtPlotManageTreeItem from "./qtPlotManageTreeItem.vue";
import pluginsManager from "@p/js/manager";

export default {
    components: { qtPlotManageTreeItem },
    props: ["http", "baseUrl", "scenesInfo", "PM","searchText","highlightIndex"],
    name: "qtPlotManageTree",
    data() {
        return {
            treeData: [],
            showIds:[],
            // 选中的IDS
            qtPlotManageTreeSelectIds: [],
            // 激活专题图的id
            activateThematicMapId: null,
            dragTargetId:'',//鼠标落下的id
            // 鼠标移动时划过的下标
            treeRowMouseMoveId: "",
            isDragging:false,
            bottomFlag:'bottom', //移动到节点 top bottom in
            startIndex:0,
            showLength:100,
            allLength:0,
            lsConfig: { scenarioId: "qtPlotManageTreeScenarioId", },
            controls: { expandIds: [], lockIds: [], treeNodeShowIds: [], realTimeId: "", },
            shareMap:{},
            treeDataMap:{},
            treeScrollTimeOut:null
        };
    },
    created() {
        pluginsManager.add(this);
        // 先注册订阅：socket 初始化失败不能阻断后续事件监听
        this.PM.on('treeDataChange',e=>{ this.treeData = e; this.refreshViewTreeData() })
        this.PM.on('controlsChange',e=>{
            const copyE = JSON.parse(JSON.stringify(e || {}))
            copyE.expandIds = copyE.expandIds || []
            copyE.lockIds = copyE.lockIds || []
            copyE.treeNodeShowIds = copyE.treeNodeShowIds || []
            if((this.controls.expandIds || []).join('') !== copyE.expandIds.join('')){
                this.controls = copyE
                this.refreshViewTreeData()
            }else{
                this.controls = copyE
            }
        })
        this.PM.on('activateThematicMapIdChange',e=>{ this.activateThematicMapId = e })
        this.PM.on('treeNodeSelectIdsChange',e=>{ this.qtPlotManageTreeSelectIds = e })
        this.PM.on('shareMapChange',e=>{ this.shareMap = e})
        this.PM.on('treeDataMapChange',e=>{ this.treeDataMap = e })
        // PM 的数据只靠事件推送，若 emit 早于组件创建，事件会永久丢失，这里主动同步一次
        this.syncPMState()
        this.$bus.$on('scenesAddPlotTree',this.scenesAddPlotTree)
        try {
            qtPluginsManager.addSocket(this.baseUrl.wsUrl);
            qtPluginsManager.addRealTimePlotSocket(this.baseUrl.rtpUrl);
        } catch (e) {
            console.warn('[qtPlotManageTree] socket 初始化失败', e)
        }
    },
    beforeDestroy() {
        pluginsManager.remove(this);
        this.$bus.$off('scenesAddPlotTree',this.scenesAddPlotTree)
    },
    watch: {
        treeData() {
            this.addTreeNodeToSocket();
        },
    },
    methods: {
        // PM 的状态只靠事件推送，emit 早于组件创建时事件会丢失，主动拉取一次保证初始渲染
        syncPMState(){
            const PM = this.PM
            if(!PM) return
            const c = PM.controls || {}
            this.controls = {
                expandIds: c.expandIds || [],
                lockIds: c.lockIds || [],
                treeNodeShowIds: c.treeNodeShowIds || [],
                realTimeId: c.realTimeId || ""
            }
            this.activateThematicMapId = PM.activateThematicMapId || null
            this.qtPlotManageTreeSelectIds = PM.treeNodeSelectIds || []
            if(PM.PMT){
                this.shareMap = PM.PMT.shareMap || {}
                this.treeDataMap = PM.PMT.treeDataMap || {}
            }
            if(PM.treeData && PM.treeData.length){
                this.treeData = PM.treeData
            }
            this.refreshViewTreeData()
        },
        treeChangeShow(...param){
            console.warn('treeChangeShow函数已弃用',param)
        },
        treeEvent({ type, val }){
            
        },
        treeScroll(e){
            clearTimeout(this.treeScrollTimeOut)
            this.treeScrollTimeOut = setTimeout(()=>{
                this.startIndex = Math.round((e || 0) * this.allLength) - 40
                this.refreshViewTreeData()
            },100)
        },
        listToTree(dataMap,flag){
            const that = this
            let copyDataMap = JSON.parse(JSON.stringify(dataMap))
            function getAllPid(ids){
                let pids = []
                ids.forEach(i=>{
                    const itemPid = copyDataMap[i].pid
                    if(itemPid && !copyDataMap[itemPid]){
                        pids.push(itemPid)
                        copyDataMap[itemPid] = that.treeDataMap[itemPid]
                    }
                })
                if(pids.length)getAllPid(pids)
            }
            getAllPid(Object.keys(copyDataMap))
            return this.PM.DU.listToTree({ list:Object.values(copyDataMap), pid:undefined, orderKey:'order' })
        },
        async refreshViewTreeData(){
            const that = this
            const expandIds = (that.controls && that.controls.expandIds) || []
            let showIds = []
            let allLength = 0
            function eachTreeData(list){
                (list || []).forEach(item=>{
                    if( item.treeRootFlag || expandIds.includes(item.pid)){
                        allLength += 1
                        const index = allLength - 1
                        if(index >= that.startIndex && index <= (that.startIndex + that.showLength)){
                            showIds.push(item.id)
                        }
                        if(item.treeRootFlag || ( item.children && item.children.length)){
                            showIds.push(item.id)
                        }
                    }
                    if(item.children && item.children.length && expandIds.includes(item.id))eachTreeData(item.children)
                })
            }
            eachTreeData(this.treeData)
            this.allLength = allLength
            this.showIds = showIds
        }, 
        newLayer(event, treeRightMenuInfo) {
            this.$parent.qtpmNewGroupClick(event, treeRightMenuInfo.indexs);
        },
        setZoomInfoDialog(event, treeRightMenuInfo) {
            this.$parent.setZoomInfoDialog(event, treeRightMenuInfo);
        },
        getZoomInfo(plot){
            const zoomSaveInfo = {
                baseZoom: plot.baseZoom,
                minzoom: plot.minzoom,
                maxzoom: plot.maxzoom,
                fixScreenSize: plot.fixScreenSize,
                scaleMaxZoom: plot.scaleMaxZoom,
                scaleMinZoom: plot.scaleMinZoom
            }
            return zoomSaveInfo
        },
        // 把标绘图添加到场景中
        scenesAddPlotTree(list) {
            console.log(list);
            let plotMapList =  this.PM.PMT.treeDataMap['biaohuiid'].children
            const lastOrder = plotMapList && plotMapList.length ? Number(plotMapList[plotMapList.length -1].order):0
            list.forEach((ite,ind)=>{ ite.order = lastOrder+ind+1})
            this.PM.H.tsRScenarioNodeSaveOrUpdateBatch(list).then(()=>{
                this.PM.PMT.tsRScenarioNodeSearch()
            })
        },
        
        //isClearPlot为true清空地图上标号对象 onlyTreeDataById为true 仅treeData刷新 控制状态及图上标号不刷新
        async refreshTreeData() {
            await this.PM.PMT.initTreeData()
            this.PM.refreshTreeDataPlot()
        },

        activateThematicMap(id) {
            //如果this.treeData[0].children 只有一个 则不允许取消
           let data =  this.PM.PMT.treeDataMap[id];
            if(data && data.type === 1 && this.treeData[0].children.length <= 1 ) return
            this.PM.changeActivateThematicMapId(id === this.activateThematicMapId ? null : id)
        },

        treeRowClick(event, indexs, item, treeIndex, treeData) {
            this.PM.treeRowClick(event, indexs, item, treeIndex, treeData)
        },

        setIsDragging(flag, id, indexs) {
            if (this.treeData[indexs[0]].type === 2000 && indexs.length >1) { //此处判断是只有标绘图内容才能拖动
                this.isDragging = flag
                if(flag){
                    this.dragTargetId = id;
                }else{
                    if(this.treeRowMouseMoveId && this.dragTargetId){
                        let treeDataMap = this.PM.PMT.treeDataMap;
                        const sourceIds = this.qtPlotManageTreeSelectIds.includes(this.dragTargetId)?this.qtPlotManageTreeSelectIds:[this.dragTargetId]
                        const sourceItems = sourceIds.map(i=>{return treeDataMap[i]})
                        const targetItem = treeDataMap[this.treeRowMouseMoveId]
                        let targetList = []
                        let pid
                        let method = this.dragType === 'plotMap'? "plotMapOrderUpdate": this.dragType === 'other' ? "tdUpdate":""
                        if(['bottom','top'].includes(this.bottomFlag)){
                            pid = targetItem.pid
                            targetList = treeDataMap[pid].children.filter(item=>!sourceIds.includes(item.id))
                            let index = targetList.findIndex(item=>item.id===this.treeRowMouseMoveId)
                            targetList.splice(this.bottomFlag === 'bottom'?index+1:index,0,...sourceItems)
                        }else if(this.bottomFlag === 'in'){
                            targetList = targetItem.children?targetItem.children:[]
                            targetList.push(...sourceItems)
                            pid = targetItem.id
                        }
                        let updateNodeList = []
                        targetList.forEach((item,index)=>{
                            let obj = {} 
                            if(item.order !== index) obj.order = index
                            if(item.pid !== pid) {
                                obj.pid = pid
                                obj.rootId = targetItem.rootId;
                                Object.assign(obj,this.setDraggingZoom(item,pid,updateNodeList))
                                this.setDraggingGroup(item,pid)
                            }
                            if(JSON.stringify(obj) !== "{}"){
                                obj.id = item.id
                                updateNodeList.push(obj)
                            }
                        })
                        if(updateNodeList.length && method)this.PM.PMT[method](updateNodeList)
                       
                    }
                }
            }
        },
        setDraggingGroup(item,pid){
            let treeDataMap = this.PM.PMT.treeDataMap;
            if([4,5].includes(treeDataMap[pid].type)) qtPluginsManager.groups[pid].addChild(qtPluginsManager.plots[item.id])
            if([4,5].includes(treeDataMap[item.pid].type)) qtPluginsManager.groups[item.pid].removeChild(qtPluginsManager.plots[item.id])
        },
        setDraggingZoom(item,pid,updateNodeList){
            const parentNode = this.PM.PMT.treeDataMap[pid]
            const zoomConfig=["baseZoom","minZoom","maxZoom","scaleMaxZoom","scaleMinZoom"]
            let obj = {}
            for(let key of zoomConfig){
                if(!item[key] && parentNode[key]){
                    obj[key] = parentNode[key]
                    qtPluginsManager.plots[item.id][key] = parentNode[key]
                }
            }
            if( item.children && item.children.length && Object.keys(obj).length>0 )this.PM.U.eachTreeData({ tree:item.children, callback:(e,i,p)=>{
                let o = {}
                for(let key of Object.keys(obj)){
                    if(!e[key]){
                        o[key] = p[key]
                        qtPluginsManager.plots[e.id][key] = p[key]
                    }
                }
                if(Object.keys(o).length > 0){
                    o.id = e.id;
                    updateNodeList.push(o)
                }
            }})
            return obj
        },

        treeRowMouseMove(e,item, indexs, isMoveToChildren) {
            this.treeRowMouseMoveId = "";
            if (!this.dragTargetId || !this.isDragging) return; //查看是否存在落下信息
            const sourceIds = this.qtPlotManageTreeSelectIds.includes(this.dragTargetId)?this.qtPlotManageTreeSelectIds:[this.dragTargetId]
            if( sourceIds.includes(item.id) ) return;//查看是否包含本身（选中节点）
            const sourceItems = sourceIds.map(i=>{return this.PM.PMT.treeDataMap[i]})
            if(isMoveToChildren){
                this.bottomFlag = "in"
            }else{
                this.bottomFlag = e.offsetY >= e.target.clientHeight / 2 ? 'bottom':'top'
            } 
            if(this.treeData[indexs[0]].type === 2000 && indexs.length === 2){
                if(sourceItems.some(ite=>ite.type!==1)) return//限制 不能标号节点与标绘图排序
                this.dragType = 'plotMap'
                this.treeRowMouseMoveId = item.id;
            }else if (this.treeData[indexs[0]].type === 2000 && indexs.length > 2 ) {// 不允许 不在标绘图内或对标绘图进行操作
                if(sourceItems.some(item=>item.type ===1)) return//限制 标绘图不能拖到标绘图里面
                this.dragType = 'other'
                this.treeRowMouseMoveId = item.id;
            }
        },

        addTreeNodeToSocket() {
            let plotTreeData = this.treeData.filter((d) => d.type === 2000);
            if (!plotTreeData.length) return;
            const children = plotTreeData[0].children;
            if (plotTreeData.length > 0 && children && children.length) {
                for (const d of children) {
                    qtPluginsManager.addDistribution({ nodeId: d.id, });
                }
            }
        },
    },
};
</script>

<style lang="scss" scoped>
.qtPlotManageTree {
  width: 100%;
  .qtPlotManageTreeContent {
    width: 100%;
  }
}
</style>