<!--
 * @Date: 2023-10-21 18:25:52
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-11-10 15:29:43
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\qtStyleSqlManager\importExport.vue
-->
<template>
  <div style="width:100%">
        <div class="im_ex_box">
            <div class="qt-button" @click="importVisible = !importVisible">导入样式库</div>
            <div class="qt-button">导出样式库</div>
        </div>
        <qtBorderDialog v-if="importVisible" @close="importVisible=false" class="dialog">
            <div class="dialog_box">
                <div class="dialog_box_header">
                    <label>选择样式库</label>
                    <el-input v-model="fileName" placeholder="请选择文件"></el-input>
                    <el-upload
                        class="upload-demo"
                        :action="baseUrl+'/situationsys/styleLabel/importStyleLabelFile'"
                        :on-change="handleChange"
                        :before-upload="beforeUpload"
                        :show-file-list="false"
                        :http-request="requestFun"
                        accept=".json"
                        :file-list="fileList">
                        <div class="qt-button">选择</div>
                    </el-upload>
                </div>
                <div class="dialog_box_body">
                    <div class="body_left">
                        <el-tree
                            :data="listData"
                            class="left_list"
                            @node-click="nodeClick"
                            :highlight-current="true"
                        >
                        
                        </el-tree>
                        <div class="qt-button" @click="importAllStyle">导入整库</div>
                    </div>
                    <div class="body_right">
                        <iconGrid ref="iconGrid" :gridData="gridData" :props="defaultProps"></iconGrid>
                        <div class="qt-button" @click="addStyle">添加选定的样式</div>
                    </div>
                </div>
            </div>
        </qtBorderDialog>
  </div>
</template>
<script>
import * as styleManageApi from '../http/qtStyleManagerApi';
// 导入导出
export default {
    props:['http','baseUrl'],
    data(){
        return{
            importVisible:false,//导入弹框显隐
            fileList:[],
            fileName:'',//选中的文件名
            listData:[],//列表数据
            gridData:[],
            defaultProps:{
                label:'title',
                img:'img'
            },
        }
    },
    mounted(){

    },
    methods:{
        handleChange(files, fileList) {
            console.log(files,fileList);
            if(fileList.length > 1){
                fileList.splice(0,1);
                console.log(files,fileList);
            };
            this.fileList = fileList;
        },
        beforeUpload(file){
            this.fileName = file.name;
        },
        //自定义上传方法
        requestFun(){
            let param=new FormData();
            console.log(this.fileList);
            param.append('file',this.fileList[0].raw);
            styleManageApi.importStyleForJson(this.http,this.baseUrl,param).then(res=>{
                console.log(res);
                if(res.status != 200){
                    this.fileName = '';
                    this.listData = [];
                    this.gridData = [];
                    this.$message.warning('请校验文件内容!');
                }else if(res.status === 200){
                    this.listData = res.data.result;
                };
            });
        },
        //节点点击方法
        nodeClick(a,b,c){
            console.log(a,b,c);
            let data= b.data;
            this.gridData = data.info;
        },
        //导入整个样式库
        importAllStyle(){

        },
        //添加选中的样式库
        addStyle(){
            let checked = this.$refs.iconGrid.checked;
            if(checked.length >0){
                let param={
                    list:[

                    ]
                };
                styleManageApi.importStyle(this.http,this.baseUrl,param).then(res=>{
                    console.log(res);
                });
            }else{
                this.$message('请先选择样式');
            };
            
        }
    },
    beforeDestroy(){
        
    }
}
</script>

<style lang="scss" scoped>

.im_ex_box{
    margin: 10px;
    display: grid ;
    grid-template-columns: 1fr 1fr;
    gap:5px
}
// .qt-button {
//     display: flex;
//     font-size: 0.5rem;
//     flex-direction: row;
//     align-items: center;
//     justify-content: space-evenly;
//     border-radius: 5px;
//     background: rgb(230, 230, 230);
//     border: 1px solid #000;
// }
.dialog{
    width: 40vw !important;
}
.dialog_box{
    margin: 30px 30px;
    .dialog_box_header{
        display: grid;
        grid-template-columns: 1fr 3fr 1fr;
        gap: 5px;
        align-items: center;
    }
    .dialog_box_body{
        display: grid;
        grid-template-columns: 2fr 3fr;
        gap: 10px;
        margin: 10px 0;
        .body_left{
            display: grid;
            grid-template-rows: auto 1rem;
            grid-template-columns: 1fr;
            gap: 10px;
            .el-tree{
                border: 1px solid #000;
            }
        }
        .body_right{
            display: grid;
            grid-template-columns: 1fr;
            grid-template-rows: auto 1rem;
            gap: 10px;
        }
    }
}
</style>