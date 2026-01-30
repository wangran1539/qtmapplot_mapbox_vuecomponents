import { uiBase } from '@p/js/class/ui/ui.js'
import { plotManageApi } from './api'
import { plotManageTree } from './tree'
import { plotManageCmd } from './cmd'

class plotManage extends uiBase {
  constructor({ QP }) {
    super({ QP })
    this.rtti = 'plotManage'
    this.emitConfig = {
      treeDataChange: 'treeData',//树结构数据重新赋值了
      controlsChange: 'controls',//树结构控制信息改变
      activateThematicMapIdChange: 'activateThematicMapId',//激活图层改变
      scenesInfoChange: 'scenesInfo',//场景信息改变
      treeNodeSelectIdsChange: 'treeNodeSelectIds',//选中的节点id列表改变
      searchHighlightIndexChange: 'searchHighlightIndex',//搜索高亮index改变
      shareMapChange: 'shareMap:PMT',//协同共享关系数据改变
      treeDataMapChange: 'treeDataMap:PMT',//平铺树数据改变
      positionNodeToList: 'lastSelectPlotId',//在列表中定位节点
      plotSelectedChange: "plotSelected",//图层管理所用的选中的标绘图或标号改变
      layerOrderTreeDataChange: "layerOrderTreeData",//图层树重新赋值了
      qtPlotManageEvent:"nowPlot",//绘制时需要改颜色
    }
    this.labelPostion = null
    this.H = new plotManageApi({ QP, parent: this })
    this.PMT = new plotManageTree({ QP, parent: this })
    this.PMC = new plotManageCmd({ QP, parent: this })

    this.controls = {
      expandIds: [],
      lockIds: [],
      treeNodeShowIds: [],
      realTimeId: "",
    }
    //图层树
    this.layerOrderTreeData = []
    // 激活图层
    this.activateThematicMapId = null
    // 场景信息
    this.scenesInfo = false
    this.treeData = []
    // 更新场景树状态的延时器
    this.updateTimeout = null
    // 选中的节点id列表
    this.treeNodeSelectIds = []
    // 记录按shift的基准信息
    this.treeRowShiftBaseInfo = false
    // 是否来自行点击
    this.isFromRowClick = false

    //标绘树搜索高亮节点坐标数组
    this.highlightIndexs = []
    //标绘树搜索高亮节点坐标
    this.highlightIndex = 0
    this.lastSelectPlotId = ''
    // 正在标绘的对象
    this.nowPlot={}

    //选中的标绘图
    this.plotSelected = {}
    this.mapStyleInfo = {}
    this.addMapSdkEvent()
    this.getLastTreeState()

  }

  getShowFlagByTreeId (id) {
    return this.controls.treeNodeShowIds.includes(id)
  }

  saveAllMapStyle () {
    let map_style = {}
    map_style.styleId = this.DATAPASSAGE("mapAdmin", "isActive")
    map_style.projectionMode = this.DATAPASSAGE("mapAdmin", "proMode")
    map_style.pitch = this.M.getPitch()
    map_style.zoom = this.M.getZoom()
    map_style.center = [this.M.getCenter().lng, this.M.getCenter().lat]
    map_style.controls = this.DATAPASSAGE("mapAdmin", "controls")
    map_style.dimSwitch = this.DATAPASSAGE("mapAdmin", "dimSwitch")
    const heightObj = this.DATAPASSAGE("mapAdmin", "heightObj");
    map_style.highRiseVerticalVisible = heightObj.highRiseVerticalVisible;
    map_style.highRiseVertical = heightObj.highRiseVertical
    let data = { scene_id: this.scenesInfo.id, map_style: JSON.stringify(map_style) }
    if (this.mapStyleInfo.id) data.id = this.mapStyleInfo.id
    this.JU.scene.bindMapStyle(data)
  }

