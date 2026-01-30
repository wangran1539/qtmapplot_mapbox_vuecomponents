<template>
    <div class="qtRegionalThemesEditingWrapper">
        <div class="qtRegionalThemesEditingHeader">
            <span class="qtRegionalThemesEditingTitle">
                专题编辑
                <i class="qtRegionalThemesEditingClose" v-html="svgConfig.qtToolBarCloseGray" @click="close"></i>
            </span>
            <div class="qtRegionalThemesEditingHeaderContent">
                <div class="qtRegionalThemesEditingRow">
                    <div class="qtRegionalThemesEditingItem">
                        <div class="qtRegionalThemesEditingItemLabel">
                            专题名称
                        </div>
                        <qtTextInput
                            class="qtRegionalThemesEditingItemInput"
                            v-model="themesData.name"
                            :placeholder="`请输入名称`"
                            @change="updateRegionalThemes"
                        />
                    </div>
                </div>
                <div class="qtRegionalThemesEditingRow">
                    <div class="qtRegionalThemesEditingItem">
                        <div class="qtRegionalThemesEditingItemLabel">
                            国家/地区
                        </div>
                        <qtSelectInput
                            class="qtRegionalThemesEditingItemInput"
                            v-model="themesData.regionId"
                            :selectList="regionalThemesAreaList"
                            :placeholder="`请输入或选择国家地区`"
                            @change="updateRegionalThemes"
                        />
                    </div>
                    <div class="qtRegionalThemesEditingItem">
                        <div class="qtRegionalThemesEditingItemLabel">
                            专题分类
                        </div>
                        <qtSelectInput
                            class="qtRegionalThemesEditingItemInput"
                            v-model="themesData.classifyId"
                            :selectList="regionalThemesClassifyList"
                            :placeholder="`请输入或选择分类`"
                            @change="updateRegionalThemes"
                        />
                    </div>
                </div>
                <div class="qtRegionalThemesEditingRow">
                    <div class="qtRegionalThemesEditingItem">
                        <div class="qtRegionalThemesEditingItemLabel">
                            专题概述
                        </div>
                        <qtTextArea
                            class="qtRegionalThemesEditingItemInput"
                            v-model="themesData.describes"
                            :placeholder="`请输入专题概述`"
                            @change="updateRegionalThemes"

                        />
                    </div>
                </div>
            </div>
        </div>
        <div class="qtRegionalThemesEditingTab">
            <div class="qtRegionalThemesEditingTabItem" 
                :class="{qtRegionalThemesEditingTabItemCheck:item.key===tabCheckKey}" 
                v-for="(item,index) in tabList" 
                :key="index" 
                @click="qtRegionalThemesEditingTabItemClick(item)"
            >
                {{ item.label }}
            </div>
        </div>
        <div class="qtRegionalThemesEditingContent">
            <regionalThemesData ref="regionalThemesData" v-show="tabCheckKey === 'themesData'" v-model="themesData" :http="http" :baseUrl="baseUrl" :themesLevelClassifyList="themesLevelClassifyList"/>
            <!-- <regionalThemesStyleConfig v-show="tabCheckKey === 'styleConfig'"  v-model="themesData"  :http="http" :baseUrl="baseUrl" :echartTemplateList="echartTemplateList"/> -->
            <chartStyleSet v-show="tabCheckKey === 'chartStyle'"  v-model="themesData"  :http="http" :baseUrl="baseUrl" :echartTemplateList="echartTemplateList"/>
            <areaColorSet v-show="tabCheckKey === 'areaColor'"  v-model="themesData"  :http="http" :baseUrl="baseUrl" :echartTemplateList="echartTemplateList"/>
            <detailConfigSet v-show="tabCheckKey === 'detailConfig'"  v-model="themesData"  :http="http" :baseUrl="baseUrl" :echartTemplateList="echartTemplateList"/>
        </div>
    </div>
</template>

<script>
import regionalThemesData from './themesData.vue'
import regionalThemesStyleConfig from './styleConfig.vue'
import chartStyleSet from './chartStyleSet.vue'
import areaColorSet from './areaColorSet.vue'
import detailConfigSet from './detailConfigSet.vue'
import svgConfig from '@p/svgConfig'
import regionalThemesMixin from './mixin/index.js'
import {getThemesDetailById,getDataFields,getDataItemColorStyle,getScopeByDataFields,getAreaColorTypeList,multipulEditDataItemColorStyle,addOrUpdateRegionalThemes} from "@p/http/qtRegionalThemes"
import regionalThemesEnum from "@p/js/regionalThemesEnum.js"

