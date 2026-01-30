<template>
    <div class="qtPlotLibraryPopup" v-show="toolbar" v-dragFirstChild>
        <div class="popupTile">标号库</div>
        <div class="popupContainer">
            <qtPlotLibrary 
                class="qtPlotLibrary" 
                ref="qtPlotLibraryRef"
                @qtPlotLibraryEvent="qtPlotLibraryEvent" 
                :http="request"
                :baseUrl="configUrl" 
            />
        </div>

        <div class="close" v-html="toolbarClose" @click="close"></div>
    </div>
</template>
<script>
import svgConfig from '@p/svgConfig'
export default {
    name: "qtPlotLibraryPopup",
    props: {
        toolbar: {
            type: Boolean,
            default: true
        },
        configUrl: {
            type: Object,
            default: {}
        },
        request: {}
    },
    data() {
        return {
            toolbarClose: svgConfig.toolbarCloseWhite
        }
    },
    methods: {
        refreshPlotLibraryList(){
            this.$refs.qtPlotLibraryRef.refreshPlotLibraryList()
        },
        qtPlotLibraryEvent(param) {
            this.$emit("qtPlotLibraryEvent", param)
        },
        close() {
            this.$emit("close", false)
        }
    }
}
</script>
<style lang="scss" scoped>
.qtPlotLibraryPopup {
    position: fixed;
    z-index: 5;
    left: 520px;
    top: 200px;
    background: #f3f3f3;
    border: solid 1px #0d5da4;

    .popupTile {
        height: 34px;
        background: #0d5da4;
        color: #fff;
        font-weight: bold;
        font-size: 20px;
        padding-left: 6px;
        display: flex;
        align-items: center;
    }

    .popupContainer {
        padding: 6px;
    }

    .close {
        position: absolute;
        width: 15px;
        height: 15px;
        top: 5px;
        right: 5px;
        cursor: pointer;
        color: #fff;
    }

    .qtPlotLibrary {
        flex: 1;
        height: 600px;
        width: 300px;
    }
}
</style>