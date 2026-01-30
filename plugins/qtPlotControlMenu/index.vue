<template>
    <div class="qtPlotControlMenuBox">
        <div class="qtPlotControlMenu">
            <div
                class="qtPlotControlItem" 
                :class="{
                        qtPlotControlItemHightlight: selectHightlightTabs.includes(item.rtti),
                        qtPlotControlItemLine: item.name === 'line',
                        qtPlotControlItemBlueBack:backIndex === index,
                    }" 
                v-for="(item, index) in _qtPlotControlList" :key="index" 
                :title="item.name"
                @click="qtPlotControlItemClick(item,index)"
                @mouseenter="qtPlotControlItemMouseenter(item)"
            >
                <template v-if="item.name !== 'line'">
                    <div class="qtPlotControlItemIconContainer" :class="item.className ? item.className : null">
                        <div class="qtPlotControlItemIcon" v-html="item.icon"></div>
                    </div>
                    <div class="qtPlotControlChildList" v-if="item.childList && item.childList.length" :style="`top : ${isOver ? '-'+ getTop(item.childList)+'px' : 'auto'} `">
                        <div 
                        class="qtPlotControlChildListItem" 
                        v-for="(childItem, childIndex) in item.childList" 
                        :key="childIndex"
                        @click.stop="qtPlotControlChildItemClick(childItem,index)">
                            <div class="qtPlotControlChildListItemLine" v-if="childItem === 'line'"></div>
                            <div v-else class="qtPlotControlChildListItemName">
                                <div class="qtPlotControlChildListItemIcon" v-if="childItem.icon" v-html="childItem.icon"></div>
                                <qtCheckBox  
                                    class="qtPlotControlChildListItemIcon"
                                    v-if="childItem.CheckBoxShow" 
                                    v-model="childItem.check"
                                    @change="painterChange(childItem)"
                                />
                                <span 
                                    :class="{ 
                                        textDisabled: childItem.disable,
                                        textAline:!childItem.icon&&!childItem.CheckBoxShow
                                    }" 
                                    :title="childItem.name"
                                >
                                    {{ childItem.name + " " + (childItem.shortcut ? childItem.shortcut : "") }}
                                </span>
                            </div>
                        </div>
                    </div>
                </template>
            </div>

        </div>
        <div v-show="styleStore" @mouseleave="qtPlotControlItemMouseleave()">
            <qtStyleLibraryMangerList 
                class="qtStyleLibraryMangerList"
                :http="http"
                :baseUrl="baseUrl"
                :TB="TB"
                form="qtPlotControlMenu"
             />
        </div>
    </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import pluginsManager from "@p/js/manager";
import qtStyleLibraryMangerList from './StyleLibraryMangerList.vue'

