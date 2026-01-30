import { uiBase } from '@p/js/class/ui/ui.js'
import { applyAdminApi } from './api'
import { Message } from 'element-ui'

class countryColorAdmin extends uiBase{
    constructor({ QP }){
        super({ QP })
        this.rtti = 'countryColorAdmin'
        this.emitConfig = {
            userColorList:'colorList', //用户颜色列表刷新
            getTextName:"textName", //获取弹框名称
            addTextName:"addTextName", //新建方案默认名称
            getStandpointList:'standpointList', //获取阵营列表
            getNowStandpoint:"nowStandpoint", //当前应用的配色方案
            getCountryData:"countryData",//国家列表
            getAddCampId:'addCampId', //新增的阵营的id
        }
        this.H = new applyAdminApi({ QP, parent: this })
        // 所有方案列表
        this.colorList = []
        //未选择方案右键菜单栏
        this.contextMenuList=[
            [
                { name: "应用到场景" },
                { type: "Dashline" },
                { name: "新建" },
                { name: "编辑" },
                { name: "另存" },
                { name: "导出" },
                { type: "Dashline" },
                { name: "导入" },
                { type: "Dashline" },
                { name: "删除" },
            ]
        ]
        //未选择方案and用户权限右键菜单栏
        this.contextMenuListRule=[
            [
                { name: "应用到场景" },
                { type: "Dashline" },
                { name: "新建" },
                { name: "另存" },
                { name: "导出" },
                { type: "Dashline" },
                { name: "导入" },
            ]
        ]
        //选中方案右键菜单栏
        this.contextMenuListIsUseing=[
            [{ name: "编辑" }, { name: "另存" }, { name: "导出" }],
        ]
        //选中方案and用户权限右键菜单栏
        this.contextMenuListIsUseingAndRule=[
            [ { name: "另存" }, { name: "导出" }],
        ]
        //用户修改的方案名称
        this.textName = null
        //打开编辑弹框 下面阵营列表
        this.standpointList = []
        //当前选中编辑的方案
        this.editSchemeIdItem = null
        this.addTextName = '新建方案'
        //获取当前设置到应用的配色方案
        this.nowStandpoint = null
        //获取国家列表
        this.countryData = null
        this.getCountryList()
        this.getColorList()
        this.init = false
        //当前打开方案的立场数量 最多只能有8个
        this.SchemePositionList = []
        // 新增的立场的id  要抛出去给到页面中 然后打开修改阵营的input框
        this.addCampId = null
        this.commonCountryList = [
            {  name: "中国",label: "中国", value: "中国",id: "中国" },
            {  name: "中国台湾", label: "中国台湾", value: "中国台湾" ,id: "中国台湾"},
            {  name: "美国", label: "美国", value: "美国" ,id: "美国"},
            {  name: "日本",label: "日本", value: "日本" ,id: "日本"},
            {  name: "韩国",label: "韩国", value: "韩国" ,id: "韩国"},
            {  name: "朝鲜",label: "朝鲜", value: "朝鲜" ,id: "朝鲜"},
            {  name: "菲律宾",label: "菲律宾", value: "菲律宾",id: "菲律宾" },
            {  name: "越南",label: "越南", value: "越南" ,id: "越南"},
            {  name: "马来西亚",label: "马来西亚", value: "马来西亚",id: "马来西亚" },
        ]
    }

    // 获取用户颜色方案列表
    getColorList(){
        Promise.all([this.H.getColorList(), this.JU.scene.initCompleted()]).then(resList=>{
            const colorListRes = resList[0]
            if(colorListRes.data.code == 200){
                this.colorList = colorListRes.data.result
                const sceneUserInfo = this.JU.scene.rootNode
                this.colorList.forEach(item =>{
                    item.isExpand = false
                    item.applied = Number(sceneUserInfo && item.id === sceneUserInfo.country_color_id)
                    if(sceneUserInfo && item.id === sceneUserInfo.country_color_id){
                        let parmas = {
                            id: item.id,
                        };
                        this.H.getInfoById(parmas).then((res) => {
                            this.setNowStandpoint(res.data.result)
                        })
                    }else{
                        this.CCU.setCountryColorDict({})
                    }
                })
                const data = this.colorList.find(p=>p.applied==1)
                if(!data){
                    this.JU.scene.scene_user_infoRootUpdate({ country_color_id: this.colorList[0].id }).then(res => {
                        this.getColorList()
                    })
                }
            }
            this.emit('userColorList')
        })
    }
    setNowStandpoint(param){
        this.nowStandpoint = param
        this.emit('getNowStandpoint')
        let returnValue = {}
        param.campVOS.forEach(campVOSItem=>{
            campVOSItem.positionVOS.forEach(positionVOSItem=>{
                const itemColorInfo = {
                    color:positionVOSItem.color,
                    textColor:positionVOSItem.textColor,
                    colorList:JSON.parse(positionVOSItem.derivedColor).map(v=>{
                        if(v.color.includes('hsl')){
                            return this.U.hslToHex(v.color)
                        }else{
                            return v.color
                        }
                    }),
                }
                positionVOSItem.rpositionCountryVOS.forEach(rpositionCountry=>{
                    returnValue[rpositionCountry.tsDictCountry.name] = {
                        ...itemColorInfo,
                        singleName:rpositionCountry.tsDictCountry.name[0]
                    }
                })
            })
        })
        this.CCU.setCountryColorDict(returnValue)
    }

