<template>
    <div class="qtPlotManageWrapper">
        <qtScenarioManageDialog class="qtScenarioManageDialog" ref="qtScenarioManageDialog" :http="http" :baseUrl="baseUrl" :scenesInfo="scenesInfo" :PM="PM" />
        <qtPlotManageDialog ref="qtPlotManageDialog" :http="http" :baseUrl="baseUrl" :scenesInfo="scenesInfo" :PM="PM" :MST="MST"/>
        <qtLayerOrderDialog ref='qtLayerOrderDialog' :http='http' :baseUrl='baseUrl' :PM='PM'/>
        <!-- 协同/共享 -->
        <div v-if="dialogFlag === 'synergiaLayer' || dialogFlag === 'shareLayer' ">
            <qtBhShare ref="qtBhShare" :headerText="dialogFlag==='synergiaLayer'?'协同':'共享'" :checkType="dialogFlag==='synergiaLayer'?2:1" :checkMapId="checkMapId" :checkInfo="checkInfo" :checkedList="checkedList" :treeData="treeMap" :http="http" :baseUrl="baseUrl"/>
        </div>
        
        <!-- 场景名称 -->
        <div class="qtPlotManageScenesName" v-if="form!=='qtBarWrapper'">
            <div class="qtPlotManageScenesNameText" ref="qtPlotManageScenesNameText" :title="scenesInfo.name" @dblclick.prevent='treeRightMenuItemClick($event)' @contextmenu.prevent="itemContextmenu($event,scenesInfo.name)">
              {{ scenesInfo.name }}
            </div>
            <div class="qtpmBtnsContainer">
              <div class="qtpmBtns">
                <div v-for="(item,index) in qtpmBtns" :key="index" class="qtpmBtnsItem" @click="qtpmBtnsItemClick($event,item,index)" :title="item.label" v-html="item.icon">
                </div>
              </div>
            </div>
        </div>

        <span class="actionHeader" v-if="form!=='qtBarWrapper'" >态势场景编辑 <i v-html="svgConfig.qtActionPlanSeparationPanel"></i></span>

        <div class="qtPlotManageScenesOrg" @click="openOrgDialog"> 态势组织 </div>
        <!-- 工具栏打开态势场景时候展示title -->
        <div class="qtPlotManageTitle" v-if="form=='qtBarWrapper'">态势场景</div>
        <!-- 搜索 -->
        <div class="qtPlotManageSearchTopWrapper">
            <div class="qtpmBtnsItem" v-html="svgConfig.qtMapStyleSave" title="保存地图样式" @click="saveAllMapStyle"></div>
            <div class="qtPlotManageSearchInputWrapper">
                <qtTextInput class="qtPlotManageSearchInput" v-model="searchText" placeholder="请输入关键字" />
                <div class="qtPlotManageSearchInputBtn2" v-show="copySearchText" v-html="svgConfig.qtsearchClearIcon" @click="plotSearchClearBtnClick"></div>
                <div class="qtSelectBtn" v-show="copySearchText" style="transform: rotate(-135deg);" @click="plotSearchDownBtnClick"></div>
                <div class="qtSelectBtn1" v-show="copySearchText" style="transform: rotate(45deg);" @click="plotSearchUpBtnClick"></div>
                <div class="qtBorder" v-show="copySearchText"></div>
                <div class="qtBorder1" v-show="copySearchText"></div>
                <div class="qtPlotManageSearchInputBtn" v-html="svgConfig.qtPlotLibrarySearch" @click="plotSearchInputBtnClick()"></div>
            </div>
            <div class="qtpmBtnsItem" v-html="svgConfig.qtLayerActiveTo" title="定位" @click="positionTo"></div>
            <div class="qtpmBtnsItem" @click="showLayerDialog"><div class="qtLayerOrderIcon" v-html="svgConfig.qtLayerOrderIcon" title="图层顺序"></div></div>
        </div>
       
        <!-- 功能暂未实现，先注释勿删 -->
        <!-- <div class="qtpmTypeSelectContainer">
            <div class="qtpmTypeSelectTitle">
                标绘图类型
            </div>
            <qtSelect class="qtpmTypeSelect" v-model="qtpmType" :selectList="qtpmTypeSelectList" />
        </div> -->

        <div class="qtpmPlotTreeContainer">
            <div class="qtpmPlotTreeContainerScroll" ref="qtpmPlotTreeContainerScroll" @scroll="treeScroll">
                <div class="qtpmPlotTreeContent">
                    <qtPlotManageTree ref="qtPlotManageTree"
                        :http="http"
                        :baseUrl="baseUrl"
                        :scenesInfo="scenesInfo"
                        :PM="PM"
                        :searchText="copySearchText"
                        :highlightIndex="highlightIndex"
                    />
                </div>
            </div>
        </div>
        <div class="actionHeader" v-if="form!=='qtBarWrapper'">态势演播</div>
        <animationPlay class="qtPlotAnimationEditPlayFlooterContainer" v-if="form!=='qtBarWrapper'" :A="A" :isDisableSelectPlay="true" />

        <div
          class="treeRightMenu"
          v-show="isShowTreeRightMenu"
          :style="`top:${treeRightMenu.top}px;left:${treeRightMenu.left}px;`"
        >
          <div
            v-for="(item, index) in treeRightMenuList[treeRightMenu.listIndex]"
            :key="index"
            @mousedown="treeRightMenuItemClick($event,item)"
            :class="`treeRightMenuRow${item.type || ''}`"
            :style="{ color: item.disabled ? '#ccc' : '#000000' }"
          >
            <span v-html="item.icon" class="btnImg"></span>
            {{ item.name || "" }}
          </div>
        </div>
        <!-- 隐藏input用于实现失焦 -->
        <input
          class="treeRightMenuHideInput"
          ref="treeRightMenuHideInput"
          @blur="closeMenu"
          @focus="openMenu"
          type="text"
        />
    </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import qtPlotManageTree from './qtPlotManageTree.vue'
