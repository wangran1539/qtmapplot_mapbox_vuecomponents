<template>
    <div class="qtAggregationSSContainer" v-if="initShow">
        <div class="qtAggregationSSTitle">
            空间关系聚合设置
        </div>
        <div class="qtAggregationSSItem">
            <div class="qtAggregationSSItemName">固定目标与设施</div>
            <qtSelect class="qtAggregationSSItemSelect" v-model="selectData.fixedClass"  :selectList="selectList.dynamicTargetList"  @change="setChange(0,0)"/>
            <qtPlotSelect class="qtAggregationSSItemSvgSelect"  v-model="selectData.fixedStyle" :selectList="selectList.fixedTargetSvgList" @change="setChange(0,1)" />
        </div>
        <div class="qtAggregationSSItem">
            <div class="qtAggregationSSItemName">动态目标与力量</div>
            <qtSelect class="qtAggregationSSItemSelect" v-model="selectData.dynamicClass"  :selectList="selectList.dynamicTargetList" @change="setChange(1,0)" />
            <qtPlotSelect class="qtAggregationSSItemSvgSelect" v-model="selectData.dynamicStyle" :selectList="selectList.fixedTargetSvgList" @change="setChange(1,1)" />
        </div>
        <div class="qtAggregationSSItem">
            <div class="qtAggregationSSItemName">事件态势</div>
            <qtSelect class="qtAggregationSSItemSelect"  v-model="selectData.eventClass" :selectList="selectList.dynamicTargetList"  :disabled="true" @change="setChange(2,0)" />
            <qtPlotSelect class="qtAggregationSSItemSvgSelect"  v-model="selectData.eventStyle" :selectList="selectList.fixedTargetSvgList" :disabled="true" @change="setChange(2,1)" />
        </div>
        <div class="qtAggregationSSItem">
            <div class="qtAggregationSSItemName">国家与立场</div>
            <qtSelect class="qtAggregationSSItemSelect" v-model="selectData.countryClass" :selectList="selectList.countryStandpointList" :disabled="true" @change="setChange(3,0)"/>
            <div v-if="false" class="qtAggregationSSItembutton" @click="openClassConfig()">分类配置</div>
            <div class="qtAggregationSSItembutton" ></div>
        </div>
        <div class="qtAggregationSSItem">
            <div class="qtAggregationSSItemName">空间聚合距离</div>
            <qtNumberInput  
                class="qtAggregationSSItemNumInput"
                v-model="selectData.pixel" 
                :minNum = 1
                form="Aggregation"
                @change="setChange(4)"
            />
        </div>
        <qtDialogWrapper class="qtAggregationClassConfigDialog"  dialogTitle="敌我分类配置" v-if="ClassConfigShow"  @close="ClassConfigShow = false">
            <classConfigDia :AE='AE' :classConfigData="classConfigData" :treeData="treeData" @closeDia="closeDia"/>
        </qtDialogWrapper>
    
    </div>
</template>
 
<script>
import pluginsManager from '@p/js/manager'
import classConfigDia from './classConfigDia.vue';

