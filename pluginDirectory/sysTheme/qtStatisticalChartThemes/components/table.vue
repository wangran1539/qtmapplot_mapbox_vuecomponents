<template>
    <div class="dataEditingTableWrapper" >
        <div class="dataEditingTableThItemContainer" v-if="headList.length">
            <div class="dataEditingTableThItem"></div>
            <div class="dataEditingTableThItem"></div>
            <div class="dataEditingTableThItem" v-for="(head,index) in headList" :key="index">
                <qtCheckBox v-model="data_column_indexs[index]" @change="indexsChange('data_column_indexs')"></qtCheckBox>
            </div>
        </div>
         <div class="dataEditingTableThItemContainer"  v-if="headList.length">
            <div class="dataEditingTableThItem"></div>
            <div class="dataEditingTableThItem"></div>
            <div class="dataEditingTableThItem" v-for="(head,index) in headList" :key="index">
                <span>{{String.fromCharCode(64+index+1)}}</span>
            </div>
        </div>
         <div class="dataEditingTableThItemContainer"  v-if="headList.length">
            <div class="dataEditingTableThItem"></div>
            <div class="dataEditingTableThItem"></div>
            <div class="dataEditingTableThItem" v-for="(head,index) in headList" :key="index" @dblclick="editHeader(index, head)">
                <span v-if="!isEditingHeader || isEditingHeader.index !== index">{{head}}</span>
                <input ref="cellInput" v-if="isEditingHeader && isEditingHeader.index === index" v-model="editTableHeader" @blur="saveHeader(index)" @keyup.enter="saveHeader(index)" />
            </div>
        </div>
        <div class="dataEditingTableTrItemContainer" v-for="(item,index) in value" :key="index">
            <div class="dataEditingTableTdItem" >
                <qtCheckBox v-model="data_row_indexs[index]" @change="indexsChange('data_row_indexs')"></qtCheckBox>
            </div>
            <div class="dataEditingTableTdItem" >{{index+1}}</div>
            <div 
                class="dataEditingTableTdItem" 
                v-for="(head,ind) in headList" :key="ind"  
                @click="tdItemClick($event,item,head,index,ind)" 
                @dblclick="editCell(index, ind, item)"
                @contextmenu.prevent="itemContextmenu($event,item,head,index,ind)" >
                <div v-if="!isEditing.id || isEditing.id !== item.id || isEditing.cellIndex !== ind">{{item.data_item?item.data_item[ind]:item[ind]}}</div>
                <input ref="cellInput" v-if="isEditing.id && isEditing.id === item.id && isEditing.cellIndex === ind" v-model="editTableValue" @blur="saveEdit(index, ind)" @keyup.enter="saveEdit(index, ind)" />
            </div>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        value: { type: Array, default:(() => { return [] }) },
        headList: { type: Array, default: (() => { return [] }) },
    },
    model: {
        prop: "value",
        event: "change",
    },
    data () {
        return {
            data_row_indexs: [],
            data_column_indexs:[],
            // 单元格编辑
            isEditing: {},
            editTableValue: '',
            isEditingHeader: null,
            editTableHeader: ''
        }
    },
    methods:{
        itemContextmenu(e,item,head,index,ind) {
            if(ind) this.$emit("itemContextmenu", e,item,head,index,ind);
        },
        tdItemClick(e,item,head,index,ind){
            if(ind) this.$emit("tdItemClick", e,item,head,index,ind);
        },
        indexsChange(type) {
            this.$emit("indexsChange",type,this[type])
        },
        editCell(rowIndex, cellIndex, item) {
            this.isEditing = {}
            this.$set(this.isEditing, 'id', item.id)
            this.$set(this.isEditing, 'cellIndex', cellIndex)
            this.editTableValue = this.value[rowIndex].data_item[cellIndex]
            this.$nextTick(() => {
                this.$refs.cellInput && this.$refs.cellInput[0].focus()
            })
        },
        saveEdit(rowIndex, cellIndex) {
            this.$set(this.value[rowIndex].data_item, cellIndex, this.editTableValue)
            this.isEditing = {}
            this.$emit("editTableItem",this.value[rowIndex])
        },
        editHeader(index, val) {
            this.isEditingHeader = { index }
            this.editTableHeader = val
            this.$nextTick(() => {
                this.$refs.cellInput && this.$refs.cellInput[0].focus()
            })
        },
        saveHeader(index) {
            this.$set(this.headList, index, this.editTableHeader)
            this.isEditingHeader = null
        },
    }
}
</script>

<style lang='scss' scoped>
.dataEditingTableWrapper {
    height: 0;
    flex:1;
    .dataEditingTableThItemContainer{
        display: flex;
        .dataEditingTableThItem {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 100px;
            height: 36px;
            border-top: 1px solid #9ca0a7;
            border-right: 1px solid #9ca0a7;
            box-sizing: border-box;
            flex-shrink: 0;
            background: #cccccc;
            input {
                width: 95%;
                padding: 6px;
                box-sizing: border-box;
                outline-style: none;
            }
        }
        .dataEditingTableThItem:nth-of-type(1),
        .dataEditingTableThItem:nth-of-type(2){
            width: 40px;
        }
        .dataEditingTableThItem:nth-of-type(1){
            border-left: 1px solid #9ca0a7;
        }
    }
    .dataEditingTableThItemContainer:nth-of-type(1){
        .dataEditingTableThItem{
            background: transparent;
        }
    }
    .dataEditingTableTrItemContainer {
         display: flex;
            .dataEditingTableTdItem {
                display: flex;
                align-items: center;
                justify-content: center;
                width: 100px;
                height: 36px;
                border-right: 1px solid #9ca0a7;
                border-bottom: 1px solid #9ca0a7;
                box-sizing: border-box;
                flex-shrink: 0;
                input {
                width: 95%;
                padding: 6px;
                box-sizing: border-box;
                outline-style: none;
            }
            }
            .dataEditingTableTdItem:nth-of-type(1),
            .dataEditingTableTdItem:nth-of-type(2){
               width: 40px;
            }
            .dataEditingTableTdItem:nth-of-type(1){
                border-left: 1px solid #9ca0a7;
            }
    }
    .dataEditingTableTrItemContainer:nth-of-type(odd){
        .dataEditingTableTdItem{
            background: #fff;
        }
    }
    ::-webkit-scrollbar {
        width: 6px;
        height: 6px;
    }
    ::-webkit-scrollbar-track {
        width: 6px;
        height: 6px;
        background: rgba(218, 218, 218);
    }
    ::-webkit-scrollbar-thumb {
        background-color: rgb(146, 146, 146);
        background-clip: padding-box;
        min-height: 28px;
        transition: background-color 0.3s;
        cursor: pointer;
    }
    ::-webkit-scrollbar-thumb:hover {
        background-color: rgb(146, 146, 146);
    }
}

</style>
