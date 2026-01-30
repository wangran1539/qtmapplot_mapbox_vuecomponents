<template>
    <qtDialogWrapper
        class="qtEventThemesDialogWrapper"
        v-if="dialogKey"
        :dialogTitle="dialogTitle[dialogKey]"
        :isShowClose="true"
        @close="closeDialog">
        <addEventThemesDialog v-if="dialogKey === 'addEventThemes'" class="addEventThemesDialog" :http="http" :baseUrl="baseUrl"  />
  </qtDialogWrapper>
</template>

<script>
import addEventThemesDialog from './components/addEventThemesDialog.vue'
export default {
    props:["http","baseUrl","echartTemplateList"],
    components:{
        addEventThemesDialog,
    },
    data(){
        return{
            dialogKey:'',
            dialogTitle:{
                "addEventThemes":"新建事件专题",
            },
            eventThemesId:"",
            eventThemesData:{}
        }
    },
    methods:{
        openDialog(key,param,param1){
            // 先处理param再赋值key
            this.dialogKey = key
            switch(key){
            }
        },
        closeDialog(){
            this.dialogKey=""
        }
    }
}
</script>

<style lang="scss" scoped>
.qtEventThemesDialogWrapper{
    position: absolute;
    .addEventThemesDialog{
        width: 360px;
    }
}
</style>