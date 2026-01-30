<template>
    <div class="colorConfigSetWrapper">
        <template v-if="configType==='chartSet'">
            <div class="colorConfigSetItemContainer">
                <div class="colorConfigSetItem" v-for="(item,index) in dataItemList" :key="index">
                <span class="colorConfigSetItemName" :title="item.name">{{item.name}}</span>
                <label :for="'colorConfigSetItemIcon'+index" class="colorConfigSetItemIcon" >
                    <span v-if="!item.picPath">+</span>
                    <img v-else :src="item.picPath" style="width:100%;height:100%">
                </label>
                <input type="file" :id="'colorConfigSetItemIcon'+index"  style="display:none" @change="addFile($event,item)">
                <qtColorEdit  class="colorConfigSetItemInput"
                        v-if="selectType===0"
                        v-model="item.color"
                        :colorPicker="true" 
                        @change="changeColor($event,item)"/>
            </div>
            </div>
            <div class="colorConfigSetItemContainer" v-if="selectType===1">
                <div class="colorConfigSetItem" v-for="(item,index) in numberItemList" :key="index" @contextmenu.prevent="itemContextmenu($event,item,index)">
                    <span class="colorConfigSetNumberItem" :title="item.minValue+'-'+item.maxValue">{{item.minValue}}-{{item.maxValue}}</span>
                    <qtColorEdit  class="colorConfigSetItemInput"
                            v-model="item.color"
                            :colorPicker="true" 
                            @change="changeColor($event,item)"/>
                </div> 
                <qtContextMenu
                    :contextMenuList="contextMenuList"
                    ref="qtContextMenu"
                    @contextMenuItemClick="contextMenuItemClick"
                />
                <editColorNumber ref="editColorNumber"  @changeScope="changeScope"/>
                <div class="addColorConfigSetNumberItem" @click="addNumberItem">+</div>
            </div>  
        </template>
        <template v-if="configType==='colorSet'">
            <div class="colorConfigSetItemContainer"  v-if="selectType===0">
                <div class="colorConfigSetItem" v-for="(item,index) in dataItemList" :key="index">
                    <span class="colorConfigSetItemName" :title="item.name">{{item.name}}</span>
                    <qtNumberInput class="colorConfigSetItemInput"
                                :step="0.1"
                                :maxNum='1'
                                :minNum='0'
                                v-model="item.transparency"
                                @change="changeOpacity($event,item)" />
                     <qtColorEdit  class="colorConfigSetItemInput"
                        v-model="item.color"
                        :colorPicker="true" 
                        @change="changeColor($event,item)"/>
                </div> 
            </div>
           
            <div class="colorConfigSetItemContainer" v-if="selectType===1">
                <div class="colorConfigSetItem" v-for="(item,index) in numberItemList" :key="index"  @contextmenu.prevent="itemContextmenu($event,item,index)" :title="item.minValue+'-'+item.maxValue">
                    <span class="colorConfigSetItemName" >{{item.minValue}}-{{item.maxValue}}</span>
                    <qtNumberInput class="colorConfigSetItemInput"
                                :step="0.1"
                                :maxNum='1'
                                :minNum='0'
                                v-model="item.transparency"
                                @change="changeOpacity($event,item)" />
                    <qtColorEdit  class="colorConfigSetItemInput"
                            v-model="item.color"
                            :colorPicker="true" 
                            @change="changeColor($event,item)"/>
                </div> 
                 <qtContextMenu
                    :contextMenuList="contextMenuList"
                    ref="qtContextMenu"
                    @contextMenuItemClick="contextMenuItemClick"
                />
                <editColorNumber ref="editColorNumber" @changeScope="changeScope"/>
                <div class="addColorConfigSetNumberItem" style="align-self: end;" @click="addNumberItem">+</div>
            </div>  
        </template>
               
    </div>
