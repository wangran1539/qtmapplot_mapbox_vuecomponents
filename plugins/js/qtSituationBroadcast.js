//添加动画
export function addAnimation (http, baseUrl, data) {
  let res = http.post(baseUrl.baseUrl + 'obj/saveOrUpdateObjAndAnimationNew', data);
  return res;
}
//修改动画
export function editAnimation (http, baseUrl, data) {
  let res = http.post(baseUrl.baseUrl + 'animation/saveOrUpdate', data);
  return res;
}

//批量修改动画
export function animationUpdateAnimations (http, baseUrl, data) {
  let res = http.post(baseUrl.baseUrl + 'animation/updateAnimations', data);
  return res;
}
//获取动画最新设置
export function getLastedActionConfig (http, baseUrl, type) {
  let res = http.get(baseUrl.baseUrl + 'obj/getLastAnimationParams', {
    params: {
      type: type
    }
  });
  return res;
}                                                                                                                                                                                                                                         //删除动画                                         
export function deleteAnimation (http, baseUrl, id) {
  let res = http.post(baseUrl.baseUrl + 'animation/delete', {
    id: id
  });
  return res;
}
//获取常用动画列表
export function getCommonActionList (http, baseUrl) {
  let res = http.get(baseUrl.baseUrl + 'obj/getCommonlyAnimations');
  return res;
}

//获取行动列表通过标绘图id
export function getActionList (http, baseUrl, id) {
  let res = http.get(baseUrl.baseUrl + 'info/getByInfoId', {
    params: {
      infoId: id
    }
  });
  return res;
}

//获取方案id或计划id获取动画最后播放时间
export function getAnimationEndTime (http, baseUrl, id, type = "schame") {
  let obj = {}
  if (type === 'schame') {
    obj.infoId = id
  } else {
    obj.planId = id
  }
  let res = http.get(baseUrl.baseUrl + `plan/getEndTime`, {
    params: obj
  });
  return res;
}

//获取阶段开始和结束时间，动画所在最小级别的开始时间和结束时间
export function getStartAndEndTime (http, baseUrl, data) {
  let res = http.post(baseUrl.baseUrl + `plan/getStartAndEndTime`, data);
  return res;
}



//获取视图列表通过标绘图id
export function getViewList (http, baseUrl) {
  let res = http.get(baseUrl.baseUrl + `view/list`);
  return res;
}
//获取视图列表通过标绘图id
// export function getViewList (http, baseUrl, id) {
//   let res = http.get(baseUrl.baseUrl + `view/listByType`, {
//     params: {
//       infoId: id
//     }
//   });
//   return res;
// }

//添加阶段
export function addEditStage (http, baseUrl, data) {
  let res = http.post(baseUrl.baseUrl + `stage/saveOrUpdate`, data);
  return res;
}

//删除阶段
export function deleteStage (http, baseUrl, id) {
  let data = {
    id: id
  }
  let res = http.post(baseUrl.baseUrl + `stage/delete`, data);
  return res;
}

//降低阶段级别
export function lowerStageGrade (http, baseUrl, id) {
  let res = http.get(baseUrl.baseUrl + 'stage/lowerGrade', {
    params: {
      id: id
    }
  });
  return res;
}

//提升阶段级别
export function upStageGrade (http, baseUrl, id) {
  let res = http.get(baseUrl.baseUrl + 'stage/upGrade', {
    params: {
      id: id
    }
  });
  return res;
}

//移动拖拽
export function dragNode (http, baseUrl, data) {
  let res = http.post(baseUrl.baseUrl + `stage/moveNode`, data);
  return res;
}

//阶段拖拽
export function dragStageForOrder (http, baseUrl, data) {
  let res = http.post(baseUrl.baseUrl + `stage/dragStageForOrder`, data);
  return res;
}

//添加或修改计划
export function addEditPlan (http, baseUrl, data) {
  let res = http.post(baseUrl.baseUrl + `plan/saveOrUpdate`, data);
  return res;
}