import qtScenarioManageDialog from './qtScenarioManageDialog.vue'
import qtPlotManageDialog from './qtPlotManageDialog.vue'
import { findPlotTreeDataItem } from '@p/utils'
import pluginsManager from '@p/js/manager'
import qtBhShare from  "@p/qtBhShare"
import {nodeAdmin, nodeMyPlotGroupId} from '@p/http/qtPlotMapManagement'
import animationPlay from '@pd/animation/qtPlotAnimationEditPlay/components/animationPlay.vue'
import { addScenarioSave } from "@p/http/qtPlotManage.js";
import qtLayerOrderDialog from './qtLayerOrderDialog.vue'

export default {
    name:'qtPlotManage',
    components:{ qtPlotManageTree, qtScenarioManageDialog, qtPlotManageDialog, qtBhShare, animationPlay,qtLayerOrderDialog},
    props:['http', 'baseUrl','form',"nodeNames"],
    data(){
        return{
            svgConfig,
            qtpmType:'我的标绘图',
            addMapSdkEventFlag:[],
            scenesInfo:{},
            qtpmBtns:[
                { label:'新建', value:'创建' , icon:svgConfig.qtSceneAddIcon },
                { label:'打开', value:'打开' , icon:svgConfig.qtSceneOpenIcon },
                { label:'另存', value:'另存' , icon:svgConfig.qtSceneSaveIcon },
            ],
            qtpmTypeSelectList:[
                { label:'我的标绘图', value:'我的标绘图'}
            ],
            qtPlotManageEventType:{},
             //用于协同共享
            checkMapId:"",
            treeMap:[],
            dialogFlag:"",
            treeRightMenu: { top: 100, left: 100, index: [], listIndex: 0 },
            treeRightMenuList: [
              [
                { name: "修改场景名称" },
              ]
            ],
          isShowTreeRightMenu: false,
          activeName:'',
          activeTreeList:[],
          treeNodeList:[],
          moveNodeNum:0,
          //搜索内容
          searchText:'',
          copySearchText:'',
          //搜索高亮节点index
          highlightIndex:[],
          checkInfo:{
            name:"plot",
            type:"share"
          },
          checkedList:[],
        }
    },
    created(){
        pluginsManager.add(this)
        this.MST = pluginsManager.addClass({ 
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'monitoringSituation'
        })
        this.PM = pluginsManager.addClass({ 
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'plotManage'
        })
        this.PM.on('scenesInfoChange',e=>{ this.scenesInfo = e })
        this.PM.on('activateThematicMapIdChange',e=>{
            const activeNode = this.PM.PMT.treeDataMap[e]
            if(activeNode){
                this.activeName = activeNode.name
                // this.PM.MS.setDrawPlotZoom(activeNode.baseZoom)
            }
            
        })
        this.PM.on('searchHighlightIndexChange',highlightIndex=>{
            this.highlightIndex = highlightIndex;
        })
        this.A = pluginsManager.addClass({ 
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'animationEditPlay'
        })
        // 标绘过程中获取标绘对象
        this.PM.on("qtPlotManageEvent", (e) => {
            console.log(e, "正在标绘中的");
            this.$emit("qtPlotManageEvent", e);
        });
    },
    beforeDestroy(){
        pluginsManager.remove(this)
    },
    methods:{
        saveAllMapStyle(){
            this.PM.saveAllMapStyle()
        },
        showLayerDialog(){
            this.$refs.qtLayerOrderDialog.init()
        },
        treeScroll(e){
            const scrollDom = this.$refs.qtpmPlotTreeContainerScroll
            const percentage = ( scrollDom.scrollTop / ( scrollDom.scrollHeight - scrollDom.clientHeight ))
            this.$refs.qtPlotManageTree.treeScroll(percentage)
        },
        scenesAddPlotTree1(list){
            this.$refs.qtPlotManageTree.scenesAddPlotTree(list)
        },  
        qtpmBtnsItemClick(event,item,index){
            if(item.value === '创建'){
                this.$refs.qtScenarioManageDialog.showAddScenarioFlag()
            }
            else if(item.value === '打开'){
                this.$refs.qtScenarioManageDialog.showManageScenarioFlag()
            }
        },
        setZoomInfoDialog(event,info){
            this.$refs.qtPlotManageDialog.setZoomInfoDialog(event,info)
        },
        openOrgDialog(){
            this.$refs.qtPlotManageDialog.openOrgDialog()
        },
        // 新建图层组
        qtpmNewGroupClick(event,indexs){
            if(indexs.length){
                findPlotTreeDataItem(this.PM.treeData,indexs,0,(findItem,findIndex)=>{
                    this.$refs.qtPlotManageDialog.showAddLayerFlag(event,findItem,findIndex)
                })
            }else{
                console.warn('未选中任何专题图')
            }
        },
         //标绘图的协同或共享
        async showSynergiaOrShareLayerDialog(type,mapId){
            this.dialogFlag = type;
            if(type=='synergiaLayer')
            this.checkInfo.type = "synergiaLayer"
            else this.checkInfo.type = "share"
            this.checkMapId=mapId  //选中标绘图id
            if (this.checkInfo.type == "synergiaLayer") {
                // 协同：传当前登录用户 id
                await this.PM.JU.initCompleted()
                const res = await nodeMyPlotGroupId(this.http, this.PM.JU.userInfo.userId)
                // res.data 是 axios 包装的服务器返回体，数组在 res.data.data
                this.treeMap = (res.data.data || []).map(item => ({
                    userId: item.plotGroupId,
                    nickName: item.plotGroupName,
                }))
            } else {
                // 共享
                nodeAdmin(this.http).then(res=>{
                    this.treeMap = res.data.rows
                })
            }
            if (this.checkInfo.type == "synergiaLayer") {
                this.PM.H.getCollaborationedUserIds(this.checkMapId).then((res) => {
                        this.checkedList = res.data.result;
                    });
            }
            else {
                this.PM.H.getSharedUserIds(this.checkMapId).then((res) => {
                    this.checkedList = res.data.result;
                });
            }
            this.$nextTick(()=>{
                this.$refs.qtBhShare.open()
            })
        },
        // 场景名称右键
        itemContextmenu(e,item){
          this.treeRightMenu.item = item;
          this.treeRightMenu.top = e.clientY;
          this.treeRightMenu.left = e.clientX;
          this.$refs.treeRightMenuHideInput.focus();
        },
        closeMenu() {
          this.isShowTreeRightMenu = false;
        },
        openMenu() {
          this.isShowTreeRightMenu = true;
        },
        treeRightMenuItemClick(event,item){
          let dom = this.$refs.qtPlotManageScenesNameText
          this.resetName(event,dom,true)
        },
        //event 点击事件 dom 重命名项的dom，id重命名项的id，index 重命名项所在树层级index
        resetName(event, dom, isShowOldName) {
          event.preventDefault();
          if(dom.childNodes.length !==1) return
          let that = this;
          //获取div的文本
          let oldHtml = dom.innerText;
          //创建input输入框并赋予属性值
          dom.childNodes[0].data = "";
          let newInput = document.createElement("input");
          newInput.type = "text";
          isShowOldName ? (newInput.value = oldHtml) : (newInput.value = "");
          newInput.style.fontSize = "16px";
          newInput.style.padding = "3px";
          newInput.style.outline = "none";
          newInput.style.boxSizing = "border-box";
          newInput.style.width = "calc(100% + 15px)";
          newInput.style.height = "34px";
          newInput.style.borderRadius = "5px";
          newInput.style.marginLeft = "-7px";
          newInput.style.marginTop = "-7px";
          //将input置入div中
          dom.appendChild(newInput);
          newInput.focus();
          let flag = false;
          document.addEventListener("keydown", keyDownMethod);
          //input失焦事件
          newInput.onblur = function () {
            document.removeEventListener("keydown", keyDownMethod);
            if (newInput.value !== "") {
              dom.removeChild(newInput)
              dom.childNodes[0].data = newInput.value
              addScenarioSave(that.http, that.baseUrl, {"id": that.scenesInfo.id,"name": newInput.value}).then((res) => {
                if (res.data.code === 200) {
                  that.$message.success("修改成功!");
                }else{
                  that.$message.warning("修改失败!");
                }
              })
              // nodeUpsert(that.http, that.baseUrl, {
              //   id: id,
              //   name: newInput.value,
              // }).then((res) => {
              //   if (!treeItem) treeItem = that.treeData[index];
              //   treeItem.name = newInput.value;
              //   if (qtPluginsManager.plots[treeItem.id])
              //     qtPluginsManager.plots[treeItem.id]._options.attributes.plotName =
              //       newInput.value;
              // });
            } else {
              dom.innerHTML = oldHtml;
            }
          };
          function keyDownMethod(event) {
            if (event.code === "Enter") {
              flag = true;
              newInput.blur();
            } else if (event.code === "Escape") {
              newInput.blur();
            }
          }
        },
        // 激活图层定位
        positionTo(){
            if(this.PM.activateThematicMapId){
                // 展开当前定位树
                this.getActiveTree(this.PM.treeData,this.PM.activateThematicMapId)
                // 将当前激活图层节点定位到视角范围
                let positionToActive = setInterval(() => {
                    if(document.getElementById(this.PM.activateThematicMapId)){
                        document.getElementById(this.PM.activateThematicMapId).scrollIntoView()
                        clearTimeout(positionToActive)
                    }
                }, 200);
            }else{
                this.$message.warning("请先激活图层！")
            }
        },
        // 场景树查询当前激活图层，打开当前激活图所在树结构
        getActiveTree(list,activeID){
            if(list && list.length > 0){
                list.forEach(item => {
                    if(item.id === activeID){
                        // 打开当前折叠树
                        if(!this.PM.controls.expandIds.includes(item.id)){
                            this.PM.changeExpandIds(item.id,true)
                        }
                        if(item.pid){
                            this.getActiveTree(this.PM.treeData,item.pid)
                        }
                    }else{
                        this.getActiveTree(item.children,activeID)
                    }
                })
            }
        },
        //场景树查询
        plotSearchInputBtnClick(){
            this.copySearchText = this.searchText;
            this.PM.getHighlightIndexs(this.searchText)
        },
        // 场景树关键字清除
        plotSearchClearBtnClick(){
            this.copySearchText = ""
            this.searchText = ""
            this.PM.getHighlightIndexs(this.searchText)
        },
        // 关键字查询上一项
        plotSearchUpBtnClick(){
            this.PM.preHighlightIndex()
        },
        // 关键字查询下一项
        plotSearchDownBtnClick(){
            this.PM.nextHighlightIndex()
        },
        
    },
}
</script>

