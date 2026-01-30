<template>
    <div class="qtGeneralScenarioWrapper">
        <div class="qtGeneralScenarioTitle">通用场景库</div>
        <!-- 场景显示 模式  弹出框 -->
        <qtDialogWrapper class="qtScenePropertyPopup"  v-show="ScenarioManageDiaData.canSet" :dialogTitle="ScenarioManageDiaData.name"  :isShowClose="true" @close="ScenarioManageDiaData.canSet = false"> 
            <qtScenarioManageDialogVue/>
        </qtDialogWrapper>
        <div class="qtGeneralScenarioContainer">
            <qtTextInput class="qtGeneralScenarioSearchInput" v-model="searchText" placeholder="请输入搜索内容"  @keydownEnter="search" />
            <span v-if="!searchText || seachShow" class="searchIcon" v-html="svgConfig.placeSearchInputIcon" @click="search"></span>
            <span v-else class="clearWordIcon" v-html="svgConfig.placeSearchInputClearIcon" @click="textInputClear"></span>
            <div class="qtGeneralScenarioTypeList">
                <div class="qtGeneralScenarioTypeListItem" v-for="(item,index) in typeList" :key="index">
                    <div class="qtGeneralScenarioTLITitle" @click="item.isExpand = !item.isExpand">
                        <div class="qtGeneralScenarioTLITitleBtn" :style="`transform: rotate(${item.isExpand?135:45}deg);`" ></div>
                        <div class="qtGeneralScenarioTLITitleName">{{item.name}}</div>
                    </div>
                    <div class="qtGeneralScenarioTLIChildrenList" v-show="item.isExpand" v-for="(itemChildren,indexChildren) in item.children" :key="indexChildren">
                        <div class="qtGeneralScenarioTLICLItem">
                            <div class="qtGeneralScenarioTLICLItemLeft" @click="openPopupShow(itemChildren)"></div>
                            <div class="qtGeneralScenarioTLICLItemRight">
                                   <div class="qtGeneralScenarioTLICLIRTop">
                                        <div>{{itemChildren.name}}</div>
                                        <div class="qtGeneralScenarioTopSVG">
                                            <span class="qtGeneralScenarioSVG" v-if="itemChildren.type === 'X3d'" v-html="svgConfig.setScenario" ></span>
                                            <span class="qtGeneralScenarioSVG" v-html="svgConfig.addPosition" @click="openDia(index,indexChildren)"></span>
                                        </div>
                                   </div>
                                   <div class="qtGeneralScenarioTLICLIRBottom">
                                        <div class="qtGeneralScenarioTLICLIRBottomType">{{itemChildren.type}}</div>
                                        <div class="qtGeneralScenarioTLICLIRBottomSize">{{itemChildren.size}}</div>
                                   </div>
                            </div>
                        </div>
                        <qtDialogWrapper class="qtScenePropertyDia"  v-show="indexCheck===indexChildren && indexChecks===index && !popupShow" dialogTitle="标号属性"  :isShowClose="true" @close="indexCheck = null">
                            <qtScenarioManageDialogVue/>
                        </qtDialogWrapper>
                   
                    </div>
                </div>
            </div>
        </div>
 
    </div>
</template> 
 
<script> 
import pluginsManager from "@p/js/manager";
import svgConfig from "@p/svgConfig";
import qtScenarioManageDialogVue from './qtScenePropertyDialog.vue';
import request from "@/utils/request";

export default {
    name: "qtGeneralScenario",
    props: ['http','baseUrl'],
    components: {qtScenarioManageDialogVue },
    data(){
        return {
            searchText:null,
            typeList:[],
            svgConfig,
            indexCheck:null,
            indexChecks:null,
            popupShow:false,
            request: request,
            configUrl,
            seachShow:true,
            ScenarioManageDiaData:{
                canSet:false,
                name:"",
            },
        }
    },
    created(){
        this.GS = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: 'qtGeneralScenario'
        })
        this.typeList = this.GS.typeList
    },
    methods:{
        search(){
            let searchArr =  this.searchByName(this.typeList,this.searchText)
            if(searchArr.length){
                this.typeList = searchArr
            }else{
                this.$message.warning("没有搜索到相关数据!")
            }
            this.seachShow = false
        },
        openDia(index,indexChildren){
            this.indexCheck = indexChildren
            this.indexChecks =index
        },
        openPopupShow(itemChildren){
            itemChildren.canSet = !itemChildren.canSet
            this.ScenarioManageDiaData = itemChildren
            console.log(this.ScenarioManageDiaData);
        },
        searchByName(list, query) {
            return list.map(item => {
                if (item.name.includes(query)) {
                    return item;
                }
                if (item.children && item.children.length > 0) {
                    const filteredChildren = this.searchByName(item.children, query);
                    if (filteredChildren.length > 0) {
                        return { ...item, children: filteredChildren };
                    }
                }
                return null;
            }).filter(item => item !== null);
        },
        textInputClear(){
            this.seachShow = true
            this.searchText = null
            this.typeList = JSON.parse(JSON.stringify( this.GS.typeList))
        },
    },
};
</script>

