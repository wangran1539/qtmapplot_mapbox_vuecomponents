<!--
 * @Date: 2023-10-21 15:57:17
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-11-10 19:40:28
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\qtLabelManager\customPlotSqlManager.vue
-->
<template>
    <qtBorderDialog class="dialog" :title="'自定义标号库分类管理'" @close="close">
        <div class="box">
            <div class="box_header">
                <div size="mini" class="qt-button create"  icon="el-icon-circle-plus">新建分类</div>
                <div size="mini" class="qt-button edit" v-html="svgConfig.qtColorEditNameBtn"></div>
                <div size="mini" class="qt-button remove" v-html="svgConfig.qtColorDeleteBtn" @click="close"></div>
            </div>
            <!-- <el-tree
                class="box_body"
                :data="data"
                show-checkbox
                node-key="id"
                ref="tree"
            >
            </el-tree> -->
            <div class="qt-tree box_body">
                <qtCheckBox v-for="(item,key) in data" :key="key" v-model="item.checked" :label="item.label"></qtCheckBox>
            </div>
        </div>
        <div slot="footer" class="footer">
            <div  class="qt-button confirm" @click="confirm">确定</div>
            <div  class="qt-button cancel" @click="cancel">取消</div>
        </div>
    </qtBorderDialog>
</template>
 
<script>
import svgConfig from '@p/svgConfig'
export default {
    data(){
        return{
            svgConfig:svgConfig,
            data:[
                {
                    label:'分类1234',
                    checked:false,
                },
                {
                    label:'分类1234',
                    checked:false,
                },
                {
                    label:'分类1234',
                    checked:false,
                },
                {
                    label:'分类1234',
                    checked:false,
                },
                {
                    label:'分类1234',
                    checked:false,
                },
            ]
        }
    },
    mounted(){

    },
    methods:{
        close(){
            this.$emit('close');
        },
        confirm(){
            this.close();
        },
        cancel(){
            this.close();
        }
    },
    beforeDestroy(){
        
    }
}
</script>

<style lang="scss" scoped>

.dialog{
    width: 400px !important;
}
.box{
    width: 100%;
    display: flex;
    flex-direction: column;
    .box_header{
        display: grid;
        justify-content: space-evenly;
        margin: 5px 20px;
        border-radius: 0px !important;
        gap: 5px;
        grid-template-columns: repeat(9,1fr);
        .create{
            grid-column: 1/4;
        }
        .edit{
            grid-column: 8/9;
        }
        .remove{
            grid-column: 9/10;
        }
    }
    .box_body{
        padding:5px 20px;
        max-height: 300px;
        margin: 5px 20px;
        border: 1px solid #000;
        overflow-y: auto;
    }
}
.footer{
    margin: 5px 20px;
    display: grid;
    grid-template-columns: repeat(6,1fr);
    gap: 5px;
    .confirm{
        grid-column: 2/4;
    }
    .cancel{
        grid-column: 4/6;
    }
}
// .qt-button{
//     background: rgb(230,230,230);
//     border: 1px solid #000;
//     color: #000;
// }
</style>