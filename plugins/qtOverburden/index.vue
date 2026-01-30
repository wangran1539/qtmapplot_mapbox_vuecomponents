<template>
    <div class="qtOverburden" :style="{ width: width, height: height, left: left, right: right, top: top, bottom: bottom }">
        <div class="toolBarOpen" v-html="toolBarOpen" @click="open"></div>
        <div class="overburden" v-show="show"></div>
    </div>
</template>
<script>
import svgConfig from '@p/svgConfig';
export default {
    name: "qtOverburden",
    props: {
        show: {
            type: Boolean,
            default: false
        },
        top: {
            type: String,
            default: ""
        },
        bottom: {
            type: String,
            default: ""
        },
        left: {
            type: String,
            default: ""
        },
        right: {
            type: String,
            default: ""
        },
        width: {
            type: String,
            default: "300px"
        },
        height: {
            type: String,
            default: "60px"
        }
    },
    data(){
        return{
            toolBarOpen:svgConfig.toolbarOpen
        }
    },
    methods: {
        open() {
            this.$emit("open", true)
        }
    }
}
</script>
<style lang="scss" scoped>
.qtOverburden {
    position: fixed;
    z-index: 9999999;

    .overburden {
        position: relative;
        z-index: 10999999;
        background-color: rgb(243, 243, 243, 0.8);
        width: 100%;
        height: 100%;
    }

    .toolBarOpen {
        position: absolute;
        right: 0;
        top: 0;
        cursor: pointer;
    }
}
</style>