export default {
    props: ["allConfigList","AE"],
    components:{classConfigDia},
    data(){
        return{
            selectList:{
                countryStandpointList:[
                    {
                        label: "无",
                        value:"无"
                    },
                    {
                        label: "敌我方分类",
                        value:"敌我方分类"
                    },
                    {
                        label: "立场分类",
                        value:"立场分类"
                    },
                    {
                        label: "国家分类",
                        value:"国家分类"
                    },
                ],
                dynamicTargetList:[
                    {
                        label: "无",
                        value:"无"
                    },
                    {
                        label: "一级分类",
                        value:"一级分类"
                    },
                    {
                        label: "二级分类",
                        value:"二级分类"
                    },
                ],
                fixedTargetSvgList:[ "10:001010400400","10:001010400100","10:001010400200","10:001010400500","10:001010400300" ]
            },
            ClassConfigShow:false,
            initShow:false,
            spaceSetData:null,  //所有空间设置的数据 包含id等信息 修改数据时要从这里取id
            selectData:{
                fixedClass:"无",
                fixedStyle:"10:001010106600",
                dynamicClass:"无",
                dynamicStyle:"10:001010400400",
                eventClass:"无",
                eventStyle:"10:001010106600",
                countryClass:"无",
                pixel:50,
            },
            classConfigData:[],  //传递给立场分类子组件的数据
            treeData:[], //空间关系树数据
        }
    },
    created(){
        this.CC = pluginsManager.addClass({ 
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'countryColorAdmin'
        })
        this.AE.on('spaceSetDataChange',e=>{
            this.spaceSetData = e
        })
        this.AE.on('spaceClassConfigDataChange',e=>{
            this.classConfigData = e
        })
        this.AE.initCompleted().then(() => {
            this.dataBind()
            this.initShow = true
        })
        this.AE.on('aggregationTreeDataChange',e=>{
            this.treeData = e
        })
    },
    methods:{
        closeDia(){
            this.ClassConfigShow = false
        },
        // 空间关系聚合设置修改事件
        async setChange(idVal,styleVal){
            // let param = {}
            // if(idVal === 0){
            //     param.id = this.spaceSetData.固定目标与设施.id
            //     if(styleVal === 0){
            //         param.aggregationType = this.selectData.fixedClass
            //     }else{
            //         param.plotId = this.selectData.fixedStyle
            //     }
            // }else if(idVal === 1){
            //     param.id = this.spaceSetData.动态目标与力量.id
            //     if(styleVal === 0){
            //         param.aggregationType = this.selectData.dynamicClass
            //     }else{
            //         param.plotId = this.selectData.dynamicStyle
            //     }
            // }else if(idVal === 2){
            //     param.id = this.spaceSetData.事件态势.id
            //     if(styleVal === 0){
            //         param.aggregationType = this.selectData.eventClass
            //     }else{
            //         param.plotId = this.selectData.eventStyle
            //     }
            // }else if(idVal === 3){
            //     param.id = this.spaceSetData.国家与立场.id
            //     param.aggregationType = this.selectData.countryClass
            // }else{
            //     param.id = this.spaceSetData.空间聚合距离.id
            //     param.pixel = this.selectData.pixel
            // }


            if(idVal === 0){
                if(styleVal === 0){
                    this.spaceSetData.固定目标与设施.aggregationType = this.selectData.fixedClass
                }else{
                    this.spaceSetData.固定目标与设施.plotId = this.selectData.fixedStyle
                }
                await this.AE.D.styleSaveOrUpdateBatch([this.spaceSetData.固定目标与设施])
            }else if(idVal === 1){
                if(styleVal === 0){
                    this.spaceSetData.动态目标与力量.aggregationType = this.selectData.dynamicClass
                }else{
                    this.spaceSetData.动态目标与力量.plotId = this.selectData.dynamicStyle
                }
                await this.AE.D.styleSaveOrUpdateBatch([this.spaceSetData.动态目标与力量])
            }else if(idVal === 2){
                if(styleVal === 0){
                    this.spaceSetData.事件态势.aggregationType = this.selectData.eventClass
                }else{
                    this.spaceSetData.事件态势.plotId = this.selectData.eventStyle
                }
                await this.AE.D.styleSaveOrUpdateBatch([this.spaceSetData.事件态势])
            }else if(idVal === 3){
                this.spaceSetData.国家与立场.aggregationType = this.selectData.countryClass
                await this.AE.D.styleSaveOrUpdateBatch([this.spaceSetData.国家与立场])
            }else{
                this.spaceSetData.空间聚合距离.pixel = this.selectData.pixel
                await this.AE.D.styleSaveOrUpdateBatch([this.spaceSetData.空间聚合距离])
            }
            
        },
        dataBind(){
            this.selectData.fixedClass = this.spaceSetData.固定目标与设施.aggregationType ? this.spaceSetData.固定目标与设施.aggregationType : this.selectData.fixedClass
            this.selectData.fixedStyle = this.spaceSetData.固定目标与设施.plotId ? this.spaceSetData.固定目标与设施.plotId : this.selectData.fixedStyle
            this.selectData.dynamicClass = this.spaceSetData.动态目标与力量.aggregationType ? this.spaceSetData.动态目标与力量.aggregationType : this.selectData.dynamicClass
            this.selectData.dynamicStyle = this.spaceSetData.动态目标与力量.plotId ? this.spaceSetData.动态目标与力量.plotId : this.selectData.dynamicStyle
            this.selectData.eventClass = this.spaceSetData.事件态势.aggregationType  ? this.spaceSetData.事件态势.aggregationType :  this.selectData.eventClass
            this.selectData.eventStyle = this.spaceSetData.事件态势.plotId ? this.spaceSetData.事件态势.plotId : this.selectData.eventStyle
            this.selectData.countryClass = this.spaceSetData.国家与立场.aggregationType ? this.spaceSetData.国家与立场.aggregationType : this.selectData.countryClass
            this.selectData.pixel = this.spaceSetData.空间聚合距离.pixel ? this.spaceSetData.空间聚合距离.pixel :  this.selectData.pixel
        },
        openClassConfig(){
            if(this.selectData.countryClass === "敌我方分类"){
                this.ClassConfigShow = !this.ClassConfigShow
            }else{
                this.$message.warning("请先选择敌我方分类!");
            }
        },
    }

};
</script>

<style scoped lang="scss">
.qtAggregationSSContainer {
    width: 100%;
    margin-bottom: 40px;
    .qtAggregationSSTitle{
        color: #3074b0;
        font-weight: bold;
        margin: 10px 0;
    }
    .qtAggregationSSItem{
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 14px;
        .qtAggregationSSItemName{
            min-width: 120px;
            text-align: right;
        }
        .qtAggregationSSItemSelect{
            width: 120px;
            height: 30px;
        }
        .qtAggregationSSItemSvgSelect{
            width: 100px;
            height: 30px;
        }
        .qtAggregationSSItembutton{
            width: 70px;
            padding: 4px 15px;
        }
        .qtAggregationSSItemNumInput{
            flex: 1;
            margin-left: 10px;
            height: 30px;
        }
    }
    .qtAggregationClassConfigDialog{
        position: absolute;
        top: 440px;
        left: 420px;
        // height: 300px;
        width: 100%;
    }

}
</style>