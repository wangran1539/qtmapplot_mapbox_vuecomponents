<template>
    <qtDialogWrapper class="qtPlotAttriubteWrapper" :dialogTitle="titleName" :isShowClose="true" @close="showFlag = false" v-show="showFlag" :hideBtn="true">
        <div class="qtPlotAttriubteContainer">
            <qtPlotAttriubteInfo v-show="titleName==='标号属性'" :PA="PA" :PM="PM" :CC="CC" :CM="CM" :showFlag="showFlag" />
            <div class="qtPlotAttriubteTitle" v-if="titleName==='测绘地理数据属性'">{{checkItem.name}}</div>
            <qtTabs class="qtPlotAttriubteTab" v-model="tabsSelect" v-show="titleName==='标号属性'" :tabsList="tabsList" />
            <!-- 对应标号样式 -->
            <qtPlotAttriubtePlotStyle v-show="tabsSelect === 'plotStyle'" 
                :PA="PA"
                uiConfigKey="panelDescStr" 
                :baseUrl="baseUrl" :http="http" 
                :hideIdList="hideIdList"
                :disableIdList="disableIdList"
                :gradientSelectIndexDict="gradientSelectIndexDict"
                @selectIndexChange="selectIndexChange"
            />
            <!-- 对应显示控制 -->
            <qtPlotAttriubtePlotInfo v-show="tabsSelect === 'plotInfo'" :PA="PA" :baseUrl="baseUrl" :http="http" />
            <!-- 对应三维样式 -->
            <qtPlotAttriubtePlotStyle v-show="tabsSelect === 'plot3dStyle'" 
                :PA="PA"
                uiConfigKey="panelDescThreeStr" 
                :baseUrl="baseUrl" :http="http" 
                :hideIdList="hideIdList"
                :disableIdList="disableIdList"
                :gradientSelectIndexDict="gradientSelectIndexDict"
                @selectIndexChange="selectIndexChange"
            />
        </div>
    </qtDialogWrapper>
</template>

<script>
import pluginsManager from '@p/js/manager'
import qtPlotAttriubteInfo from './headInfo.vue'
import qtPlotAttriubtePlotInfo from './plotInfo.vue'
import qtPlotAttriubtePlotStyle from './plotStyle.vue'

export default {
    props:['baseUrl', 'http' ],
    name:'qtPlotAttriubte',
    components:{ qtPlotAttriubteInfo, qtPlotAttriubtePlotInfo, qtPlotAttriubtePlotStyle },
    data(){
        return{
            gradientSelectIndexDict:{},
            showFlag:false,
            tabsSelect:'plotStyle',
            hideIdList:[],
            disableIdList:[],
            tabsList:[
                { label: "标号样式", name: "plotStyle" },
                { label: "显示控制", name: "plotInfo" },
                { label: "三维样式", name: "plot3dStyle" },
            ],
            titleName:null,
            checkItem:null, //当前选中的测绘地理数据是那一条
        }
    },
    created(){
        this.PM = pluginsManager.addClass({
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'plotManage'
        })
        this.PA = pluginsManager.addClass({
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'plotAttribute'
        })
        this.CC = pluginsManager.addClass({
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'countryColorAdmin'
        })
        this.PA.on('plotPopupFlagChange', e=>{
            this.showFlag = e
        })
        this.PA.on('titleNameChange', e=>{
            this.titleName = e
        })
        this.PA.on('disableHideListChange',e=>{
            this.hideIdList = e.hide
            this.disableIdList = e.disabled
        })
        this.PA.on('nowCheckItemChange',e=>{
            this.checkItem = e
        })
        this.CM = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: "countryManagement",
        })
    },
    methods:{
        selectIndexChange(key,index){
            this.gradientSelectIndexDict[key] = index
        },
    }

}
</script>

<style lang="scss" scoped>
.qtPlotAttriubteWrapper{
    width: 400px;
    .qtPlotAttriubteContainer{
        width: 100%;
        box-sizing: border-box;
        .qtPlotAttriubteTab{
            margin-bottom: 16px;
            padding: 0 16px;
            box-sizing: border-box;
            padding: 0 30px;
        }
        .qtPlotAttriubteTitle{
            padding: 10px 20px;
            font-weight: 600;
        }
    }
}
</style>