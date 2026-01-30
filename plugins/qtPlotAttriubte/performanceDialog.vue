<!--
 * @Date: 2023-10-23 13:56:05
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-10-25 15:11:01
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\qtPlotAttriubte\performanceDialog.vue
-->
<template>
    <qtBorderDialog :title="'武器平台'" class="dialog_box">
        <!-- <el-dropdown trigger="click" @command="clickMethod">
            <span class="el-dropdown-link">
                {{ btnName }}<i class="el-icon-arrow-down el-icon--right"></i>
            </span>
            <el-dropdown-menu slot="dropdown">
                <el-dropdown-item
                    v-for="(item, key) in options"
                    :key="key"
                    :command="item.label"
                    >{{ item.label }}</el-dropdown-item
                >
            </el-dropdown-menu>
        </el-dropdown> -->
        <div class="tree_box">
            <!-- <div class="tree_box_header">{{ selectType }}</div> -->
            <el-tree 
                :data="treeData" 
                node-key="id"
                :load="loadNode"
                lazy 
                style="maxHeight:350px;overflowY:auto;"
                >
                <span class="custom-tree-node" slot-scope="{ node, data }">
                    <span v-if="data.leaf && data.leaf === true"><el-checkbox class="tree_box_check" v-model="node.checked" @change='checkChange(node)'>{{data.dirName}}</el-checkbox></span>
                    <span v-else  style="display: flex;font-size:0.9rem;"><div v-if="data.nodeType && data.nodeType === 'country'" :style="{
                        backgroundImage:'url('+imgBaseUrl+data.dirName+'.png)',
                        backgroundRepeat:'no-repeat',
                        backgroundSize:'100% 100%',
                        width:'20px',
                        height:'20px',
                    }"></div>{{ data.dirName }}</span>
                </span>
            </el-tree>
        </div>
        <span slot="footer" class="footer">
            <el-button class="qt-button" @click="confirm">确认</el-button>
            <el-button class="qt-button" @click="cancel">取消</el-button>
        </span>
    </qtBorderDialog>
</template>
 
<script>
import * as attributesApi from '../http/qtPlotAttributes';
export default {
    props:{
        imgBaseUrl:{
            type:String,
            default:()=>{
                return '../../public/imgs/'
            }
        },
        http:{
            type: Function,
            default: (() => {
                return function(){}
            })
        },
        baseUrl:{
            type: Object,
            default: (() => {
                return {}
            })
        },
    },
    data() {
        return {
            btnName: "选择武器装备类型",
            options: [
                {
                    label: "陆基武器平台",
                },
                {
                    label: "海基武器平台",
                },
                {
                    label: "空基武器平台",
                },
                {
                    label: "陆基发射弹药",
                },
                {
                    label: "海基发射弹药",
                },
                {
                    label: "空基发射弹药",
                },
                {
                    label: "侦查平台",
                },
            ],
            selectType: "陆基武器平台",
            treeData: [],
            props: {
                label: 'dirName',
                children: 'children',
                isLeaf: 'leaf'
            },
            checkNode:null,
        };
    },
    mounted() {
        this.getTreeData();
    },
    methods: {
        //获取树结构
        getTreeData(){
            attributesApi.getCountryList(this.http,this.baseUrl).then(res=>{
                console.log(res);
                let country = res.data.result;
                attributesApi.getNodeTree(this.http,this.baseUrl).then(r=>{
                    console.log(r);
                    let leafNode = r.data.result;
                    country.forEach(item=>{
                        item.nodeType = 'country';
                        item.leaf = false;
                        item.children = leafNode;
                    });
                    console.log(country);
                    this.treeData = country;
                });
                
            });
        },
        //武器平台选择事件
        clickMethod(item) {
            console.log(item);
            this.selectType = item;
        },
        //选中状态改变时
        checkChange(node){
            if(this.checkNode){
                this.checkNode.checked = false;
            };
            this.checkNode = node;
            console.log('选中当前节点为:',node);
            // let params = {
            //     "entityType": node.data.entityType,
            //     "id": node.data.id,
            // };
            // attributesApi.getPerfermation(this.http,this.baseUrl,params).then(res=>{
            //     console.log('获取的性能信息为:',res);
            // });
        },
        confirm(){
            this.$emit('close');
             this.$parent.getPerferMation(this.checkNode.data);
        },
        cancel(){
            this.$emit('close')
        },
        loadNode(node, resolve) {
            if(node.data instanceof Object){
                console.log(node);
                if(node.data.children && node.data.children.length > 0){
                    resolve(node.data.children)  
                }
                else if(node.data.children && node.data.children.length === 0){
                    let countryId = this.getCountryId(node);
                    console.log('countryId',countryId);
                    let params = {
                        "entityType": node.data.entityType,
                        "id": node.data.id,
                        "contryId": countryId
                    };
                    attributesApi.getLeafNode(this.http,this.baseUrl,params).then(res=>{
                        let leafData = res.data.result;
                        leafData.forEach(item=>{
                            item.leaf = true;
                        });
                        console.log(leafData);
                        resolve(leafData);
                    });
                }else if(node.data.leaf === true){
                    resolve([])
                };
            };
        },
        getCountryId(node){
            let id ;
            if(node.data.nodeType && node.data.nodeType === "country"){
                console.log('countryNode',node);
                id =  node.data.id;
            }else{
                id = this.getCountryId(node.parent);
            };
            return id;
        },
    
    },
    beforeDestroy() {},
};
</script>

<style lang="scss" scoped>
.dialog_box {
    width: 200px !important;
}
.el-dropdown {
    border: 1px solid #000;
    height: 1.2rem;
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    justify-content: space-around;
    align-items: center;
    margin: 5px 5%;
    border-radius: 5px;
    background: rgb(243, 243, 243);
}
.el-dropdown-menu {
    border: 1px solid #000;
    background: rgb(243, 243, 243);
}
.tree_box{
    margin: 10px;
    border: 1px solid #000;
    background: white;
    min-height: 200px;
}
.tree_box_header{
    display: flex;
    flex-direction: row;
    justify-content: space-evenly;
    align-items: center;
    font-weight: bolder;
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
.footer{
    display: flex;
}
.tree_box_check{
    .el-checkbox__label{
        font-size: 0.5rem !important;
    }
}

</style>