<template>
    <qtDialogWrapper class="sceneManagementDialog" :dialogTitle="dialogTitleList[dialogFlag]" v-if="dialogFlag !== 'none'"
        :isShowClose="true" @close="closeScenePlanManageDialog">
        <!-- 新建场景联播计划 -->
        <div class="sceneManagementDialogContent" v-if="dialogFlag === 'addScenePlan'">
            <div class="sceneManagementDialogItem">
                <label class="sceneManagementDialogItemlabel">名称</label>
                <qtTextInput class="sceneManagementDialogItemInput" v-model="addScenePlanData.name"
                    :placeholder="`请输入名称`" />
            </div>
            <div class="sceneManagementDialogBtnContainer">
                <div class="sceneManagementDialogBtn" @click="addScenePlanSave">
                    确定
                </div>
            </div>
        </div>
        <!-- 场景联播计划 -->
        <div class="sceneManagementDialogContent" v-if="dialogFlag === 'manageScenePlan'">
        </div>
    </qtDialogWrapper>
</template>
  
<script>
import qtScenePlan from './qtScenePlan.vue';
export default {
    props: ["http", "baseUrl"],
    components: { qtScenePlan },
    data() {
        return {
            dialogFlag: "none",
            dialogTitleList: {
                addScenePlan: "新建场景联播计划",
                manageScenePlan: "场景联播计划",
            },
            // 新建场景所需数据
            addScenePlanData: {},
        };
    },
    watch: {
    },
    methods: {
        // 新增场景-显示
        showAddScenePlanFlag() {
            this.addScenePlanData = {
                name: "",
            };
            this.dialogFlag = "addScenePlan";
        },
        // 新增场景-保存
        addScenePlanSave() {
            this.closeScenePlanManageDialog();
        },
        //场景联播计划
        showManageScenePlanFlag() {
            this.dialogFlag = "manageScenePlan";
        },
        closeScenePlanManageDialog() {
            this.dialogFlag = "none";
        },
    },
};
</script>
  
<style lang="scss" scoped>
.sceneManagementDialog {
    width: 400px;

    .sceneManagementDialogContent {
        padding: 20px;

        .sceneManagementDialogItem {
            display: flex;
            height: 30px;
            align-items: center;
            margin-bottom: 10px;

            .sceneManagementDialogItemlabel {
                width: 40px;
                text-align: right;
                padding-right: 10px;
            }

            .sceneManagementDialogItemInput {
                height: 100%;
                flex: 1;
            }
        }

        .sceneManagementDialogBtnContainer {
            display: flex;
            justify-content: center;
            grid-gap: 30px;
            margin-top: 14px;

            .sceneManagementDialogBtn {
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
        .sceneManagementment {
            height: 700px;
        }
    }
}
</style>