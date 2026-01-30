<!--
 * @Date: 2023-10-21 16:58:05
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-11-10 14:27:14
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\qtLabelManager\iconGrid.vue
-->
<template>
    <div>
        <div class="box" v-if="showType === false">
            <div
                v-for="(item, key) in gridData"
                :key="key"
                :style="{
                    backgroundImage: `url(${imgBaseUrl + item[props.img]})`,
                    boxShadow: checked.includes(item) ? '10px #f00' : '',
                    border: checked.includes(item) ? '2px solid red' : '',
                }"
                :title="item[props.label]"
                @click="clickGrid(item)"
                class="box_item"
            ></div>
        </div>
        <el-tree 
            class="grid-tree"
            ref="tree"
            node-key="id"
            v-if="showType === true"
            :data="gridData"
            show-checkbox
            :props="props"
            @check="nodeCheck"
        ></el-tree>
    </div>
</template>
 
<script>
export default {
    name: "iconGrid",
    props: {
        gridData: {
            type: Array,
            default: () => {
                return [];
            },
        },
        showType: {
            //显示模式 true为网格 false为列表
            type: Boolean,
            default: true,
        },
        props: {
            type: Object,
            default: () => {
                return {
                    label: "fileName",
                    img: "thumbnail",
                };
            },
        },
        imgBaseUrl: {
            type: String,
            default: () => {
                return "dev-api/";
            },
        },
    },
    watch:{
        showType:function(n){
            //切换显示模式时清空已选中
            this.checked=[];
        }
    },
    data() {
        return {
            checked: [], //选中的网格
        };
    },
    mounted() {},
    methods: {
        //网格点击事件
        clickGrid(grid) {
            if (this.checked.includes(grid)) {
                this.checked = this.checked.filter((item) => {
                    return item != grid;
                });
            } else {
                this.checked.push(grid);
            };
        },
        //复选框被点击时
        nodeCheck(data,checked){
            this.checked = checked.checkedNodes;
        }
    },
    beforeDestroy() {},
};
</script>

<style lang="scss" scoped>
.box {
    min-height: 200px;
    max-height: 300px;
    overflow: auto;
    display: grid;
    // padding: 5px;
    gap: 0.5px;
    grid-template-columns: repeat(auto-fill,minmax(3rem,1fr));
    grid-auto-rows: 3rem;
    border: 1px solid #000;
    background: #87878747;
    .box_item {
        background: white;
        background-size: 100% 100%;
        background-repeat: no-repeat;
        border: 1px solid #612c2c;
    }
}
.grid-tree{
    min-height: 200px;
    max-height: 300px;
    overflow: auto;
}
</style>