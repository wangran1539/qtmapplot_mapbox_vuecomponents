import { uiBase } from '@p/js/class/ui/ui.js'
import { QTMapSelectExtend } from './QTMapSelectExtend'
import { Message } from 'element-ui'

class plotControlTool extends uiBase{
    constructor({ QP }){
        super({ QP })
        this.rtti = 'plotControlTool'
        this.emitConfig = {
            checkItem:"backIndex"//激活工具栏内容
        }
        this.MSE = new QTMapSelectExtend({ QP, parent: this })

        this.isAddListenerEvent = true // 是否监听快捷键
        this.backIndex = -1 // 选中的是标绘工具栏的哪一个
        this.addListenerEvent()
        this.startIsOpen=false  //当前是否开启了格式刷
        this.replacingObjects=[] //正在替换的标号
    }

    addListenerEvent() {
        if (this.isAddListenerEvent) window.addEventListener("keydown", this.handleEvent.bind(this));
        window.addEventListener("contextmenu", this.contextmenu.bind(this));
    }

    removeListenerEvent() {
        window.removeEventListener("keydown", this.handleEvent.bind(this));
    }

    async handleEvent(event, isForce) {
        if(event.repeat) return
        if ((!isForce) && document.hasFocus() && ['TEXTAREA','INPUT'].includes(document.activeElement.tagName)) return
        switch (event.keyCode) {
            case 107://+ 放大
                if (event.preventDefault) event.preventDefault();
                this.chaneObjSizeByScale(1.1);
                break;
            case 109://- 缩小
                if (event.preventDefault) event.preventDefault();
                this.chaneObjSizeByScale(0.9);
                break;
            case 187://= 等大
                break;
            case 87:
                if (event.ctrlKey) {
                    if (event.preventDefault) event.preventDefault();
                    if (event.shiftKey) {//ctrl + Shift + W 等宽对齐
                    } else {//ctrl + W 等宽
                        this.equalWidth();
                    }
                }
                break;
            case 72:
                if (event.ctrlKey) {
                    if (event.preventDefault) event.preventDefault();
                    if (event.shiftKey) {//ctrl + Shift + H 等高对齐
                    } else {//ctrl + H 替换
                        this.doReplace()
                    }
                }
                break;
            case 37:
                if (event.ctrlKey) {
                    if (event.preventDefault) event.preventDefault();
                    if (event.shiftKey) {//ctrl + Shift + ← 水平居中
                        window.alignTool.start("c");
                    } else {//ctrl + ← 左对齐
                        window.alignTool.start("l");
                    }
                }
                break;
            case 39:
                if (event.preventDefault) event.preventDefault();
                if (event.shiftKey) {//ctrl + Shift + → 横向分布
                } else {//ctrl + → 右对齐
                    window.alignTool.start("r");
                }
                break;
            case 38:
                if (event.preventDefault) event.preventDefault();
                if (event.shiftKey) {//ctrl + Shift + ↑ 垂直居中
                    window.alignTool.start("m");
                } else {//ctrl + ↑ 顶端对齐
                    window.alignTool.start("t");
                }
                break;
            case 40:
                if (event.preventDefault) event.preventDefault();
                if (event.shiftKey) {//ctrl + Shift + ↓ 纵向分布
                } else {//ctrl + ↓ 底端对齐
                    window.alignTool.start("b");
                }
                break;
            case 71:
                if (event.ctrlKey) {//ctrl + G 组合编组
                    if (event.preventDefault) event.preventDefault();
                    this.combinationGroup()
                }
                break;
            case 80:
                if (event.ctrlKey) {//ctrl + P 父子编组
                    if (event.preventDefault) event.preventDefault();
                    this.fatherSonGroup()
                }
                break;
            case 85:
                if (event.ctrlKey) {//ctrl + U 取消编辑
                    if (event.preventDefault) event.preventDefault();
                    this.cancelGroup()
                }
                break;
            case 68:
                if (event.ctrlKey) {//ctrl + D 重复
                    if (event.preventDefault) event.preventDefault();
                    this.doRepeat();
                }
                break;
            case 46:
                if (event.ctrlKey) {//ctrl + Del 删除
                    if (event.preventDefault) event.preventDefault();
                    this.doDel();
                }
                break;
            case 67:
                if (event.ctrlKey) {//ctrl + C 复制到
                    if (event.preventDefault) event.preventDefault();
                    this.doCopy();
                }
                break;
            case 88:
                if (event.ctrlKey) {//ctrl + X 剪切到
                    if (event.preventDefault) event.preventDefault();
                    this.doCut();
                }
                break;
            case 86:
                if (event.ctrlKey) {//ctrl + V 粘贴
                    if (event.preventDefault) event.preventDefault();
                    this.doPaste();
                }
                break;
            case 90:
                if (event.ctrlKey) {//ctrl + Z 撤销
                    if (event.preventDefault) event.preventDefault();
                    this.undo();
                }
                break;
            case 89:
                if (event.ctrlKey) {//ctrl + Y 重做
                    if (event.preventDefault) event.preventDefault();
                    this.redo();
                }
                break;
        }
    }
    

