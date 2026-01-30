<template>
    <div class="qtAggregationZLSTWrapper">
        <table  border="0"  cellpacing="0" cellpadding="5" align="center">
            <thead>
                <tr>
                    <th>序号</th>
                    <th v-for="(item, index) in headList" :key="index"> {{ item.labelb?item.labelb:item.label }} </th>
                </tr>
            </thead>
            <tbody>
                <tr  v-for="(item, index) in tableData" :key="index" >
                    <td >
                        <div class="tdDiv">{{index+1}}</div>
                    </td>
                    <template>
                        <td v-for="(head, ind) in headList" :key="ind" @click="tdItemClick($event,item,head,index,ind)" @contextmenu.prevent="itemContextmenu($event,item,head,index,ind)">
                            <div class="tdDiv levelNameItem" v-if="head.code==='levelName'">
                                <div>{{item[head.label].name}}</div>
                                <div>{{item[head.label].startValue}}-{{item[head.label].endValue}}</div>
                            </div>
                            <div class="tdDiv" v-else-if="head.display==='text'" >
                                <cell v-if="item[head.label]" :AE="AE" type="text" :cell="item[head.label]" :cellKey="head.code" continueText="延续" :plotTypeSvgConfig="plotTypeSvgConfig" />
                            </div>
                            <div class="tdDiv" v-else  >
                                <cell v-if="item[head.label]" :AE="AE" :type="type" :cell="item[head.label]" :cellKey="head.code" continueText="延续" :plotTypeSvgConfig="plotTypeSvgConfig" />
                            </div>
                        </td>
                    </template> 
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import cell from './cell/index.vue';
export default {
  props: ["headList", "desserts","type","AE","plotTypeSvgConfig"],
  components:{cell},
  data() {
    return {
      svgConfig,
      tableData:[]
    };
  },
  methods: {
    tdItemClick(e,item,head,index,ind){
        if(ind) this.$emit("tdItemClick", e,item,head,index);
    },
    itemContextmenu(e,item,head,index,ind) {
        if(ind) this.$emit("itemContextmenu", e,item,head,index);
    },
  },
  watch:{
    desserts:{
        handler(val){
            this.tableData=this.desserts
        },
        immediate:true
    }
  }
};
</script>

<style lang="scss" scoped>
.qtAggregationZLSTWrapper {
    width: 100%;
    height: 100%;
    table {
        border: 1px solid #bfbfbf;
        // border-collapse: collapse;
        table-layout: fixed;
        width: 100%;
        overflow-x: auto;
        display: block;
        border-spacing: 0px;
    }
    th {
        background-color: #cccccc;
        text-align: center;
        font-weight: 500;
        height: 34px;
        border-right: 1px solid #bfbfbfed;
        border-bottom: 1px solid #bfbfbf;
    }
    td {
        text-align: center;
        width: 104px;
        height: 120px;
        cursor: pointer;
        .tdDiv{
            width: 104px;
            height: 120px;
            border-right: 1px solid #bfbfbf;
            border-bottom: 1px solid #bfbfbf;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 14px;
            box-sizing: border-box;
            overflow: hidden;
        }

    }
    tr td:first-of-type {
        width: 56px;
        .tdDiv{
            width: 56px;
        }
    }
    tr:nth-child(2n) {
        td{
            background-color: #ffffff;
        }
    }
    tr:nth-child(odd) {
        td{
            background-color: #f3f3f3;
        }
    }
    th:nth-child(1),
    td:nth-child(1){
        position: sticky;
        left: 0;
        z-index: 1;
    }
    th:nth-child(2),
    td:nth-child(2){
        position: sticky;
        left: 56px;
        z-index: 1;
    }

    th:last-child,
    td:last-child{
       .tdDiv{
            border-right: 0;
       }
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
</style>