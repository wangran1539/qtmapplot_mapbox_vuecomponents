<template>
    <div class="qtLayerOrderDialogWrapper" v-show="isShowDialog" v-drag >
        <div class="qtLayerOrderDialogtitle" >
            图层顺序管理
            <div v-html="svgConfig.closeBtn" @click="() => (isShowDialog = false)"></div>
        </div>
        <div @mousedown.stop @mouseup="treeMouseUp">
            <qtLayerOrderTree
                class="qtLayerOrderTree"
                :treeData="treeData"
                :selectList="selectList"
                :borderList="borderList"
                :PM="PM"
                :renameInfo="renameInfo"
                :bgList='bgList'
                @treeEvent="treeEvent"
            />
        <div class="qtLayerOrderDialogBtnContainer">
            <button class="qtLayerOrderDialogBtn" @click="importPlot">引用标绘图</button>
            <button class="qtLayerOrderDialogBtn" @click="newLayerOrder">新建顺序层</button>
        </div>
        <qtLayerOrderMenu
            :selectList="selectList"
            :PM="PM"
            :scenesId='scenesId'
            :selectedPlot="selectedPlot"
            :treeData="treeData"
            @getSettingLayerTree="getSettingLayerTree"
            @changeRenameInfo="changeRenameInfo"
        />
        </div>
    </div>
</template>

<script>
import qtLayerOrderTree from "./qtLayerOrderTree.vue";
import svgConfig from "@p/svgConfig";
import qtLayerOrderMenu from "./qtLayerOrderMenu.vue";

