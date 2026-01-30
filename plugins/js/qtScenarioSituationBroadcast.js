
import Enum from "./qtSimuationBroadcastEnum";
export function dealSectionCameras(item) {
  if(!item) return []
  let cameraAnimationList= []
  if (item && item.cameras && item.cameras.length) {
    let cameraList=item.cameras
    for(let i=0;i<cameraList.length;i++){
      let endPosition=JSON.parse(cameraList[i].cameraView);
      if (endPosition.earth === false){

      }else{
        endPosition.center={
          lng:endPosition.center[0],
          lat:endPosition.center[1]
        }
      }
      let rtti=Enum.cameraSwitchModeList.find(item=>item.value===cameraList[i].cameraSwitch).rtti
      let startTime=i>0?cameraList[i-1].startTime+cameraList[i-1].animationDuration:cameraList[i].startTime
      let obj={
        rtti:rtti,
        startTime:rtti==='QT2DCameraAnimationJump'?cameraList[i].startTime:startTime,
        endTime:cameraList[i].startTime,
        endPosition:endPosition,
      }
      cameraAnimationList.push(obj)
      if(cameraList[i].cameraMovement&&cameraList[i].animationDuration>0){
        let rtti=Enum.cameraSwitchMoveList.find(item=>item.value===cameraList[i].cameraMovement).rtti
        let obj={
          rtti:rtti,
          startTime:cameraList[i].startTime,
          endTime:cameraList[i].startTime+cameraList[i].animationDuration,
          objId:cameraList[i].movementCorrelation?cameraList[i].movementCorrelation:null
        }
        if(rtti==="QT2DCameraAnimationRotate") obj.rotations=cameraList[i].spinningSpeed
        cameraAnimationList.push(obj)
      }
    }
  } else {
    if(item.props.tsStudioView&&item.props.tsStudioView.geoLocation){
      let endPosition=JSON.parse(item.props.tsStudioView.geoLocation);
      if (endPosition.earth === false){

      }else{
        endPosition.center={
          lng:endPosition.center[0],
          lat:endPosition.center[1]
        }
      }
      let obj={
        rtti:"QT2DCameraAnimationJump",
        startTime:item.startTime,
        endTime:item.startTime,
        endPosition:endPosition
      }
      cameraAnimationList.push(obj)
    }
  }
  return cameraAnimationList;
}
//type=0 声音1 type=1 声音2
export function dealSectionAudios(item,type) {
  if (!item) return []
  let audioAnimationList = []
  if (item.audioLists && item.audioLists.length) {
    let audioList = item.audioLists[type] ? item.audioLists[type] : [];
    for (let i = 0; i < audioList.length; i++) {
      audioList[i].startTime = audioList[i].startTime + item.startTime
      audioAnimationList.push(audioList[i])
    }
    return audioAnimationList;
  }
}

//获取手动开始时间点
export  function getHandleStartTimePoints(data) {
  let handleStartTimePoints = [];
  for (let i = 0; i < data.length; i++) {
    if (data[i].children && data[i].children.length > 0) {
      handleStartTimePoints = handleStartTimePoints.concat(
        getHandleStartTimePoints(data[i].children)
      );
    }
    if (data[i].props.playControl === 0) {
      data[i].props.startTime &&
        handleStartTimePoints.push(Number(data[i].props.startTime));
    }
  }
  return handleStartTimePoints;
}

//记录演播初始状态
export function createSnapshot() {
  mapSDK.animationExtension.plotSnapshot = {}
  for (let k in window.mapSDK._objectMap) {
    let plot = window.mapSDK._objectMap[k]
    if (!plot || !plot.getStyleObjOpt) continue
      let oldOptions = plot.getStyleObjOpt()
      oldOptions.controlPoints = JSON.parse(JSON.stringify(plot.controlPoints))
      mapSDK.animationExtension.plotSnapshot[k] = oldOptions
  }
  
}

//恢复演播初始状态
export function recoverSnapshot () {
  var plotSnapshot = mapSDK.animationExtension.plotSnapshot;
  for (var id in plotSnapshot) {
    var plot = mapSDK.getObjFromMapById(id);
    if (!plot) continue;
    let oldOpts = JSON.parse(JSON.stringify(plotSnapshot[id]))
    if (oldOpts.controlPoints) {
      plot.controlPoints = oldOpts.controlPoints
      delete oldOpts.controlPoints
    }
    plot.parseOptions(Object.assign({
      irrevocable: true
    }, oldOpts));
  }
}
