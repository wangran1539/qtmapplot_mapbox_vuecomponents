<template>
    <div class="qtStatelliteTargetWrapper">
        <qtDialogWrapper class="qtSTDialogWrapper" dialogTitle="卫星目标">
            <div class="qtSTDialogContent">
                <div class="qtSTDialogContentTop">
                    <qtTextInput class="qtSTDialogContentTopTextInput" placeholder="请输入关键字" v-model="searchName"/>
                    <span class="qtSTDialogContentTopInputIcon" v-if="!searchName || seachShow"  v-html="svgConfig.placeSearchInputIcon" @click="clickSearchName()"></span>
                    <span  class="qtSTDialogContentTopInputClearIcon" v-else v-html="svgConfig.placeSearchInputClearIcon" @click="clearSearchName()"></span>
                    <!-- <qtSelect class="qtSTDialogContentTopSelect" v-model="selectData" :selectList="selectDataList" /> -->
                </div>
                <div class="qtSTDialogContentLine"></div>
                <div class="qtSTDialogContentTree">
                    <monitoringSituationTreeListVue :MST="MST"/>
                </div>
                <div class="qtSTDialogContentFoot">
                    <div class="qtSTDialogContentFootList">
                        <div class="qtSTDialogContentFootItem" v-for="(item,index) in buttonList" :key="index" v-show="item.id !== '1872659473672192002'">
                            <div class="qtSTDialogContentFootItemIcon" v-html="svgConfig[item.icon]" @click="clickFootIcon(item)"></div>
                        </div>
                    </div>
                </div>
                <div class="qtSTDialogContentClose" @click="DialogClose">
                    <div class="qtSTDialogContentBtnItem">
                        <div class="qtSTDialogContentBtnItemIcon"></div>
                    </div>
                </div>
            </div>
        </qtDialogWrapper>
    </div>
</template>

<script>
import pluginsManager from '@p/js/manager'
import svgConfig from "@p/svgConfig";
import monitoringSituationTreeListVue from '../qtMonitoringSituation/monitoringSituationTreeList.vue'

export default {
    name:'qtStatelliteTarget',
    components: {monitoringSituationTreeListVue,},
    data(){
        return{
            svgConfig,
            selectData:"筛选",
            selectDataList:[
                {label:"筛选",value:"筛选"},{label:"筛选1",value:"筛选1"},{label:"筛选2",value:"筛选2"}
            ],
            buttonList:[],
            searchName:null,
            seachShow:true,
        }
    },
    created(){
        this.MST = pluginsManager.addClass({ CLASS:'monitoringSituation' })
        this.buttonList = this.MST.footerButtonList
        this.MST.on("getSeachShow", (e) => {
            this.seachShow = e
        })
        this.MST.on("getSearchName", (e) => {
            this.searchName = e
        })
    },
    methods:{
        DialogClose(){
            this.$emit("DialogClose")
        },
        clickFootIcon(item){
            this.MST.changStatu(item)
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
.qtStatelliteTargetWrapper{
    .qtSTDialogWrapper{
        position: fixed;
        border: 10px solid rgba(244,245,246,0.6);
        left: 480px;
        top: 100px;
        height: 840px;
        width: 390px;
        border-radius: 10px;
        .qtSTDialogContent{
            border: 2px solid rgba(35, 63, 116, 0.8);
            height: 817px;
            width: 367px;
            padding: 10px;
            background: rgba(244,245,246,0.5);
            .qtSTDialogContentTop{
                margin: 10px;
                position: relative;
                display: flex;
                align-items: center;
                justify-content: space-between;
                .qtSTDialogContentTopTextInput{
                    height: 30px;
                    width: 75%;
                }
                .qtSTDialogContentTopInputIcon{
                    position: absolute;
                    left: 68%;
                    top: 5px;
                }
                .qtSTDialogContentTopInputClearIcon{
                    position: absolute;
                    left: 68%;
                    top: 5px;
                    cursor: pointer;
                    width: 20px;
                }
                .qtSTDialogContentTopSelect{
                    height: 30px;
                    width: 45%;
                    cursor: pointer;
                }
            }
            .qtSTDialogContentLine{
                border-top: #5b9bd5 1px solid;
                margin-bottom: 10px;
            }
            .qtSTDialogContentTree{
                padding: 0 10px 10px 10px;
            }
            .qtSTDialogContentFoot{
                margin: 0 0 0 10px;
                padding-right: 10px;
                .qtSTDialogContentFootList{
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    .qtSTDialogContentFootItem{
                        width: 40px;
                        height: 40px;
                        background: #fff;
                        border-radius: 5px;
                        text-align: center;
                        .qtSTDialogContentFootItemIcon{
                            margin-top: 5px;
                            cursor: pointer;
                        }
                        ::v-deep svg{
                            width: 70%;
                            height: 70%;
                        }
                    }
                }
            }
            .qtSTDialogContentClose{
                position: absolute;
                bottom: -40px;
                left: 20px;
                background: rgba(244,245,246,0.6);
                width: 50px;
                height: 30px;
                border-radius:  0 0 5px 5px;
                text-align: center;
                line-height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                .qtSTDialogContentBtnItem{
                    width: 15px;
                    height: 15px;
                    background: #fff;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    .qtSTDialogContentBtnItemIcon{
                        box-sizing: unset;
                        width: 8px;
                        height: 8px;
                        border-top: 1px solid #000;
                        border-left: 1px solid #000;
                        cursor: pointer;
                        user-select: none;
                        transform: rotate(320deg);
                        margin-left: 5px;
                    }
                }
            }
        }

    }
}
</style>