import { eachTreeDataAndSet, treeFind } from "../utils";
import QPClassManager from './classManager'

class pluginsManager {
    constructor() {
        this.refs = {}
        this.plots = {}
        this.groups = {}
        this.class = {}
        this.sockets = null
        this.socketRecordIds = {} // socket订阅集合 记录标绘图id
        this.changePlotIdList = [] // 层级配置标号id
        this.changePlotStyleSet = {} // 层级配置样式
        this.addFlag = false //层级配置方法调用状态
    }

    add(param, name) {
        const addKey = name || param.$options._componentTag
        if (this.refs[addKey]) {
            // console.error(`当前存在${addKey},在这里注册的组件不应该多次引用`)
        } else {
            this.refs[addKey] = param
        }
    }

    remove(param, name) {
        this.refs[name || param.$options._componentTag] = null
    }

    addRealTimePlotSocket(socketUrl) {
        if (!socketUrl) return
        console.log(socketUrl, '实时初始化')
        this.realTimePlotSocket = new cooperateSocket(socketUrl);
        this.realTimePlotSocket.receiveMsg = this.addRealTimePlotSocketOnMsg.bind(this)
    }

    addRealTimePlotSocketOnMsg(msg) {
        const nowControls = this.refs.qtPlotManageTree.controls
        if (nowControls.realTimeId && nowControls.treeNodeShowIds.includes(nowControls.realTimeId)) {
            if (msg.commandType === 'Drawing') {
                if (mapSDK._objectMap[msg.data.id]) {
                    var data = [{
                        name: 'controlPoints',
                        val: msg.data.controlPoints
                    }]
                    var command = new QTCommandModifyProperties(mapSDK).bindObject(mapSDK._objectMap[msg.data.id]).modifyProperties(data)
                    mapSDK._commandManager.do(command)

                } else {
                    const itemPlot = new QTMapObject(mapSDK, msg.data)
                    QTMap.mapSDK._commandManager.do(new QTCommandAdd(QTMap.mapSDK).bindObject(itemPlot));
                }
            }
        }
    }

    addSocket(url) {
        if (!url) return false;
        if (!this.sockets) {
            const socketUrl = url;
            const socketObj = new cooperateSocket(socketUrl);
            this.sockets = socketObj;
            socketObj.receiveMsg = this.receiveCooperateMsg.bind(this)
            return true;
        } else {
            console.warn("socket连接已存在");
        }
        return false;
    }

    removeSocket() {
        if (this.sockets) {
            this.sockets.close();
            this.sockets = null;
        }
    }

    /**
     * 发送协同消息
     * @param msgObj
     */
    sendCooperateMsg(msgObj = {
        plotId: null, type: null, list: null
    }) {
        if (msgObj && msgObj.plotId && msgObj.list) {
            const msg = {
                commandType: "Drawing",
                commandId: null,
                currTime: new Date().getTime(),
                nodeId: msgObj.plotId,
                data: {
                    commandType: msgObj.type,
                    style: null,
                    list: msgObj.list
                }
            }
            switch (msgObj.type) {
                case 'QTCommandAdd':
                    if (msgObj.list && msgObj.list.length) {
                        const objArr = msgObj.list;
                        objArr.forEach(o => {
                            msg.data.style = o.style
                            msg.data.qtPlotManageTreeId = o.id;
                            this.sendMsg(msg);
                        });
                    }
                    break;
                case 'QTCommandRemove':
                    this.sendMsg(msg);
                    break;
                case 'QTCommandModifyProperties':
                case 'QTMultiCommandModifyProperties':
                    if (msgObj.list && msgObj.list.length) {
                        const objArr = msgObj.list;
                        objArr.forEach(o => {
                            msg.data.style = o.style
                            msg.data.qtPlotManageTreeId = o.id;
                            this.sendMsg(msg);
                            // if (o.rtti === "QTMapObject") {
                            //     msg.data.style = o.style
                            //     msg.data.qtPlotManageTreeId = o.id;
                            // } else {
                            //     const options = o.serialize();
                            //     if (QTMap.mapSDK._objectMap[options.objectId]) {
                            //         msg.data.qtPlotManageTreeId = QTMap.mapSDK._objectMap[options.objectId].qtPlotManageTreeId;
                            //         msg.data.style = options;
                            //     }
                            // }
                            // if (msg.data.style) {
                            //     msg.data.style.rtti = o.rtti;
                            //     this.sendMsg(msg);
                            // }
                        });
                    }
                    break;
                case "QTStyleNode":
                    // 不做处理
                    break;
            }
        }
    }