//获取计划列表
export function getPlanList (http, baseUrl) {
  let res = http.get(baseUrl.baseUrl + `plan/listByManageId`);
  return res;
}

//获取计划树列表
export function getPlanTreeList (http, baseUrl, id, type) {
  let res = http.get(baseUrl.baseUrl + `plan/getByPlanId`, {
    params: {
      planId: id,
      type: type//1:演播 带动画 0：标绘 不带动画
    }
  });
  return res;
}

//复制计划(另存计划)
export function copyPlan (http, baseUrl, id) {
  let data = {
    id: id
  }
  let res = http.post(baseUrl.baseUrl + `plan/copyPlan`, data);
  return res;
}


//获取方案列表
export function getSchemeList (http, baseUrl) {
  let res = http.get(baseUrl.baseUrl + `tsScenesScenario/listByUser`);
  return res;
}

//添加编辑方案到计划
export function addEditSchemeToPlan (http, baseUrl, data) {
  let res = http.post(baseUrl.baseUrl + `rPlanInfo/saveOrUpdate`, data);
  return res;
}

//从计划中删除方案
export function deleteSchemeFromPlan (http, baseUrl, id) {
  let data = { id: id }
  let res = http.post(baseUrl.baseUrl + `rPlanInfo/deleteById`, data);
  return res;
}


//计划的方案拖拽排序
export function planSchemeDragSort (http, baseUrl, data) {
  let res = http.post(baseUrl.baseUrl + `rPlanInfo/dragForOrders`, data);
  return res;
}

// 国家筛选条件获取
export function getCountryList (http, baseUrl, id) {
  let res = http.get(baseUrl.baseUrl + 'obj/getContainsCountry', {
    params: {
      infoId: id
    }
  });
  return res;
}

// 阶段筛选条件获取
export function getStageList (http, baseUrl, id) {
  let res = http.get(baseUrl.baseUrl + 'stage/list', {
    params: {
      id: id
    }
  });
  return res;
}

// 类型筛选条件获取
export function getCommonList (http, baseUrl, id) {
  let res = http.get(baseUrl.baseUrl + 'dictCommon/list', {
    params: {
      infoId: id
    }
  });
  return res;
}

// 甘特图标号列表获取
export function getTimeLineDataByInfoId (http, baseUrl, data) {
  let res = http.post(baseUrl.baseUrl + 'info/getTimeLineDataByInfoId', data);
  return res;
}

// 甘特图列表重排序
export function reOderObjs (http, baseUrl, data) {
  let res = http.post(baseUrl.baseUrl + 'obj/reOderObjs', data);
  return res;
}

// 甘特图列表对象动画删除
export function deleteObjAni (http, baseUrl, data) {
  let res = http.post(baseUrl.baseUrl + 'obj/delete', data);
  return res;
}

//标号重命名
export function editAniPlotName (http, baseUrl, data) {
  let res = http.post(baseUrl.baseUrl + `obj/saveOrUpdate`, data);
  return res;
}

//创建修改章节
export function addEditSection (http, baseUrl, data) {
  let res = http.post(baseUrl.baseUrl + 'chapter/saveOrUpdate', data);
  return res;
}

//删除章节
export function deleteSection (http, baseUrl, id) {
  let res = http.post(baseUrl.baseUrl + 'chapter/delete', {
    id:id
  });
  return res;
}


// 获取章节列表
export function getSectionList(http, baseUrl, id) {
  let res = http.get(baseUrl.baseUrl + 'chapter/list', {
    params: {
      infoId: id
    }
  });
  return res;
}


// 获取动画By章节id
export function getActionListBySectionId(http, baseUrl, id) {
  let res = http.get(baseUrl.baseUrl + 'chapter/getChapterWithAnimation', {
    params: {
      id: id
    }
  });
  return res;
}