    //组合编组
    combinationGroup() {
        const groupId = this.U.uuid();
        let plotGroup = new qtmap.QTObjectManagementGroup(this.MS, { id: groupId });
        let isHaveGroup = false
        this.MS._selectSet.objectArray.forEach(j => {
            if(j.childNodes && j.childNodes.length > 0){
                isHaveGroup = true
            }
        })
        if(isHaveGroup) return Message({type:'warning',message:'编组不可再次进行编组,请先取消编组!'})
        this.MS._selectSet.objectArray.forEach((item) => {
            if (item.rtti === "QTObjectManagementGroup") {
                item.getAllChildObject().forEach((v) => plotGroup.addChild(v));
            } else {
                plotGroup.addChild(item);
            }
        });
        plotGroup.qtPlotManageTreeId = groupId
        qtPluginsManager.groups[plotGroup.qtPlotManageTreeId] = plotGroup
        this.MS._commandManager.do( new QTCommandObjectGroupAdd(this.MS).bindObject(plotGroup));
    }

    //父子编组
    fatherSonGroup() {
        let objList = [];
        let masterNode = false;
        let isHaveGroup = false
        this.MS._selectSet.objectArray.forEach(j => {
            if(j.childNodes && j.childNodes.length > 0){
                isHaveGroup = true
            }
        })
        if(isHaveGroup) return Message({type:'warning',message:'编组不可再次进行编组,请先取消编组!'})
        this.MS._selectSet.objectArray.forEach((item) => {
            if (item.rtti === "QTObjectManagementGroup") {
                if (item.masterNode) masterNode = item.masterNode;
                objList.push(...item.getAllChildObject());
            } else {
                objList.push(item);
            }
        });
        const groupId = objList[objList.length-1].qtPlotManageTreeId;
        let plotGroup = new qtmap.QTObjectManagementGroup(this.MS, { id: groupId });
        plotGroup.qtPlotManageTreeId = groupId;
        plotGroup.addChilds(objList);
        plotGroup.setMasterNode(masterNode || objList[objList.length - 1]);
        qtPluginsManager.groups[plotGroup.qtPlotManageTreeId] = plotGroup
        this.MS._commandManager.do( new QTCommandObjectGroupAdd(this.MS).bindObject(plotGroup));
    }

    //取消编组
    cancelGroup() {
        let groupList = [];
        for (let i in this.MS._selectSet.objectArray) {
            const item = this.MS._selectSet.objectArray[i];
            if (item.rtti === "QTObjectManagementGroup") {
                groupList.push(item);
            }
        }
        if (groupList.length) this.MS._commandManager.do( new QTCommandObjectGroupRemove(this.MS).bindObjects(groupList));
    }