    async receiveCooperateMsg(d) {
        console.log("收到协同消息", d);
        if (d.data) {
            switch (d.data.commandType) {
                case "QTCommandAdd":
                    if (this.refs.qtPlotManageTree) {
                        let showIds = []
                        d.data.list.forEach(t => {
                            t.rootId = this.refs.qtPlotManageTree.PM.PMT.treeDataMap[t.pid].rootId
                            const idList = this.refs.qtPlotManageTree.PM.PMT.getIdList()
                            if (idList.includes(t.pid)) {
                                qtPluginsManager.plots[t.id].groupName = t.pid
                            }
                            if (this.refs.qtPlotManageTree.PM.PMT.treeDataMap[t.id]) {
                                console.error(`id为${t.id}的节点已存在，无法新增`)
                            } else {
                                this.refs.qtPlotManageTree.PM.PMT.treeDataMap[t.id] = t
                            }
                            this.refs.qtPlotManageTree.PM.PMT.listToTree()
                            showIds.push(t.id)

                        });
                        this.refs.qtPlotManageTree.PM.PMT.listToTree()
                        this.QP.METHODPASSAGE('plotManage', 'changeTreeNodeShowIds', showIds, true)

                        this.QP.MS.beginBatch()
                        this.refs.qtPlotManageTree.PM.PMT.changeGroupName()
                        d.data.list.forEach(item => {
                            const callbackItem = item
                            const visible = this.refs.qtPlotManageTree.controls.treeNodeShowIds.includes(callbackItem.id)
                            const isLock = this.refs.qtPlotManageTree.controls.lockIds.includes(callbackItem.id)
                            if (callbackItem.style) this.refs.qtPlotManageTree.PM.PMT.styleToMap({ callbackItem, visible, isLock })
                        })
                        this.QP.MS.endBatch()
                        qtPluginsManager.changePlotIdList = Object.keys(this.QP.MS._objectMap)
                        this.QP.CCU.refreshCountryColorPlot()
                    }
                    break;
                case "QTCommandRemove":
                    if (this.refs.qtPlotManageTree) {
                        d.data.list.forEach(item => {
                            if (this.refs.qtPlotManageTree.PM.PMT.treeDataMap[item]) {
                                this.plots[item].remove();
                                delete this.refs.qtPlotManageTree.PM.PMT.treeDataMap[item]
                            } else {
                                console.error(`id为${item}的节点不存在，无法删除`)
                            }
                        });
                        this.refs.qtPlotManageTree.PM.PMT.listToTree()
                    }
                    break;
                case "QTCommandModifyProperties":
                case "QTMultiCommandModifyProperties":
                    if (this.refs.qtPlotManageTree) {
                        d.data.list.forEach(item => {
                            if (this.refs.qtPlotManageTree.PM.PMT.treeDataMap[item.id]) {
                                // if (item.name && this.refs.qtPlotManageTree.PM.PMT.treeDataMap[item.id].name !== item.name) {
                                //     this.animationObjSaveOrUpdateBatchByPlotTreeId(item.id,item.name)
                                // }
                                this.refs.qtPlotManageTree.PM.PMT.treeDataMap[item.id] = {
                                    ...this.refs.qtPlotManageTree.PM.PMT.treeDataMap[item.id],
                                    ...item
                                }
                                item.rootId = this.refs.qtPlotManageTree.PM.PMT.treeDataMap[item.id].rootId
                                if (this.plots[item.id]) this.plots[item.id].name = this.refs.qtPlotManageTree.PM.PMT.treeDataMap[item.id].name
                                const o = this.plots[item.id]
                                if (o) {
                                    o.baseZoom = item.baseZoom || o.baseZoom
                                    o.fixScreenSize = item.fixScreenSize || o.fixScreenSize
                                    o.maxZoom = item.maxZoom || o.maxZoom
                                    o.minZoom = item.minZoom || o.minZoom
                                    o.scaleMaxZoom = item.scaleMaxZoom || o.scaleMaxZoom
                                    o.scaleMinZoom = item.scaleMinZoom || o.scaleMinZoom
                                }
                                if (item.style && o) {
                                    const itemStyle = JSON.parse(item.style).properties
                                    o.setOverrides(itemStyle.overrides)
                                    function extractChildren(list) {
                                        list.forEach(item => {
                                            if (item.options) {
                                                for (const key in item.options) {
                                                    QTMap.QTStyleGeneralVisitor(o.styleNodeManager.rootNode, function (style) {
                                                        if (style.rtti == item.rtti && style.hasOption(key)) {
                                                            style[key] = item.options[key];
                                                        }
                                                    }).visit()
                                                }
                                            }
                                            if (item.children) extractChildren(item.children)
                                        });
                                    }
                                    const options = extractChildren(itemStyle.styles || [])
                                    // console.log(options, 'options');
                                    o.updateControlPoints(itemStyle.controlPoints);
                                }
                            } else {
                                console.error(`id为${item.id}的节点不存在，无法更新`)
                            }
                        })
                        this.refs.qtPlotManageTree.PM.PMT.listToTree()
                        // if (d.data.style.rtti === "QTMapObject") {
                        //     // 更新书上节点信息
                        //     let currentNode = treeFind(this.refs.qtPlotManageTree.treeData, node => node.id === d.data.qtPlotManageTreeId);
                        //     if (currentNode) {
                        //         currentNode.style = JSON.stringify(d.data.style);
                        //     }
                        //     const o = this.plots[d.data.qtPlotManageTreeId];
                        //     if (o) {
                        //         o.spreadUpdate(d.data.style.properties);
                        //     }
                        // } else {
                        //     const o = this.plots[d.data.qtPlotManageTreeId];
                        //     if (o) {
                        //         QTMap.QTStyleGeneralVisitor(o._styleNodeManager.rootNode, function (style) {
                        //             if (style.id === d.data.style.id) {
                        //                 style.rotation = d.data.style.options.rotation;
                        //                 style.visible = d.data.style.visible;
                        //                 // style.spreadUpdate(d.data.style.options);
                        //                 const renderItemDict = style._renderItemDict;
                        //                 for (const k in renderItemDict) {
                        //                     if (d.data.style.options[renderItemDict[k]] != null) {
                        //                         style[k] = d.data.style.options[renderItemDict[k]];
                        //                     }
                        //                 }
                        //             }
                        //         }).visit()
                        //     }
                        // }

                    }
                    break;
            }
        }

    }

