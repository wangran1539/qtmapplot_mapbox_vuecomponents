<template>
    <div class="monitoringSituationTree scrollbar">
        <qtDragTree 
            ref="qtDragTree"
            :treeData="treeData" 
            :isDrag="false" 
            :isCheck="true"
            :expandIds="treeParam.expandIds"
            :checkIds="treeParam.checkIds"
            parentKey="parent_id"
            @treeEvent="treeEvent"
            v-slot:default="slotProps"
        >
            <div class="mappingGeographyTreeItemContent">
                <div class="mappingGeographyTreeItemName oneSpace" :title="slotProps.item.name">
                    {{ slotProps.item.name }}
                </div>
                <div class="mappingGeographyTreeItemIconList" v-show="!slotProps.item.children">
                    <i v-html="svgConfig.qtMSSatelliteLocation" @click="iconClick(0,slotProps.item)"></i>
                    <i v-if="slotProps.item.id === checkId" v-html="svgConfig.qtMSSatelliteFocusCheck" @click="iconClick(2,slotProps.item)"></i>
                    <i v-else v-html="svgConfig.qtMSSatelliteFocus" @click="iconClick(1,slotProps.item)"></i>
                    <!-- <i v-html="svgConfig.qtMSSatelliteDetails" @click="iconClick(2,slotProps.item)"></i> -->
                </div>
            </div>
        </qtDragTree>
    </div>
</template>

<script>
import svgConfig from "@p/svgConfig";

export default {
    props: ["http", "baseUrl","MST"],
    data(){
        return{
            svgConfig,
            treeData:[],
            treeParam:{
                expandIds:[],
                checkIds:[]
            },
            checkId:null,
        }
    },
    created () {

        /**
         * treeData是在该组件创建之前通过 plugins\js\class\uiDirectory\monitorSituation\monitoringSituation\monitoringSituation.js 获得
         * 项目使用需要直接显示该树
         */
        if (this.MST.treeData.length) {
            this.treeData = JSON.parse(JSON.stringify(this.MST.treeData));
        }
        
        this.MST.on("getTreeData", (e) => {
            this.treeData = e
        });
        this.MST.on("checkIdChange", (e) => {
            this.checkId = e
        });
    },
    methods:{
        treeEvent({ type, val }){
            switch (type) {
                case 'expandBtnClick':
                    this.treeParam.expandIds = val.ids
                    break;
                case 'checkClick':
                    this.treeParam.checkIds = val.ids
                    this.MST.getCheckData(this.treeParam.checkIds)
                    break;
                case 'itemContextmenu':
                    break;
                default:
                    break;
            }
        },
        iconClick(val,item){
            this.MST.iconClick(val,item)
        }
    },
}
</script>

<style lang="scss" scoped>
.monitoringSituationTree{
    margin-top: 10px;
    height: 700px;
    flex: 1;
    background: #fff;
    border: 1px solid #808080;
    box-sizing: border-box;
    overflow-y: auto;
    padding: 10px 0 0 0;
    .mappingGeographyTreeItemContent{
        height: 28px;
        width: 80%;
        // padding-right: 10px;
        line-height: 28px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .mappingGeographyTreeItemName{
            width: 60%;
        }
        .mappingGeographyTreeItemIconList{
            width: 50%;
            display: flex;
            align-items: center;
            justify-content: space-evenly;
            i{
                width: 20px;
                height: 20px;
                cursor:pointer;
                ::v-deep svg{
                    width: 100%;
                    height: 100%;
                }
            }
        }
    }
}
</style>