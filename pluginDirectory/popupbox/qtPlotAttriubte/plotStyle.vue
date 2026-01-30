<template>
    <div class="qtPlotAttriubtePlotStyle">
        <div class="qtPlotAttriubtePlotStyleContent">
            
            <!-- typeValue typeIndex -->
            <div class="qtPlotAttriubtePlotStyleType" v-for="(tv,ti) in uiConfig" :key="ti">
                <div class="qtPlotAttriubtePlotStyleTypeTitle">
                    {{ tv.name }}
                </div>

                <!-- typeChildrenValue typeChildrenIndex -->
                <div class="qtPlotAttriubtePlotStyleTypeItem" v-for="(tcv,tci) in tv.children || []" :key="tci" v-show="!hideIdList.includes(tcv.id)">
                    <div class="qtPlotAttriubtePlotStyleTypeItemTitle">
                        {{ tcv.name }}
                        <tsbhCheckbox class="qtPlotAttriubtePlotStyleTypeItemCheck" 
                            v-if="tcv.id && tcv.checkType"
                            v-model="tcvCheckValue[tcv.id]" 
                            @change="tcvCheckChange(tcv)"
                        />
                    </div>

                    <!-- styleRowValue styleRowIndex -->
                    <div class="qtPlotAttriubtePlotStyleTypeItemContent" v-show="getTcvHideFlag(tcv)">
                        <div class="qtPlotAttriubtePlotStyleDisableMarker" v-show="getTcvDisableFlag(tcv)"></div>
                        <div class="qtPlotAttriubtePlotStyleItemRow" v-for="(srv,sri) in tcv.children" :key="sri" v-show="srv.id ? unShowList.indexOf(srv.id) === -1 : true">
                            <qtPlotAttriubtePlotStyleRowItem
                                class="qtPlotAttriubtePlotStyleItemRowItem"
                                :class="{qtPlotAttriubtePlotStyleItemRowItemDisable:getTcvDisableFlag(tcv,item)}"
                                v-for="(item,index) in srv" :key="index"
                                v-show="!hideIdList.includes(item.id)"
                                :item="item"
                                :modelValue="modelValue"
                                :E="E"
                                :baseUrl="baseUrl" :http="http"
                                :isDisable="getTcvDisableFlag(tcv,item)"
                                :gradientSelectIndex="gradientSelectIndexDict[uiConfigKey]"
                                @styleChange="styleChange"
                            />
                        </div>    
                    </div>

                </div>


            </div>

        </div>
    </div>
</template>

<script>
import qtPlotAttriubtePlotStyleRowItem from './styleRowItem.vue'
import eventEmitter from '@p/js/class/eventEmitter.js'

export default {
    props:['PA', 'uiConfigKey', 'baseUrl', 'http', 'hideIdList', 'disableIdList', 'gradientSelectIndexDict' ],
    components:{ qtPlotAttriubtePlotStyleRowItem },
    data(){
        return{
            tcvCheckValue:{},
            uiConfig:[],
            modelValue:{}
        }
    },
    created(){
        this.E = new eventEmitter
        this.E.on('selectIndexChange',index=>{
            this.$emit('selectIndexChange',this.uiConfigKey,index)
        })
        this.PA.on('uiConfigChange',e=>{
            this.uiConfig = e[this.uiConfigKey]
        } )
        this.PA.on('modelValueChange',e=>{
            this.E.emit('beforeRefresh')
            this.modelValue = JSON.parse(JSON.stringify(e)) 
            this.$nextTick(()=>{
                this.E.emit('refreshValue')
            })
        })
        this.PA.on('tcvCheckValueChange',e=>this.tcvCheckValue = e)
    },
    methods:{
        getTcvDisableFlag(tcv,item){
            return (tcv.checkType === 'disable' && (!this.tcvCheckValue[tcv.id])) ||
                this.disableIdList.includes(tcv.id) || 
                (item && this.disableIdList.includes(item.id))
        },
        getTcvHideFlag(tcv){
            return !((tcv.checkType === 'hide' && (!this.tcvCheckValue[tcv.id])) ||
                this.hideIdList.includes(tcv.id)
            )
        },
        tcvCheckChange(tcv){
            this.PA.changePlotAttributes({ tcvCheckValue:this.tcvCheckValue })
            if(tcv.styleNodes && tcv.styleNodes.length){
                this.styleChange({ value:this.tcvCheckValue[tcv.id], item:tcv })
            }
        },
        styleChange({ value, item, isPreview }){
            this.PA.styleChange({ value, item, type:this.uiConfigKey,isPreview })
        }
    }
}
</script>

<style lang="scss" scoped>
.qtPlotAttriubtePlotStyle{
    padding: 0 20px;
    max-height: 1000px;
    overflow-y: auto;
    &::-webkit-scrollbar {
        background-color: #dadada;
        width: 5px;
        height: 2px;
    }

    &::-webkit-scrollbar-thumb {
        background: #c4c4c4;
    }
    .qtPlotAttriubtePlotStyleContent{
        .qtPlotAttriubtePlotStyleType{
            margin-bottom: 10px;
            .qtPlotAttriubtePlotStyleTypeTitle{
                width: 100%;
                height: 24px;
                background: #80a8cb;
                color: #fff;
                display: flex;
                align-items: center;
                padding-left: 6px;
                box-sizing: border-box;
            }
            .qtPlotAttriubtePlotStyleTypeItem{
                border-top: solid 1px #737373;
                margin-top: 12px;
                position: relative;
                padding: 10px 6px;
                .qtPlotAttriubtePlotStyleTypeItemContent{
                    position: relative;
                    .qtPlotAttriubtePlotStyleDisableMarker{
                        position: absolute;
                        left: 0;
                        right: 0;
                        top: 0;
                        bottom: 0;
                        z-index: 3;
                        cursor: no-drop;
                    }
                    .qtPlotAttriubtePlotStyleItemRow{
                        display: flex;
                        align-items: center;
                    }
                    .qtPlotAttriubtePlotStyleItemRowItem{
                        margin-top: 6px;
                    }
                    .qtPlotAttriubtePlotStyleItemRowItemDisable{
                        color: rgb(192, 196, 204) !important;
                    }
                }
                .qtPlotAttriubtePlotStyleTypeItemTitle{
                    position: absolute;
                    background: #f3f3f3;
                    left: 10px;
                    top: -10px;
                    font-size: 15px;
                    padding: 0 6px;
                    color: #0d5da4;
                    display: flex;
                    align-items: center;
                }
                .qtPlotAttriubtePlotStyleTypeItemCheck{
                    margin-left: 4px;
                }
                
                
            }
        }
    }
}
</style>