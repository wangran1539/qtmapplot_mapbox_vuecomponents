<template>
    <div class="qtPlotSelectWrapper" ref="qtPlotSelectContainer" @mouseenter="qtPlotSelectIn" @mouseleave="qtPlotSelectOut">
        <div class="qtPlotSelectContent" :class="{qtPlotSelectContentUnborder:unborder}" @click="toggleSelectListOpen" @mousedown="toggleIsOpened">
            <div class="qtPlotSelectSvg" v-html="replacePlotHtml(value)">
                
            </div>
            <div v-if="!unborder" class="qtPlotSelectBtn" :style="(disabled ? `cursor: not-allowed;` : '')+`transform: rotate(${isOpen?45:-135}deg);`"></div>
        </div>
        <!-- 分类选择 -->
        <div class="qtPlotSelectTree" v-show="isOpen" :style="`top:${qtSelectListTop}px;left:${qtSelectListLeft}px;`">
            <div class="qtPlotSelectTreeWhiteLine" v-if="type === 'plotType'" :style="`width:${qtSelectListWidth-2}px;`"></div>
            <selectTree :treeData="treeData" :selectIndexs="selectTreeIndexs" v-if="type === 'plotType'" class="selectTree"/>
            <selectPlotList ref="selectPlotList"  class="selectPlotList"/>
        </div>
        <!-- 单个选择 -->
        <!-- <div class="qtPlotSelectList" v-show="isOpen" v-else :style="`top:${qtSelectListTop}px;left:${qtSelectListLeft}px;width:${qtSelectListWidth}px;`">
            <div class="qtPlotSelectListItem qtPlotSelectSvg" v-for="(item,index) in selectList" :key="index" v-html="replacePlotHtml(item)" @mousedown="qtPlotSelectListItemClick(item)">

            </div>
        </div> -->
        <input type="text"
           class="qtSelectContainerHideInput"
           @blur="closeSelectList"
           ref="qtSelectContainerRef">
    </div>
</template>

<script>
import { replacePlotHtml } from '../utils'
import selectTree from './selectTree.vue'
import selectPlotList from './plotList.vue'
import { treeSel, pointPlotSel } from '@p/http/qtPlotLibrary'

export default {
    name:'qtPlotSelect',
    props:['value','selectList','type','http','baseUrl','disabled', 'unborder','color','defaultValue'],
    model: {
        prop: "value",
        event: "change",
    },
    components:{ selectTree, selectPlotList },
    data(){
        return {
            PlotDict,
            isOpen:false,
            isOpened: false,
            selectTreeIndexs:[0],
            isIn:false,
            treeData:[],
            qtSelectListTop:0,
            qtSelectListWidth:100,
            qtSelectListLeft:0,
        }
    },
    created(){
        if(this.type === 'plotType'){
            treeSel(this.http,this.baseUrl).then((res)=>{
                let treeData = res.data.result
                let returnList = []
                if(this.selectList && this.selectList.length){
                    this.eachTreeData(treeData,item=>{
                        if(this.selectList.includes(item.id))returnList.push(item)
                    })
                    this.treeData = returnList
                }else{
                    this.treeData = res.data.result
                }
            })
        }
    },
    mounted(){
        if(this.type !== 'plotType'){
            this.$refs.selectPlotList.setList(this.selectList.map(v=>window.mapSDK.getDataFromPlotDict(v)))
        }
    },
    methods:{
        eachTreeData(list,callback){
            list.forEach((item,index)=>{
                callback(item)
                if(item.children && item.children.length){
                    this.eachTreeData(item.children,callback)
                }
            })
        },
        qtPlotSelectIn(){ this.isIn = true },
        qtPlotSelectOut(){ this.isIn = false },
        changeSelectIndexs(item,indexs){
            if(this.selectTreeIndexs.join('-') === indexs.join('-')){//相同，清空
                this.selectTreeIndexs = indexs.slice(0,indexs.length-1)
                // this.$refs.selectPlotList.setList([])
            }else{//不同，赋值
                this.selectTreeIndexs = indexs
                pointPlotSel(this.http,this.baseUrl,item.id).then((res)=>{
                    if(res.data.result.length){
                        this.$refs.selectPlotList.setList(res.data.result)
                    }
                })
            }
        },
        closeSelectList () {
            if(this.isIn){
                this.isOpen = true
                this.$refs.qtSelectContainerRef.focus()
            }else{
                this.isOpen = false
            }
        },
        replacePlotHtml(key){
            let code = key?key:this.defaultValue?this.defaultValue:""
            if(code){
                let html = replacePlotHtml(mapSDK.getDataFromPlotDict(code).html).replace('<%=height%>px','100%')
                if(this.color)html = html.replace(/red/g,this.color).replace(/<color>/g,this.color)
                return html
            }
        },
        qtPlotSelectListItemClick(item){
            this.$emit('change',item)
            this.$nextTick(()=>{
                this.isOpen = false
            })
        },
        toggleSelectListOpen () {
            if(this.disabled) return
            this.qtSelectListWidth = this.$refs.qtPlotSelectContainer.clientWidth
            this.qtSelectListTop = this.$refs.qtPlotSelectContainer.getBoundingClientRect().top + this.$refs.qtPlotSelectContainer.clientHeight - 4
            this.qtSelectListLeft = this.$refs.qtPlotSelectContainer.getBoundingClientRect().left + Math.abs(this.$refs.qtPlotSelectContainer.clientLeft - 0)
            if (this.disabled) return
            if (!this.isOpened) {//判断下拉状态为关闭时打开，防止重复打开
                this.isOpen = true
                this.$refs.qtSelectContainerRef.focus()
                if(this.type === 'plotType'){
                    let valuePid = '450'
                    let valuePlotInfo = window.mapSDK.getDataFromPlotDict(this.value)
                    if(valuePlotInfo)valuePid = valuePlotInfo.pid
                    pointPlotSel(this.http,this.baseUrl,valuePid).then((res)=>{
                        this.$refs.selectPlotList.setList(res.data.result)
                    })
                }
            }else{
                this.isOpen = false
            }
        },
        toggleIsOpened () {//鼠标落下时记录当前的下拉状态
            this.isOpened = this.isOpen
        },
    }
}
</script>

