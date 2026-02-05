import { uiBase } from '@p/js/class/ui/ui.js'

class plotManageTree extends uiBase {
  constructor({ QP, parent }) {
    super({ QP })
    this.P = parent
    this.rtti = 'plotManageTree'
    this.emitConfig = {
      plotIdChange: 'plotId',//引用标绘图id修改了
      imporPlotTypeChange: 'imporPlotType',//引用标绘图type修改了
      layerIdChange: "layerId",
      assignTypeChange: 'assignType',
      layerOrderTreeDataChange: "layerOrderTreeData"//图层树重新赋值了
    }
    this.plotId = ""
    this.layerOrderTreeData = []
    this.imporPlotType = false
    this.layerId = ""
    this.assignType = false
    this.treeDataMap = {}
    this.initTreeDataInterval = null
    this.overLength = 0
    this.searchOver = 0
    this.otherSearchOver = true

    this.tsRScenarioNodeMap = {}
    // 协同共享关系数据
    this.shareMap = {}

    this.isInit = true

    this.listToTreeTimeOut = null
    // 刷新其他功能时已上图的classid
    this.nowClassIds = {}
    // "be81e9ff23fb4a91bb732cc071783958"
  }

  changeEmit (type, val) {
    this[type] = val
    this.emit(`${type}Change`)
  }
  getPids (id) {
    const that = this
    let pids = []
    function each (paramId) {
      const item = that.treeDataMap[paramId]
      if (item && item.pid) {
        pids.push(item.pid)
        each(item.pid)
      }
    }
    each(id)
    return pids
  }

  // 查询标绘图以外的其他信息
  async refreshOtherTreeData () {
    this.otherSearchOver = false
    const otherRootIds = ['shujutixiid', 'jiankongtaishiid', 'jiankongzhuantiid', 'fudongxinxiid', 'eventtopicid']
    this.removeNodesByPid(otherRootIds)
    const res = await this.P.H.tsScenesScenarioGetScenarioById()
    // debugger
    this.U.eachTreeData({
      tree: res.treeData.filter(v => !['biaohuiid', 'shujutixiid'].includes(v.id)), callback: (item, indexs, parent) => {
        item.pid = parent.id
        if (!['biaohuiid', ...otherRootIds].includes(item.id)) {
          this.treeDataMap[item.id] = item
        }
      }
    })

    this.otherSearchOver = true
    this.listToTree()
  }

  async refreshTreeDataByBindInfo () {
    // 列表刷新先调用
    await this.refreshTreeDataListByBindInfo()
    // 标号刷新后调用
    await this.refreshTreeDataPlotsByBindInfo()
    return
  }

  async refreshTreeDataListByBindInfo () {
    await Promise.all(Object.keys(this.JU.scene.bindSourceDict).map(v => this.refreshTreeDataByBindSource(v)))
    return
  }

  async refreshTreeDataPlotsByBindInfo () {
    await Promise.all(Object.keys(this.JU.scene.bindSourceDict).map(v => this.refreshPlotByBindSource(v)))
    return
  }

  removeNodesByPid (pids) {
    for (let key in this.treeDataMap) {
      if (pids.includes(this.treeDataMap[key].pid)) {
        delete this.treeDataMap[key]
      }
    }
  }


  removeNodesByBindSource (source) {
    for (let key in this.treeDataMap) {
      if (this.treeDataMap[key].bind_source === source) {
        delete this.treeDataMap[key]
      }
    }
  }