    //格式刷
    startBrush(index, options) {
        let selectPlot = this.MU.getSelectPlot()
        if ( selectPlot && selectPlot.rtti === "QTMapObject" ) {
            this.IU.changeBrushEdit(options)
            Message({type:'success',message:'开启格式刷模式!'})
            this.backIndex = index
            this.emit("checkItem")
        } else {
            Message({type:'warning',message:'请选择一个标号!'})
        }
    }
    endBrush() {
        this.IU.setDefaultInteraction(true)
        Message({type:'success',message:'取消格式化模式!'})
        this.backIndex = -1
        this.emit("checkItem")
    }

    contextmenu(event, isForce){
        if(this.backIndex === 1){
            this.endBrush()
        }
    }

    /**
     * 按比例修改对象长宽--长宽乘以比例
     * @param {*} scale
    */
    chaneObjSizeByScale(scale) {
        this.MS._selectSet.objectArray.forEach((selectObj,index)=>{
            if (selectObj && selectObj._styleNodeManager) {
                for (let i in selectObj._styleNodeManager.objectMap) {
                    const properties = [{ name: "scale", val: selectObj._styleNodeManager.objectMap[i].scale * scale, },];
                    this.MS._commandManager.do( new QTCommandModifyProperties(this.MS).bindObjects(selectObj._styleNodeManager.objectMap[i]).modifyProperties(properties));
                }
            }
        })
    }

    //  等宽
    equalWidth() {
        var selectObjs = this.MS._selectSet.objectArray;
        var width = 0;
        var scale = 0;
        for (var i = 0; i < selectObjs.length; i++) {
            var selectObj = selectObjs[i]._styleNodeManager.objectMap;
            for (let j in selectObj) {
                if (selectObj[j].rtti == "QTSymbolStyle") {
                    if (!width) {
                        width = selectObj[j].width;
                    }
                    if (!scale) {
                        scale = selectObj[j].scale;
                    }
                    this.MS._commandManager.do( new QTCommandModifyProperties(this.MS).bindObjects(selectObj[j]).modifyProperties([{ name: "scale", val: scale }]));
                    this.MS._commandManager.do( new QTCommandModifyProperties(this.MS).bindObjects(selectObj[j]).modifyProperties([{ name: "width", val: width }]));
                }
            }
        }
    }

    /**
     * 修改镜像或者角度
     * @param {*} scale
    */
     chaneObjMirrorOrRotate(type) {
        var selectObj = this.MU.getSelectPlot()
        if (selectObj && selectObj._styleNodeManager) {
            for (let i in selectObj._styleNodeManager.objectMap) {
                if (selectObj._styleNodeManager.objectMap[i][type] !== undefined) {
                    const properties = [{ name: type, val: !selectObj._styleNodeManager.objectMap[i][type],},];
                    this.MS._commandManager.do( new QTCommandModifyProperties(this.MS).bindObjects(selectObj._styleNodeManager.objectMap[i]).modifyProperties(properties));
                }
            }
        }
    }

    /**
    * 修改角度
    */
    chaneObjRotate(num) {
        var selectObj = this.MU.getSelectPlot()
        if (selectObj && selectObj._styleNodeManager) {
            for (let i in selectObj._styleNodeManager.objectMap) {
                if (selectObj._styleNodeManager.objectMap[i].rotation !== undefined) {
                    let rotation =(selectObj._styleNodeManager.objectMap[i].rotation + num) % 360;
                    if (rotation < 0) {
                        rotation = (360 + (selectObj._styleNodeManager.objectMap[i].rotation + num))
                    }
                    const properties = [{ name: "rotation", val: rotation,},];
                    this.MS._commandManager.do( new QTCommandModifyProperties(this.MS).bindObjects(selectObj._styleNodeManager.objectMap[i]).modifyProperties(properties));
                }
            }
        }
    }

    //重复
    doRepeat() {
        this.MSE.repeatSelectObj()
    }

