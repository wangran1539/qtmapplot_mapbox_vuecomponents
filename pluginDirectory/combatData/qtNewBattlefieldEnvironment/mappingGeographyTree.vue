<template>
    <div class="mappingGeographyTreeWrapper">
        <div class="mappingGeographyTreeContainer scrollbar">
           <div class="mappingGeographyTreeItem">
                <qtDragTree 
                    ref="qtDragTree"
                    :treeData="treeData" 
                    :isDrag="false" 
                    :isCheck="true"
                    :expandIds="treeParam.expandIds"
                    :checkIds="treeParam.checkIds"
                    :activeImteId="activeImteId"
                    :CD="CD"
                    form="mappingGeography"
                    parentKey="parent_id"
                    @treeEvent="treeEvent"
                    v-slot:default="slotProps"
                >
                    <div class="mappingGeographyTreeItemContent" @click="getChildrenData(slotProps.item)" :class="{title: slotProps.item.pid === ''}">
                        {{ slotProps.item.name }}
                    </div>
                </qtDragTree>
            </div>
        </div>
         <qtContextMenu
            ref="qtContextMenu"
            :contextMenuList="contextMenuList"
            @contextMenuItemClick="contextMenuItemClick"
        />
    </div>
</template>

<script>

export default {
    name: "mappingGeographyTree",
    props: ["http", "baseUrl",'CD','PA'],
    data() {
        return { 
            treeData:[],
            treeParam:{
                expandIds:[],
                checkIds:[]
            },
            treeIndex:0,
            contextMenuList:[[
                // { name: "聚合等级设定" },
                // { name: "一级" },
                // { name: "二级" },
                // { name: "三级" },
                // { name: "四级" },
                // { type: "Dashline" },
                { name: "样式编辑" },
            ]],
            clickItem:null,
            activeImteId:null,
        };
    },
    created(){
        this.CD.on('getMappingGeographyData',e =>{
            this.treeData = e
        })
        // 事件是纯推送无重放，emit 早于本组件创建时会永久丢失，这里主动同步一次当前状态
        if(this.CD.mappingGeographyTreeData && this.CD.mappingGeographyTreeData.length){
            this.treeData = this.CD.mappingGeographyTreeData
        }
        this.CD.on('getTreeChildrenData',e =>{
            this.treeData = e
            setTimeout(() => {
                this.treeParam.expandIds.push(this.clickItem.id)
            });
        })
        this.CD.on('getCheckIdList',e =>{
            this.treeParam.checkIds = []
            e.forEach(item =>{
                this.treeParam.checkIds.push(item)
            })
        })
        if(this.CD.checkIdList && this.CD.checkIdList.length){
            this.treeParam.checkIds = [...this.CD.checkIdList]
        }
    },
    methods: {
        async treeEvent({ type, val }){
            switch (type) {
                case 'expandBtnClick':
                    this.treeParam.expandIds = val.ids
                    break;
                case 'checkClick':
                    await this.getChildrenData(val.item)
                    this.treeParam.checkIds = val.ids
                    this.changeMapStyle(val)
                    break;
                case 'itemContextmenu':
                    this.itemContextmenu(val)
                    break;
                default:
                    break;
            }
        },
        //鼠标右键点击打开菜单
        itemContextmenu(val) {
            this.$refs.qtContextMenu.itemContextmenu(val.e, val.item, val.index);
        },
        contextMenuItemClick(item, contextMenu, e) {
            switch (item.name) {
                case "一级":
               
                break;
                case "二级":
                
                break;
                case "三级":
                
                break;
                case "四级":
                
                break;
                case "样式编辑":
                    this.openPlotPopup(contextMenu.item)
                break;
            }
        },
        async getChildrenData(item){
            this.clickItem = item
            this.activeImteId = item.id 
            await this.CD.getChildrenData(item)
        },
        //勾选上图map样式
        changeMapStyle(val){
            const processElement = (element) => {
                if (element.style) {
                    const style = JSON.parse(element.style);
                    this.CD.changeMapStyle(val, element, style[0]);
                }
                if (element.children && element.children.length > 0) {
                    element.children.forEach(processElement);
                }
            };
            if (val.item.children && val.item.children.length > 0) {
                val.item.children.forEach(processElement);
            } else if (val.item.style) {
                const style = JSON.parse(val.item.style);
                this.CD.changeMapStyle(val, val.item, style[0]);
            }
            let nodes = []
            this.CD.U.eachTreeData({ tree: [val.item], callback: itemCB })
            function itemCB(item){
                nodes.push({ bind_id: item.id, pid:item.pid })
            }
            if (val.checkType === 'add') {
                val.parentList.forEach(itemCB)
                this.treeParam.checkIds.push(...nodes.map(v=>v.bind_id))
                this.CD.JU.scene.bindNodesToScene(nodes,'surveyingGeography')
            } else {
                this.CD.JU.scene.unBindNodesToScene(nodes,'surveyingGeography')
            }
        },
        //打开控制面板
        openPlotPopup(item){
            if(!item.panel){
                this.$message.warning("该节点样式不可编辑")
                return
            }
            this.clickItem = item
            this.activeImteId = item.id
            const uiConfig = JSON.parse(item.panel)
            this.PA.getModelValue(uiConfig,JSON.parse(item.style)[0],item)
        },
    },
}
</script>

<style lang="scss" scoped>
.mappingGeographyTreeWrapper{
    height: 100%;
    .mappingGeographyTreeContainer{
        height: 90%;
        margin-top: 10px;
        flex: 1;
        background: #fff;
        border: 1px solid #808080;
        box-sizing: border-box;
        overflow-y: auto;
        padding-top: 10px;
        .mappingGeographyTreeItem{
            cursor: pointer;
        }
        .title{
            font-weight: 600;
        }

    }
}

</style>