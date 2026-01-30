import { uiBase } from '../../../ui/ui'
import { toolbarApi } from './api'
import { Message } from 'element-ui'
import { ai } from './ai'

class toolbar extends uiBase{
    constructor({ QP }){
        super({ QP })
        this.rtti = 'toolbar'
        this.emitConfig = {
            floatingSketchpadKeyChange:'floatingSketchpadKey', //浮动画板的key改变
            checkItem:"backIndex", //激活工具栏内容
            getMaxLeft:'maxLeft', //获取可移动的最右侧范围
            getUserMapSet: 'mapSet', //获取用户的上次设置
            panelVisibleChange:"panelVisible",//面板显示改变
        }
        this.H = new toolbarApi({ QP, parent: this })
        this.AI = new ai({ QP, parent: this })

        this.backIndex = -1 // 选中的是标绘工具栏的哪一个
        this.floatingSketchpadKey = ''
        this.refs = null   //要改变宽高的是哪一个元素
        this.maxLeft = null //限制可移动的右侧范围 
        this.mapSet = null  //从数据库拿到的用户设置
        this.getUseSet()
        this.isBoxSelect = false;
        this.panelVisible = true//面板显示 true 显示 false 隐藏
        this.addListenerEvent(); // 绑定监听事件
    }

    addListenerEvent(){
        window.addEventListener("contextmenu", this.contextmenu.bind(this));
    }
    contextmenu(){
        if(this.isBoxSelect){
            this.boxSelect();
        }
        
    }
    setFloatingSketchpadKey(key,index){
        this.floatingSketchpadKey = key
        this.emit('floatingSketchpadKeyChange')
        if(key === ''){
            this.backIndex = -1
        }else{
            this.backIndex = index
        }
        this.emit("checkItem")
    }

    SelectInputerChange(mapStyle,refs,widthOrHeght){
        this.refs = refs
        if(mapStyle.sizeControl === 1){
            this.maxLeft = -380
            if(mapStyle.lengthWidthDirection === 1 ){
                this.changeMapStyle(widthOrHeght.small[0],widthOrHeght.small[1])
            }
            if(mapStyle.lengthWidthDirection === 2 ){
                this.changeMapStyle(widthOrHeght.small[1],widthOrHeght.small[1])
                this.maxLeft = -230
            }
            if(mapStyle.lengthWidthDirection === 3 ){
                this.changeMapStyle(widthOrHeght.small[1],widthOrHeght.small[0])
                this.maxLeft = -230
            }
        }else if(mapStyle.sizeControl === 2){
            this.maxLeft = -460
            if(mapStyle.lengthWidthDirection === 1 ){
                this.changeMapStyle(widthOrHeght.middle[0],widthOrHeght.middle[1])
            }
            if(mapStyle.lengthWidthDirection === 2 ){
                this.changeMapStyle(widthOrHeght.middle[1],widthOrHeght.middle[1])
                this.maxLeft = -285
            }
            if(mapStyle.lengthWidthDirection === 3 ){
                this.changeMapStyle(widthOrHeght.middle[1],widthOrHeght.middle[0])
                this.maxLeft = -285
            }
        }else if(mapStyle.sizeControl === 3){
            this.maxLeft = -609
            if(mapStyle.lengthWidthDirection ===1 ){
                this.changeMapStyle(widthOrHeght.big[0],widthOrHeght.big[1])
            }
            if(mapStyle.lengthWidthDirection === 2 ){
                this.changeMapStyle(widthOrHeght.big[1],widthOrHeght.big[1])
                this.maxLeft = -340
            }
            if(mapStyle.lengthWidthDirection === 3 ){
                this.changeMapStyle(widthOrHeght.big[1],widthOrHeght.big[0])
                this.maxLeft = -340
            }
        }
        this.emit("getMaxLeft")
        this.mapSetChange(mapStyle)
        const windowHeight = window.innerHeight
        let eagleEyeMapTop = windowHeight - this.refs.offsetHeight - 50
        this.refs.style.top= eagleEyeMapTop + "px"
        this.refs.style.left= this.maxLeft  + "px"
    }
    mapSetChange(mapStyle,val){
       let params = {}
       if(this.mapSet){
            params = {
                userId:this.mapSet.userId,
                lengthWidthDirection:mapStyle.lengthWidthDirection,
                situationContent:mapStyle.situationContent,
                sizeControl:mapStyle.sizeControl,
                id: this.mapSet.id ? this.mapSet.id : null,
                defaultScope:this.mapSet.defaultScope
            }
       }else{
            params = {
                lengthWidthDirection:mapStyle.lengthWidthDirection,
                situationContent:mapStyle.situationContent,
                sizeControl:mapStyle.sizeControl,
            }
       }
        this.H.eagleEyeMapSetChange(params).then(res =>{
            if(res.data.code == 200 && val){
                Message({ type: 'success', message: '默认范围修改成功!' })
            }
        })
    }
    
    changeMapStyle(width,height){
        const eagleEyeMapStyle = this.refs.style
        eagleEyeMapStyle.width = width
        eagleEyeMapStyle.height = height
    }
    getUseSet(){
        this.H.userGetSet().then(res =>{
            this.mapSet = res.data.result
            if(res.data && res.data.result && res.data.result.id){
                this.emit("getUserMapSet")
            }
        })
    }

    boxSelect() {
        let boxSelectDom = document.getElementsByClassName("qtBoxSelectBtn")[0];
        if(!this.isBoxSelect){
            this.isBoxSelect = true;
            Message.success("已经开启多选模式,按住ctrl键可以连续叠加选择")
            if(boxSelectDom){
                boxSelectDom.className = "qtPlotControlItemIconContainer qtBoxSelectBtn qtPlotControlItemBlueBack";
            }
            this.IU.changeBoxSelect()
        }else{
            this.isBoxSelect = false;
            this.MU.unlock();
            if(boxSelectDom){
                boxSelectDom.className = "qtPlotControlItemIconContainer qtBoxSelectBtn";
            }
            Message.success("已经关闭多选模式")
        }
        
    }

    changePanelVisible(flag) {
        this.panelVisible = flag;
        this.emit("panelVisibleChange")
    }
 

}

export { toolbar }