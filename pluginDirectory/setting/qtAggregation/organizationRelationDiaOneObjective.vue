<template>
    <div class="organizationRelationDiaOneObjective">
            <!-- 编队关系单目标顶部设置部分 -->
            <div class="qtAggregationORTopSet">
                <div class="qtAggregationORTopSetBox">
                    <qtSelect class="qtAggregationORTopSetItem"  :selectList="selectList" @change="trafficTypeChage($event)" />
                    <div class="countryText">
                        <div class="qtAggregationCountryText"  @click="listShow = !listShow">全部国家/地区</div>
                        <div class="qtAggregationTreeExpandBtn"  :style="`transform: rotate(${listShow ? 45 : 225}deg);`"></div>
                        <div class="triangle-top"  v-show="listShow"></div>
                        <div class="qtAggregationCountryList" v-show="listShow">
                            <qtCheckBox
                                class="qtAggregationCountryListCheck"
                                v-for="(itemCheckBox, key) in sonCountryLists"  
                                v-model="itemCheckBox.check"
                                :key="key"
                                :label="itemCheckBox.name"
                                @change="changeConfig($event, itemCheckBox)"
                            />
                        </div>
                    </div>
                    <div class="qtAggregationORTopSetItem">
                        <qtTextInput class="qtTextInput" placeholder="关键词搜索" v-model="keyWord" @keydownEnter="plotSearchInputBtnClick($event)"/>
                        <span v-if="!keyWord || seachShow" class="searchIcon" v-html="svgConfig.placeSearchInputIcon" @click="listSeach"></span>
                        <span v-else class="clearWordIcon" v-html="svgConfig.placeSearchInputClearIcon" @click="clear"></span>
                    </div>
                    <!-- <div class="qtAggregationORTopSetItem">
                        <div class="qtAggregationORTopSetBut">全部</div>
                        <div class="qtAggregationORTopSetBut">视图</div>
                        <div class="qtAggregationORTopSetBut">框选</div>
                    </div> -->
                </div>
            </div>
            <!-- 编队关系单目标列表部分 -->
            <div class="qtAggregationSingleTargetTree" >
                <div v-if="singleTargetLists.length > 0">
                    <div class="qtAggregationSingleTargetTreeItem"  v-for="(item,index) in singleTargetLists" :key="index" :class="{singleTargetActive: activeIndex === index}" @contextmenu.prevent="itemContextmenu($event,item,index)" @click="activeIndex = index"> 
                        <tsbhCheckbox v-model="item.check" @change="itemContextmenuChange($event,item,index)"/>
                        <div class="qtAggregationSingleTreeItemName">{{item.name}}</div>
                        <div class="qtAggregationSingleTreeItemName">{{item.country}}</div>
                        <div class="qtAggregationSingleTreeItemName">{{item.weaponsType}}</div>
                        <div v-if="item.children&&item.children.length &&(item.node === 1 || item.node === 2)" class="qtAggregationSingleTreeItemSvg" v-html="svgConfig.qtAggregationGrouping"></div>
                        <div v-else-if="item.node === 4" class="qtAggregationSingleTreeItemSvg" v-html="svgConfig.qtAggregationGroupingCollection"></div>
                        <div v-else style="width:20px;height:24px;margin-left:20px"></div>
                        <div class="qtAggregationSingleTreeItemNum" v-if="(item.node === 1 || item.node === 2)&&item.children.length">{{item.node}}</div>
                    </div>
                </div>
                <div v-else class="qtAggregationSingleTargetTreeItemNoData">
                    暂无数据
                </div>
                <!-- 右击菜单 -->
                <qtContextMenu  ref="qtContextMenu" :contextMenuList="contextMenuList"  @contextMenuItemClick="contextMenuItemClick"/>
            </div>
        </div>
</template>
 
<script>
import qtAggregationTree from "./components/tree.vue"
import svgConfig from "@p/svgConfig";

