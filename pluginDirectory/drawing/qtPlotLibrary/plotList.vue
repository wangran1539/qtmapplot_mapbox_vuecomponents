<template>
    <div class="plotLibraryList">
        <div class="plotLibraryListItem" v-for="(item,index) in (form==='qtBarWrapper'?[commonPlot]:(searching ? searchList : [recentPlot,commonPlot,...plotLibraryList,]))" :key="index">
            <div class="plotLibraryListItemRow" @click="plotLibraryListItemClick(item)">
                <div class="plotLibraryListItemName">
                    <div v-show="item.parent" class="plotLibraryListItemPname"> {{ item.parent }}:</div>
                    <div class="plotLibraryListItemCname" :title="item.name"> {{ item.name }}</div>
                </div>
                <div class="plotLibraryListItemCloseBtn" @click.stop="plotLibraryListItemCloseBtnClick(item,index)" v-if="(!searching) && !['common','recent'].includes(item.type) " v-html="svgConfig.qtPlotManageDel">

                </div>
            </div>
            <div  :class="{ plotLibraryListItemPlotList:true,plotLibraryListScrollItemPlotList:item.type==='common'&& form!=='qtBarWrapper' }" v-if="item.children && item.children.length">
                <template v-if="layout==='grid'">
                    <div :class="{
                            plotLibraryListItemPlotItemContainer:true, 
                            plotLibraryListItemPlotItemBorder:cIndex%5===4,
                            plotLibraryListItemPlotItemSelect:cItem.id === selectInfo.id
                        }"
                        :style="`padding:${isPointPlot(cItem)?6:6}px;`"
                        v-for="(cItem,cIndex) in item.children"
                        :key="cIndex"
                        :title="cItem.name"
                        @click="plotLibraryListItemPlotItemClick(cItem,cIndex,item.type)"
                        @contextmenu.prevent="itemContextmenu($event,cItem,cIndex,item.type)" 
                        @mousedown="itemMouseDown(item,cItem,cIndex)"
                        @mousemove="itemMouseMove(item,cItem,cIndex)"
                    >
                        <div  v-html="filterHtml(cItem.html)"></div>
                        <div class="plotLibraryListItemPlotItemSelectBorder" v-if="cItem.id === selectInfo.id"></div>
                    </div>
                </template>
                <template v-else>
                    <div :class="{
                            pllPlotItemListContainer:true, 
                            plotLibraryListItemPlotItemBorder:cIndex%2===1,
                            plotLibraryListItemPlotItemSelect:cItem.id === selectInfo.id
                        }"
                        v-for="(cItem,cIndex) in item.children"
                        :key="cIndex"
                        @click="plotLibraryListItemPlotItemClick(cItem,cIndex,item.type)"
                        @contextmenu.prevent="itemContextmenu($event,cItem,cIndex,item.type)" 
                        @mousedown="itemMouseDown(item,cItem,cIndex)"
                        @mousemove="itemMouseMove(item,cItem,cIndex)"
                    >
                        <div class="pllItemPlotListItem" :style="`padding:${isPointPlot(cItem)?6:6}px;`" v-html="filterHtml(cItem.html)"></div>
                        <div class="pllItemPlotListItemName">{{cItem.name}}</div>
                        <div class="plotLibraryListItemPlotItemSelectBorder" v-if="cItem.id === selectInfo.id"></div>
                    </div>
                </template>
               
            </div>
            <div v-else class="plotLibraryListItemPlotListNbsp"></div>
        </div>
        <qtContextMenu
            ref="qtContextMenu"
            :contextMenuList="contextMenuList"
            contextMenuType="contextMenuType"
            :contextMenuTypeConfig="['common','other']"
            @contextMenuItemClick="contextMenuItemClick"
        />
    </div>
</template>

<script>
import pluginsManager from '@p/js/manager'
import svgConfig from '@p/svgConfig'
import { localStorageSetItem, localStorageGetItem, escape2Html } from '@p/utils'
import { plotSel ,treeSel } from '@p/http/qtPlotLibrary'

