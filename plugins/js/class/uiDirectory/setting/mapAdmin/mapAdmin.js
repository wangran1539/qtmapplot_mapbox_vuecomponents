import { uiBase } from '@p/js/class/ui/ui.js'
import { mapAdminApi } from './api'

class mapAdmin extends uiBase{
    constructor({ QP }){
        super({ QP })
        this.rtti = 'mapAdmin'
        this.emitConfig = {
            refreshMapStyleList:'mapStyle',//地图样式列表刷新
            isActiveChange:'isActive',//当前地图样式选中id改变
            getUserStyleDataChange:'getUserStyleData',//当前地图状态改变
            getAllMapStyleList:'allMapStyleList',//所有的地图样式
            userAllTreeDataList:'treeData', //树形结构数据列表
            userChildrenTreeSetData:'controls', //树形结子节点操作字段
            classTypeChange:'classType',//当前地图样式选中classType改变
            proModeStyle: 'proMode', //地图投影模式
            dimSwitchStyleChange: 'dimSwitch', //地图标号二三维模式
            pitchStyleChange: 'pitch', //地图倾斜角度
            highRiseVerticalChange:'heightObj', //地图高程改变
            getMapProModeOptionList:'mapProModeOption',//地图投影模式列表
            getLastMapInfo:"lastMapInfo",  //获取上一次的用户信息
        }
        this.H = new mapAdminApi({ QP, parent: this })

        this.lastMapInfo = null
        this.mapStyle = null

        // 所有地图样式的列表
        this.allMapStyleList = []
        // 当前地图样式选中id
        this.isActive = ''
        // 当前地图状态
        this.getUserStyleData = { "projectionMode": '墨卡托', "styleId": '' }
        //地图数据列表类型参数
        this.classType = '0'
        //地图数据树节点子节点中的字段等数据
        this.controls={
            expandIds: [],  //判断是否有这个属性做展开
            treeNodeShowIds:[], //判断是否有这个属性做选中判断
        },
        // 传给树节点的所有数据
        this.treeData = []
        // 树节点每一层的index
        this.treeIndex = null
        // 存放所有选中check框id的数组
        this.params=[] 
        //当前地图投影是哪一个
        this.proMode = ""
        //标号二三维
        this.dimSwitch = "立体"
        //三维高程
        this.heightObj = { highRiseVerticalVisible: false, highRiseVertical: 1.5 }
        //地图倾斜角度
        this.pitch = 0
        // 地图
        this.mapProModeOption = [
            {
                url:'map_mkt',
                label:'墨卡托'
            },
            {
                url:'map_jwd',
                label:'经纬度'
            },
            // {
            //     url:'qtMapStyleLonLat',
            //     label:'北极投影'
            // },
            {
                url:'map_qt',
                label:'三维地球'
            },
        ]

        this.getMapStyleList()
        
        this.initMapEvents();
        this.saveMapDataTimer = null
    }
    //初始化添加地图事件，地图变更时修改相应参数
    initMapEvents(){
      let timer = null
      this.M.on('moveend',(e)=>{
        if(timer) clearTimeout(timer);
        timer = setTimeout(() => {
          const center = mapSDK.getCenter();
          const zoom =  mapSDK.getZoomLevel();
          const mapStyleInfo = this.getUserMapStutesFromLocalStorage();
          if(mapStyleInfo){
            mapStyleInfo.zoom = zoom;
            mapStyleInfo.center = center;
            this.setUserMapStutesToLocalStorage(mapStyleInfo);
          }else{
            this.changeGetUserStyleData({center,zoom})
          }
        }, 1000);
      })
    }
    // 将用户选择的地图样式和投影模式保存在数据库
    changeGetUserStyleData(param){
        this.getUserStyleData = { ...this.getUserStyleData, ...param }
        clearTimeout(this.saveMapDataTimer);
        this.saveMapDataTimer = setTimeout(() => {
          this.H.saveMapData(this.getUserStyleData)
        }, 1000);
        // 把当前状态记录至缓存
        this.setUserMapStutesToLocalStorage(this.getUserStyleData)
        this.emit('getUserStyleDataChange')
    }

    setUserMapStutesToLocalStorage(map_style){
      let scenseId = this.METHODPASSAGE('animationEditPlay','getScenesId')
      localStorage.setItem('mapStyleInfo',JSON.stringify({
        scenseId,
        map_style
      }))
    }
    getUserMapStutesFromLocalStorage(){
      const scenseId = this.METHODPASSAGE('animationEditPlay','getScenesId')
      const data = localStorage.getItem('mapStyleInfo');
      const mapStyleObj = data ? JSON.parse(data) : null;
      if(!mapStyleObj || mapStyleObj.scenseId !== scenseId){
        this.removeUserMapStutesFromLocalStorage()
        return null
      }
      return mapStyleObj.map_style
    }
    removeUserMapStutesFromLocalStorage(){
      localStorage.removeItem('mapStyleInfo');
    }

