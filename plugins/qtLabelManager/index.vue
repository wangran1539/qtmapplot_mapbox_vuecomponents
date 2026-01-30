<!--
 * @Date: 2023-10-21 11:10:03
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-11-10 18:37:41
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\qtLabelManager\index.vue
-->
<template>
    <div class="labelManage">
        <div class="title">标号管理</div>
        <qtQuickPage :title="'系统标号库'">
            <el-tree
                class="sysPlotSql"
                :data="sysPlotSqlData"
                :props="props"
                show-checkbox
                @check-change="handleCheckChange"
            >
            </el-tree>
            <div class="footer">
                <div class="qt-button">导入标号库</div>
                <div class="qt-button">导出标号库</div>
                <div class="qt-button">删除标号库</div>
            </div>
        </qtQuickPage>
        <qtQuickPage :title="'自定义标号库编辑'">
            <div class="btn_arr">
                <div class="qt-button" @click="customVisible = !customVisible">分类管理</div>
                <el-dropdown trigger="click" placement="top-end">
                    <span class="el-dropdown-link">
                        <div slot="reference" class="qt-button">选择标号库<i class="el-icon-arrow-down el-icon--right"></i></div>
                    </span>
                    <el-dropdown-menu class="dropMenu" slot="dropdown">
                        <el-dropdown-item v-for="(item,key) in dropDownOption" :key="key">{{item.label}}</el-dropdown-item>
                    </el-dropdown-menu>
                </el-dropdown>
            </div>
        </qtQuickPage>

        <!-- 分类管理弹窗组件 -->
        <customPlotSqlManager v-if="customVisible" @close="customVisible = false"></customPlotSqlManager>

        <div class="show_box">
            <typeList style="margin:10px;"></typeList>
            <iconGrid style="margin:10px;"></iconGrid>
            <div class="foot_btns">
                <div class="qt-button" v-html="svgConfig.qtGridMode"
                :title="'网格结构'"></div>
                <div class="qt-button" 
                v-html="svgConfig.qtTreeMode"
                :title="'树结构'"></div>
                <div class="qt-button edit"><div v-html="svgConfig.qtEdit" style="width:20px;"></div>信息编辑</div>
                <div class="qt-button remove" v-html="svgConfig.qtClose" :title="'清除'"></div>
                <div class="qt-button ceateplot"><div v-html="svgConfig.qtColorAddBtn"></div>创建自定义标号</div>
                <div class="qt-button addplot"><div v-html="svgConfig.qtColorAddBtn"></div>添加库内标号</div>
            </div>
            
        </div>
    </div>
</template>
 
<script>
import customPlotSqlManager from './customPlotSqlManager';
import typeList from './typeList';
import iconGrid from './iconGrid';
import svgConfig from '@p/svgConfig'
export default {
    name: "qtLabelManage",
    components:{
        customPlotSqlManager,
        typeList,
        iconGrid
    },
    data() {
        return {
            svgConfig:svgConfig,
            props: {
                label: "name",
                children: "children",
            },
            sysPlotSqlData: [
                {
                    name: "junbiao标号库(2013)",
                },
                {
                    name: "xxxx标号库(2013)",
                },
                {
                    name: "自定义标号库(2013)",
                },
            ],
            customVisible:false,
            dropDownOption:[
                {
                    label:'分类1234'
                },
                {
                    label:'分类1234'
                },
                {
                    label:'分类1234'
                },
                {
                    label:'分类1234'
                },
                {
                    label:'分类1234'
                },
            ]
        };
    },
    mounted() {},
    methods: {
        handleCheckChange() {},
    },
    beforeDestroy() {},
};
</script>

<style lang="scss" scoped>

.sysPlotSql {
    border: 1px solid #000;
    width: 100%;
    margin:10px;
    max-height: 300px;
    overflow-y: auto;
}
.footer {
    width: 100%;
    margin: 10px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-gap: 5px;
}
// .qt-button {
//     display: flex;
//     font-size: 0.5rem;
//     flex-direction: row;
//     align-items: center;
//     justify-content: space-evenly;
//     border-radius: 5px;
//     background: rgb(230, 230, 230);
//     border: 1px solid #000;
// }
.btn_arr {
    width: 100%;
    margin: 10px;
    display: grid;
    grid-template-columns: repeat(auto-fill, 45%);
    grid-gap: 5px;
}
.dropMenu{
    border: 1px solid #000;
     color: #000;
}
.foot_btns{
    margin: 10px;
    display: grid;
    grid-template-columns: repeat(8, 1fr);
    grid-template-rows: 1fr 1fr;
    gap:5px;
    .edit{
        grid-column: 4/8;
        grid-row: 1/2;
    }
    .remove{
        grid-column: 8/9;
        grid-row: 1/2;
    }
    .ceateplot{
        grid-column: 1/5;
        grid-row: 2/3;
    }
    .addplot{
        grid-column: 5/9;
        grid-row: 2/3;
    }
}

</style>