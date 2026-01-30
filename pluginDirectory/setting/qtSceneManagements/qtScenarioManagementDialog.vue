<template>
    <qtDialogWrapper
        class="qtScenarioManageDialog"
        v-if="dialogFlag !== 'none'"
        :isShowClose="true"
        @close="closeScenarioManageDialog"
    >
        <!-- 新建态势场景 -->
        <div class="qtScenarioManageDialogContent" v-if="dialogFlag != 'none'">
            <div class="qtScenarioManageDialogItem">
                <label class="qtScenarioManageDialogItemlabel">分类</label>
                <qtTextInput class="qtScenarioManageDialogItemInput" v-model="addScenarioData.value" :placeholder="`请输入分类`"/>
            </div>
            <div class="qtScenarioManageDialogBtnContainer">
                <div class="qtScenarioManageDialogBtn" @click="Save">确定</div>
            </div>
        </div>
    </qtDialogWrapper>
</template>

<script>
import pluginsManager from "@p/js/manager";

export default {
    name: "newqtScenarioManagementDialog",
    props: ["http", "baseUrl", "scenesInfo", "PM"],
    data() {
        return {
            dialogFlag: "none",
            addScenarioData: { value: "" },
        };
    },
    created() {
        this.SM = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: 'SceneManagement',
        });
    },
    methods: {
        showAddPlotOraddScenario(type) {
            this.dialogFlag = type;
            this.addScenarioData = { value:"" }
        },
        // 新增分类--场景
        addToSaveScenario() {
            this.closeScenarioManageDialog();
            if (this.addScenarioData.value) {
                const obj = {
                    id: "",
                    name: this.addScenarioData.value,
                };
                this.SM.H.newScenesType(obj).then((res) => {
                        this.$message.success("新建成功!");
                        qtPluginsManager.refs.qtSceneManagements.getClassifyScenarioTree();
                });
            }
        },
        //新增分类--标绘图
        addToSavePlot() {
            this.closeScenarioManageDialog();
            if (this.addScenarioData.value) {
                const obj = {
                    children: [],
                    name: this.addScenarioData.value,
                    id: "",
                };
                this.SM.H.newPlotType(obj).then((res) => {
                        this.$message.success("新建成功!");
                        qtPluginsManager.refs.qtSceneManagements.getPlotList();
                });
            }
        },
        Save() {
            if (this.dialogFlag == "plot") {
                this.addToSavePlot();
            } else {
                this.addToSaveScenario();
            }
        },
        closeScenarioManageDialog() {
            this.dialogFlag = "none";
        },
    },
};
</script>

<style lang="scss" scoped>
.qtScenarioManageDialog {
    width: 400px;
    .qtScenarioManageDialogContent {
        padding: 20px;
        .qtScenarioManageDialogItem {
            display: flex;
            height: 30px;
            align-items: center;
            margin-bottom: 10px;
            .qtScenarioManageDialogItemlabel {
                width: 40px;
                text-align: right;
                padding-right: 10px;
            }
            .qtScenarioManageDialogItemInput {
                height: 100%;
                flex: 1;
            }
        }
        .qtScenarioManageDialogBtnContainer {
            display: flex;
            justify-content: center;
            grid-gap: 30px;
            margin-top: 14px;
            .qtScenarioManageDialogBtn {
                text-align: center;
                padding: 6px 70px;
                cursor: pointer;
                background: #e6e6e6;
                user-select: none;
                border: 1px solid grey;
                border-radius: 8px;
            }
        }
        .qtPlotMapManagement,
        .qtScenarioManagement {
            height: 700px;
        }
    }
}
</style>