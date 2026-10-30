import { uiBase } from '@p/js/class/ui/ui.js'
import { applyAdminApi } from './api'

class mapViewAdmin extends uiBase {
    constructor({ QP }) {
        super({ QP })
        this.rtti = 'mapViewAdmin'
        this.emitConfig = {
            mapViewTreeDataChange: 'mapViewTreeData',//地图树结构重新赋值了
            DialogVisbleChange: "DialogVisble",//右键菜单值更改了
            pageXChange: 'pageX',//鼠标位置left更改了
            pageYChange: 'pageY',//鼠标位置top改了
            nodeInfoChange: 'nodeInfo',//树节点的数据更改了
            NewNodeNameChange: 'NewNodeName',//树节点重命名了
            nodeEditChange: 'nodeEdit',//树节点更改状态
            bgListChange: 'bgList',//树节点背景颜色改变了
            borderListChange: 'borderList',//树节点边框改变了
            selectListChange: 'selectList',//选中的节点更改了
            startIndexChange: 'startIndex',//拖拽开始的节点索引更改了
            endIndexChange: "endIndex",//拖拽结束的索引更改了
            selectNodesChange: 'selectNodes',//选中的树节点更改了
            isMouseDownChange: 'isMouseDown',//鼠标按下标识更改了
            isDraggingChange: 'isDragging',//树节点拖拽标识更改了
            isAltPressedChange: "isAltPressed",//按下alt的标识更改了
            userConfigListChange: "userConfigList",//用户的配置信息已经更改了！
            GetStartBtnChange: 'GetStartBtn'//帮助信息按钮标识更改了
        }
        //树节点数据
        this.listArr=["systemBaseSetting","situationPlottingSetting","situationPresentationSetting","defaultSpeedSetting",],
        this.H = new applyAdminApi({ QP, parent: this })
        this.nodeInfo = {}
        this.isAltPressed=false
        this.mapViewTreeData = []
        this.DialogVisble = false
        this.setScaleTimeOut = null
        this.setContentSize = null
        this.pageX = 0
        this.pageY = 0
        this.nodeInfo = {}
        this.NewNodeName = ""
        this.nodeEdit = false
        this.bgList = {}
        this.borderList = []
        this.selectList = []
        this.startIndex = 0
        this.endIndex = 0
        this.selectNodes = []
        this.isMouseDown = false
        this.isDragging = false
        this.GetStartBtn = false
        this.userConfigList = {
            id: "1813392904662982657",
            systemBaseSetting: {
                setContentSize: "正常",
                systemStatus: "开启",
                GetStartBtn: "开启",
            },
            situationPlottingSetting: {
                // labelDefaults: "依比例尺缩放",
                stylePanel: "左键点选弹窗",
                textAvoid: "开启",
                labelPostion: "始终移至中心",
            },
            situationPresentationSetting: {
                actionOption: "不弹窗+按最默认设置",
            },
            defaultSpeedSetting: {
                DefaultSpeed: 100,
                aircraftSpeed: 900,
                helicopterSpeed: 200,
                boatSpeed: 30,
                carSpeed: 40,
                submarineSpeed: 20,
                supersonicSpeed: 2000,
                sonicSpeed: 1224,
                missileSpeed: 800,
                speedFactor: 1
            },
            
        }

        this.defaultPlotSetting = {
          lineFill:{
            fixScreenSize: "否",
            baseZoom:4,
            scaleMinZoom:0,
            scaleMaxZoom:0,
          },
          point:{
            fixScreenSize: "是",
            baseZoom:4,
            scaleMinZoom:0,
            scaleMaxZoom:0,
          }
        }

        this.getUserConfigList().then(()=>{
            this.setRem()
            window.addEventListener('resize',()=>{
                setTimeout(() => {
                    this.setRem()
                    this.M.resize()
                }, 0);
            })
        })
            
    }
    setUserConfigList(param) {
        if(!param.defaultSpeedSetting.submarineSpeed || param.defaultSpeedSetting.submarineSpeed === 0){
            param.defaultSpeedSetting.submarineSpeed = 20
        }
        this.userConfigList = param
        const obj ={
                aircraftSpeed: `${param.defaultSpeedSetting.aircraftSpeed}km/h`,
                helicopterSpeed:`${param.defaultSpeedSetting.helicopterSpeed}km/h`,
                boatSpeed:`${param.defaultSpeedSetting.boatSpeed}节`,
                carSpeed:`${param.defaultSpeedSetting.carSpeed}km/h`,
                submarineSpeed:`${param.defaultSpeedSetting.submarineSpeed}节`,
        }
        this.MS.prefs['measure.speeds'] = obj
        this.emit('userConfigListChange')
    }
    changeClassData(type,value){
        this[type] = value
        this.emit(`${type}Change`)
    }
    //保存用户配置信息
    SaveConfig(params) {
        return this.H.SaveConfig(params)
    }
    //获取用户节点信息
    async getUserConfigList() {
        let res = await this.H.getConfigUser()
        this.userConfigList = res.data.result
        for (const key in this.userConfigList) {
            if(this.listArr.includes(key)){
                this.userConfigList[key]=JSON.parse(this.userConfigList[key])
            }
        }
        this.userConfigList = this.getPlotConfigSetting(this.userConfigList);
        this.emit('userConfigListChange')
        if(this.userConfigList.systemBaseSetting){
            this.setContentSize = this.userConfigList.systemBaseSetting.setContentSize
        }else{
            this.setContentSize = "正常"
        }
        // this.setContentSize = this.userConfigList.systemBaseSetting.setContentSize
    }
    //获取用户节点信息
    getUserConfig() {
        return this.H.getConfigUser()
    }
    //获取地图视图树
    viewListForChild() {
        this.H.viewListForChild().then(res => {
            this.treeData = res.data.result
            this.mapViewTreeData = res.data.result
            this.emit('mapViewTreeDataChange')
        })
    }
    //显示隐藏弹窗
    ChangeDialogVisble(type, event) {
        if (event) {
            this.pageX = event.clientX
            this.pageY = event.clientY
            this.emit('pageXChange')
            this.emit('pageYChange')
        }
        this.DialogVisble = type
        this.emit('DialogVisbleChange')
    }
    //新建视图
    viewSaveOrUpdate(parmas) {
        this.H.viewSaveOrUpdate(parmas).then(res => {
            this.viewListForChild()
        })
    }
    //删除视图
    deleteViews(id) {
        this.H.deleteViews(id).then(res => {
            this.viewListForChild()
        })
    }
    //视图拖拽
    ViewsDragg(parmas) {
        this.H.ViewsDragg(parmas).then(res => {
            this.viewListForChild()
        })
    }
    changeGetStartBtn(value) {
        this.GetStartBtn = value
        this.emit('GetStartBtnChange')
    }
    // 更改字体大小
    setRem() {
        const baseSize = 16
        // 当前页面宽度相对于 1920宽的缩放比例，可根据自己需要修改。
        const basePx = 2560
        let widthNum = document.documentElement.clientWidth//当前可视宽度
        //屏幕最大高度 - 浏览器最大高度 = windows底部任务栏高度
        //windows底部任务栏高度 + 浏览器当前高度 = 当前最大高度
        //当前最大高度 * 16 / 9 = 当前最大宽度
        const maxWidth = (window.screen.height - window.screen.availHeight + window.outerHeight) * 16 / 9
        if (document.documentElement.clientWidth > maxWidth) {
            widthNum = maxWidth
        }
        if (widthNum < 1920) widthNum = 1920
        // 设置页面根节点字体大小（“Math.min(scale, 2)” 指最高放大比例为2，可根据实际业务需求调整）
        let ContentSize
        if (this.setContentSize === '较大') {
            ContentSize = 1.04
        } else if (this.setContentSize === '最大') {
            ContentSize = 1.09
        } else {
            ContentSize = 1.0
        }
        const uiScale = Math.min(widthNum / basePx * ContentSize, 2)
        this.setScale(uiScale)
        document.documentElement.style.fontSize = baseSize * uiScale + 'px'
    }

    setScale(scale) {
        clearTimeout(this.setScaleTimeOut)
        this.setScaleTimeOut = null
        if (this.MS) {
            this.MS.uiScale = scale
        } else {
            this.setScaleTimeOut = setTimeout(() => {
                setScale(scale)
            }, 100)
        }
    }
    //用户标绘设置参数值修改
    setUserConfigList(userConfigList){
      userConfigList.situationPlottingSetting.labelDefaults = undefined
      userConfigList.situationPlottingSetting.lineFill = {...userConfigList.lineFill}
      userConfigList.situationPlottingSetting.point = {...userConfigList.point}
      return userConfigList;
    }

    //恢复标绘参数
    getPlotConfigSetting(userConfigList){
      if(userConfigList.situationPlottingSetting && userConfigList.situationPlottingSetting.lineFill){
        userConfigList.lineFill = {...userConfigList.situationPlottingSetting.lineFill}
        userConfigList.point = {...userConfigList.situationPlottingSetting.point}
      }else{
        userConfigList.lineFill = {...this.defaultPlotSetting.lineFill}
        userConfigList.point = {...this.defaultPlotSetting.point}
      }
      return userConfigList
    }

}
export { mapViewAdmin }