    /**
     * 发送数据 默认行为
     * @param msgObj
     */
    sendMsg(msgObj = {
        commandType: "Drawing",
        commandId: null,
        currTime: new Date().getTime(),
        nodeId: null,
        data: new Object()
    }) {
        // console.log("44444444msgObj", msgObj);
        if (this.sockets && !this.socketRecordIds[msgObj.nodeId]) {
            this.addDistribution(msgObj);
        }
        if (msgObj && msgObj.commandType && msgObj.nodeId && this.sockets) {
            this.sockets.sendMsg(JSON.stringify(msgObj));
        }
    }

    // 添加订阅
    addDistribution(msgObj = {
        nodeId: null,
    }) {
        if (this.sockets && msgObj && msgObj.nodeId && !this.socketRecordIds[msgObj.nodeId]) {
            this.socketRecordIds[msgObj.nodeId] = true;
            this.sendMsg({
                commandType: "Distribution",
                nodeId: msgObj.nodeId,
                currTime: new Date().getTime()
            });
        }
    }

    // 删除订阅
    addUnDistribution(msgObj = {
        currTime: new Date().getTime(),
        nodeId: null,
    }) {
        if (this.sockets && msgObj && msgObj.nodeId && this.socketRecordIds[msgObj.nodeId]) {
            this.sendMsg({
                commandType: "UnDistribution",
                nodeId: msgObj.nodeId,
                currTime: msgObj.currTime
            });
            this.socketRecordIds[msgObj.nodeId] = false;
        }
    }

