<!--
 * @Date: 2023-10-21 11:10:36
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-11-10 19:12:18
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\qtBorderDialog\index.vue
-->
<template>
    <div class="qt_dialog" @click.stop>
        <div class="title" v-drag>
            <label>{{ title }}</label>
            <i class="el-icon-close" @click="close"></i>
        </div>
        <div class="body">
            <slot></slot>
            <slot name="footer"></slot>
        </div>
        <!-- <div class="footer">
            
        </div> -->
    </div>
</template>
 
<script>
export default {
    name: "qtBorderDialog",
    props: {
        title: {
            type: String,
            default: "默认标题",
        },
    },
    data() {
        return {};
    },
    mounted() {},
    methods: {
        close(){
            this.$emit('close');
        }
    },
    beforeDestroy() {},
};
</script>

<style lang="scss" scoped>
.qt_dialog {
    width: 30vw;
    min-height: 20vh;
    position: absolute;
    left: 45vw;
    top: 15vh;
    border: 1px solid #000;
    z-index: 18;
    background: rgb(243,243,243);
    display: grid;
    grid-template-rows: 30px 1fr;
    .title {
        // width: 100%;
        height: 30px;
        color: #fff;
        border-bottom: 1px solid #000;
        background: rgb(40, 73, 119);
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        padding: 0 10px;
    }
    .body {
        width: 100%;
        overflow-y: auto;
    }
    // .footer {
    //     margin: 10px 20px;

    //     display: flex;
    //     justify-content: space-evenly;
    // }
}
</style>