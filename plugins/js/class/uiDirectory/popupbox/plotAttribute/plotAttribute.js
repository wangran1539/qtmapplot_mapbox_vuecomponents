import { uiBase } from '../../../ui/ui.js'
import { plotAttributeApi } from './api'

class plotAttribute extends uiBase{
    constructor({ QP }){
        super({ QP })
        this.rtti = 'plotAttribute'
        this.emitConfig = {
            richPopupFlagChange:'richPopupFlag',//弹框显示标识更改
            emitRichInfo:'richInfo',//将富文本信息传出去
            plotPopupFlagChange:'plotPopupFlag',//标号样式弹框
            selectPlotChange:'selectPlot',//选中标号改变
            uiConfigChange:'uiConfig',//样式面板配置
            modelValueChange:'modelValue',//样式面板绑定值
            plotInfoChange:'plotInfo',
            tcvCheckValueChange:'tcvCheckValue',//typeChildren下的check改变
            disableHideListChange:'disableHideList',//禁用隐藏id列表改变
            titleNameChange:'titleName',//面板title改变
            nowCheckItemChange:'nowCheckItem',//测绘地理数据选择的item改变
        }

        this.H = new plotAttributeApi({ QP, parent: this })

        // 当前面板选中的标号
        this.selectPlot = null
        this.selectPlots = []
        this.richStyle = null
        // 富文本弹框显示标识
        this.richPopupFlag = ''
        // 标号弹框显示标识(multiple single)
        this.plotPopupFlag = false

        this.uiConfig = {}

        this.valueStyle = {}
        this.value3dStyle = {}

        this.plotInfo={}
        // typeChildren下的check勾选状态
        this.tcvCheckValue = {}
        // 标号节点名称
        this.plotNodeName = ''
        // 是否含有循环style构成面板
        this.isHaveLoopStyle = false
        // 出入栈回调函数的延时器
        this.cmdChangeHandleTimeOut = null


        this.initEvent()
        //测绘地理数据当前选择打开的面板是哪一个
        this.nowCheckItem = null
        //用户信息
        this.userInfor = null
        //修改后的样式表中的数据
        this.aLLData = null
        //面板的来源不同 所展示的内容也是不同的
        this.titleName = "标号属性"
        this.timeout = null
        // 上次的标号国家名称
        this.lastPlotCountryName = ''
    }
    //测绘地理数据 打开标号面板
    async checkDataInit(item,uiConfig,modelValue){
        this.nowCheckItem = item
        this.emit('nowCheckItemChange')
        this.uiConfig = {
            panelDescStr:uiConfig,
        }
        this.modelValue = modelValue
        this.plotPopupFlag = true
        this.updateDisableHideList()
        this.titleName = "测绘地理数据属性"
        this.emit('titleNameChange')
        this.emit('plotPopupFlagChange')
        this.emit('uiConfigChange')
        this.emit('modelValueChange')
    }
    userGetInfo(){
        return this.R.get(this.UC.userUrl + `user/getInfo` )
    }

