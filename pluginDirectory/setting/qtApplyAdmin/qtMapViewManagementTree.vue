<template>
    <div style="user-select: none">
        <div class="qtMapViewTreeWrapper" v-for="(item, index) in treeData" :key="index" >
            <div
                :id="item.id"
                :class="{
                    qtMapViewTreeItem: true,
                    qtMapViewTreeRowchildren: !item.children,
                    qtMapViewTreeRowbg: bgList.includes(item.id),
                    qtMapViewTreeRowparent: item.children,
                    qtMapViewTreeBorderTop: borderList.top.includes(item.id),
                    qtMapViewTreeBorderBottom: borderList.bottom.includes(item.id),
                }"
                @mousedown="mousedown(item, $event)"
                @click.prevent="NodeClick(item, index, $event),ExpandClick(item)"
                @contextmenu.prevent="contextmenu(item, $event)"
                @mousemove="mousemove(item, $event)"
                @mouseup="mouseup(item, index)"
                @dblclick="changeName(item)"
            >
                <!-- 展开收起按钮-->
                <div class="qtMapViewTreeBtnContainer" v-if="item.children">
                    <div 
                        :class="{
                            qtMapViewTreeBtn:true,
                            qtMapViewTreeExpandBtn:expandIds.includes(item.id),
                            qtMapViewTreeCollapseBtn:!expandIds.includes(item.id)
                        }">
                    </div>
                </div>
                <div v-else class="qtMapViewTreeBtnElse"></div>
                <div v-if="nodeEdit && nodeInfo.id === item.id" >
                    <input
                        v-if="nodeEdit && nodeInfo.id === item.id"
                        ref="changeInput"
                        :class="item.id"
                        style="outline:none;"
                        type="text"
                        v-model="nodeInfo.name"
                        @blur="InputBlur()"
                        @keyup.enter="$event.target.blur()"
                        autofocus
                    />
                </div>
                <div v-show="!nodeEdit||nodeInfo.id!=item.id">
                    {{ item.name }}
                </div>
            </div>
            <qtMapViewTree
                v-show="expandIds.includes(item.id)"
                :treeData="item.children"
                :http="http"
                :baseUrl="baseUrl"
                :maptree="maptree"
            />
        </div>
    </div>
</template>
<script>
import pluginsManager from "@p/js/manager";

