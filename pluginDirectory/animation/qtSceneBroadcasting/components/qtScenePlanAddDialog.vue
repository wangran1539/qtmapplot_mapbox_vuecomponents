<template>
    <qtDialogWrapper class="qtScenePlanAddDialog" :dialogTitle="dialogTitleList[dialogFlag]" v-if="dialogFlag !== 'none'"
        :isShowClose="true" @close="closeScenePlanManageDialog">
        <!-- 增加态势场景 -->
        <div class="qtScenePlanAddDialogContent" v-if="dialogFlag === 'addScenario'">
            <qtScenePlan :scenePlanType="dialogFlag" :SB="SB" @close="closeScenePlanManageDialog" />
        </div>
        <!-- 增加场景章节 -->
        <div class="qtScenePlanAddDialogContent" v-if="dialogFlag === 'addScenarioSection'">
            <qtScenePlan :scenePlanType="dialogFlag" :SB="SB" @close="closeScenePlanManageDialog" />
        </div>
        <!-- 切换设置 -->
        <div class="qtScenePlanAddDialogContent" v-if="dialogFlag === 'changeSetting'">
            <qtScenePlan :scenePlanType="dialogFlag" :scenePlanInfo="scenePlanInfo" :SB="SB" @close="closeScenePlanManageDialog" />
        </div>
    </qtDialogWrapper>
</template>
  
<script>
import qtScenePlan from './qtScenePlan.vue';
export default {
    props: ["http", "baseUrl", "SB"],
    components: { qtScenePlan },
    data() {
        return {
            dialogFlag: "none",
            dialogTitleList: {
                addScenario: "增加态势场景",
                addScenarioSection: "增加场景章节",
                changeSetting: "切换设置"
            },
            // 新建场景所需数据
            addScenePlanData: {},
            scenePlanInfo: {},
        };
    },
    watch: {
    },
    methods: {
        //增加态势场景
        showAddScenarioFlag() {
            this.dialogFlag = "addScenario";
        },
        //增加场景章节
        showAddScenarioSectionFlag() {
            this.dialogFlag = "addScenarioSection";
        },
        //切换设置
        showChangeSettingFlag(info) {
            this.dialogFlag = "changeSetting";
            this.scenePlanInfo = JSON.parse(JSON.stringify(info))
        },
        closeScenePlanManageDialog() {
            this.dialogFlag = "none";
        },
    },
};
</script>
  
<style lang="scss" scoped>
.qtScenePlanAddDialog {
    width: 340px;

    .qtScenePlanAddDialogContent {
        padding: 20px;

        .qtScenePlanAddDialogItem {
            display: flex;
            height: 30px;
            align-items: center;
            margin-bottom: 10px;

            .qtScenePlanAddDialogItemlabel {
                width: 40px;
                text-align: right;
                padding-right: 10px;
            }

            .qtScenePlanAddDialogItemInput {
                height: 100%;
                flex: 1;
            }
        }

        .qtScenePlanAddDialogBtnContainer {
            display: flex;
            justify-content: center;
            grid-gap: 30px;
            margin-top: 14px;

            .qtScenePlanAddDialogBtn {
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
        .qtScenePlanAddment {
            height: 700px;
        }
    }
}
</style>