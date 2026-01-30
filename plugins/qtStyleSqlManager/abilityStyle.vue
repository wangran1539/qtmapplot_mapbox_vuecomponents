<!--
 * @Date: 2023-11-10 15:11:06
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-11-10 15:24:20
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\qtStyleSqlManager\abilityStyle.vue
-->
<template>
    <qtQuickPage :title="'能力样式'" > 
        <div class="ability">
            <div class="qt-button">编辑</div>
            <div class="qt-button">导入</div>
            <div class="qt-button">导出</div>
        </div>
    </qtQuickPage>
</template>
 
<script>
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

.ability{
    display: grid;
    margin: 10px;
    width: 100%;
    gap:5px;
    grid-template-columns: repeat(3,1fr);
}
</style>