    //获取修改过后的样式表中的数据 modelvalue 和 样式如果是修改过的 都要用到这里的数据
    async getStylesDataList(){
        //这里传递了 id 但是返回的数据依然是所有的数据
        let data = {
            url: `online/cgform/api/getData/c58532e070884972b24c48bba626db34?hasQuery=true&user_id=${this.userInfor.userId}&column=id&order=asc&pageNo=1&pageSize=10`,
            requestMethod: "get",
        }
        const res = await this.JU.postData(data); 
        //先获取到一共有多少数据
        const length = res.data.result.total
        let datas = {
            url: `online/cgform/api/getData/c58532e070884972b24c48bba626db34?hasQuery=true&user_id=${this.userInfor.userId}&column=id&order=asc&pageNo=1&pageSize=${length}`,
            requestMethod: "get",
        }
        const newRes = await this.JU.postData(datas);
        this.aLLData = newRes.data.result.records
    }
    // 获取测绘地理数据标号面板的value
    getModelValue(uiConfig, style, item) {
        // const checkStyle = this.aLLData.length && this.aLLData.some(itemData => itemData.style_id === item.id)? (JSON.parse(this.aLLData.find(itemData => itemData.style_id === item.id)?.style || '{}') || style) : style;
        const checkStyle = this.aLLData.length && this.aLLData.some(itemData => itemData.style_id === item.id) ? (JSON.parse((this.aLLData.find(itemData => itemData.style_id === item.id) && this.aLLData.find(itemData => itemData.style_id === item.id).style) || '{}') || style) : style;
        let result = {};
        const traverseUiConfig = (item, result) => {
            for (const childrenItem of item) {
                if (childrenItem.children && childrenItem.children.length) {
                    traverseUiConfig(childrenItem.children, result);
                } else {
                    for (const defaultItem of childrenItem) {
                        if ('defaultValue' in defaultItem && 'key' in defaultItem.defaultValue) {
                            defaultItem.defaultValue.panelId = "default";
                            result.default = result.default || {};
                            result.default[defaultItem.defaultValue.key] = defaultItem.defaultValue.value;
                        }
                    }
                }
            }
        };
        const isChangeStyle = this.aLLData.find(itemData => itemData.style_id === item.id)
        const traverseStyle = (item, result) => {
            if (!result.default) return;
            if(isChangeStyle){
                for (const fieldName in item ) {
                    const defaultValue = item[fieldName].default;
                    result.default[fieldName] = defaultValue;
                }
            }else{
                for (const fieldName in item['$vars']) {
                    const defaultValue = item['$vars'][fieldName].default;
                    result.default[fieldName] = defaultValue;
                }
            }
           
        };
        traverseUiConfig(uiConfig, result);
        traverseStyle(checkStyle, result);
        this.checkDataInit(item, uiConfig, result);
    }

    saveCountryName(countryName){
        this.lastPlotCountryName = countryName
        this.changePlotAttributes({ qtCountry:countryName })
    }

    async initEvent(){
        const userInfoRes = await this.userGetInfo()
        this.userInfor = userInfoRes.data.user
        this.getStylesDataList()
        this.MU.selectAddHandle((...param)=>{
            this.selectPlot = null
            this.selectPlots = []
            this.richStyle = null
            this.changePopupFlag('')
            this.closePlotPopup()
            let objList = []
            // 组合编组
            let groupList = []
            // 循环所有标号，如果非锁定标号添加到数组中，如果是锁定标号则把isOpenPanel的值变成false
            param[1].objectArray.forEach(v=>{
                if(v.rtti === 'QTMapObject'){
                    objList.push(v)
                }
                if(v.rtti === 'QTObjectManagementGroup'){
                    if(v.masterNode){
                        objList.push(v.masterNode)
                    }else{
                        groupList.push(v)
                    }
                }
            })
            // console.log(objList)
            // console.log(groupList)
            if(objList.length === 1){
                this.setSelectPlot(objList[0])
                let feature = objList[0];
                if(feature.attributes.isReplay) return;
                this.openPlotPopup()
                this.refreshRichInfo()
            }else if(objList.length > 1){
                this.selectPlots = objList
                this.openMultiplePlotPopup()
            }
        })
        this.MU.cmdChangeHandle((...param)=>{
            let returnFlag = false
            try {
                returnFlag = ['dom-content','text','content'].includes(param[2].cmd._newOptions.name)
            }catch(ex){}
            if(returnFlag)return
            if(this.selectPlots.length)this.updateDisableHideList()
            if(!this.selectPlot)return
            clearTimeout(this.cmdChangeHandleTimeOut)
            this.cmdChangeHandleTimeOut = setTimeout(()=>{
                if(this.isHaveLoopStyle){
                    this.refreshValueStyle()
                }
                this.refreshPlotPopup()
                this.refreshRichInfo()
            },50)
        })
    }

    setSelectPlot(selectPlot){
        this.selectPlot = selectPlot
        this.emit('selectPlotChange')
        this.refreshValueStyle()
    }

