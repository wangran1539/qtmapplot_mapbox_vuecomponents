<template>
    <div class="qtRegionalThemesListWrapper">
        <span class="qtRegionalThemesListHeader">专题列表</span>
        <div class="qtRegionalThemesListBtn" @click="newThemesClick" style="margin: 10px 0 0 20px;">
            新建专题
        </div>
        <!-- :isXScroll="true" -->
        <qtFlexScrollContainer class="qtRegionalThemesListContainer"   >
            <regionalThemesTree 
                v-model="themesList"
                ref="regionalThemesTree"
                :treeConfig="treeConfig"
                @itemContextmenu="itemContextmenu"
                @itemDbclickmenu="itemDbclickmenu"
                @selectNodeChange="selectNodeChange"
                @childSelectChange="treeSelectChange"
                :selectNodeIndex="selectNodeIndex"/>
            <qtContextMenu
                ref="qtContextMenu"
                :contextMenuList="contextMenuList"
                :contextMenuTypeConfig="contextMenuTypeConfig"
                @contextMenuItemClick="contextMenuItemClick"
            />
        </qtFlexScrollContainer>
        <div class="qtRegionalThemesListBtn" style="margin: 10px auto 0 auto;">导入统计图表</div>
    </div>
</template>
<script>
import { getRegionalThemesListWithClass, deleteRegionalThemes, deleteRegionalThemesClassify, getScenarioRelationRegionalThemeList, addRegionalThemeToScenario, deleteRegionalThemefromScenario} from '@p/http/qtRegionalThemes'
import regionalThemesTree from"./components/regionalThemesTree.vue"
import pluginsManager from '@p/js/manager'