  async refreshTreeDataByBindSource (source) {
    await this.JU.scene.initCompleted()
    const pid = this.JU.scene.bindSourceDict[source]
    this.removeNodesByBindSource(source)
    const bindList = this.JU.scene.getBindListBySource(source)
    for (let i = 0; i < bindList.length; i++) {
      const v = bindList[i]
      this.treeDataMap[v.id] = { ...v, name: await this.getBindNodeName(v) }
    }
    // 因为pid是bind_id所以要转换一下
    // 也是因为id不能在新增时传入导致的问题
    bindList.forEach(v => {
      if (this.treeDataMap[v.id].pid) {
        const findItem = bindList.find(f => v.pid === f.bind_id)
        if (findItem) {
          this.treeDataMap[v.id].pid = findItem.id
        } else {
          this.treeDataMap[v.id].pid = pid
        }
      } else {
        this.treeDataMap[v.id].pid = pid
      }
    })
    this.listToTree()
  }
  // 节点名称统一在此获取
  async getBindNodeName (node) {
    let returnName = ''
    if (this.JU.cluster.classTreeMap[node.bind_id]) {
      returnName = this.JU.cluster.classTreeMap[node.bind_id].name
    } else {
      if (node.bind_source === 'warData') {
        returnName = await this.METHODPASSAGE('warData', 'getNameById', node.bind_id)
      }
      if (node.bind_source === 'statisticalChart') {
        returnName = await this.METHODPASSAGE('statisticalChartThemes', 'getNameById', node.bind_id)
      }
      if (node.bind_source === 'eventTopic') {
        returnName = await this.METHODPASSAGE('eventTopic', 'getNameById', node.bind_id)
      }
      if (node.bind_source === 'meteorologyHydrology') {
        returnName = await this.METHODPASSAGE('battlefieldEnvironment', 'getNameById', node.bind_id)
      }
      if (node.bind_source === 'surveyingGeography') {
        returnName = await this.METHODPASSAGE('battlefieldEnvironment', 'getSGNameById', node.bind_id)
      }
      if (node.bind_source === 'monitoringSituation') {
        returnName = await this.METHODPASSAGE('monitoringSituation', 'getNameById', node.bind_id)
      }
    }
    if (!returnName) console.error('名称未正确获取plugins/js/class/uiDirectory/scene/plotManage/tree.js', node)
    return returnName
  }

  // 这里绑定场景树的时候添加自己类中的上图方法
  async refreshPlotByBindSource (source) {
    // 过滤出哪些数据需要新增，哪些数据需要删除 ↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓
    if (!this.nowClassIds[source]) this.nowClassIds[source] = []
    const bindList = this.JU.scene.getBindListBySource(source)
    const classIds = bindList.map(v => v.bind_id)
    let delClassId = []
    this.nowClassIds[source].filter(v => !classIds.includes(v)).forEach(v => {
      const item = this.JU.cluster.classTreeMap[v]
      if (item) {
        if (item.name === "太空态势") {
          delClassId.push(item.bind_id)
        } else {
          delClassId.push(item.class_id)
        }
      } else {
        console.warn(`delClassId错误信息id:${v},source:${source}plugins/js/class/uiDirectory/scene/plotManage/tree.js`)
      }
    })
    const newClassId = classIds.filter(v => !this.nowClassIds[source].includes(v))
    this.nowClassIds[source] = classIds
    // 过滤出哪些数据需要新增，哪些数据需要删除 ↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑

    // 统一请求数据 ↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓
    let linkDataDict = {}
    newClassId.forEach(itemId => {
      const classItem = this.JU.cluster.classTreeMap[itemId]
      if (classItem && classItem.link_data_info && classItem.class_id) {
        if (linkDataDict[classItem.link_data_info]) {
          linkDataDict[classItem.link_data_info].push(classItem.class_id)
        } else {
          linkDataDict[classItem.link_data_info] = [classItem.class_id]
        }
      }
    })
    let dataResList = []
    for (let i in linkDataDict) {
      const item = JSON.parse(i)
      if (item.type === 'jeecg') {
        const dataInfo = JSON.parse(i.replace('{{classId}}', linkDataDict[i].join('%252C')))
        const itemRes = await this.JU.postData(dataInfo.data)
        const itemList = itemRes.data.result.records || []
        dataResList.push(...itemList)
      } else {
        const dataInfo = JSON.parse(i.replace('"{{classId}}"', JSON.stringify(linkDataDict[i])))
        const itemRes = await this.R[dataInfo.type](dataInfo.url, dataInfo.param)
        const itemList = itemRes.data.data || []
        dataResList.push(...itemList)
      }
    }
    // console.log(dataResList)
    // 统一请求数据 ↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑

    // {"type":"","url":"","tableId":"","param":{"class_id":"{{classId}}"}}
    switch (source) {
      case 'warData':
        this.METHODPASSAGE('warData', 'refreshPlotByList', { bindList, delClassId, dataResList });
        break;
      case 'statisticalChart':
        this.METHODPASSAGE('statisticalChartThemes', 'refreshPlotByList', bindList.filter(item => this.P.controls.treeNodeShowIds.includes(item.id)));
        break;
      case 'meteorologyHydrology':
        this.METHODPASSAGE('battlefieldEnvironment', 'refreshPlotByList', bindList);
        break;
      case 'surveyingGeography':
        this.METHODPASSAGE('battlefieldEnvironment', 'refreshPlotByListSg', bindList);
        break;
      case 'eventTopic':
        this.METHODPASSAGE('eventTopic', 'refreshPlotByList', bindList.filter(item => this.P.controls.treeNodeShowIds.includes(item.id)));
        break;
      case 'monitoringSituation':
        this.METHODPASSAGE('monitoringSituation', 'refreshPlotByList', { bindList, delClassId });
        break;
    }
  }

