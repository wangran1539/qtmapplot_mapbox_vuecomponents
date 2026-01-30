<template>
    <div class="qtEventTopicDialogWrapper">
        <qtDialogWrapper class="qtEventTopicDialogDefault" v-if="dialogKey === 'classEdit'" dialogTitle="事件分类管理" :isShowClose="true" @close="close">
            <div class="qtEventTopicDialogClassEdit">
                <div class="qtEventTopicDialogClassEditBtn" @click="addClass">新建分类</div>
                <typeStyleConfigTable class="qtEventTopicDialogClassEditTable" 
                    :treeClass="getTreeClass()" 
                    :column="column" 
                    columnLeftName="分类名称"
                    contentClassName="qtEventTopicDialogClassEditTableContent" 
                >
                    <template v-slot:leftItem="leftItemProps">
                        <template v-if="leftItemProps.item.nodeType==='add'">
                            <div class="qetdceSubClassAddItem" @click="addSubClass(leftItemProps.item)"> 
                                <div class="qetdceSubClassAddItemIcon" ></div>
                                <div class="qetdceSubClassAddItemText" >增加子分类</div>
                            </div>
                        </template>
                        <template v-else >
                            <div :class="{qetdceClassText:leftItemProps.indexs.length<=1}" @contextmenu.prevent="itemContextmenu($event,leftItemProps.item,leftItemProps.indexs)" > {{ leftItemProps.item.name }}</div>
                        </template>
                    </template>
                    <template v-slot:default="slotProps">
                        <div class="qetdceStyleConfigTableItem" v-if="slotProps.column.key === 'plotCode'">
                            <template v-if="slotProps.item.nodeType!=='add'">
                                <qtPlotSelect class="qetdceStyleConfigTablePlotSelect" 
                                    v-if="styleDict[slotProps.item.id] && styleDict[slotProps.item.id][slotProps.column.key]"
                                    v-model="styleDict[slotProps.item.id][slotProps.column.key]" 
                                    :http="ET.R" :baseUrl="ET.UC" defaultValue="10:202010003100"
                                    :color="styleDict[slotProps.item.id]['color']" 
                                    type="plotType" unborder="1" 
                                    @change="saveStyle($event,slotProps)" 
                                />
                                <qtPlotSelect class="qetdceStyleConfigTablePlotSelect" 
                                    v-else 
                                    :http="ET.R" :baseUrl="ET.UC" defaultValue="10:202010003100"
                                    type="plotType" unborder="1"  
                                    @change="saveStyle($event,slotProps)" 
                                />
                            </template>
                            
                        </div>
                        <div class="qetdceStyleConfigTableItem" v-if="slotProps.column.key === 'color'">
                            <template v-if="slotProps.item.nodeType!=='add'">
                                <qtColorEdit class="qetdceStyleConfigTableColorBox"   v-if="styleDict[slotProps.item.id] && styleDict[slotProps.item.id][slotProps.column.key]"  v-model="styleDict[slotProps.item.id][slotProps.column.key]" :http="ET.R" :baseUrl="ET.UC" :colorPicker="true" @change="saveStyle($event,slotProps)"/>
                                <qtColorEdit class="qetdceStyleConfigTableColorBox" v-else :http="ET.R" :baseUrl="ET.UC" value="red" :colorPicker="true" @change="saveStyle($event,slotProps)"/>
                            </template>
                        </div>
                        <div class="qetdceStyleConfigTableItem" v-if="slotProps.column.key === 'option'" @click="clickPopup($event,slotProps.item,slotProps.indexs)">
                            <div class="qetdceStyleConfigTableIcon" v-html="svgConfig.qtEventMoreConfig" v-if="slotProps.indexs.length<=1"></div>
                        </div>
                    </template>
                </typeStyleConfigTable>
            </div>
        </qtDialogWrapper>

        <qtDialogWrapper class="qtEventTopicDialogDefault" v-if="dialogKey === 'eventConfig'" dialogTitle="事件墙设置" :isShowClose="true" @close="close">
            <div class="qtEventTopicDialogWallConfig">
                <div class="qtEventTopicDialogWallConfigItem">
                    <div class="qtEventTopicDialogWallConfigLabel">显示事件定位点</div>
                    <div class="qtEventTopicDialogWallConfigCheckBoxContainer">
                        <qtSwitch class="qtEventTopicDialogWallConfigCheckBox" v-model="pointConfig.pointShow" height="15" @change="changePointConfig($event)"></qtSwitch>
                    </div>
                </div>
                <div class="qtEventTopicDialogWallConfigContainer">
                    <div class="qtEventTopicDialogWallConfigItem">
                        <div class="qtEventTopicDialogWallConfigLabel">事件定位点类型</div>
                        <qtSelect class="qtEventTopicDialogWallConfigInput" v-model="pointConfig.pointClass" :selectList="[{name:'全部',id:'全部'},...treeClass]" :defaultProps="{label:'name',value:'name'}" @selectChange="changePointConfig($event)" />
                    </div>
                    <div class="qtEventTopicDialogWallConfigItem">
                        <div class="qtEventTopicDialogWallConfigLabel">事件定位点级别</div>
                         <qtSelect class="qtEventTopicDialogWallConfigInput" v-model="pointConfig.pointRank" :selectList="rankList" :defaultProps="{label:'name',value:'id'}" @selectChange="changePointConfig($event)" />
                    </div> 
                      <div class="qtEventTopicDialogWallConfigItem">
                        <div class="qtEventTopicDialogWallConfigLabel">事件定位点最大数量</div>
                        <qtNumberInput class="qtEventTopicDialogWallConfigInput" v-model="pointConfig.pointMaxCount" :minNum="0" :step="1" @change="changePointConfig($event)"/>
                    </div>
                </div>
                <div class="qtEventTopicDialogWallConfigItem">
                    <div class="qtEventTopicDialogWallConfigLabel">显示事件小标签</div>
                    <div class="qtEventTopicDialogWallConfigCheckBoxContainer">
                        <qtSwitch class="qtEventTopicDialogWallConfigCheckBox" v-model="popupConfig.popupShow" height="15" @change="changePopupConfig($event)"></qtSwitch>
                    </div>
                </div>
                <div class="qtEventTopicDialogWallConfigContainer">
                    <div class="qtEventTopicDialogWallConfigItem">
                        <div class="qtEventTopicDialogWallConfigLabel">事件小标签类型</div>
                         <qtSelect class="qtEventTopicDialogWallConfigInput" v-model="popupConfig.popupClass" :selectList="[{name:'全部',id:'all'},...treeClass]" :defaultProps="{label:'name',value:'name'}" @selectChange="changePopupConfig($event)" />
                    </div>
                    <div class="qtEventTopicDialogWallConfigItem">
                        <div class="qtEventTopicDialogWallConfigLabel">事件小标签级别</div>
                       <qtSelect class="qtEventTopicDialogWallConfigInput" v-model="popupConfig.popupRank" :selectList="rankList" :defaultProps="{label:'name',value:'id'}" @selectChange="changePopupConfig($event)" />
                    </div>
                    <div class="qtEventTopicDialogWallConfigItem">
                        <div class="qtEventTopicDialogWallConfigLabel">事件小标签最大数量</div>
                        <qtNumberInput class="qtEventTopicDialogWallConfigInput" v-model="popupConfig.popupMaxCount" :minNum="0" :maxNum="20" :step="1" @change="changePopupConfig($event,true)"/>
                    </div>
                    <div class="qtEventTopicDialogWallConfigItem">
                        <div class="qtEventTopicDialogWallConfigLabel">事件小标签消失时间</div>
                        <qtTimeInput class="qtEventTopicDialogWallConfigInput" v-model="popupConfig.popupLapsedTime" @change="changePopupConfig($event)"/>
                    </div>
                </div>
                <div class="qtEventTopicDialogWallConfigItem">
                    <div class="qtEventTopicDialogWallConfigLabel">事件大标签消失时间</div>
                    <qtTimeInput class="qtEventTopicDialogWallConfigInput" v-model="popupConfig.bigPopupLapsedTime" @change="changePopupConfig($event)"/>
                </div>
                <div class="qtEventTopicDialogWallConfigItem">
                    <div class="qtEventTopicDialogWallConfigLabel">定位事件地图自动平移</div>
                    <div class="qtEventTopicDialogWallConfigCheckBoxContainer">
                        <qtSwitch class="qtEventTopicDialogWallConfigCheckBox" v-model="positionAutoFocus" height="15"  @change="changeConfig($event,'positionAutoFocus')"></qtSwitch>
                    </div>
                </div>
                <div class="qtEventTopicDialogWallConfigItem">
                    <div class="qtEventTopicDialogWallConfigLabel">事件墙列表自动滚动</div>
                    <div class="qtEventTopicDialogWallConfigCheckBoxContainer">
                        <qtSwitch class="qtEventTopicDialogWallConfigCheckBox" v-model="wallAutoScroll" height="15"  @change="changeConfig($event,'wallAutoScroll')"></qtSwitch>
                    </div> 
                </div>
            </div>
        </qtDialogWrapper>
        <clickPop containerClassName="qetdceStyleConfigTableClickPop" :ref="'qetdceStyleConfigTableClickPop'" >
            <div class="qetdceSubClassConfigRow">
                <qtCheckBox v-if="styleDict[popupItem.id] && styleDict[popupItem.id]['subClassIconChecked']"  v-model="styleDict[popupItem.id]['subClassIconChecked']" @change="saveSubStyleConfig($event,'subClassIconChecked')"> </qtCheckBox>
                <qtCheckBox v-else  @change="saveSubStyleConfig($event,'subClassIconChecked')"> </qtCheckBox>
                <div>子分类图标</div>
            </div>
            <div class="qetdceSubClassConfigRow">
                <qtCheckBox  v-if="styleDict[popupItem.id] && styleDict[popupItem.id]['subClassColorChecked']" v-model="styleDict[popupItem.id]['subClassColorChecked']" @change="saveSubStyleConfig($event,'subClassColorChecked')"> </qtCheckBox>
                <qtCheckBox v-else  @change="saveSubStyleConfig($event,'subClassColorChecked')"> </qtCheckBox>
                <div>子分类颜色</div>
            </div>
        </clickPop>
        <qtContextMenu
            :contextMenuList="contextMenuList"
            ref="qtContextMenu"
            @contextMenuItemClick="contextMenuItemClick"
        />
    </div>
