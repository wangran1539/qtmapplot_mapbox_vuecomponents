<template>
    <div class="qtMessageBox" v-show="qtMessageBoxShow">
        <div class="qtMessageBoxCon">
            <div class="qtMessageBoxTitle">
                <span>{{ title }}</span>
                <span class="el-icon-close" @click="qtBufferPopupClose"></span>
            </div>
            <div class="qtMessageBoxContainer">
                <div class="qtMessageBoxInfo">
                    <span class="el-icon-warning"></span>
                    <span>{{ text }}</span>
                </div>
                <div class="qtMessageBoxButton">
                    <div class="btn">取消</div>
                    <div class="btn">确定</div>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
export default {
    name: "qtMessageBox",
    props: {
        title: {
            type: String,
            default: "提示"
        },
        text: "此操作将永久删除, 是否继续?"
    },
    data() {
        return {
            qtMessageBoxShow: true
        }
    },
    methods: {
        qtBufferPopupClose() {
            this.qtMessageBoxShow = false
        }
    }
}
</script>
<style lang="scss" scoped>
.qtMessageBox {
    width: 100%;
    height: 100%;
    background-color: rgba($color: #000000, $alpha: 0.8);
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    text-align: center;
    .qtMessageBoxCon{
        margin: auto;
        width: 420px;
        .qtMessageBoxTitle {
        height: 34px;
        background: #0d5da4;
        color: #fff;
        font-weight: bold;
        font-size: 20px;
        padding: 0px 6px;
        display: flex;
        align-items: center;
        justify-content: space-between;
    }

    .qtMessageBoxContainer {
        padding: 10px;

        .qtMessageBoxInfo {}

        .qtMessageBoxButton {
            display: flex;
            justify-content: flex-end;

            .btn {
                padding: 9px 15px;
                font-size: 12px;
                border-radius: 3px;
                background: #fff;
                border: 1px solid #dcdfe6;
                border-color: #dcdfe6;
                color: #606266;
            }
        }
    }
    }
    
}
</style>