export default {
    mixins:[regionalThemesMixin],
    components:{ regionalThemesData, regionalThemesStyleConfig,chartStyleSet,areaColorSet,detailConfigSet},
    props:["http","baseUrl","themesLevelClassifyList","echartTemplateList"],
    data(){
        return{
            svgConfig,
            tabCheckKey:'themesData',
            tabList:[
                { label:'专题数据', key:'themesData' },
                // { label:'样式配置', key:'styleConfig' },
                { label:'图表样式', key:'chartStyle' },
                { label:'区域设色', key:'areaColor' },
                { label:'详情配置', key:'detailConfig' },
            ],
            themesData:{},
            regionalThemesAreaList:[],
            regionalThemesClassifyList:[],
            regionalThemesId:"",
        }
    },
    created(){},
    methods:{
        qtRegionalThemesEditingTabItemClick(item){
            this.tabCheckKey = item.key
        },
        openDialog(key,param,param1){
            let data=Object.assign(param,{regionalThemesId:this.themesData.id})
            this.$parent.openDialog(key,data,param1);
        },
        close(){
            this.$parent.closeEditing()
        },
        async showEditing(param){
            this.tabCheckKey='themesData'
            this.getRegionalThemesAreaList()
            this.getRegionalThemesClassifyList()
            if(param.id)this.regionalThemesId=param.id;
            await this.refreshThemesData(this.regionalThemesId)
            this.$refs.regionalThemesData.init()
        },
        async refreshThemesData(val){
            let id=val?val:this.regionalThemesId;
            if(!id)return
            let res= await getThemesDetailById(this.http,this.baseUrl,id)
            let data=res.data.data;
            let filedRelation=JSON.parse(data.regionalTableManageVO.filedRelation?data.regionalTableManageVO.filedRelation:"[]");
            data.regionalTableManageVO.selectFields=JSON.parse(data.regionalTableManageVO.selectFields?data.regionalTableManageVO.selectFields:"[]")
            data.regionalTableManageVO.filedRelation=filedRelation.filter(item=> data.regionalTableManageVO.selectFields.includes(item.filedName)|| item.filedName==="show_grede" || item.filedName==="location").map(item=>{
                item.label=item.filedAlias
                item.value=item.filedName
                return item
            })
            let areaDataItem=filedRelation.find(item=>item.filedName===data.regionalTableManageVO.nameField)
            if(areaDataItem){
                areaDataItem.label=areaDataItem.filedAlias
                areaDataItem.value=areaDataItem.filedName
                data.regionalTableManageVO.filedRelation.unshift(areaDataItem)
            }
            if(data.regionalTableManageVO.id){
                let dataFields={
                    tableManageId:data.regionalTableManageVO.id,
                    topicId:data.id
                }
                let res1= await getDataFields(this.http,this.baseUrl,dataFields)//获取图表配置 数据栏 区域填色数据
                let list=res1.data.data?res1.data.data:[];
                let dataFieldsVOList=list.filter(item=>item.isChief&&item.dataType===0);
                data.dataFieldsVO=dataFieldsVOList[dataFieldsVOList.length-1]//图表配置
                if(data.dataFieldsVO) data.dataFieldsVO.dataFields=JSON.parse(data.dataFieldsVO.dataFields);
                data.dataFieldsVOList=list.filter(item=>!item.isChief);//数据栏数据
                data.dataFieldsVOList.forEach(item=>{
                    if(item.styleId){
                        for(let i=0;i<this.echartTemplateList.length;i++){
                            let flag=false
                            for(let j=0;j<this.echartTemplateList[i].children.length;j++){
                                if(this.echartTemplateList[i].children[j].id===item.styleId){
                                    item.chartTemplate=this.echartTemplateList[i].children[j]
                                    flag=true
                                    break
                                }
                            }
                            if(flag)break
                        }
                    }
                })
                let areaColorVOList=list.filter(item=>item.isChief&&item.dataType===1);
                data.areaColorVO=areaColorVOList[areaColorVOList.length-1]//区域填色
                if(data.areaColorVO){
                    data.areaColorVO.dataFields=JSON.parse(data.areaColorVO.dataFields)
                }
            } 
            if(data.dataFieldsVO){
                    let res2= await getDataItemColorStyle(this.http,this.baseUrl,{dataColumnId:data.dataFieldsVO.id})//获取图表配置颜色项根据所选数据项
                    let list=res2.data.data?res2.data.data:[];
                    data.dataFieldsVO.colorStyleItemList=list.filter(item=>item.type==="0");
                    data.dataFieldsVO.colorStyleNumberItemList=list.filter(item=>item.type==="1");
                    if(!data.dataFieldsVO.colorStyleNumberItemList ||!data.dataFieldsVO.colorStyleNumberItemList.length){
                        let res3=  await getScopeByDataFields(this.http,this.baseUrl,{
                            ids:data.dataFieldsVO.dataFields,
                            tableName:data.regionalTableManageVO.tableName
                        })
                        let list = res3.data.data?res3.data.data:[];
                        let itemList=[]
                        list.forEach((item,index)=> {
                            item.color=regionalThemesEnum.defaultColorList[index%6];
                            item.dataColumnId=data.dataFieldsVO.id;
                            item.tableManageId=data.regionalTableManageVO.id;
                            item.topicId=data.id;
                            item.type="1";
                            item.orders=index
                            itemList.push(item)
                        });
                        let res7= await multipulEditDataItemColorStyle(this.http,this.baseUrl,itemList);
                        data.dataFieldsVO.colorStyleNumberItemList=res7.data.data?res7.data.data:[] 
                    }  
            }
            for(let i=0;i<this.echartTemplateList.length;i++){
                let flag=false
                for(let j=0;j<this.echartTemplateList[i].children.length;j++){
                    if(this.echartTemplateList[i].children[j].id===data.regionalTopicStyle.iconType){
                        data.regionalTopicStyle.chartTemplate=this.echartTemplateList[i].children[j]
                        flag=true
                        break
                    }
                }
                if(flag)break
            }
            if(data.areaColorVO) {
                let res6= await getDataItemColorStyle(this.http,this.baseUrl,{dataColumnId:data.areaColorVO.id})//获取区域填色颜色项根据所选数据项
                let list=res6.data.data?res6.data.data:[]
                data.areaColorVO.areaColorTypeList=list.filter(item=>item.type==="0");
                data.areaColorVO.areaColorTypeNumberList=list.filter(item=>item.type==="1");
                if((!data.areaColorVO.areaColorTypeList ||!data.areaColorVO.areaColorTypeList.length)){//&&data.regionalTopicStyle.areaColorType===0
                    let areaColorTypeData={
                        dataFields: JSON.stringify(data.areaColorVO.dataFields),
                        tableManageId: data.regionalTableManageVO.id,
                        id:data.areaColorVO.id,
                        topicId:data.id
                    }
                    let res4= await getAreaColorTypeList(this.http,this.baseUrl,areaColorTypeData)
                    data.areaColorVO.areaColorTypeList=res4.data.data?res4.data.data:[]
                }
                if((!data.areaColorVO.areaColorTypeNumberList || !data.areaColorVO.areaColorTypeNumberList.length)){//&&data.regionalTopicStyle.areaColorType===1
                    let res5=await getScopeByDataFields(this.http,this.baseUrl,{
                        ids:data.areaColorVO.dataFields,
                        tableName:data.regionalTableManageVO.tableName
                    })
                    let list = res5.data.data?res5.data.data:[];
                    let itemList=[]
                    list.forEach((item,index)=> {
                        item.color=regionalThemesEnum.defaultColorList[index%6];
                        item.transparency=0.2;
                        item.dataColumnId=data.areaColorVO.id;
                        item.tableManageId=data.regionalTableManageVO.id;
                        item.topicId=data.id;
                        item.type="1";
                        item.orders=index;
                        // item.dataField=data.areaColorVO.dataFields[0]
                        itemList.push(item)
                    });
                    let res8= await multipulEditDataItemColorStyle(this.http,this.baseUrl,itemList);
                    data.areaColorVO.areaColorTypeNumberList=res8.data.data?res8.data.data:[]
                }
            }
            this.themesData=data
            
            //todo add some code for update map
            //update map, using remove and add
            // debugger;
            // await this.list.removeRegionalThemeFromMap(id)
            // await this.list.addRegionalThemeToMap(id)
            await this.$parent.$refs.qtRegionalThemesList.removeRegionalThemeFromMap(id,data)
            await this.$parent.$refs.qtRegionalThemesList.addRegionalThemeToMap(id,data)
             
            return this.themesData
        },
        updateRegionalThemes(){
            let data={
                id:this.themesData.id,
                name:this.themesData.name,
                describes:this.themesData.describes,
            }
            if(typeof this.themesData.regionId === 'object'){
                data.regionalData={}
                if(this.themesData.regionId.type==='input'){
                    let area=this.regionalThemesAreaList.find(item=>item.label===this.themesData.regionId.value)
                    if(area){
                        data.regionId=area.value
                        data.regionalInsert=false
                    }else{
                        data.regionalData.name=this.themesData.regionId.value
                        data.regionalInsert=true
                    }
                }else if(this.themesData.regionId.type==='select'){
                    data.regionId=this.themesData.regionId.value
                    data.regionalInsert=false
                }
            }
            if(typeof this.themesData.regionId === 'object'){
                data.regionalTopicClassify={}
                if(this.themesData.classifyId.type==='input'){
                    let classify=this.regionalThemesClassifyList.find(item=>item.label===this.themesData.classifyId.value)
                    if(classify){
                        data.classifyId=classify.value
                        data.classifyInsert=false
                    }else{
                        data.regionalTopicClassify.name=this.themesData.classifyId.value
                        data.classifyInsert=true
                    }
                }else if(this.themesData.classifyId.type==='select'){
                    data.classifyId=this.themesData.classifyId.value
                    data.classifyInsert=false
                }
            }
            addOrUpdateRegionalThemes(this.http,this.baseUrl,data).then(res=>{})
        },
    }
}
</script>