    // 新增方案
    addScheme() {
        let parmas = {
            applied: 0,
            id: "",
            name:"新建方案",
            userId: 0,
        };
        this.H.addScheme(parmas).then((res) => {
            this.addCamp(res.data.result.id,"我方",null,1)
            this.addCamp(res.data.result.id,"敌方",null,2)
            this.emit('addTextName')
            this.editSchemeIdItem = res.data.result
            this.getColorList(res.data.result.id)
            setTimeout(()=>{
                this.getSchemeList(res.data.result)
            },500)
        });
    }

    // 新建/修改一个阵营 sureAdd 是否是新建方案  新建方案的话就直接增加两个立场
    async addCamp(colorId,name,id,sureAdd){
        if(this.standpointList.length > 7) {
            Message({ type: 'warning', message: '最多只能创建8个阵营!' })
            return
        }
        let parmas = {
            colorId: colorId ? colorId:this.editSchemeIdItem.id,
            id: id ? id : null,
            name: name,
        };
         const res = await this.H.addCamp(parmas)
        //新增方案时在新增阵营后增加立场
        if(sureAdd ===1){
            this.addSchemePosition("rgb(255, 0, 0)","rgb(0, 0, 0)",res.data.result.id,"我方")
            Message({ type: 'success', message: '阵营添加成功!' })
        }else if(sureAdd ===2){
            this.addSchemePosition("rgb(0, 0, 220)",null,res.data.result.id,'敌方')
            Message({ type: 'success', message: '阵营添加成功!' })
        }else if(sureAdd ===3){
            this.addSchemePosition("rgb(118, 113, 113)",null,res.data.result.id,'立场')
            Message({ type: 'success', message: '阵营添加成功!' })
            this.addCampId = res.data.result.id
            this.emit('getAddCampId')
        }else{
            //修改阵营
            Message({ type: 'success', message: '修改成功!' })
        }
        // this.emit('getStandpointList')
    }
    //删除一个阵营
    deleteCamp(item){
        let parmas = {
            colorId: this.editSchemeIdItem.id,
            id: item.id,
            name: item.name,
        };
        this.H.deleteCamp(parmas).then((res) =>{
            Message({ type: 'success', message: '阵营删除成功!' })
            this.emit('getStandpointList')
        })
    }

    // 弹框中新建立场方格
    addSchemePosition(rgb,rgbs,campId,name) {
        if(this.SchemePositionList.length > 7) {
            Message({ type: 'warning', message: '最多只能创建8个立场!' })
            return
        }
        const oneDerivedColor = this.getBackgroundColor(rgb)
        const oneDerivedColorList =  oneDerivedColor.map(item =>{
            return {color:item,checked:0}
        })
        let parmas = {
            color: rgb,
            textColor:rgbs?rgbs : rgb,
            id: "",
            name:name? name : "立场",
            derivedColor:JSON.stringify(oneDerivedColorList),
            campId:campId,
            changed:0,
        };
        this.H.saveOrUpdate(parmas).then((res) => {
            if (res.data.code == "200") {
                this.getSchemeList(this.editSchemeIdItem);
                Message({ type: 'success', message: '创建成功!' })
            }
        });
    }
    //编辑弹框
    editScheme(contextMenu){
        this.textName = contextMenu.name
        this.editSchemeIdItem = contextMenu
        this.emit('getTextName')
        this.getSchemeList(contextMenu)
    }
    // 修改新建计划方案名字
    changeName(text) {
        this.textName = text
        let parmas = {
            applied: 0,
            id: this.editSchemeIdItem.id,
            name: this.textName,
            userId: 0,
        };
        this.H.addScheme(parmas).then((res) => {
            this.getColorList();
            Message({ type: 'success', message: '修改成功!' })
        });
    }
    // 获取当前选中的方案的立场列表  为了展示立场列表
    getSchemeList(itemData) {
        let parmas = {
            id: itemData.id,
        };
        this.H.getInfoById(parmas).then((res) => {
           if(res.data.result.campVOS.length > 0){
                itemData.children = []
                res.data.result.campVOS.forEach(item =>{
                    item.positionVOS.forEach(positionVOSItem =>{
                        itemData.children.push(positionVOSItem) 
                    })
                })
                this.standpointList = res.data.result.campVOS
            }
            this.SchemePositionList = itemData.children
            this.emit('userColorList')
            this.emit('getStandpointList')
        });
    }
 

    //获取新的list数据
    delAfterGetList() {
        this.getSchemeList(this.editSchemeIdItem);
        this.getColorList()
    }

    //根据拿到的color计算出对应的衍生色
    getBackgroundColor(color){
        //判断颜色类型 转化成需要的颜色
        if(/^#[0-9A-F]{6}$/i.test(color)){
            color = this.U.hexToRgb(color)
        }
        const math =  color.match(/\((.*?)\)/)
        let deriveColorList = []
        if(math){
            // 将rgb(51, 122, 183)格式转换成[51, 122, 183]格式
            const colorData = math[1].split(',').map(item =>parseInt(item.trim(),10))
            let hslColor =   this.U.rgbToHsl(colorData)
            deriveColorList = this.U.getColorList(hslColor)
        }
        return deriveColorList
    }

     // 获取国家列表
    getCountryList(){
        this.H.getCountryList().then(res =>{
            if(res.data.code === 200){
               this.countryData = res.data.result
               this.emit('getCountryData')
            }
        })
    }

}
export { countryColorAdmin }