<!--
 * @Date: 2023-10-21 18:25:52
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-10-25 19:26:16
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\qtModelManager\importExport.vue
-->
<template>
  <qtQuickPage :title="'导入/导出'" >
        <div class="im_ex_box">
            <el-button class="qt-button">导入样式库</el-button>
            <el-button class="qt-button">导出样式库</el-button>
        </div>
  </qtQuickPage>
</template>
<script>

// 导入导出
export default {
    data(){
        return{

        }
    },
    mounted(){
        
    },
    methods:{
       
    },
    beforeDestroy(){
        
    }
}
</script>

<style lang="scss" scoped>
.im_ex_box{
    margin: 10px;
    display: flex;
    justify-content: space-between;
}
.qt-button {
    display: flex;
    font-size: 0.5rem;
    flex-direction: row;
    align-items: center;
    justify-content: space-evenly;
    border-radius: 5px;
    background: rgb(230, 230, 230);
    border: 1px solid #000;
}
</style>