export default {
    components:{qtAggregationTree},
    props: ["http", "baseUrl","AE"],
    data(){
        return{
            selectList:[{label: "所有动态目标"},{label: "陆上动态目标"},{label: "海上动态目标"},{label: "空中动态目标"},],
            svgConfig,
            contextMenuList:[
                [{ name: "勾选加入此编队" },{ name: "解散编队" },{ name: "取消所有勾选" },{ type: "Dashline" },{ name: "按名称排序" },{ name: "按类型排序" },{ name: "按国家排序" },]
            ],   //未选择方案右键菜单栏
            treeDatas:[],
            singleTargetList:[
                //trafficType 1 空中  2 海上  3 陆地
                // { name:"F-35",svg:0,country:"美国",weaponsType:"战斗机",check:false,trafficType:1,node:3 },
                // { name:"B-35", svg:0,country:"美国",weaponsType:"预警机",check:false,trafficType:1,node:3, },
                // { name:"E-3",svg:0,country:"中国",weaponsType:"轰炸机",check:false,trafficType:1,node:3, },
                // { name:"查理德",svg:0,country:"韩国",weaponsType:"航母",check:false,trafficType:2,node:3, },
                // { name:"里根",svg:0,country:"中国",weaponsType:"运输车",check:false,trafficType:3,node:3, },
                // { name:"中国查理德",svg:0,country:"韩国",weaponsType:"武装车",check:false,trafficType:3,node:3, },
                // { name:"啊里根", svg:0, country:"中国", weaponsType:"航母",check:false,trafficType:2,node:3, },
                // { name:"AE-3", svg:0, country:"韩国", weaponsType:"武装车",check:false,trafficType:3,node:3, },
                // { name:"F-35", svg:0, country:"中国", weaponsType:"航母",check:false,trafficType:2,node:3, },
                // { name:"北查理德", svg:0, country:"美国", weaponsType:"武装车",check:false,trafficType:3,node:3, },
                // { name:"F-345", svg:0, country:"日本", weaponsType:"预警机",check:false,trafficType:1,node:3, },
                // { name:"D查理德", svg:0, country:"韩国", weaponsType:"航母",check:false,trafficType:2,node:3, },
                // { name:"E-3", svg:0, country:"韩国", weaponsType:"战斗机",check:false,trafficType:1,node:3, },
                // { name:"里根", svg:0, country:"韩国", weaponsType:"航母",check:false,trafficType:2,node:3, },
                // { name:"查理德", svg:0, country:"美国", weaponsType:"武装车",check:false,trafficType:3,node:3, },
                // { name:"F-359", svg:0, country:"日本", weaponsType:"预警机",check:false,trafficType:1,node:3, },
                // { name:"查理德", svg:0, country:"韩国", weaponsType:"航母",check:false,trafficType:2,node:3, },
                // { name:"E-3", svg:0, country:"韩国", weaponsType:"战斗机",check:false,trafficType:1,node:3, },
                // { name:"里根", svg:0, country:"韩国", weaponsType:"航母",check:false,trafficType:2,node:3, },
                // { name:"查理德", svg:0, country:"美国", weaponsType:"武装车",check:false,trafficType:3,node:3, },
                // { name:"F-135", svg:0, country:"日本", weaponsType:"预警机",check:false,trafficType:1,node:3, },
                // { name:"查理德", svg:0, country:"韩国", weaponsType:"航母",check:false,trafficType:2,node:3, },
                // { name:"E-3", svg:0, country:"韩国", weaponsType:"轰炸机",check:false,trafficType:1,node:3, },
                // { name:"里根", svg:0, country:"中国", weaponsType:"航母",check:false,trafficType:2,node:3, },
                // { name:"环球", svg:0, country:"中国", weaponsType:"驱逐舰",check:false,trafficType:2,node:3, },
                // { name:"E-3", svg:0, country:"韩国", weaponsType:"轰炸机",check:false,trafficType:1,node:3, },
                // { name:"东杜威", svg:0, country:"中国", weaponsType:"侦察机",check:false,trafficType:1,node:3, },
                // { name:"查理德", svg:0, country:"美国", weaponsType:"武装车",check:false,trafficType:3,node:3, },
                // { name:"U-2", svg:0, country:"中国", weaponsType:"航母",check:false,trafficType:2,node:3, },
                // { name:"查理德", svg:0, country:"美国", weaponsType:"武装车",check:false,trafficType:3,node:3, },
            ],  // 单目标列表
            singleTargetLists:[],
            treeChildrenIndex:0,
            keyWord:null, 
            sonCountryLists:[],
            activeIndex:null,
            checkCountryList:[],
            listShow:false,
            seachShow:true,
        }
    },
    created(){
        this.sonCountryLists = JSON.parse(JSON.stringify(this.AE.DATAPASSAGE("countryColorAdmin","countryData")))

        this.AE.on('singleTargetListChange',e=>{
            this.singleTargetList = e
            this.singleTargetLists = e
        })
        this.AE.emit('singleTargetListChange')
    },
    methods:{
        itemContextmenu(e, item, index) {
            this.$refs.qtContextMenu.itemContextmenu(e, item, index);
            if(item.node === 4){
                this.contextMenuList=[
                    [
                        { name: "勾选加入此编队" },
                        { name: "移出编队" },
                        { name: "取消所有勾选" },
                        { type: "Dashline" },
                        { name: "按名称排序" },
                        { name: "按类型排序" },
                        { name: "按国家排序" },
                    ]
                ]   
            }else{
                this.contextMenuList=[
                    [
                        { name: "勾选加入此编队" },
                        { name: "解散编队" },
                        { name: "取消所有勾选" },
                        { type: "Dashline" },
                        { name: "按名称排序" },
                        { name: "按类型排序" },
                        { name: "按国家排序" },
                    ]
                ]
            }
        },
        //右键菜单点击
        contextMenuItemClick(item, contextMenu, e) {
            switch (item.name) {
                case "勾选加入此编队":
                    this.checkAddTeam(contextMenu)
                break;
                case "解散编队":
                    this.disbandTeam(contextMenu)
                break;
                case "取消所有勾选":
                    this.closeAllCheck()
                break;
                case "按名称排序":
                    this.listSort(1)
                break;
                case "按类型排序":
                    this.listSort(2)
                break;
                case "按国家排序":
                    this.listSort(3)
                break;
                case "移出编队":
                    this.delTeam(contextMenu)
                break;
            }
        },
        //海陆空动态目标下拉切换
        trafficTypeChage(e){
            // trafficType:1,  //1 空中  2 海上  3 陆地
            let arr = []
            this.singleTargetList.forEach(item =>{
                if(e === "所有动态目标"){
                    arr = this.singleTargetList
                }else if( e === "海上动态目标"){
                    if(item.trafficType === 2) arr.push(item)
                }else if( e === "陆上动态目标"){
                    if(item.trafficType === 3) arr.push(item)
                }else {
                    if(item.trafficType === 1) arr.push(item)
                }
            })
            this.singleTargetLists = arr
        },
        plotSearchInputBtnClick(event){
            this.keyword = event;
            this.listSeach();
        },
        listSeach(){
            const newArr = []
            if(this.keyWord){
                this.singleTargetList.forEach(item =>{
                    if(item.name.includes(this.keyWord) ||item.country.includes(this.keyWord) ||item.weaponsType.includes(this.keyWord)){
                        newArr.push(item)
                    }
                })
                this.singleTargetLists = newArr
            }else{
                this.singleTargetLists = this.singleTargetList
            }
            this.seachShow = false
        },
        clear(){
            this.keyWord = null
            this.listSeach();   
            this.seachShow = true
        },
        changeConfig(flag,itemCheckBox){
            this.singleTargetList.forEach((item) =>{
                if(
                    item.country.includes(itemCheckBox.name) 
                ){
                    if(flag){
                        this.checkCountryList.push(item)
                    }
                }
            })
            if(!flag){
                const arr = []
                const indexArr = []
                this.singleTargetLists.forEach((countryListItem,index) =>{
                    if(countryListItem.country === itemCheckBox.name){
                        indexArr.push(index)
                        arr.push(countryListItem)
                    }
                })
                this.checkCountryList.splice(indexArr[0],arr.length)
            }
            this.singleTargetLists = this.checkCountryList
        },
        itemContextmenuChange(e,item,index){},
        //勾选加入编队
        checkAddTeam(contextMenu) {
            // 这里先添加一个children属性放他下面的层级
            if (!contextMenu.item.children) {
                contextMenu.item.children = [];
            }
            // 获取已勾选的目标列表
            const selectedItems = this.singleTargetLists.filter(item => item.check);
            if (selectedItems.some(selectedItemChindren => {
                if(selectedItemChindren.id === contextMenu.item.id){
                    this.$message.warning("不可以将自己作为添加目标");
                    return true; // 返回 true 以停止 some 方法的遍历
                }
                return false; // 继续遍历
            })){
                return; // 如果找到了相同 ID 的项，立即返回
            }
            // 处理每个已勾选的目标
            selectedItems.forEach(item => {
                if(item.node !== 3) {
                    this.removeNodeFromTree(item);
                    if(item.node === 1){
                        item.node = 2
                    }
                } else {
                    item.node = 4;
                }
                contextMenu.item.children.push(item);
            });
            // 更新树结构和节点状态 
            this.updateTreeAndNodeStatus(contextMenu.item);
            if (contextMenu.item.children.length > 0) {
                this.$message.success("添加成功");
                this.closeAllCheck();
            } else {
                this.$message.warning("请先勾选目标");
            }
            this.$emit("treeDataChange", this.treeDatas);
            this.AE.treeDataChange(this.treeDatas)
        },
        removeNodeFromTree(item) {
            const removeItem = (nodes, parentId) => {
                for (let i = 0; i < nodes.length; i++) {
                    if (nodes[i].id === item.id) {
                        nodes.splice(i, 1);
                        return;
                    }
                    if (nodes[i].children && nodes[i].children.length > 0) {
                        removeItem(nodes[i].children, item.id);
                        // 如果删除后子节点为空，删除父节点
                        if (!nodes[i].children.length) {
                            nodes.splice(i, 1);
                            if (parentId === null) {
                                nodes.forEach(item => item.node = 3); // 去除单目标列表的svg
                            }
                        }
                    }
                }
            };
            removeItem(this.treeDatas, null);
        },
        updateTreeAndNodeStatus(contextMenuItem) {
            if (!contextMenuItem.children.length) { 
                return;
            }
            if (contextMenuItem.node === 3) {
                contextMenuItem.node = 1;
                this.treeDatas.push(contextMenuItem);
            } else if (contextMenuItem.node === 4) {
                contextMenuItem.node = 2;
                this.updateParentNode(this.treeDatas,contextMenuItem);
            }
        },
        updateParentNode(treeDatas,node) {
            for (let i = 0; i < treeDatas.length; i++) {
                if (treeDatas[i].id === node.id) {
                    return;
                }
                if (treeDatas[i].children && treeDatas[i].children.length > 0) {
                    this.updateParentNode(treeDatas[i].children, node);
                }
            }
        },
        //取消所有勾选
        closeAllCheck(){
            this.singleTargetLists.forEach(item =>{
                if(item.check){
                    item.check = false
                }
            })
        },
        // 三种排序
        listSort(val){
            if(val === 2){
                const arr = this.singleTargetLists.sort((a,b) =>{
                    return a.trafficType - b.trafficType
                })
                this.singleTargetLists = arr
            }else if(val === 3){
                const arr = this.singleTargetLists.sort((a,b) =>{
                    const indexA = this.countrySort(a.country,this.sonCountryLists)
                    const indexB = this.countrySort(b.country,this.sonCountryLists)
                    return indexA-indexB
                })
                this.singleTargetLists = arr
            }else{
                const arr = this.singleTargetLists.sort((a,b) =>{
                    const isChineseA = this.isChinese(a.name)
                    const isChineseB = this.isChinese(b.name)
                    if(isChineseA && isChineseB){
                        return a.name.localeCompare(b.name)
                    }else if(!isChineseA && !isChineseB){
                        return a.name.localeCompare(b.name,"en",{sensitivity:"base"})
                    }else{
                        return isChineseA ? -1 : 1
                    }
                })
                this.singleTargetLists = arr
            }
        },
        //判断首个字符是否是汉字
        isChinese(str){
            return /^[\ue00-\ufa5]/.test(str)
        },
        countrySort(country,list){
            for(let i= 0;i<list.length;i++){
                if(list[i].name === country){
                    return i
                }
            }
            return Number.MAX_SAFE_INTEGER
        },
        //解散编队
        disbandTeam(contextMenu){
            if(contextMenu.item.node === 1){
                let delIndex = null
                this.treeDatas.forEach((item,index) =>{
                    if(item.id === contextMenu.item.id){
                        delIndex = index
                    }
                })
                contextMenu.item.node = 3
                contextMenu.item.children.forEach(item =>{
                    item.node = 3
                })
                contextMenu.item.children = []
                this.treeDatas.splice(delIndex,1)
            }else{
               this.$message.warning("该目标还未编队")
            }
            this.$emit("treeDataChange",this.treeDatas)
        },
        //移出编队
        delTeam(contextMenu){
            this.treeDatas.forEach((item,index)=>{
                item.children.forEach((childrenItem,childrenIndex) =>{
                    if(childrenItem.id === contextMenu.item.id){
                        this.treeDatas[index].children.splice(childrenIndex,1)
                    }
                })
                if(!item.children.length){
                    this.treeDatas[index].node = 3
                    this.treeDatas.splice(index,1)
                }
            })
            contextMenu.item.node = 3
            this.$emit("treeDataChange",this.treeDatas)
        },
    }
 
};
</script>

