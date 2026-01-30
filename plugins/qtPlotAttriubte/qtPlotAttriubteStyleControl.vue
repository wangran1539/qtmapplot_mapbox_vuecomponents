<template>
    <div class="qtPlotAttriubteStyleControl">
        <div class="qtPlotAttriubteStyleControlRow">
            <div class="qtPlotAttriubteStyleControlRowBtn" @click="styleLibraryClick" >
                <div class="qtPlotAttriubteStyleControlRowBtnIcon" v-html="svgConfig.styleLibrary"></div>
                样式库
            </div>
            <div class="plotLibraryList" v-if="isShowTreeRightMenu">
                <div class="plotLibraryListItem" v-for="(fItem,fIndex) in list" :key="fIndex">
                    <div class="plotLibraryListItemRow">
                        {{ fItem.name }}
                    </div>
                    <div class="plotLibraryListItemPlotList">
                        <div :class="{
                                plotLibraryListItemPlotItemContainer:true, 
                                plotLibraryListItemPlotItemBorder:index%4===3,
                                plotLibraryListItemPlotItemSelect:item.id === selectInfo.id
                            }" 
                            v-for="(item,index) in fItem.children" 
                            :key="index"
                            :title="item.name"
                            @mousedown="styleLibraryItemClick(item,index)"
                        >
                            <div class="plotLibraryListItemPlotItem" :style="`background-image: url(${item.pic || baseUrl.imgUrl + item.picPath});`" >
                            </div>
                            <div class="plotLibraryListItemPlotItemSelectBorder" v-if="item.id === selectInfo.id">

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <!-- 隐藏input用于实现失焦 -->
        <input class="treeRightMenuHideInput"
                ref="treeRightMenuHideInput"
                @blur="closeMenu"
                @focus="openMenu"
                type="text">
    </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import { getStyleListByType } from '../http/qtStyleManagerApi'

export default {
    props:['http','baseUrl'],
    data(){
        return {
            isShowTreeRightMenu:false,
            svgConfig,
            selectInfo:{},
            list:[]
        }
    },
    methods:{
        styleLibraryClick(){
            getStyleListByType(this.http,this.baseUrl).then((res)=>{
                // typeDict的顺序就是resList的顺序，必须一样
                const typeDict = {
                    point:0,
                    line:1,
                    fill:2,
                    arrow:3,
                    label:4,
                }
                let resList = [
                    { name:'点', children:[] },
                    { name:'线', children:[] },
                    { name:'面', children:[] },
                    { name:'箭头', children:[] },
                    { name:'注记', children:[] },
                ]
                res.data.result.forEach(item=>{
                    resList[typeDict[item.type]].children.push(item)
                })
                resList = resList.filter(v=>v.children.length)
                this.list = resList
            })
            this.$refs.treeRightMenuHideInput.focus();
        },
        closeMenu () {
            this.isShowTreeRightMenu = false
        },
        openMenu () {
            this.isShowTreeRightMenu = true
        },
        styleLibraryItemClick(item,index){
            this.selectInfo = item
            const itemStyle = JSON.parse(item.labelStyle)
            this.changeStyleValue(itemStyle)
        },
        changeStyleValue(styleValue){
            this.$parent.reShowFlag = false
            const styleValueKeys = Object.keys(styleValue)
            // 设置面板里面的值
            for(let indexs in this.$parent.modelValue){
                for(let i in this.$parent.modelValue[indexs]){
                    if(styleValueKeys.includes(i))this.$parent.modelValue[indexs][i] = styleValue[i]
                }
            }

            var groupCommand = new QTCommandGroup(mapSDK)
            this.eachUiConfigNode((item)=>{
                if(item.defaultValue && styleValueKeys.includes(item.defaultValue.key)){
                    groupCommand.commands = [...groupCommand.commands,...this.$parent.plotStyleChange(styleValue[item.defaultValue.key],item,false).commands]
                }
                if(item.type === "gradient" && styleValueKeys.includes(item.defaultColors.key) && styleValueKeys.includes(item.defaultPositions.key)){
                    groupCommand.commands = [...groupCommand.commands,...this.$parent.plotStyleChange(styleValue[item.defaultColors.key],{ styleNodes:item.colorStyleNodes },false).commands]
                    groupCommand.commands = [...groupCommand.commands,...this.$parent.plotStyleChange(styleValue[item.defaultPositions.key],{ styleNodes:item.positionStyleNodes },false).commands]
                }
            })
            mapSDK._commandManager.do(groupCommand)

            this.$nextTick(()=>{
                this.$parent.reShowFlag = true
            })
        },
        eachUiConfigNode(callback){
            this.$parent.uiConfig.forEach((tv,ti)=>{
                tv.children.forEach((tcv,tci)=>{
                    tcv.children.forEach((srv,sri)=>{
                        srv.forEach((item,index)=>{
                            callback(item)
                        })
                    })
                })
            })
        },
    }
}
</script>

<style lang="scss" scoped>
.qtPlotAttriubteStyleControl{
    width: 100%;
    padding: 0 20px;
    margin-top:14px;
    .qtPlotAttriubteStyleControlRow{
        display: flex;
        position: relative;
        .qtPlotAttriubteStyleControlRowBtn{
            height: 26px;
            display: flex;
            justify-content: center;
            align-items: center;
            border: 1px solid #575757;
            border-radius: 4px;
            background: #e6e6e6;
            padding: 0 11px;
            cursor: pointer;
            user-select: none;
            .qtPlotAttriubteStyleControlRowBtnIcon{
                width: 20px;
                height: 20px;
            }
        }
        .plotLibraryList{
            position: absolute;
            left: 0;
            top: 30px;
            border: 1px solid #808080;
            z-index: 300;
            width: 300px;
            overflow-y: auto;
            overflow-x: hidden;
            max-height: 500px;
            .plotLibraryListItem{
                box-sizing: border-box;
                .plotLibraryListItemRow{
                    background: #f3f3f3;
                    box-sizing: border-box;
                    padding: 0 10px 0 20px;
                    height: 30px;
                    width: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    cursor: pointer;
                    user-select: none;
                    border-bottom: 1px solid #808080;
                    .plotLibraryListItemCloseBtn{
                        width: 20px;
                        height: 20px;
                    }
                }
                .plotLibraryListItemPlotList{
                    display: flex;
                    flex-wrap: wrap;
                    background: #fff;
                    .plotLibraryListItemPlotItemContainer{
                        width: calc(100% / 4);
                        box-sizing: border-box;
                        height: 70px;
                        border-right: 1px solid #808080;
                        border-bottom: 1px solid #808080;
                        cursor: pointer;
                        user-select: none;
                        position: relative;
                        .plotLibraryListItemPlotItem{
                            width: 100%;
                            height: 100%;
                            background-repeat: no-repeat;
                            background-size: 100% 100%;
                        }
                        .plotLibraryListItemPlotItemSelectBorder{
                            position: absolute;
                            left: -1px;
                            top: -1px;
                            width: calc(100% - 2px);
                            height: calc(100% - 2px);
                            border: 2px solid red;
                            box-shadow:none;
                        }
                    }
                    .plotLibraryListItemPlotItemBorder{
                        border-right: 0px;
                    }
                    .plotLibraryListItemPlotItemSelect{
                        background:#ffffcc;
                    }
                }
            }
        }
    }
    .treeRightMenuHideInput {
        position: fixed;
        width: 0px;
        height: 0px;
        overflow: hidden;
        max-width: 0px;
        max-height: 0px;
        border: 0;
        left: -100%;
        top: -100%;
    }
}
</style>