<template>
  <div class="qt-table">
    <table class="qt-table-panel">
      <thead>
      <tr>
        <th v-if="checkbox">
          <tsbhCheckbox v-model="tableHeadCheckVal" @change="onTableHeadCheckChange"/>
        </th>
        <th v-for="(o,i) in tableHead" :key="i">{{ o.name }}</th>
      </tr>
      </thead>
      <tbody v-if="tableDataList.length">
      <tr v-for="(o,i) in tableDataList" :key="i" @contextmenu.prevent="itemContextmenu($event,o)">
        <td v-if="checkbox">
          <tsbhCheckbox v-model="o.checked" @change="checkBoxFun(o)"/>
        </td>
        <td v-for="(co,ci) in o" :key="ci" v-if="tableHeadObj[ci]"
            :style="`text-align: ${tableHeadObj[ci]['textAlign']};width:${tdWidth}`"
            @click="onEditColumnClick(o,ci,o[ci],$event)">
          <span v-if="!o['columnEditable_'+ci] && !tableHeadObj[ci]['isSelect']" :class="{'td-placeholder': !o[ci]}">{{ o[ci] || '请输入' }}</span>
          <input :type="tableHeadObj[ci]['type'] || 'text'" v-if="editable && o['columnEditable_'+ci] && !tableHeadObj[ci]['isSelect']"
                 :ref="o['ref_'+ci]" v-model="o[ci]"
                 class="table_checkInput"
                 :step="tableHeadObj[ci]['step'] || 10"
                 :min="tableHeadObj[ci]['min'] || 0"
                 @blur="onEditColumnInputBlur(o,ci,o[ci],$event)"/>

          <qtSelectImg v-if="tableHeadObj[ci]['isSelect']"
            class="qt-panel-position-plot-group-items"
            :ref="o['ref_'+ci]"
            v-model="o[ci]"
            :selectList=tableHeadObj[ci].selList
            @change="onCapTypeChange"
          />
          <!-- <span v-if="!o[ci]" class="td-placeholder"> {{ '请输入' || tableHeadObj[ci]['placeholder'] || '请输入' }} </span> -->
        </td>
      </tr>
      </tbody>

      <div v-if="!tableDataList.length" class="noneData">
        暂无数据
      </div>
    </table>
    <div class='operation-btn' v-if='isAddBtn'>
        <button @click='addRowData'>增加行</button>
        <qtContextMenu
                    :contextMenuList="contextMenuList"
                    ref="qtContextMenu"
                    @contextMenuItemClick="contextMenuItemClick"/>
    </div>
  </div>
</template>