//获取场景所有动画(此方法已弃用)最新方法在plugins\js\class\uiDirectory\animation\animationEditPlay\animationEditPlay.js
export function getAllActionTreeListByInfoId(http, baseUrl, id) {
  let res = http.get(baseUrl.baseUrl + 'info/getByInfoIdForChapter', {
    params: {
      infoId: id
    }
  });
  return res;
}

// 通过code一次性请求标号数据
export function getPlotObjByCode(http, baseUrl, params){
    let res = http.post(baseUrl.eventUrl + "execute/public_sys_plot_s", params);
    return res;
}

// 通过章节获取数据

export function getDataBySection(http, baseUrl, data){
    let res = http.post(baseUrl.eventUrl + '/json/review_obj_log', data)
    return res;
}

/*********************************相机*************************************** */
//添加修改相机
export function addEditCamera (http, baseUrl, data) {
  let res = http.post(baseUrl.baseUrl + 'camera/saveOrUpdate', data);
  return res;
}

//删除相机
export function deleteCamera (http, baseUrl, id) {
  let res = http.post(baseUrl.baseUrl + 'camera/delete', {
    id:id
  });
  return res;
}

//删除全部相机
export function deleteAllCameras (http, baseUrl, id) {
  let res = http.post(baseUrl.baseUrl + 'camera/deleteByChapterId', {
    chapterId:id
  });
  return res;
}

/*********************************字幕*************************************** */
//添加修改字幕
export function addEditText (http, baseUrl, data) {
  let res = http.post(baseUrl.baseUrl + 'subtitle/saveOrUpdate', data);
  return res;
}

//删除字幕
export function deleteSubtitle (http, baseUrl, id) {
  let res = http.post(baseUrl.baseUrl + 'subtitle/delete', {
    id:id
  });
  return res;
}

//删除全部字幕
export function deleteAllSubtitles (http, baseUrl, id) {
  let res = http.post(baseUrl.baseUrl + 'subtitle/deleteByChapterId', {
    chapterId:id
  });
  return res;
}

/*********************************声音*********************************** */

//添加修改声音
export function addOrUpdateAudio (http, baseUrl, data) {
  let res = http.post(baseUrl.baseUrl + 'audio/saveOrUpdateForAudio', data,
    { headers: { 'Content-Type': 'multipart/form-data' } });
  return res;
}

//获取声音文件列表
export function getAudioList (http, baseUrl) {
  let res = http.get(baseUrl.baseUrl + `audio/list`);
  return res;
}

//删除声音id 删除全部声音chapterId
export function deleteAudio (http, baseUrl, data) {
  let res = http.post(baseUrl.baseUrl + 'audio/delete', data);
  return res;
}


/*********************************场景联播*********************************** */
//新建场景计划
export function addEditScenarioPlan (http, baseUrl, data) {
  let res = http.post(baseUrl.baseUrl + 'tsScenesPlan/saveOrUpdate', data);
  return res;
}


//获取场景计划列表
export function getScenarioPlanList (http, baseUrl) {
  let res = http.get(baseUrl.baseUrl + `tsScenesPlan/list`);
  return res;
}

//添加修改态势场景到计划
export function addEditScenarioToPlan (http, baseUrl, data) {
  let res = http.post(baseUrl.baseUrl + 'tsRPlanScenes/saveOrUpdate', data);
  return res;
}

//删除场景从计划
export function deleteScenarioFromPlan (http, baseUrl, id) {
  let res = http.post(baseUrl.baseUrl + 'tsRPlanScenes/delete', {id:id});
  return res;
}

// 获取场景联播树by计划id
export function getScenarioPlanTreeList(http, baseUrl, id) {
  let res = http.get(baseUrl.baseUrl + 'tsScenesPlan/getScenesPlanById', {
    params: {
      id: id
    }
  });
  return res;
}

//删除场景联播计划
export function deleteScenarioSituationBroadcastPlan (http, baseUrl, id) {
  let res = http.post(baseUrl.baseUrl + 'tsScenesPlan/delete', {id:id});
  return res;
}
