<style scoped lang="scss">
.organizationRelationDiaOneObjective{
    height: 100%;
    padding: 0 10px;
    .qtAggregationORTopSet{
        .qtAggregationORTopSetBox{
            display: grid;
            grid-column-gap: 14px;
            grid-template-columns: 1fr 1fr;
            .qtAggregationORTopSetItem{
                position: relative;
                height: 30px;
                margin-top: 14px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                .qtTextInput{
                    width: 100%;
                    height: 30px;
                }
                .clearWordIcon{
                    cursor: pointer;
                    position: absolute;
                    top:5px;
                    right:5px;
                    width: 20px;
                }
                .searchIcon{
                    cursor: pointer;
                    position: absolute;
                    top:5px;
                    right:5px;
                }
                .qtAggregationORTopSetBut{
                    padding: 2px 5px;
                    border: 1px solid #000000;
                    border-radius: 5px;
                    cursor: pointer;
                    user-select: none;
                    background: #e6e6e6;
                }
        
            }
            .countryText{
                box-sizing: border-box;
                border: 1px solid #8e8e8e;
                border-radius: 6px;
                background: #fff;
                display: flex;
                justify-content: space-between;
                align-content: center;
                height: 30px;
                margin-top: 14px;
                line-height: 30px;
                cursor: pointer;
                position: relative;
                .qtAggregationCountryText{
                    padding: 0 14px;
                }
                .qtAggregationTreeExpandBtn {
                    width: 6px;
                    height: 6px;
                    border-left: 1px solid #303030;
                    border-top: 1px solid #303030;
                    transform: rotate(225deg);
                    margin:10px  10px 0 0;
                }
                .qtAggregationCountryList{
                    height: 450px;
                    overflow: hidden;
                    overflow-y: auto;
                    background: #fff;
                    position: absolute;
                    top: 38px;
                    left: 0px;
                    z-index: 10;
                    padding: 10px;
                    .qtAggregationCountryListCheck{
                        margin-top:10PX;
                    }
                
                }
                .triangle-top {
                    position: absolute;
                    top: 30px;
                    left: 50%;
                    margin-left: -10px; /* 根据需要调整三角形的宽度 */
                    width: 0px;
                    height: 0px;
                    border-bottom: 10px solid #fff;
                    border-right: 10px solid transparent;
                    border-left: 10px solid transparent;
                }
            }
        }
    }
    .qtAggregationSingleTargetTree{
        background: #fff;
        padding:10px ;
        border: 1px solid #333;
        margin-top: 14px;
        max-height: 650px;
        overflow: hidden;
        overflow-y: auto;
        .qtAggregationSingleTargetTreeItem{
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 10px 0;
            position: relative;
            cursor: pointer;
            .qtAggregationSingleTreeItemName{
                width: 30%;
                text-align: center;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .qtAggregationSingleTreeItemSvg{
                margin-left: 20px;
            }
            .qtAggregationSingleTreeItemNum{
                font-size: 10px;
                position: absolute;
                right: -5px;
                top: 5px;
            }
        }
        .qtAggregationSingleTargetTreeItemNoData{
            display: flex;
            align-content: center;
            justify-content: center;
            padding: 20px 0;
        }
        .singleTargetActive{
            background:#fff2cc ;
        }
        &::-webkit-scrollbar{
            width: 6px;
        }
        &::-webkit-scrollbar-thumb{
            background: #999999;
        }
    }
    
}

</style>