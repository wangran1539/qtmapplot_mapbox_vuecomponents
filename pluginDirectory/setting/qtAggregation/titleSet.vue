<template>
    <div class="qtAggregationTSContainer">
        <qtSelect 
            class="qtAggregationTSSelect"
            v-model="configId"
            :defaultProps="{label:'name',value:'id'}"
            :selectList="allConfigList" 
        />
        <div class="qtAggregationTSBtn" ><i v-html="svgConfig.mapLevelAddPreInstall"></i></div>
        <div class="qtAggregationTSBtn" ><i v-html="svgConfig.mapLevelDeletePreInstall"></i></div>
    </div>
</template>
 
<script>
import svgConfig from '../../../plugins/svgConfig';

export default {
    props:["AE"],
    data(){
        return{
            svgConfig,
            allConfigList:[],  //所有的配置方案 以及配置方案的信息
            configId:'',
        }
    },
    created(){
        this.AE.initCompleted().then(() => {
            this.allConfigList =  this.AE.D.getAllConfigList()
            this.AE.changeCurrentConfig(this.allConfigList[0].id)
        })
        this.AE.on('currentConfigIdChange',configId =>{
            this.configId = configId
        })
    }
};
</script>

<style scoped lang="scss">
.qtAggregationTSContainer {
    width: 100%;
    display: flex;
    grid-gap: 10px;
    .qtAggregationTSSelect{
        flex: 1;
        margin-left: 20px;
    }
    .qtAggregationTSBtn{
        background: #e6e6e6;
        border: 1px solid #737373;
        border-radius: 6px;
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        user-select: none;
        width: 30px;
        height: 30px;
        i{
            display: block;
            width: 16px;
            height: 16px;
        }
    }

}
</style>