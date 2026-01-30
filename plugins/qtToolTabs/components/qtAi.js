import { nodeToShare } from '../../http/qtPlotMapManagement'

class qtAi {
    constructor({ http, baseUrl, msg }) {
        this.http = http
        this.baseUrl = baseUrl
        this.msg = msg
    }
    // 把四渡赤水标绘图协同给刘航
    collaborativePlotting(postArgument) {
        nodeToShare(this.http, this.baseUrl, {
            viewIds: '',
            writeIds: postArgument.userId,
            nodeId: postArgument.id,
        }).then((res) => {
            if (res && res.data.code == 200) {
                this.msg({ message: "共享成功", type: "success" });
            }
        });
    }
    // 把四渡赤水标绘图共享给刘航
    sharedLabelDrawing(postArgument) {
        nodeToShare(this.http, this.baseUrl, {
            viewIds: postArgument.userId,
            writeIds: '',
            nodeId: postArgument.id,
        }).then((res) => {
            if (res && res.data.code == 200) {
                this.msg({ message: "共享成功", type: "success" });
            }
        });
    }
    // 把当前画面创建成一个叫四渡赤水的地图视图
    createMapView(postArgument) {
        console.error(`createMapView | qtPluginsManager.refs.qtMapManageMapView此调用方式已启用，需要更改函数为通道`)
    }
    // 只打开四渡赤水标绘图
    openSingleLabelDrawing(postArgument) {
        const labelDrawingName = postArgument.labelDrawingName;
        const treeNode = qtPluginsManager.refs.qtPlotManageTree.treeData[0].children[0].children.forEach(() => {
            qtPluginsManager.refs.qtPlotManageTree.treeChangeShow(treeNode, null, false);
        });
        qtPluginsManager.refs.qtPlotManageTree.treeChangeShow(treeNode, null, false);
        this.displayLabelDrawing({ labelDrawingName })
    }
    // 显示四渡赤水2标绘图
    displayLabelDrawing(postArgument) {
        const labelDrawingName = postArgument.labelDrawingName;
        const treeNode = qtPluginsManager.refs.qtPlotManageTree.treeData[0].children.find((plotPic) => plotPic.name === labelDrawingName);
        qtPluginsManager.refs.qtPlotManageTree.treeChangeShow(treeNode);
    }
    // 把四渡赤水标绘图导出到桌面
    exportLabelDrawing(postArgument) {
        // 传id
        const id = postArgument.id;
        const labelDrawingName = postArgument.labelDrawingName;
        qtPluginsManager.refs.qtPlotMapManagement.contextMenuItemClick(
            { name: "导出" },
            {
                item: {
                    id: id,
                    name: labelDrawingName,
                },
            }
        );
    }
    // 把四渡赤水标绘图设置成只在5-12级显示
    setDisplayLevel(postArgument) {
        const { minZoom, maxZoom, id } = postArgument
        qtPluginsManager.refs.qtPlotManage.$refs.qtPlotManageDialog.zoomInfo = {
            item: qtPluginsManager.refs.qtPlotManageTree.treeData[0].children.find(v => v.id === id)
        }
        qtPluginsManager.refs.qtPlotManage.$refs.qtPlotManageDialog.zoomData = { minZoom, maxZoom, id }
        qtPluginsManager.refs.qtPlotManage.$refs.qtPlotManageDialog.zoomSave('setMaxMinZoom')
    }
    // 打开四渡赤水场景
    openScene(postArgument) {
        const id = postArgument.id;
        qtPluginsManager.refs.qtPlotManageTree.refreshTreeData({ id }, undefined, true);
    }
    // 打开四渡赤水标绘图
    openLabelDrawing(postArgument) {
        const labelDrawingName = postArgument.labelDrawingName
        const treeNode = qtPluginsManager.refs.qtPlotManageTree.$refs.qtPlotManageTreeItem.treeData[0]._item.children.find((res) => res.name === labelDrawingName);
        qtPluginsManager.refs.qtPlotManageTree.scenesAddPlotTree([treeNode])
    }
    // 清除当前标绘图所有标注
    clearDrawingAnnotations(postArgument) {
        let removeList = [];
        const id = qtPluginsManager.QP.DATAPASSAGE('plotManage','activateThematicMapId')
        // 拿到标绘图
        let removeObj = qtPluginsManager.QP.DATAPASSAGE('plotManage','treeData')[0].children.find( (remove) => remove.id === id);
        removeObj.children.forEach((remove) => {
            removeList.push(qtPluginsManager.plots[remove.id]);
        });
        mapSDK._commandManager.do(
            new QTCommandRemove(mapSDK).bindObjects(removeList)
        );
    }
    // 重命名当前表绘图
    renamingLabelDrawing(postArgument) {
        const labelDrawingName = postArgument.labelDrawingName;
        const id = qtPluginsManager.QP.DATAPASSAGE('plotManage', 'activateThematicMapId');
        // 拿到标绘图
        let renameObj = qtPluginsManager.QP.DATAPASSAGE('plotManage','treeData')[0].children.find( (renameItem) => renameItem.id === id );
        renameObj.name = labelDrawingName
        nodeUpsert(this.http, this.baseUrl, { id: id, name: labelDrawingName, }).then((res) => {
            if (!treeItem) treeItem = renameObj;
            treeItem.name = labelDrawingName;
            if (qtPluginsManager.plots[id]) qtPluginsManager.plots[id]._options.attributes.plotName = labelDrawingName;
        });
    }
    // 创建一个名叫四渡赤水的标绘图
    createStandardDrawing(postArgument) {
        const labelDrawingName = postArgument.labelDrawingName;
        qtPluginsManager.refs.qtPlotManageTree.$refs.qtPlotManageTreeItem.newPlotTree(null, null,
            labelDrawingName);
    }
    // 把体系A添加到场景中来
    addSystemDiagram(postArgument) {
        const { id, name, displayConfiguration, describe } = postArgument
        const systemObj = {
            id: id,
            name: name,
            type: 2,
            displayConfiguration: displayConfiguration,
            children: null,
            describe: describe,
            isCheck: true,
            open: false,
            showCheckBox: true,
        };
        qtPluginsManager.refs.qtTxcjSystemsManagement.nodeObj(systemObj);
    }
    // 岛链数据集添加到场景中来
    addObjectDataSet(postArgument) {
        const dataSet = {
            id: postArgument.id,
            pid: postArgument.pid,
            name: postArgument.name,
            additionalInfo: postArgument.additionalInfo,
            describe: postArgument.describe,
            show: postArgument.show,
            displayLevel: postArgument.displayLevel,
            type: "DataSet",
            presentInfo: null,
            isCheck: postArgument.isCheck,
        };
        qtPluginsManager.refs.qtZzsjBattlefieldEnvironment.nodeObj1(
            dataSet
        );
    }
    // 切换成影像底图
    switchUnderlay(postArgument) {
        const id = postArgument.id;
        const itemData = qtPluginsManager.refs.mapStyle.copyMapStyleOption.find((v) => v.id === id);
        qtPluginsManager.refs.mapStyle.btnClick(itemData);
    }
    // 切换为二维地图
    switchTo2D(postArgument) {
        let projection = map.getProjection();
        if (projection.name === "globe") {
            QTC3DEngine.EngineAPI.forceUpdate = false
            window.map.setProjection("mercator"); //切换二维
            mapSDK.set3dMode(false)
        }
    }
    // 切换为三维地图
    switchTo3D(postArgument) {
        let projection = map.getProjection();
        if (projection.name === "mercator") {
          QTC3DEngine.EngineAPI.forceUpdate = true
          window.map.setProjection("globe"); //切换三维
          mapSDK.set3dMode(true)
        }
    }
    // 把地图倾斜30度
    mapTilt(postArgument){
        if (postArgument.deg) {
            const deg = postArgument.deg;
            map.flyTo({
              pitch: deg,
            });  
        }else{
            console.log(new Error("错误的处理指令，001"));
        }

    }
    // 将地图缩放到6级
    mapZoom(postArgument){
        const zoom = postArgument.level;
        map.flyTo({
          zoom: zoom,
        });
    }
    // 定位到北京市海淀区
    regionalPositioning(postArgument){
        if (postArgument.point) {
            map.flyTo({
                center: postArgument.point,
                zoom: 6,
            });
        }else{
            console.log(new Error("错误的处理指令，002"));
        }

    }
    revoke(postArgument){
        QTMap.mapSDK._commandManager.undo();
    }
    // 画
    drawStandardDrawings(postArgument){
        postArgument.forEach(item=>{
            let drawStandard = new QTMap.QTMapObject(QTMap.mapSDK, item)
            drawStandard.addToMap()
            // QTMap.mapSDK._commandManager.do(
            //   new QTCommandAdd(qtmap.mapSDK)
            //   .bindObject(drawStandard)
            // );
          })
    }
}

export default qtAi