  getIdList () {
    const idList = []
    this.P.layerOrderTreeData.map(i => {
      idList.push(i.id)
      if (i.children.length) {
        i.children.map(ii => { idList.push(ii.id) })
      }
    })
    return idList
  }
  async tdAdd (list) {
    const sendList = JSON.parse(JSON.stringify(list))
    let isRefresh = false
    list.forEach(item => {
      if (qtPluginsManager.groups[item.pid]) isRefresh = true
      
      item.rootId = this.treeDataMap[item.pid]?.rootId || item.rootId
      const idList = this.getIdList()
      if (idList.includes(item.pid)) {
        qtPluginsManager.plots[item.id].groupName = item.pid
      }
      if (this.treeDataMap[item.id]) {
        console.error(`id为${item.id}的节点已存在，无法新增`)
      } else {
        this.treeDataMap[item.id] = item
      }
    })
    this.listToTree()
    if (isRefresh) this.refreshTreeDataPlot()
    this.P.H.nodeUpdateBatches(list)
    qtPluginsManager.sendCooperateMsg({ plotId: this.P.activateThematicMapId, type: "QTCommandAdd", list: sendList }) //协同
    return
  }

  async tdUpdate (list) {
    const sendList = JSON.parse(JSON.stringify(list))
    list.forEach(item => {
      if (this.treeDataMap[item.id]) {
        if (item.name && this.treeDataMap[item.id].name !== item.name) {
          this.animationObjSaveOrUpdateBatchByPlotTreeId(item.id, item.name)
        }
        this.treeDataMap[item.id] = {
          ...this.treeDataMap[item.id],
          ...item
        }
        item.rootId = this.treeDataMap[item.id].rootId
        if (qtPluginsManager.plots[item.id]) qtPluginsManager.plots[item.id].name = this.treeDataMap[item.id].name
      } else {
        console.error(`id为${item.id}的节点不存在，无法更新`)
      }
    })
    this.listToTree()
    this.P.H.nodeUpdateBatches(list);
    qtPluginsManager.sendCooperateMsg({ plotId: this.P.activateThematicMapId, type: "QTCommandModifyProperties", list: sendList }) //协同
    return
  }

  async plotMapOrderUpdate (list) {
    list.forEach(item => {
      if (this.treeDataMap[item.id]) {
        this.treeDataMap[item.id] = {
          ...this.treeDataMap[item.id],
          ...item
        }
      } else {
        console.error(`id为${item.id}的节点不存在，无法更新`)
      }
    })
    this.listToTree()
    return await this.P.H.tsRScenarioNodeSaveOrUpdateBatch(list);
  }

  animationObjSaveOrUpdateBatchByPlotTreeId (plotTreeId, name) {
    this.P.H.animationObjList(plotTreeId).then(res => {
      if (res.data.result && res.data.result.length) {
        let data = res.data.result.map(animationObj => {
          let obj = { id: animationObj.id, targetName: name }
          return obj
        })
        this.P.H.animationObjSaveOrUpdateBatch(data).then(() => {
          this.METHODPASSAGE('animationEditPlay', 'refreshScenes')
        })
      }
    })
  }
  async tdRemove (ids) {
    ids.forEach(item => {
      if (this.treeDataMap[item]) {
        delete this.treeDataMap[item]
      } else {
        console.error(`id为${item}的节点不存在，无法删除`)
      }
    })
    this.listToTree()
    await this.P.H.nodeDeleteBatchs(ids)
    qtPluginsManager.sendCooperateMsg({ plotId: this.P.activateThematicMapId, type: "QTCommandRemove", list: ids }) //协同
    return
  }