    getValueStyleByNode(node){
        let returnValueStyle = {}
        if(node){
            this.U.eachTreeData({ tree:node.childNodes, key:'childNodes', callback:(item,indexs)=>{
                if(item.panelId)returnValueStyle[item.panelId] = item
                returnValueStyle[indexs.join('-')] = item
            }})
        }
        return returnValueStyle
    }

    refreshValueStyle(){
        this.valueStyle = this.getValueStyleByNode(this.selectPlot._styleNodeManager.style2d)
        this.value3dStyle = this.getValueStyleByNode(this.selectPlot._styleNodeManager.style3d)
    }

    refreshPlotPopup(){
        if(this.selectPlots.length){
            this.openMultiplePlotPopup()
        }else{
            this.openPlotPopup()
        }
    }

    openMultiplePlotPopup(){
        let modelValue = { common:{}, common3d:{} }
        this.selectPlots.forEach(v=>{
            const itemModelValue = this.getModelValueByPlot(v)
            for(let i in itemModelValue){
                if(i.includes('QT3D')){
                    modelValue.common3d = { ...modelValue.common3d, ...itemModelValue[i] }
                }else if(i.includes('QT')){
                    modelValue.common = { ...modelValue.common, ...itemModelValue[i] }
                }else{
                    if(modelValue[i]){
                        modelValue[i] = { ...modelValue[i], ...itemModelValue[i] }
                    }else{
                        modelValue[i] = itemModelValue[i]
                    }
                }
            }
        })
        this.modelValue = modelValue
        this.emit('modelValueChange')

        const plotDictInfo = this.MS.getDataFromPlotDict('10:002010300200')
        this.uiConfig = {
            panelDescStr:this.getPanelDesc(plotDictInfo.panelDesc),
            panelDescThreeStr:this.getPanelDesc(plotDictInfo.panelDescThree,'value3dStyle')
        }

        this.plotPopupFlag = 'multiple'
        this.updateDisableHideList()
        this.emit('plotPopupFlagChange')
        this.emit('uiConfigChange')
        this.plotInfo= {
            "baseZoom": 4,
            "maxZoom": null,
            "minZoom": null,
            "scaleMaxZoom": null,
            "scaleMinZoom": null,
            "fixScreenSize": false,
            "controlPoints": [],
            "pointType": "coord",
            "plotType": "point",
            "showMode":3
        }
        this.emit('plotInfoChange')
    }

    openPlotPopup(){
        this.plotPopupFlag = true
        this.titleName = "标号属性"
        this.emit('plotPopupFlagChange')
        this.emit('titleNameChange')
        if(this.selectPlot && this.selectPlot.attributes){
            const selectPlotCode = this.selectPlot.attributes.plotVerCode
            let plotDictInfo = this.MS.getDataFromPlotDict(selectPlotCode)
            if(!plotDictInfo){
                this.plotPopupFlag = false
                this.emit('plotPopupFlagChange')
                return
            }
            let panelDescStr = plotDictInfo.panelDesc
            let panelDescThreeStr = plotDictInfo.panelDescThree
            if((!panelDescStr) && (!panelDescThreeStr)){
                plotDictInfo = this.MS.getDataFromPlotDict('10:002020200100')
                panelDescStr = plotDictInfo.panelDesc
                panelDescThreeStr = plotDictInfo.panelDescThree
            }
            this.updateModelValueChange()
            this.uiConfig = {
                panelDescStr:this.getPanelDesc(panelDescStr),
                panelDescThreeStr:this.getPanelDesc(panelDescThreeStr,'value3dStyle')
            }
            this.updateDisableHideList()
            this.setTcvCheckValue()
            this.emit('uiConfigChange')
        }
    }

