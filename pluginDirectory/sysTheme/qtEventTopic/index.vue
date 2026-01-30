<template>
    <div class="qtEventTopicWrapper">
        <div class="qtEventTopicHeader" > 
            <div class="qtEventTopicTitle" @click="test">事件专题</div>
            <div class="qtEventTopicHeaderRow">
                <div class="qtEventTopicHeaderItem">
                    <div class="qtEventTopicHeaderItemLabel">数据</div>
                    <qtSelect class="qtEventTopicHeaderItemSelect" v-model="classRootId" :selectList="ET.classRootTreeData" @selectChange="changeClassRootItem" :defaultProps="defaultProps"/>
                </div>
                <div class="qtEventTopicIconBtn"  @click="openDialog('eventConfig')">显示设置</div>
            </div>
            <div class="qtEventTopicHeaderRow">
                <div class="qtEventTopicHeaderItem">
                    <div class="qtEventTopicHeaderItemLabel">分类</div>
                    <qtSelect class="qtEventTopicHeaderItemSelect" v-model="currentClassId" :selectList="treeClass" @selectChange="changeCurrentClassItem" :defaultProps="defaultProps"/>
                </div>
                <div class="qtEventTopicIconBtn" @click="changePanelShow">事件墙</div>
            </div>
        </div>
        <div class="qtEventTopicContainer">
            <qtEventTopicList class="qtEventTopicList" ref='qtEventTopicList' :ET="ET" :currentClassItem="currentClassItem" />
        </div>
        <div class="qtEventTopicFooter">
            <div class="qtEventTopicBtn" @click="openDialog('classEdit')" > 分类管理 </div>
            <div class="qtEventTopicBtn" v-if="isCustom" @click="openEventDialog" > 新建事件 </div>
        </div>
    </div>
</template>

<script>
import qtEventTopicList from './qtEventTopicList.vue'
import pluginsManager from '@p/js/manager'
import svgConfig from '@p/svgConfig'

