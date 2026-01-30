<template>
    <div class="statisticalChartThemesTreeWrapper">
        <qtStatisticalChartThemesTreeItem 
            :treeData="treeData"
            :SCT="SCT" 
            :selectNodeIndex="selectNodeIndex"
            :isDragging="isDragging" 
            :bottomFlag="bottomFlag" 
            :checkIds="checkIds"
            @selectNodeChange="selectNodeChange"
            @itemSelectChange="itemSelectChange"
            @itemContextmenu="itemContextmenu"
            @setIsDragging="setIsDragging" 
            @treeRowMouseMove="treeRowMouseMove"
        />
        <qtContextMenu
            ref="qtContextMenu"
            contextMenuType="contextMenuType"
            :contextMenuList="contextMenuList"
            :contextMenuTypeConfig="['classify','chart','share']"
            @contextMenuItemClick="contextMenuItemClick"/>
    </div>
</template> 

<script>

import qtStatisticalChartThemesTreeItem from "./treeItem.vue";

export default {
    components: { qtStatisticalChartThemesTreeItem },
    props: [ "SCT"],
    data() {
        return {
            treeData: [],
            dragTargetId: '',//鼠标落下的id
            treeRowMouseMoveId: "",// 鼠标移动时划过的下标
            isDragging: false,
            bottomFlag: 'bottom', //移动到节点 top bottom in
            treeDataMap: {},
            selectNodeIndex: [],
            contextMenuList: [
                [ { name: "新建分类" }, { type: "Dashline" },{ name: "重命名" },{ type: "Dashline" },{ name: "导入" },{ type: "Dashline" },{ name: "删除" }],
                [{ name: "编辑" }, { type: "Dashline" }, { name: "重命名" }, { name: "共享" }, { name: "导出" }, { type: "Dashline" }, { name: "导入" }, { type: "Dashline" }, { name: "删除" }],
                [{ name: "取消共享" }, { type: "Dashline" }, { name: "取消所有共享" },]
            ],
            checkIds:[],
        };
    },
    created () { 

        // 交互上专题图表树的创建, 在数据后，所以直接取一下数据
        try {
            this.treeData = JSON.parse(JSON.stringify(this.SCT.D.treeData));
            this.checkIds = this.SCT.JU.scene.getBindListBySource('statisticalChart').map(v=>v.bind_id)
        } catch (error) {
            console.log(error);
        }        
        this.SCT.on('statisticalChartThemesTreeDataChange',e=>{ this.treeData = e;})
        this.SCT.JU.scene.on('sceneUserInfoMapChange', e => {
            this.checkIds = this.SCT.JU.scene.getBindListBySource('statisticalChart').map(v=>v.bind_id)
        })
        this.SCT.on('statisticalChartHideChange', (obj) => {
            this.itemSelectChange(obj,false)
        })
    },
    methods: {
        selectNodeChange(indexs, item) {
            this.selectNodeIndex = [];
            this.selectNodeIndex.push(indexs);
        },
        itemContextmenu(e, item, indexs) {
            this.contextMenuTarget = e.currentTarget;
            indexs.length===2?item.contextMenuType="classify": indexs.length>2?item.contextMenuType="chart":""
            this.$refs.qtContextMenu.itemContextmenu(e, item, indexs); 
        },
        contextMenuItemClick(item, contextMenu, e) {
            switch (item.name) {
                case "编辑":
                    this.$parent.chartItemEdit(contextMenu.item)
                    break;
                case "删除":
                    if(contextMenu.item.contextMenuType === 'classify' && contextMenu.item.children && contextMenu.item.children.length){
                        this.$message.warning("此分类含有子节点,不能删除!")
                        return
                    }
                    this.SCT.D[contextMenu.item.contextMenuType+"Delete"](contextMenu.item.id)
                    break;
                case "重命名":
                    const dom = this.contextMenuTarget.getElementsByClassName("treeExpandRowName")[0]
                    this.resetName(e,dom,contextMenu.item,true)
                    break
            }
        },
        setContextMenu(isDel){
            if(isDel){
                this.contextMenuList = [
                                            [ { name: "新建分类" }, { type: "Dashline" },{ name: "重命名" },{ type: "Dashline" },{ name: "导入" },{ type: "Dashline" },{ name: "删除" }],
                                            [{ name: "编辑" }, { type: "Dashline" }, { name: "重命名" }, { name: "共享" }, { name: "导出" }, { type: "Dashline" }, { name: "导入" }, { type: "Dashline" }, { name: "删除" }],
                                            [{ name: "取消共享" }, { type: "Dashline" }, { name: "取消所有共享" },]
                                        ]
            }else {
                 this.contextMenuList = [
                                            [ { name: "新建分类" }, { type: "Dashline" },{ name: "重命名" },{ type: "Dashline" },{ name: "导入" }],
                                            [{ name: "编辑" }, { type: "Dashline" }, { name: "重命名" }, { name: "共享" }, { name: "导出" }, { type: "Dashline" }, { name: "导入" }],
                                            [{ name: "取消共享" }, { type: "Dashline" }, { name: "取消所有共享" },]
                                        ]
            }
        },
        resetName(event, dom, item , isShowOldName) {
            const that = this
            event.preventDefault();
            //获取div的文本
            let oldHtml = dom.innerText;
            //创建input输入框并赋予属性值
            dom.childNodes[0].data = ""
            let newInput = document.createElement("input");
            newInput.type = "text";
            isShowOldName ? (newInput.value = oldHtml) : (newInput.value = "");
            newInput.style.fontSize = "16px";
            newInput.style.padding = "5px";
            newInput.style.outline = "none";
            newInput.style.boxSizing = "border-box";
            newInput.style.width = "100%";
            //将input置入div中
            dom.appendChild(newInput);
            newInput.focus();
            document.addEventListener("keydown", keyDownMethod);
            //input失焦事件
            newInput.onblur = function () {
                document.removeEventListener("keydown", keyDownMethod);
                if (newInput.value !== "") {
                    dom.removeChild(newInput)
                    dom.childNodes[0].data = newInput.value
                    item.name=newInput.value;
                    that.SCT.D.chartUpdate(item);
                } else {
                    dom.innerHTML = oldHtml;
                }
            };
            function keyDownMethod(event) {
                if (event.code === "Enter" || event.code === "Escape") {
                    newInput.blur();
                }
            }
        },
        itemSelectChange(item,flag) {
            let nodes = [{ bind_id: item.id}]
            if (flag) {
                this.checkIds.push(item.id)
                this.SCT.JU.scene.bindNodesToScene(nodes,'statisticalChart')
            } else {
                this.checkIds=this.checkIds.filter(id=>id!==item.id)
                this.SCT.JU.scene.unBindNodesToScene(nodes,'statisticalChart')
            }
        },
        flatteningTreeData(list, obj = {}) {
            list.forEach(item => {
                if (item.children && item.children.length) {
                this.flatteningTreeData(item.children, obj)
                }
                obj[item.id] = item
            });
            return obj
        },
        setIsDragging(flag, id, indexs) {
           
        },
    
        treeRowMouseMove(e, item, indexs, isMoveToChildren) {
           
        },
    },
};
</script>

<style lang="scss" scoped>
.statisticalChartThemesTreeWrapper {
  width: 100%;
}
</style>