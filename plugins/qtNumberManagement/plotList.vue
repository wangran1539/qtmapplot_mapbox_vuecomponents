<template>
    <div class="plotLibraryList">
        <div class="plotLibraryListItem" v-for="(item,index) in (searching ? searchList :plotLibraryList)" :key="index">
            <div class="plotLibraryListItemRow" @click="plotLibraryListItemClick(item)">
                {{ item.name }}
                <div class="plotLibraryListItemCloseBtn" @click.stop="plotLibraryListItemCloseBtnClick(item,index)" v-if="(!searching) && item.type !== 'common'" v-html="svgConfig.qtPlotManageDel">

                </div>
            </div>
            <div class="plotLibraryListItemPlotList" v-if="item.children && item.children.length">
                <div :class="{
                        plotLibraryListItemPlotItemContainer:true, 
                        plotLibraryListItemPlotItemBorder:cIndex%5===4,
                        plotLibraryListItemPlotItemSelect:cItem.id === selectInfo.id
                    }"
                    :style="`padding:${isPointPlot(cItem)?20:6}px;`"
                    v-for="(cItem,cIndex) in item.children"
                    :key="cIndex"
                    :title="cItem.name"
                    @click="plotLibraryListItemPlotItemClick(cItem,cIndex,item.type)"
                >
                    <div class="plotLibraryListItemPlotItem" v-html="filterHtml(cItem.html)">
                    </div>
                    <div class="plotLibraryListItemPlotItemSelectBorder" v-if="cItem.id === selectInfo.id">
                    </div>
                </div>
            </div>
            <div v-else class="plotLibraryListItemPlotListNbsp">

            </div>
        </div>
    </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import { localStorageSetItem, localStorageGetItem } from '../utils'
import { plotSel } from '@p/http/qtPlotLibrary'
import { escape2Html } from '../utils'

export default {
    props:['lsConfig','http','baseUrl','searchList','searching'],
    data(){
        return {
            svgConfig,
            selectInfo:{},
            plotLibraryList:[{name:"选择分类标号1234",type:""}],
            contextmenuOffClickFlag:true,
        }
    },
    created(){
        // this.refreshPlotLibraryList()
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
        // refreshPlotLibraryList(){
        //     this.plotLibraryList = localStorageGetItem(this.lsConfig.plotList)
        //     if (this.plotLibraryList.length<1){
        //       const item = {name:"通用标号",id:500};
        //       localStorageSetItem(this.lsConfig.plotList,[item]);
        //       this.plotLibraryList = this.plotLibraryList.filter(v=>v.id !== item.id);
        //       this.plotLibraryList.unshift(item);
        //       this.plotLibraryListItemClick(item);
        //     }else if (this.plotLibraryList.length===1){
        //       if (this.plotLibraryList[0].id===500){
        //         this.plotLibraryListItemClick(this.plotLibraryList[0]);
        //       }
        //     }
        // },
        // 添加常用标号
        commonPlotAdd(item){
            // let commonPlotList = localStorageGetItem(this.lsConfig.commonPlot)
            // commonPlotList = commonPlotList.filter(v=>v.id !== item.id)
            // commonPlotList.unshift(item)
            // if(commonPlotList.length >= 15)commonPlotList.length = 15
            // localStorageSetItem(this.lsConfig.commonPlot,commonPlotList)
            // if(this.commonPlot.children && this.commonPlot.children.length)this.refreshCommonPlotList()
        },
        // 刷新常用标号列表
        // refreshCommonPlotList(){
        //     this.commonPlot.children = localStorageGetItem(this.lsConfig.commonPlot)
        // },
       async plotLibraryListItemPlotItemClick(cItem,cIndex,type){
            if(!qtPluginsManager.QP.DATAPASSAGE('plotManage','activateThematicMapId')){
                let treeItem= qtPluginsManager.QP.DATAPASSAGE('plotManage','treeData').find(item=>item.type===2000)
                if(treeItem&&treeItem.children.length){
                    qtPluginsManager.QP.METHODPASSAGE('plotManage','changeActivateThematicMapId',treeItem.children[0].id) 
                }
            }
            if(qtPluginsManager.QP.DATAPASSAGE('plotManage','activateThematicMapId')){
                this.selectInfo = cItem
                if(type !== 'common')this.commonPlotAdd(cItem)
                this.drawPlot(cItem) 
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
            // 每次绘制结束
            QTDynamicDrawInteractionObj.createFeatureCallback = (drawPlotObj=>{
                this.$parent.qtPlotLibraryEvent('drawPlotEnd',plotData)
            })
            window.mapSDK._interactionManager.startInteraction(
                QTDynamicDrawInteractionObj
            )
        },
        async plotLibraryListItemClick(item){
            // if(this.searching)return
            // if(item.children && item.children.length){
            //     item.children = []
            // }else{
            //     if(item.type === 'common'){
            //         this.refreshCommonPlotList()
            //     }else{
            //         const res = await plotSel(this.http,this.baseUrl,item.id)
            //         const itemChildren = this.eachSearchRes(res.data.result)
            //         item.children = itemChildren
            //         console.log(itemChildren,'itemChildren');
            //     }
            // }
            this.$forceUpdate()
        },
        eachSearchRes(list){
            return list.map(v=>{
                let html = v.html.replace(/<color>/g, "red").replace(new RegExp("{text}", 'g'), "").replace(/<text-fill>/g, "#000000").replace(/<inner-lining-color>/g, "#00000000").replace(/<outer-lining-color>/g, "#00000000")
                var reg = new RegExp("(?<=stroke-width:).*?(?=<stroke-width>)", "g")
                var swArr = html.match(reg)
                if (swArr && swArr.length) {
                for (var i = 0; i < swArr.length; i++) {
                    var sw = swArr[i].replace("*", "")
                    html = html.replace(sw + "*<stroke-width>", Number(sw) * 1);
                }
                }
                return {
                    ...v,
                    html:html
                }
            })
        },
        plotLibraryListItemCloseBtnClick(item,index){
            // this.plotLibraryList.splice(index-1,1)
            // let plotList = localStorageGetItem(this.lsConfig.plotList)
            // plotList = plotList.filter(v=>v.id !== item.id)
            // localStorageSetItem(this.lsConfig.plotList,plotList)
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
                ::v-deep div {
                    width: 100%;
                    height: 100%;
                    svg {
                        width: 100%;
                        height: 100%;
                    }
                }
                .plotLibraryListItemPlotItemSelectBorder{
                    position: absolute;
                    left: -1px;
                    top: -1px;
                    width: calc(100% - 2px);
                    height: calc(100% - 2px);
                    border: 2px solid red;
                    box-shadow:none;
                }
            }
            .plotLibraryListItemPlotItemBorder{
                border-right: 0px;
            }
            .plotLibraryListItemPlotItemSelect{
                background:#ffffcc;
            }
        }
        .plotLibraryListItemPlotListNbsp{
            height: 4px;
        }
    }
}
</style>