  async getAllMapStyle (scene_id) {
    let sceneId = scene_id ? scene_id : this.scenesInfo.id;
    const res = await this.JU.scene.getMapStyle(sceneId)
    if (res.data.result.records && res.data.result.records.length && res.data.result.records[0]) {
      this.mapStyleInfo = res.data.result.records[0]
      this.mapStyleInfo.map_style = JSON.parse(res.data.result.records[0].map_style)
    } else {
      this.mapStyleInfo = {}
    }
  }



  changeLayerOrderTreeData (val) {
    this.layerOrderTreeData = val
    this.emit('layerOrderTreeDataChange')
  }
  changelabelPostion (value) {
    this.labelPostion = value
  }
  getHighlightIndexs (searchText) {
    this.highlightIndexs = []
    if (searchText) {
      this.U.eachTreeData({
        tree: this.treeData, callback: ((v, i) => {
          let flag = this.utilsFunFuzzyMatch(v.name, searchText)
          flag && this.highlightIndexs.push(i)
        })
      })
    }
    this.highlightIndex = 0
    this.searchHighlightIndex = this.highlightIndexs[0]
    this.emit('searchHighlightIndexChange')
  }
  utilsFunFuzzyMatch (str, keyword) {
    let index = -1;
    for (const chat of keyword) {
      index = str.indexOf(chat, index + 1);
      if (index === -1) return false
    }
    return true
  }
  preHighlightIndex () {
    if (this.highlightIndex <= 0) {
      this.highlightIndex = this.highlightIndexs.length - 1;
    } else {
      this.highlightIndex--
    }
    this.searchHighlightIndex = this.highlightIndexs[this.highlightIndex]
    this.emit('searchHighlightIndexChange')
  }
  nextHighlightIndex () {
    if (this.highlightIndex >= this.highlightIndexs.length - 1) {
      this.highlightIndex = 0
    } else {
      this.highlightIndex++
    }
    this.searchHighlightIndex = this.highlightIndexs[this.highlightIndex]
    this.emit('searchHighlightIndexChange')
  }
  changeTreeNodeSelectIds (ids) {
    this.treeNodeSelectIds = ids
    this.emit('treeNodeSelectIdsChange')
  }

  treeRowClick (event, indexs, item, treeIndex, treeData) {

    this.plotSelected = item
    this.emit('plotSelectedChange')
    var plotObjs = []
    let treeNodeSelectIds = JSON.parse(JSON.stringify(this.treeNodeSelectIds))

    if (event.shiftKey) {
      if (!this.treeRowShiftBaseInfo) this.treeRowShiftBaseInfo = { event, indexs, item, treeIndex, treeData }
      if (this.treeRowShiftBaseInfo.indexs.length === indexs.length && treeIndex.join(',') === this.treeRowShiftBaseInfo.treeIndex.join(',')) {
        let selectIds = []
        const maxIndex = Math.max(this.U.lastItem(indexs), this.U.lastItem(this.treeRowShiftBaseInfo.indexs))
        const minIndex = Math.min(this.U.lastItem(indexs), this.U.lastItem(this.treeRowShiftBaseInfo.indexs))
        treeData.forEach((v, i) => {
          if (i <= maxIndex && i >= minIndex) {
            selectIds.push(v.id)
            if (this.controls.treeNodeShowIds.includes(v.id) && qtPluginsManager.plots[v.id]) plotObjs.push(qtPluginsManager.plots[v.id])
          }
        })
        treeNodeSelectIds = selectIds
      }
    } else if (event.ctrlKey) {
      this.treeRowShiftBaseInfo = { event, indexs, item, treeIndex, treeData }
      treeNodeSelectIds.push(item.id)
    } else {
      this.treeRowShiftBaseInfo = { event, indexs, item, treeIndex, treeData }
      treeNodeSelectIds = [item.id]
    }

    this.changeTreeNodeSelectIds(treeNodeSelectIds)
    // 点击节点时选中图上相应标号
    if (!event.shiftKey) {
      if (this.controls.treeNodeShowIds.includes(item.id)) {
        if (qtPluginsManager.groups[item.id]) {
          plotObjs.push(qtPluginsManager.groups[item.id])
        }
        if (qtPluginsManager.plots[item.id]) {
          plotObjs.push(qtPluginsManager.plots[item.id])
        }
      }
    }
    this.isFromRowClick = true
    this.clickFeaturesCallBack(plotObjs, event)
  }