    changeMapStyleClick(data,index){
        this.changeMapStyle(data,this.allMapStyleList)
        this.changeIsActive(data.id)
        this.changeGetUserStyleData({ styleId: data.id })
        this.getClassType(data.classType);
        this.getMapTreeDataList(this.classType)
        this.emit('classTypeChange')
    }
    getClassType(data){
        this.classType = data
    }

    changeIsActive(id){
        this.isActive = id
        this.emit('isActiveChange')
    }
    // 获取所有的地图样式列表
    getMapStyleList() {
        this.H.getMapStyleList().then(async (res) => {
            this.allMapStyleList = res.data.result
            this.emit('getAllMapStyleList')
            await this.METHODPASSAGE("plotManage", "getAllMapStyle")
            const map_style = this.DATAPASSAGE("plotManage", "mapStyleInfo").map_style
            if (map_style) {
                this.setLastMapInfo(map_style)
            } else {
                await this.getLastMapInfo()
                this.getMapTreeDataList(this.classType)
            }
        })
    }
    // 获取用户当前的地图样式信息
    async getLastMapInfo(){
        let res = await this.H.getMapStyleByUser()
        this.lastMapInfo = res.data.result
        // 如果执行成功说明用户选择过样式或投影模式 拿到数据赋值
        if(res.data.code == 200){ 
            this.changeIsActive(res.data.result.styleId)
            this.getUserStyleData = res.data.result
            this.getUserClasstype()
            this.changeMapModel(res.data.result.projectionMode)
            this.changeDimSwitch(res.data.result.dimSwitch)
            this.changeHeight({highRiseVertical:res.data.result.highRiseVertical,highRiseVerticalVisible:res.data.result.highRiseVerticalVisible})
            if(res.data.result?.extData && res.data.result.extData.outListSelectNodeIds){
              this.METHODPASSAGE("animationEditPlay","changeOutListSelectNodeId",res.data.result.extData.outListSelectNodeIds,false);
            }
            
        }else{
            this.changeIsActive(this.allMapStyleList[0].id)
            this.getUserStyleData = { styleId: this.allMapStyleList[0].id }
            this.proMode = this.mapProModeOption[0].label
            this.classType = '0'
            this.dimSwitch = '立体'
            this.heightObj =  { highRiseVerticalVisible:false,highRiseVertical:1.5 }
        }
        this.emit('getMapProModeOptionList')
        this.emit('getLastMapInfo')
    }

    async setLastMapInfo(info) {
        if (!info) return
        if (!this.lastMapInfo) {
            let res = await this.H.getMapStyleByUser()
            this.lastMapInfo = res.data.result
        }
        const mapStyleInfo = this.getUserMapStutesFromLocalStorage();
        //如果有缓存，优先使用缓存
        if(mapStyleInfo){
          info = mapStyleInfo
        }
        this.lastMapInfo = Object.assign(this.lastMapInfo, info);
        this.changeIsActive(this.lastMapInfo.styleId)
        this.getUserStyleData = this.lastMapInfo
        this.getUserClasstype()
        let newStyleData = this.allMapStyleList.find(item=>item.id === this.lastMapInfo.styleId)
        this.changeMapStyle(newStyleData, this.allMapStyleList)
        this.getMapTreeDataList(this.classType,this.lastMapInfo.controls)
        this.changeMapModel(this.lastMapInfo.projectionMode)
        this.changeDimSwitch(this.lastMapInfo.dimSwitch)
        this.changeHeight({ highRiseVertical: this.lastMapInfo.highRiseVertical, highRiseVerticalVisible: this.lastMapInfo.highRiseVerticalVisible })
        this.changeCenter(this.lastMapInfo.center)
        this.changeZoom(this.lastMapInfo.zoom)
        this.changePitch(this.lastMapInfo.pitch)
        this.emit('getMapProModeOptionList')
        this.emit('getLastMapInfo')
    }

    changeCenter(center) {
        if(center && center.length) this.M.setCenter(center)
    }

    changeZoom(zoom) {
        if(zoom) this.M.setZoom(zoom)
    }

    changePitch(pitch) {
        if ([null, undefined].includes(pitch)) return
        this.pitch = pitch
        this.M.setPitch(pitch);
        this.emit("pitchStyleChange")
    }

    //遍历所有地图样式 获取当前的classType是什么
    getUserClasstype(){
        this.allMapStyleList.forEach(item =>{
            if(item.id === this.getUserStyleData.styleId){
                this.classType = item.classType
            }
        })
    }