    getUiConfigByCode(selectPlotCode){
        let plotDictInfo = this.MS.getDataFromPlotDict(selectPlotCode)
        if(!plotDictInfo){
            return {}
        }
        let panelDescStr = plotDictInfo.panelDesc
        let panelDescThreeStr = plotDictInfo.panelDescThree
        if((!panelDescStr) && (!panelDescThreeStr)){
            plotDictInfo = this.MS.getDataFromPlotDict('10:002020200100')
            panelDescStr = plotDictInfo.panelDesc
            panelDescThreeStr = plotDictInfo.panelDescThree
        }
        return {
            panelDescStr:this.getPanelDesc(panelDescStr),
            panelDescThreeStr:this.getPanelDesc(panelDescThreeStr,'value3dStyle')
        }
    }

    getItemValue(dv){
        const modelValue = this.getItemModelValue(dv)
        if(!modelValue){
            console.error(`错误modelValue plugins/js/class/uiDirectory/popupbox/plotAttribute/plotAttribute.js`,dv)
            return 'error'
        }
        if(modelValue[dv.key.split('.')[0]]){
            return this.U.jps(modelValue[dv.key.split('.')[0]])
        }
    }

    getItemModelValue(dv){
        if(this.modelValue.hasOwnProperty(dv.panelId)){
            return this.modelValue[dv.panelId]
        }else{
            return this.modelValue[dv.indexs.join('-')]
        }
    }

    updateDisableHideList(){
        let disableHideList = { hide:[], disabled:[] }
        const eachCallBack = (item,type)=>{
            if(item.range && item.range.forEach){
                item.range.forEach(ir=>{
                    if(ir.changeObj){
                        if(this.getItemValue(item.defaultValue) === ir.value){
                            disableHideList[ir.changeObj.changeType].push(...ir.changeObj.changeList)
                        }
                    }
                })
            }
        }
        this.eachSrv(this.uiConfig.panelDescStr,item=>{
            eachCallBack(item,'panelDescStr')
        })
        this.eachSrv(this.uiConfig.panelDescThreeStr,item=>{
            eachCallBack(item,'panelDescThreeStr')
        })
        this.disableHideList = disableHideList
        this.emit('disableHideListChange')
    }



    // 获取并设置横线标题的那一层
    setTcvCheckValue(){
        if(this.selectPlot.attributes.tcvCheckValue){
            this.tcvCheckValue = this.selectPlot.attributes.tcvCheckValue
        }else{
            const that = this
            let checkValue = {}
            this.eachTcv(this.uiConfig.panelDescStr,eachCb)
            this.eachTcv(this.uiConfig.panelDescThreeStr,eachCb)
            function eachCb(v){
                if(v.checkType){
                    if(v.defaultValue){
                        checkValue[v.id] = that.getItemValue(v.defaultValue)
                    }else if(v.hasOwnProperty('checkDefaultValue')){
                        checkValue[v.id] = v.checkDefaultValue
                    }else{
                        checkValue[v.id] = true
                    }
                }
            }
            this.tcvCheckValue = checkValue
        }
        this.emit('tcvCheckValueChange')
    }

    // 循环到横线标题那一层
    eachTcv(uiConfig,callback){
        if(uiConfig && uiConfig.forEach){
            uiConfig.forEach(tv=>{
                (tv.children || []).forEach(tcv=>{
                    callback(tcv)
                })
            })
        }
    }

    // 循环到最底层
    eachSrv(uiConfig,callback){
        this.eachTcv(uiConfig,tcv=>{
            tcv.children.forEach(srv=>{
                srv.forEach(item=>{
                    callback(item)
                })
            })
        })
    }

    getPanelDesc(panelDescStr,vsKey = 'valueStyle'){
        if(!panelDescStr)return panelDescStr
        let returnList = []
        const panelDesc = JSON.parse(panelDescStr)
        let haveLoopStyle = false
        panelDesc.forEach(i=>{
            let returnChildren = []
            i.children.forEach(j=>{
                if(j.loopStyle){
                    haveLoopStyle = true
                    for(let indexs in this[vsKey]){
                        if(this[vsKey][indexs].rtti === j.loopStyle){
                            returnChildren.push(this.setStyleInfo(j,indexs))
                        }
                    }
                }else{
                    returnChildren.push(j)
                }
            })
            i.children = returnChildren
            returnList.push(i)
        })
        this.isHaveLoopStyle = haveLoopStyle
        return returnList
    }

