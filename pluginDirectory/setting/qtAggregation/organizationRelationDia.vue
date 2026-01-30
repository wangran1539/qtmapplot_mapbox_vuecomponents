<template>
    <qtDialogWrapper class="qtAggregationORDialog"  :dialogTitle="title" :isShowClose="true" @close="close">
        <div class="qtAggregationORDContainer">
            <div class="qtAggregationORBox">
                <div class="qtAggregationORDTitle">
                    <div class="qtAggregationORDItem" 
                        :class="{acviveItem:active===item}"  
                        v-for="(item,index) in titleList" 
                        :key="index" 
                        @click="changeTitle(item)">
                        {{item}}
                    </div>
                </div>
                <!-- 组织关系查看的树结构 -->
                <div class="qtAggregationORDTree" v-show="active === '组织关系'" >
                    <qtAggregationTree
                        v-model="AE.treeData['组织关系'][0].children[1].children"
                        form="organization"
                        :treeChildrenIndex="treeChildrenIndex +1"
                        :selectNodeIndex="selectNodeIndex"
                        @selectNodeChange="selectNodeChange"
                    />
                </div>
                <!-- 编队关系单目标列表部分 -->
                <organizationRelationDiaOneObjective v-show="active === '单目标'" ref='OneObjective' :AE="AE"  @treeDataChange="treeDataChange"/>
                <!-- 编队关系 -->
                <div class="qtAggregationORDTree" v-if="active === '编队关系'" >
                    <div v-show="treeDatas.length">
                        <qtAggregationTree
                            v-model="treeDatas"
                            :selectNodeIndex="selectNodeIndex"
                            :treeChildrenIndex="treeChildrenIndex +1"
                            form="formation"
                            @treeItemBtnClick="treeItemBtnClick"
                            @selectNodeChange="selectNodeChange"
                            @itemContextmenu="itemContextmenus"
                        />
                        <qtContextMenu  ref="qtContextMenus" :contextMenuList="contextMenuLists"  @contextMenuItemClick="contextMenuItemClicks"/>
                    </div>
                    <div class="noData" v-show="!treeDatas.length">还未选择编队</div>
                </div>
            </div>
        </div>
    </qtDialogWrapper>
</template>
 
<script>
import qtAggregationTree from "./components/tree.vue"
import organizationRelationDiaOneObjective from "./organizationRelationDiaOneObjective.vue"
import svgConfig from "@p/svgConfig";

export default {
    components:{qtAggregationTree, organizationRelationDiaOneObjective},
    props: ["http", "baseUrl","AE",'titleList',"title"],
    data(){
        return{
            selectList:[
                {label: "所有动态目标",},
                {label: "陆上动态目标",},
                {label: "海上动态目标",},
                {label: "空中动态目标",},
            ],
            active:null,
            selectNodeIndex:[],
            svgConfig,
            contextMenuLists:[
                [
                    { name: "解散编队" },
                    { type: "Dashline" },
                    { name: "取消所有编队勾选" },
                ]
            ],   //未选择方案右键菜单栏
            treeDatas:[],
            treeChildrenIndex:0,
        }
    },
    created(){
        this.active = this.titleList[0]
        this.treeDatas = this.AE.U.jps(this.AE.treeDatas)
    },
    methods:{
        close(){
            this.$emit("close")
        },
        changeTitle(item){
            this.active = item
        },
        selectNodeChange(index, item) {
            this.selectNodeIndex = [];
            this.selectNodeIndex.push(index);
        },
        treeItemBtnClick(item,index){},
        itemContextmenus(e, item, index) {
            this.$refs.qtContextMenus.itemContextmenu(e, item, index);
             if(item.node === 4){
                this.contextMenuLists=[
                    [
                        { name: "移出编队" },
                        { type: "Dashline" },
                        { name: "取消所有编队勾选" },
                    ]
                ]   
            }else{
                this.contextMenuLists=[
                    [
                        { name: "解散编队" },
                        { type: "Dashline" },
                        { name: "取消所有编队勾选" },
                    ]
                ]
            }
        },
        contextMenuItemClicks(item, contextMenu, e) {
            switch (item.name) {
                case "解散编队":
                    this.disbandTeam(contextMenu)
                break;
                case "取消所有编队勾选":
                    this.closeAllCheck()
                break;
                case "移出编队":
                    this.removeTeam(contextMenu)
                break;
            }
        },
        treeDataChange(treeDatas){
            this.treeDatas = treeDatas
        },
        //解散编队
        disbandTeam(contextMenu){
            this.treeDatas.splice(contextMenu.index[0],1)
            this.$refs.OneObjective.singleTargetLists.forEach(item => {
                if(item.id === contextMenu.item.id){
                    contextMenu.item.node = 3
                    if(item.children){
                        item.children.forEach(childrenItem =>{
                            childrenItem.node = 3
                        })
                    }
                    item.children = []
                }
            });
            this.AE.treeDataChange(this.treeDatas)
        },
          //取消所有勾选
        closeAllCheck(){
             this.treeDatas.forEach(item =>{
                if(item.check){
                    item.check = false
                }
            })
            this.AE.treeDataChange(this.treeDatas)
        },
        //移出编队
        removeTeam(contextMenu){
            const treeDatasId = this.treeDatas[contextMenu.index[0]].id
            this.treeDatas[contextMenu.index[0]].children.splice(contextMenu.index[1],1)
            if(!this.treeDatas[contextMenu.index[0]].children.length){
                this.treeDatas.splice(contextMenu.index[0],1)
                this.$refs.OneObjective.singleTargetLists.forEach(item => {
                    if(item.id === treeDatasId){
                        item.node = 3
                    }
                });
            }
            this.$refs.OneObjective.singleTargetLists.forEach(item => {
                if(item.id === contextMenu.item.id){
                    item.node = 3
                }
            });
            this.AE.treeDataChange(this.treeDatas)
        },
    }
};
</script>

<style scoped lang="scss">
.qtAggregationORDContainer{
    height: 100%;
    .qtAggregationORBox{
        padding: 20px 20px 0 20px;
        height: 87%;
        .qtAggregationORDTitle{
            color: #a6a6a6;
            font-weight: bold;
            border-bottom:1px solid #666 ;
            display: flex;
            align-items: center;
            .qtAggregationORDItem{
                padding: 0 30px 6px 30px;
                cursor: pointer;
            }
            .acviveItem{
                color: #0d5da4;
                border-bottom:2px solid #3074b0 ;
            }
        }
        .qtAggregationORDTree{
            background: #fff;
            padding: 10px 0;
            margin: 0 10px;
            border: 1px solid #333;
            margin-top: 20px;
            height: 100%;
            .noData{
                text-align: center;
            }
        }
    }
}
</style>