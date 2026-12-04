import { uiBase } from '@p/js/class/ui/ui.js'

class battlefieldEnvironment extends uiBase{
    constructor({ QP }){
        super({ QP })
        this.rtti = 'battlefieldEnvironment'
        this.emitConfig = {
            keyChange:'key',//发布订阅
            getMappingGeographyData:'mappingGeographyTreeData', //获取测绘地理数据
            getTreeChildrenData:"treeChildrenData",
            getCheckIdList:"checkIdList",
            getMHTreeData:"treeMHDataList", //获取气象水文数据
            listInit:"bindListArr",//场景树列表初始化完成
            switchStatuChange:"switchStatu", //粒子动画效果改变了
        }
        this.mapStyleData = null 
        this.mrtMapStyleData = null 
        this.mapStyleDataList = {} // 这里放所有气象水文的集合
        //气象水文树结构
        this.treeMHDataList = null
        //当前选中的是哪一个气象水文 用于修改图层的颜色和透明度
        this.checkStyle ={
            match:null,
            checkIndex:null,
        }
        this.MHMapStyle = null
        this.mappingGeographyTreeData = []
        this.getMappingGeographyData()
        this.getMHTreeData()
        this.treeChildrenData = []
        // 这里是修改过的样式表的选择的数据
        this.changeStyleDataList = []
        //所有的子节点表数据
        this.allChildrenData = null
        this.refreshPlotByListSgInit = false
        //定时器
        this.timerIds = null;
        //需要勾选的数据的id
        this.checkIdList = []
        //用户的所有的自定义样式表
        this.userDefinedStyle = null
        this.bindListArr = null
        this.objectData = {}
        this.timeout = null
        this.userInfor = null
        //粒子动画效果开关
        this.switchStatu = null
    }
    //获取气象水文树结构数据
    getMHTreeData(){
        this.JU.battlefieldEnvironment.getMHClassData().then((resData) =>{
            this.JU.battlefieldEnvironment.getMappingGeographyStyleData().then((res) =>{
                const treeData = resData[0]
                const childrenALLData  = res.data.result.records;
                const arr = childrenALLData.filter(item => item.pid === treeData.id).sort((a, b) => Number(a.st_order) - Number(b.st_order));
                if (arr.length > 0 && !treeData.children) {
                    treeData.children = [...treeData.children || [], ...arr];
                }
                treeData.ExpandBtn = true
                treeData.children.forEach(element => {
                    if(element.style !== ''){
                        element.style = JSON.parse(element.style)
                    }
                    element.check = false
                });
                this.treeMHDataList = treeData
                this.emit('getMHTreeData');
            })
        })
    }
    // 通过正则获取到url中的instantiateId
    getMatch(val){
        //使用正则表达式匹配 ml 参数
        const regex = /ml%3A([^&]+)/;
        return val.match(regex);
    }
    // 气象水文数据页面加载的时候上图
    async refreshPlotByList(bindList){
        if(!bindList.length) return
        this.treeMHDataList.children.forEach((item,index)=>{
            const nameData = bindList.filter(bindListItem => bindListItem.bind_id === item.id);
            if(nameData.length){
                item.check = true
                this.getStyleData(item.id).then((res) =>{
                    //这里判断一下是走默认的数据  还是走自定义的数据
                    //自定义样式表
                    const styleData = res
                    //默认样式表
                    const defaultClassStyleData = this.getDefaultClassStyleData(item.id)
                    let itemUrl = null
                    let newColorArr = null
                    let match = null
                    if(styleData && styleData.length){
                        const object1 = item.style[0].$vars
                        const object2 = JSON.parse(styleData[0].style)
                        itemUrl = object2["url"]["default"]
                        newColorArr = object2["raster-color"]["default"]
                        match =  this.getMatch(itemUrl)
                        //修改默认样式为自定义样式
                        item.style[0].$vars = this.mergeStyleObjects(object1,object2)
                        //这里修改粒子开关状态
                        if(object2["particle-visibility"] && object2["particle-visibility"]["default"] === "none"){
                            this.switchStatu = false
                        }else{
                            this.switchStatu = true
                        }
                        this.emit('switchStatuChange');
                    }else{
                        //查找默认样式表
                        if(defaultClassStyleData.length && defaultClassStyleData[0].style){
                            itemUrl = item.style[0]["$vars"]["url"]["default"]
                            newColorArr = item.style[0]["$vars"]["raster-color"]["default"]
                            match =  this.getMatch(itemUrl)
                        }
                    }
                    //避免重复上图
                    if(!this.mapStyleDataList[nameData[0].bind_id]){
                        this.layerStyleWMSFunc(itemUrl,item.check,match[1],index,newColorArr,item,1)
                    }
                    const itemShowFlag = this.METHODPASSAGE('plotManage','getShowFlagByTreeId',nameData[0].id)
                    if(!itemShowFlag){
                        const config = this.mapStyleDataList[nameData[0].bind_id]
                        if(config){
                            config.remove()
                            delete this.mapStyleDataList[nameData[0].bind_id]
                        }
                    }
                })
            }
        })
        this.bindListArr = bindList
        this.emit('listInit');
    }
    //测绘地理数据页面加载的时候上图
    async refreshPlotByListSg(bindList){
        if(!bindList.length || this.refreshPlotByListSgInit) return
        //上图操作
        for (const bindListItem of bindList) {
            // 这里如果arr有数据说明是修改过样式的直接用样式数据就可以了  没有的话就从分类表中拿到数据 使用默认的样式
            // 获取默认样式表里的数据和自定义样式表中的数据
            //自定义样式表
            const styleData =  await this.getStyleData(bindListItem.bind_id)
            //默认样式表
            const defaultClassStyleData = this.getDefaultClassStyleData(bindListItem.bind_id)
            if(styleData && styleData.length){
                const object1 = JSON.parse(defaultClassStyleData[0].style)
                const object2 = JSON.parse(styleData[0].style)
                const style = object1
                style[0].$vars = this.mergeStyleObjects(object1[0].$vars,object2)
                if(!this.objectData[bindListItem.bind_id]){
                    const config = new QTMap.QTLayerConfig(mapSDK, style[0])
                    config.add({
                        id:styleData[0].style_id
                    })
                    this.objectData[styleData[0].style_id] = config
                }
            }else{
                //查找默认样式表
                if(defaultClassStyleData.length && defaultClassStyleData[0].style){
                    const style = JSON.parse(defaultClassStyleData[0].style)
                    if(!this.objectData[bindListItem.bind_id]){
                        const config = new QTMap.QTLayerConfig(mapSDK, style[0])
                        config.add({
                            id:defaultClassStyleData[0].id
                        })
                        this.objectData[defaultClassStyleData[0].id] = config
                    }
                }
            }
            this.checkIdList.push(bindListItem.bind_id)
            // 这里小眼睛返回的是false 就下图
            const itemShowFlag = this.METHODPASSAGE('plotManage','getShowFlagByTreeId',bindListItem.id)
            if(!itemShowFlag){
                const config = this.objectData[bindListItem.bind_id]
                if(config){
                    config.remove()
                    delete this.objectData[bindListItem.bind_id]
                }
            } 
        }
         // 这里勾选上图的数据
         this.emit('getCheckIdList');
    }
    //取消所有的勾选 在切换场景的时候使用
    delCheck(){
        this.checkIdList = []
        this.emit('getCheckIdList');
        this.treeMHDataList.children.forEach(item =>{
            item.check = false
        })
    }
    //通过styleid 和 userid 去查询修改样式表中是否有数据
    async getStyleData(styleId) {
        return new Promise((resolve, reject) => {
            const checkData = async () => {
                if (this.DATAPASSAGE('plotAttribute', 'aLLData')!==null) {
                    clearInterval(this.timerIds);
                    this.userDefinedStyle = await this.DATAPASSAGE('plotAttribute', 'aLLData');
                    const res = this.userDefinedStyle.filter(item => item.style_id === styleId);
                    resolve(res)
                } else {
                    this.timerIds = setTimeout(checkData, 600);
                }
            };
            checkData();
        });
    }
    //通过id查找默认样式表的默认数据
    getDefaultClassStyleData(id){
        const res = this.allChildrenData.data.result.records.filter(item => item.id === id);
        return res
    }
    layerStyleWMSFunc(url,check,match,checkIndex,styleColor,item,opacity) {
        this.checkStyle.match = match
        this.checkStyle.checkIndex = checkIndex
        const config = new QTMap.QTLayerConfig(mapSDK, item.style[0])
        if(check){
            let urls = null
            if(item.style[0]["$vars"]["url"]["type"] === "urlpath"){
                // lib 预编译时拿不到 process.env.VUE_APP_BASE_API，改用 configUrl.exportUrl（值为 prod-api，无前导斜杠）
                urls =`http://${document.location.host}/${configUrl.exportUrl}/${url}`
            }else{
                urls = item.style[0]["$vars"]["url"]["default"]
            }
            //const urls =`http://${document.location.host}/${configUrl.exportUrl}/${url}`
            config.add({
                opacity: opacity? opacity : 1,
                id:match,
                url:urls,
                gradient: styleColor
            })
            this.mapStyleDataList[item.id] = config
        }
    }
    removeStyle(item){
        if(this.mapStyleDataList[item.id]){
            const config = this.mapStyleDataList[item.id]
            config.remove()
            delete this.mapStyleDataList[item.id]
        }
    }
    //修改气象样式颜色调用事件
    gradientColorChange(item,index,e,opacity){
        const itemUrl = item.style[0]["$vars"]["url"]["default"]
        let newColorArr = this.getItemColor(item.style[0]) 
        if(e){
            newColorArr[index] = e
        }
        let rgbaColorList = []
        newColorArr.forEach((colorItem, index) =>{
            const rgbaColor = this.U.hexToRgba(colorItem, 1);
            const normalizedIndex = (index + 1) / newColorArr.length;
            rgbaColorList.push(normalizedIndex, rgbaColor);
        })
        for (let i = 0; i < rgbaColorList.length; i += 2) {
            rgbaColorList[i] = parseFloat(rgbaColorList[i]);
        }
        item.style[0]["$vars"]["raster-color"]["default"] = rgbaColorList
        //先下图旧的 再上新的
        const config = this.mapStyleDataList[item.id]
        config.remove()
        this.layerStyleWMSFunc(itemUrl,item.check,this.checkStyle.match,this.checkStyle.checkIndex,rgbaColorList,item,opacity)
        //更新完成以后把新的从场景解绑再绑定
        let nodes = [{ bind_id: item.id}]
        this.JU.scene.unBindNodesToScene(nodes,'meteorologyHydrology')
        this.JU.scene.bindNodesToScene(nodes,'meteorologyHydrology')
        //存进数据库
        this.updateSurveyingDataStyle(item,JSON.stringify(item.style[0].$vars))
    }
    //获取颜色列表
    getItemColor(colorList){
        if(!colorList) return
        const hexColorList = []
        let newColorList = colorList["$vars"]["raster-color"]["default"].filter((_,index) => index % 2 !== 0)
        newColorList.forEach(element => {
            const colorArr  = element.trim().replace(/^\s*rgba\(/,'')
            let parts = colorArr.split(/[\s,]+/)
            const rgbArr = parts.slice(0,3).map(Number)
            element = this.U.rgbToHex(rgbArr)
            hexColorList.push(element)
        });
        return hexColorList
    }
    async getNameById(id){
        while (!this.treeMHDataList) {
            await new Promise(resolve => setTimeout(resolve, 300));
        }
        const nameData = this.treeMHDataList.children.filter(item => item.id === id);
        if(nameData.length){
            return nameData[0].name
        }else{
            console.error('分类中不存在的错误数据plugins/js/class/uiDirectory/combatData/battlefieldEnvironment/battlefieldEnvironment.js',id)
            return ''
        }
    }
    async getSGNameById(id){
        while (!this.allChildrenData) {
            await new Promise(resolve => setTimeout(resolve, 100));
        }
        const data = this.allChildrenData.data.result.records;
        const treeData = this.getAllItems()
        let arr = [...data,...treeData];
        const nameData = arr.filter(item => item.id === id);
        if(nameData.length){
            return nameData[0].name
        }else{
            console.error('分类中不存在的错误数据plugins/js/class/uiDirectory/combatData/battlefieldEnvironment/battlefieldEnvironment.js',id)
            return ''
        }
    }
    getAllItems() {
        const result = [];
        function traverse(items) {
            items.forEach(item => {
                result.push(item);
                if (item.children && item.children.length > 0) {
                    traverse(item.children);
                }
            });
        }
        traverse(this.mappingGeographyTreeData);
        return result;
    }

    //获取测绘地理数据
    async getMappingGeographyData(){
        this.JU.battlefieldEnvironment.getMappingGeographyClassData().then((res) =>{
            this.mappingGeographyTreeData = this.treeDataType(res) 
            this.mappingGeographyTreeData.sort((a, b) => Number(a.st_order) - Number(b.st_order));
            this.emit('getMappingGeographyData')
        })
        //测绘地理数据下面的所有的子节点表数据
        this.JU.battlefieldEnvironment.getMappingGeographyStyleData().then((res) =>{
            this.allChildrenData = res
        })
        
    }
    //获取测绘地理数据下的子数据
    async getChildrenData(itemData) {
        this.getAllDescendantChildren(itemData);
        this.treeChildrenData = this.mappingGeographyTreeData;
        this.emit('getTreeChildrenData');
    }
      
    getAllDescendantChildren(itemData) {
        const childrenALLData = this.allChildrenData.data.result.records;
        const arr = childrenALLData.filter(item => item.pid === itemData.id).sort((a, b) => Number(a.st_order) - Number(b.st_order));
        if (arr.length > 0 && !itemData.children) {
            itemData.children = [...itemData.children || [], ...arr];
        }
        if (itemData.children) {
            itemData.children.map(childItem => this.getAllDescendantChildren(childItem,this.allChildrenData));
        }
    }
    //判断是子元素还是父元素
    treeDataType(arr){
        const root = [];
        const map = new Map();
        arr.forEach(item => {
            map.set(item.id, item);
        });
        arr.forEach(item => {
            if (item.pid === "") {
                root.push(item);
            } else {
                const parent = map.get(item.pid);
                if (!parent.children) {
                    parent.children = [];
                }
                parent.children.push(item);
            }
        });
        return root;
    }
    //勾选测绘地理数据样式上图   这里可以传递通过传递styleid 和 userid 精准匹配然后快速上图 就不用遍历拿数据了  
    async changeMapStyle(val,childrenVal,style){
        this.refreshPlotByListSgInit = true
        // 通过通道的方式获取样式表的信息 
        this.changeStyleDataList =  this.DATAPASSAGE('plotAttribute','aLLData')
        if(val.ids.includes(childrenVal.id)){
            let addStyle = null
            //上图以后先获取样式表 如果样式表有数据的话就说明修改过 使用样式表 如果没有就说明没有修改 使用默认样式
            const arr = this.changeStyleDataList.filter(item => item.style_id === childrenVal.id);
            if(arr.length){
                const object1 = style.$vars
                const object2 = JSON.parse(arr[0].style)
                style.$vars = this.mergeStyleObjects(object1,object2)
            }
            addStyle = style
            const config = new QTMap.QTLayerConfig(mapSDK, addStyle)
            config.add({
                id:childrenVal.id
            })
            this.objectData[childrenVal.id] = config
        }else{
            const config = this.objectData[childrenVal.id]
            if(config){
                config.remove()
                delete this.objectData[childrenVal.id]
            }
        }
    }
    //匹配默认样式表和自定义样式表的值
    mergeStyleObjects(object1, object2){
        return Object.keys({ ...object1, ...object2 }).reduce((merged, key) => {
          const value1 = object1[key];
          const value2 = object2[key];
      
          if (value2 && value2.default !== undefined && value2.default !== value1.default) {
            merged[key] = { ...value1, default: value2.default };
          } else {
            merged[key] = value1;
          }
      
          return merged;
        }, {});
    }
    //获取当前 气象水文 是哪一个
    getMHMapStyle(item){
        this.MHMapStyle = item
    }
    //气象水文打开关闭 粒子效果
    MHStyleChange(item){
        this.MHMapStyle = this.treeMHDataList.children[0]
        if(item.value){
            this.MHMapStyle.style[0]["$vars"]["particle-visibility"]["default"] = "visible"
        }else{
            this.MHMapStyle.style[0]["$vars"]["particle-visibility"]["default"] = "none"
        }
        const surveyingDataList = this.mapStyleDataList
        //更新完成以后把新的从场景解绑再绑定
        let nodes = [{ bind_id: this.MHMapStyle.id}]
        this.JU.scene.unBindNodesToScene(nodes,'meteorologyHydrology')
        this.JU.scene.bindNodesToScene(nodes,'meteorologyHydrology')
        if(surveyingDataList[this.MHMapStyle.id]){
                //这里直接修改实例不会生效   必须得重新下图再上图才能看到新的样式
                const config = surveyingDataList[this.MHMapStyle.id]
                config.remove()
                setTimeout(() => {
                    const config = new QTMap.QTLayerConfig(mapSDK,this.MHMapStyle.style[0])
                    const newColorArr = this.MHMapStyle.style[0]["$vars"]["raster-color"]["default"]
                    const itemUrl = this.MHMapStyle.style[0]["$vars"]["url"]["default"]
                    let urls = null
                    if(this.MHMapStyle.style[0]["$vars"]["url"]["type"] === "urlpath"){
                        urls =`http://${document.location.host}/${configUrl.exportUrl}/${itemUrl}`
                    }else{
                        urls = this.MHMapStyle.style[0]["$vars"]["url"]["default"]
                    }
                    //const urls =`http://${document.location.host}/${configUrl.exportUrl}/${itemUrl}`
                    config.add({
                        id:this.MHMapStyle.id,
                        opacity:  0.8,
                        url:urls,
                        gradient: newColorArr
                    })
                    surveyingDataList[this.MHMapStyle.id] = config
                    //数据存入数据库
                    this.updateSurveyingDataStyle(this.MHMapStyle,JSON.stringify(this.MHMapStyle.style[0].$vars))
                });
            }
      
    }
    //气象水文的修改数据 存入数据库
    updateSurveyingDataStyle(checkItem,options){
        this.userInfor =  this.DATAPASSAGE('plotAttribute','userInfor')
        this.userDefinedStyle = this.DATAPASSAGE('plotAttribute', 'aLLData');
        if(this.userDefinedStyle.length){
            const arr = this.userDefinedStyle.filter(item => item.style_id === checkItem.id);
            //这里判断一下 如果有数据就是修改 用put 没有就是增加 直接用post接口
            if(arr.length){
                const param = {
                    style:options,
                    style_id:arr[0].style_id,
                    user_id:arr[0].user_id,
                    id: arr[0].id,
                    jeecg_row_key:arr[0].jeecg_row_key,
                }
                clearTimeout(this.timeout);
                this.timeout = setTimeout(() => {
                    this.JU.battlefieldEnvironment.updateSurveyingDataStyle("put",param)
                }, 1000); //防抖
               
            }else{
                const param = {
                    style:options,
                    style_id:checkItem.id,
                    user_id:this.userInfor.userId,
                }
                clearTimeout(this.timeout);
                this.timeout = setTimeout(() => {
                    this.JU.battlefieldEnvironment.updateSurveyingDataStyle("post",param)
                }, 1000); 
            }
        }else{
            const param = {
                style:options,
                style_id:checkItem.id,
                user_id:this.userInfor.userId,
            }
            clearTimeout(this.timeout);
            this.timeout = setTimeout(() => {
                this.JU.battlefieldEnvironment.updateSurveyingDataStyle("post",param)
            }, 1000); 
        }
        //存储到数据库以后重新获取数据
        this.METHODPASSAGE("plotAttribute","getStylesDataList")
    }

    //更新上下图操作
   async upDateMapObjectData(ids = []){
    
      // 要上图的id
      let upObjIds = ids.map(it=>it.bind_id)
      //去掉要删除的
      await this.deleteObjectData(ids)
      upObjIds.forEach(it=>{
          //默认样式表
          const defaultClassStyleData = this.getDefaultClassStyleData(it)
          if(defaultClassStyleData.length && defaultClassStyleData[0].style){
              const style = JSON.parse(defaultClassStyleData[0].style)
              if(!this.objectData[it]){
                  const config = new QTMap.QTLayerConfig(mapSDK, style[0])
                  config.add({
                      id:defaultClassStyleData[0].id
                  })
                  this.objectData[defaultClassStyleData[0].id] = config
              }
          }
      })
    
    }

   async deleteObjectData(ids = []){
       //删除所有上图对象
       if(!ids.length) {
        Object.keys(this.objectData).forEach(config => {
          this.objectData[config]?.remove()
          delete this.objectData[config]
        });
        return
      }
      //现有 地图上id
      let objectIds = Object.keys(this.objectData);
      // 要上图的id
      let upObjIds = ids.map(it=>it.bind_id)
      //要删除的id
      let delIds = objectIds.filter(it=>!upObjIds.includes(it))
      //删除某个上图对象
      if(delIds.length ){
        delIds.forEach(it=>{
          let obj = this.objectData[it] 
          obj && obj.remove()
          obj && (delete this.objectData[it])
        })
      }
      
      
    }    
}

export { battlefieldEnvironment }