<!--
 * @Date: 2023-10-21 16:55:08
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-10-21 17:37:20
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\qtLabelManager\typeList.vue
-->
<template>
  <el-tree class="tree" ref="tree" :data="data"  @node-click="handleNodeClick">
    <span class="custom-tree-node" slot-scope="{ node, data }">
        <span>{{ node.label }}</span>
        <span>
          <el-button
            type="text"
            size="mini"
            icon="el-icon-close"
            :style="{
                position:'absolute',
                right:'20px'
            }"
            @click="remove(node, data)">
          </el-button>
        </span>
      </span>
  </el-tree>
</template>
 
<script>
export default {
    data(){
        return{
            data:[
                {
                    label:'选择的分类编号1234'
                },
                {
                    label:'选择的分类编号1234'
                },
                {
                    label:'选择的分类编号1234'
                },
                {
                    label:'选择的分类编号1234'
                },
                {
                    label:'选择的分类编号1234'
                },
                {
                    label:'选择的分类编号1234'
                },
            ]
        }
    },
    mounted(){

    },
    methods:{
        handleNodeClick(){
            
        },
        remove(node,data){
            this.$refs.tree.remove(node);
        }
    },
    beforeDestroy(){
        
    }
}
</script>

<style scoped>
.tree{
    border: 1px solid #000;
}
</style>