</template>

<script>
import typeStyleConfigTable from '@pd/common/table/typeStyleConfigTable'
import svgConfig from '@p/svgConfig'
import clickPop from "./clickPop.vue"

export default {
    // 新增分类时将分类添加到聚合分类表
    // 修改样式时将样式保存到聚合样式表

    // pluginDirectory\common\table\typeStyleConfigTable
    // 使用上面这个组件可快速完成此功能
    // 使用方法可参考下面这个例子
    // pluginDirectory\combatData\qtWarData\styleConfig.vue
    props:['ET'],
    components:{ typeStyleConfigTable,clickPop },
    data(){
        return {
            svgConfig,
            dialogKey:'',
            //分类管理
            treeClass:[],
            rankList:[
              {name:"全部",id:'all'},
              {name:"一级",id:1},
              {name:"二级",id:2},
              {name:"三级",id:3},
              {name:"四级",id:4},
              {name:"五级",id:5},
            ],
            styleDict:{},
            popupItem:{},
            column:[
                { name:'图标',key:"plotCode"},
                { name:'颜色',key:"color" },
                { name:'选项',key:"option" },
            ],
            contextMenuList:[
                [
                    { name: "重命名" },
                    { name: "删除" },
                ],
            ],

            //事件墙设置
            pointConfig:{
                pointShow:true,
                pointClass:'全部',
                pointRank:'all',
                pointMaxCount:null,

            },
            popupConfig:{
                popupShow:true,
                popupClass:'全部',
                popupRank:'all',
                popupMaxCount:5,
                popupLapsedTime:null,
                bigPopupLapsedTime:null,
            },
         
            wallAutoScroll:true,
            positionAutoFocus:true,
          

        }
    },
    created(){
        this.ET.on('dialogKeyChange',e=>{  this.dialogKey = e  })
        this.ET.on('eventTopicClassTreeDataChange',e=>{ this.treeClass = e })
        this.ET.on('eventTopicStyleDictChange',e=>{  this.styleDict = e })

        //事件墙设置
        this.ET.on('eventTopicPointConfigChange',e=>{  this.pointConfig = e  })
        this.ET.on('eventTopicPopupConfigChange',e=>{  this.popupConfig = e  })

        this.ET.on('eventTopicWallAutoScrollChange',e=>{ this.wallAutoScroll = e })
        this.ET.on('eventTopicPositionAutoFocusChange',e=>{  this.positionAutoFocus = e })

        
    },
    methods:{
        changePointConfig(val){
            this.ET.changePointConfig(this.pointConfig)
            this.ET.removeEventObj()
            this.ET.showEventObj()
        },
        changePopupConfig(val,noFilter){
            this.ET.changePopupConfig(this.popupConfig)
            if(noFilter)return
            this.ET.closePopup()
            this.ET.showPopup()
            
        },
        changeConfig(val,type){
            switch(type){
                case 'wallAutoScroll':
                    this.ET.changeWallAutoScroll(val);
                    break;
                case 'positionAutoFocus':
                    this.ET.changePositionAutoFocus(val);
                    break;
            }
        },
        clickPopup(e,item,indexs){
            if(indexs.length>1) return
            this.$nextTick(()=>{
                this.popupItem = item
                this.$refs["qetdceStyleConfigTableClickPop"].itemPopClick(e)
            })
        },
        saveStyle(value,props){
            const classItem = props.item
            const columnItem = props.column
            let styleItem = {}
            if(this.styleDict[classItem.id]){
                styleItem = {...this.styleDict[classItem.id],[columnItem.key]:value}
            }else{
                styleItem = {[columnItem.key]:value}
            }
            this.$set(this.styleDict,classItem.id,styleItem)
            this.ET.saveStyle(styleItem,classItem.id)
        },
        saveSubStyleConfig(value,columnKey){
            if(!this.popupItem.id) return;
            let styleItem = {}
            if(this.styleDict[this.popupItem.id]){
                styleItem = {...this.styleDict[this.popupItem.id],[columnKey]:value}
            }else{
                styleItem = {[columnKey]:value}
            }
            this.$set(this.styleDict,this.popupItem.id,styleItem)
            this.ET.saveStyle(styleItem,this.popupItem.id)
        },
        close(){
            this.dialogKey = ""
        },
        addClass(){
            let item = {name:"新分类"}
            this.ET.saveClass(item,"main")

        },
        addSubClass(item){
            item.name = "新子分类"
            this.ET.saveClass(item,"sub")
        },
        itemContextmenu(e,item,index){
            this.$refs.qtContextMenu.itemContextmenu(e, item, index);
        },
        contextMenuItemClick(item, contextMenu,e){
             switch (item.name) {
                case "重命名":
                    this.resetName(e,contextMenu.event.target,contextMenu.item,true)
                    break
                case "删除":
                    if(contextMenu.item.children && contextMenu.item.children.some(item=>item.nodeType!=="add")){
                        this.$message.warning("此节点含有子分类，不能删除！")
                        return
                    }
                    this.ET.deleteClass(contextMenu.item.id)
                    break
            }
        },
        //event 点击事件 dom 重命名项的dom，id重命名项的id，index 重命名项所在树层级index
        resetName(event, dom,item,isShowOldName) {
            const that = this
            event.preventDefault();
            //获取div的文本
            let oldHtml = dom.innerText;
            //创建input输入框并赋予属性值
            dom.childNodes[0].data = ""
            let newInput = document.createElement("input");
            newInput.type = "text";
            isShowOldName ? (newInput.value = oldHtml) : (newInput.value = "");
            newInput.style.fontSize = "16px";
            newInput.style.padding = "5px";
            newInput.style.outline = "none";
            newInput.style.boxSizing = "border-box";
            newInput.style.width = "100%";
            //将input置入div中
            dom.appendChild(newInput);
            newInput.focus();
            document.addEventListener("keydown", keyDownMethod);
            //input失焦事件
            newInput.onblur = function () {
                document.removeEventListener("keydown", keyDownMethod);
                if (newInput.value !== "") {
                    dom.removeChild(newInput)
                    dom.childNodes[0].data = newInput.value
                    item.name=newInput.value
                    that.ET.updateClass(item)
                } else {
                    dom.innerHTML = oldHtml;
                }
            };
            function keyDownMethod(event) {
                if (event.code === "Enter" || event.code === "Escape") {
                    newInput.blur();
                }
            }
        },
        getTreeClass(){
            const copyTreeClass = this.ET.U.jps(this.treeClass)
            let returnList = []
            for(let i=0;i<copyTreeClass.length;i++){
                const item = copyTreeClass[i]
                const pushItem = { name:'添加子分类', pid:item.id, nodeType:'add' }
                if(item.children && item.children.length ){
                    if(!item.children.find(ite=>ite.nodeType==='add'))item.children.push(pushItem)
                }else{
                    item.children = [pushItem]
                }
                returnList[i] = item
            }
            return returnList
        }
    }
}
</script>

