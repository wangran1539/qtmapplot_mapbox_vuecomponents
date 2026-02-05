<template>
    <div class="warningRulesTreeWrapper">
        <div v-for="(item, index) in treeData" :key="index">
            <div
                :class="{
                    warningRulesTreeItem: true,
                    warningRulesTreeItemChildren: !item.children,
                    warningRulesTreeSelected: selectList.includes(item),
                }"
                @click="nodeClick($event, item, index)"
                @contextmenu.prevent="itemContextMenu($event, item, index)"
            >
                <div class="warningRulesTreebtnWrapper" v-if="item.children">
                    <div class="warningRulesTreeBtn" :style="`transform: rotate(${expandIds.includes(item.id) ? 225 : 135}deg);`"></div>
                </div>
                <div v-if="item.id == reNameObj.id">
                    <input
                        type="text"
                        v-model="item.name"
                        @blur="InputBlur(item)"
                        @keyup.enter="$event.target.blur()"
                    />
                </div>
                <div v-else class="warningRulesTreeNameWrapper">
                    <div class="warningRulesTreeName" v-if="item.children">
                        {{ item.name }}
                    </div>
                    <div class="warningRulesTreeName" v-else>
                        <div>{{ index + 1 }} {{ item.name }}</div>
                        <div>
                            {{ item.alertLevel }}级
                            <el-switch
                                v-model="item.status"
                                active-color="#4290f7"
                                inactive-color="#e6e6e6"
                                :active-value='1'
                                :inactive-value='0' 
                                @change="(val)=>{switchChange(val,item)} "
                            />
                        </div>
                    </div>
                </div>
            </div>
            <warningRulesTree
                v-show="expandIds.includes(item.id)"
                :treeData="item.children"
                :selectList="selectList"
                :MW="MW"
                @treeEvent="treeEvent"
            />
        </div>
    </div>
</template>

<script>
export default {
    name: "warningRulesTree",
    props: ["treeData", "selectList", "MW"],
    data() {
        return {
            expandIds: [],
            reNameObj: { id: "", name: "",},
            warnIdList:[],
            ws: null, // 存储当前的 WebSocket 实例 用于后面的关闭
            pollInterval:null, //定时器的存储 用于打开关闭定时器
        };
    },
    created() {
        this.MW.on("reNameObjChange", (e) => {
            this.reNameObj = e;
        });
    },
    beforeDestroy() {
        this.stopPolling();
    },
    methods: {
        InputBlur(item) {
            if (item.children) {
                const obj = {
                    id: item.id,
                    name: item.name,
                };
                this.MW.H.upsertRuleCategory(obj).then((res) => {
                    this.MW.refreshTree();
                });
            } else {
                const obj = { ...item,};
                this.MW.H.upsertRule(obj).then((res) => {
                    this.MW.refreshTree();
                });
            }
            this.MW.changeData("reNameObj", { id: "", name: "" });
        },
        nodeClick(e, item) {
            this.treeEvent({ type: "nodeClick", val: { e: e, item: item } });
            this.ExpandClick(item)
        },
        treeEvent({ type, val }) {
            this.$emit("treeEvent", { type, val });
        },
        itemContextMenu(e, item, index) {
            this.$bus.$emit("warningRulesitemContextmenu", {e: e,item: item,index: index,});
        },
        switchChange(tag,item) {
           this.startOrStop()
            let wsUrl="ws://192.168.3.217:9990/qtdistribution?subscribeType="
            if(tag){
                this.warnIdList.push(item.id)
            }else{
                this.warnIdList=this.warnIdList.filter(i=>i!=item.id)
            }
            this.warnIdList.map((idItem,index)=>{
                index===this.warnIdList.length-1?wsUrl+=idItem:wsUrl+=idItem+','
            })
            if (this.ws && this.ws.readyState === WebSocket.OPEN) {
                this.ws.close();
            }
            const ws = new WebSocket(wsUrl)
            this.ws = ws; // 更新当前的 WebSocket 实例
            ws.onopen=(e)=>{
                console.log("预警信息连接成功");
            }
            ws.onmessage=(e)=>{
                if(ws.readyState === WebSocket.CLOSED || ws.readyState === WebSocket.CLOSING){
                    console.log("关闭不需要处理的消息");
                    return
                }
                // 格式 XX:XX 1级  JAL573进入XXX区域  
                const val=`${this.MW.U.parseTime(new Date(JSON.parse(e.data).time).toLocaleString(),'{h}:{i}' )} ${JSON.parse(e.data).alertLevel}级 ${this
                .setName(JSON.parse(e.data).fields.attributes.flight)}${this.getType(JSON.parse(e.data).alertType)}了${JSON.parse(e.data).name}区域`
                this.$bus.$emit('changeWarnList',val)
            }
            ws.onclose=(e)=>{
                console.log("关闭这次连接");
            }
        },
        ExpandClick(item) {
            if (this.expandIds.includes(item.id)) {
                this.expandIds = this.expandIds.filter((i) => i != item.id);
            } else {
                this.expandIds.push(item.id);
            }
        },
        getType(val){
            let type = null
            if(val==="1"){
                type="进入"
            }else if(val==="2"){
                type="离开"
            }else{
                type="靠近"
            }
            return type
        },
        startOrStop(){
            const allStatusZero = this.treeData.every(element => element.status === 0);
            if (allStatusZero) {
               this.MW.H.stopGetDataList()
               this.stopPolling()
            } else {
                this.MW.H.startGetDataList()
                this.startPolling()
            }
        },

        startPolling() {
            if (!this.pollInterval) {
            this.pollInterval = setInterval(() => {
                this.startOrStop();
            }, 0.9 * 60 * 1000); //  没两分钟这里就自动关闭了 所以每1.5分钟循环请求一下
            }
        },
        stopPolling() {
            if (this.pollInterval) {
            clearInterval(this.pollInterval);
            this.pollInterval = null;
            }
        },
        setName(val){
            return val? val : "NOT0001"
        }
        
    },
};
</script>

<style lang='scss' scoped>
.warningRulesTreeNameWrapper {
    width: 100%;
}
.warningRulesTreeWrapper {
    user-select: none;
    input {
        height: 20px;
        font-size: 16px;
    }
    width: 100%;
    background-color: #fff;
    .warningRulesTreeItem {
        display: flex;
        font-size: 16px;
        align-items: center;
        margin-top: 10px;
        padding-left: 10px;
        cursor: pointer;
        .warningRulesTreeBtn {
            width: 6px;
            height: 6px;
            border-left: 1px solid #303030;
            border-top: 1px solid #303030;
            margin-right: 6px;
            &:hover {
                cursor: pointer;
            }
        }
        .warningRulesTreeName {
            width: 100%;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            display: flex;
            justify-content: space-between;
            box-sizing: border-box;
            padding: 4px;
            div {
                width: 40%;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
        }
    }
    .warningRulesTreeItemChildren {
        margin-top: 0px;
        height: 40px;
        font-weight: normal;
        padding-left: 30px;
        &:hover {
            cursor: pointer;
        }
    }
    .warningRulesTreeSelected {
        background-color: #ffe699;
    }
}
</style>