    refreshMapStyleList(val){
        this.mapStyle = val
        // 调用获取地图样式的接口并复制到this上
        this.emit('refreshMapStyleList')
    }

    changeMapStyle(newStyleData,allStyleData){
        // 找到上一次的样式
        // 参数会把新样式传过来
        let  preStyleId = qtPluginsManager.QP.uiInstancesMap.animationEditPlay&&qtPluginsManager.QP.uiInstancesMap.animationEditPlay.AMSC.playMapStyleId? qtPluginsManager.QP.uiInstancesMap.animationEditPlay.AMSC.playMapStyleId:this.lastMapInfo.styleId
        let oldStyle
        if (allStyleData.filter((r) => r.id ==preStyleId)[0] && allStyleData.filter((r) => r.id == preStyleId)[0].styles) {
            oldStyle= JSON.parse(allStyleData.filter((r) => r.id == preStyleId)[0].styles);
        }
        let newStyle = JSON.parse(newStyleData.styles)
        if(!oldStyle){
            oldStyle = newStyle
        }
        this.MU.changeMapStyle({newStyle,oldStyle,newStyleData })
    }

    changeMapType(label){
        this.MU.changeMapType(label)
    }

    //获取地图数据树形结构的列表
    async getMapTreeDataList(classType,controls){
        let param = { classType };
        
        const treeRes = await this.H.getMapDataTreeList(param)
        // 这里获取默认的所有的数据列表
        this.treeData = treeRes.data.result.children;
        if (!controls) {
            const res = await  this.H.getMapDataCheckData(param)
            // 这里获取用户勾选的单选框的id
            this.controls.treeNodeShowIds = res.data.result;
            //更新地图图层缓存
            const mapStyleInfo = this.getUserMapStutesFromLocalStorage();
            if(mapStyleInfo){
              mapStyleInfo.controls = this.controls;
              this.setUserMapStutesToLocalStorage(mapStyleInfo);
            }
        } else {
            this.controls.treeNodeShowIds = controls.treeNodeShowIds;
        }
        //递归为树结构选中状态赋值
        this.upDataTreeWithMinMax(this.treeData,this.controls.treeNodeShowIds)
        this.treeData.forEach(treeDataItem => {
            // 判断子节点中的状态是否是全都是已选 给根节点添加选中状态
            const everyIsTrue = (value) => value.select
            treeDataItem.select = treeDataItem.children.every(everyIsTrue)
        })
        this.treeData.forEach((item) => {
            if (item.children) {
                item.children.forEach((r) => {
                    if (!r.select) {
                        this.layerCheck(r, false);
                    } else {
                        this.layerCheck(r, true);
                    }
                });
            }else{
                if (!r.select) {
                    this.layerCheck(item, false);
                } else {
                    this.layerCheck(item, true);
                }
            }
        });
        this.emit('userAllTreeDataList')
        this.emit('userChildrenTreeSetData')
        
    }

    // 递归循环数据 将maxLayer minLayer check值添加到树结构中
    upDataTreeWithMinMax(treeData,arr){
        const arrMap = arr.reduce((acc,item) =>{
            acc[item.styleMapId] = {
                maxLayer:item.maxLayer,
                minLayer:item.minLayer,
                select:item.selected,
                dataId:item.id
            }
            return acc
        },{})
       function traverse(node){
            if(arrMap[node.id]){
                node.maxLayer = arrMap[node.id].maxLayer
                node.minLayer = arrMap[node.id].minLayer
                node.select = arrMap[node.id].select == 1 ? true : false
                node.dataId = arrMap[node.id].dataId
            }
            if(node.children && node.children.length>0){
                node.children.forEach(traverse)
            }
        }
        treeData.forEach(traverse)
    }


    //图层勾选
    layerCheck(data, check) {
        let layers = data.layers;
        if (layers) {
            layers = layers.split(",");
            layers.forEach((item) => {
                try {
                    this.setLayerVisible(item, check);
                } catch (error) {
                    console.error(error);
                }
            });
        }
    }

    //图层显隐控制
    setLayerVisible(id, visible = true) {
        let timer = setInterval(() => {
            if (!this.MS.loadComplete) {} 
            else {
                clearInterval(timer);
                if (this.M.getLayer(id)) {
                    this.M.setLayoutProperty(id,"visibility",visible ? "visible" : "none");
                    let layersIds = QTMap.QTAdvancedMapUtils.lineSegmentTruncationUtils.geoLayerIds;
                    let layerIdIndex = layersIds.indexOf(id);
                    if (visible) {
                        if (layerIdIndex === -1) {
                            layersIds.push(id);
                        }
                    } else {
                        if (layerIdIndex > -1) {
                            layersIds.splice(layerIdIndex, 1);
                        }
                    }
                    if (QTMap &&  QTMap.QTAdvancedMapUtils && QTMap.QTAdvancedMapUtils.lineSegmentTruncationUtils) {
                        QTMap.QTAdvancedMapUtils.lineSegmentTruncationUtils.setGeoLayerIds(
                            layersIds
                        );
                    } else {
                        console.warn("边界提取工具加载失败");
                    }
                } else {
                    console.warn(`图层${id}不存在于地图上，无法设置样式！`);
                }
            }
        }, 20);
    }