export default {
    props:['lsConfig','http','baseUrl','searchList','searching','layout','form'],
    data(){
        return {
            // 最近使用标号列表
            recentPlot:{ name:'最近使用', type:'recent' },
            commonPlot:{ name:'常用标号', type:'common' },
            svgConfig,
            selectInfo:{},
            plotLibraryList:[],
            contextmenuOffClickFlag:true,
            treeData:[],
            contextMenuList: [
                [
                    { name: "移除" },
                    { type: "Dashline" },
                    { name: "清空所有" },
                ],
                [
                    { name: "加入常用标号" },
                    { name: "打开所在分类" },
                ],
             
            ],
        }
    },
    async created(){
        this.PLD = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: 'plotLibraryDraw'
        })
        this.PLD.on("plotLibraryDrawCommonPlotChange",e=>{this.commonPlot = e})

        if(this.form === 'qtBarWrapper'){
            this.PLD.refreshCommonPlotList()//todo await
            // this.$forceUpdate()
        }else{
            treeSel(this.http,this.baseUrl).then((res)=>{
                this.treeData = res.data.result
                this.refreshPlotLibraryList()
            })
        }
    },
    watch: {
        plotLibraryList: {
            handler(newVal, oldVal) {
                this.traverseTree(this.treeData, 0, []);
            },
            deep: true
        }
    },
    methods:{
        filterHtml(htmlStr){
            if(htmlStr.includes('&')){
                return escape2Html(htmlStr)
            }else{
                return htmlStr
            }
        },
        isPointPlot(item) {
            return !item.drawType || !item.styles ||
            item.drawType === 'symbol' || item.drawType === 'point' ||
            item.drawType === 'marker'
        },
        refreshPlotLibraryList(){
            this.plotLibraryList = localStorageGetItem(this.lsConfig.plotList)
            this.traverseTree(this.treeData, 0, []);
            // if (this.plotLibraryList.length<1){
            //   const item = {name:"通用标号",id:500};
            //   localStorageSetItem(this.lsConfig.plotList,[item]);
            //   this.plotLibraryList = this.plotLibraryList.filter(v=>v.id !== item.id);
            //   this.plotLibraryList.unshift(item);
            //   this.plotLibraryListItemClick(item);
            // }else if (this.plotLibraryList.length===1){
            //   if (this.plotLibraryList[0].id===500){
            //     this.plotLibraryListItemClick(this.plotLibraryList[0]);
            //   }
            // }
        },
        traverseTree(tree, childrenIndex, path) {
            let num = null;
            for (let i = 0; i < tree.length; i++) {
                if (tree[i].children) {
                    num = i;
                    // 递归遍历子节点
                    this.traverseTree(tree[i].children, childrenIndex++, [...path, i]);
                }
                // 检查当前项的 id 是否在 plotLibraryList 中存在
                const foundItem = this.plotLibraryList.find(plot => plot.id === tree[i].id);
                if (foundItem) {
                    foundItem.parent = this.treeData[path[0]].name
                }
            }
        },
        //排序
        itemMouseDown(item,cItem,cIndex){
            if(item.type!=='common') return
            this.isDragging = true;
            this.PLD.U.mouseDown(e=>{},()=>{ this.itemMouseUp(cItem,cIndex) })
        },
        itemMouseMove(item,cItem,cIndex){
            this.dragTargetIndex=undefined;
            if(item.type!=='common') return
            this.dragTargetIndex = cIndex
        },
        async itemMouseUp(cItem,cIndex){
            this.isDragging=false;
            if(cItem.code && this.dragTargetIndex !==undefined && this.dragTargetIndex !==cIndex){
                this.PLD.commonPlotDragSort(cIndex,this.dragTargetIndex)
            }
            // this.$forceUpdate()
        },
        // 添加最近使用标号
        recentPlotAdd(item){
            let recentPlotList = localStorageGetItem(this.lsConfig.recentPlot)
            recentPlotList = recentPlotList.filter(v=>v.id !== item.id)
            recentPlotList.unshift(item)
            if(recentPlotList.length >= 15)recentPlotList.length = 15
            localStorageSetItem(this.lsConfig.recentPlot,recentPlotList)
            if(this.recentPlot.children && this.recentPlot.children.length)this.refreshRecentPlotList()
        },
        // 添加常用标号
        async commonPlotAdd(item){
            if(this.commonPlot.children.find(plot=>plot.code === item.code)){
                this.$message.warning("常用标号含有此标号，不能重复添加!")
                return
            }
            this.PLD.commonPlotAdd(item)
            // this.$forceUpdate()
        },
        // 删除常用标号
        async commonPlotDelete(item,index){
            this.PLD.commonPlotDelete(item,index)
            // this.$forceUpdate()
        },
        // 清空所有常用标号
        commonPlotDeleteAll(){
            this.$confirm(`您确定清空所有常用标号吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(async() => {
                this.PLD.commonPlotDeleteAll()
                this.$refs.qtContextMenu.closeMenu()
                // this.$forceUpdate()
            })
        },
        // 刷新最近使用标号列表
        refreshRecentPlotList(){
            this.recentPlot.children = localStorageGetItem(this.lsConfig.recentPlot)
        },
        async plotLibraryListItemPlotItemClick(cItem,cIndex,type){
            // 自动激活图层功能
            // 功能修改，请勿删除！！！
            // if(!qtPluginsManager.refs.qtPlotManageTree.activateThematicMapId){
            //     let treeItem= qtPluginsManager.refs.qtPlotManageTree.treeData.find(item=>item.type===2000)
            //     if(treeItem&&treeItem.children.length){
            //         await qtPluginsManager.refs.qtPlotManageTree.activateThematicMap(treeItem.children[0].id) 
            //     }
            // }
            if(this.PLD.DATAPASSAGE('plotManage','activateThematicMapId')){
                this.selectInfo = cItem
                if(!['common','recent'].includes(type))this.recentPlotAdd(cItem)
                this.drawPlot(cItem) 
            }else{
                this.$message.warning("请先激活标绘图!")
            }
        },
        itemContextmenu(e,cItem,cIndex,type){
             if(type==='common'){
                cItem.contextMenuType="common"
                this.$refs.qtContextMenu.itemContextmenu(e, cItem, cIndex);
            }else if(type==='recent'){
            }else{
                cItem.contextMenuType="other"
                this.$refs.qtContextMenu.itemContextmenu(e, cItem, cIndex);
            }
            
        },
        contextMenuItemClick(item,contextMenu){
            switch(item.name){
                case "加入常用标号":
                    this.commonPlotAdd(contextMenu.item)
                    break
                case "移除":
                    this.commonPlotDelete(contextMenu.item,contextMenu.index)
                    break
                case "清空所有":
                    this.commonPlotDeleteAll()
                    break
                case "打开所在分类":
                    this.openInClass(contextMenu.item)
                    break
            }
        },
        drawPlot(plotInfo){
            // 标号编码
            const verCode = plotInfo.ver + ":" + plotInfo.code

            // 标号样式配置
            const plotData = mapSDK.getDataFromPlotDict(verCode)
            // 使用动态绘制interaction替代原来的QTDrawPlotInteraction
            let QTDynamicDrawInteractionObj = new QTMap.QTDynamicDrawInteraction(window.mapSDK, verCode, plotData, (()=>{
                // 右键取消
                this.selectInfo = {}
                // 绘制动作结束后，自动切换到编辑/选择interaction
                window.mapSDK._interactionManager.startInteraction(
                    new QTMap.QTDynamicEditInteraction(window.mapSDK)
                )
            }))
            // QTDynamicDrawInteractionObj.isPreview = false
            // 每次绘制结束
            QTDynamicDrawInteractionObj.createFeatureCallback = (drawPlotObj=>{
                if(!this.$parent.qtPlotLibraryEvent) return
                this.$parent.qtPlotLibraryEvent('drawPlotEnd',plotData)
            })
            window.mapSDK._interactionManager.startInteraction(
                QTDynamicDrawInteractionObj
            )
        },
        async plotLibraryListItemClick(item){
            if(this.searching)return
            if(item.children && item.children.length){
                item.children = []
            }else{
                if(item.type === 'recent'){
                    this.refreshRecentPlotList()
                }else if(item.type === 'common'){
                    this.PLD.refreshCommonPlotList()//todo await
                }else{
                    const res = await plotSel(this.http,this.baseUrl,item.id)
                    const itemChildren = res.data.result.map(v => { return this.PLD.U.parsePlotHtml(v) })
                    item.children = itemChildren
                }
            }
            this.$forceUpdate()
        },
        plotLibraryListItemCloseBtnClick(item,index){
            this.plotLibraryList.splice(index-2,1)
            let plotList = localStorageGetItem(this.lsConfig.plotList)
            plotList = plotList.filter(v=>v.id !== item.id)
            localStorageSetItem(this.lsConfig.plotList,plotList)
        },
        //右键打开所在分类
        openInClass(item){
            if(!this.searching){
                this.$message.warning("当前标号分类已打开")
            }else{
                const foundNode = this.findNodeById(item.pid);
                this.$parent.$refs.plotLibraryHoverMenu.plotLibraryrowClick(foundNode)
            }
            
        },
        findNodeById(pid,nodes = this.treeData) {
            for (const node of nodes) {
                if (node.id === pid) {
                    return node;
                }
                if (Array.isArray(node.children)) {
                    const foundNode = this.findNodeById(pid, node.children);
                    if (foundNode) {
                        return foundNode;
                    }
                }
            }
            return null; // 如果没有找到，则返回null
        }
    }
}
</script>

<style lang="scss" scoped>
.plotLibraryList{
    .plotLibraryListItem{
        box-sizing: border-box;
        .plotLibraryListItemRow{
            background: #f3f3f3;
            box-sizing: border-box;
            padding: 0 10px 0 20px;
            height: 30px;
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            cursor: pointer;
            user-select: none;
            .plotLibraryListItemCloseBtn{
                width: 20px;
                height: 20px;
            }
            .plotLibraryListItemName{
                display: flex;
                align-items: center;
                .plotLibraryListItemCname{
                    flex: 1;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
            }
            .plotLibraryListItemPname{
                margin-right: 5px;
                font-size: 16px;
                font-weight: 600;
            }
        }
        .plotLibraryListItemPlotList{
            border-top: 1px solid #808080;
            display: flex;
            flex-wrap: wrap;
            .plotLibraryListItemPlotItemContainer{
                width: calc(100% / 5);
                box-sizing: border-box;
                height: 70px;
                border-right: 1px solid #808080;
                border-bottom: 1px solid #808080;
                cursor: pointer;
                user-select: none;
                position: relative;
                background: #ffffff;
                ::v-deep div {
                    width: 100%;
                    height: 100%;
                    svg {
                        width: 100%;
                        height: 100%;
                    }
                }
                
            }
            .plotLibraryListItemPlotItemSelectBorder{
                    position: absolute;
                    left: 0px;
                    top: 0px;
                    box-sizing: border-box;
                    width: calc(100% + 2px);
                    height: calc(100% + 2px);
                    border: 2px solid red;
                    box-shadow:none;
            }
            .plotLibraryListItemPlotItemBorder{
                border-right: 0px;
            }
            .plotLibraryListItemPlotItemSelect{
                background:#ffffcc;
            }
            .pllPlotItemListContainer{
                width: 50%;
                box-sizing: border-box;
                height: 70px;
                border-right: 1px solid #808080;
                border-bottom: 1px solid #808080;
                cursor: pointer;
                user-select: none;
                position: relative;
                display: flex;
                .pllItemPlotListItem{
                    width: 70px;
                    box-sizing: border-box;
                    border-right: 1px solid #808080;
                    ::v-deep div {
                        width: 100%;
                        height: 100%;
                        svg {
                            width: 100%;
                            height: 100%;
                        }
                    }
                }
                .pllItemPlotListItemName{
                    flex: 1;
                    display: flex;
                    align-items: center;
                    padding-left: 4px;
                }
            }
        }
        .plotLibraryListScrollItemPlotList{
            max-height: 210px;
            overflow-y: auto;
        }
        .plotLibraryListItemPlotListNbsp{
            height: 4px;
        }
    }
}
</style>

