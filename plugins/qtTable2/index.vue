<template>
    <div class="qtTable">
        <div class="qtTableMain">
            <table border="1" width="100%" cellpacing="0" cellpadding="5" align="center" v-if="tableColumn.length">
                <thead>
                    <!--  表头 -->
                    <tr>
                        <th v-for="(j, index) in tableColumn" :key="index">
                            {{ j.name }}
                        </th>
                        <th v-if="isOperate">{{ "操作" }}</th>
                    </tr>
                </thead>
                <tbody>
                    <!-- 表格内容 -->
                    <tr class="tr" v-for="(item, index) in tableData" :key="index" @click="handleTr(item)"
                        @contextmenu.prevent="itemContextmenu($event, item, index)">
                        <td v-for="(o, index) in tableColumn" :key="index">{{ item[o.prop] || "/" }}</td>
                        <td v-if="isOperate">
                            <span class="btn delete" v-if="isDelete" @click="deleteTr(item)">×</span>
                            <span v-else>-</span>
                        </td>
                    </tr>
                    <tr class="tr" v-if="isAdd">
                        <td v-for="(o, index) in tableColumn" :key="index"></td>
                        <td>
                            <span class="btn add" @click="addTr()">+</span>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>
  
<script>
export default {
    name: 'qtTable2',
    props: {
        /**
         * name:表头名 (名称)
         * prop:对应的字段 (name)
         */
        tableColumn: {
            type: Array,
            default: () => {
                return [{
                    name: "类型",
                    prop: "type"
                }, {
                    name: "型号名称",
                    prop: "xhmc"
                }, {
                    name: "探测距离",
                    prop: "tcjl"
                }, {
                    name: "探测角度",
                    prop: "tcjd"
                }, {
                    name: "俯仰角度",
                    prop: "fyjd"
                }]
            }
        },
        tableData: {
            type: Array,
            default: () => {
                return []
            }
        },
        /**
         * 是否显示删除按钮
         */
        isDelete: {
            type: Boolean,
            default: true,
        },
        /**
         * 设置是否显示添加行
         */
        isAdd: {
            type: Boolean,
            default: true,
        },
        /**
         * 设置是否显示操作列
         */
        isOperate: {
            type: Boolean,
            default: true,
        }
    },
    data() {
        return {
            selectValue: 0,
        }
    },
    methods: {
        addTr() {
            this.$emit("addTr")
        },
        deleteTr(val) {
            this.$emit("deleteTr", val)
        },
        handleTr(val) {
            this.$emit('handleTr', val)
        },
        itemContextmenu(e, item, index) {
            this.$emit('contextmenu', { e: e, item: item, index: index, listIndex: 1 })
        },
    }
}
</script>
  
<style lang="scss" scoped>
.qtTable {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;

    .qtTableMain {
        width: 100%;
        overflow-y: auto;

        .tr:nth-child(2n - 1) {
            background-color: #F0F0F0;
        }

        table {
            border-spacing: collapse;
            border-spacing: 0;
            background-color: #fff;
        }

        .tr {
            cursor: pointer;
            text-align: center;
        }

        .tr:hover {
            background-color: #ffe699;
        }

        table th {
            background-color: rgb(204,204,204);
            text-align: center;
        }

        table td {
            text-align: center;
        }
    }

    .qtTableFoot {
        width: 100%;
        // height: 50px;
        // background-color: pink;
    }
}

.btn {
    width: 12px;
    height: 12px;
    border: 1px solid;
    border-radius: 50%;
    text-align: center;
    line-height: 10px;
    display: inline-block;
    cursor: pointer;
}

.delete {
    border-color: #C81414;
    color: #C81414;
}

.add {
    border-color: #284977;
    color: #284977;
}
</style>