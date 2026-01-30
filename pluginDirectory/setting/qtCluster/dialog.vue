<template>
    <div class="qtClusteDialogWrapper">
        <qtDialogWrapper class="qtClusteDialogAddRule" dialogTitle="新增规则" v-show="dialogType === 'rule'">
            <qtFlexScrollContainer class="qtClusteDialogAddRuleContainer">
                <!-- <qtDragTree>

                </qtDragTree> -->
                <div class="qtClusteDialogAddRuleListItem" :class="{qtClusteDialogAddRuleListItemSelect:item.id === ruleSelectItem.id}" v-for="(item,index) in classList" :key="index" @click="ruleSelectItem = item">
                    {{ item.allName }}
                </div>
            </qtFlexScrollContainer>
            <qtTextInput v-model="ruleName" />
            <div class="qtClusteDialogAddRuleFooter">
                <div class="qtClusteDialogAddRuleFooterBtnItem" @click="addRule">
                    确定
                </div>

                <div class="qtClusteDialogAddRuleFooterBtnItem" @click="closeDialog">
                    取消
                </div>
            </div>
        </qtDialogWrapper>
    </div>
</template>

<script>
export default {
    props:['CL', 'classList'],
    data(){
        return{
            ruleSelectItem:{},
            dialogType:'',
            ruleName:''
        }
    },
    created(){
        this.CL.on('dialogTypeChange',e=>{ 
            this.ruleSelectItem = {}
            this.ruleName = ''
            this.dialogType = e
        })
    },
    methods:{
        closeDialog(){
            this.CL.closeDialog()
        },
        addRule(){
            if(!this.ruleSelectItem.id){
                this.$message({ message:'请选择分类', type:'warning' })
                return
            }
            this.CL.addRule(this.ruleSelectItem,this.ruleName)
        }
    }

}
</script>

<style lang="scss" scoped>
.qtClusteDialogWrapper{
    .qtClusteDialogAddRule{
        position: absolute;
        top: 100px;
        left: calc(100% + 30px);
        width: 300px;
        .qtClusteDialogAddRuleContainer{
            height: 300px;
            .qtClusteDialogAddRuleListItem{
                border-bottom: 1px solid #000;
                padding: 4px 0 4px 4px;
                cursor: pointer;
                user-select: none;
            }
            .qtClusteDialogAddRuleListItemSelect{
                background: #ffe699;
            }
        }
        .qtClusteDialogAddRuleFooter{
            margin: 10px 86px;
            display: flex;
            justify-content: space-between;
            .qtClusteDialogAddRuleFooterBtnItem{
                background: #e6e6e6;
                border: 1px solid #737373;
                cursor: pointer;
                user-select: none;
                border-radius: 6px;
                padding: 2px 8px;
            }
        }
    }
}
</style>