  async initTreeData () {
    // 初始化
    this.treeDataMap = {
      "biaohuiid": { "treeRootFlag": true, "order": 1, "id": "biaohuiid", "name": "标绘图", "type": 2000, children: [] },
      "shujutixiid": { "treeRootFlag": true, "order": 2, "id": "shujutixiid", "name": "数据/体系", "type": 3000, children: [] },
      "jiankongtaishiid": { "treeRootFlag": true, "order": 3, "id": "jiankongtaishiid", "name": "监控态势", "type": 5000, children: [] },
      "jiankongzhuantiid": { "treeRootFlag": true, "order": 4, "id": "jiankongzhuantiid", "name": "专题统计", "type": 6000, children: [] },
      "fudongxinxiid": { "treeRootFlag": true, "order": 5, "id": "fudongxinxiid", "name": "浮动信息", "type": 7000, children: [] },
      "eventtopicid": { "treeRootFlag": true, "order": 6, "id": "eventtopicid", "name": "事件专题", "type": 8000, children: [] }
    }
    clearInterval(this.initTreeDataInterval)
    this.initTreeDataInterval = null
    this.overLength = 0
    this.tsRScenarioNodeMap = {}

    // 查询场景信息
    const scenesRes = await this.P.H.tsScenesScenarioGetScenarioOnlyById()
    const scenesInfo = scenesRes.data.result
    this.P.setScenesInfo(scenesInfo);

    this.JU.scene.init()
    this.METHODPASSAGE('countryColorAdmin', 'getColorList')

    await Promise.all([
      // 查询标绘图信息
      this.tsRScenarioNodeSearch(),
      // 查询标绘图以外的其他信息
      this.refreshOtherTreeData(),
      // 场景关系绑定再jcg里面的刷新
      this.refreshTreeDataByBindInfo()
    ])
  }
  // 根据根节点id清除节点（不删除），一般用于标绘图关闭
  treeNodeRemoveByRootids (ids) {
    ids.forEach(id => {
      delete this.tsRScenarioNodeMap[id]
    })
    for (let i in this.treeDataMap) {
      const item = this.treeDataMap[i]
      if (ids.includes(item.rootId)) {
        delete this.treeDataMap[i]
      }
    }
    this.listToTree()
  }

  // 刷新场景内的标绘图
  async tsRScenarioNodeSearch () {
    await this.JU.initCompleted()
    Promise.all([this.P.H.tsNodeShareList({ toUserId: this.JU.userInfo.userId }), this.P.H.tsNodeShareList({ userId: this.JU.userInfo.userId })]).then(res => {
      let resList = [...res[0].data.result, ...res[1].data.result]
      let shareMap = {}
      resList.forEach(item => {
        shareMap[item.nodeId] = item
      })
      this.shareMap = shareMap
      this.P.emit('shareMapChange')
    })
    const tsRScenarioNodeRes = await this.P.H.tsRScenarioNodeList()
    const tsRScenarioNodeList = tsRScenarioNodeRes.data.result
    let newIds = []
    tsRScenarioNodeList.forEach(v => {
      if (!this.tsRScenarioNodeMap[v.nodeId]) {
        newIds.push(v.nodeId)
      }
      this.tsRScenarioNodeMap[v.nodeId] = v
    })
    this.overLength = newIds.length
    // 新打开标绘图时需要展开和显示 初始化时则不需要
    const isShowAndExpand = newIds.length !== tsRScenarioNodeList.length
    newIds.forEach(item => {
      this.nodeGetListByPage(item, 1, 100, isShowAndExpand)
    })
    await this.setInitTreeDataInterval()
  }

  setInitTreeDataInterval () {
    return new Promise(async resolve => {
      if (this.initTreeDataInterval) {
        resolve()
      } else {
        this.searchOver = 0
        // 逐步上图
        this.initTreeDataInterval = setInterval(async () => {
          if (this.searchOver === this.overLength && this.otherSearchOver) {
            // 查询完毕执行上图
            clearInterval(this.initTreeDataInterval)
            this.initTreeDataInterval = null
            this.searchOver = 0

            this.MU.sdkLoaded({
              callback: () => {
                this.refreshTreeDataPlot()
                // 这里需要执行两次，第一次为了上图，第二次为了纠正编组关系
                // 因为加载数据是无序的，有可能子先加载了，父还没加载
                // 就会导致部分子无法绑定到编组
                this.refreshTreeDataPlot()
                if (this.isInit) {
                  this.isInit = false
                  let refreshNum = 0
                  const initInterval = setInterval(() => {
                    this.CCU.refreshCountryColorPlot()
                    refreshNum += 1
                    if (refreshNum === 10) clearInterval(initInterval)
                  }, 300)
                }
              }
            })
            await this.listToTree()
            this.P.changeActivateThematicMapId(this.P.activateThematicMapId)
            resolve()
          } else {
            if (this.lastLength !== Object.keys(this.treeDataMap).length) {
              if (this.MU.isLoadComplete()) {
                this.refreshTreeDataPlot()
              }
            }
            this.lastLength = Object.keys(this.treeDataMap).length
          }
        }, 300)
      }
    })
  }

