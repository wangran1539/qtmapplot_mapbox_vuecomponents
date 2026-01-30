<template>
    <div class="qtPlotLibraryWrapper">
        <div class="qtPlotLibraryHeader" :class="{qtPlotLibraryHeaderRight:form === 'qtBarWrapper'}">
            <div class="qtPlotLibraryLayoutBtn" v-html="svgConfig[layout==='grid'?'qtGridLayout':'qtListLayout']" @click="changeLayout"></div>
            <div class="plotSearchInputWrapper">
                <qtTextInput class="plotSearchInput" v-model="searchText" @keydownEnter="plotSearchInputBtnClick($event,true)" placeholder="请输入搜索关键字" />
                <div class="plotSearchInputBtn" v-html="searching?svgConfig.inputClear:svgConfig.qtPlotLibrarySearch" @click="plotSearchInputBtnClick"></div>
            </div>
            <div class="plotTypeBtn" :class="{plotTypeBtnRirght:form === 'qtBarWrapper'}" @mouseenter="plotTypeBtnEnter" @mouseleave="plotTypeBtnLeave">
                标号分类
                <plotLibraryHoverMenu 
                v-show="isShowPlotLibraryHoverMenu"
                :hoverTime="hoverTime"
                :http="http" 
                :baseUrl="baseUrl" 
                :lsConfig="lsConfig"
                :form="form"
                ref="plotLibraryHoverMenu" />
            </div>
        </div>
        <div class="qtPlotLibraryBody">
            <div class="qtPlotLibraryBodyScroll" ref="qtPlotLibraryBodyScroll">
                <div class="qtPlotLibraryBodyContent">
                    <plotLibraryList ref="plotLibraryList" :http="http" :baseUrl="baseUrl" :lsConfig="lsConfig" :searching="searching" :searchList="searchList" :layout="layout" />
                </div>
            </div>
        </div>
        <!-- 此功能暂未实现，请勿删除 -->
        <!-- <div class="qtPlotLibraryFooter">
            <div class="qtPlotLibraryFooterBtn" v-html="svgConfig.iconType">

            </div>
            <div class="qtPlotLibraryFooterBtn" v-html="svgConfig.listType">

            </div>
        </div> -->
    </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import plotLibraryHoverMenu from './hoverMenu.vue'
import plotLibraryList from './plotList.vue'
import { getPlotDict, plotList } from '@p/http/qtPlotLibrary'
import { localStorageSetItem, localStorageGetItem } from '@p/utils'
import pluginsManager from '@p/js/manager'

export default {
    name:'qtPlotLibrary',
    props:['http','baseUrl','form'],
    components:{ plotLibraryHoverMenu, plotLibraryList },
    created(){
        pluginsManager.add(this)
        this.PLD = pluginsManager.addClass({ REQUEST: this.http, URLCONFIG: this.baseUrl, CLASS: 'plotLibraryDraw' })
        if(!localStorageGetItem(this.lsConfig.recentPlot))localStorageSetItem(this.lsConfig.recentPlot,[])
        if(!localStorageGetItem(this.lsConfig.plotList))localStorageSetItem(this.lsConfig.plotList,[])
        if(!window.PlotDict)window.PlotDict = {}
        getPlotDict(this.http,this.baseUrl).then(res=>{
            let PlotDictObj = {}
            for(let i in res.data.result){
                const item = res.data.result[i]
                PlotDictObj[`${item.ver}:${i}`] = item
            }
            window.PlotDict = PlotDictObj
        })
    },
    beforeDestroy(){
        pluginsManager.remove(this)
    },
    data(){
        return {
            svgConfig,
            layout:"grid",
            searching:false,
            searchText:'',
            searchList:[{name:'搜索结果',children:[]}],
            isShowPlotLibraryHoverMenu:false,
            hoverTimeOut:null,
            hoverTime:1000,
            addMapSdkEventFlag:[],
            lsConfig:{
                recentPlot:'qtPlotLibraryRecentPlot',//常用标号
                plotList:'qtPlotLibraryPlotList',//标号列表
            },
            // 抛出去的所有事件都应该在这里配置，防止抛出事件重复或不受控的情况
            qtPlotLibraryEventConfig:{},
            descInfoArr:[
                "选中标号样式，光标移动到要绘制的地图上，出现十字光标，左键点击即可添加一个标号，鼠标右键退出编辑；"
            ]
        }
    },
    methods:{
        changeLayout(){
            this.layout = this.layout==='grid'?'list':'grid';
        },
        refreshPlotLibraryList(){
            this.$refs.plotLibraryList.refreshPlotLibraryList()
        },
        plotSearchInputBtnClick(val,isEnter){
            if(isEnter){
                this.searchText = val
                if(this.searchText){
                    this.startSearch()
                }else{
                    this.endSearch()
                }
            }else{
                if(this.searching){
                    this.endSearch()
                }else{
                    this.startSearch()
                }
            }
        },
        startSearch(){
            this.searching = true
            this.searchList[0].children = []
            plotList(this.http,this.baseUrl,this.searchText).then(res=>{
                this.searchList[0].children = (res.data.result||[]).map(v => { return this.PLD.U.parsePlotHtml(v) })
            })
        },
        endSearch(){
            this.searching = false
            this.searchText = ''
            this.searchList[0].children = []
        },
        qtPlotLibraryEvent(type,val){},
        plotTypeBtnEnter(){
            clearTimeout(this.hoverTimeOut)
            this.isShowPlotLibraryHoverMenu = true
        },
        plotTypeBtnLeave(){
            clearTimeout(this.hoverTimeOut)
            this.hoverTimeOut = setTimeout(()=>{
                this.isShowPlotLibraryHoverMenu = false
            },this.hoverTime)
        }
    }
}
</script>

