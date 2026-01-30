<template>
    <div class="qtPlotAttriubteStyleControl">
        <div class="qtPlotAttriubteStyleControlRow">
            <div class="plotLibraryList">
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
    </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import pluginsManager from '@p/js/manager'
import { getStyleListByType } from '../http/qtStyleManagerApi'

export default {
    props:['http','baseUrl','TB'],
    data(){
        return {
            isShowTreeRightMenu:false,
            svgConfig,
            selectInfo:{},
            list:[],
            uiConfig:[],
        }
    },
    created(){
        this.PA = pluginsManager.addClass({
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'plotAttribute'
        })
    },
    mounted(){
        this.styleLibraryClick()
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
        },

        getItemStyle (itemLabelStyle) { 
            let labelStyle = JSON.parse(itemLabelStyle)
            // 需要按顺序补全的颜色字段
            const colorList = ['fill-color', 'line-color', 'color']
            colorList.forEach((key,index) => {
                if (labelStyle.hasOwnProperty(key)) {
                    for (let i = index; i < colorList.length; i++){
                        if (!labelStyle.hasOwnProperty(colorList[i])) {
                            labelStyle[colorList[i]] = labelStyle[key]
                        }
                    }
                }
            })
            return labelStyle
        },


        styleLibraryItemClick(item,index){
            let selectPlot = this.TB.MU.getSelectPlot()
            if ( selectPlot && selectPlot.rtti === "QTMapObject" ) {
                this.selectInfo = item
                const itemStyle = this.getItemStyle(item.labelStyle)
                this.changeStyleValue(itemStyle)
            }
            else{
                this.$message.warning("请选择一个标号!")
            }
        },
        changeStyleValue (styleValue) {
            const selectPlot = this.TB.MU.getSelectPlot()
            for (let i in selectPlot._styleNodeManager.objectMap) {
                const itemStyle = selectPlot._styleNodeManager.objectMap[i]
                if (!itemStyle['override-disabled']) {
                    const allParam = itemStyle.allParams()
                    for (let sk in styleValue) {
                        if (allParam.hasOwnProperty(sk)) {
                            itemStyle[sk] = styleValue[sk]
                        }
                    }
                }
            }
        },
    }
}
</script>

<style lang="scss" scoped>
.qtPlotAttriubteStyleControl{
    width: 100%;
    // padding: 0 20px;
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