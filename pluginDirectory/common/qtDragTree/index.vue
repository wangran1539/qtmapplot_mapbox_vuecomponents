<template>
    <div class="qtDragTreeWrapper">
        <div class="qtDragTreeItem" v-for="(item,index) in treeData" :key="index">
            <div class="qtDragTreeItemContainer" @contextmenu.prevent="itemContextmenu($event,item,treeIndex)" :class="{active : activeImteId === item.id }" >
                <!-- 展开与收起 -->
                <div class="qtDragTreeItemExpandBtnContainer" @click="expandBtnClick(item)">
                    <div class="qtDragTreeItemExpandBtn" 
                        v-if="item.children && item.children.length"
                        :style="`transform: rotate(${ expandIds.includes(item.id) ? 225 : 135 }deg);`"
                    ></div>
                </div>

                <!-- 复选框 -->
                <qtCheckBox class="qtDragTreeItemCheck" size="mini" v-if="isCheckShow()" :isIndeterminate="item.indeterminate" :value="checkIds.includes(item.id)" @checkClick="checkClick(item,'checkIds')" />
                <!-- 主题插槽 -->
                <!-- 插槽样式无用，会被替换掉 -->
                <!-- 建议样式{ flex:1, height:24px } -->
                <slot :item="item" @click="expandBtnClick(item)"></slot>
            </div>
            
            <qtDragTree 
                v-if="item.children && item.children.length"
                v-show="expandIds.includes(item.id)"
                :treeData="item.children"
                :treeIndex="[...treeIndex,index]"
                :expandIds="expandIds"
                :checkIds="checkIds"
                :isDrag="isDrag"
                :isCheck="isCheck"
                :CD="CD"
                :parentKey="parentKey"
                :form="form"
                :activeImteId="activeImteId"
                :sourceTreeMap="treeMap || sourceTreeMap"
                @treeEvent="treeEvent"
                v-slot:default="slotProps"
                @setTreeSelect="setTreeSelect"
            >
                <slot :item="slotProps.item"></slot>
            </qtDragTree>
        </div>
    </div>
</template>

<script>
import { utils } from '@p/js/class/utils/utils.js'

export default {
    name:'qtDragTree',
    props:{
        treeData: { type: Array, default: () => { return []; } },
        treeIndex: { type: Array, default: () => { return []; } },
        expandIds: { type: Array, default: () => { return []; } },
        checkIds: { type: Array, default: () => { return [];} },
        isDrag: { type: Boolean, default: () => { return false; } },
        isCheck: { type: Boolean, default: () => { return false; } },
        parentKey:{ type:String, default: () => { return 'pid'; }},
        sourceTreeMap: { type: Object, default: () => { return {}; } },
        form:{ type:String, default: () => { return ''; }},
        activeImteId:{ type:String, default: () => { return ''; }},
        CD: { type: Object, default: () => { return {}; } },
    },
    data(){
        return {
            treeMap:null,
            checkBoxSelecIds: []
        }
    },
    created(){
        this.U = new utils
        this.treeDataToTreeMap()
    },
    watch:{
        treeData(){
            this.treeDataToTreeMap()
        }
    },
    methods:{
        treeDataToTreeMap(){
            if(this.treeIndex.length === 0){
                let treeMap = {}
                this.U.eachTreeData({tree:this.treeData, callback:v=>{
                    treeMap[v.id] = v
                }})
                this.treeMap = treeMap
            }
        },
        treeEvent({ type, val }){
            this.$emit('treeEvent',{ type, val })
        },
        expandBtnClick(item){
            let copyExpandIds = this.U.jps(this.expandIds)
            if(copyExpandIds.includes(item.id)){
                copyExpandIds = copyExpandIds.filter(v=>v !== item.id)
            }else{
                copyExpandIds.push(item.id)
            }
            this.treeEvent({ type:'expandBtnClick', val:{ item, ids:copyExpandIds} })
        },
        getParentList(node,nodeMap){
            const that = this
            let returnList = []
            function each(pid){
                const itemNode = nodeMap[pid]
                if(itemNode){
                    returnList.push(itemNode)
                    each(itemNode[that.parentKey])
                }
            }
            each(node[this.parentKey])
            return returnList
        },
        async checkClick(item){
            if(this.form === 'mappingGeography'){
                await this.CD.getChildrenData(item)
            }
            let copyCheckIds = this.U.jps(this.checkIds)
            let ids = []
            this.U.eachTreeData({tree:[item], callback:v=>{
                ids.push(v.id)
            }})
            const parentList = this.getParentList(item,this.sourceTreeMap)
            let checkType = ''
            if (copyCheckIds.includes(item.id)) {
                checkType = 'del'
                copyCheckIds = copyCheckIds.filter(v=>!ids.includes(v))
            }else{
                checkType = 'add'
                copyCheckIds.push(...ids)
            }
            this.treeEvent({ type:'checkClick', val:{ item, ids:[...new Set(copyCheckIds)], checkType, checkIds:ids, parentList } })
            this.$emit('setTreeSelect', copyCheckIds);
        },
        setTreeSelect(checkIds){
             this.$emit('setTreeSelect', checkIds);
        },
        //鼠标右击
        itemContextmenu(e,item,treeIndex){
            if(treeIndex.length > 0){
                this.treeEvent({ type:'itemContextmenu',val:{e, item, treeIndex}})
            }
        },
        isCheckShow(){
            if(this.form === 'mappingGeography'){
                if(this.treeIndex.length === 0){
                    return false
                }else{
                    return this.isCheck
                }
            }else{
                return this.isCheck
            }
        }
    }
}
</script>

<style lang="scss" scoped>
.qtDragTreeWrapper{
    .qtDragTreeItem{
        padding-left: 10px;
        .active{
            background: #ffe699;
        }
        .qtDragTreeItemContainer{
            display: flex;
            align-items: center;
            .qtDragTreeItemExpandBtnContainer{
                width: 30px;
                padding: 10px 0;
                display: flex;
                justify-content: center;
                align-items: center;
                cursor: pointer;
                user-select: none;
                .qtDragTreeItemExpandBtn{
                    width: 6px;
                    height: 6px;
                    border-left: 1px solid #303030;
                    border-top: 1px solid #303030;
                }
            }
            .qtDragTreeItemCheck{
                margin-right: 6px;
            }
        }
        
    }
}
</style>