<style lang="scss" scoped>
.qtPlotManageWrapper{
    width: 100%;
    height: 100%;
    background: #f3f3f3;
    display: flex;
    flex-direction: column;

    .qtPlotManageScenesName{
        width: 100%;
        height: 30px;
        display: flex;
        align-items: center;
        margin-top: 0px;
        margin-bottom: 10px;
        .qtPlotManageScenesNameText{
            width: 70%;
            height: 100%;
            border: 1px solid #878383;
            padding-left: 6px;
            border-radius: 6px;
            margin-left: 20px;
            box-sizing: border-box;
            line-height: 30px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .qtpmBtnsContainer{
            display: flex;
            align-items: center;
            margin-bottom: 4px;
            margin-left: 10px;
            .qtpmBtns{
                display: flex;
                flex: 1;
                height: 100%;
                .qtpmBtnsItem{
                    flex: 1;
                    background: #e6e6e6;
                    border: 1px solid #737373;
                    border-radius: 6px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    cursor: pointer;
                    user-select: none;
                    margin-right: 10px;
                    width: 30px;
                    height: 30px;
                }
            }
      }
    }
    .qtPlotManageScenesOrg{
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
        margin: 6px 0 6px 20px;
    }

    .actionHeader {
        color: #3074b0;
        font-weight: bold;
        display: flex;
        align-items: center;
        i{
            width: 18px;
            height: 18px;
            display: inline-block;
            margin-left: 10px;
            cursor: pointer;
            user-select: none;
        }
    }

    .qtPlotManageSearchTopWrapper{
        height: 30px;
        width: calc(100% - 20px);
        display: flex;
        align-items: center;
        grid-gap: 8px;
        margin: 0 0 0 20px;
        .qtPlotManageScenesNameText{
            width: 92%;
            height: 30px;
            border: 1px solid #878383;
            padding-left: 6px;
            border-radius: 6px;
            margin-left: 2px;
            box-sizing: border-box;
            line-height: 30px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        
        .qtpmBtnsItem{
            background: #e6e6e6;
            border: 1px solid #737373;
            border-radius: 6px;
            display: flex;
            justify-content: center;
            align-items: center;
            cursor: pointer;
            user-select: none;
            width: 30px;
            height: 30px;
            div{
                width: 20px;
                height: 20px;
            }
          
        }
        
        
        
    }
    .qtPlotManageTitle{
        margin-bottom: 10px;
        font-weight: 600;
    }

    .qtPlotManageSearchInputWrapper{
        flex: 1;
        height: 30px;
        display: flex;
        position: relative;
        border: 1px solid #8e8e8e;
        background: #fff;
        border-radius: 6px;
        .qtPlotManageSearchInput{
            height: 100%;
            text-overflow: ellipsis;
            overflow: hidden;
            white-space: nowrap;
            width: calc(100% - 95px);
            ::v-deep .qtTextInputContent{
              border: none !important;
            }
        }
        .qtPlotManageSearchInputBtn,.qtPlotManageSearchInputBtn2{
            position: absolute;
            right: 10px;
            top: 50%;
            width: 18px;
            height: 18px;
            transform: translateY(-50%);
            cursor: pointer;
            user-select: none;
        }
        .qtPlotManageSearchInputBtn2{
            right: 35px;
        }
        .qtSelectBtn{
          position: absolute;
          right: 60px;
          top: 35%;
          width: 6px;
          height: 6px;
          cursor: pointer;
          user-select: none;
          box-sizing: unset;
          border-top: 1px solid #000;
          border-left: 1px solid #000;
          cursor: pointer;
          -webkit-user-select: none;
          -moz-user-select: none;
          user-select: none;
        }
        .qtSelectBtn1{
          position: absolute;
          right: 80px;
          top: 50%;
          width: 6px;
          height: 6px;
          cursor: pointer;
          user-select: none;
          box-sizing: unset;
          border-top: 1px solid #000;
          border-left: 1px solid #000;
          cursor: pointer;
          -webkit-user-select: none;
          -moz-user-select: none;
          user-select: none;
        }
        .qtBorder{
          position: absolute;
          right: 33px;
          top: 5px;
          height: 20px;
          border-right: 1px solid #ccc;
        }
        .qtBorder1{
          position: absolute;
          right: 94px;
          top: 5px;
          height: 20px;
          border-right: 1px solid #ccc;
        }
    }

    .qtpmTypeSelectContainer{
        width: 100%;
        height: 30px;
        display: flex;
        margin-top: 16px;
        align-items: center;
        margin-left: 20px;
        .qtpmTypeSelect{
            margin-left: 20px;
            flex: 1;
            height: 100%;
        }
    }

    .qtpmPlotTreeContainer{
        margin: 10px 0 6px 20px;
        flex: 1;
        border: 1px solid #737373;
        background: #fff;
        .qtpmPlotTreeContainerScroll{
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
                &:hover {
                    background: #aaa;
                }
            }
            .qtpmPlotTreeContent{
                height: 0;
            }
            &:hover{
                &::-webkit-scrollbar:hover {
                    width: 10px;
                    transition: all 1s;
                }
            }
        }
    }
    .qtPlotAnimationEditPlayFlooterContainer{
        padding: 10px 10px 0 20px;
    }

    .qtpmFooter{
        width: 100%;
        display: flex;
        margin-top: 10px;
        justify-content: space-between;
        .qtpmNewGroup{
            background: #e6e6e6;
            border: 1px solid #737373;
            padding: 0 10px;
            display: flex;
            align-items: center;
            cursor: pointer;
            user-select: none;
            .qtpmNewGroupIcon{
                width: 16px;
                height: 16px;
                margin-right: 4px;
            }
        }
        .qtpmFooterBtns{
            display: flex;
            .qtpmFooterBtnsItem{
                width: 24px;
                height: 24px;
                background: #e6e6e6;
                margin-left: 6px;
                border:1px solid #000000;
                background: #e6e6e6;
                padding: 2px;
                box-sizing: border-box;
                cursor: pointer;
                user-select: none;
            }
        }
    }

    .qtScenarioManageDialog{
        position: absolute;
        top: 10px;
        left: 420px;
    }
    .treeRightMenu {
      position: fixed;
      background: #fff;
      border: solid 1px #7f7f7f;
      padding: 10px;
      z-index: 11;
      display: flex;
      flex-direction: column;
      grid-gap: 10px;
      .treeRightMenuRow {
        display: flex;
        cursor: pointer;
        user-select: none;
        &:hover {
          background: #ffe699;
        }
      }
      .treeRightMenuRowDashline {
        height: 1px;
        border-bottom: 1px solid #d9d9d9;
      }
    }
    .treeRightMenuHideInput {
      position: fixed;
      width: 0px;
      height: 0px;
      overflow: hidden;
      max-width: 0px;
      max-height: 0px;
      border: 0;
      left: -100%;
      top: -100%;
    }
}
</style>