<style lang="scss" scoped>
.qtRegionalThemesEditingWrapper{
    display: flex;
    flex-direction: column;
    width: 670px;
    background: #f3f3f3;
    height: 100%;
    padding: 42px 36px 60px 44px;
    box-sizing: border-box;
    position: relative;
    &::after {
        content: "";
        height: 100%;
        width: 15px;
        position: absolute;
        top: 0;
        right: -15px;
        background: linear-gradient(90deg, rgba(0, 0, 0, 0.4), transparent);
    }
    .qtRegionalThemesEditingHeader{
        .qtRegionalThemesEditingTitle{
            font-size: 24px;
            font-weight: 500;
            display: flex;
            margin-bottom: 20px;
            color: #161616;
            .qtRegionalThemesEditingClose{
                cursor: pointer;
                user-select: none;
                width: 24px;
                height: 24px;
                display: inline-block;
                margin-left: 10px;
                margin: auto 0 auto 10px;
            }
        }
        .qtRegionalThemesEditingHeaderContent{
            .qtRegionalThemesEditingRow{
                height: 30px;
                display: flex;
                margin-bottom: 10px;
                .qtRegionalThemesEditingItem{
                    display: flex;
                    height: 100%;
                    .qtRegionalThemesEditingItemLabel{
                        width: 80px;
                        display: flex;
                        align-items: center;
                        color: #161616;
                    }
                    .qtRegionalThemesEditingItemInput{
                        height: 100%;
                    }
                }
                &:nth-child(1){
                    .qtRegionalThemesEditingItemInput{
                        width: 240px;
                    }
                }
                &:nth-child(2){
                    justify-content: space-between;
                    .qtRegionalThemesEditingItemInput{
                        width: 200px;
                    }
                }
                &:nth-child(3){
                        height: 64px;
                    .qtRegionalThemesEditingItem{
                        flex: 1;
                        .qtRegionalThemesEditingItemInput{
                            flex: 1;
                        }
                    }
                }
                
            }
        }

    }
    .qtRegionalThemesEditingTab{
        display: flex;
        border-bottom: 1px solid #808080;
        margin-bottom: 10px;
        .qtRegionalThemesEditingTabItem{
            padding: 10px 15px;
            margin-right: 10px;
            font-size: 20px;
            font-weight: bold;
            position: relative;
            color: #a6a6a6;
            cursor: pointer;
            user-select: none;
        }
        .qtRegionalThemesEditingTabItemCheck{
            color: #0d5da4;
            &::after{
                content: "";
                width: 100%;
                height: 2px;
                position: absolute;
                bottom: -2px;
                background: #0d5da4;
                left: 0;
            }
        }
        
    }
    .qtRegionalThemesEditingContent{
        flex: 1;
        display: flex;
    }
}
</style>