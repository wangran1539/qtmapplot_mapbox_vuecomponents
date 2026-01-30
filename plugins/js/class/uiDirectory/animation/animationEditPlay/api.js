import { uiBase } from '@p/js/class/ui/ui.js'
import { 
    animationUpdateAnimations, addAnimation, getCommonActionList, getPlotObjByCode,
    getLastedActionConfig, deleteAnimation, getTimeLineDataByInfoId, editAnimation, addEditText,
    getDataBySection
} from '@p/js/qtSituationBroadcast'

class animationEditPlayApi extends uiBase{
    constructor({ QP, parent }){
        super({ QP })
        this.P = parent
    }
    getCommonActionList(){
        return getCommonActionList(this.R,this.UC)
    }
    //获取场景所有动画
    async getAllActionTreeListByInfoId(infoId = this.P.getScenesId()) {
        let res = await this.R.get(this.UC.baseUrl + 'info/getByInfoIdForChapter', {
            params: { infoId }
        });
        this.P.expandExtData(res.data.result)
        return res.data.result;
    }

    // 根据code获取标号对象
    getPlotObjByCode(params){
        return new Promise(resolve =>{
            getPlotObjByCode(this.R, this.UC, params).then( res =>{
                let data = res.data.data;
                resolve(data);
            })
        })
    }

    // 根据章节名称获取数据
    getDataBySection(params){
        return new Promise(resolve =>{
            getDataBySection(this.R, this.UC, params).then(res =>{
               let data = res.data;
                resolve(data);
            })
        })
    }
    // 分支编辑接口
    // 不传id为新增方法否则为编辑
    branchSaveOrUpdate(parmas){
        return this.R.post(this.UC.baseUrl + `branch/saveOrUpdate`, { scenarioId:this.P.getScenesId(), chapterId:this.P.chapterId, infoId:this.P.infoId, ...parmas})
    }
    // 获取单个章节信息
    getChapterInfo(infoId = this.P.getScenesId()){
        return new Promise(resolve =>{
            this.getAllActionTreeListByInfoId(infoId).then(res=>{
                resolve(res.find(v=>v.id === this.P.chapterId))
            })
        })
    }
    // 获取时间编辑器的数据
    getTimeLineDataByInfoId(){
        return getTimeLineDataByInfoId(this.R,this.UC,{
            chapterId:this.P.chapterId,
            id:this.P.infoId
        })
    }
    //#region 章节
    //创建修改章节
    chapterSaveOrUpdate(params) {
        return this.R.post(this.UC.baseUrl + 'chapter/saveOrUpdate', params);
    }
    //删除章节
    deleteChapter (params) {
        return this.R.post(this.UC.baseUrl + 'chapter/delete', params);
    }
    //修改章节顺序
    moveChapter(params) {
        return this.R.post(this.UC.baseUrl + 'chapter/moveChapter', params);
    }
    //#endregion

    // 删除分支
    branchDelete(id){
        return this.R.post(this.UC.baseUrl + 'branch/delete', { id });
    }
    // 修改激活的分支
    changeActivedBranch(item){
        return this.R.post(this.UC.baseUrl + 'branch/changeActivedBranch', item);
    }
    // 添加动画
    addAnimation(data){
        return addAnimation(this.R,this.UC,data)
    }
    //插入动画
    insertAnimation(data) {
        return this.R.post(this.UC.baseUrl + 'animation/insertAnimation', data);
    }
    // 删除动画
    deleteAnimation(id){
        return deleteAnimation(this.R,this.UC,id)
    }
    //修改动画名称
    resetAnimationName(data) {
        return this.R.post(this.UC.baseUrl + 'obj/changeObjName', data);
    }
    // 获取动画最近的参数设置
    getLastedActionConfig(type){
        return new Promise(resolve=>{
            getLastedActionConfig(this.R,this.UC,type).then(res=>{
                let returnData = {}
                for(let i in res.data.result){
                    if((!['branchId','chapterId','id','objId','targetObjectId','line','playControl'].includes(i)) && res.data.result[i] !== null){
                        returnData[i] = res.data.result[i]
                    }
                }
                resolve(returnData)
            })
        })
    }

    //批量修改动画持续时间
    animationUpdateBatch(data) {
        return this.R.post(this.UC.baseUrl + 'animation/updateBatch', data);
    }


    //#region 字幕
    //添加修改字幕
    addEditSubtitle (data) {
        return this.R.post(this.UC.baseUrl + 'subtitle/saveOrUpdate', data);
    }
  
    //删除字幕
    deleteSubtitle (id) {
        return this.R.post(this.UC.baseUrl + 'subtitle/delete', {id:id});
    }
    
    //删除全部字幕
    deleteAllSubtitles (id) {
        return this.R.post(this.UC.baseUrl + 'subtitle/deleteByChapterId', {chapterId:id});
    }

    //拆分字幕
    splitSubtitle (data) {
        return this.R.post(this.UC.baseUrl + 'subtitle/subtitleSplit', data);
    }

    //#endregion



    //#region 相机
    //添加修改相机
    addEditCamera ( data) {
        return this.R.post(this.UC.baseUrl + 'camera/saveOrUpdate', data);
    }
  
    //删除相机
    deleteCamera (id) {
        return this.R.post(this.UC.baseUrl + 'camera/delete', {id:id});
    }
  
    //删除全部相机
    deleteAllCameras (id) {
        return this.R.post(this.UC.baseUrl + 'camera/deleteByChapterId', {chapterId:id});
    }
    //#endregion