    setStyleInfo(styleList,indexs){
        styleList.children.forEach(i=>{
            i.forEach(j=>{
                if(j.defaultValue)j.defaultValue.indexs = indexs.split('-')
                if(j.styleNodes)j.styleNodes.forEach(v=>{
                    v.indexs = indexs.split('-')
                })
            })
        })
        return JSON.parse(JSON.stringify(styleList))
    }

    getModelValueByPlot(plot){
        let modelValue = {
            attributes:plot.attributes,
            countryColorInfo:this.CCU.getColorByPlot(plot)
        }
        const plotJson = plot.toJson()

        const QT2DStyleNodeJson = plotJson.properties.styles.find(v=>v.rtti === 'QT2DStyleNode')
        const QT3DStyleNodeJson = plotJson.properties.styles.find(v=>v.rtti === 'QT3DStyleNode')

        if(QT2DStyleNodeJson || QT3DStyleNodeJson){
            if(QT3DStyleNodeJson)this.U.eachTreeData({ tree:QT3DStyleNodeJson.children, callback:eachCallBack})
            if(QT2DStyleNodeJson)this.U.eachTreeData({ tree:QT2DStyleNodeJson.children, callback:eachCallBack})
        }else{
            this.U.eachTreeData({ tree:plotJson.properties.styles, callback:eachCallBack})
        }
        function eachCallBack(item,indexs){
            modelValue[indexs.join('-')] = item.options
            modelValue[item.panelId] = item.options
        }
        return modelValue
    }

    updateModelValueChange(){
        if(this.selectPlot && this.selectPlot.attributes){
            const modelValue = this.getModelValueByPlot(this.selectPlot)
            this.modelValue = modelValue
            this.emit('modelValueChange')
            this.plotInfo= JSON.parse(JSON.stringify({
                baseZoom:Number(this.selectPlot.baseZoom),
                maxZoom:null|| Number(this.selectPlot.maxzoom),
                minZoom:null||Number(this.selectPlot.minzoom),
                scaleMaxZoom:null||Number(this.selectPlot.scaleMaxZoom),
                scaleMinZoom:null||Number(this.selectPlot.scaleMinZoom),
                fixScreenSize:this.selectPlot.fixScreenSize,
                controlPoints:this.selectPlot.controlPoints,
                pointType:this.selectPlot._options.attributes.pointType||'coord',
                plotType:this.selectPlot.plotType,
                showMode:this.selectPlot.showMode || 3
            }))
            this.emit('plotInfoChange')
        }
    }

    twentyThirdChange(value){
        if(this.selectPlots.length){
            this.selectPlots.forEach(item=>{
                item.showMode = value
                this.MU.changePlotAttributes(item,{showMode:value})
            })
        }else{
            this.selectPlot.showMode = value
            this.MU.changePlotAttributes(this.selectPlot,{showMode:value})
        }
        
    }

    closePlotPopup(){
        this.plotPopupFlag = false
        this.emit('plotPopupFlagChange')
    }

    // 富文本逻辑
    refreshRichInfo(){
        this.changePopupFlag('')
        if(!this.selectPlot)return
        for(let i in this.selectPlot._styleNodeManager.objectMap){
            if(this.selectPlot._styleNodeManager.objectMap[i].getContentAndPosition){
                this.richStyle = this.selectPlot._styleNodeManager.objectMap[i]
                if(this.richStyle.editable){
                    this.changePopupFlag('rich')
                    this.M.setCenter(this.richStyle.controlPoints)
                    this.M.setZoom(this.richStyle.baseZoom)
                    this.richInfo = this.richStyle.getContentAndPosition()
                    this.emit('emitRichInfo')
                }
            }
        }
    }

    changePopupFlag(flag){
        if (flag !== 'rich') return
        this.richPopupFlag = flag
        this.emit('richPopupFlagChange')
    }

