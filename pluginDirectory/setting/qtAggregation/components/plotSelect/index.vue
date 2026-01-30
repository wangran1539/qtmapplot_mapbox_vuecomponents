<template>
    <div class="qtAggregationPlotSelectWrapper" ref="qtAggregationPlotSelectWrapper" v-if="isOpen"  :style="`top:${plotSelectMenu.top}px;left:${plotSelectMenu.left}px;`" @mouseenter="pickerOver" @mouseleave="pickerOut" >
        <div :class="{qtAggregationPlotSelectSelectInputContainer:true,qtAggregationPlotSelectAbilityActiveContainer:abilityFlag}" >
            <div class="qtAggregationPlotSelectInputContainer" v-if="abilityFlag">
                <qtCheckBox v-model="plotSelectMenu.item.isAbility" label="概略能力范围"  @change="abilityChange" />
                <qtNumberInput class="qtAggregationPlotSelectInput" v-model="plotSelectMenu.item.abilityRange" :minNum="0" :step="1"  @change="abilityChange"/>
                <span>公里</span>
            </div>
            <div class="qtAggregationPlotSelectSelectContainer" >
                <selectTree class="qtAggregationSelectTree" :treeData="treeData" :selectNodeIndex="selectNodeIndex"  @selectNodeChange="selectNodeChange" />
                <selectPlotList ref="selectPlotList"  class="qtAggregationSelectPlotList" @plotChange="plotChange"/>
            </div>
        </div>
        <input type="text"
            class="qtAggregationPlotSelectHideInput"
            ref="qtAggregationPlotSelectHideInputRef"
            @blur="closeMenu">
           
    </div>
</template>

<script>
import selectTree from './selectTree.vue'
import selectPlotList from './plotList.vue'
import { treeSel, pointPlotSel } from '@p/http/qtPlotLibrary'

export default {
    props:['AE'],
    components:{ selectTree, selectPlotList },
    data(){
        return {
            isOpen:false,
            selectNodeIndex:[],
            isIn:false,
            plotSelectMenu: { top: 100, left: 100, index: [], item:{} },
            treeData:[],
            abilityFlag:false,
        }
    },
    mounted(){
        document.addEventListener("mousedown",this.judgeInputFocus)
        treeSel(this.AE.R,this.AE.UC).then((res)=>{
            this.treeData = res.data.result
        }) 
    },
    destroyed(){
        document.removeEventListener("mousedown",this.judgeInputFocus)
    },
    methods:{
        pickerOver(){ this.isIn = true },
        pickerOut(){ this.isIn = false },
        openMenu() { this.isOpen = true; },
        selectNodeChange(index,item){
            this.selectNodeIndex = [];
            this.selectNodeIndex.push(index);
            if(item && item.id)
            pointPlotSel(this.AE.R,this.AE.UC,item.id).then((res)=>{
                if(res.data.result.length){
                    this.$refs.selectPlotList.setList(res.data.result)
                }
            })
        },
        judgeInputFocus(e){
            if(this.isOpen&&e.target.tagName !== "INPUT"){
                this.$refs.qtAggregationPlotSelectHideInputRef.focus()
            }
        },
        closeMenu() {
            //判断鼠标是否在弹框内
            if (this.isIn) {
                //在：不关闭弹框并使input再次聚焦
                // this.$refs.qtAggregationPlotSelectHideInputRef.focus();
            } else {
                //不在：关闭弹框
                this.isOpen = false;
                this.selectNodeIndex=[]
            }
        },
        itemPlotSelect(e, item, index,abilityFlag){
            this.abilityFlag=abilityFlag;
            this.plotSelectMenu.item = item;
            this.plotSelectMenu.index = index;
            this.plotSelectMenu.event=e;
            this.plotSelectMenu.top = e.clientY;
            this.plotSelectMenu.left = e.clientX;
            this.openMenu()
            if(item&&item.plotId) pointPlotSel(this.AE.R,this.AE.UC,this.AE.MS.getDataFromPlotDict(item.plotId).pid).then((res)=>{
                this.$refs.selectPlotList.setList(res.data.result)
            })
            this.$nextTick(()=>{
                this.$refs.qtAggregationPlotSelectHideInputRef.focus();
                let dom=this.$refs.qtAggregationPlotSelectWrapper
                if(Number(e.clientY)+Number(dom.offsetHeight)>document.body.offsetHeight){
                    this.plotSelectMenu.top = e.clientY-Number(dom.offsetHeight);
                }
            })
        },
        abilityChange(){
            this.$emit('plotSelectSave',this.plotSelectMenu)
        },
        plotChange(plotCode){
            this.plotSelectMenu.item.plotId=plotCode
            this.isIn = false
            this.closeMenu()
            this.$refs.qtAggregationPlotSelectHideInputRef.blur()
            this.$emit('plotSelectSave',this.plotSelectMenu)
        }
    }
}
</script>

<style lang="scss" scoped>
.qtAggregationPlotSelectWrapper{
    position: fixed;
    z-index: 10;
    .qtAggregationPlotSelectSelectInputContainer{
        background: #f3f3f3;
        display: flex;
        flex-direction: column;
        grid-gap: 14px;
    }
    .qtAggregationPlotSelectAbilityActiveContainer{
        border: 1px solid #8e8e8e;
        padding: 10px;
    }


    .qtAggregationPlotSelectSelectContainer{
        border: 1px solid #8e8e8e;
        background: #fff;
        display: flex;
    }
    .qtAggregationPlotSelectInputContainer{
        display: flex;
        grid-gap: 16px;
        height: 30px;
        align-items: center;
        .qtAggregationPlotSelectInput{
            height: 100%;
        }
    }
    .qtAggregationSelectPlotList{
        height: 248px;
        width: 262px;
        align-content: flex-start;
    }
    .qtAggregationSelectTree{
        height: 254px;
        width: 260px;
        overflow: auto;
        border-right: 1px solid #000;
}
    }

.qtAggregationPlotSelectHideInput {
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