export default {
    name: "qtPlotControlMenu",
    components: { qtStyleLibraryMangerList,},
    props: {
        qtPlotControlList: {
            type: Array,
            default: () => {
                return ["revoke","painter","boxSelect","styleStore","edit","marshalling","commonPlot","plotLibrary","scenario"];
            },
        },
        isOver:{
            type: Boolean,
            default: () => {
                return false;
            },
        },
        http: { type: Function },
        baseUrl: { type: Object, },
        TB:{ type: Object, }
    },
    data() {
        return {
            painterIcon:true,
            controlMenuConfig: {
                size: { icon: svgConfig.tsbhSize, name: "大小", childList: [
                    { name: "放大", shortcut: "Ctrl++" },
                    { name: "缩小", shortcut: "Ctrl+-" },
                    { name: "统一大小", shortcut: "Ctrl+=" },
                     "line",
                    { name: "等宽" },
                    { name: "等宽对齐" },
                    { name: "等高" },
                    { name: "等高对齐" },
                ]},
                alignment: { icon: svgConfig.tsbhAlign, name: "对齐", childList: [
                    { name: "左对齐"},
                    { name: "右对齐"}, 
                    { name: "顶端对齐"},
                    { name: "底端对齐"},
                    "line",
                    { name: "水平居中"},
                    { name: "垂直居中"},
                    "line",
                    { name: "横向均匀分布"},
                    { name: "纵向均匀分布"},
                ]},
                rotate: { icon: svgConfig.qtToolBarMirror, name: "旋转", childList: [
                    { name: "水平镜像" },
                    { name: "垂直镜像" },
                    "line",
                    { name: "顺时针旋转90°" },
                    { name: "逆时针旋转90°" },
                ]},
                marshalling: { icon: svgConfig.tsbhMarshalling, name: "编组", childList: [
                    { name: "组合编组", shortcut: "Ctrl+g" },
                    { name: "父子编组", shortcut: "Ctrl+p" },
                    { name: "取消编组", shortcut: "Ctrl+u" },
                ]},
                edit: { icon: svgConfig.qtToolBarEdit, name: "编辑", childList: [
                    {  name: "重复  ", shortcut: "Ctrl+d" },
                    {  name: "替换", shortcut: "Ctrl+h" },
                    "line",
                    { name: "复制  ", shortcut: "Ctrl+c" },
                    { name: "粘贴", shortcut: "Ctrl+v" },
                    { name: "复制到...", },
                    { name: "剪切到...", },
                    "line",
                    { name: "删除", shortcut: "Ctrl+del" },
                ]},
                painter: { 
                    icon: svgConfig.tsbhBrush , 
                    name: "格式刷", 
                    rtti:"QTBrushEditInteraction",
                    childList: [
                    { icon: svgConfig.tsbhBrushs, name: "样式格式刷", },
                    { icon: svgConfig.suctions, name: "样式吸管", },
                    "line",
                    { CheckBoxShow:true,check: true, name: "颜色样式", },
                    { CheckBoxShow:true,check: true, name: "文字样式", },
                    { CheckBoxShow:true,check: false, name: "标号大小", },
                    { CheckBoxShow:true,check: false, name: "角度方向", },
                ] },
                revoke: { icon: svgConfig.cancel, name: "撤销重做",childList: [
                    { icon: svgConfig.cancels, name: "撤销", shortcut: "Ctrl+Z" },
                    { icon: svgConfig.redo, name: "重做", shortcut: "Ctrl+Y" },
                ] },
                redo: { icon: svgConfig.redo, name: "重做" },
                styleStore: { icon: svgConfig.styleStore, name: "样式库" },
                adsorption: { icon: svgConfig.qtToolBarAdsorb, name: "吸附" },
                line: { name: "line" },
                commonPlot: { icon: svgConfig.qtToolBarCommonPlot, name: "常用标号" },
                plotLibrary: { icon: svgConfig.qtToolBarPlotLibrary, name: "常规标绘" },
                scenario: { icon:svgConfig.qtToolBarScenario, name: "态势场景" },
                boxSelect: { icon:svgConfig.mapBoxSelectBtnIcon, name: "多选" ,className:'qtBoxSelectBtn' },
            },
            _qtPlotControlList: [],
            selectHightlightTabs: [],
            backIndex:null, //开关开启蓝色背景
            styleStore:false, //样式库显隐控制
            // 格式刷默认配置
            brushItem:{
                color: true,
                label: true,
                scale: false,
                rotation: false
            },
        };
    },
    created() {
        pluginsManager.add(this);
        this.PCM = pluginsManager.addClass({
            CLASS:'plotControlTool'
        })
        this.PCM.MU.interactionAddHandle("started",this.setSelectHightlightTabs);
        // this.PCM.on('messagePopup',({type,msg})=>{
        //     this.$message[type](msg)
        // })
        this._qtPlotControlList = this.qtPlotControlList.map((item) => {
            if (this.controlMenuConfig[item]) {
                return this.controlMenuConfig[item];
            }
        });
        this.PCM.on('checkItem',e=>{ 
            this.backIndex = e 
        })
        this.TB.on('checkItem',e=>{ 
            this.backIndex = e 
        })
    },
    // 在页面销毁的时候记得解除
    beforeDestroy() {
        pluginsManager.remove(this);
        this.PCM.MU.interactionRemoveHandle("started",this.setSelectHightlightTabs);
    },
    methods: {
        getTop(val){
            let itemArrLength = 0
            let lineArrLength = 0
            val.forEach(item => {
                if(item !== 'line'){
                    itemArrLength = itemArrLength + 1
                }else{
                    lineArrLength = lineArrLength + 1
                }
            })
            return itemArrLength*34.5 + lineArrLength*6
        },
        setSelectHightlightTabs() {
            let currentInteractionRtti = this.PCM.IU.getCurrentInteractionRtti()
            if(currentInteractionRtti === 'QTBrushEditInteraction') {
                this.selectHightlightTabs = [currentInteractionRtti]
            }else{
                this.selectHightlightTabs = []
            }
        },
        qtPlotControlItemMouseenter(val){
            switch (val.name) {
                case '样式库':
                    this.styleStore = true
                break;
                default:
                    this.styleStore = false
                    break
            }
        },
        qtPlotControlItemMouseleave(){
            this.styleStore = false
        },
        qtPlotControlItemClick(val,index) {
            switch (val.name) {
                case '浮动画板':
                    this.TB.setFloatingSketchpadKey('',index)
                    break;
                case '样式库':
                    this.styleStore = !this.styleStore
                    break;
                case '常规标绘':
                    this.TB.setFloatingSketchpadKey('qtPlotLibrary',index)
                    break;
                case '态势场景':
                    this.TB.setFloatingSketchpadKey('qtPlotManage',index)
                    break;
                case '多选':
                    this.TB.boxSelect()
                    break
                case '常用标号':
                    this.TB.setFloatingSketchpadKey('commonPlotList',index)
                    break;
                
                
            }
        },
        qtPlotControlChildItemClick(child,index) {
            switch (child.name) {
                case "放大":
                    this.PCM.chaneObjSizeByScale(1.1)
                    break;
                case "缩小":
                    this.PCM.chaneObjSizeByScale(0.9)
                    break;
                case "统一大小":
                    //待实现
                    break;
                case "等大":
                    break;
                case "等宽":
                    this.PCM.equalWidth()
                    break;
                case "等高": 

                    break;
                case "等宽对齐": 

                    break;
                case "等高对齐":

                    break;
                // * l:左对齐|r:右对齐|t:顶端对齐|b:底端对齐|c:水平居中|m:垂直居中
                case "左对齐":
                    window.alignTool.start("l");
                    break;
                case "右对齐":
                    window.alignTool.start("r");
                    break;
                case "顶端对齐":
                    window.alignTool.start("t");
                    break;
                case "底端对齐":
                    window.alignTool.start("b");
                    break;
                case "水平居中":
                    window.alignTool.start("c");
                    break;
                case "垂直居中":
                    window.alignTool.start("m");
                    break;
                case "横向均匀分布": 
                    break;
                case "纵向均匀分布": 
                    break;
                case "水平镜像": 
                    this.PCM.chaneObjMirrorOrRotate('isMirror');
                    break
                case "垂直镜像":
                    this.PCM.chaneObjMirrorOrRotate('isMirrorY');
                    break;
                case "顺时针旋转90°": 
                    this.PCM.chaneObjRotate(90);
                    break;
                case "逆时针旋转90°": 
                    this.PCM.chaneObjRotate(-90);
                    break;
                case "组合编组":
                    this.PCM.combinationGroup()
                    break;
                case "父子编组":
                    this.PCM.fatherSonGroup()
                    break;
                case "取消编组":
                    this.PCM.cancelGroup()
                    break;
                case "重复":
                    this.PCM.doRepeat();
                    break;
                case "替换":
                    this.PCM.doReplace(index)
                    break;
                case "复制到...":
                    this.copyToOrCutTo("copy",index)
                    break;
                case "删除":
                    this.PCM.doDel();
                    break;
                case "剪切到...":
                    this.copyToOrCutTo("cut",index)
                    break;
                case "粘贴":
                    this.PCM.doPaste();
                    break;
                case "复制":
                    this.PCM.doCopy();
                    break;
                case '态势演播':
                    this.TB.setFloatingSketchpadKey('qtPlotAnimationEditPlay',index)
                    break;
                case "撤销":
                    this.PCM.undo();
                    break;
                case "重做":
                    this.PCM.redo();
                    break;
                case "样式格式刷":
                    this.controlMenuConfig.painter.icon = svgConfig.tsbhBrush
                    if (this.selectHightlightTabs.includes("QTBrushEditInteraction")) {
                        //取消格式刷模式
                        this.PCM.endBrush();
                    } else {
                        //开启格式刷模式
                        this.PCM.startBrush(index, this.brushItem);
                    }
                    break;
                case "样式吸管":
                    //功能待实现
                    this.controlMenuConfig.painter.icon = svgConfig.suction
                    break;
            }
        },
        //格式刷下的颜色样式等子列表状态改变  功能待实现
        painterChange(item){
           if(item.name === '文字样式'){
            this.brushItem.label = item.check
           }
           if(item.name === '颜色样式'){
            this.brushItem.color = item.check;
           }
           if(item.name === '标号大小'){
            this.brushItem.scale = item.check;
           }
           if(item.name === '角度方向'){
            this.brushItem.rotation = item.check;
           }
        },
        copyToOrCutTo(type,index){
          let list = this.TB.METHODPASSAGE("plotControlTool:MSE","_getAllSelectObjs")
          if(!list.length) {
            this.$message.warning("请先选中标号");
            return
          }
          let treeNodeSelectIds = this.TB.DATAPASSAGE("plotManage","treeNodeSelectIds").sort()
          let ids = list.map(it=>it.id).sort();
          if(JSON.stringify(treeNodeSelectIds) !== JSON.stringify(ids)){
            this.TB.METHODPASSAGE("plotManage","changeTreeNodeSelectIds",ids)
          }
          this.TB.setFloatingSketchpadKey('showTreeData_' + type ,index)
        }


        // openDialog () {
        //     this.$refs.qtStyleLibraryDialog1.openDialog();
        // },
        // editDialog (param) {
        //     this.$refs.qtStyleLibraryDialog1.openDialog(param);
        // },
    },
};
</script>

