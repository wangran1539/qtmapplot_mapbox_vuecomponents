<template>
    <div class="qtMapAdminMapDataContainer">
        <div class="qtMapAdminMapDataTitle">
            地图数据
        </div>
        <div class="qtMapAdminMapDataTreeBox">
            <mapAdminMapDatatree 
                ref="tree"
                :classType='classType'
                :controls='controls' 
                :data='data'
                :treeZIndex='treeZIndex'
                :MA='MA'
            />
        </div>
        <div class="qtMapAdminMapDataFoot">
            <div class="qtMapAdminMapDataFT">三维高程数据</div>
            <qtSelect class="qtMapAdminMapDataFI" v-model="heightVisible" :selectList="heightList" @change="changeHeight"/>
        </div>
        <div class="qtMapAdminMapDataFoot">
            <div class="qtMapAdminMapDataFT">高程垂直夸张</div>
            <qtNumberInput  
                class="qtMapAdminMapDataFI"
                v-model="height" 
                :step = 0.1
                :minNum = 1
                @change="changeHeight"
                unit="像素"
            />
        </div>
    </div>
</template>
 
<script>
import mapAdminMapDatatree from "./components/mapAdminMapDataTree.vue";

export default {
    props: ['MA','classType'],
    components: { mapAdminMapDatatree },
    data(){
        return{
            controls: {
                expandIds: [],  //判断是否有这个属性做展开
                treeNodeShowIds:[], //判断是否有这个属性做选中判断
            },
            // treeData: [],
            treeZIndex:0,
            data: [],
            getClassType:'',
            height:1.5, //高程垂直夸张的值
            heightVisible:false,//高程垂直夸张显隐
            heightList:[{label:"打开",value:true},{label:"关闭",value:false}],
            inited:false
        }
    },
    created(){
        this.MA.on('userAllTreeDataList',e=>{  
            this.data = e
            // 增加indeterminate属性,为做半选创造必要条件
            outLoop:
            for(let i = 0; i < this.data.length; i++){
                let item = this.data[i];
                this.$set(item, 'indeterminate', false)
                if(item && item.children){
                    for(let j = 0; j < item.children.length; j++){
                        let childItem = item.children[j];
                        if(childItem.select && item.select === false){
                            this.$set(item,'indeterminate', true);
                            break outLoop;
                        }
                    }
                }
            }
        })
        this.MA.on('userChildrenTreeSetData',e=>{ this.controls = e })
        this.MA.on('classTypeChange',e=>{ this.getClassType = e })
        this.MA.on('highRiseVerticalChange',e=>{ 
            if(e.highRiseVertical){
                this.height = e.highRiseVertical
                this.heightVisible =  e.highRiseVerticalVisible//高程开关待后端给数据
            }
        })
    },
    methods:{
        changeHeight(){
            if(!this.inited){ //防止第一次初始化时调用
              this.inited = true;
              return
            }
            this.MA.changeHeight({highRiseVertical:this.height,highRiseVerticalVisible:this.heightVisible})
            this.MA.changeGetUserStyleData({highRiseVertical:this.height,highRiseVerticalVisible:this.heightVisible})
        }
    }
};
</script>

<style scoped lang="scss">
.qtMapAdminMapDataContainer {
    width: 100%;
    display: flex;
    flex-direction: column;
    margin-top: 20px;
    .qtMapAdminMapDataTitle{
        color: #3074b0;
        font-weight: bold;
    }
    .qtMapAdminMapDataTreeBox{
        // width: 100%;
        padding: 10px 10px 0px 20px;
        box-sizing: border-box;
        // flex: 1;
        border: 1px solid black;
        background: #fff;
        height: 600px;
        margin-top: 10px;
        overflow: hidden;
        overflow-y: auto;
        margin-left: 20px;
    }
    .qtMapAdminMapDataFoot{
        display: flex;
        align-content: center;
        justify-content: space-between;
        margin: 20px 0 0 20px;
        height: 30px;
        grid-gap: 10px;
        .qtMapAdminMapDataFT{
            line-height: 30px;
        }
        .qtMapAdminMapDataFI{
            flex: 1;
        }
    }
}
::-webkit-scrollbar {
    width: 6px;
}
::-webkit-scrollbar-track {
    width: 6px;
    background: rgba(218, 218, 218);
}
::-webkit-scrollbar-thumb {
    background-color: rgb(146, 146, 146);
    background-clip: padding-box;
    min-height: 28px;
    transition: background-color 0.3s;
    cursor: pointer;
}
::-webkit-scrollbar-thumb:hover {
    background-color: rgb(146, 146, 146);
}
</style>