    //复制
    doCopy() {
        this.MSE.copyAllSelect();
    }

    //替换
    doReplace(index) {
        const selectObjs = this.MS._selectSet.objectArray;
        if (!selectObjs.length) return Message({ type: 'warning', message: '请选择一个标号!' })
        
        const firstType = selectObjs[0].plotType
        if (selectObjs.some(item => item.plotType !== firstType)) return Message({ type: 'warning', message: '请选择同类型标号!' })
        if (firstType !== "point") return Message({ type: 'warning', message: '只支持点标号!' })
        
        this.replacingObjects = selectObjs
        this.changeDialog("replace", index)

        const that = this
        function onselectionchange() {
            that.MS.selectSet.EventSelectSetChanged.removeEventHandler(onselectionchange)
            if (that.DATAPASSAGE("toolbar", "floatingSketchpadKey") !== "replace") return
            that.changeDialog("")
            that.replacingObjects = []
        }
        this.MS.selectSet.EventSelectSetChanged.addEventHandler(onselectionchange)
    }

    commitReplace(code) {
        const data = this.MS.getDataFromPlotDict(code)
        if (data.drawType !== this.replacingObjects[0].plotType) return Message({ type: 'warning', message: '只能替换同类型标号!' })
        
        const groupCommand = new QTCommandGroup(this.MS);
        this.replacingObjects.forEach(obj => {
            if(!obj.styleNodeManager) return
            const styles = obj.styleNodeManager.findStylesOfType('QTSymbolStyle', "2d")
            if (styles?.length) {
                this.styleReplace(groupCommand,styles,code,data.width,data.height)
            }

            const styles3d = obj.styleNodeManager.findStylesOfType('QT3DSymbolModelStyle', "3d")
            if (styles3d?.length) {
                this.styleReplace(groupCommand,styles3d,code,data.width,data.height)
            }
        })
        this.MS._commandManager.do(groupCommand)
    }

    styleReplace(groupCommand,styles, code, width, height) {
        styles && styles.forEach(style => {
            const properties = [{ name: "type", val: code,},];
            groupCommand.commands.push(new QTCommandModifyProperties(this.MS).bindObjects(style).modifyProperties(properties));
            if (width) {
                groupCommand.commands.push(new QTCommandModifyProperties(this.MS).bindObjects(style).modifyProperties([{ name: "width", val: width }]));
            }
            if (height) {
                groupCommand.commands.push(new QTCommandModifyProperties(this.MS).bindObjects(style).modifyProperties([{ name: "height", val: height }]));
            }
        })
    }

    changeDialog(key,index) {
        this.METHODPASSAGE('toolbar', 'setFloatingSketchpadKey', key,index) 
    }

    // 删除
    doDel() {
        let objIds = this.MS._selectSet.objectArray.filter(v=>v.rtti === 'QTMapObject').map(v=>v.id)
        const delPlots = this.MS._selectSet.objectArray.filter(v=>{
            let returnFlag = true
            if(v.rtti === 'QTObjectManagementGroup'){
                v.getAllChildObject().forEach(c=>{
                    if(objIds.includes(c.id))returnFlag = false
                })
            }

            // 业务上，某些标号禁止用快捷键删除
            if (v.banDeleteByKey) {
                return false;
            }
            return returnFlag
        })
        
        this.MS._selectSet.removeAll();

        if (delPlots.length) {
            this.MS._commandManager.do( new QTCommandRemove(this.MS).bindObjects(delPlots) );
        }
    }   

    //剪切
    doCut() {
        this.MSE.cutSelectObj();
    }

    //粘贴
    doPaste(pid = undefined ) {
        this.MSE.pasteSelectObj(pid);
    }

    //撤销
    undo() {
        this.MS._commandManager.undo();
        Message({type:'success',message:'撤销成功!'})
    }

    //重做
    redo() {
        this.MS._commandManager.redo();
        Message({type:'success',message:'重做成功!'})
    }



}

export { plotControlTool }