<style lang="scss" scoped>
.qtEventTopicDialogWrapper{
    .qtEventTopicDialogDefault{
        position: absolute;
        left: 500px;
        top: 160px;
        .qtEventTopicDialogClassEdit{
            height: 700px;
            padding: 20px 30px 30px 30px;
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            grid-gap: 20px;
           
            .qtEventTopicDialogClassEditBtn{
                height: 30px;
                border: 1px solid #4d4d4d;
                background: #e6e6e6;
                border-radius: 6px;
                cursor: pointer;
                user-select: none;
                display: flex;
                justify-content: center;
                align-items: center;
                width: 140px;
                
            }
        }

        .qtEventTopicDialogWallConfig{
            width: 340px;
            padding: 20px;
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            grid-gap: 14px;
            .qtEventTopicDialogWallConfigContainer{
                box-sizing: border-box;
                padding-left: 30px;
                display: flex;
                flex-direction: column;
                grid-gap: 14px;
            }
            .qtEventTopicDialogWallConfigItem{
                display: flex;
                grid-gap: 14px;
                height: 30px;
                align-items: center;
                justify-content: space-between;
                .qtEventTopicDialogWallConfigLabel{
                    white-space: nowrap;

                }
                .qtEventTopicDialogWallConfigInput{
                    height: 100%;
                    width: 100px;
                }
                .qtEventTopicDialogWallConfigCheckBoxContainer{
                    width: 100px;

                }
            }
        }
    }
    
    .qetdceSubClassConfigRow{
        display: flex;
        grid-gap: 6px;
        align-items: center;
    }
   
    .qetdceSubClassAddItem{
            display: flex;
            justify-content: center;
            align-items: center;
            grid-gap: 6px;
            color:#cdcdcd ;
            cursor: pointer;
            .qetdceSubClassAddItemIcon{
                width: 12px;
                height: 12px;
                border-radius: 50%;
                border: 1px solid #cdcdcd;
                position: relative;
                &::after{
                    content: "+";
                    font-size: 10px;
                    position: absolute;
                    top: -3px;
                    left: 2px;

                }
            }
            .qetdceSubClassAddItemText{
            }

    }
    .qetdceClassText{
        width: 100%;
        font-weight: bold;
    }
}
</style>