export default {
    name:'qtEventTopic',
    components:{ qtEventTopicList },
    data(){
        return {
            svgConfig,
            treeClass:[],
            currentClassId:null,
            currentClassItem:{},
            classRootId:null,
            classRootItem:{},
            defaultProps: { label: "name",  value: "id", },
            panelShow:false,
            isCustom:false,
        }
    },
    watch:{
        currentClassItem(val){
            if(val && this.ET.isCustom(val)){
                this.isCustom = true
                this.ET.refreshCustomEvents(val.id)
            }else{
                this.isCustom = false
                this.$nextTick(()=>{
                    this.ET.emit("eventTopicEventDataListChange")
                })
            }
        }
    },
    created(){
        // 初始化事件专题类
        // 获取所有分类数据，取事件数据的子节点作为分类

        // 新增、编辑事件先不做
        // 事件管理先不做

        // 态势组织按钮直接取整颗聚合分类树（先固定取两级，后面再改）
        // 后续刘航把bindSource也添加到表里面，这样就解决了绑定时没有bindSource的问题
        this.ET = pluginsManager.addClass({ CLASS:'eventTopic' })
        this.ET.on('eventTopicClassTreeDataChange',e=>{ 
            const defType= {
                "name": "战略事件脉络",
                "id": this.ET.U.uuid(),
                custom:false
            }
            this.treeClass = [defType,...e];
            if(!this.currentClassItem.id || !this.treeClass.find(item=>item.id===this.currentClassItem.id)){
                this.currentClassItem = this.treeClass[0]?this.treeClass[0]:{};
                this.currentClassId = this.currentClassItem.id; 
            }
        })
        this.ET.on('eventTopicClassRootItemChange',e=>{ 
            this.classRootItem = e;
            this.classRootId = e.id;
        })
        this.ET.on('eventTopicPanelShowChange',e=>{  this.panelShow = e })
    },

    methods:{
        test(){
            this.ET.testAnimationData()
        },
        openDialog(type){
            this.ET.openDialog(type)
        },
        changeClassRootItem(val){
            let item = this.ET.classRootTreeData.find(item=>item.id===val)
            if(item)this.ET.changeClassRootItem(item)
        },
        changeCurrentClassItem(val){
            let classItem = this.treeClass.find(item=>item.id===val)
            this.currentClassItem = classItem;
            this.currentClassId = val;
        },
        changePanelShow(){
            this.panelShow = !this.panelShow;
            this.ET.changePanelShow(this.panelShow);
        },
        openEventDialog(){
            this.ET.changeEventItem(null)
            this.openDialog('eventEdit')
        },

        getSnapShoot(){
          /**
           * return : {
           * treeNodeShowIds  : []   标绘显示的ids
           * screenChartItems : []  echat图表显示信息
           * center ,  视图视觉中心
           * currentZoom , 视图缩放等级
           * smallPopupObjList, 小标牌列表
           * bigPopupObj 大标牌对象
           * }
           * */ 
           return this.ET.getSnapShoot();
       
        },
        loadSnapShoot(data){
          /**
           * data : {
           * treeNodeShowIds  : []  标绘显示的ids     必传
           * screenChartItems : []  echat图表显示信息 必传
           * center ,               视图视觉中心      必传
           * currentZoom ,          视图缩放等级      必传
           * smallPopupObjList,     小标牌列表        必传
           * bigPopupObj            大标牌对象        必传
           * }
           * */ 
          this.ET.loadSnapShoot(data);
        },
        clearFlashMapData(data){
           /**
           * data : {
           * treeNodeShowIds  : []  标绘显示的ids     必传
           * screenChartItems : []  echat图表显示信息 必传
           * center ,               视图视觉中心      必传
           * currentZoom ,          视图缩放等级      必传
           * smallPopupObjList,     小标牌列表        必传
           * bigPopupObj            大标牌对象        必传
           * }
           * */ 
           this.ET.clearFlashMapData(data);
        }
    }
}
</script>