export default {
    props:["http","baseUrl","themesLevelClassifyList"],
    components:{
        regionalThemesTree
    },
    data(){
        return{
            themesList:[],
            treeConfig:[undefined,{checkbox:true}],
            selectNodeIndex:[],
            contextMenuList: [
                [
                    { name: "删除" }
                ],
                [
                    // { name: "修改名称" },
                    { name: "编辑" },
                    // { name: "导出" },
                    { name: "删除" },
                ],
            ],
            contextMenuTypeConfig:["classify","regionalTheme"]
        }
    },
    created(){
        this.refreshThemesList()  
        this.RT = pluginsManager.addClass({ 
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'regionalTheme'
        })
        // this.rtManager.initZoomendEvent()
    },
    methods:{
        
        newThemesClick(){
            this.$parent.openDialog('addRegionalThemes',{})
        },
        // 刷新专题列表
        refreshThemesList(){
            let that = this;
            let scenarioId=qtPluginsManager.QP.DATAPASSAGE("plotManage","scenesInfo").id
            getRegionalThemesListWithClass(this.http,this.baseUrl).then(res=>{  
                this.themesList = res.data.data ? res.data.data : [];
                if(scenarioId){
                    refreshThemesListSelectStatus()
                }else{
                    let interval = setInterval(() => {
                        scenarioId=qtPluginsManager.QP.DATAPASSAGE("plotManage","scenesInfo").id
                        if (scenarioId) {
                            clearInterval(interval)
                            refreshThemesListSelectStatus()
                        }
                    }, 400)
                } 
            })
            function refreshThemesListSelectStatus(){
                getScenarioRelationRegionalThemeList(that.http,that.baseUrl,scenarioId).then(res1=>{
                    let relationList = res1.data.result?res1.data.result:[];
                    that.themesList.forEach((item)=>{
                        item.children=item.children.map(ite=>{
                            if(relationList.find(it=>it.regionalId===ite.id)){
                                ite.select=true
                            }
                            return ite
                        })         
                    })
                })
            }
        },
        //行动列表右键菜单
        itemContextmenu(e, item, index) {
            if(index.length===1){
                item.type="classify"
            }else if(index.length===2){
                item.type="regionalTheme"
            }
            this.$refs.qtContextMenu.itemContextmenu(e, item, index);
        },
        contextMenuItemClick(item,contextMenu,e){
            switch(item.name){
                case "编辑":
                    this.$parent.openEditing(contextMenu.item);
                    break;
                case "删除":
                    if(contextMenu.item.type==="regionalTheme"){
                        this.deleteRegionalThemes(contextMenu.item.id,contextMenu.index)
                    }else if(contextMenu.item.type==="classify"){
                        this.deleteRegionalThemesClassify(contextMenu.item.id,contextMenu.index)
                    }
                    break;
            }
        },
        //删除专题
        deleteRegionalThemes(id,index){
            if(!id)return
            deleteRegionalThemes(this.http,this.baseUrl,id).then(res=>{
                if(res.data.code===200){
                    this.$message.success("删除成功")
                    this.themesList[index[0]].children.splice(index[1],1)
                }
            })
        },
        //删除专题分类
        deleteRegionalThemesClassify(id,index){
            if(!id)return
            deleteRegionalThemesClassify(this.http,this.baseUrl,id).then(res=>{
                if(res.data.code===200){
                    this.$message.success("删除成功")
                    this.themesList.splice(index[0],1)
                }
            })
        },
        itemDbclickmenu(){

        },
        selectNodeChange(index, item) {
            this.selectNodeIndex = [];
            this.selectNodeIndex.push(index);
        },
        //添加或删除区域专题到场景
        async addOrRemoveRegionalThemeToScenario(regionalId,isAdd){//isAdd true 添加 false 删除
            let scenarioId=qtPluginsManager.QP.DATAPASSAGE("plotManage","scenesInfo").id
            if(!regionalId || !scenarioId) return
            let res =  await getScenarioRelationRegionalThemeList(this.http,this.baseUrl,scenarioId)
            let relationList = res.data.result?res.data.result:[];
            let relationItem = relationList.find(item=>item.regionalId===regionalId)
            if(isAdd && !relationItem){//添加
                addRegionalThemeToScenario(this.http,this.baseUrl,{regionalId:regionalId,scenarioId:scenarioId}).then(async(res1)=>{
                    qtPluginsManager.QP.METHODPASSAGE("plotManage:PMT","refreshOtherTreeData")
                    qtPluginsManager.QP.METHODPASSAGE("plotManage","changeTreeNodeShowIds",[res1.data.result.id])
                })
            }else if(!isAdd && relationItem){//删除
                await deleteRegionalThemefromScenario(this.http,this.baseUrl,{id:relationItem.id})
                qtPluginsManager.QP.METHODPASSAGE("plotManage:PMT","refreshOtherTreeData")
            }
          
        },

        async treeSelectChange(index,flag,item){
            this.addOrRemoveRegionalThemeToScenario(item.id,flag)
            if(flag){
               this.addRegionalThemeToMap(item.id)
            }else{
               this.removeRegionalThemeFromMap(item.id)
            }
        },

        async addRegionalThemeToMap(id,echartsData){
            if(!echartsData){
                echartsData= await this.$parent.$refs.qtRegionalThemesEditing.refreshThemesData(id)
            }
            //层级样式数据处理
            if(echartsData.layStyleMap){
                echartsData.layStyleMapClone=[]
                for(let key in echartsData.layStyleMap){
                    const findItem = this.themesLevelClassifyList.find(item=>item.id===key)
                    if(findItem){
                        let viewItem=JSON.parse(JSON.stringify(findItem)) 
                        viewItem.levelObj=echartsData.layStyleMap[key]
                        echartsData.layStyleMapClone.push(viewItem)
                    }
                }
            }
            if(!echartsData.regionalTableManageVO.list) return
            let areaColorData=echartsData.areaColorVO;
            let styleConfig=echartsData.regionalTopicStyle;
            let filedRelation=echartsData.regionalTableManageVO.filedRelation;
            let chartConfigData=echartsData.dataFieldsVO;
            let resList = []
            echartsData.regionalTableManageVO.list.forEach((item,index)=>{
                if(item.selected){
                    //处理区域数据
                    if(areaColorData){
                        if(styleConfig.areaColorType){
                            if(areaColorData.dataFields&&areaColorData.dataFields.length&&areaColorData.areaColorTypeNumberList&&areaColorData.areaColorTypeNumberList.length){
                                let value=Number(item[areaColorData.dataFields[0]])
                                let colorItem= areaColorData.areaColorTypeNumberList.find(item=>item.minValue<=value&&value<item.maxValue)
                                item.color=colorItem&&colorItem.color;
                                item.transparency=colorItem&&colorItem.transparency;
                            }
                        }else{
                            if(areaColorData.areaColorTypeList&&areaColorData.areaColorTypeList.length&&areaColorData.dataFields&&areaColorData.dataFields.length){
                                let colorItem= areaColorData.areaColorTypeList.find(ite=>ite.name===item[areaColorData.dataFields[0]])
                                item.color=colorItem&&colorItem.color;
                                item.transparency=colorItem&&colorItem.transparency;
                            }
                        }
                    }
                    //处理图表数据、颜色
                    let staticsChartData=[]
                    let colorList=[]
                    for(let key in item){
                        if(echartsData.dataFieldsVO&&echartsData.dataFieldsVO.dataFields.includes(key)){
                            //图表数据
                            let dataFieldItem=filedRelation.find(ite=>ite.filedName===key);
                            staticsChartData.push({
                                label:dataFieldItem.filedAlias,
                                value:item[key]
                            })
                            //图表颜色
                            if(styleConfig.chartColorType){
                                let value=Number(item[key])
                                let colorItem= chartConfigData.colorStyleNumberItemList.find(ite=>ite.minValue<=value&&value<ite.maxValue)
                                if(colorItem) colorList.push(colorItem.color)
                            }else{
                                let colorItem=chartConfigData.colorStyleItemList.find(ite=>ite.dataField===key);
                                if(colorItem) colorList.push(colorItem.color)
                            }
                        }
                    }
                    //处理图表详情数据
                    echartsData.dataFieldsVOList.forEach(ite=>{
                        let staticsDetailData=[]
                        let colorList=[]
                        let dataFields=JSON.parse(ite.dataFields)
                        if(dataFields&&dataFields.length){
                            dataFields.forEach(field=>{
                                let dataFieldItem=filedRelation.find(ite=>ite.filedName===field);
                                staticsDetailData.push({
                                    label:dataFieldItem.filedAlias,
                                    value:item[field]
                                })
                                if(styleConfig.chartColorType){
                                    let value=Number(item[field])
                                    let colorItem= chartConfigData.colorStyleNumberItemList.find(it=>it.minValue<=value&&value<it.maxValue)
                                    if(colorItem) colorList.push(colorItem.color)
                                }else{
                                    let colorItem=chartConfigData.colorStyleItemList.find(it=>it.dataField===field);
                                    if(colorItem) colorList.push(colorItem.color)
                                } 
                        })
                        }
                        ite.staticsData=staticsDetailData
                        ite.colorList=colorList
                    })
                    resList.push({
                        areaParam:item,
                        chartParam:{
                            item,
                            regionalTopicStyle:echartsData.regionalTopicStyle,
                            dataFieldsVOList:echartsData.dataFieldsVOList,
                            staticsChartData,
                            layStyleMapClone:echartsData.layStyleMapClone,
                            colorList,
                            nameField:echartsData.regionalTableManageVO.nameField
                        }
                    })
                }
                
            })
            // 处理等级差异
            // 等级差异类型
            const levelDifference = echartsData.regionalTopicStyle.levelDifference
            // 等级差异分多少份
            const levels = echartsData.regionalTopicStyle.levels
            // 每份等级差异相差的大小（px）
            const degreeDifference = echartsData.regionalTopicStyle.degreeDifference
            const isDegreeDifference = echartsData.regionalTopicStyle.selectedLevelDifference

            resList.forEach(item=>{
                let itemNum = 0
                if(levelDifference === '总和'){
                    let itemTotal = 0
                    item.chartParam.staticsChartData.forEach(v=>{
                        itemTotal += +v.value
                    })
                    itemNum = itemTotal
                    item.chartParam.itemTotal = itemNum
                }
            })

            // 情况A：diffType为0时 非加即减；情况B：为1时最中间的区间无需参加加减
            // 当levels<=1时无需处理
            const diffType = levels%2
            let list=  resList.reduce((pre,cur)=>{
                pre.push(cur.chartParam.itemTotal)
                return pre
            },[])
            let max=Math.max(...list)
            let min=Math.min(...list)
            let alldis=max-min
            let dis=alldis/levels
            resList.forEach(item=>{
                let diffPx = 0
                if(levels >= 2 && isDegreeDifference){
                    let itemPosition = Math.ceil((item.chartParam.itemTotal-min)/dis)
                    if(itemPosition===0)itemPosition=itemPosition+1
                    if(diffType === 0){//情况A
                        if(itemPosition > levels/2 ){
                            diffPx = degreeDifference * ( itemPosition - levels/2 )
                        }else{
                            diffPx = degreeDifference * ( itemPosition - levels/2 -1 )
                        }
                    }else{//情况B
                        const midNum = Math.ceil(levels/2)
                        if(midNum !== itemPosition){
                            if(itemPosition > midNum){
                                diffPx = (itemPosition - midNum) * degreeDifference
                            }
                            if(itemPosition < midNum){
                                diffPx = (itemPosition - midNum)  *degreeDifference
                            }
                        }
                    }
                }

                // console.log("addAreaLayer", {item:item.areaParam,nameField:echartsData.regionalTableManageVO.nameField})
                // console.log("addChart", { ...item.chartParam, diffPx })

                this.RT.addAreaLayer({item:item.areaParam,nameField:echartsData.regionalTableManageVO.nameField})
                this.RT.addChart({ ...item.chartParam, diffPx })
            })
           
        },

        async removeRegionalThemeFromMap(id,echartsData){
            if(!echartsData){
                echartsData= await this.$parent.$refs.qtRegionalThemesEditing.refreshThemesData(id)
            }
            if(!echartsData.regionalTableManageVO.list) return
            echartsData.regionalTableManageVO.list.forEach((item)=>{
                this.RT.removeAreaLayerById(item.id)
                this.RT.removeChartPopupById(item.id)
                this.RT.removeChartById(item.id)
            }) 
        }

    }
}
</script>

<style lang="scss" scoped>
.qtRegionalThemesListWrapper{
    width: 100%;
    height: 100%;
    background: #f3f3f3;
    display: flex;
    flex-direction: column;
    .qtRegionalThemesListHeader{
        color: #3074b0;
        font-weight: bold;
        display: flex;
        align-items: center;
    }
    .qtRegionalThemesListBtn{
        height: 30px;
        border: 1px solid #4d4d4d;
        background: #e6e6e6;
        border-radius: 6px;
        line-height: 24px;
        cursor: pointer;
        user-select: none;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 0 20px;
        width: 100px;
    }
    .qtRegionalThemesListContainer{
        margin-top: 10px;
        flex: 1;
        border: 1px solid #737373;
        background: #fff;
        margin-left: 20px;
    }
}
</style>