export default {
    name: "qtLayerOrderDialog",
    components: { qtLayerOrderTree, qtLayerOrderMenu },
    props: ["PM"],
    data() {
        return {
            startIndex:0,
            scenesId:"",
            renameInfo: { type: false, nodeInfo: "" },
            isMouseDown: false,
            isDragging: false,
            borderList: { top: [], bottom: [] },
            bgList:[],
            selectList: [],
            isShowDialog: false,
            svgConfig,
            treeData: [],
            selectedPlot: {},
            isDeafaultList: ["1", "2", "3", "4", "5", "6"],
        };
    },
    created() {
        this.PM.on("plotSelectedChange", (e) => {
            this.selectedPlot = e;
            if(e.type==1){
                this.PM.PMT.changeEmit('plotId',e.id)
            }
        });
        this.PM.on('scenesInfoChange',e=>{
            this.scenesId = e.id
            this.PM.H.getSettingLayerTree().then((res) => {
                this.treeData = res.data.result;
                this.PM.changeLayerOrderTreeData(this.treeData)
                this.PM.MS.sourceLayerManager.load(this.treeData)
            });
        })
        this.$bus.$on('getSettingLayerTree',this.getSettingLayerTree)
    },
    beforeDestroy(){
        this.$bus.$off('getSettingLayerTree',this.getSettingLayerTree)
    },
    methods: {
        treeMouseUp(){
            this.borderList={ top: [], bottom: [] }
            this.isMouseDown=false
        },
        //重命名
        reNameLayer() {
            const obj = {
                isData:0,
                list:[this.renameInfo.nodeInfo],
                scenarioId:this.scenesId
            };
            this.PM.H.layerSaveOrUpdate(obj).then((res) => {
                this.getSettingLayerTree();
                this.renameInfo = { type: false, nodeInfo: "" };
            });
        },
        changeRenameInfo(val) {
            this.renameInfo = val;
        },
        //引用标绘图
        importPlot() {
            if (Object.keys(this.selectedPlot).length == 0) {
                this.$message.warning("当前未选择标绘图");
                return;
            }
            if (this.selectedPlot.type != 1) {
                return;
            }
            let importIndex, isSame;
            this.treeData.map((item, index) => {
                if (item.id == this.selectedPlot.id) {
                    isSame = true;
                }
                if (item.groupName === "annotation") {
                    importIndex = index + 1;
                }
            });
            if (isSame) {return;}
            this.PM.PMT.changeEmit('imporPlotType',true)
            //调用mapSDK,将选中标绘图下面的节点的groupName赋值成标绘图的id
            if(importIndex==this.treeData.length){
                this.PM.MS.sourceLayerManager.createGroup({id:this.selectedPlot.id})
            }else{
                this.PM.MS.sourceLayerManager.createGroup({id:this.selectedPlot.id},this.treeData[importIndex].groupName)
            }
            //调用PMT中的方法遍历给标号的groupName赋值
            this.PM.PMT.refreshTreeDataPlot()
            //调用后端接口
            const plotInfo = {
                id: this.selectedPlot.id,
                name: this.selectedPlot.name,
                orders: 0,
                children: [],
                isDeafault:0,
                content: "assignLabel",
            };
            this.treeData.splice(importIndex, 0, plotInfo);
            this.treeData.forEach((item, index) => {
                item.orders = index;
            });
            const obj={
                isData:0,
                list:this.treeData,
                scenarioId:this.scenesId
            }
            this.PM.H.layerSaveOrUpdate(obj).then((res) => {
                this.getSettingLayerTree();
            });
            this.PM.PMT.changeEmit('imporPlotType',false)
        },
        //新建顺序层
        newLayerOrder() {
            let gIndex
            this.treeData.map((item,index)=>{
                if(item.groupName==="default"){
                    gIndex=index
                }
            })
            const obj = {
                scenarioId:this.scenesId,
                isData:0,//是否是数据
                list:[{   
                        isDeafault:2,
                        name: "自定义顺序层",
                        orders: gIndex,
                    }]
            };
            this.PM.H.layerSaveOrUpdate(obj).then((res) => {         //这里是之前的逻辑
                this.PM.H.getSettingLayerTree().then((res) => {
                    this.treeData = res.data.result;
                    this.PM.changeLayerOrderTreeData(this.treeData)
                    //创建一个层级，放到态势标绘层的上一层   这个方法不知道是干嘛的.
                    this.PM.MS.sourceLayerManager.createGroup({id:this.treeData[this.treeData.length-1].groupName})
                });
            });
            // 多次调用是因为 使用排序添加了一条数据 添加完成以后需要重新排一下数据 不然会返回多个相同的order
            // this.PM.H.layerSaveOrUpdate(obj).then((res) => {
            //     this.PM.H.getSettingLayerTree().then((res) => {
            //         obj.list = res.data.result
            //         this.PM.H.layerSaveOrUpdate(obj).then(()=>{
            //             this.PM.H.getSettingLayerTree().then((res) => {
            //                 this.treeData = res.data.result;
            //                 this.PM.changeLayerOrderTreeData(this.treeData)
            //             })
            //         })
            //     });
            // });
        },
        //打开弹窗
        init() {
            this.isShowDialog = !this.isShowDialog;
        },
        //获取树结构
        getSettingLayerTree() {
            this.PM.H.getSettingLayerTree().then((res) => {
                this.treeData = res.data.result;
                this.PM.changeLayerOrderTreeData(this.treeData)
            });
        },
        treeEvent({ type, val }) {
            if (this[type]) {
                this[type](val);
            } else {
                console.warn(`当前组件中没有${type}方法`);
            }
        },
        nodeClick({ e, item }) {
            if(this.selectList[0]&&this.selectList[0].content==='assignLabel'){
                if(item.content==='assignLabel'){
                    if(!e.ctrlKey){
                        this.selectList = [];
                        this.bgList=[]
                    }
                }else{
                    this.selectList = [];
                    this.bgList=[]
                }
            }else{
                this.selectList = [];
                this.bgList=[]
            }
            this.selectList.push(item);
            this.bgList.push(item.id)
        },
        mouseDown({ e, item, index }) {
            this.startIndex=index
            if(item.isDeafault !== 2) return
            if(this.selectList[0]&&this.selectList[0].content==='assignLabel'){
                if(item.content==='assignLabel'){
                    if(!e.ctrlKey){
                        this.selectList = [];
                        this.bgList=[]
                    }
                }else{
                    this.selectList = [];
                    this.bgList=[]
                }
            }else{
                this.selectList = [];
                this.bgList=[]
            }
            this.bgList.push(item.id)
            this.selectList.push(item);
            this.isMouseDown = true;
        },
        mouseMove({ e, item, index }) {
            if (!this.isMouseDown) {
                return;
            }
            this.isDragging = true;
            this.borderList = { top: [], bottom: [] };
            const el = document.getElementById(item.id);
            const rect = el.getBoundingClientRect();
            if (e.clientY >= rect.top + rect.height / 2) {
                this.borderList.bottom.push(item.id);
            } else {
                this.borderList.top.push(item.id);
            }
        },
        mouseUp({ e, item, index }) {
            this.isMouseDown = false;
            if (!this.isDragging) {
                return;
            }
            if (this.selectList.length === 0||this.selectList[0].id===item.id) {
                this.borderList = { top: [], bottom: [] };
                return;
            }
            //祖先节点
            if (this.selectList[0].children) {
                if (!item.children) {
                    this.borderList = { top: [], bottom: [] };
                    return;
                }
                //如果拖到顶端，不传before
                if(index==0&&this.borderList.top.includes(item.id)){
                    this.selectList.map((plotItem,plotIndex)=>{
                        //先将item列表第一个放到顶端，然后将列表中后面的每一项依次放到后面
                        if(plotIndex==0){
                            this.PM.MS.sourceLayerManager.moveGroupTo(plotItem.groupName)
                        }else{
                            this.PM.MS.sourceLayerManager.moveGroupTo(this.selectList[plotIndex].groupName,this.selectList[plotIndex-1].groupName)
                        }
                    })
                }else{
                    this.selectList.map((plotItem,plotIndex)=>{
                        if(plotIndex==0){
                            this.PM.MS.sourceLayerManager.moveGroupTo(this.selectList[0].groupName,this.borderList.top.includes(item.id)?this.treeData[index-1].groupName:item.groupName)
                        }else{
                            this.PM.MS.sourceLayerManager.moveGroupTo(plotItem.groupName,this.selectList[plotIndex-1].groupName)
                        }
                    })
                }
                //先将当前选中的节点从数组中删除
                this.selectList.map((i) => {
                    this.treeData = this.treeData.filter((ini) => ini.id != i.id);
                });
                //获取结束的endIndex
                let endIndex = 0;
                this.treeData.forEach((initem, inindex) => {
                    if (initem.id === item.id) {
                        endIndex = this.borderList.top.includes(item.id)? inindex: inindex + 1;
                    }
                });
                //将选中的节点添加进去
                this.treeData.splice(endIndex, 0, ...this.selectList);
                this.treeData.forEach((item, index) => {
                    item.orders = index;
                });
                const obj={
                    scenarioId:this.scenesId,
                    isData:0,
                    list:this.treeData
                }
                this.PM.H.layerSaveOrUpdate(obj).then((res) => {
                    this.getSettingLayerTree();
                });
            }
            //叶子节点
            else {
                //节点来自默认顺序层
                if (this.isDeafaultList.includes(this.selectList[0].pid)) {
                    //拖到其他分类下，return
                    if (this.selectList[0].pid != item.pid) {
                        this.borderList = { top: [], bottom: [] };
                        return;
                    }
                    let typeIndex = 0;
                    this.treeData.map((item, index) => {
                        if (item.id === this.selectList[0].pid) {
                            typeIndex = index;
                        }
                    });
                    //调用mapSDK方法
                    //拖拽到顶端
                    if(index==0){
                        this.PM.MS.sourceLayerManager.moveSubgroupTo(item.groupName,this.selectList[0].id)
                    }else{
                        if(this.borderList.top.includes(item.id)){
                            this.PM.MS.sourceLayerManager.moveSubgroupTo(item.groupName,this.selectList[0].id,this.treeData[typeIndex].children[index-1].id)
                        }else{
                            this.PM.MS.sourceLayerManager.moveSubgroupTo(item.groupName,this.selectList[0].id,item.id)
                        }
                    }
                    //处理数据传递后端
                    //先将当前选中的节点从数组中删除
                    this.selectList.map((i) => {
                        this.treeData[typeIndex].children = this.treeData[typeIndex].children.filter((ini) => ini.id != i.id);
                    });
                    //获取结束的endIndex
                    let endIndex = 0;
                    this.treeData[typeIndex].children.forEach(
                        (initem, inindex) => {
                            if (initem.id === item.id) {
                                endIndex = this.borderList.top.includes(item.id)? inindex: inindex + 1;
                            }
                        }
                    );
                    //将选中的节点添加进去
                    this.treeData[typeIndex].children.splice(endIndex,0,...this.selectList);
                    this.treeData[typeIndex].children.forEach((item, index) => {
                        item.orders = index;
                    });
                    const obj={
                        scenarioId:this.scenesId,
                        isData:0,
                        list:this.treeData[typeIndex].children
                    }
                    this.PM.H.layerSaveOrUpdate(obj).then((res) => {
                        this.getSettingLayerTree();
                    });
                }
                //节点来自自定义顺序层
                else {
                    //判断是否移动到默认层级或默认层级节点或是自定义顺序的子节点
                    if (item.isDeafault == 1 ||this.isDeafaultList.includes(item.pid) ||!item.children) {
                        this.borderList = { top: [], bottom: [] };
                        return;
                    }
                    this.selectList.forEach((i) => {
                        i.pid = item.id;
                        qtPluginsManager.plots[i.id].groupName = item.id
                    });
                    const obj={
                        scenarioId:this.scenesId,
                        isData:0,
                        list:this.selectList
                    }
                    this.PM.H.layerSaveOrUpdate(obj).then((res) => {
                        this.getSettingLayerTree();
                    });
                }
            }
            // this.selectList=[]
            // this.bgList=[]
            this.borderList = { top: [], bottom: [] };
            this.isDragging = false;
        },
    },
};
</script>