export default {
    name: "qtMapViewTree",
    props: ["treeData", "http", "baseUrl", "maptree"],
    data() {
        return {
            startIndex:"",
            isDragging: false,
            isMouseDown: false,
            mapViewTreeData: [],
            expandIds: [],
            NewNodeName: "",
            nodeEdit: false,
            nodeInfo: { id:''},
            bgList: [],
            selectList: [],
            selectList: "",
            endIndex: "",
            borderList: { top: [],bottom: []},
        };
    },
    created() {
        this.TB = pluginsManager.addClass({ 
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'toolbar'
        })
        this.MV = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: "mapViewAdmin",
        });
        this.MV.on("NewNodeNameChange", (e) => {
            this.NewNodeName = e;
        });
        this.MV.on("nodeEditChange", (e) => {
            this.nodeEdit = e;
        });
        this.MV.on("nodeInfoChange", (e) => {
            this.nodeInfo = e;
        });
        this.MV.on("bgListChange", (e) => {
            this.bgList = e;
        });
        this.MV.on("selectListChange", (e) => {
            this.selectList = e;
        });
        this.MV.on("borderListChange", (e) => {
            this.borderList = e;
        });
        this.MV.on("endIndexChange", (e) => {
            this.endIndex = e;
        });
        this.MV.on("isMouseDownChange", (e) => {
            this.isMouseDown = e;
        });
        this.MV.on("isDraggingChange", (e) => {
            this.isDragging = e;
        });
    },
    watch: {
        nodeEdit(newval, oldval) {
            setTimeout(()=>{
                if(this.$refs.changeInput && this.$refs.changeInput[0]){
                    this.$refs.changeInput[0].focus()
                }
            })
        },
    },
    methods: {
        InputBlur() {
            this.MV.viewSaveOrUpdate(this.nodeInfo);
            this.MV.changeClassData('nodeEdit',false);
        },
        //鼠标移动事件
        mousemove(item, event) {
            if (this.isMouseDown && !this.nodeEdit) {
                if (this.selectList.length) {
                    //只有触发mousemove才进行拖拽
                    this.isDragging = true;
                    this.MV.changeClassData('isDragging',this.isDragging);
                    //滑动到的节点
                    this.borderList = { top: [],bottom: [],};
                    this.MV.changeClassData('borderList',this.borderList);
                    const el = document.getElementById(item.id);
                    const rect = el.getBoundingClientRect();
                    const mouseY = event.clientY;
                    if (mouseY < rect.top + rect.height / 2) {
                        this.borderList.top.push(item.id);
                        this.MV.changeClassData('borderList',this.borderList);
                    } else {
                        this.borderList.bottom.push(item.id);
                        this.MV.changeClassData('borderList',this.borderList);
                    }
                }
            }
        },
        //鼠标抬起事件
        mouseup(item, index) {
            this.MV.changeClassData('isMouseDown',false);
            //之后进行拖拽时，才触发mouseup，单纯的click的点击事件不触发
            if (this.isDragging) {
                this.MV.changeClassData('endIndex',index);
                if (this.selectList.length == 0) {
                    return;
                }
                if (this.selectList.includes(item)) {
                    this.borderList = {top: [],bottom: [],};
                    this.MV.changeClassData('bgList',[]);
                    this.MV.changeClassData('borderList',this.borderList);
                    this.isDragging = false;
                    this.MV.changeClassData('isDragging',this.isDragging);
                    return;
                }
                this.selectList.forEach((v) => {
                    this.maptree[this.selectList[0].type].children =
                        this.maptree[this.selectList[0].type].children.filter((i) => {
                                return v.id != i.id;
                        });
                });
                //判断是否拖拽到当前分类
                if (this.selectList[0].type === item.type) {
                    this.maptree[this.selectList[0].type].children.forEach((i, index) => {
                            if (i.id == item.id) {
                                this.MV.changeClassData('endIndex',index);
                            }
                        }
                    );
                    this.maptree[this.selectList[0].type].children.splice(this.borderList.top.includes(item.id)? this.endIndex: this.endIndex + 1, 0 ,...this.selectList);
                }else {
                    if (item.children) {
                        this.selectList.forEach((e) => {
                            e.type = item.id;
                        });
                        this.maptree[this.selectList[0].type].children.push(...this.selectList);
                    }else {
                        this.selectList.forEach((e) => {
                            e.type = item.type;
                        });
                        this.maptree[this.selectList[0].type].children.splice(this.borderList.top.includes(item.id)? this.endIndex: this.endIndex + 1, 0 ,...this.selectList);
                    }
                }
                this.MV.ViewsDragg(this.maptree[this.selectList[0].type].children);
                this.selectList = [];
                this.borderList = {top: [],bottom: [],};
                // this.MV.changeClassData('bgList',[]);
                this.MV.changeClassData('borderList',this.borderList);
                this.MV.changeClassData('selectList',this.selectList);
                this.isDragging = false;
                this.MV.changeClassData('isDragging',this.isDragging);
            }
        },
        //鼠标按下事件
        mousedown(item,event) {
            //判断是否是叶子节点
            if (item.children) {
                return;
            }
            if (event.button == 0) {
                this.MV.changeClassData('isMouseDown',true);
            }
        },
        //节点点击事件
        NodeClick(item, index, event) {
            event.preventDefault();
            if(item.id !== this.nodeInfo.id ){
                this.nodeEdit = false
            }
            // 按下右键return
            if (event.button != 0) {
                return;
            }
            //重复点击当前节点，return
            if (this.selectList.includes(item)) {
                this.selectList = [];
            }
            //判断是否是叶子节点
            if (item.children) {
                return;
            }
            //判断是否点击了ctrl
            if (!event.ctrlKey) {
                this.selectList = [];
                this.bgList = [];
                this.MV.changeClassData('bgList',this.bgList);
                this.MV.changeClassData('selectList',this.selectList);
            }
            const indexarr = [];
            indexarr.push(index);
            this.bgList.push(item.id);
            item.index = index;
            this.selectList.push(item);
            this.MV.changeClassData('startIndex',indexarr[0]);
            this.MV.changeClassData('bgList',this.bgList);
            this.MV.changeClassData('selectList',this.selectList);
            //打开视图
             this.TB.MU.openSecondView(item)
        },
        //展开收起按钮点击事件
        ExpandClick(item) {
            if (this.expandIds.includes(item.id)) {
                this.expandIds = this.expandIds.filter((i) => i !== item.id);
                return;
            }
            if (item.children && item.children.length) {
                this.ExpandClick(item.children);
            }
            this.expandIds.push(item.id);
        },
        //右键菜单栏
        contextmenu(item, event) {
            this.MV.ChangeDialogVisble(true, event);
            this.MV.changeClassData('nodeInfo',item);
        },
        changeName(item){
            if(item.type === "0" || item.type === "1" || item.type === "2" ){
                this.nodeInfo.id = item.id
                this.nodeInfo.name = item.name
                this.MV.changeClassData('nodeEdit',true);
            }
        }
    },
};
</script>
<style scoped lang='scss'>
.qtMapViewTreeWrapper {
    position: relative;
    .qtMapViewTreeItem {
        display: flex;
    }
    input {
        height: 20px;
        font-size: 16px;
    }
    .qtMapViewTreeBtnContainer{
        width: 20px;
        height: 30px;
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        user-select: none;
        .qtMapViewTreeBtn {
            width: 6px;
            height: 6px;
            border-left: 1px solid #303030;
            border-top: 1px solid #303030;
        }
        .qtMapViewTreeExpandBtn{
            transform: rotate(225deg);
        }
        .qtMapViewTreeCollapseBtn{
            transform: rotate(135deg);
        }
    }
     .qtMapViewTreeBtnElse {
            width: 8px;
            margin-right: 10px;
            margin-left: 10px;
            height: 8px;
    }
    .qtMapViewTreeRowparent {
        display: flex;
        align-items: center;
        cursor: pointer;
        font-weight: 600;
    }
    .qtMapViewTreeRowchildren {
        display: flex;
        align-items: center;
        cursor: pointer;
        font-weight: normal;
        margin-left: -6px;
        height: 30px;
        padding-left: 10px;
    }
    .qtMapViewTreeRowbg {
        background-color: #ffe699;
    }
    .qtMapViewTreeBorderTop {
        border-top: #0d5da4 solid 2px;
    }
    .qtMapViewTreeBorderBottom {
        border-bottom: #0d5da4 solid 2px;
    }
}


</style>