</template>
<script>
import {editDataItemColorStyle,averageNumberLevelAndAddNumberItem,deleteDataItemColorStyle} from "@p/http/qtRegionalThemes.js"
import editColorNumber from "./editColorNumber.vue"
export default {
    components:{
        editColorNumber
    },
    props: [ "themesData","dataItemList", "selectType","http","baseUrl","numberItemList","configType"],
    data(){
        return {
            contextMenuList:[
                [
                    {
                        name:"修改等级数值"
                    },
                    {
                        name:"平均所有等级"
                    },
                    {
                        name:"删除"
                    }
                ]
            ]
        }
    },
    methods:{
        changeColor(e,item){
           let formData=new FormData();
           formData.append("id",item.id);
           formData.append("color",e); 
           editDataItemColorStyle(this.http,this.baseUrl,formData).then(res=>{})
        },
        changeScope(item){
            let formData=new FormData();
            formData.append("id",item.id);
            formData.append("minValue",item.minValue); 
            formData.append("maxValue",item.maxValue); 
            formData.append("dataColumnId",item.dataColumnId); 
            editDataItemColorStyle(this.http,this.baseUrl,formData).then(res=>{
                this.$parent.$parent.refreshThemesData()
            })
        },
        addFile(e,item){
            let file=e.target.files[0];
            let formData=new FormData();
            formData.append("id",item.id);
            formData.append("file",file); 
            editDataItemColorStyle(this.http,this.baseUrl,formData).then(res=>{
                if(res.data.code===200){
                    this.$parent.$parent.refreshThemesData();          
                }
            })
        },
        changeOpacity(e,item){
            let formData=new FormData();
            formData.append("id",item.id);
            formData.append("transparency",e); 
            editDataItemColorStyle(this.http,this.baseUrl,formData).then(res=>{})
        },
        contextMenuItemClick(item,contextMenu,e){
            switch(item.name){
                case "修改等级数值":
                    this.$refs.editColorNumber.itemColorNumberMenu(contextMenu.event,contextMenu.item)
                    break
                case "平均所有等级":
                    this.averageNumberLevel()
                    break
                case "删除":
                    this.deleteColorStyle(contextMenu.item)
                    break
            }
        },
        deleteColorStyle(item){
            let type=this.configType==='chartSet'?"dataFieldsVO":"areaColorVO"
            if(!item.id || !this.themesData[type].id)return
            let data={
                id:item.id,
                dataColumnId:this.themesData[type].id,
                minValue:item.minValue,
                maxValue:item.maxValue
            }
            deleteDataItemColorStyle(this.http,this.baseUrl,data).then(res=>{
                if(res.data.code===200){
                    this.$message.success("删除成功!")
                    this.$parent.$parent.refreshThemesData(); 
                }
            })
        },
        itemContextmenu(e,item,index){
            e.preventDefault();
            e.stopPropagation()
            this.$refs.qtContextMenu.itemContextmenu(e, item, index);
        },
        addNumberItem(){
            let type=this.configType==='chartSet'?"dataFieldsVO":"areaColorVO"
            if(!this.themesData[type]|| !this.themesData[type].dataFields.length) return
            let data={
                ids:this.themesData[type].dataFields,
                tableName:this.themesData.regionalTableManageVO.tableName,
                dataColumnVO:{
                    id:this.themesData[type].id,
                    colorStyle:{
                        "color":"#0000ff",
                        "transparency":0.2,
                        "topicId":this.themesData.id,
                        "type":"1",
                        "tableManageId":this.themesData.regionalTableManageVO.id,
                        "dataColumnId":this.themesData[type].id
                    },
                }
            }
            // if(this.configType==='colorSet'){
            //     data.dataColumnVO.dataField=this.themesData.areaColorVO.dataFields[0]
            // }
            averageNumberLevelAndAddNumberItem(this.http,this.baseUrl,data).then(res=>{
                this.$parent.$parent.refreshThemesData();       
            })
        },
        //平均数值等级
        averageNumberLevel(){
            let type=this.configType==='chartSet'?"dataFieldsVO":"areaColorVO"
            if(!this.themesData[type]|| !this.themesData[type].dataFields.length) return
            let data={
                ids:this.themesData[type].dataFields,
                tableName:this.themesData.regionalTableManageVO.tableName,
                dataColumnVO:{
                    id:this.themesData[type].id,
                }
            }
            averageNumberLevelAndAddNumberItem(this.http,this.baseUrl,data).then(res=>{
                this.$parent.$parent.refreshThemesData();       
            })
        }
    },
}
</script>

<style lang="scss" scoped>
.colorConfigSetWrapper{
    display: flex;
    flex-direction: column;
    .colorConfigSetItemContainer{
        display: flex;
        .colorConfigSetItem{
            width: 80px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            position: relative;
            .colorConfigSetItemIcon{
                width: 30px;
                height: 30px;
                border: 1px solid #000;
                line-height: 30px;
                text-align: center;
                font-size: 20px;
                margin: 4px;
                cursor: pointer;
                user-select: none;
            }
            .colorConfigSetNumberItem{
                position: absolute;
                color: #fff;
                z-index: 1;
                pointer-events: none;
                white-space: nowrap;
                text-overflow: ellipsis;
                overflow: hidden;
                width: 80px;
                text-align: center;
            }
        }
        .addColorConfigSetNumberItem{
            width: 80px;
            height: 30px;
            text-align: center;
            line-height: 30px;
            border: 1px solid #767171;
            cursor: pointer;
            user-select: none;
        }
        .colorConfigSetItemInput{
            width: 100%;
            height: 30px;
        }
        .colorConfigSetItemName{
            white-space: nowrap;
            text-overflow: ellipsis;
            overflow: hidden;
            display: block;
            width: 80px;
            text-align: center;
        }
    }  
}
</style>