  listToTree () {
    clearTimeout(this.listToTreeTimeOut)
    return new Promise(resolve => {
      this.listToTreeTimeOut = setTimeout(() => {
        const treeData = this.DU.listToTree({ list: Object.values(this.treeDataMap), pid: undefined, orderKey: 'order' })
        this.P.setTreeData(treeData)
        this.P.emit('treeDataMapChange')
        resolve()
      }, 100);
    })
  }

  async nodeGetListByPage (nodeId, pageNum = 1, pageSize = 100, isShowAndExpand) {
    
    const nodeListRes = await this.P.H.nodeGetListByPage(nodeId, pageNum, pageSize, isShowAndExpand)
    let ids = []
    nodeListRes.data.rows.forEach(item => {
      if (!item.pid) item.pid = 'biaohuiid'
      if (this.tsRScenarioNodeMap[item.id]) item.order = this.tsRScenarioNodeMap[item.id].orders
      if (this.treeDataMap[item.id]) {
        console.error(`重复id为${item.id},重复id会造成数据丢失请及时排查`)
      } else {
        this.treeDataMap[item.id] = item
      }
      ids.push(item.id)
    })
    if (isShowAndExpand) {
      this.P.changeTreeNodeShowIds(ids)
      this.P.changeExpandIds(ids)
    }
    if (nodeListRes.data.total > pageSize * pageNum) {
      this.nodeGetListByPage(nodeId, pageNum + 1, pageSize, isShowAndExpand)
    } else {
      this.searchOver += 1
    }
  }

  clearTreeData (data) {
    this.MS.beginBatch()
    this.U.eachTreeDataAndSet(data || this.P.treeData, (callbackItem) => {
      if (qtPluginsManager.plots[callbackItem.id]) {
        qtPluginsManager.plots[callbackItem.id].remove();
        qtPluginsManager.plots[callbackItem.id] = null;
      }
      if (qtPluginsManager.groups[callbackItem.id]) {
        qtPluginsManager.groups[callbackItem.id].remove();
        qtPluginsManager.groups[callbackItem.id] = null;
      }
      if (callbackItem.temp && callbackItem.temp.length) {
        callbackItem.temp.forEach((tempItem) => {
          if (qtPluginsManager.plots[tempItem.id]) {
            qtPluginsManager.plots[tempItem.id].remove();
            qtPluginsManager.plots[tempItem.id] = null;
          }
        });
      }
      if (callbackItem.type === 6) this.regionalThemeToMap({ callbackItem, visible: false })
    });
    this.MS.endBatch()
  }

  // public static final Integer ROOT_PLOT_TYPE = 2000;
  // public static final String ROOT_PLOT_NAME = "标绘图";
  // public static final Integer ROOT_SETUP_TYPE = 3000;
  // public static final String ROOT_SETUP_NAME = "数据/体系";
  // public static final Integer ROOT_MONITORING_SITUATION_TYPE = 5000;
  // public static final String ROOT_MONITORING_SITUATION_NAME = "监控态势";
  // public static final Integer ROOT_REGIONAL_TOPICS_TYPE = 6000;
  // public static final String ROOT_REGIONAL_TOPICS_NAME = "区域专题";
  // public static final Integer ROOT_FLOATING_INFORMATION_TYPE = 7000;
  // public static final String ROOT_FLOATING_INFORMATION_NAME = "浮动信息";
  // // 场景
  // public static final Integer SCENARIO_TYPE = 1;
  // // 标绘
  // public static final Integer PLOT_TYPE = 2;
  // // 体系
  // public static final Integer SETUP_TYPE = 3;
  // // 作战数据
  // public static final Integer COMBAT_SET_TYPE = 4;
  // // 监控态势
  // public static final Integer MONITORING_SITUATION_TYPE = 5;
  // // 区域专题
  // public static final Integer REGIONAL_TOPICS_TYPE = 6;
  // // 浮动信息
  // public static final Integer FLOATING_INFORMATION_TYPE = 7;
  // // 体系子系统
  // public static final Integer SETUP_SUBSYSTEM_TYPE = 8;