  clickFeaturesCallBack (objs, event) {
    if (objs[0]) {
      if (event.shiftKey) {
        this.isFromRowClick = true
        this.MS._selectSet.setObjects(objs)
      } else if (event.ctrlKey) {//多选
        this.MS._selectSet.addObject(objs[0])
      } else {//单选
        const clickPlot = objs[0]
        if (clickPlot._rtti === 'QTObjectManagementGroup') {
          if (clickPlot.masterNode) {
            this.MS._selectSet.setObjects([clickPlot, clickPlot.masterNode])
          } else {
            this.MS._selectSet.setObjects([clickPlot])
          }
        }
        if (clickPlot._rtti === 'QTMapObject') {
          if (clickPlot.masterNode) {
            this.MS._selectSet.setObjects([clickPlot])
          } else if (clickPlot._parentNode) {
            this.MS._selectSet.setObjects([clickPlot])
            this.MS._selectSet.addObject(clickPlot.parentNode)
          } else {
            this.MS._selectSet.setObjects([clickPlot])
          }
        }
        this.selectSetCenter()
      }
    }
  }

  selectSetCenter () {
    const nowSelectPlot = this.MU.getSelectPlot()
    // 屏幕坐标不执行地图移动操作
    if(nowSelectPlot?.plotOptions?.space === "screen") return
    if (nowSelectPlot && nowSelectPlot.rtti === 'QTMapObject') {
      switch (this.labelPostion) {
        case '始终移至中心':
          break;
        case '视图外移至中心':
          const viewBounds = this.M.getBounds()
          const plotPostion = this.MU.getPlotInfo(nowSelectPlot).center
          if (viewBounds._ne.lat <= plotPostion[0] && plotPostion[0] <= viewBounds._ne.lng && viewBounds._sw.lat <= plotPostion[1] && plotPostion[1] <= viewBounds._sw.lng) {
            return
          }
          break;
        case '关闭':
          return
      }
      this.M.setCenter(this.MU.getPlotInfo(nowSelectPlot).center)
    }
  }
  addMapSdkEvent () {
    this.MU.sdkLoaded({
      callback: (() => {
        this.IU.setDefaultInteraction()
        this.PMC.init()
        this.MU.selectAddHandle((...param) => {
          if (!this.isFromRowClick) {
            let selectIds = []
            let expandIds = []
            param[1].objectArray.forEach(v => {
              if (v && v.qtPlotManageTreeId) {
                selectIds.push(v.qtPlotManageTreeId)
                expandIds.push(...this.PMT.getPids(v.qtPlotManageTreeId))
              }
            })
            this.changeTreeNodeSelectIds(selectIds)
            this.changeExpandIds(expandIds)
            const lastPlot = this.U.lastItem(param[1].objectArray)
            if (lastPlot) {
              this.lastSelectPlotId = lastPlot.qtPlotManageTreeId
              this.emit('positionNodeToList')
            }
          }
          this.isFromRowClick = false
        })
      })
    })
  }

  updateLatestScenairoAndControls () {
    clearTimeout(this.updateTimeout)
    this.updateTimeout = setTimeout(() => {
      this.H.updateLatestScenairoAndControls()
    }, 1000)
  }

  treeChangeShow (item) {
    const { lockIds, treeNodeShowIds } = this.controls
    let treeIds = []
    this.U.eachTreeData({
      tree: [item], callback: (v => {
        treeIds.push(v.id)
      })
    })
    if (lockIds.includes(item.id)) {
      this.changeLockIds(treeIds, false)
    } else {
      this.changeTreeNodeShowIds(treeIds.filter(v => !lockIds.includes(v)), !treeNodeShowIds.includes(item.id))
    }
  }

