<template>
  <qtDialogWrapper
    class="qtScenarioManageDialog"
    :dialogTitle="dialogTitleList[dialogFlag]"
    v-if="dialogFlag !== 'none'"
    :isShowClose="true"
    @close="closeScenarioManageDialog"
  >
    <!-- 新建态势场景 -->
    <div
      class="qtScenarioManageDialogContent"
      v-if="dialogFlag === 'addScenario'"
    >
      <div class="qtScenarioManageDialogItem">
        <label class="qtScenarioManageDialogItemlabel">名称</label>
        <qtTextInput
          class="qtScenarioManageDialogItemInput"
          v-model="addScenarioData.name"
          :placeholder="`请输入名称`"
        />
      </div>
      <div class="qtScenarioManageDialogItem">
        <label class="qtScenarioManageDialogItemlabel">分类</label>
        <qtSelectInput
          class="qtScenarioManageDialogItemInput"
          v-model="addScenarioData.classify"
          :selectList="addScenarioClassifyList"
          :placeholder="`请输入或选择分类`"
        />
      </div>
      <div class="qtScenarioManageDialogBtnContainer">
        <div class="qtScenarioManageDialogBtn" @click="addScenarioSave">
          确定
        </div>
      </div>
    </div>
    <!-- 态势场景 -->
    <div
      class="qtScenarioManageDialogContent"
      v-if="dialogFlag === 'manageScenario'"
    >
      <qtScenarioManagement
        class="qtScenarioManagement"
        :http="http"
        :baseUrl="baseUrl"
        :btns="['open']"
        @close="closeScenarioManageDialog"
      />
    </div>
    <!-- 标绘图 -->
    <div
      class="qtScenarioManageDialogContent"
      v-if="dialogFlag === 'managePlotMap'"
    >
      <qtPlotMapManagement
        class="qtPlotMapManagement"
        :http="http"
        :baseUrl="baseUrl"
        :btns="['open']"
      />
    </div>
    <!-- 体系图 -->
    <div
      class="qtScenarioManageDialogContent"
      v-if="dialogFlag === 'txPlotMap'"
    >
      <qtPlotMapTxScenior
        class="qtPlotMapManagement"
        :http="http"
        :baseUrl="baseUrl"
        :scenesInfo="scenesInfo"
      />
    </div>
    <!-- 数据图 -->
    <div
      class="qtScenarioManageDialogContent"
      v-if="dialogFlag === 'ZzPlotMap'"
    >
      <qtPlotMapZzData
        class="qtPlotMapManagement"
        :http="http"
        :baseUrl="baseUrl"
        :scenesInfo="scenesInfo"
      />
    </div>
  </qtDialogWrapper>
</template>

<script>
import { addScenarioSave, getScenarioClassifyList } from "@p/http/qtPlotManage.js";

export default {
  props: ["http", "baseUrl", "scenesInfo", "PM"],
  data() {
    return {
      dialogFlag: "none",
      dialogTitleList: {
        addScenario: "新建态势场景",
        manageScenario: "态势场景",
        managePlotMap: "标绘图管理",
        txPlotMap: "体系图管理",
        ZzPlotMap: "数据图管理",
      },
      // 新建场景所需数据
      addScenarioData: {},
      addScenarioClassifyList: [],
    };
  },
  watch: {
    // dialogFlag(val){
    //     if(val){
    //         // 这里本来应该用nextTick做，但是用nextTick之后dom还是没有加载完，导致设置焦点失败
    //         // 暂时先用延时把
    //         setTimeout(()=>{
    //             this.$refs[`${val}Input`].$el.focus()
    //         },300)
    //     }
    // }
  },
  methods: {
    // 新增场景-显示
    showAddScenarioFlag() {
      this.addScenarioData = {
        name: "",
        classify: {},
      };
      this.dialogFlag = "addScenario";
      //新建态势场景打开后，自动获取输入框焦点
      this.$nextTick(()=>{
       document.querySelector('qtTextInputContent') && document.querySelector('qtTextInputContent').focus()
      })
      this.getScenarioClassifyList();
    },
    // 新增场景-获取分类列表
    getScenarioClassifyList() {
      getScenarioClassifyList(this.http, this.baseUrl).then((res) => {
        if (res.data.code === 200) {
          this.addScenarioClassifyList = res.data.result.map((item) => {
            (item.label = item.name), (item.value = item.id);
            return item;
          });
        }
      });
    },
    // 新增场景-保存
    addScenarioSave() {
        if (this.addScenarioData.name && this.addScenarioData.classify.value && this.addScenarioData.classify.value.trim().length !==0) {
            let params;
            this.closeScenarioManageDialog();
            if (this.addScenarioData.classify.type === "input") {
                let classify = this.addScenarioClassifyList.find(
                    (item) => item.label === this.addScenarioData.classify.value
                );
                if (classify) {
                    params = {
                        classifyId: classify.value,
                        insert: 0,
                        name: this.addScenarioData.name,
                    };
                } else {
                    params = {
                        insert: 1,
                        name: this.addScenarioData.name,
                        tsScenesClassify: {
                            name: this.addScenarioData.classify.value,
                        },
                    };
                }
            } else if (this.addScenarioData.classify.type === "select") {
                params = {
                    classifyId: this.addScenarioData.classify.value,
                    insert: 0,
                    name: this.addScenarioData.name,
                };
            }
            addScenarioSave(this.http, this.baseUrl, params).then((res) => {
                if (res.data.code === 200) {
                    this.$message.success("添加成功!");
                    // 调用切换函数
                    this.PM.changeScenes(res.data.result)
                } else {
                    this.$message.warning("添加失败!");
                }
            });
        } else {
            if(this.addScenarioData.name.trim().length === 0){
                this.$message.error('场景名称不能为空')
            }else if(!this.addScenarioData.classify.value){
                this.$message.error('场景分类不能为空')
            }else if(this.addScenarioData.classify.value && this.addScenarioData.classify.value.trim().length === 0){
                this.$message.error('场景分类不能为空')
            }
            // console.warn("请输入名称和分类");
        }
    },
    //态势场景管理
    showManageScenarioFlag() {
      this.dialogFlag = "manageScenario";
    },
    closeScenarioManageDialog() {
      this.dialogFlag = "none";
    },
    //标绘图管理
    showManagePlotMapFlag() {
      this.dialogFlag = "managePlotMap";
    },
    //体系图管理
    showTxPlotMapFlag() {
      this.dialogFlag = "txPlotMap";
    },
    //数据图管理
    showZzPlotMapFlag() {
      this.dialogFlag = "ZzPlotMap";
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