  // 节点内
  // 0：未知；1、专题/root图层节点；2、图层节点；3、标绘节点；4、组合编组节点；5、父子编组节点

  refreshTreeDataPlot (noOther) {
    this.MS.beginBatch()
    this.changeGroupName()
    for (let i in this.treeDataMap) {
      const callbackItem = this.treeDataMap[i]
      const visible = this.P.controls.treeNodeShowIds.includes(callbackItem.id)
      const isLock = this.P.controls.lockIds.includes(callbackItem.id)
      if ((callbackItem.type === 4 || callbackItem.type === 5)) this.groupToMap({ callbackItem, isLock })
      else if (callbackItem.style) this.styleToMap({ callbackItem, visible, isLock })
      else if (callbackItem.temp && callbackItem.temp.length) this.tempToMap({ callbackItem, visible })
      else if (callbackItem.type === 8001 && !noOther) this.eventThemeToMap({ visible })
      else if (callbackItem.type === 6 && !noOther) this.regionalThemeToMap({ callbackItem, visible })
    }
    this.MS.endBatch()
    qtPluginsManager.changePlotIdList = Object.keys(this.MS._objectMap)
    // this.METHODPASSAGE('aggregationEdit:ZE','setPlotState')
    // this.METHODPASSAGE('aggregationEdit:ZE','zoomHandle')
    this.CCU.refreshCountryColorPlot()
    return
  }

  regionalThemeToMap ({ callbackItem, visible }) {
    // if (visible) {
    //   qtPluginsManager.refs.qtRegionalThemes.$refs.qtRegionalThemesList.addRegionalThemeToMap(callbackItem.regionalId)
    // } else {
    //   qtPluginsManager.refs.qtRegionalThemes.$refs.qtRegionalThemesList.removeRegionalThemeFromMap(callbackItem.regionalId)
    // }
  }

  eventThemeToMap ({ visible }) {
    qtPluginsManager.refs.qtEventThemes.selectEventTheme(undefined, visible, true)
  }

  groupToMap ({ callbackItem, isLock }) {
    if (!qtPluginsManager.groups[callbackItem.id]) {
      let qtObjectId = callbackItem.id
      try {
        const styleId = JSON.parse(callbackItem.style)?.properties?.id
        styleId && (qtObjectId = styleId)
      } catch (e) {
        
      }
      qtPluginsManager.groups[callbackItem.id] = new QTMap.QTObjectManagementGroup(this.MS, { id: qtObjectId })
      qtPluginsManager.groups[callbackItem.id].qtPlotManageTreeId = callbackItem.id
      if (qtPluginsManager.plots[callbackItem.id]) {
        qtPluginsManager.groups[callbackItem.id].setMasterNode(qtPluginsManager.plots[callbackItem.id])
      }
    }
    qtPluginsManager.groups[callbackItem.id].geometryImmutable = isLock
  }
  changeGroupName () {
    const selectedPlot = this.DATAPASSAGE('plotManage', 'plotSelected')
    //引用标绘图
    if (this.plotId && this.imporPlotType) {
      selectedPlot.children.map(item => {
        if (item.type == 3) {
          qtPluginsManager.plots[item.id].groupName = this.plotId
        } else {
          if (item.children.length) {
            item.children.map(i => {
              qtPluginsManager.plots[i.id].groupName = this.plotId
            })
          }
        }
      })
    }
    //分配顺序层
    if (this.layerId && this.assignType) {
      if (selectedPlot.type == 3) {
        qtPluginsManager.plots[selectedPlot.id].groupName = this.layerId
      } else {
        if (selectedPlot.children.length) {
          selectedPlot.children.map(i => {
            qtPluginsManager.plots[i.id].groupName = this.layerId
          })
        }
      }
    }
  }
  styleToMap ({ callbackItem, visible, isLock }) {
    if (qtPluginsManager.plots[callbackItem.id]) {
      qtPluginsManager.plots[callbackItem.id].visible = visible
      this.setPlotZoomInfo({ plot: qtPluginsManager.plots[callbackItem.id], callbackItem })
    } else {
      try {
        const itemStyle = JSON.parse(callbackItem.style).properties
        qtPluginsManager.plots[callbackItem.id] = this.getPlot({ itemStyle, callbackItem })
        this.setPlotZoomInfo({ plot: qtPluginsManager.plots[callbackItem.id], callbackItem })
        qtPluginsManager.plots[callbackItem.id].visible = visible
        qtPluginsManager.plots[callbackItem.id].addToMap()
      } catch (e) {
        console.error(e)
      }
    }
    if (qtPluginsManager.plots[callbackItem.id]) qtPluginsManager.plots[callbackItem.id].geometryImmutable = isLock
    if (qtPluginsManager.groups[callbackItem.pid]) qtPluginsManager.groups[callbackItem.pid].addChild(qtPluginsManager.plots[callbackItem.id])
    return
  }

