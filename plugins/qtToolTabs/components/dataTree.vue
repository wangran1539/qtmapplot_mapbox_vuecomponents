<template>
  <div>
    <qtLayerDataTree  :treeData="treeData" @treeRowClick="treeRowClick" ></qtLayerDataTree>
  </div>
</template>
<script>
  import qtLayerDataTree from "./treeDataItem.vue"
  import pluginsManager from '@p/js/manager'
  export default {
    name: "dataTree",
    props:["http","baseUrl",'type'],
    components:{qtLayerDataTree},
    data () {
      return {
        treeData:[],
      };
    },
    created () {
        pluginsManager.add(this)
        this.PM = pluginsManager.addClass({ 
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'plotManage'
        })
        this.PM.on('treeDataChange',(e)=>{
          this.treeData = e[0]?.children || []
        })
    },
    methods: {
      async treeRowClick(item){
          this.$parent.closeBarFloating();
          if(this.type === 'showTreeData_cut'){
            await this.PM.METHODPASSAGE("plotControlTool","doCut")
          }else{
            await this.PM.METHODPASSAGE("plotControlTool","doCopy")
          }
          await this.PM.METHODPASSAGE("plotControlTool","doPaste",item.id)
      }
    },
  };
</script>

<style lang="scss" scoped>
  
</style>