<style lang="scss" >
.qtEventTopicDialogClassEditTable{
    flex: 1;
    border-left: 1px solid #a6a6a6 !important;
    .typeStyleConfigTableTopContainer{
        height: 30px !important;
         .typeStyleConfigTableTopLeft{
            width:146px !important;
            border-top:1px solid #a6a6a6 !important;
            border-right:1px solid #a6a6a6 !important;
            border-bottom:1px solid #a6a6a6 !important;
            background: transparent !important;
        }
        .typeStyleConfigTableTopRight{
            border-top:1px solid #a6a6a6 !important;
            background: transparent !important ;
            width: auto !important;
            border-right:1px solid #a6a6a6  !important;
            border-bottom:1px solid #a6a6a6 !important;
            .typeStyleConfigTableTopRightContainer{
                .typeStyleConfigTableTopRightItem{
                    border-right:1px solid #a6a6a6 !important;
                }
            }
        }
    }
    .typeStyleConfigTableBottomContainer{
        .typeStyleConfigTableLeft{
            width: 146px !important;
            .treeItemContent{
                height: 30px !important;
                border-bottom: 1px solid #a6a6a6 !important;
                border-right: 1px solid #a6a6a6 !important;
            }
        }
        .typeStyleConfigTableRight{
            .treeItemContent{
                height: 30px !important;
                border-bottom: 1px solid #a6a6a6 !important;
            .treeItemColumn{
                border-right: 1px solid #a6a6a6 !important;
            }
        }
        }
        .typeStyleConfigTableBottomRightLine{
            background: #a6a6a6 !important;
        }
        .typeStyleConfigTableBottomBottomLine{
            background: #a6a6a6 !important;
        }
    }
    .qtEventTopicDialogClassEditTableContent{
        width: 170px;
       
        .qetdceStyleConfigTableItem{
            width: 100%;
            height: 100%;
            box-sizing: border-box;
            cursor: pointer;
            display: flex;
            justify-content: center;
            align-items: center;
            .qetdceStyleConfigTableColorBox{
                width: 20px;
                height: 20px;
                border: 1px solid #000;

            }
            .qetdceStyleConfigTableIcon{
                width: 20px;
                height: 20px;
            }
        }
    }

}
.qetdceStyleConfigTableClickPop{
    padding: 20px;
        
}




</style>