<style lang="scss" scoped>
.qtLayerOrderDialogWrapper {
    width: 330px;
    height: 540px;
    background-color: #f3f3f3;
    position: fixed;
    top: 220px;
    left: 480px;
    z-index: 2;
    border: green solid 1px;
    .qtLayerOrderDialogBtnContainer {
        width: 80%;
        margin: 0 auto;
        display: flex;
        justify-content: space-between;
        .qtLayerOrderDialogBtn {
            width: 110px;
            height: 30px;
            border: #000 solid 2px;
            border-radius: 5px;
            margin-top: 10px;
            color: #000;
            font-weight: bold;
            font-size: 14px;
            background-color: #e6e6e6;
            &:hover {
                cursor: pointer;
            }
        }
    }
    .qtLayerOrderDialogtitle {
        box-sizing: border-box;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 6px 10px;
        width: 100%;
        background-color: #284977;
        color: #fff;
        font-size: 18px;
        margin-bottom: 36px;
        div {
            width: 20px;
            height: 20px;
        }
    }
    .qtLayerOrderTree {
        overflow-y: auto;
        border: #909090 solid 2px;
        padding-top: 8px;
        width: 80%;
        height: 400px;
        margin: 0 auto;
        background-color: #fff;
        &::-webkit-scrollbar {
            background-color: #dadada;
            width: 8px;
            height: 2px;
        }

        &::-webkit-scrollbar-thumb {
            background: #c4c4c4;
        }
    }
}
</style>>
