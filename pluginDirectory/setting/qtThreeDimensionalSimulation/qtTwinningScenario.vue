<template>
    <div class="qtTwinningScenarioWrapper">
        <div class="qtTwinningScenarioTitle">孪生场景库</div>
        <div class="qtTwinningScenarioContainer">
            <qtTextInput class="qtTwinningScenarioSearchInput" v-model="searchText" placeholder="请输入搜索关键字" @keydownEnter="search" @search="search" @textInputClear="textInputClear"/>
            <span v-if="!searchText || seachShow" class="searchIcon" v-html="svgConfig.placeSearchInputIcon" @click="search"></span>
            <span v-else class="clearWordIcon" v-html="svgConfig.placeSearchInputClearIcon" @click="textInputClear"></span>
            <div class="qtTwinningScenarioTypeList">
                <div class="qtTwinningScenarioTypeListItem" v-for="(item,index) in typeList" :key="index">
                    <div class="qtTwinningScenarioTLITitle" @click="item.isExpand = !item.isExpand">
                        <div class="qtTwinningScenarioTLITitleBtn" :style="`transform: rotate(${item.isExpand?135:45}deg);`"></div>
                        <div class="qtTwinningScenarioTLITitleName"> {{item.name}} </div>
                    </div>
                    <div class="qtTwinningScenarioTLIChildrenList" v-show="item.isExpand" v-for="(itemChildren,indexChildren) in item.children" :key="indexChildren">
                        <div class="qtTwinningScenarioTLICLItem" @click="itemChildren.isExpand = !itemChildren.isExpand">
                            <div class="qtTwinningScenarioTLICLItemBtn" :style="`transform: rotate(${itemChildren.isExpand?135:45}deg);`" ></div>
                            <div class="qtTwinningScenarioTLICLItemTitle"> {{itemChildren.name}} </div>
                        </div>
                        <div class="qtTwinningScenarioCityList" v-show="itemChildren.isExpand" v-for="(cityItem,cityIndex) in itemChildren.children" :key="cityIndex">
                            <div class="qtTwinningScenarioCityItem">
                                <tsbhCheckbox class="qtTwinningScenarioCityItemCheck" v-model="cityItem.canSet" />
                                <div class="qtTwinningScenarioCityItemName">{{cityItem.name}}</div>
                            </div> 
                            <div class="qtTwinningScenarioCityItem">
                                <div class="qtTwinningScenarioCityItemName">{{cityItem.size}}</div>
                                <span class="qtTwinningScenarioCityItemSVG" v-html="svgConfig.scenarioPosition" @click="openUeScene"></span>
                            </div>
                            <!-- <qtDialogWrapper class="qtScenePropertyDia"  v-show="indexCheck===indexChildren && indexChecks===index" dialogTitle="标号属性"  :isShowClose="true" @close="indexCheck = null"  > 
                                <qtScenarioManageDialogVue/>
                            </qtDialogWrapper> -->
                        </div>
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

export default {
    name: "qtTwinningScenario",
    props: ['http','baseUrl'],
    components: {qtScenarioManageDialogVue },
    data(){
        return {
            searchText:null,
            typeList:[],
            svgConfig,
            indexCheck:null,
            indexChecks:null,
            seachShow:true,
            ueScene:null,
            ueLoad:false,
        }
    },
    created () {
        this.GS = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: 'qtGeneralScenario'
        })
        this.typeList =  JSON.parse(JSON.stringify( this.GS.TwinningList))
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
            this.indexChecks = index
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
            this.typeList = JSON.parse(JSON.stringify( this.GS.TwinningList))
        },
        openUeScene(){
          if(!this.ueLoad){
            if (QTMap.mapSDK.ueScene){
              QTMap.mapSDK.ueScene.enterScene()
              this.ueLoad = true
            }
          } else {
            if (QTMap.mapSDK.ueScene){
              QTMap.mapSDK.ueScene.exitSceneDirect()
              this.ueLoad = false
            }
          }
            // if (QTMap.mapSDK.ueScene){
            //     QTMap.mapSDK.ueScene.enterScene()
            // }
        },
    },
};
</script>

<style lang='scss' scoped>
.qtTwinningScenarioWrapper{
    flex: 1;
    margin-top: 20px;
    .qtTwinningScenarioTitle {
        color: #3074b0;
        font-weight: bold;
    }
    .qtTwinningScenarioContainer{
        padding:10px 20px 0 20px;
        position: relative;
        .qtTwinningScenarioSearchInput{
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
        .qtTwinningScenarioTypeList{
            box-sizing: border-box;
            border: 1px solid black;
            background: #fff;
            height: 800px;
            margin-top: 10px;
            overflow: hidden;
            overflow-y: auto;
            .qtTwinningScenarioTypeListItem{
                .qtTwinningScenarioTLITitle{
                    display: flex;
                    align-items: center;
                    background: #f3f3f3;
                    padding: 10px;
                    cursor: pointer;
                    .qtTwinningScenarioTLITitleBtn{
                        display: block;
                        content: "";
                        width: 8px;
                        height: 8px;
                        border-top: 1px solid #0b0b0b;
                        border-right: 1px solid #0b0b0b;
                        // margin-top: 2px;
                    }
                    .qtTwinningScenarioTLITitleName{
                        margin-left: 5px;
                        font-size: 16px;
                        font-weight: 600;
                    }
                }
                .qtTwinningScenarioTLIChildrenList{
                 
                    .qtTwinningScenarioTLICLItem{
                        display: flex;
                        align-items: center;
                        padding: 0 20px;
                        margin-top: 10px;
                        margin-bottom: 10px;
                        .qtTwinningScenarioTLICLItemBtn{
                            display: block;
                            content: "";
                            width: 8px;
                            height: 8px;
                            border-top: 1px solid #0b0b0b;
                            border-right: 1px solid #0b0b0b;
                            margin-right: 10px;
                        }
                        .qtTwinningScenarioTLICLItemTitle{
                            margin-top: 3px;
                            cursor: pointer;
                        }
                    }
                    .qtTwinningScenarioCityList{
                        padding: 0 20px 0 40px;
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        .qtTwinningScenarioCityItem{
                            display: flex;
                            align-items: center;
                            justify-content: space-between;
                            margin-bottom: 10px;
                            .qtTwinningScenarioCityItemCheck{
                                margin-right: 10px;
                            }
                            .qtTwinningScenarioCityItemSVG{
                                width: 20px;
                                height: 20px;
                                margin-left: 10px;
                                cursor: pointer;
                            }
                        }
                    }
                    .qtScenePropertyDia{
                        position: absolute;
                        left:440px;
                        top:300px;
                        width: 100%;
                    }
                }
            }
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