<style lang="scss" scoped>
.qtPlotSelectWrapper{
    width:100%;
    height:100%;
    position: relative;
    .qtPlotSelectContent{
        width: 100%;
        height: 100%;
        border: 1px solid #8e8e8e;
        border-radius: 6px;
        background: #fff;
        outline: none;
        box-sizing: border-box;
        font-size: unset;
        display: flex;
        align-items: center;
        padding-left: 6px;
        cursor: pointer;
        user-select: none;
        .qtPlotSelectBtn{
            box-sizing: unset;
            width: 6px;
            height: 6px;
            border-top: 1px solid #000;
            border-left: 1px solid #000;
            transition: all 0.4s;
            cursor: pointer;
            user-select: none;
            margin-right: 6px;
        }
    }
    .qtPlotSelectContentUnborder{
        border: 0;
    }
    .qtPlotSelectList{
        width: 100%;
        position: fixed;
        top: calc(100% - 4px);
        border: 1px solid #8e8e8e;
        border-radius: 0 0 6px 6px;
        border-top: 0;
        box-sizing: border-box;
        background: #fff;
        max-height: 300px;
        overflow-x: hidden;
        overflow-y: auto;
        z-index: 10;
        &::-webkit-scrollbar {
            background-color: #dadada;
            width: 5px;
            height: 2px;
        }
        &::-webkit-scrollbar-thumb {
            background: #c4c4c4;
        }
        .qtPlotSelectListItem{
            width: 100%;
            height: 30px;
            padding: 2px;
            padding-left: 6px;
            box-sizing: border-box;
            cursor: pointer;
            user-select: none;
            &:hover{
                background: #ffe699;
            }
        }
    }
    .qtPlotSelectTree{
        position: fixed;
        border: 1px solid #8e8e8e;
        border-radius: 0 6px 6px 6px;
        background: #fff;
        max-width: 640px;
        z-index: 10;
        display: flex;
        flex-direction: row;
        .qtPlotSelectTreeWhiteLine{
            height: 1px;
            background: #fff;
            position: absolute;
            left: 0;
            top: -1px;
        }
        .selectPlotList{
            max-height: 300px;
            width: 320px;
            align-content: flex-start;
        }
        .selectTree{
            max-height: 300px;
        }
    }
}

.qtPlotSelectSvg{
    height: 80%;
    width: 100%;
    ::v-deep div {
        width: 100%;
        height: 100%;
        svg {
            width: 100%;
            height: 100%;
            max-width: 40px;
        }
    }
}

.qtSelectContainerHideInput {
    width: 0;
    height: 0;
    position: absolute;
    border: 0;
    outline: none;
    right: 0;
    box-sizing: border-box;
    z-index: -100;
  }
</style>