  setPlotZoomInfo ({ plot, callbackItem }) {
    this.MU.plotInitCallback(plot, (() => {
      // 基准比例尺
      plot.baseZoom = this.MU.filterBaseZoom(callbackItem.baseZoom)
      plot.attributes.qtPlotManageSetBaseZoom = callbackItem.baseZoom
      // 最小显示层级
      plot.minzoom = this.MU.filterMaxMinZoom(callbackItem.minZoom)
      // 最大显示层级
      plot.maxzoom = this.MU.filterMaxMinZoom(callbackItem.maxZoom)
      // 是否不依比例尺
      plot.fixScreenSize = callbackItem.fixScreenSize
      // 依比例尺的最大层级
      plot.scaleMaxZoom = typeof callbackItem.scaleMaxZoom === 'string' ? parseInt(callbackItem.scaleMaxZoom): callbackItem.scaleMaxZoom
      // 依比例尺的最小层级
      plot.scaleMinZoom = typeof callbackItem.scaleMinZoom === 'string' ? parseInt(callbackItem.scaleMinZoom): callbackItem.scaleMinZoom
    }))
  }

  getPlot ({ itemStyle, callbackItem }) {
    if (itemStyle.styles) this.U.eachTreeDataAndSet(itemStyle.styles, styleTreeItem => {
      styleTreeItem.visible = true
    })
    itemStyle.dataSourceName = undefined
    let itemPlot;
    if(itemStyle["from-object-id"] && itemStyle["to-object-id"]){
      itemPlot = new QTMap.QTConnectionObject(this.MS, itemStyle)
    }else{
      itemStyle.createSync = true
      itemPlot = new QTMap.QTMapObject(this.MS, itemStyle)
    }
    itemPlot.qtPlotManageTreeId = callbackItem.id

    return itemPlot
  }

  tempToMap ({ callbackItem, visible }) {
    for (let i = 0; i < callbackItem.temp.length; i++) {
      const plotTempItem = callbackItem.temp[i]
      if (qtPluginsManager.plots[plotTempItem.id]) {
        qtPluginsManager.plots[plotTempItem.id].visible = visible
      } else {
        if (visible) {
          qtPluginsManager.plots[plotTempItem.id] = this.getPlot({ itemStyle: plotTempItem, callbackItem })
          this.setPlotZoomInfo({ plot: qtPluginsManager.plots[plotTempItem.id], callbackItem })
          qtPluginsManager.plots[plotTempItem.id].addToMap()
          if (qtPluginsManager.plots[plotTempItem.id]._options.attributes.hasOwnProperty('movable')) {
            if (!qtPluginsManager.plots[plotTempItem.id]._options.attributes.movable) {
              qtPluginsManager.plots[plotTempItem.id].geometryImmutable = true;
            }
          }
          if (callbackItem.props.additionalInfo) {
            qtPluginsManager.changePlotStyleSet[plotTempItem.id] = JSON.parse(callbackItem.props.additionalInfo)
          } else if (callbackItem.props.displayConfiguration) {
            qtPluginsManager.changePlotStyleSet[plotTempItem.id] = JSON.parse(callbackItem.props.displayConfiguration)
          }
        }
      }
    }
    return
  }
}

export { plotManageTree }