    // 标号层级样式配置
    plotStyleChange() {
        console.error('有聚合解聚就不需要这块了,请删除调用此方法的地方')
        return
    }
    convertKeyToCamelCase(obj) {
        const newObj = {};
        Object.keys(obj).forEach(key => {
            const camelCaseKey = key.replace(/-([a-z])/g, (match, letter) => letter.toUpperCase());
            newObj[camelCaseKey] = obj[key]
        })
        return newObj
    }
    updataObj(obj1, obj2) {
        const keys = Object.keys(obj1).concat(Object.keys(obj2));
        for (let i = 0; i < keys.length; i++) {
            const key = keys[i];
            if (obj1[key] && obj2[key]) {
                obj1[key] = obj2[key]
            }
        }
        return obj1
    }
}

// // 我的标绘
// public static final Integer PLOT_TYPE = 2;
// // 协同标绘
// public static final Integer COLLABORATION_PLOT_TYPE = 22;
// // 共享标绘
// public static final Integer SHARE_PLOT_TYPE = 23;
// 协同时使用的websocket
class cooperateSocket {
    constructor(url) {
        this._url = url
        this._ws = null
        this.initSocket()
    }

    initSocket() {
        this._ws = new WebSocket(this._url)
        this._ws.onopen = e => {

        }
        this._ws.onmessage = e => {
            try {
                const data = JSON.parse(e.data)
                this.receiveMsg(data);
            } catch (e) {
                console.error(e);
            }

        }
        this._ws.onclose = e => {

        }
    }

    close() {
        this._ws.close()
    }

    sendMsg(msg) {
        if (this._ws && this._ws.readyState === 1) {
            this._ws.send(msg);
        }
    }

    receiveMsg(msg) {

    }
}

function sendMsg(cmdMsg) {
    const { type, cmd } = cmdMsg
    switch (type) {
        case 'QTCommandAdd':

            break;
        case 'QTCommandModifyProperties':

            break;
        case 'QTCommandRemove':

            break;
    }
}

function removeSocket() {
    return window.qtPluginsManager.removeSocket()
}

function addSocket(plotId) {
    const socketUrl = `ws://192.168.3.114:7612/qtshare?nodeId=${plotId}`
    const socketObj = new cooperateSocket(socketUrl)
    return window.qtPluginsManager.addSocket(socketObj)
}

function add(param, name) {
    if (!window.qtPluginsManager) {
        window.qtPluginsManager = new pluginsManager()
    }
    return window.qtPluginsManager.add(param, name)
}

function remove(param) {
    return window.qtPluginsManager.remove(param)
}

function addClass({ REQUEST, URLCONFIG, CLASS }) {
    if (!window.qtPluginsManager.QP) {
        new QPClassManager({ parent: window.qtPluginsManager, MAPSDK: window.mapSDK, REQUEST, URLCONFIG, C3D: QTC3DEngine })
    }
    return window.qtPluginsManager.QPM.add(CLASS)
}

export default { removeSocket, add, remove, sendMsg, addClass }