<template>
    <div class="qtPlotLibraryHoverMenu"  ref="qtPlotLibraryHoverMenu" :class="{qtPlotLibraryHoverMenuFormBarWrapper: form=== 'qtBarWrapper'}" >
        <div class="treeDataType" v-for="(item,index) in treeData" :key="index">
            <div class="qtPlotLibraryHoverMenuItemTitle"     @click="expandItem(item,index)">
                <div class="qtPlotLibraryHoverMenuItemRowArrowBtn" :style="`transform: rotate(${item.isExpand?135:45}deg);`" ></div>
                <div class="treeDataTypeTitle">
                    {{ item.name }}：
                </div>
            </div>
            <plotLibraryHoverMenuItem 
                v-show="item.isExpand"
                class="plotLibraryHoverMenuItem"
                v-model="item.children" 
                @plotLibraryrowClick="plotLibraryrowClick"  
            />
        </div>
    </div>
</template>

<script>
import plotLibraryHoverMenuItem from './hoverMenuItem.vue'
import { treeSel } from '@p/http/qtPlotLibrary'
import { localStorageSetItem, localStorageGetItem } from '@p/utils'

export default {
    components:{ plotLibraryHoverMenuItem },
    props:['lsConfig','http','baseUrl','form'],
    data(){
        return{
            treeData:[]
        }
    },
    created(){
        treeSel(this.http,this.baseUrl).then((res)=>{
            res.data.result.forEach((item,index) =>{
                if(index ===1||index ===0){
                    item.isExpand = true
                }else{
                    item.isExpand = false
                }
                
            })
            this.treeData = res.data.result
        })
    },
    methods:{
        plotLibraryrowClick(item){
            this.$parent.endSearch()
            setTimeout(()=>{
                this.plotListAdd(item)
            })
        },
        plotListAdd(item){
            const addItem = {
                name:item.name,
                id:item.id
            }
            let plotList = localStorageGetItem(this.lsConfig.plotList)
            plotList = plotList.filter(v=>v.id !== addItem.id)
            plotList.unshift(addItem)
            localStorageSetItem(this.lsConfig.plotList,plotList)
            this.$emit('checkItemType',addItem)
            if(this.$parent.$refs.plotLibraryList){
                this.$parent.$refs.plotLibraryList.plotLibraryList = this.$parent.$refs.plotLibraryList.plotLibraryList.filter(v=>v.id !== addItem.id)
                this.$parent.$refs.plotLibraryList.plotLibraryList.unshift(addItem)
                this.$parent.$refs.plotLibraryList.plotLibraryListItemClick(addItem)
            }
            if(this.$parent.$refs.qtPlotLibraryBodyScroll){
                this.$parent.$refs.qtPlotLibraryBodyScroll.scrollTop = 0
            }
        },
        expandItem(item,index){
            item.isExpand = !item.isExpand
        },
    }
}
</script>

<style lang="scss" scoped>

.qtPlotLibraryHoverMenu{
    z-index: 20;
    position: absolute;
    left: 117%;
    margin-left: 4px;
    top: -80px;
    border: 1px solid #000;
    background: #f3f3f3;
    padding: 10px 0;
    padding-left: 20px;
    min-width: 330px;
    max-height: 700px;
    overflow-y: auto;
    &::-webkit-scrollbar {
        background-color: #e5e5e5;
        width: 8px;
    }
    &::-webkit-scrollbar-thumb {
        background: #999999;
    }
    .treeDataType{
       
        .plotLibraryHoverMenuItem{
            padding-left: 10px;
        }
        .qtPlotLibraryHoverMenuItemTitle{
            display: flex;
            align-items: center;
            .qtPlotLibraryHoverMenuItemRowArrowBtn{
                display: block;
                content: "";
                width: 8px;
                height: 8px;
                border-top: 1px solid #0b0b0b;
                border-right: 1px solid #0b0b0b;
                transform: rotate(45deg);
                margin-right: 10px;
                // margin-top: 2px;
            }
            .treeDataTypeTitle{
                font-weight: bold;
            }

        }
      
    }
}
.qtPlotLibraryHoverMenuFormBarWrapper{
    left: -367%;
    top: -53px;
    // height: 740px;
    // overflow-x: visible;
    // overflow:auto ;
}
</style>