  changeLockIds (ids, addFlag = true) {
    if (addFlag) {
      this.controls.lockIds = [...this.controls.lockIds, ...ids]
    } else {
      this.controls.lockIds = this.controls.lockIds.filter(v => !ids.includes(v))
    }
    for(let i = 0; i < ids.length; i++){
        let feature = mapSDK._objectMap[ids[i]];
        if(feature){
            feature.lock = addFlag ? true : false;
        }
    }
    this.emit('controlsChange')
    this.refreshTreeDataPlot()
    this.updateLatestScenairoAndControls()
  }

  changeTreeNodeShowIds (ids, addFlag = true, isClear, noSave) {
    if (isClear) this.controls.treeNodeShowIds = []
    if (addFlag) {
      //去重
      let arr = new Set([...this.controls.treeNodeShowIds, ...ids]);
      this.controls.treeNodeShowIds = [...arr];
    } else {
      this.controls.treeNodeShowIds = this.controls.treeNodeShowIds.filter(v => !ids.includes(v))
    }
    this.emit('controlsChange')
    if (!noSave) this.updateLatestScenairoAndControls()
  }

  changeExpandIds (ids, addFlag = true) {
    if (addFlag) {
      this.controls.expandIds = [...this.controls.expandIds, ...ids]
    } else {
      this.controls.expandIds = this.controls.expandIds.filter(v => !ids.includes(v))
    }
    this.emit('controlsChange')
    this.updateLatestScenairoAndControls()
  }

  changeActivateThematicMapId (id) {
    // 如果激活标绘图时没有上次激活的信息则激活第一个标绘图
    if (!id && this.treeData[0] && this.treeData[0].children[0]) {
      // id= null  如果 当前激活 activateThematicMapId 等于 this.treeData[0].children[0].id 并且 this.treeData[0].children.length <= 1 则当前激活id 为 undefined
      // id= null  如果 当前激活 activateThematicMapId 等于 this.treeData[0].children[0].id 并且 this.treeData[0].children.length >  1 则当前激活id 为 this.treeData[0].children[1].id
      if(this.activateThematicMapId === this.treeData[0].children[0].id ){
          this.activateThematicMapId = this.treeData[0].children.length <= 1 ? undefined :this.treeData[0].children[1]?.id
      }else{
        this.activateThematicMapId = this.treeData[0].children[0]?.id;
      }
    } else {
        this.activateThematicMapId = this.PMT.treeDataMap[id] ? id :undefined
    }

    this.emit('activateThematicMapIdChange')
    this.updateLatestScenairoAndControls()

    this.getCurrentDrawPlotInfo();

  }

  setScenesInfo (info) {
    this.scenesInfo = info
    this.emit('scenesInfoChange')
  }

  async changeScenes (info) {
    if (info.id === this.scenesInfo.id) return
    this.setScenesInfo(info)
    this.PMT.clearTreeData()
    await this.getAllMapStyle(this.scenesInfo.id)
    if (this.mapStyleInfo.map_style){
      this.METHODPASSAGE("mapAdmin", "setLastMapInfo", this.mapStyleInfo.map_style)
    }else{
      this.METHODPASSAGE("mapAdmin", "removeUserMapStutesFromLocalStorage");
    }
    try { await this.PMT.initTreeData() } catch (error) { }//warData 报错导致下面代码不执行，演播切换出问题（暂时catch掉）
    await this.METHODPASSAGE('animationEditPlay', 'changeSectionStatus', false)
    await this.METHODPASSAGE('animationEditPlay', 'refreshOutList')//演播更新
    await this.METHODPASSAGE('replayEdit', 'setParentQtMenuTabs')//更新态势演播的tab 至 第一个 
    this.changeActivateThematicMapId(null)
    await this.showAllTree()
    this.refreshTreeDataPlot()
    this.PMT.refreshTreeDataPlotsByBindInfo()
    return
  }

