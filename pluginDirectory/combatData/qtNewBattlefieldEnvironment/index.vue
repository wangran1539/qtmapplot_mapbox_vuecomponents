<template>
    <div class="qtNewBattlefieldEnvironmentWrapper">
        <div class="qtNewBattlefieldEnvironmentContainer">
            <div class="qtNewBattlefieldEnvironmentTitle">
                <div class="qtNBETitleText">数据</div>
                <qtSelect class="qtNBETitleSelect" v-model="titleData" :selectList="titleDataList" @change="changeTitleData" />
            </div>
            <div class="qtNewBattlefieldEnvironmentSearch">
                <div class="qtNBESearchText">搜索</div>
                <qtTextInput class="qtNBETitleInput" v-model="titleSearch" />
                <span class="qtNBETitleInputIcon"  v-html="svgConfig.placeSearchInputIcon" @click="search"></span>
            </div>
            <meteorologyHydrologyTree v-show="titleData==='气象水文数据'" :http="http" :baseUrl="baseUrl" :treeDataList="treeDataList" :CD="CD"/>
            <mappingGeographyTreeVue v-show="titleData==='测绘地理数据'" :http="http" :baseUrl="baseUrl" :treeDataList="treeDataList" :CD="CD" :PA="PA" /> 
            <div v-show="titleData==='电磁环境数据'" class="notData"></div>
        </div>
    </div>
</template>

<script>
import pluginsManager from '@p/js/manager'
import svgConfig from "@p/svgConfig";
import meteorologyHydrologyTree from './meteorologyHydrologyTree.vue';
import mappingGeographyTreeVue from './mappingGeographyTree.vue';
import mappingGeographyTreeOldVue from './mappingGeographyTreeOld.vue';

export default {
    name: "qtNewBattlefieldEnvironment",
    props: ["http", "baseUrl"],
    components:{
        meteorologyHydrologyTree,mappingGeographyTreeVue,mappingGeographyTreeOldVue
    },
    data() {
        return { 
            svgConfig,
            titleData:"测绘地理数据",
            titleDataList:[
                {label:"测绘地理数据",value:"测绘地理数据"}, {label:"气象水文数据",value:"气象水文数据"}, {label:"电磁环境数据",value:"电磁环境数据"}
            ],
            titleSearch:null,
            treeDataList:[],
        };
    },
    created(){
        this.CD = pluginsManager.addClass({ 
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'battlefieldEnvironment'
        })
        this.PA = pluginsManager.addClass({
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'plotAttribute'
        })
        // this.treeDataList = this.CD.treeDataList
        this.CD.on('getMHTreeData',e =>{
            this.treeDataList.push(e)
        })
    },
    mounted() {},
    methods: {
        changeTitleData(){

        },
        search(){
      
        },
    },
};
</script>

<style lang="scss" scoped>
.qtNewBattlefieldEnvironmentWrapper{
    padding: 20px;
    width: 100%;
    .qtNewBattlefieldEnvironmentContainer{
        height: 100%;
        .qtNewBattlefieldEnvironmentTitle{
            display: flex;
            align-items: center;
            .qtNBETitleText{
                color: #3074b0;
                font-weight: bold;
                margin-right: 10px;
            }
            .qtNBETitleSelect{
                flex: 1;
                height: 30px;
            }
        }
        .qtNewBattlefieldEnvironmentSearch{
            display: flex;
            align-items: center;
            margin-left: 10px;
            margin-top: 10px;
            position: relative;
            .qtNBESearchText{
                margin-right: 20px;
            }
            .qtNBETitleInput{
                flex: 1;
                height: 30px;
            }
            .qtNBETitleInputIcon{
                cursor: pointer;
                position: absolute;
                width: 20px;
                height: 20px;
                top: 4px;
                right: 10px;
            }
            ::v-deep svg{
                width: 110%;
                height: 110%;
            }
        }
        .notData{
            width: 100%;
            height: 50%;
            box-sizing: border-box;
            border: 1px solid black;
            background-color: #fff;
            overflow-y: auto;
            overflow-x: hidden;
            padding: 10px 25px 10px 0;
            margin: 10px 0 0 0 ;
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