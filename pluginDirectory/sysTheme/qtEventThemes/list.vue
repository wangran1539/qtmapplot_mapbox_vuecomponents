<template>
    <div class="qtEventThemesListWrapper">
        <span class="qtEventThemesListHeader">专题列表</span>
        <!-- <div class="qtEventThemesListBtn" @click="newThemesClick" style="margin: 10px 0 0 20px;">
            新建事件专题
        </div> -->
        <!-- :isXScroll="true" -->
        <qtFlexScrollContainer class="qtEventThemesListContainer"   >
            <eventThemesTree 
                v-model="themesList"
                ref="eventThemesTree"
                :baseUrl="baseUrl"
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
        <!-- <div class="qtEventThemesListBtn" style="margin: 10px auto 0 auto;">导入统计图表</div> -->
    </div>
</template>
<script>
import {getEventClassifyList,getEventAndScenarioReflect} from '@p/http/qtEventThemes'
import eventThemesTree from"./components/eventThemesTree.vue"
export default {
    props:["http","baseUrl"],
    components:{
        eventThemesTree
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
            contextMenuTypeConfig:["classify","eventTheme"]
        }
    },
    created(){
        this.refreshThemesList()  
    },
    methods:{
        
        newThemesClick(){
            // this.$parent.openDialog('addEventThemes',{})
        },
        // 刷新专题列表
        refreshThemesList(){
            getEventClassifyList(this.http,this.baseUrl).then(res=>{
                if(res.data.code===200){
                    this.themesList = res.data.result?res.data.result:[];
                    getEventAndScenarioReflect(this.http,this.baseUrl).then(res=>{
                        if(res.data.result&&res.data.result.length){
                            const scenarioId = qtPluginsManager.QP.DATAPASSAGE("plotManage","scenesInfo").id
                            res.data.result = res.data.result.filter(item=>item.scenarioId===scenarioId)
                            qtPluginsManager.QP.U.eachTreeData({ tree:this.themesList, callback:((v,i)=>{
                               if(res.data.result.find(item=>item.eventTopicId === v.id ))v.select=true
                            })})
                        }
                    })
                }
            })
            // this.themesList=[
            //     {
            //         "createTime": "2024-03-29 14:02:32",
            //         "updateTime": "2024-03-29 14:02:32",
            //         "id": "7ae0b4d96d5bb9b79f1c9fb4efb22d97",
            //         "name": "战争",
            //         "children": [
            //             {
            //                 "createTime": "2024-03-29 14:02:32",
            //                 "updateTime": "2024-04-22 16:26:26",
            //                 "id": "a513ab88b5ebf9c4275268e3e238f46c",
            //                 "name": "俄乌战争",
            //                 "describes": "俄乌战争",
            //                 "regionId": "e671a757fc2a5d79eec3f4cf36c81854",
            //                 "classifyId": "7ae0b4d96d5bb9b79f1c9fb4efb22d97"
            //             }
            //         ]
            //     }
            // ]
        },
        //行动列表右键菜单
        itemContextmenu(e, item, index) {
            // if(index.length===1){
            //     item.type="classify"
            // }else if(index.length===2){
            //     item.type="eventTheme"
            // }
            // this.$refs.qtContextMenu.itemContextmenu(e, item, index);
        },
        contextMenuItemClick(item,contextMenu,e){
            switch(item.name){
                // case "编辑":
                //     this.$parent.openEditing(contextMenu.item);
                //     break;
                // case "删除":
                //     if(contextMenu.item.type==="eventTheme"){
                //         this.deleteEventThemes(contextMenu.item.id,contextMenu.index)
                //     }else if(contextMenu.item.type==="classify"){
                //         this.deleteEventThemesClassify(contextMenu.item.id,contextMenu.index)
                //     }
                //     break;
            }
        },
        //删除专题
        deleteEventThemes(id,index){
            // if(!id)return
            // deleteEventThemes(this.http,this.baseUrl,id).then(res=>{
            //     if(res.data.code===200){
            //         this.$message.success("删除成功")
            //         this.themesList[index[0]].children.splice(index[1],1)
            //     }
            // })
        },
        //删除专题分类
        deleteEventThemesClassify(id,index){
            // if(!id)return
            // deleteEventThemesClassify(this.http,this.baseUrl,id).then(res=>{
            //     if(res.data.code===200){
            //         this.$message.success("删除成功")
            //         this.themesList.splice(index[0],1)
            //     }
            // })
        },
        itemDbclickmenu(){

        },
        selectNodeChange(index, item) {
            this.selectNodeIndex = [];
            this.selectNodeIndex.push(index);
        },
        async treeSelectChange(index,flag,item){
            this.$emit("childSelectChange",item,flag)
        }

    }
}
</script>

<style lang="scss" scoped>
.qtEventThemesListWrapper{
    width: 100%;
    height: 100%;
    background: #f3f3f3;
    display: flex;
    flex-direction: column;
    .qtEventThemesListHeader{
        color: #3074b0;
        font-weight: bold;
        display: flex;
        align-items: center;
    }
    .qtEventThemesListBtn{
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
    .qtEventThemesListContainer{
        margin-top: 10px;
        flex: 1;
        border: 1px solid #737373;
        background: #fff;
        margin-left: 20px;
    }
}
</style>