    // 地图数据树形结构操作模块
    //点击打开树形结构中的子节点
    ExpandClick(item) {
        if (this.controls.expandIds.includes(item.id)) {
            this.controls.expandIds = this.controls.expandIds.filter((i) => i !== item.id);
            return;
        }
        if (item.children && item.children.length) {
            this.ExpandClick(item.children);
        }
        this.controls.expandIds.push(item.id);
    }

    //复选框状态改变事件
    itemSelectChange (flag, item,treeIndex) {
        if(item.isLayer == 1){   //选中子节点
            this.childSelectChange(treeIndex,flag,item)
        }else if(item.isLayer === 0){   //选择根节点
            item.indeterminate = false;
            item.children =  this.childNodeAllSelect(item.children,flag,item)
        }
    }

    //子节点选中状态改变,加入半选中状态
    childSelectChange (treeIndex,flag,checkItem) {
        this.treeData[treeIndex].indeterminate = false;
        if(!flag){
            this.treeData[treeIndex].select = false;
            let children = this.treeData[treeIndex].children;
            if(children && children.length > 0){
                for(let i = 0; i < children.length; i++){
                    let item = children[i];
                    if(item.select){
                        this.treeData[treeIndex].indeterminate = true;
                        break;
                    }
                }
            }
        }else{
            let children = this.treeData[treeIndex].children;
            if(children && children.length > 0){
                for(let i = 0; i < children.length; i++){
                    let item = children[i];
                    if(item.select){
                        this.treeData[treeIndex].indeterminate = true;
                        break;
                    }
                }
            }
            this.treeData[treeIndex].select = this.treeData[treeIndex].children.every(item => item.select)
            if(this.treeData[treeIndex].select){
                this.treeData[treeIndex].indeterminate = false;
            }
        }
        this.checkChange(checkItem);
    }
    //子节点全部选中
    childNodeAllSelect (list, flag,items) {
        this.checkChange(items);
        return list.map(item => {
        item.select = flag
        if (item.children && item.children.length > 0) {
            item.children = this.childNodeAllSelect(item.children, flag)
        }
        return item
        })
    }

    checkChange(item){
        if(item.isLayer == 1){
            this.layerCheck(item, item.select);
        }else if(item.isLayer == 0){   //选择根节点
            let childNode = item.children;
            childNode.forEach((childitem) => {
                this.layerCheck(childitem, item.select);
            });
        }
        setTimeout(() => {
            this.checkChangeUpdate()
        }, 0);
    }

    checkChangeUpdate(){
        this.params = []
        this.treeData.forEach((res) => {
            let param = {styleMapId: res.id,selected:res.select ? 1 : 0};
            this.params.push(param);
            if(res.children && res.children.length>0){
                res.children.forEach(item =>{
                    let param = {
                        styleMapId: item.id,
                        maxLayer:item.maxLayer,
                        minLayer:item.minLayer,
                        selected:item.select ? 1 : 0
                    };
                    this.params.push(param);
                })
            }
        });
        this.controls.treeNodeShowIds=this.params
        //更新地图图层缓存
        const mapStyleInfo = this.getUserMapStutesFromLocalStorage();
        if(mapStyleInfo && mapStyleInfo.controls){
          mapStyleInfo.controls.treeNodeShowIds = this.controls.treeNodeShowIds;
          this.setUserMapStutesToLocalStorage(mapStyleInfo);
        }
        this.H.saveOrUpdateBatches({ 
        classType: this.classType,
        list: this.params,
        }).then(res =>{})
    }
    // 地图投影模块
    //选择地图投影模式
    changeMapModel(data){
        this.proMode = data
        this.changeMapType(data)
        // this.changeGetUserStyleData({projectionMode: data})
        this.emit('proModeStyle')
    }

    changeDimSwitch(type) {
        this.dimSwitch = type;
        this.MS.set3dMode(this.dimSwitch === '立体')
        this.emit("dimSwitchStyleChange")
    }

    //高程垂直保存到数据库
    changeHeight(data) {
        this.heightObj = data
        this.emit("highRiseVerticalChange")
        if (data.highRiseVerticalVisible) {
            this.M.setTerrain({
                source: "terrain-rgb",
                exaggeration: data.highRiseVertical
            })
        } else {
            this.M.setTerrain()
        }
    }

    
}
export { mapAdmin }