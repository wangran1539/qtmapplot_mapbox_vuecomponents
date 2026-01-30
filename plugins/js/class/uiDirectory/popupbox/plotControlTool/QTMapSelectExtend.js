import { uiBase } from '@p/js/class/ui/ui.js'
import { Message } from 'element-ui'

//多选扩展
class QTMapSelectExtend extends uiBase {
  constructor({ QP, parent }) {
    super({ QP })
    this.P = parent
    this.rtti = 'QTMapSelectExtend'
    this.PM = this.P.QP.uiInstancesMap.plotManage
  }

  // 对象序列化
  objToJson (obj) {
    if (obj.rtti === 'QTMapObject') {
      let itemJson = obj.toJson(true).properties
      itemJson.fixScreenSize = obj.fixScreenSize
      itemJson.baseZoom = obj.baseZoom
      itemJson.maxzoom = obj.maxzoom
      itemJson.minzoom = obj.minzoom
      itemJson.scaleMaxZoom = obj.scaleMaxZoom
      itemJson.scaleMinZoom = obj.scaleMinZoom
      itemJson.id = null
      itemJson.objectId = null
      if (itemJson.styles) this.U.eachTreeData({
        tree: itemJson.styles, callback: (item) => {
          item.id = null
          item.objectId = null
        }
      })
      return itemJson
    } else if (obj.rtti === 'QTObjectManagementGroup') {
      let masterNode = false
      let masterNodeId = 'false'
      if (obj.masterNode) {
        masterNodeId = obj.masterNode.id
        masterNode = this.objToJson(obj.masterNode)
      }
      let itemJson = []
      obj.childNodes.forEach(ci => {
        if (ci.id !== masterNodeId) itemJson.push(this.objToJson(ci))
      })
      return {
        rtti: 'QTObjectManagementGroup',
        childNodes: itemJson,
        masterNode
      }
    }
  }

  _getAllSelectObjs () {
    const copyList = []
    this.MS._selectSet.objectArray.forEach(item => {
      if (item.rtti === 'QTMapObject') {
        copyList.push(item)
      }
      if (item.rtti === 'QTObjectManagementGroup') {
        copyList.push(item)
      }
    })
    return copyList
  }
  // 获取多控制点中心
  getControlPointsCenter (controlPointsList) {
    let lngList = [], latList = []
    controlPointsList.forEach(item => {
      if (Array.isArray(item[0])) {// 线物体
        if (Array.isArray(item[0][0])) {
          item.forEach(ci => {
            ci.forEach(cici => {
              lngList.push(cici[0])
              latList.push(cici[1])
            })
          })
        } else {
          item.forEach(ci => {
            lngList.push(ci[0])
            latList.push(ci[1])
          })
        }
      } else {// 点物体
        lngList.push(item[0])
        latList.push(item[1])
      }
    })
    const maxLng = Math.max(...lngList)
    const minLng = Math.min(...lngList)
    const maxLat = Math.max(...latList)
    const minLat = Math.min(...latList)
    const centerPoint = [(maxLng + minLng) / 2, (maxLat + minLat) / 2,]
    return { centerPoint, maxLng, minLng, maxLat, minLat }
  }
  // 按偏移计算控制点
  moveControlPoints (controlPoints, offset) {
    var returnControlPoints = []
    if (Array.isArray(controlPoints[0])) {
      if (Array.isArray(controlPoints[0][0])) {
        for (let i = 0; i < controlPoints.length; i++) {
          let itemList = []
          for (let j = 0; j < controlPoints[i].length; j++) {
            const pt = controlPoints[i][j]
            itemList.push([pt[0] + offset[0], pt[1] + offset[1]])
          }
          returnControlPoints.push(itemList)
        }
      } else {
        // 线物体
        for (let i = 0; i < controlPoints.length; i++) {
          const pt = controlPoints[i]
          returnControlPoints.push([pt[0] + offset[0], pt[1] + offset[1]])
        }
      }
    } else {
      // 点物体
      returnControlPoints = [controlPoints[0] + offset[0], controlPoints[1] + offset[1]]
    }
    return returnControlPoints
  }
  _getControlPointsList () {
    let controlPoints = []
    this.copyTarget.forEach(item => {
      if (item.rtti === 'QTMapObject') {
        controlPoints.push(item.controlPoints)
      }
      if (item.rtti === 'QTObjectManagementGroup') {
        item.childNodes.forEach(ci => {
          controlPoints.push(ci.controlPoints)
        })
      }
    })
    return controlPoints

  }
  //剪切对象--剪切的入口
  cutSelectObj () {
    this.copyAllSelect()
    this.isDelCopyObj = true
  }
  //复制
  copyAllSelect () {
    localStorage.removeItem('selectLabelLayerGroup_copy');
    const copyList = this._getAllSelectObjs()
    this.copyTarget = copyList
    this.isDelCopyObj = false
    // //如果是多选进入
    this.getSelectionTreeData()
  }