<style lang="scss">
.js-label-popup{
    z-index: 2;
   width: 420px;
   z-index: 1;
  .js-label-popup-main{
    // box-shadow:0px 0px 4px 1px #8e8e8e;
    .js-label-popup-title{
        display: flex;
        justify-content: space-between;
        line-height: 40px;
        background: #fff;    
        font-size: 20px;
        color: #000;
        font-family: 'FZDH',sans-serif;
        // box-shadow: 0px 1px 4px 0px #8e8e8e;
        box-shadow:0px 0px 4px 1px #8e8e8e;
        z-index: 1;
        position: relative;
      .js-label-popup-title-container{
        flex: 1;
        display: flex;
        padding-left: 10px;
        .js-label-popup-img{
          width:30px;
          height:20px;
          margin-top: 10px;
          margin-left: 10px;
        }
        .js-label-popup-title-text{
          max-width: 300px;
          margin-left:10px;
          font-size: 20px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }
      .js-label-popup-title-title-btn {
        display: flex;
        grid-gap: 6px;
        padding-right: 10px;

        i{
          font-size: 22px;
          color: #A6A6A6;
          display: flex;
          align-items: center;
        }
      }
    }
    .js-label-popup-detail{
      display: none;
      box-shadow: 0px 1px 4px 1px #8e8e8e;
      background-color: #F4F5F6;
      padding: 16px;
      font-family: 'FZDH',sans-serif;
      color: #7f7f7f;
      font-size: 19px;
      text-indent: 38px;
      line-height: 24px;
      max-height: 192px;
      overflow-y: auto;
      position: absolute;
      top: 100%;
      width: 100%;
      box-sizing: border-box;
    }
  
  }
}
.js-label-popup-big{
    position: fixed;
    top: 10px;
    left: 50%;
    transform: translate(-50%, 10px);
    width: 1100px;
    z-index: 1502;
    .js-label-popup-main{
        position: relative;
        .js-label-popup-title{
            border: 1px solid #aaa;
            background: #d24b48;
            border-radius: 6px 6px 0 0;
            display: flex;
            height: 64px;
            color: #ffffff;
            position: relative;
            font-family: 'FZDH',sans-serif;
            .js-label-popup-title-container{
                flex: 1;
                display: flex;
                align-items: center;
                justify-content: start;
                padding-left: 10px;
                .js-label-popup-title-text{
                    margin-left:10px;
                    font-size: 42px;
                    width: 554px;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    line-height: 66px;
                    height: 100%;

                }
            }
            .js-label-popup-title-container > :first-child{
                border: 1px solid #fff;
                svg{
                    height: 100%;
                    width: 100%;
                }
            }
            .js-label-popup-title-title-btn {
                display: flex;
                padding-top: 10px;
                padding-right: 10px;
                i{
                    margin-left: 12px;
                    font-size: 22px;
                }
            }
            .js-label-popup-close{
                cursor: pointer;
            }
        }
        .js-label-popup-detail{
            // width: 94.5%;
            border: 1px solid #aaa;
            border-top: 0px;
            display: block;
            padding: 30px;
            background-color: #ffffffba;
            color: #7f7f7f;
            position: relative;
            top: 100%;
            border-bottom-left-radius: 10px;
            border-bottom-right-radius: 10px;
            display: flex;
            grid-gap: 15px;
            .js-label-popup-detail-img-content{
                width: 350px;
                // padding-top: 20px;
                padding-right: 10px;
                img{
                    width: 100%;
                }
            }
            .js-label-popup-detail-content{
                flex:1;
                .js-label-popup-detail-header{
                    display: flex;
                    justify-content: space-between;
                    border-bottom: 1px solid #aeb7bc;
                    font-size: 30px;
                    padding: 20px 0;
                    margin-bottom: 20px;
                    .js-label-popup-detail-time{

                    }
                    .js-label-popup-detail-rank{
                        display: flex;
                        .js-label-popup-detail-rank-bar{
                            display: flex;
                            grid-gap: 6px;
                            align-items: center;
                            margin-left: 10px;
                            .js-label-popup-detail-rank-bar-item{
                                width: 14px;
                                height: 8px;
                            }
                        }
                    }
                }
                .js-label-popup-detail-text{
                    // text-indent: 76px;
                    font-size:38px;
                    line-height: 46px;
                    max-height: 322px;
                    color: #3f3e3e;
                    // overflow-y: auto;
                }
            }
        }
    
    }
}
.big-event-svg-line{
    position: fixed;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    z-index: 10000;
    pointer-events: none;
  }
</style>

<style lang="scss" scoped>
.qtEventTopicWrapper{
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
    .qtEventTopicHeader{
        .qtEventTopicTitle{
            color: #3074b0;
            font-weight: bold;
        }
        .qtEventTopicHeaderRow{
            display: grid;
            height: 30px;
            grid-template-columns: 1fr auto;
            grid-gap: 6px;
             margin: 10px 0 0 20px;
            .qtEventTopicHeaderItem{
                display: flex;
                grid-gap: 6px;
                align-items: center;
                .qtEventTopicHeaderItemLabel{
                    white-space: nowrap;
                }
                .qtEventTopicHeaderItemSelect{
                    width: 100%;
                    height: 100%;
                }
            }
        }
    }
    .qtEventTopicIconBtn{
        background: #e6e6e6;
        border: 1px solid #737373;
        border-radius: 6px;
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        user-select: none;
        margin-right: 10px;
        height: 30px;
        width: 80px;
    }
    .qtEventTopicContainer{
        position: relative;
        margin: 10px 0 0 20px;
        flex: 1;
        height: 0;
        border: 1px solid #737373;
        background: #fff;
    }
    .qtEventTopicFooter{
        display: flex;
        .qtEventTopicBtn{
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
            margin: 10px 0 40px 20px;
        }
    }
   
}
</style>