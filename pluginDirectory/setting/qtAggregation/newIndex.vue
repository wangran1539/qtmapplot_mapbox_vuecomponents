<template>
    <div class="qtNewAggregationWrapper">
        <div class="qtNewAggregationTitle">聚合解聚配置</div>
        <div class="qtNewAggregationTree">
            <div class="qtNewAggregationTreeItem" v-for="(item,index) in titleList" :key="index">
                <div class="qtNewAggregationTreeTitle">
                    <div  class="qtNewAggregationTreeTitleLeft">
                        <div class="treeExpandBtn" :style="`transform: rotate(${item.isExpand?225:135}deg);`"></div>
                        <div class="qtNewAggregationTreeTitleLeftText">{{item.name}}</div>
                    </div>
                    <qtSwitch v-show="index === 0" height="15" />
                </div>
                <!-- 这里是空间关系聚合固定的部分 -->
                <div class="qtNewAggregationTreeOneIndexItem" v-if="index === 0">
                    <div class="oneIndexShowChildrenItem">
                        <div>国家立场</div>
                        <qtSelect class="qtNewAggregationItemSelect" :selectList="selectList.countryStandpointList"  selectPlaceholder="国家/立场/阵营"/>
                    </div>
                     <div class="oneIndexShowChildrenItem">
                        <div>聚合距离</div>
                        <qtNumberInput class="qtNewAggregationItemInput"  v-model="aggregationDistance"  unit="px" :step = 1 :minNum = 1 />
                    </div>
                     <div class="oneIndexShowChildrenItem">
                        <div>聚合图标大小</div>
                        <qtNumberInput   class="qtNewAggregationItemInput"  v-model="aggregationSize"  :step = 0.1  :minNum = 0  />
                    </div>
                </div>
                <div class="qtNewAggregationTreeChildrenItem" v-for="(treeChildren,treeIndex) in item.children" :key="treeIndex">
                    <div class="childrenItemLeft">
                        <div class="qtNewAggregationTreeItemChildrenIcon" v-html="svgConfig.newAggregationData"></div>
                        <div class="qtNewAggregationTreeItemChildrenName">{{treeChildren.name}}</div>
                    </div>
                    <div  v-if="treeChildren.type === 'switch'" class="qtNewAggregationTreeItemChildrenEdit">编辑</div>
                    <qtSwitch  v-if="treeChildren.type === 'switch' " height="15" v-model="treeChildren.switch" />
                    <div v-if="treeChildren.type ==='select' && show" class="qtNewAggregationTreeItemChildrenSelect">
                        <qtSelect class="qtAggregationSSItemSelect"   :selectList="selectList.dynamicTargetList" selectPlaceholder="分类"/>
                        <qtPlotSelect class="qtAggregationSSItemSelect"   v-model="selectData.fixedStyle" :selectList="selectList.fixedTargetSvgList" @change="setChange"/>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
 
<script>
import pluginsManager from '@p/js/manager'
import svgConfig from '@p/svgConfig'

export default {    
    name: "qtNewAggregation",
    props: ['http', 'baseUrl'],
    data(){
        return{
            activeType:"",
            openChildren:[],
            titleList:[],
            svgConfig,
            selectList:{
                countryStandpointList:[
                    {
                        label: "无",
                        value:"无"
                    },
                    {
                        label: "按阵营聚合",
                        value:"按阵营聚合"
                    },
                    {
                        label: "按立场聚合",
                        value:"按立场聚合"
                    },
                    {
                        label: "按国家聚合",
                        value:"按国家聚合"
                    },
                ],
                dynamicTargetList:[
                    {
                        label: "无",
                        value: "无"
                    },
                    {
                        label: "一级",
                        value: "一级"
                    },
                    {
                        label: "二级",
                        value: "二级"
                    },
                ],
                fixedTargetSvgList:[ "10:001010400400","10:001010400100","10:001010400200","10:001010400500","10:001010400300" ]
            },
            aggregationDistance:50,
            aggregationSize:1.5,
            selectData:{
                fixedStyle:"10:001010400400",
            },
            show:false,
        }
    },
    created(){
        this.AE = pluginsManager.addClass({ 
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'aggregationEdit'
        })
        this.titleList = this.AE.newTitleList
        setTimeout(() => {
            this.show = true
        });
    },
    methods:{
        activeTypeChange(type){
            this.activeType=type
        },
        setChange(){
            console.log(111);
        },
       
    }
};
</script>

<style scoped lang="scss">
.qtNewAggregationWrapper {
  width: 100%;
  height: 100%;
    .qtNewAggregationTitle {
        color: #3074b0;
        font-weight: bold;
        align-items: center;
    }
    .qtNewAggregationTree {
        background: #fff;
        border: 1px solid #a8a8a8;
        padding: 20px;
        height: 95%;
        margin-top: 10px;
        .qtNewAggregationTreeTitle{
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 10px;
            .qtNewAggregationTreeTitleLeft{
                display: flex;
                justify-content: space-between;
                align-items: center;
                .treeExpandBtn {
                    width: 6px;
                    height: 6px;
                    border-left: 1px solid #303030;
                    border-top: 1px solid #303030;
                    margin-right: 10px;
                }
                .qtNewAggregationTreeTitleLeftText{
                    font-size: 16px;
                    font-weight: 600;
                }
            }
        }
        .qtNewAggregationTreeChildrenItem{
            margin: 10px 0 10px 16px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            .childrenItemLeft{
                display: flex;
                align-items: center;
                width: 50%;
                .qtNewAggregationTreeItemChildrenIcon{
                    margin-top: 4px;
                    margin-right: 2px;
                }
            }
            .qtNewAggregationTreeItemChildrenSelect{
                display: flex;
                align-items: center;
                justify-content: space-between;
                width: 140px;
                .qtAggregationSSItemSelect{
                    height: 25px;
                    width: 65px;
                }
            }
        }
        .qtNewAggregationTreeOneIndexItem{
            .oneIndexShowChildrenItem{
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-bottom: 10px;
                margin-left: 16px;
                .qtNewAggregationItemSelect{
                    width: 140px;
                    height: 25px;
                }
                .qtNewAggregationItemInput{
                    width: 140px;
                    height: 25px;
                }
            }
        }
    }
}
</style>