<style lang="scss" scoped>
.qtPlotLibraryWrapper{
    background: #f3f3f3;
    display: flex;
    flex-direction: column;
    .qtPlotLibraryTitle{
        position: relative;
        height: 20px;
        margin-bottom: 5px;
        .qt-panel-desc {
            position: absolute;
            right: 0px;
        }
    }
    .qtPlotLibraryHeaderRight{
        flex-direction: row-reverse
    }
    .qtPlotLibraryHeader{
        height: 30px;
        display: flex;
        align-items: center;
        margin-bottom: 10px;
        grid-gap: 10px;
        .qtPlotLibraryLayoutBtn{
            width: 30px;
            height: 30px;
            border: 1px solid #404044;
            border-radius: 6px;
            user-select: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .plotSearchInputWrapper{
            flex: 1;
            height: 100%;
            display: flex;
            position: relative;
            .plotSearchInput{
                flex: 1;
                height: 100%;
            }
            .plotSearchInputBtn{
                position: absolute;
                right: 10px;
                top: 50%;
                width: 18px;
                height: 18px;
                transform: translateY(-50%);
                cursor: pointer;
                user-select: none;
            }
        }
        .plotTypeBtn{
            width: 100px;
            height: 100%;
            background: #e6e6e6;
            border: 1px solid #000;
            border-radius: 6px;
            display: flex;
            align-items: center;
            padding-left: 10px;
            box-sizing: border-box;
            cursor: pointer;
            user-select: none;
            position: relative;
            &::after{
                content: "";
                width: 6px;
                height: 6px;
                border-top: 1px solid #0b0b0b;
                border-right: 1px solid #0b0b0b;
                transform: rotate(45deg);
                margin-left: 6px;
                cursor: pointer;
                user-select: none;
            }
        }
        .plotTypeBtnRirght{
             margin-left: 0px;
             margin-right: 10px;
             &::before{
                content: "";
                width: 6px;
                height: 6px;
                border-top: 1px solid #0b0b0b;
                border-right: 1px solid #0b0b0b;
                transform: rotate(225deg);
                margin-right: 6px;
                cursor: pointer;
                user-select: none;
            }
            &::after{
               display: none;
            }
        }
    }
    .qtPlotLibraryBody{
        flex:1;
        border: 1px solid #808080;
        margin-bottom: 10px;
        background: #fff;
        .qtPlotLibraryBodyScroll{
            width: 100%;
            height: 100%;
            max-height: 100%;
            overflow: auto;
           &::-webkit-scrollbar {
                background-color: #f0f0f0;
                width: 8px;
                height: 8px;
            }

            &::-webkit-scrollbar-thumb {
                background: #ccc;
                border-radius: 20px;
                cursor: default;
                &:hover {
                    background: #aaa;
                }
            }
            &:hover{
                cursor: pointer;
                &::-webkit-scrollbar:hover {
                    width: 10px;
                    transition: all 1s;
                }
            }
            .qtPlotLibraryBodyContent{
                height: 0;
            }
        }
    }
    .qtPlotLibraryFooter{
        display: flex;
        .qtPlotLibraryFooterBtn{
            width: 24px;
            height: 24px;
            margin-right: 8px;
            cursor: pointer;
            user-select: none;
        }
    }
}
</style>