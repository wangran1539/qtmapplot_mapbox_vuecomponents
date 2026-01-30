<template>
    <div class="qtAggregationWrapper">
        <titleSet class="titleSet" :AE="AE"/>
        <setList type="zoomLevel" :AE="AE" :activeType="activeType" @activeTypeChange="activeTypeChange" />
        <setList type="organization" :AE="AE" :activeType="activeType" @activeTypeChange="activeTypeChange"/>
        <setList type="formation" :AE="AE" :activeType="activeType" @activeTypeChange="activeTypeChange"/>
        <spaceSet :AE="AE"/>
        <qtAggregationEditing ref="qtAggregationEditing" :AE="AE" />    
    </div>
</template>
 
<script>
import pluginsManager from '@p/js/manager'
import setList from './setList.vue';
import titleSet from './titleSet.vue';
import spaceSet from './spaceSet.vue';
import qtAggregationEditing from './editing/index.vue'

export default {    
    name: "qtAggregation",
    components: { titleSet,setList,spaceSet,qtAggregationEditing },
    props: ['http', 'baseUrl'],
    data(){
        return{
            activeType:"",
        }
    },
    created(){
        this.AE = pluginsManager.addClass({ 
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'aggregationEdit'
        })
    },
    methods:{
        activeTypeChange(type){
            this.activeType=type
        }
    }
};
</script>

<style scoped lang="scss">
.qtAggregationWrapper {
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-rows: auto 2fr 1fr 1fr auto;
  grid-gap: 10px;
  .titleSet{
    margin-bottom: 10px;
  }
}
</style>