<style lang='scss' scoped>
.qtGeneralScenarioWrapper{
    margin-top: 20px;
    // position: relative;
    .qtScenePropertyPopup{
        width: 1000px;
        height: 800px;
        position: absolute;
        top: 300px;
        left: 800px;
    }
    .qtGeneralScenarioTitle {
        color: #3074b0;
        font-weight: bold;
    }
    .qtGeneralScenarioContainer{
        padding:10px 20px 0 20px;
        position: relative;
        .qtGeneralScenarioSearchInput{
            height: 35px;
        }
        .clearWordIcon{
            cursor: pointer;
            position: absolute;
            top:18px;
            right:30px;
            width: 20px;
        }
        .searchIcon{
            cursor: pointer;
            position: absolute;
            top:18px;
            right:30px;
        }
        .qtGeneralScenarioTypeList{
            box-sizing: border-box;
            border: 1px solid black;
            background: #fff;
            height: 800px;
            margin-top: 10px;
            overflow: hidden;
            overflow-y: auto;
            .qtGeneralScenarioTypeListItem{
                .qtGeneralScenarioTLITitle{
                    display: flex;
                    align-items: center;
                    background: #f3f3f3;
                    padding: 10px;
                    cursor: pointer;
                    .qtGeneralScenarioTLITitleBtn{
                        display: block;
                        content: "";
                        width: 8px;
                        height: 8px;
                        border-top: 1px solid #0b0b0b;
                        border-right: 1px solid #0b0b0b;
                        transform: rotate(45deg);
                        // margin-top: 2px;
                    }
                    .qtGeneralScenarioTLITitleName{
                        margin-left: 5px;
                        font-size: 16px;
                        font-weight: 600;
                    }
                }
                .qtGeneralScenarioTLIChildrenList{
                    .qtGeneralScenarioTLICLItem{
                        display: flex;
                        padding: 0 20px;
                        margin-top: 10px;
                        .qtGeneralScenarioTLICLItemLeft{
                            height: 60px;
                            width: 60px;
                            border: 1px solid #666;
                        }
                        .qtGeneralScenarioTLICLItemRight{
                            flex: 1;
                            margin-left: 10px;
                            display: flex;
                            flex-direction: column;
                            justify-content: center;
                            .qtGeneralScenarioTLICLIRTop{
                                display: flex;
                                align-items: center;
                                justify-content: space-between;
                                .qtGeneralScenarioTopSVG{
                                    display: flex;
                                    .qtGeneralScenarioSVG{
                                        cursor: pointer;
                                        width: 20px;
                                        height: 20px;
                                        color: red;
                                        margin-left: 5px;
                                    }
                                }
                            }
                            .qtGeneralScenarioTLICLIRBottom{
                                width: 50%;
                                display: flex;
                                align-items: center;
                                justify-content: space-between;
                                margin-top: 5px;
                                color: #a6a6a6;
                            }
                        }
                    }
                    .qtScenePropertyDia{
                        position: absolute;
                        left:440px;
                        top:300px;
                        width: 100%;
                    }
                   
                    .qtPlotT3dEditor{
                        position: fixed;
                        right: 10%;
                        top: 10%;
                    }
                }
            }
        }
    }
}

::-webkit-scrollbar {
    background-color: #f0f0f0;
    width: 8px;
    height: 8px;
}
::-webkit-scrollbar-track {
    background: initial;
}
::-webkit-scrollbar-thumb {
    background: #ccc;
    border-radius: 20px;
    &:hover {
        background: #aaa;
    }
}
</style>