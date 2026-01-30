<template>
    <div class="colorCampuManagementContent">
        <div class="colorCampuManagementBtn" @click="addCamp">新建阵营</div>
        <div class="colorCampuManagementTree">
            <div class="colorCampuManagementTreeItem" v-for="(item,index) in campuList" :key="index">
                <div class="colorCampuManagementTreeItemTitle"
                    :class="{
                        titleActive : titleActive === index && active === null,
                        titleTop: borderList.top.includes(item.id),
                        titleBottom: borderList.bottom.includes(item.id),
                    }" 
                    :id="item.id"
                    @contextmenu.prevent="itemContextmenu($event,item,[index])"  
                    @mousedown="titleMouserdown(index,item)"
                    @mousemove="titleMousermove(item, $event,index)"
                    @mouseup="titleMouserup(index,item)"
                >
                    <div class="CampuManagementTreeItemBtnBox" @click="childrenShow(item,index)">
                        <div class="CampuManagementTreeItemBtn" :style="`transform: rotate(${!item.isExpand ? 225 : 135}deg);`" ></div>
                    </div>
                    <div>阵营:</div>
                    <input class="CampuManagementTreeItemInput" ref="CampuManagementTreeItemInput" v-model="item.name" v-if="inputId === item.id"   @blur="changeCampName($event,item)"/>
                    <div v-else class="CampuManagementTreeItemName" @dblclick="inputId = item.id"> {{item.name}}</div>
                </div>
                <div class="colorCampuManagementTreeItemChildren" 
                    :id="itemChildren.id"
                    :class="{
                        activeItem : active === indexChildren && actives === index,
                        treeItemChildrenTop: borderList.top.includes(itemChildren.id),
                        treeItemChildrenBottom: borderList.bottom.includes(itemChildren.id),
                    }"
                    v-show="!item.isExpand" 
                    v-for="(itemChildren,indexChildren) in item.positionVOS"
                    :key="indexChildren" @dblclick="openInput(index,indexChildren)"
                    @mousedown="activeItem(index,indexChildren,itemChildren)"
                    @mousemove="mousemove(itemChildren, $event)"
                    @mouseup="mouseup(itemChildren, index,indexChildren)"
                >
                    <input class="treeItemChildrenInput" ref="treeItemChildrenInput" v-model="itemChildren.name" v-if="inputShow === index && inputShowIndex === indexChildren"  @change="itemNameChange(itemChildren)" @blur="closeInput"/>
                    <div class="treeItemChildrenName">{{itemChildren.name}}</div>
                </div>
            </div>
        </div>
        <!-- <div class="colorCampuManagementBottm">
            <div class="colorCampuManagementBtn sure">确定</div>
            <div class="colorCampuManagementBtn close" @click="close">取消</div>
        </div> -->
          <!-- 右击菜单 -->
            <qtContextMenu
                ref="qtContextMenu"
                :contextMenuList="contextMenuList"
                @contextMenuItemClick="contextMenuItemClick"
            />
    </div>
</template>
 