  // 通过缓存，获取被选中的组信息
  async getSelectionTreeData () {
    let selectIds = this.DATAPASSAGE("plotManage","treeNodeSelectIds")
    if (!selectIds) return;
    let treeData = this.PM.treeData[0].children;
    //获取被选中的数据当前item以及所在的层级path 
    let selectedObjArr = [];
    selectIds.forEach(it => {
      this.recursionGetData(it, treeData, selectedObjArr);
    })

    //获取pathArr 
    let pathArr = [];
    selectedObjArr.forEach(it => {
      pathArr.push(it.key)
    })

    // 按长度排序，最短路径在前
    const sortedPaths = [...pathArr].sort((a, b) => a.length - b.length)
    // 使用set存储所有路径
    const pathSet = new Set(sortedPaths);
    const result = [];
    // 遍历检查每条路径
    outer: for (const path of sortedPaths) {
      const segments = path.split('/');
      // 检查当前路径的所有直接父路径是否存在于集合中
      for (let i = segments.length - 1; i > 0; i--) {
        const parentPath = segments.slice(0, i).join('/')
        if (pathSet.has(parentPath)) {
          continue outer;
        }
      }
      result.push(path)
    }
    //获取新的item合集
    let itemArr = [];
    selectedObjArr.forEach(it => {
      if (result.includes(it.key)) {
        itemArr.push(it.item)
      }
    })
    localStorage.setItem("selectLabelLayerGroup_copy", JSON.stringify({
      isCopy: true,
      data: itemArr
    }))
  }
  //递归获取被选中id对应的data
  recursionGetData (id, childrenArr, selectedObjArr, pid = '') {
    pid = pid ? pid + '/' + childrenArr[0].pid : childrenArr[0].pid
    childrenArr.some(item => {
      if (item.id === id) {
        pid = pid + '/' + item.id
        selectedObjArr.push({
          key: pid,
          item: JSON.parse(JSON.stringify(item))
        })
        // console.log(pid, "item=>", item.name);
        pid = ''
        //退出循环
        return true;
      } else if (item.children.length > 0) {
        this.recursionGetData(id, item.children, selectedObjArr, pid)
      }
    })
    return;
  }

  //粘贴标会图层组
  async pasteSelectLabelLayerGroup (testData, parentId = 0) {
    let isDelCopyObj = this.isDelCopyObj 
    testData.forEach(item => {
      let id = this.U.uuid();
      //获取最新getRootNodeById 
      let nameNum = this.PM.PMC.getPlotNameNum(parentId)
      if (item.type == '2') {
        let data = {
          id,
          name: item.name + '  ' + nameNum,
          pid: parentId,
          rootId: item.rootId,
          type: item.type
        };
        //调取保存标绘图的方法
        this.PM.PMT.tdAdd([data])
        this.PM.changeTreeNodeShowIds([id], true)
        this.PM.changeExpandIds([id], true)
      } else if (item.type == '3') {
        let itemObj = qtPluginsManager.plots[item.id];
        localStorage.setItem('selectLabel_pid', parentId);
        this.copyTarget = [itemObj]
        this.removeBindObjects();
        this.repeatSelectObj(this.copyTarget);

        this.isDelCopyObj = isDelCopyObj
      }
      if (Array.isArray(item.children) && item.children.length > 0) {
        let currentPid = item.type == '1' ? this.PM.activateThematicMapId : id;
        this.pasteSelectLabelLayerGroup(item.children, currentPid)
      }
    })
  }
  //粘贴对象---粘贴的入口
  async pasteSelectObj ( pid ) {
    //首先判断是否是复制的组
    pid = pid || this.PM.activateThematicMapId 
    let labelLayerGroup = localStorage.getItem('selectLabelLayerGroup_copy');
    let beCoptData = labelLayerGroup ? JSON.parse(labelLayerGroup) : ''
    if (beCoptData && beCoptData.data && beCoptData.isCopy) {
      await this.pasteSelectLabelLayerGroup(beCoptData.data, pid);
      return
    }
    this.pasteSelectObjFun();
  }

  async removeBindObjects(){
    if (!this.isDelCopyObj) return
    this.isDelCopyObj = false
    this.MS._commandManager.do(new QTCommandRemove(this.MS).bindObjects(this.copyTarget));
  }
  async pasteSelectObjFun () {
    if (this.copyTarget && this.copyTarget.length) {
      await this.removeBindObjects()
      //获取中心坐标
      const centerPt = [this.M.getCenter().lng, this.M.getCenter().lat]
      const controlPointsList = this._getControlPointsList()
      const copyCenterPt = this.getControlPointsCenter(controlPointsList).centerPoint
      const centerOffset = [centerPt[0] - copyCenterPt[0], centerPt[1] - copyCenterPt[1]]
      this._offsetCommondAdd(this.copyTarget, centerOffset)
    }
  }


