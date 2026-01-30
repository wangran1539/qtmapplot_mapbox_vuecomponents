<template>
    <qtDialogWrapper
        class="addColorSchemeDialog"
        :dialogTitle="dialogTitle"
        :isShowClose="true"
        @close="closeScenarioManageDialog"
    >
        <div class="addColorSchemeDialogContent">
            <div class="addColorSchemeDialogItem">
                <label class="addColorSchemeDialogItemlabel">方案名称</label>
                <qtTextInput v-if='isEdit' class="addColorSchemeDialogItemInput" :placeholder="`请输入名称`"  v-model="inputValue" @change="changeName"/>
                <div v-else>{{inputValue}}</div>
            </div>
            <div v-if='isEdit' class="addColorSchemeDialogBtn addColorSchemeDialogBtnXjlc" @click="campuManagementShow = !campuManagementShow">
                阵营管理
            </div>
            <div class="addColorSchemeDialogBodyContainer">
                <standColorOption
                    ref="standColorOption"
                    :CC='CC'
                    :CM="CM"
                    :isEdit="isEdit"
                    :http='http'
                    :baseUrl='baseUrl'
                />
            </div>
            <qtDialogWrapper class="campuManagementDialog"  dialogTitle="阵营管理" v-show="campuManagementShow" :isShowClose="true"   @close="campuManagementShow = false">
                <colorCampuManagement :CC="CC" @close="campuManagementShow = false"/>
            </qtDialogWrapper>
        </div>
    </qtDialogWrapper>
</template>

<script>
import colorCampuManagement from './colorCampuManagement.vue';
import standColorOption from "./standColorOption.vue";

export default {
    name: "addColorSchemeDialog",
    components: {
        standColorOption,
        colorCampuManagement,
    },
    props: ['CC','http','baseUrl',"CM", 'isEdit'],
    data() {
        return {
            dialogTitle: "国家配色方案",
            inputValue: "",
            oldValue:'',
            campuManagementShow:false,
        };
    },
    created() {
        this.CC.on('getTextName',e=>{ 
            this.inputValue = e 
        })
        this.CC.on('addTextName',e=>{ 
            this.inputValue = e 
        })
    },
    methods: {
        changeName() {
            this.CC.changeName(this.inputValue)
        },
        closeScenarioManageDialog() {
            this.$emit("close");
        },
    },
};
</script>

<style lang="scss" scoped>
.addColorSchemeDialog {
    height: 800px;
    width: 365px;
    .addColorSchemeDialogBtn {
        text-align: center;
        padding: 6px 40px;
        cursor: pointer;
        background: #e6e6e6;
        user-select: none;
        border: 1px solid grey;
        border-radius: 8px;
    }
    .addColorSchemeDialogBtnXjlc {
        width: 40%;
        padding: 1px 20px;
        border-radius: 5px;
    }
    .addColorSchemeDialogContent {
        padding: 20px ; 
        .addColorSchemeDialogItem {
            display: flex;
            height: 30px;
            align-items: center;
            margin-bottom: 10px;
            .addColorSchemeDialogItemlabel {
                width: 70px;
                // text-align: right;
                padding-right: 10px;
            }
            .addColorSchemeDialogItemInput {
                height: 100%;
                flex: 1;
            }
        }
        .addColorSchemeDialogBtnContainer {
            display: flex;
            justify-content: center;
            grid-gap: 30px;
            margin-top: 14px;
        }
        .qtPlotMapManagement,
        .qtScenarioManagement {
            height: 700px;
        }
    }

    .campuManagementDialog{
        position: absolute;
        top: 0;
        left: 385px;
        width: 80%;
    }
}
</style>