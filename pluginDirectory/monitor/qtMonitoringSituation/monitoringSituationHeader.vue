<template>
    <div class="monitoringSituationHeaderWrapper">
        <div class="monitoringSituationHeaderTitle">
            {{ title || '监控态势' }}
        </div>
        <div class="monitoringSituationHeaderSelectList">
            <div class="MSHeaderSelectListItem" v-for="(item,index) in selectList" :key="index"  :class="{'search': item.name ==='搜索', 'eventWall': item.type ==='button'}">
                <div class="MSHeaderSelectListItemName" v-show="item.name">{{item.name}}</div>
                <!-- <qtSwitch class="MSHeaderSelectListItemSwitch" v-if="item.type === 'switch'" v-model="satelliteShow" @change="satelliteChange($event)"/> -->
                <qtSelect class="MSHeaderSelectListItemSelect" v-if="item.type === 'select'" v-model="item.selectData" :selectList="item.selectDataList" />
                <div class="MSHeaderSelectListItemInput" v-if="item.type === 'input'">
                    <qtTextInput  class="MSHeaderSelectListItemTextInput"  placeholder="请输入关键字" v-model="searchName"/>
                    <span v-if="!searchName || seachShow" class="MSHeaderSelectListItemInputIcon" v-html="svgConfig.placeSearchInputIcon" 
                    @click="clickSearchName()"></span>
                    <span v-else class="MSHeaderSelectListItemInputClearIcon" v-html="svgConfig.placeSearchInputClearIcon" @click="clearSearchName()"></span>
                </div>
                <div class="MSHeaderSelectListItemButton" v-if="item.type === 'button'">
                    <span class="MSHeaderSelectListItemButtonIcon" v-html="svgConfig.qtMSEventWall" @click="showDia"></span>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import svgConfig from "@p/svgConfig";

export default {
    props: ["http", "baseUrl","MST", "title"],
    data(){
        return{
            selectList:[],
            svgConfig,
            satelliteShow:false,
            searchName:null,
            seachShow:true,
        }
    },
    created(){
        this.selectList = this.MST.selectList
        this.MST.on("getSeachShow", (e) => {
            this.seachShow = e
        })
        this.MST.on("getSearchName", (e) => {
            this.searchName = e
        })
    },
    methods:{
        showDia(){
            this.$emit("showDia")
        },
        satelliteChange(e){
            this.satelliteShow = e
            this.MST.getMapSatelliteData(this.satelliteShow)
        },
        clickSearchName(){
            this.MST.clickSearchName(this.searchName)
        },
        clearSearchName(){
            this.MST.clearSearchName()
        }
    }
}
</script>

<style lang="scss" scoped>
.monitoringSituationHeaderWrapper{
    margin-top: 20px;
    .monitoringSituationHeaderTitle{
        color: #3074b0;
        font-weight: bold;
        display: flex;
        align-items: center;
    }
    .monitoringSituationHeaderSelectList{
        width: 100%;
        padding: 10px 0 0 20px;
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        .search{
            width: 80%;
            margin-right: 15px;
        }
        .eventWall{
            width: 10%;
        }
    }
    .MSHeaderSelectListItem{
        margin-right: 15px;
        margin-bottom: 10px;
        display: flex;
        align-items: center;
        .MSHeaderSelectListItemName{
            margin-right: 5px;
        }
        .MSHeaderSelectListItemSelect{
            height: 30px;
            width: 130px;
        }
        .MSHeaderSelectListItemInput{
            position: relative;
            .MSHeaderSelectListItemTextInput{
                width: 110%;
                height: 30px;
            }
            .MSHeaderSelectListItemInputIcon{
                position: absolute;
                right: -10px;
                top: 5px;
                cursor: pointer;
            }
            .MSHeaderSelectListItemInputClearIcon{
                position: absolute;
                top: 5px;
                cursor: pointer;
                right:-10px;
                width: 20px;
            }
        }
        .MSHeaderSelectListItemButton{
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
            .MSHeaderSelectListItemButtonIcon{
                margin-top: 5px;
            }
        }
    }
}

</style>