<script>
export default {
  name: "qtTable3",
  props: {
    tableHead: {
      type: Array,
      default: () => {
        return [];
      },
    },
    tableData: {
      type: Array,
      default: () => {
        return [];
      },
    },
    checkbox: {
      type: Boolean,
      default: () => {
        return false;
      },
    },
    editable: {
      type: Boolean,
      default: () => {
        return false;
      },
    },
    addable: {
      type: Boolean,
      default: () => {
        return false;
      }
    },
    isAddBtn:{
        type: Boolean,
        default: ()=>{
            return false
        }
    }
  },
  data() {
    return {
      usAndEnemyTypeVal: 1,
      selectValue: 0,
      tableHeadObj: {},
      tableDataList: [],
      tableHeadCheckVal: false,
      columnEditable: false,
      checkData: [],
      tdAddAbleId: "addable",
      tdWidth: "auto",
      contextMenuList:[
         [
                { name: "删除行" },
         ]
      ]
    };
  },
  watch: {
    tableData(val) {
      this.tableData = val;
      this.transformTableData();
    },
    tableDataList(val) {
      this.onAddable();
    },
    tableHead: {
      deep: true,
      handler(val) {
        this.tableHead = val;
        this.transformTableHead();
      }
    }
  },
  methods: {
    // 删除一行
    contextMenuItemClick(e,data){
        let removeItem = data.item;
        if(removeItem){
            for(let i = 0; i < this.tableDataList.length; i++){
                let dataItem = this.tableDataList[i];
                if(removeItem.id === dataItem.id){
                    this.tableDataList.splice(i, 1);
                    break
                }
            }
        }
    },
    // 显示右键的删除行菜单
    itemContextmenu(e,item){
            this.$refs.qtContextMenu.itemContextmenu(e, item);
    },
    // 增加一行
    addRowData(){
        let rowItem = {};
        for (let k in this.tableHeadObj) {
          rowItem["id"] = this.tdAddAbleId
          rowItem[k] = null;
          rowItem["columnEditable_" + k] = false;
        }
        rowItem["capType"] = 1;
        this.tableDataList.push(rowItem);
    },
    checkBoxFun(o) {
      if (o.checked) {
        this.checkData.push(o);
      } else {
        this.checkData = this.checkData.filter((r) => r.id !== o.id);
      }
      if (this.checkData.length === this.tableDataList.length) {
        this.tableHeadCheckVal = true;
      }
      this.$emit("checkBoxFun", this.checkData);
    },
    transformTableHead() {
      this.tableHeadObj = {}
      this.tableHead.forEach((item) => {
        this.tableHeadObj[item.key] = item;
      });
      this.tdWidth = (100 / this.tableHead.length) + "%";
    },
    transformTableData() {
      this.tableDataList = this.tableData.map((item) => {
        let o = {};
        o.checked = false;
        for (const k in item) {
          o[k] = item[k];
          o["columnEditable_" + k] = false;
        }
        return o;
      });
    },
    onTableHeadCheckChange() {
      // let tableDataList = structuredClone(this.tableDataList);
      this.tableDataList.map((td, ti) => {
        td["checked"] = this.tableHeadCheckVal;
        return td;
      });
      if (this.tableHeadCheckVal) {
        this.checkData = this.tableDataList;
      } else {
        this.checkData = [];
      }
      this.$emit("checkBoxFun", this.checkData);
      // this.tableDataList = tableDataList;
    },
    onEditColumnInputBlur(o, k, v, e) {
      if (!o["columnEditable_" + k]) {
        return;
      }
      // let tableDataList = structuredClone(this.tableDataList);
      this.tableDataList = this.tableDataList.map((item) => {
        if (item.id === o.id) {
          o["columnEditable_" + k] = !o["columnEditable_" + k];
          if (item.id === this.tdAddAbleId) {
            item.id = Math.random();
          }
          Object.assign(item, o);
        }
        return item;
      });
      let pDom = e.target.parentNode;
      setTimeout(() => {
        if (pDom.children[1] &&
            pDom.children[1].tagName &&
            pDom.children[1].tagName.toLowerCase() === "span") {
          pDom.children[1].style.display = "block";
        }
      });
    },
    onCapTypeChange(v) {
    },
    onEditColumnClick(o, k, v, e) {
      if (!this.editable) {
        return;
      }
      if (o["columnEditable_" + k]) {
        return;
      }
      let pDom = e.target;
      // let tableDataList = structuredClone(this.tableDataList);
      this.tableDataList = this.tableDataList.map((item) => {
        if (item.id === o.id) {
          o["columnEditable_" + k] = !o["columnEditable_" + k];
          Object.assign(item, o);
        }
        return item;
      });
      setTimeout(() => {
        if (
            pDom.children[0] &&
            pDom.children[0].tagName &&
            pDom.children[0].tagName.toLowerCase() === "input" &&
            pDom.children[0].focus
        ) {
          pDom.children[0].focus();
        }
        if (pDom.children[1] &&
            pDom.children[1].tagName &&
            pDom.children[1].tagName.toLowerCase() === "span") {
          pDom.children[1].style.display = "none";
        }
      });
    },
    onAddable() {
      if (this.addable) {
        let lastT = this.tableDataList[this.tableDataList.length - 1];
        let ifAdd = lastT ? false : true;
        if (lastT && lastT.id != null && lastT.id === this.tdAddAbleId) {
          return;
        }
        let tAdd = {
          checked: false
        }
        for (let k in this.tableHeadObj) {
          tAdd["id"] = this.tdAddAbleId
          tAdd[k] = null;
          tAdd["columnEditable_" + k] = false;
          if (lastT && (lastT[k] != null && lastT[k] != undefined && lastT[k] != "" && !this.isAddBtn)) {
            ifAdd = true;
          }
        }
        if (ifAdd) {
          tAdd["capType"] = 1;
          this.tableDataList.push(tAdd);
        }
      }
    },
    // 获取返回数据
    getTableData() {
      console.log(this.tableHeadObj)
      return this.tableDataList.filter(d => {
        if (d.id != this.tdAddAbleId) {
          let o = {};
          for (let k in this.tableHeadObj) {
            o[k] = d[k];
          }
          return o;
        }
      });
    },
  },
  created() {
    this.transformTableHead();
    this.transformTableData();
  },
};
</script>

<style lang="scss" scoped>
.qt-panel-position-plot {
      height: 100%;

      .qt-panel-position-plot-label {
        span {
          margin-right: 12px;
          font-size: 15px;
        }
      }

      .qt-panel-position-plot-group {
        display: flex;
        flex-direction: row;
        // width: calc(100% - 70px);
        flex: 1;

        .qt-panel-position-plot-group-item {
          display: flex;
          flex-direction: column;
          width: 90%;
        }

        .qt-panel-position-plot-group-items {
          height: 32px;
          flex: 1;
        }
      }
    }

.qt-table {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  max-height: 500px;
  overflow-x: hidden;

  .qt-table-panel {
    box-sizing: border-box;
    border-collapse: collapse;
    border: 1px solid #a1a1a1;
    width: 100%;
    overflow-x: hidden;
    .table_checkInput{
      width: 100%;
      height: 100%;
      border: none;
      background: none;
    }
    .table_checkInput:focus-visible {
      outline: none;
    }

    .tsbhCheckbox {
      transform: translate(calc(50% - 7px), 0px);
    }

    td,
    th {
      box-sizing: border-box;
      border: 1px solid #a1a1a1;
    }

    td {
      font-size: 14px;
      padding: 2px 4px;
      color: #514c4c;
      line-height: 18px;

      .td-placeholder {
        pointer-events: none;
        opacity: 0.65;
      }
    }

    thead {
      background-color: #cccccc;

      tr {
        th {
          font-size: 14px;
          padding: 4px;
        }
      }
    }

    tbody {
      tr:nth-child(odd) {
        background-color: #efefef;
      }

      tr:nth-child(even) {
        background-color: #ffffff;
      }
    }
  }

  .noneData {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 50px;
  }
}

.operation-btn{
    position: relative;
    display: flex;
    margin-top: 8px;
    align-items: center;
    justify-content: end;
    button{
        cursor: pointer;
    }
}

::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  width: 6px;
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
</style>