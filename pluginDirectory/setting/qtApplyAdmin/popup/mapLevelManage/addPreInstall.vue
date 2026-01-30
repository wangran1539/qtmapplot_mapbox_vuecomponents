<template>
    <qtDialogWrapper  class="addPreInstallWrapper" dialogTitle="新增预设" >
        <div class="addPreInstallContainer">
            <div class="addPreInstallItem">
                <label class="addPreInstallItemName">预设名称</label>
                <qtTextInput class="addPreInstallItemInput" v-model="preInstallName"/>
            </div>
            
        </div>
        <div class="addPreInstallFooter">
            <div class="addPreInstallFooterBtn" @click="submit">确定</div>
            <div class="addPreInstallFooterBtn" @click="close" >取消</div>
        </div>
    </qtDialogWrapper>
</template>

<script>
export default {
    props:["ML"],
    data(){
        return{
            preInstallName:""
        }
    },
    methods:{
        submit(){
            if(!this.preInstallName){
                this.$message("warning","请填写预设名称")
                return
            }
            const data = {name:this.preInstallName,id:this.ML.U.uuid()}
            this.ML.H.styleMaplevelClassifySaveOrUpdateBatch([data],true).then(async (res)=>{
               await this.ML.getPreInstallList()
               this.ML.changeCurrentPreInstall(data.id)
               this.close()
            })
        },
        close(){
            this.$emit("close")
        }
    }
}
</script>

<style lang='scss' scoped>
    .addPreInstallWrapper{
        width: 300px;
        .addPreInstallContainer{
            padding: 20px 20px 0 20px;
            background: #f3f3f3;
            .addPreInstallItem{
                display: flex;
                height: 32px;
                grid-gap: 10px;
                line-height: 32px;
                .addPreInstallItemInput{
                    height: 100%;
                }
                .addPreInstallItemName{
                    white-space: nowrap;
                }
            }
        }
        .addPreInstallFooter{
            display: flex;
            justify-content: center;
            grid-gap: 30px;
            margin: 20px 0;
            .addPreInstallFooterBtn{
                text-align: center;
                padding: 6px 36px;
                cursor: pointer;
                background: #e6e6e6;
                user-select: none;
                border: 1px solid grey;
                border-radius: 8px;
            }
        }
    }
</style>