    //#region 声音
    //添加修改声音
    addOrUpdateAudio (data) {
        return this.R.post(this.UC.baseUrl + 'audio/saveOrUpdateForAudio', data,
        { headers: { 'Content-Type': 'multipart/form-data' } });
    }
  
    //获取声音文件列表
    getAudioList () {
        return this.R.get(this.UC.baseUrl + `audio/list`);
    }
  
    //删除声音id 删除全部声音chapterId track 0 轨道1 1 轨道2
    deleteAudio (data) {
        return this.R.post(this.UC.baseUrl + 'audio/delete', data);
    }

    //#endregion

    animationUpdateAnimations(list,time){
        return animationUpdateAnimations(this.R,this.UC,{
          "intervalTime": time,
          "keyFrames": list.map(v=>v.props)
        })
    }
    editAnimation(param){
        return editAnimation(this.R,this.UC,param)
    }
    addEditText(param){
        return addEditText(this.R,this.UC,param)
    }
    animationMoveNodeBatch(data){
        // 0上1下
        return this.R.post(this.UC.baseUrl + 'animation/moveNodeBatch', data);
    }
    rBranchObjOrdersReOrders(data){
        return this.R.post(this.UC.baseUrl + 'rBranchObjOrders/reOrders', { chapterId:this.P.chapterId, ...data });
    }

    //#region  甘特图

    //后续动作整体移动
    timeLineAllMoveAfterAnimation(data) {
        return this.R.post(this.UC.baseUrl + 'obj/pushBackSpecifiedTime', data);
    }

    //整体移至当前时刻
    timeLineAllMoveAnimationToCurrentTime(item, branchItem) {
        const objId = item.props.targetObjectId
        let removePlotIds = [objId]
        let removeData = [{ "branchId": branchItem.id, "objs": [item.id] }]
        if(this.P.selectTargetObjectIds.includes(objId)){
            removePlotIds = this.P.selectTargetObjectIds
            removeData = []
            this.P.timeLineData.forEach(bv=>{
                let removeBvData = {
                    "branchId": bv.id,
                    "objs": []
                }
                bv.children.forEach(v=>{
                    if(removePlotIds.includes(v.props.targetObjectId)){
                        removeBvData.objs.push(v.props)
                    }
                })
                removeData.push(removeBvData)
            })
        }
        return this.R.post(this.UC.baseUrl + 'obj/moveAnimationToCurrentTime', {
            "chapterId": this.P.chapterId,
            "currentTime": this.P.ATM.nowTime,
            "isOverAll": false,
            "branchObjs":removeData
        });
    }

    //批量删除动画
    animationDeleteBatchFromObjIdAndBranchId(item, branchItem) {
        const objId = item.props.targetObjectId
        let removePlotIds = [objId]
        let removeData = [{ "branchId": branchItem.id, "objIds": [item.id] }]
        if(this.P.selectTargetObjectIds.includes(objId)){
            removePlotIds = this.P.selectTargetObjectIds
            removeData = []
            this.P.timeLineData.forEach(bv=>{
                let removeBvData = {
                    "branchId": bv.id,
                    "objIds": []
                }
                bv.children.forEach(v=>{
                    if(removePlotIds.includes(v.props.targetObjectId)){
                        removeBvData.objIds.push(v.id)
                    }
                })
                removeData.push(removeBvData)
            })
        }
        return this.R.post(this.UC.baseUrl + 'animation/deleteBatchFromObjIdAndBranchId', removeData);
    }

    // 裁剪章节
    cutChapterWithTimeLine(data) {
        return this.R.post(this.UC.baseUrl + 'chapter/cutChapterWithTimeLine', data)
    }
    //#endregion

    animationDeleteBatch(id){
        let ids = [id]
        if(this.P.selectNodeIds.includes(id))ids = this.P.selectNodeIds
        return this.R.post(this.UC.baseUrl + 'animation/deleteBatch', ids);
    }

    videoStart(data) {
        return this.R.post('dataDistribution/video/start', data)
    }

    videoUpload(data) {
        return this.R.post('dataDistribution/video/upload', data)
    }

    videoStop(data) {
        return this.R.post('dataDistribution/video/stop', data)
    }

    videoMix(data) {
        return this.R.post('dataDistribution/video/mix', data)
    }

    videoDownload(url) {
        return this.R.post(url)
    }
    //复盘时使用的infoId
    getInfoId(){
      let postData = {
        scenarioId:this.P.getScenesId()
      }
      return  this.R.post(this.UC.baseUrl + 'info/getReviewInfoId', postData);
    }

    //#region 事件标牌
    // 新增事件标牌
    insertEvent(data) {
        return this.R.post(this.UC.eventUrl + "execute/public_ts_studio_obj_info_i", data)
    }
    // 修改事件标牌
    updateEvent(data) {
        return this.R.post(this.UC.eventUrl + "execute/public_ts_studio_obj_info_u", data)
    }
    // 删除事件标牌
    deleteEvent(data) {
        return this.R.post(this.UC.eventUrl + "execute/public_ts_studio_obj_info_d", data)
    }
    //#endregion

    //#region 播放倍速控制
    // 新增倍速
    insertSpeed(data) {
        return this.R.post(this.UC.eventUrl + "execute/public_ts_studio_speed_i", data)
    }
    // 修改倍速
    updateSpeed(data) {
        return this.R.post(this.UC.eventUrl + "execute/public_ts_studio_speed_u", data)
    }
    // 删除倍速
    deleteSpeed(data) {
        return this.R.post(this.UC.eventUrl + "execute/public_ts_studio_speed_d", data)
    }
    //#endregion
}

export {
    animationEditPlayApi
}