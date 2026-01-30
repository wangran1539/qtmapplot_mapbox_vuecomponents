let mapTool={
    plotSelectCallback: null,
    /**
     * 激活拉框选择
     * @param {*} plotSelectCallback 
     */
    activateBoxSelect(plotSelectCallback) {
        this.plotSelectCallback = plotSelectCallback;
        //激活拉框的动作
        let boxSelectInteraction = new QTMap.QTDynamicEditInteraction(
            QTMap.mapSDK
        );
        boxSelectInteraction.allowDragSelect = true;
        boxSelectInteraction.disallowEdit = true
        QTMap.mapSDK._interactionManager.startInteraction(boxSelectInteraction);
        window.mapSDK._selectSet.EventSelectSetChanged.addEventHandler(this.plotSelectCallback);
    },
    /**
     * 取消激活
     */
    deactivateBoxSelect() {
        //激活拉框的动作
        let boxSelectInteraction = new QTMap.QTDynamicEditInteraction(
            QTMap.mapSDK
        );
        boxSelectInteraction.allowDragSelect = false;
        QTMap.mapSDK._interactionManager.startInteraction(boxSelectInteraction);
        //取消选中要素的监听事件
        if (this.plotSelectCallback) {
            window.mapSDK._selectSet.EventSelectSetChanged.removeEventHandler(this.plotSelectCallback);
        }
    },
    

    sdkLoaded(callback){
      if(window.mapSDK && window.mapSDK.loadComplete && window.mapSDK._selectSet && window.mapSDK._interactionManager && window.mapSDK._commandManager && QTC3DEngine.engine){
        callback()
      }else{
        let loadInterval = setInterval(()=>{
          if(window.mapSDK && window.mapSDK.loadComplete && window.mapSDK._selectSet && window.mapSDK._interactionManager && window.mapSDK._commandManager && QTC3DEngine.engine){
            clearInterval(loadInterval)
            callback()
          }
        },400)
      }
    }
}


export {mapTool}