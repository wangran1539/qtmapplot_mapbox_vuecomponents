import { uiBase } from '@p/js/class/ui/ui.js'

class plotManageCmd extends uiBase {
  constructor({ QP, parent }) {
    super({ QP })
    this.P = parent
    this.rtti = 'plotManageCmd'

    this.CommandUpdateTimeOut = {}

    this.updateNodeNumRecorderTimeOutMap = {}

  }
  init () {
    this.MU.cmdChangeHandle((...param) => {
      console.log('[param[2]]：》》》》', param[2]);
      this.CommandManagerChangedCallback(param[2])
    })
  }
  refreshPlotCountryColor (cmdList) {
    cmdList.forEach(item => {
      const itemRNId = item._objectId || item.id
      const itemPlot = this.MS.getObjFromMapById(itemRNId)
      this.CCU.setItemCountryColor(itemPlot)
    })
  }
  async CommandManagerChangedCallback (param, isQTCommandGroup) {
    const { type, cmd } = param
    this.refreshPlotCountryColor(cmd._objectArray)
    if (!isQTCommandGroup) {
      console.log('入栈', type, cmd);
      console.log('');
      if (cmd._rtti !== '"QTCommandRemove"') {
          this.P.qtPlotManageEvent({ type, cmd })
      }

      // qtPluginsManager.sendCooperateMsg({ plotId: this.P.activateThematicMapId, type, cmd })
    }
    if (cmd._rtti === 'QTCommandAdd') {//添加
      if (type === 'do' || type === 'redo') {
        await this.CommandSave(cmd._objectArray)
      }
      if (type === 'undo') {
        await this.CommandDel(cmd._objectArray)
      }
    }
    if (['QTMultiCommandModifyProperties', 'QTCommandModifyProperties'].includes(cmd._rtti)) {//修改属性
      await this.CommandUpdate(cmd._objectArray)
    }
    if (cmd._rtti === 'QTCommandRemove') {//删除
      if (type === 'do' || type === 'redo') {
        await this.CommandDel(cmd._objectArray)
      }
      if (type === 'undo') {
        // await this.CommandSave(cmd._objectArray, true)
        await this.commandRemoveUndo(cmd._objectArray)
      }
    }
    if (cmd._rtti === 'QTCommandObjectGroupAdd') {//编组
      if (type === 'do' || type === 'redo') {
        await this.QTCommandObjectGroupAdd(cmd._objectArray)
      }
      if (type === 'undo') {
        await this.QTCommandObjectGroupRemove(cmd._objectArray)
      }
    }
    if (cmd._rtti === 'QTCommandObjectGroupRemove') {//取消编组
      if (type === 'do' || type === 'redo') {
        await this.QTCommandObjectGroupRemove(cmd._objectArray)
      }
      if (type === 'undo') {
        await this.QTCommandObjectGroupAdd(cmd._objectArray)
      }
    }
    if (cmd._rtti === 'QTCommandGroup') {//多个入栈操作同时进行
      let returnObj = {}
      cmd.commands.forEach(item => {
        if (returnObj[item._rtti]) {
          returnObj[item._rtti]._objectArray = [...returnObj[item._rtti]._objectArray, ...item._objectArray]
        } else {
          returnObj[item._rtti] = {
            _rtti: item._rtti,
            _objectArray: item._objectArray
          }
        }
      })
      const returnObjKeys = Object.keys(returnObj)
      if (type === 'do') {
        for (let i = 0; i < returnObjKeys.length; i++) {
          await this.CommandManagerChangedCallback({ type, cmd: returnObj[returnObjKeys[i]] }, true)
        }
      }
      if (type === 'undo') {
        for (let i = returnObjKeys.length - 1; i >= 0; i--) {
          await this.CommandManagerChangedCallback({ type, cmd: returnObj[returnObjKeys[i]] }, true)
        }
      }
    }
    // this.P.refreshTreeDataPlot()
    return
  }
  zoomTypeFilter (zoom) {
    if (zoom !== undefined && zoom !== null) {
      return '' + zoom
    }
  }
  updateNodeNumRecorder (id, numRecorder) {
    clearTimeout(this.updateNodeNumRecorderTimeOutMap[id])
    this.updateNodeNumRecorderTimeOutMap[id] = setTimeout(() => {
      this.P.H.nodeUpdateBatches([{ id, numRecorder }])
    }, 1000)
  }
  getPlotNameNum (id) {
    const rootNode = this.P.getRootNodeById(id || this.P.activateThematicMapId)
    if (rootNode) {
      if (rootNode.children && rootNode.numRecorder < rootNode.children.length) rootNode.numRecorder = rootNode.children.length
      rootNode.numRecorder += 1
      this.updateNodeNumRecorder(rootNode.id, rootNode.numRecorder)
      return rootNode.numRecorder
    } else {
      return 0
    }
  }
  getPlotName (attributes) {
    const plotName = attributes ? attributes.plotName : '无名';
    return plotName
  }
  // 绘制标号时继承属性
  drawPlotInheritProps (plot) {
    const activeNode = this.P.getActiveNode()
    // console.log(plot)
    // console.log(activeNode)
  }
  async CommandSave (list, isUndo) {
    if (!this.P.activateThematicMapId) return
    let saveList = []
    let showIds = []
    let plotList = []
    let groupList = []
    list.forEach(v => {
      if (v.rtti === 'QTObjectManagementGroup') {
        groupList.push(v)
        plotList.push(...v.childNodes)
        if (isUndo) v.childNodes.forEach(vc => { this.drawPlotInheritProps(vc) })
      } else {
        plotList.push(v)
        if (isUndo) this.drawPlotInheritProps(v)
      }
    })
    // console.log('list=>', list, '=======plotList==========plotList=', plotList, 'groupList=>', groupList, "=====CommandSave========")
    plotList.forEach(item => {
      const nameNum = this.getPlotNameNum()
      const itemName = this.getPlotName(item.attributes) + ' ' + nameNum
      item.name = itemName
      //如果是多选时 使用缓存中的pid;
      let pid = localStorage.getItem('selectLabel_pid');
      //去掉缓存
      localStorage.removeItem('selectLabel_pid');

      // 继承上次的国家
      if (!isUndo) item.attributes.qtCountry = this.DATAPASSAGE('plotAttribute', 'lastPlotCountryName')
      // item.spreadUpdate({ 'text':itemName }, false)
      const itemJson = { properties: item.toJson(true).properties };
      item.qtPlotManageTreeId = item.id
      qtPluginsManager.plots[item.id] = item
      let saveItem = {
        pid: pid ? pid : this.P.activateThematicMapId,
        name: itemName,
        style: JSON.stringify(itemJson),
        baseZoom: item.attributes.qtPlotManageSetBaseZoom || item.baseZoom,
        id: item.id,
        maxZoom: this.zoomTypeFilter(item.maxzoom),
        minZoom: this.zoomTypeFilter(item.minzoom),
        scaleMaxZoom: this.zoomTypeFilter(item.scaleMaxZoom),
        scaleMinZoom: this.zoomTypeFilter(item.scaleMinZoom),
        order: nameNum,
        type: 3,
        rootId:item.rootId || undefined,
        fixScreenSize:item.fixScreenSize
      };
      saveList.push(saveItem)
      showIds.push(saveItem.id)
    })
    // 继承上次的国家
    if (!isUndo) this.CCU.refreshCountryColorPlot()
    this.P.changeTreeNodeShowIds(showIds)
    this.METHODPASSAGE("animationEditPlay:AP", "changeTreeNodeShowIds", showIds, true)

    await this.P.PMT.tdAdd(saveList)
    await this.QTCommandObjectGroupAdd(groupList)
    return
  }
  async CommandDel (list) {
    const removeIdList = list.map((v) => v.qtPlotManageTreeId);
    let removeNodes = []
    this.U.eachTreeData({
      tree: this.P.treeData, callback: v => {
        if (removeIdList.includes(v.id)) {
          removeNodes.push(v)
        }
      }
    })
    let ids = []
    this.U.eachTreeData({
      tree: removeNodes, callback: v => {
        ids.push(v.id)
      }
    })
    if (ids.length) {
      await this.P.PMT.tdRemove(ids)
    }
    this.METHODPASSAGE('animationEditPlay', 'refreshScenes')
    return
  }
  async CommandUpdate (list) {
    let saveIdList = []
    list.forEach((v) => {
      const itemRNId = v._objectId || v.id
      if (!saveIdList.includes(itemRNId)) saveIdList.push(itemRNId);
    });
    const saveList = []
    this.U.eachTreeData({
      tree: this.P.treeData, callback: v => {
        const itemPlot = qtPluginsManager.plots[v.id]
        if (itemPlot && (saveIdList.includes(itemPlot._styleNodeManager.rootNode._id) || saveIdList.includes(itemPlot.id))) {
          saveList.push({
            id: itemPlot.qtPlotManageTreeId,
            style: JSON.stringify({ properties: itemPlot.toJson(true).properties })
          })
        }
      }
    })
    // 防抖
    const timeOutKey = saveList.map(v => v.id).join("-");
    if (this.CommandUpdateTimeOut[timeOutKey]) {
      clearTimeout(this.CommandUpdateTimeOut[timeOutKey]);
      this.CommandUpdateTimeOut[timeOutKey] = null;
    }
    this.CommandUpdateTimeOut[timeOutKey] = setTimeout(async () => {
      await this.P.PMT.tdUpdate(saveList)
      this.CommandUpdateTimeOut[timeOutKey] = null;
    }, 200);
    return
  }
  async QTCommandObjectGroupAdd (list) {
    this.MS.selectSet.setObjects(list)
    let updateList = []
    let addList = []
    for (let i = 0; i < list.length; i++) {
      const item = list[i]
      if (item.masterNode) {
        const masterId = item.masterNode.qtPlotManageTreeId
        // 父子编组 5 无需添加新节点
        item.childNodes.forEach((v, i) => {
          if (v.qtPlotManageTreeId === masterId) {
            updateList.push({ id: v.qtPlotManageTreeId, type: 5 })
          } else {
            updateList.push({ id: v.qtPlotManageTreeId, pid: masterId })
          }
        })
      } else {
        const findItem = this.P.getTreeNodeById(this.U.lastItem(item.childNodes).qtPlotManageTreeId)
        const addNodePid = findItem ? findItem.pid : this.P.activateThematicMapId
        const nameNum = this.getPlotNameNum(addNodePid)
        if (!item.qtPlotManageTreeId) {
          item.qtPlotManageTreeId = this.U.uuid()
          qtPluginsManager.groups[item.qtPlotManageTreeId] = item
        }
        addList.push({
          id: item.qtPlotManageTreeId,
          pid: addNodePid,
          type: 4,
          name: '组合编组' + ' ' + nameNum,
          order: nameNum,
          style:JSON.stringify({properties:{id:item.qtPlotManageTreeId}})
        })
        // 组合编组 4 需要添加新节点
        item.childNodes.forEach((v, i) => {
          updateList.push({ id: v.qtPlotManageTreeId, pid: item.qtPlotManageTreeId })
        })
      }
    }
    this.P.changeTreeNodeShowIds(addList.map(v => v.id))
    this.P.changeExpandIds(addList.map(v => v.id))
    await Promise.all([this.P.PMT.tdAdd(addList), this.P.PMT.tdUpdate(updateList)])
    return
  }
  async QTCommandObjectGroupRemove (list) {
    let allPlot = []
    let removeList = []
    let updateList = []
    for (let i = 0; i < list.length; i++) {
      const item = list[i]
      if (item.masterNode) {
        // 父子编组
        const masterId = item.masterNode.qtPlotManageTreeId
        const parentId = this.P.getTreeNodeById(masterId).pid
        item.childNodes.forEach((v, i) => {
          if (v.qtPlotManageTreeId === masterId) {
            updateList.push({ id: v.qtPlotManageTreeId, type: 0 })
          } else {
            updateList.push({ id: v.qtPlotManageTreeId, pid: parentId })
          }
        })
      } else {
        // 组合编组
        removeList.push(item.qtPlotManageTreeId)
        item.childNodes.forEach((v, i) => {
          updateList.push({ id: v.qtPlotManageTreeId, pid: this.P.getTreeNodeById(item.qtPlotManageTreeId).pid })
        })
      }
      qtPluginsManager.groups[item.qtPlotManageTreeId] = null
      allPlot.push(...item.getAllChildObject())
    }
    this.MS.selectSet.setObjects(allPlot)
    await Promise.all([this.P.PMT.tdRemove(removeList), this.P.PMT.tdUpdate(updateList)])
    this.METHODPASSAGE('animationEditPlay', 'refreshScenes')
    return
  }
  async commandRemoveUndo(list){
    if(list.length === 0){
      localStorage.removeItem('deleteTreeData')
      return
    }
    let deleteTreeDataInfo =  JSON.parse(localStorage.getItem('deleteTreeData'));
    //删除 localStorage
    localStorage.removeItem("deleteTreeData")
    // 如果缓存没有值，走原方法
    if(!deleteTreeDataInfo){
      this.CommandSave(list, true);
      return
    }
    let deleteTreeData = JSON.parse(JSON.stringify(deleteTreeDataInfo.deleteTreeData));
    //如果父节点不存在则加到 当前激活组的下面
    if(!this.P.treeData[0].children.find(it=>it.id === deleteTreeData.rootId)){
      let activeData = this.P.PMT.treeDataMap[this.P.activateThematicMapId];
      deleteTreeData.pid = this.P.activateThematicMapId;
      deleteTreeData.rootId = activeData.rootId;
    }
    
    //创建标绘组
    let id = this.U.uuid();
    await this.creatLayerGroup(deleteTreeData,id,deleteTreeData.pid,list)
  }

  async creatLayerGroup(item,id,parentId,list){
    if(item.type === 2){
        let data = {
        id,
        name: item.name,
        pid: parentId,
        type: item.type,
        rootId:item.rootId
      };
      //调取保存标绘图的方法
      this.P.PMT.tdAdd([data])
      this.P.changeTreeNodeShowIds([id], true)
      this.P.changeExpandIds([id], true)
      if(item?.children.length){
        item.children.forEach(async (el) =>{
          await this.creatLayerGroup(el,this.U.uuid(),id,list)
        })
      }
    }else if(item.type === 3){
      localStorage.setItem('selectLabel_pid', parentId);
      let obj = list.find(it=>it.id === item.id);
      obj.rootId = item.rootId
      this.CommandSave([obj], true);
    }
  }
}

export { plotManageCmd }