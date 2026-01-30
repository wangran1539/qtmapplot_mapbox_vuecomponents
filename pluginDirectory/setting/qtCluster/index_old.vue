<template>
    <div class="qtClusterWrapper">
        <div class="qtClusterTitle">聚合解聚配置</div>
        <qtFlexScrollContainer class="qtClusterContainer">
            <div class="qtClusterParentItem" v-for="(item,index) in treeData" :key="index">

                <div class="qtClusterParentItemRow">
                    <div class="treeExpandBtnBox">
                        <div class="treeExpandBtn" :style="`transform: rotate(${!expandList.includes(item.id)?225:135}deg);`"></div>
                    </div>
                    <div class="qtClusterParentItemRowName">
                        {{ item.name }}
                    </div>
                    <qtSwitch v-if="index === 0" height="15" v-model="switchObj[item.id]" />
                </div>




                <!-- 这里是空间关系聚合固定的部分 -->
                <div class="qtNewAggregationTreeOneIndexItem" v-if="index === 0">
                    <div class="oneIndexShowChildrenItem">
                        <div>国家立场</div>
                        <qtSelect class="qtNewAggregationItemSelect" v-model="spaceClusterInfo.team" :selectList="selectList.countryStandpointList"  selectPlaceholder="国家/立场/阵营"/>
                    </div>
                     <div class="oneIndexShowChildrenItem">
                        <div>聚合距离</div>
                        <qtNumberInput class="qtNewAggregationItemInput"  v-model="spaceClusterInfo.distance"  unit="px" :step = 1 :minNum = 1 />
                    </div>
                     <div class="oneIndexShowChildrenItem">
                        <div>聚合图标大小</div>
                        <qtNumberInput class="qtNewAggregationItemInput"  v-model="spaceClusterInfo.size"  :step = 0.1  :minNum = 0  />
                    </div>
                </div>


                


                <div class="qtClusterChildrenItem" v-for="(v,i) in item.children" :key="i">
                    <div class="qtClusterChildrenItemIcon" v-html="svgConfig.newAggregationData"></div>
                    <div class="qtClusterChildrenItemName">
                        {{ v.name }}
                    </div>


                    <div class="qtClusterChildrenItemEditBtn" v-if="index !== 0" @click="openSideMenu(item,v)">
                        编辑
                    </div>
                    <qtSwitch class="qtClusterChildrenItemSwitch" v-if="index !== 0" height="15" v-model="switchObj[v.id]" />

                    <qtSelect class="qtAggregationSSItemSelect" v-if="index === 0"  :selectList="selectList.dynamicTargetList" selectPlaceholder="分类"/>
                    <qtPlotSelect class="qtAggregationSSItemSelect" v-if="index === 0"  v-model="selectData.fixedStyle" :selectList="selectList.fixedTargetSvgList"/>

                </div>


            </div>
        </qtFlexScrollContainer>

        <sideMenuVue :CL="CL" :mapLevelList="mapLevelList" />
    </div>
</template>
 
<script>
import pluginsManager from "@p/js/manager";
import svgConfig from '@p/svgConfig'
import sideMenuVue from './sideMenu.vue';

export default {
    name: "qtCluster",
    props: ['http', 'baseUrl'],
    components:{ sideMenuVue },
    data () { 
        return {
            svgConfig,
            spaceClusterInfo: {
                team: '',
                size: 1,
                distance:20
            },
            treeData: [],
            expandList: [],
            switchObj: {},
            mapLevelList: [],
            selectData:{ fixedStyle:"10:001010400400" },
            selectList:{
                countryStandpointList:[
                    { label: "无", value:"无" },
                    { label: "按阵营聚合", value:"按阵营聚合" },
                    { label: "按立场聚合", value:"按立场聚合" },
                    { label: "按国家聚合", value:"按国家聚合" },
                ],
                dynamicTargetList:[
                    { label: "无", value: "无" },
                    { label: "一级", value: "一级" },
                    { label: "二级", value: "二级" },
                ],
                fixedTargetSvgList:[ "10:001010400400","10:001010400100","10:001010400200","10:001010400500","10:001010400300" ]
            },
        }
    },
    created () {
        this.CL = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: 'cluster'
        })
        this.CL.initCompleted().then(() => {
            this.treeData = this.CL.classList
            console.log(this.CL.U.jps(this.treeData),'this.treeData')
        })
        this.ML = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: 'mapLevel'
        })
        this.ML.on('currentLevelListChange',e=>{ this.mapLevelList = e })
    },
    methods:{
        openSideMenu(item,v){
            this.CL.openSideMenu(item,v)
        }
    }
};
</script>

<style scoped lang="scss">
.qtClusterWrapper {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    .qtClusterTitle{
        color: #3074b0;
        font-weight: bold;
        align-items: center;
    }
    .qtClusterContainer{
        margin: 6px 10px 0 10px;
        flex: 1;
        background: #fff;
        border: 1px solid #808080;
        box-sizing: border-box;
        overflow-y: auto;
        padding: 10px 10px 0 10px;
        .qtClusterParentItem{
            width: 316px;
            .qtNewAggregationTreeOneIndexItem{
                padding-left: 50px;
                .oneIndexShowChildrenItem{
                    height: 30px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin: 2px 0;
                    .qtNewAggregationItemSelect{
                        width: 140px;
                        height: 100%;
                    }
                    .qtNewAggregationItemInput{
                        width: 140px;
                        height: 100%;
                    }
                }
            }
            .qtClusterParentItemRow{
                margin: 2px 0;
                display: flex;
                align-items: center;
                .treeExpandBtnBox{
                    width: 20px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 30px;
                    cursor: pointer;
                    user-select: none;
                }
                .qtClusterParentItemRowName{
                    height: 30px;
                    display: flex;
                    align-items: center;
                    flex: 1;
                }
            }
            .qtClusterChildrenItem{
                height: 30px;
                display: flex;
                align-items: center;
                margin: 2px 0 2px 30px;
                .qtClusterChildrenItemIcon{
                    width: 20px;
                    height: 20px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    ::v-deep svg{
                        width: 100%;
                        height: 100%;
                    }
                }
                .qtClusterChildrenItemName{
                    flex: 1;
                }
                .qtClusterChildrenItemEditBtn{
                    margin-right: 40px;
                    cursor: pointer;
                    user-select: none;
                }
                .qtClusterChildrenItemSwitch{
                    
                }
                .qtAggregationSSItemSelect{
                    height: 100%;
                    width: 65px;
                    &:last-child{
                        margin-left: 10px;
                    }
                }
            }
        }
    }
}

.treeExpandBtn {
    width: 6px;
    height: 6px;
    border-left: 1px solid #303030;
    border-top: 1px solid #303030;
}
</style>