  // 将所有节点显示和展开
  async showAllTree () { 
    this.controls = {
      expandIds: [],
      lockIds: [],
      treeNodeShowIds: [],
      realTimeId: "",
    }
    let treeNodeShowIds = []
    let expandIds = []
    let showInfo = await this.getPlayListToFilter();
    this.U.eachTreeData({
      tree: this.treeData, callback: (v => {
        if (v.children && v.children.length) expandIds.push(v.id)
        treeNodeShowIds.push(v.id)
      })
    })
    if(showInfo){
      treeNodeShowIds = showInfo.treeNodeShowIds;
    }
    await this.changeTreeNodeShowIds(treeNodeShowIds)
    await this.changeExpandIds(expandIds)
  }

  //获取演播列表的第一章节所勾选内容，用于显示
  async getPlayListToFilter(){
    const list = this.DATAPASSAGE("animationEditPlay","outList");
    const studioShowProperties = list[0].props?.studioShowProperties ? JSON.parse(list[0].props?.studioShowProperties) :[];
    //选中第一章节
    this.METHODPASSAGE("animationEditPlay","changeOutListSelectNodeId",[list[0].id]);
    //过滤出所有标绘的id
    let plotIdSArr = []
    studioShowProperties.forEach(it=>{
      it.type === 2000 && plotIdSArr.push(it.id)
    })
    if(plotIdSArr.length === 0) return null;
    //过滤出所有要展示标绘的item
    let plotsItems = this.treeData[0].children.filter(it=>plotIdSArr.includes(it.id));
    let treeNodeShowIds = [];
    this.U.eachTreeData({
      tree:plotsItems,callback:(v=>{
        treeNodeShowIds.push(v.id);
      })
    })
    return {
      treeNodeShowIds
    };
  }
  // 获取上一次场景树的状态
  getLastTreeState () {
    this.H.getLatestScenairoAndControls().then(res => {
      this.scenesInfo = { id: res.id }
      // this.getAllMapStyle(this.scenesInfo.id) MA 初始化调用了
      this.controls = res.controls
      this.emit('controlsChange')
      this.activateThematicMapId = res.activateThematicMapId
      this.PMT.initTreeData()
      this.initComplete()
    })
  }

  setTreeData (treeData) {
    console.log('[treeData]: >>>', treeData);
    this.treeData = treeData
    this.emit('treeDataChange')
  }

  refreshTreeDataPlot (noOther) {
    this.PMT.refreshTreeDataPlot(noOther)
  }

  getTreeNodeById (id) {
    return this.PMT.treeDataMap[id]
  }

  getRootNodeById (id) {
    const node = this.getTreeNodeById(id)
    if (!node) return
    return this.getTreeNodeById(node.rootId)
  }

  getActiveNode () {
    return this.PMT.treeDataMap[this.activateThematicMapId]
  }
  // 标绘过程中获取标绘对象
  qtPlotManageEvent(val) {
      this.nowPlot = val
      this.emit('qtPlotManageEvent')
  }

  //当前层级显控属性
  getCurrentDrawPlotInfo(){
    let item = this.getActiveNode();
    if(!item) return;
    let drawPlotInfo = {
      maxZoom:item.maxZoom? Number(item.maxZoom) :undefined ,
      minZoom:item.minZoom? Number(item.minZoom) :undefined ,
      baseZoom:item.baseZoom? Number(item.baseZoom) :undefined ,
      scaleMinZoom:item.scaleMinZoom? Number(item.scaleMinZoom) :undefined ,
      scaleMaxZoom:item.scaleMaxZoom? Number(item.scaleMaxZoom) :undefined ,
      maxzoom:item.maxZoom? Number(item.maxZoom) :undefined ,
      minzoom:item.minZoom? Number(item.minZoom) :undefined ,
      fixScreenSize: item.fixScreenSize,
    }
    let flag = item.maxZoom || item.minZoom || item.baseZoom || item.scaleMinZoom || item.scaleMaxZoom;

    if(!flag ) drawPlotInfo.fixScreenSize = undefined;
   

    this.MS.setDrawPlotInfo(drawPlotInfo);
  }



}

export { plotManage }