<style lang="scss" scoped>
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }
    .qtPlotControlMenu {
        display: flex;
        .qtPlotControlItem {
            cursor: pointer;
            user-select: none;
            position: relative;
            border: 1px solid transparent;
            box-sizing: content-box;
            padding: 2px 1px;

            &:hover .qtPlotControlChildList {
                display: block;
            }

            &:hover .qtPlotControlItemTitle {
                display: block;
            }

            &:hover {
                border: 1px solid #0d5da4;
                background: #ffffcc;
            }

            .qtPlotControlItemIconContainer {
                width: 100%;
                padding: 0 6px;
                position: relative;

                .qtPlotControlItemTitleAllow {
                    position: absolute;
                    right: 0;
                    bottom: 2px;
                }
            }

            .qtPlotControlItemTitle {
                width: 100%;
                font-size: 10px;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                text-align: center;
                display: none;
            }

            .qtPlotControlChildList {
                width: 120px;
                left: -1px;
                position: absolute;
                background: #fff;
                z-index: 6;
                border: 1px solid #0d5da4;
                display: none;

                .qtPlotControlChildListItem {
                    padding: 4px 0;

                    .qtPlotControlChildListItemLine {
                        border-bottom: 1px solid #ccc;
                        margin-left: 4px;
                        margin-right: 4px;
                    }

                    .qtPlotControlChildListItemName {
                        display: flex;
                        justify-content: center;
                        width: 100%;
                        .qtPlotControlChildListItemIcon {
                            width: 22px;
                            margin: 4px 0 0 5px;
                        }

                        .textDisabled {
                            color: #cccccc;
                        }
                        .textAline{
                            margin-left: 15px;
                        }

                        span {
                            flex: 1;
                            font-size: 10px;
                            margin-top: 4px;
                        }
                    }

                    .qtPlotControlChildListItemName:hover {
                        background: #d9d9d9;
                    }
                }
            }
        }

        .qtPlotControlItemLine {
            border-left: 1px solid #b0b0b0;
            width: 1px;
            margin: 0 4px;
        }
        .qtPlotControlItemBlueBack{
            background: #d0eefe;
        }

        .qtPlotControlItemHightlight {
            .qtPlotControlItemTitle {
                display: block;
            }

            border: 1px solid #0d5da4;
        }
    }
    .qtStyleLibraryMangerList{
        position: absolute;
        top: 51px;
        left: 50px;
        height: 500px;
        width: 80%;
        background:rgb(243, 243, 243) ;
        z-index: 101;
    }
</style>