  getMapObject (json, item) {
    let itemObj = new QTMap.QTMapObject(this.MS, json)
    itemObj.fixScreenSize = json.fixScreenSize
    itemObj.baseZoom = json.baseZoom
    itemObj.maxzoom = json.maxzoom
    itemObj.minzoom = json.minzoom
    itemObj.scaleMaxZoom = json.scaleMaxZoom
    itemObj.scaleMinZoom = json.scaleMinZoom
    return itemObj
  }
  _offsetCommondAdd (list, offset) {
    if (!this.DATAPASSAGE("plotManage", "activateThematicMapId")) {
      Message({ type: 'warning', message: '请激活标绘图!' })
      return
    }
    let plotObjs = []
    let groups = []
    list.forEach(item => {
      let itemJson = this.objToJson(item)
      if (itemJson.rtti === 'QTObjectManagementGroup') {
        let groupObj = new qtmap.QTObjectManagementGroup(this.MS)
        itemJson.childNodes.forEach(ci => {
          ci.controlPoints = this.moveControlPoints(ci.controlPoints, offset)
          const itemObj = this.getMapObject(ci, item)
          groupObj.addChild(itemObj)
        })
        if (itemJson.masterNode) {
          itemJson.masterNode.controlPoints = this.moveControlPoints(itemJson.masterNode.controlPoints, offset)
          const itemObj = this.getMapObject(itemJson.masterNode, item)
          groupObj.setMasterNode(itemObj)
        }
        groups.push(groupObj)
        plotObjs.push(...groupObj.childNodes)
      } else {
        itemJson.controlPoints = this.moveControlPoints(itemJson.controlPoints, offset)
        const itemObj = this.getMapObject(itemJson, item)
        plotObjs.push(itemObj)
      }
    })
    groups.forEach(i => {
      i.childNodes.forEach(j => {
        j.addToMap()
      })
    })
    if(plotObjs.length){
      this.MS._commandManager.do(new QTCommandAdd(this.MS).bindObjects(plotObjs));
    }
    if(groups.length){
      this.MS._commandManager.do(new QTCommandObjectGroupAdd(this.MS).bindObjects(groups));
    }
    // 上面的do会因为异步函数的原因导致setObjects的调用顺序在下面的代码之后，这样会使选择集错误设置
    // 所以加了一个没有时间的延时，用于纠正调用顺序
    setTimeout(()=>{
      this.MS._selectSet.setObjects([...groups, ...plotObjs])
    })
  }