<script>
export default {
    props: ['CC'],
    data(){
        return{
            campuList:[],
            inputShow:false,
            inputShowIndex:null,
            active:null,
            actives:null,
            isMouseDownL:false,
            isDragging:false,
            borderList: {top:[],bottom:[]},
            selectData:[],
            contextMenuList:[[{ name: "删除阵营" },]],
            inputId:null,
            isWarningShown:false,
            titleActive:null,
            isMouseDownLs:false,
            isDraggings:false,
            checkIndex:null,
            lastItem:null,  //这里存放最后一个item  解决超出titleMouserup失效的问题
        }
    },
    watch:{
        inputId(){
            setTimeout(()=>{
                if(this.$refs.CampuManagementTreeItemInput && this.$refs.CampuManagementTreeItemInput[0]){
                    this.$refs.CampuManagementTreeItemInput[0].focus()
                }
            })
        },
        active(){
            setTimeout(()=>{
                if(this.$refs.treeItemChildrenInput && this.$refs.treeItemChildrenInput[0]){
                    this.$refs.treeItemChildrenInput[0].focus()
                }
            },400)
        },
        actives(){
            setTimeout(()=>{
                if(this.$refs.treeItemChildrenInput && this.$refs.treeItemChildrenInput[0]){
                    this.$refs.treeItemChildrenInput[0].focus()
                }
            },400)
        },
    },
    created(){
        this.CC.on('getStandpointList',e=>{ 
            e.forEach(item =>{
                item.isExpand = false
            })
            this.campuList = JSON.parse(JSON.stringify(e))
        })
        this.CC.on('getStandpointList',e=>{ 
            e.forEach(item =>{
                item.isExpand = false
            })
            this.campuList = JSON.parse(JSON.stringify(e))
        })
        this.CC.on('getAddCampId',e=>{ 
            this.inputId = e
        })
    },
    mounted() {
        document.addEventListener('mouseup', this.globalMouseUp);
    },
    beforeDestroy() {
        document.removeEventListener('mouseup', this.globalMouseUp);
    },
    methods:{
        //鼠标右键点击打开菜单
        itemContextmenu(e, item, index) {
            this.$refs.qtContextMenu.itemContextmenu(e, item, index);
        },
        contextMenuItemClick(item, contextMenu, e) {
            switch (item.name) {
                case "删除阵营":
                    if(this.campuList.length === 1){
                        this.$message.warning("至少需要存在一个阵营!")
                        return
                    }
                    this.CC.deleteCamp(contextMenu.item)
                    this.CC.delAfterGetList();
                break;
            }
        },
        openInput(index,indexChildren){
            this.inputShowIndex = indexChildren 
            this.inputShow = index
        },
        itemNameChange(item){
            this.inputShowIndex = null 
            this.inputShow = null
            let parmas = {
                color: item.color,
                textColor:item.textColor,
                id: item.id,
                name: item.name,
            };
            this.CC.H.saveOrUpdate(parmas).then((res) => {
                if (res.data.code == "200") {
                    this.$message.success("修改成功");
                    // this.CC.delAfterGetList();
                }
            });
        },
        close(){
            this.$emit("close")
        },
        closeInput() {
           this.inputShow = null
        },
        activeItem(index,indexChildren,item){
            this.titleActive = null
            this.isMouseDown = true
            this.active = indexChildren 
            this.actives = index
            this.selectData.push(item)
        },
        mousemove(item, event,index) {
            if (this.isMouseDown) {
                // if (!this.isWarningShown && this.campuList[this.actives].positionVOS.length === 1) {
                //     this.$message.warning("至少保留一个立场");
                //     this.isWarningShown = true; // 设置标志变量为true，确保警告信息只显示一次
                //     return;
                // }
                this.inputShow = null
                //只有触发mousemove才进行拖拽
                this.isDragging = true;
                //滑动到的节点
                this.borderList = { top: [],bottom: [],};
                const el = document.getElementById(item.id);
                const rect = el.getBoundingClientRect();
                const mouseY = event.clientY;
                if (mouseY < rect.top + rect.height / 2) {
                    this.borderList.top.push(item.id);
                } else {
                    this.borderList.bottom.push(item.id);
                }
            }
        },
        //鼠标抬起事件
        mouseup(item, index,indexChildren) {
            //isWarningShown 只有一条数据的时候 不能拖动
            if(this.isDragging && !this.isWarningShown ){
                this.campuList[this.actives].positionVOS.splice(this.active, 1);
                const dragDirection = this.borderList.top.includes(item.id) ? 'top' : 'bottom';
                // 更新节点顺序
                if (dragDirection === 'top') {
                    this.moveNode(index,indexChildren,'up',item);
                } else {
                    this.moveNode(index,indexChildren,'down',item);
                }
                this.active = null 
                this.actives = null
            }
            this.isMouseDown = false
            this.isDragging = false
            this.isWarningShown = false
            this.selectData = []
            this.borderList = {top: [],bottom: [],};
        },
        moveNode(index,indexChildren,position,item){
            // 获取要插入的位置
              const targetIndex = (position === 'down') ? indexChildren + 1 : indexChildren - 1;
            // 确保目标索引在有效范围内
            if (targetIndex >= 0 && targetIndex < this.campuList[index].positionVOS.length) {
                this.campuList[index].positionVOS.splice(targetIndex, 0, this.selectData[0]);
            } 
            else {
                // 如果目标索引超出范围，直接添加到最后
                if (position === 'down') {
                    this.campuList[index].positionVOS.push(this.selectData[0]);
                } else {
                    this.campuList[index].positionVOS.unshift(this.selectData[0]);
                }
            }
            this.selectData[0].campId = item.campId
            this.campuList[index].positionVOS.forEach(item=>{
                item.derivedColor = JSON.stringify(item.derivedColor)
            })
            this.CC.H.saveOrUpdateBatches(this.campuList[index].positionVOS).then((res) =>{
                this.CC.delAfterGetList();
            })
            
        },
        addCamp(){
            this.CC.addCamp(null,"新增阵营",null,3)
            this.CC.delAfterGetList();
            setTimeout(()=>{
                if(this.$refs.CampuManagementTreeItemInput && this.$refs.CampuManagementTreeItemInput[0]){
                    this.$refs.CampuManagementTreeItemInput[0].focus()
                }
            },1000)
        },
        childrenShow(item,index){
            item.isExpand = !item.isExpand
         
        },
        changeCampName(e,item){
            if(item.name.trim() == ""){
                this.$message.warning("重命名不可以为空!")
            }else{
                this.CC.addCamp(null,item.name,item.id,null)
                this.inputId = null
            }
        },
        //阵营拖拽
        titleMouserdown(index,item){
            this.isMouseDownLs = true
            this.selectData.push(item)
            this.checkIndex = index
            this.titleActive = index
            this.active = null
        },
        titleMousermove(item,event,index){
            if (this.isMouseDownLs) {
                //只有触发mousemove才进行拖拽
                this.isDraggings = true;
                //滑动到的节点
                this.borderList = { top: [],bottom: [],};
                const el = document.getElementById(item.id);
                const rect = el.getBoundingClientRect();
                const mouseY = event.clientY;
                if (mouseY < rect.top + rect.height / 2) {
                    this.borderList.top.push(item.id);
                } else {
                    this.borderList.bottom.push(item.id);
                }
                if(index + 1 === this.campuList.length){
                    this.lastItem = item
                }
            }
        },
        titleMouserup(index,item){
            if (this.isDraggings) {
                const [movedItem] = this.campuList.splice(this.checkIndex, 1);
                const dragDirection = this.borderList.top.includes(item.id) ? 'top' : 'bottom';
                let nowIndex = null
                this.campuList.forEach((campuListItem,campuListIndex)=>{
                    if(campuListItem.id === item.id){
                        nowIndex = campuListIndex
                    }
                })
                const targetIndex = dragDirection === 'top' ? nowIndex : nowIndex + 1;
                if (targetIndex >= 0 && targetIndex < this.campuList.length) {
                    this.campuList.splice(targetIndex, 0, movedItem);
                } 
                else {
                    // 如果目标索引超出范围，直接添加到最后
                    if (dragDirection === 'top') {
                        this.campuList.unshift(movedItem);
                    } else {
                        this.campuList.push(movedItem);
                    }
                }
                this.campuList.forEach((campuListItem,campuListIndex)=>{
                    campuListItem.order = campuListIndex 
                })
                this.CC.H.bulkEditCamp(this.campuList).then(res=>{
                    if (res.data.code == "200") {
                        this.$message.success("修改成功");
                        this.CC.delAfterGetList();
                    }
                })
                this.titleActive = null
            }
            this.isMouseDownLs = false
            this.isDraggings = false
            this.selectData = []
            this.borderList = {top: [],bottom: [],};
        },
        globalMouseUp(event){
            if (this.isMouseDownLs) {
                this.titleMouserup(this.checkIndex,this.lastItem);
            }
        },
    }
};
</script>