    richContentChange(val) {
        if(this.richStyle){
            const command = new QTCommandModifyProperties(this.MS).bindObject(this.richStyle).modifyProperties([{ "name": "content", "val": val}])
            this.MS._commandManager.do(command)
        }
    }

    commonStyleChange({ value, item, type,isPreview }){
        this.modelValue[item.defaultValue.panelId][item.defaultValue.key] = value
        this.selectPlots.forEach(v=>{
            const uiConfig = this.getUiConfigByCode(v.attributes.plotVerCode)
            const valueStyle = this.getValueStyleByNode(v._styleNodeManager.style2d)
            const value3dStyle = this.getValueStyleByNode(v._styleNodeManager.style3d)
            this.eachSrv(uiConfig[type],srv=>{
                if(srv.defaultValue && srv.defaultValue.key && item.commonKeys.includes(srv.defaultValue.key)){
                    this.styleChange({ value, item:srv, type, isPreview, valueStyle, value3dStyle })
                }
            })
        })
    }

    styleSaveToAnimation(groupCommand){
        this.METHODPASSAGE('animationEditPlay', 'editAnimationByPlotAttribute', this.selectPlot, groupCommand) 
    }

    styleChange({ value, item, type,isPreview, valueStyle, value3dStyle }){
        if(item.defaultValue.panelId === "default"){
            //这里是测绘地理数据的修改
            this.surveyingDataStyleChange(value, item,)
            return
        }
        if(item.commonKeys){
            this.commonStyleChange({ value, item, type,isPreview })
            return
        }
        let copyValue = JSON.parse(JSON.stringify(value))
        const groupCommand = new QTCommandGroup(this.MS);
        const realValueStyle = valueStyle || this.valueStyle
        const realValue3dStyle = value3dStyle || this.value3dStyle
        item.styleNodes.forEach(v=>{
            let itemStyle = realValueStyle[v.panelId] || realValueStyle[v.indexs.join('-')]
            if(type === 'panelDescThreeStr')itemStyle = realValue3dStyle[v.panelId] || realValue3dStyle[v.indexs.join('-')]
            let propertiesKey = v.key
            let returnValue = copyValue
            switch (v.operator) {
                case "*":
                    if (this.U.getType(v.num) === "Number")returnValue *= v.num;
                    if (this.U.getType(v.num) === "Array")returnValue = v.num.map(itemNum=>copyValue * itemNum);
                    break;
                case "+":
                    if (this.U.getType(v.num) === "Number")returnValue += v.num;
                    if (this.U.getType(v.num) === "Array")returnValue = v.num.map(itemNum=>copyValue + itemNum);
                    break;
                case "!":
                    returnValue = !copyValue
                    break;
            }
            if(propertiesKey.includes('.')){
                let propertiesKeys = propertiesKey.split('.')
                propertiesKey = propertiesKeys.shift()
                let itemValue = this.getItemValue(item.defaultValue)
                this.U.deepSetValue(itemValue,propertiesKeys,returnValue)
                returnValue = itemValue
                //需要更新this.modelValue 下的属性，要不然下次进来还是会复原原来的值
               this.upDateModelValue(item.defaultValue,propertiesKey,itemValue)
            }
            const properties = [{ name: propertiesKey, val: returnValue }];
            if(isPreview){
                itemStyle[propertiesKey] = returnValue
            }else{
                groupCommand.commands.push(new QTCommandModifyProperties(this.MS).bindObjects(itemStyle).modifyProperties(properties));
            }
        })
        if(this.selectPlot && this.selectPlot.attributes.isFromAnimation){
            this.styleSaveToAnimation(groupCommand)
        }else if(!isPreview){
            this.MU.do(groupCommand)
        }
    }
    //更新 this.modelValue 内的属性
    upDateModelValue(dv,propertiesKey,itemValue){
      if(this.modelValue.hasOwnProperty(dv.panelId)){
        this.modelValue[dv.panelId][propertiesKey] = itemValue
      }else{
        this.modelValue[dv.indexs.join('-')][propertiesKey] = itemValue
      }
    }
    //测绘地理数据修改样式
    surveyingDataStyleChange(value, item,){
        let copyValue = JSON.parse(JSON.stringify(value))
        const surveyingDataList =  this.DATAPASSAGE('battlefieldEnvironment','objectData')
        const style = JSON.parse(this.nowCheckItem.style)[0]
        item.styleNodes.forEach(v=>{
            // surveyingDataList.forEach((listItem,index) =>{
                if(surveyingDataList[this.nowCheckItem.id]){
                    surveyingDataList[this.nowCheckItem.id].$vars[v.key].default = copyValue
                    const config = surveyingDataList[this.nowCheckItem.id]
                    config.remove()
                    setTimeout(() => {
                        const config = new QTMap.QTLayerConfig(mapSDK, surveyingDataList[this.nowCheckItem.id]._options)
                        config.add({
                            id:this.nowCheckItem.id
                        })
                        surveyingDataList[this.nowCheckItem.id] = config
                        //数据存入数据库
                        const key = v.key
                        this.updateSurveyingDataStyle(key,JSON.stringify(surveyingDataList[this.nowCheckItem.id]._options.$vars))
                    });
                }
            // })
        })
    }
    async updateSurveyingDataStyle(key,options){
        const  addData = async (type,param) =>{
            const data = {
                url:`online/cgform/api/form/c58532e070884972b24c48bba626db34?tabletype=1`,
                requestMethod:type,
                data:param
            }
            const res =  await this.JU.postData(data)
        }
        if(this.aLLData.length){
            const arr = this.aLLData.filter(item => item.style_id === this.nowCheckItem.id);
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
                    addData("put",param)
                }, 1000); //防抖
               
            }else{
                const param = {
                    style:options,
                    style_id:this.nowCheckItem.id,
                    user_id:this.userInfor.userId,
                }
                clearTimeout(this.timeout);
                this.timeout = setTimeout(() => {
                    addData("post",param)
                }, 1000); 
            }
        }else{
            const param = {
                style:options,
                style_id:this.nowCheckItem.id,
                user_id:this.userInfor.userId,
            }
            clearTimeout(this.timeout);
            this.timeout = setTimeout(() => {
                addData("post",param)
            }, 1000); 
        }
        //存储到数据库以后重新获取数据
        this.getStylesDataList()
    }
    //修改字段
    changePlotControls(key,val){
        let objs = []
        if(this.selectPlots.length){
            objs = this.selectPlots.map(v=>{
                return { id:v.qtPlotManageTreeId, [key]:val }
            })
        }else{
            objs.push({id:this.selectPlot.qtPlotManageTreeId,[key]:val})
        }
        this.METHODPASSAGE('plotManage:PMT','tdUpdate',objs).then(()=>{
            this.METHODPASSAGE('plotManage','refreshTreeDataPlot')
        })
    }
    //添加字段
    changePlotAttributes(param){
        if(this.selectPlots.length){
            this.selectPlots.forEach(v=>{
                this.MU.changePlotAttributes(v, param)
            })
        }else{
            this.MU.changePlotAttributes(this.selectPlot, param)
        }
    }
    setPlotNodeName(name,isSave){
        if(name !== this.plotNodeName){
            this.plotNodeName = name
            // if(isSave){
            //     const eachCallBack = (item,type)=>{
            //         if(item.type === 'connectionCheck'){
            //             const connectionCheckKey = `${item.type}${item.id}`
            //             if(this.modelValue.attributes[connectionCheckKey])this.styleChange({ value:true, type, item })
            //         }
            //     }
            //     this.eachSrv(this.uiConfig.panelDescStr,item=>{
            //         eachCallBack(item,'panelDescStr')
            //     })
            //     this.eachSrv(this.uiConfig.panelDescThreeStr,item=>{
            //         eachCallBack(item,'panelDescThreeStr')
            //     })
            // }
        }
    }

}

export { plotAttribute }