  //重复对象--重复的入口
  repeatSelectObj (repeatList) {
    repeatList = repeatList || this._getAllSelectObjs()
    if (repeatList && repeatList.length) {
      const pixelBBox = this.getObjectsPixelBoundaryBox(repeatList)
      const bboxMax = this.M.unproject(pixelBBox.max)
      const bboxMin = this.M.unproject(pixelBBox.min)
      const lnglatWidth = bboxMax.lng - bboxMin.lng
      const lnglatHeight = bboxMin.lat - bboxMax.lat
      let lnglatOffset = []
      if (lnglatWidth > lnglatHeight) {//移动到下方
        lnglatOffset = [0, lnglatHeight * -1]
      } else if (lnglatWidth <= lnglatHeight) {//移动到右侧
        lnglatOffset = [lnglatWidth, 0]
      }
      this._offsetCommondAdd(repeatList, lnglatOffset)
    }
  }
  getObjectsPixelBoundaryBox (objects) {
    let boundarybox = undefined
    let objectList = []
    objects.forEach(item => {
      if (item.rtti === 'QTObjectManagementGroup') {
        objectList.push(...item.childNodes)
      } else {
        objectList.push(item)
      }
    })
    for (let i = 0; i < objectList.length; i++) {
      let object = objectList[i]
      const bbox = this.getObjectPixelBoundaryBox(object)
      const center = this.getObjectCenter(object)
      const centerPt = this.M.project(new mapboxgl.LngLat(center[0], center[1]))
      const minx = centerPt.x + bbox.min[0], maxx = centerPt.x + bbox.max[0]
      const miny = centerPt.y + bbox.min[1], maxy = centerPt.y + bbox.max[1]
      if (i == 0) {
        boundarybox = { min: [minx, miny], max: [maxx, maxy] }
      } else {
        if (minx < boundarybox.min[0]) boundarybox.min[0] = minx
        if (miny < boundarybox.min[1]) boundarybox.min[1] = miny
        if (maxx > boundarybox.max[0]) boundarybox.max[0] = maxx
        if (maxy > boundarybox.max[1]) boundarybox.max[1] = maxy
      }
    }
    return boundarybox
  }
  getObjectPixelBoundaryBox (object) {
    let _this = this
    const plotType = object.plotType
    if (plotType === "point" || plotType === "symbol" || plotType === 'marker') {
      const pixelBoundarybox = PlotMapUtils.deepClone(object.boundarybox)
      const maxPt = this.M.project(pixelBoundarybox.max)
      const minPt = this.M.project(pixelBoundarybox.min)
      const width = Math.abs(maxPt.x - minPt.x), height = Math.abs(maxPt.y - minPt.y)
      return { min: [-width / 2, -height / 2], max: [width / 2, height / 2] }
    } else {
      // 从geometry中获得boundarybox，最慢但是最准确。
      // 注意：如果仅从object._options.geometry，获得的可能仅仅是plotType处理后的坐标。
      // 所以需要从对应的style中获得geometry。更慢了一点。
      let bbox = null
      QTStyleGeneralVisitor(object._styleNodeManager.rootNode, function (style) {
        if (!style.geometry) return
        let sbox = _this.getBoundaryBoxForGeometry(style.geometry, function (coord) {
          const pt = _this.M.project(new mapboxgl.LngLat(coord[0], coord[1]))
          return [pt.x, pt.y]
        })
        if (sbox) {
          if (!bbox)
            bbox = { min: sbox.min.slice(), max: sbox.max.slice() }
          else {
            if (sbox.min[0] < bbox.min[0]) bbox.min[0] = sbox.min[0]
            if (sbox.max[0] > bbox.max[0]) bbox.max[0] = sbox.max[0]
            if (sbox.min[1] < bbox.min[1]) bbox.min[1] = sbox.min[1]
            if (sbox.max[1] > bbox.max[1]) bbox.max[1] = sbox.max[1]
          }
        }
      }).visit()
      if (bbox) {
        const width = Math.abs(bbox.max[0] - bbox.min[0]), height = Math.abs(bbox.max[1] - bbox.min[1])
        return { min: [-width / 2, -height / 2], max: [width / 2, height / 2] }
      }

      // 如果上述方法失败（基本不太可能），使用boundarybox计算。
      // 这里的boundarybox计算方法有问题，不能只用两点投影，可能会投影成一个长条。
      // 但是既然不太可能进入，不修改了，待有机会删除。
      bbox = object.boundarybox
      const minPt = this.M.project(new mapboxgl.LngLat(bbox.min[0], bbox.min[1]))
      const maxPt = this.M.project(new mapboxgl.LngLat(bbox.max[0], bbox.max[1]))
      const width = Math.abs(maxPt.x - minPt.x), height = Math.abs(maxPt.y - minPt.y)
      return { min: [-width / 2, -height / 2], max: [width / 2, height / 2] }
    }
  }
  getBoundaryBoxForGeometry (geometry, project) {
    // 通过判断coordinates第一个元素是否Array来判断是否调用project函数。
    // 抛弃了使用geometry.type来处理的方法，因为geometry.type可能是错的。。。
    // 其实这样写也更简单一些。
    let bbox = { min: [Number.MAX_VALUE, Number.MAX_VALUE], max: [-Number.MAX_VALUE, -Number.MAX_VALUE] }
    this._getBoundaryBoxForCoordinates(bbox, geometry.coordinates, project)
    return bbox
  }

  getObjectCenter (object) {
    if (object._options.plotType == "symbol" || object._options.plotType == "point" || object._options.plotType == "marker") {
      return PlotMapUtils.deepClone(object._options.geometry.coordinates)
    }
    const b = object.boundarybox
    return [(b.min[0] + b.max[0]) / 2, (b.min[1] + b.max[1]) / 2]
  }
  updateBbox (bbox, pt) {
    if (pt[0] < bbox.min[0]) bbox.min[0] = pt[0]
    if (pt[0] > bbox.max[0]) bbox.max[0] = pt[0]
    if (pt[1] < bbox.min[1]) bbox.min[1] = pt[1]
    if (pt[1] > bbox.max[1]) bbox.max[1] = pt[1]
  }
  _getBoundaryBoxForCoordinates (bbox, coordinates, project) {
    if (!coordinates || coordinates.length === 0) return
    if (Array.isArray(coordinates[0])) {
      for (let i = 0; i < coordinates.length; i++) {
        this._getBoundaryBoxForCoordinates(bbox, coordinates[i], project)
      }
    } else {
      let pt = project(coordinates)
      this.updateBbox(bbox, pt)
    }
  }
}

export { QTMapSelectExtend }