<style scoped lang="scss">
    .colorCampuManagementContent{
        padding: 20px;
        .colorCampuManagementBtn{
            text-align: center;
            padding: 3px 0px;
            cursor: pointer;
            background: #e6e6e6;
            user-select: none;
            border: 1px solid grey;
            border-radius: 8px;
            width: 50%;
        }
        .colorCampuManagementTree{
            // display: flex;
            // flex-direction: column;
            margin-top: 20px;
            background: #fff;
            border: 1px solid grey;
            overflow-y: auto;
            height: 400px;
            position: relative;
            padding: 10px;
            .colorCampuManagementTreeItem {
                user-select: none;
                .titleActive{
                    background: #ffe699;
                }
                .titleTop {
                    border-top: #0d5da4 solid 2px;
                }
                .titleBottom {
                    border-bottom: #0d5da4 solid 2px;
                }
                .colorCampuManagementTreeItemTitle{
                    display: flex;
                    align-items: center;
                    cursor: pointer;
                    font-weight: 600;
                    position: relative;
                    padding: 0 5px;
                    .CampuManagementTreeItemBtnBox{
                        padding: 10px 10px;
                        height: 100%;
                        .CampuManagementTreeItemBtn{
                            width: 6px;
                            height: 6px;
                            border-left: 1px solid #303030;
                            border-top: 1px solid #303030;
                        }
                    }
                    .CampuManagementTreeItemName{
                        width: 50%;
                        white-space: nowrap; 
                        overflow: hidden; 
                        text-overflow: ellipsis;
                    }
                    .CampuManagementTreeItemInput{
                        width: 50%;
                        position: absolute;
                        left: 32%;
                        box-sizing: border-box;
                        outline: none;
                    }

                }
                .colorCampuManagementTreeItemChildren{
                    padding:5px 0 5px 30px;
                    cursor: pointer;
                    position: relative;
                    user-select: none;
                    .treeItemChildrenInput{
                        position: absolute;
                        width: 40%;
                        box-sizing: border-box;
                        outline: none;
                    }
                    .treeItemChildrenName{
                        width: 40%;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        white-space: nowrap;
                    }
                }
                .activeItem{
                    background: #ffe699;
                }
                .treeItemChildrenTop {
                    border-top: #0d5da4 solid 2px;
                }
                .treeItemChildrenBottom {
                    border-bottom: #0d5da4 solid 2px;
                }
            }
            &::-webkit-scrollbar{
                width: 6px;
            }
            &::-webkit-scrollbar-thumb{
                background: #ccc;
            }
        }
        .colorCampuManagementBottm{
            display: flex;
            align-items: center;
            justify-content: space-evenly;
            margin-top: 20px;
            .sure{
                height: 25px;
                line-height: 25px;
                width: 35%;
            }
            .close{
                height: 25px;
                line-height: 25px;
                width: 35%;
            }
        }
    }
</style>