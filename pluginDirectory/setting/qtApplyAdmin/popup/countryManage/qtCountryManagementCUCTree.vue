<template>
    <div class="qtCountryManagementCUCTreeWrapper">
        <div class="qtCountryManagementCUCTreeContainer">
            <div v-for="(item, index) in treeData" :key="index">
                <div
                    :id="item.id"
                    :class="{
                        qtCountryManagementCUCTreeItem: true,
                        qtCountryManagementCUCChildren: !item.children,
                        qtCountryManagementCUChildrenSelected:selectList.includes(item),
                        qtCountryManagementTopBorder:borderList.top.includes(item),
                        qtCountryManagementBottomBorder:borderList.bottom.includes(item),
                    }"
                    @contextmenu.prevent="itemContextmenu($event, item, index)"
                    @click="NodeClick(item, $event),ExpandClick(item)"
                    @mousedown="MouseDown(item, $event, index)"
                    @mousemove="MouseMove(item, $event)"
                    @mouseup="MouseUp(item, $event, index)"
                    @dblclick="changeNmae(item)"
                >
                    <div class="qtCountryManagementCUCTreebtnWrapper" v-if="item.children">
                        <div class="qtCountryManagementBtn" :style="`transform: rotate(${expandIds.includes(item.id) ? 225 : 135}deg);`"></div>
                    </div>
                    <div v-if="renameType == true && reNameObj.id == item.id">
                        <input
                            type="text"
                            ref="nameInput"
                            v-model="reNameObj.name"
                            :class="item.id"
                            @blur="InputBlur"
                            @keyup.enter="$event.target.blur()"
                        />
                    </div>
                    <div class="qtCountryManagementName" v-else>
                        {{ item.name }}
                    </div>
                </div>
                <qtCountryManagementCUCTree v-show="expandIds.includes(item.id)"  :treeZIndex="treeZIndex + 1" :treeData="item.children" :userNationList="userNationList"/>
            </div>
        </div>
    </div>
</template>
<script>
import pluginsManager from "@p/js/manager";

export default {
    name: "qtCountryManagementCUCTree",
    // props: ["http", "baseUrl", "treeData", "userNationList","treeZIndex"],
    props: {
        http: { type: Function, default: () => { return function () {}; } },
        baseUrl: { type: Object, default: () => { return {}; } },
        treeZIndex: { type: Number, default: () => { return 0; } },
        treeData: { type: Array, default: () => { return []; } },
        userNationList:{ type: Array },
    },
    data() {
        return {
            expandIds: [],
            selectList: [],
            renameType: true,
            reNameObj: { id: "" },
            isDragge: false,
            borderList: { top: [], bottom: [] },
            isMouseMove: false,
        };
    },
    watch:{
        reNameObj(){
            setTimeout(()=>{
                if(this.$refs.nameInput && this.$refs.nameInput[0]){
                    this.$refs.nameInput[0].focus()
                }
            })
        }
    },
    created() {
        this.CM = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: "countryManagement",
        });
        this.CM.on("selectListChange", (e) => {
            this.selectList = e;
        });
        this.CM.on("renameTypeChange", (e) => {
            this.renameType = e;
        });
        this.CM.on("reNameObjChange", (e) => {
            this.reNameObj = e;
        });
        this.CM.on("isDraggeChange", (e) => {
            this.isDragge = e;
        });
        this.CM.on("borderListChange", (e) => {
            this.borderList = e;
        });
        this.CM.on("isMouseMoveChange", (e) => {
            this.isMouseMove = e;
        });
    },
    methods: {
        Empty(){
            this.CM.changeClassData("isDragge", false);
            this.CM.changeClassData("borderList", { top: [], bottom: [] });
            this.CM.changeClassData("isMouseMove", false);
        },
        MouseDown(item, e, index) {
            if (item.children) {
                return;
            }
            this.CM.changeClassData("isDragge", true);
        },
        MouseMove(item, e) {
            if (!this.isDragge) {
                return;
            }
            if(this.selectList.length==0){
                return
            }
            this.CM.changeClassData("isMouseMove", true);
            this.CM.changeClassData("borderList", { top: [], bottom: [] });
            const el = document.getElementById(item.id);
            const rect = el.getBoundingClientRect();
            const mouseY = e.clientY;
            if (mouseY < rect.top + rect.height / 2) {
                this.borderList.top.push(item);
            } else {
                this.borderList.bottom.push(item);
            }
            this.CM.changeClassData("borderList", this.borderList);
        },
        MouseUp(item, e, index) {
            if (!this.isMouseMove || item.children || this.selectList == []) {
                this.Empty()
                return;
            }
            if (item.type != this.selectList[0].type||this.selectList.includes(item)) {
                this.Empty()
                return;
            }
            this.selectList.forEach((i) => {
                this.userNationList[item.type - 1].children = this.userNationList[item.type - 1].children.filter((v) => { return v.id != i.id });
            });
            this.userNationList[item.type - 1].children.forEach((i, index) => {
                if (i.id == item.id) {
                    this.endIndex=index
                }
            })
            this.userNationList[item.type - 1].children.splice( this.borderList.top.includes(item) ? this.endIndex: this.endIndex+1,0,...this.selectList);
            const objList=[
                ...this.userNationList[item.type - 1].children
            ]
            this.CM.saveUserNation(objList).then(res=>{
                
            })
            this.Empty()
        },
        InputBlur() {
            if(this.reNameObj.name.trim() == ""){
                this.$message.warning("重命名不可以为空!")
            }else{
                this.CM.saveUserNation([this.reNameObj]).then((res) => {
                    this.CM.changeClassData("renameType", false);
                    this.CM.getUserNationList();
                });
            }
            
        },
        NodeClick(item, e) {
            if (item.children) {
                return;
            }
            if (!e.ctrlKey) {
                this.selectList = [];
            }
            this.selectList.push(item);
            this.CM.changeClassData("selectList", this.selectList);
        },
        ExpandClick(item) {
            if (this.expandIds.includes(item.id)) {
                this.expandIds = this.expandIds.filter((i) => i != item.id);
            } else {
                this.expandIds.push(item.id);
            }
        },
        itemContextmenu(e, item, index) {
            this.$bus.$emit("qtCountryitemContextmenu", e, item, index);
        },
        changeNmae(item){
            if(this.treeZIndex){
                this.CM.changeClassData('renameType',true)
                this.CM.changeClassData('reNameObj',item)
            }
        },
    },
};
</script>

<style lang='scss' scoped>
.qtCountryManagementCUCTreeWrapper {
    user-select: none;
    width: 100%;
    background-color: #fff;
    .qtCountryManagementCUCTreeItem {
        padding-left: 10px;
        display: flex;
        font-size: 16px;
        font-weight: bold;
        margin-top: 10px;
        align-items: center;
        cursor: pointer;
        input{
            width: 100%;
            height: 25px;
            outline: none;
            font-size: 16px;
            width: 100px;
        }
        .qtCountryManagementBtn {
            width: 6px;
            height: 6px;
            border-left: 1px solid #303030;
            border-top: 1px solid #303030;
            margin-right: 6px;
        }
        .qtCountryManagementName {
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
    }
    .qtCountryManagementCUCChildren {
        margin-top: 0px;
        padding-left: 40px;
        height: 40px;
        font-weight: normal;
        &:hover {
            cursor: pointer;
        }
    }
    .qtCountryManagementTopBorder {
        border-top: blue solid 1px;
    }
    .qtCountryManagementBottomBorder {
        border-bottom: blue solid 1px;
    }
    .qtCountryManagementCUChildrenSelected {
        background-color: #ffe699;
    }
}
</style>