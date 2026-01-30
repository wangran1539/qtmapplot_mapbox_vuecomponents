<template>
    <qtDialogWrapper
        class="qtPrintWrapper"
        dialogTitle="载入历史配置"
        :isShowClose="true"
        @close="close"
    >
        <div class="qtPrintContianer">
            <div class="qtPrintContent">
                <div class="qtPrintContentForm">
                    <div
                        :class="{
                            qtPrinttreelistItem: true,
                            qtPrinttreelistItemActive: index === checkIndex,
                        }"
                        v-for="(item, index) in historyData"
                        :key="index"
                        @click="handNode(item, index)"
                    >
                        <div class="qtPrintname">{{ item.name }}</div>
                        <div class="qtPrinttime">{{ item.createTime }}</div>
                    </div>
                </div>
            </div>
            <div class="qtPrintplanSetFooter">
                <div class="qtPrintplanSetBtn" @click="cancel">确定</div>
                <div class="qtPrintplanSetBtn" @click="close">取消</div>
            </div>
        </div>
    </qtDialogWrapper>
</template>

<script>
import pluginsManager from "@p/js/manager";

export default {
    props: [],
    data() {
        return {
            checkIndex: undefined,
            historyData: [],
            activeItem: {},
        };
    },
    created() {
        this.CM = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: "countryManagement",
        });
        this.CM.H.getExportImgInfo().then(res=>{
          this.historyData = res.data.result
        })
    },
    methods: {
        close() {
            this.$emit("closeHistory");
        },
        handNode(item, index) {
            this.activeItem = item;
            this.checkIndex = index;
            this.options=JSON.parse(item.situationOut)
        },
        cancel() {
            this.$emit("closeHistory",this.options);
        },
    },
};
</script>

<style lang="scss" scoped>
.qtPrintWrapper {
    width: 400px;
    .qtPrintplanSetFooter {
        display: flex;
        justify-content: center;
        grid-gap: 30px;
        margin: 20px 0 0 0;
        .qtPrintplanSetBtn {
            text-align: center;
            padding: 6px 36px;
            cursor: pointer;
            background: #e6e6e6;
            user-select: none;
            border: 1px solid grey;
            border-radius: 8px;
        }
    }
    .qtPrintContianer {
        padding: 20px;
        .qtPrintContent {
            height: 500px;
            width: 100%;
            display: flex;
            flex-direction: column;
            grid-gap: 10px;
            .broadcastPlanManagementSearchInputWrapper {
                height: 30px;
                display: flex;
                position: relative;
                .broadcastPlanManagementSearchInput {
                    flex: 1;
                    height: 100%;
                }
                .broadcastPlanManagementSearchInputBtn {
                    position: absolute;
                    right: 10px;
                    top: 50%;
                    width: 18px;
                    height: 18px;
                    transform: translateY(-50%);
                    cursor: pointer;
                    user-select: none;
                }
            }
            .qtPrintContentForm {
                background: #fff;
                border: 1px solid #a8a8a8;
                flex: 1;
                padding: 10px;
                .qtPrinttreelistItem {
                    padding: 5px 10px;
                    display: flex;
                    flex-direction: row;
                    .qtPrintname {
                        width: calc(100% - 100px);
                    }
                    .qtPrinttime {
                        width: 290px;
                    }
                }
                .qtPrinttreelistItemActive {
                    background: #ffe699;
                }
            }
        }
    }
}
</style>
