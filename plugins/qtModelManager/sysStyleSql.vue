<!--
 * @Date: 2023-10-21 18:33:08
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-10-29 15:49:50
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\qtModelManager\sysStyleSql.vue
-->
<template>
    <qtQuickPage :title="'系统三维模型库'" class="sysStyleSql_box">
        <div class="head">
            <label>样式类型</label>
            <el-popover placement="bottom" width="160" v-model="visible">
                <el-tree 
                class="list_tree"
                :data="treeData" 
                :props="defaultProps"
                @node-click="nodeClick"
                ></el-tree>
                <div style="text-align: right; margin: 0">
                    <el-button 
                        size="mini" 
                        type="text"
                        @click="visible = false"
                        >取消</el-button>
                    <el-button
                        type="primary"
                        size="mini"
                        @click="treeConfirm"
                        >确定</el-button>
                </div>
                <el-select slot="reference" class="checkbox" v-model="value" placeholder="请选择">
                </el-select>
            </el-popover>
        </div>
        <iconGrid :gridData="gridData"  class="iconList" :showType="showType"></iconGrid>
        <div class="botBtns">
            <el-button class="qt-button" icon="el-icon-s-grid" :title="'网格结构'" @click="showType=false"></el-button>
            <el-button class="qt-button" icon="el-icon-menu" :title="'树结构'" @click="showType=true"></el-button>
            <!-- <el-button class="qt-button" icon="el-icon-edit">信息编辑</el-button> -->
            <el-button class="qt-button" icon="el-icon-close" @click="clearModelList"></el-button>
        </div>
    </qtQuickPage>
</template>
 
<script>
import * as modelManagerApi from "../http/qtModelManagerApi";
export default {
    props:['http','baseUrl'],
    data() {
        return {
            options: [
                {
                    value: "选项1",
                    label: "黄金糕",
                },
                {
                    value: "选项2",
                    label: "双皮奶",
                },
                {
                    value: "选项3",
                    label: "蚵仔煎",
                },
                {
                    value: "选项4",
                    label: "龙须面",
                },
                {
                    value: "选项5",
                    label: "北京烤鸭",
                },
            ],
            form: {
                styleName: "xxxxxx",
            },
            visible:false,//弹出框显隐
            createStyleVisible:false,//创建样式显隐
            fileList: [],
            url: "",
            value: "",
            treeData:[],//树结构
            defaultProps: {
                children: 'children',
                label: 'name'
            },
            treeSelNode:undefined,//树节点当前选中的值
            gridData:[],
            showType:false,
        };
    },
    mounted() {
        this.getSelectTree();
    },
    methods: {
        //获取模型树
        getSelectTree() {
            modelManagerApi.getSeclectTree(this.http,this.baseUrl).then((res) => {
                console.log("模型树结构", res);
                let data = res.data.result;
                this.treeData = data;
            });
        },
        //树节点点击事件
        nodeClick(data,node,nodeSelf){
            console.log(data,node,nodeSelf);
            this.treeSelNode = node;
        },
        //树结构确认
        treeConfirm(){
            this.visible = false;
            if(this.treeSelNode.childNodes.length >0){
                this.$message.warning('当前节点下不符合规范，请选择其他节点');
            }else{
                this.value = this.treeSelNode.data.name;
                let param = {
                    id:this.treeSelNode.data.id
                };
                modelManagerApi.getModelListById(this.http,this.baseUrl,param).then(res=>{
                    console.log('模型树节点模型列表',res);
                    this.gridData = res.data.result;
                }).catch(err=>{
                    console.log(err);
                });
            };
            
        },
        //清除模型列表
        clearModelList(){
            this.gridData = [];
            this.value = "";
        },
    },
    beforeDestroy() {},
};
</script>

<style lang="scss" scoped>
.head {
    margin: 10px;
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 5px;
    label {
        display: flex;
        align-items: center;
    }
}
.iconList {
    width: 100%;
    margin: 10px;
}
.qt-button {
    display: flex;
    font-size: 0.5rem;
    flex-direction: row;
    align-items: center;
    justify-content: space-evenly;
    border-radius: 5px;
    background: rgb(230, 230, 230);
    border: 1px solid #000;
}
.botBtns {
    margin: 10px;
    display: grid;
    gap: 5px;
    grid-template-columns: 50px 50px 1fr 30px;
}
.footbtn {
    margin: 10px;
    display: flex;
    left: 30%;
    position: relative;
}
.form {
    margin: 10px;
}
.checkbox {
    border: 1px solid #000;
    border-radius: 5px;
    color: #000;
    .el-input {
        color: #000 !important;
    }
}
.list_tree{
    max-height: 300px;
    overflow-y: auto;
}
</style>