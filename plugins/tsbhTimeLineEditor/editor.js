import { editAnimation, addEditCamera, addEditText,addOrUpdateAudio} from '@p/js/qtSituationBroadcast'

export function filterItem(_itemChildren,animationIconConfig,timeToPx){
    // 返回的数据
    let returnList = []
    // 返回数据的每一项
    let returnListItem = []
    // 是否向returnList中添加
    let isPush = false
    const itemChildren = JSON.parse(JSON.stringify(_itemChildren)).sort((a,b)=>{return a.startTime-b.startTime})
    const filterItemChildren = itemChildren.map(v=>animationIconConfig[v.props.type]).filter(v=>{
      return ['animationIconIn','animationIconOut'].includes(v)
    })
    const firstAnimationType = filterItemChildren[0]
    // 如果第一个显示隐藏的类型是消失，则push
    if(firstAnimationType === 'animationIconOut')isPush = true
    itemChildren.forEach(v=>{
      const itemType = animationIconConfig[v.props.type]
      // 如果是显示动画则push
      if(itemType === 'animationIconIn')isPush = true
      if(isPush)returnListItem.push(v)
      // 如果是消失则重置
      if(isPush && itemType === 'animationIconOut'){
        returnList.push(returnListItem)
        returnListItem = []
        isPush = false
      }
    })
    if(returnListItem.length)returnList.push(returnListItem)
    if(returnList.length === 0)returnList = [[itemChildren[0],itemChildren[itemChildren.length-1]]]
    if(returnList.length){
      returnList = returnList.map((v,i)=>{
        const lastV = v[v.length-1]
        let leftPx = timeToPx(v[0].startTime) + 'px'
        let rightPx = timeToPx(lastV.startTime + lastV.props.lapsedTime) + 'px'
        let radiusType = []
        if(i === 0){
          if(animationIconConfig[v[0].props.type] !== 'animationIconIn'){
            leftPx = '0'
          }else{
            radiusType.push('left')
          }
        }
        if(i === returnList.length-1){
          if(animationIconConfig[lastV.props.type] !== 'animationIconOut'){
            rightPx = '100%'
          }else{
            radiusType.push('right')
          }
        }
        let radiusStyle = ''
        if(radiusType.length === 2){
          radiusStyle = '50px'
        }else if(radiusType[0] === 'left'){
          radiusStyle = '50px 0 0 50px'
        }else if(radiusType[0] === 'right'){
          radiusStyle = '0 50px 50px 0'
        }
        return {
          leftPx,
          rightPx,
          color:'red',
          children:v,
          radiusType,
          radiusStyle,
          stype:animationIconConfig[v[0].props.type],
          etype:animationIconConfig[lastV.props.type]
        }
      })
    }
    return returnList
}

export function cameraMouseDownLapsedTime(event,item,that){
    event.stopPropagation()
    const baseX = event.clientX
    const baseTime = Number(item.animationDuration.toString())
    let saveMoveTime = 0
    let moveTime = 0
    function moveKeyMouseMove(e){
      moveTime = that.pxToTime(e.clientX - baseX)
      let lapsedTime = baseTime + moveTime
      if(lapsedTime < 0){
        lapsedTime = 0
      }else{
        saveMoveTime = moveTime
      }
      item.animationDuration = lapsedTime
    }
    function moveKeyMouseUp(){
      document.removeEventListener('mousemove',moveKeyMouseMove)
      document.removeEventListener('mouseup',moveKeyMouseUp)
      if(saveMoveTime !== 0){
        // 保存鼠标下数据
        item.isTimeLine = true;
        item.cameraEnd=false
        addEditCamera(that.http, that.baseUrl,item).then(res=>{
          that.$emit('refreshTimeLineData',(new Date).getTime())
        }).catch(res=>{
          that.$emit('refreshTimeLineData',(new Date).getTime())
        })
      }
    }
    document.addEventListener('mousemove',moveKeyMouseMove)
    document.addEventListener('mouseup',moveKeyMouseUp)
}

export function cameraMoveMouseDown(event,item,that){
    event.stopPropagation()
    const baseX = event.clientX
    const baseTime = Number(item.startTime.toString())
    let saveMoveTime = 0
    let moveTime = 0
    function moveKeyMouseMove(e){
      moveTime = that.pxToTime(e.clientX - baseX)
      let startTime = baseTime + moveTime
      if(startTime < 0){
        startTime = 0
      }else{
        saveMoveTime = moveTime
      }
      item.startTime = startTime
    }
    function moveKeyMouseUp(){
      document.removeEventListener('mousemove',moveKeyMouseMove)
      document.removeEventListener('mouseup',moveKeyMouseUp)
      if(saveMoveTime !== 0){
         // 保存鼠标下数据
        item.isTimeLine=true;
        addEditCamera(that.http, that.baseUrl,item).then(res=>{
          that.$emit('refreshTimeLineData',(new Date).getTime())
        }).catch(res=>{
          that.$emit('refreshTimeLineData',(new Date).getTime())
        })
      }
    }
    document.addEventListener('mousemove',moveKeyMouseMove)
    document.addEventListener('mouseup',moveKeyMouseUp)
}

export function audioMoveMouseDown(event,item,that){
  event.stopPropagation()
  const baseX = event.clientX
  const baseTime = Number(item.startTime.toString())
  let saveMoveTime = 0
  let moveTime = 0
  function moveKeyMouseMove(e){
    moveTime = that.pxToTime(e.clientX - baseX)
    let startTime = baseTime + moveTime
    if(startTime < 0){
      startTime = 0
    }else{
      saveMoveTime = moveTime
    }
    item.startTime = startTime
  }
  function moveKeyMouseUp(){
    document.removeEventListener('mousemove',moveKeyMouseMove)
    document.removeEventListener('mouseup',moveKeyMouseUp)
    if (saveMoveTime !== 0) {
      addOrUpdateAudio(that.http, that.baseUrl,item).then(res=>{
        that.$emit('refreshTimeLineData',(new Date).getTime())
      }).catch(res=>{
        that.$emit('refreshTimeLineData',(new Date).getTime())
      })
    }
  }
  document.addEventListener('mousemove',moveKeyMouseMove)
  document.addEventListener('mouseup',moveKeyMouseUp)
}

export function textMouseDownLapsedTime(event,item,type="startTime",move="false",that){
    event.stopPropagation()
    const baseX = event.clientX
    const baseTime = Number(item[type].toString())
    let saveMoveTime = 0
    let moveTime = 0
    let lastedTime=item.endTime-item.startTime;
  function moveKeyMouseMove(e) {
      moveTime = that.pxToTime(e.clientX - baseX)
      let time = baseTime + moveTime
      if(time < 0){
        time = 0
      }else{
        saveMoveTime = moveTime
      }
      if (type === 'startTime' && Number(item.endTime) - Number(time) < 1000 || type === "endTime" && Number(time) - Number(item.startTime) < 1000) {
        return
      }
      item[type] = time
      if (move) {
        if(type==='startTime') {
          item.endTime=  item.startTime+lastedTime
        }
      }
    }
    function moveKeyMouseUp(){
      document.removeEventListener('mousemove',moveKeyMouseMove)
      document.removeEventListener('mouseup',moveKeyMouseUp)
      if(saveMoveTime !== 0){
         // 保存鼠标下数据
        addEditText(that.http, that.baseUrl,item).then(res=>{
          that.$emit('refreshTimeLineData',(new Date).getTime())
        }).catch(res=>{
          that.$emit('refreshTimeLineData',(new Date).getTime())
        })
      }
    }
    document.addEventListener('mousemove',moveKeyMouseMove)
    document.addEventListener('mouseup',moveKeyMouseUp)
}

export function editorItemAnimationSliderDown(event,sliderItem,item,that){
    event.stopPropagation()
    that.animationKeySelectId = ''
    const baseX = event.clientX
    const moveIds = sliderItem.children.map(v=>v.id)
    const baseItemChildren = JSON.parse(JSON.stringify(item.children))
    let saveMoveTime = 0
    let moveTime = 0
    function _mousemove(e){
      moveTime = that.pxToTime(e.clientX - baseX)
      for(let i=0;i<item.children.length;i++){
        if(moveIds.includes(item.children[i].id)){
          let startTime = baseItemChildren[i].startTime + moveTime
          if(startTime < 0){
            startTime = 0
          }else{
            saveMoveTime = moveTime
          }
          item.children[i].startTime = startTime
        }
      }
    }
    function _mouseup(){
      document.removeEventListener('mousemove',_mousemove)
      document.removeEventListener('mouseup',_mouseup)
      if(saveMoveTime !== 0){
        // 保存整组数据
        that.updateStartTime(sliderItem.children,saveMoveTime)
      }
    }
    document.addEventListener('mousemove',_mousemove)
    document.addEventListener('mouseup',_mouseup)
}

export function moveKeyMouseDown(event,animationItem,item,that){
    event.stopPropagation()
    that.timeLineEvent({type:'timeLineKeyClick',val:animationItem})
    const baseX = event.clientX
    const baseTime = Number(animationItem.startTime.toString())
    let moveList = []
    item.children.forEach((v,i)=>{
      if(baseTime === v.startTime){
        moveList.push(i)
      }
    })
    let saveMoveTime = 0
    let moveTime = 0
    function moveKeyMouseMove(e){
      moveTime = that.pxToTime(e.clientX - baseX)
      moveList.forEach(i=>{
        let startTime = baseTime + moveTime
        if(startTime < 0){
          startTime = 0
        }else{
          saveMoveTime = moveTime
        }
        item.children[i].startTime = startTime
      })
    }
    function moveKeyMouseUp(){
      document.removeEventListener('mousemove',moveKeyMouseMove)
      document.removeEventListener('mouseup',moveKeyMouseUp)
      if(saveMoveTime !== 0){
        // 保存鼠标下数据
        that.updateStartTime(moveList.map(v=>item.children[v]),saveMoveTime)
      }
    }
    document.addEventListener('mousemove',moveKeyMouseMove)
    document.addEventListener('mouseup',moveKeyMouseUp)
}

export function moveKeyMouseDownLapsedTime(event, animationItem, item, that) {
    event.stopPropagation()
    that.timeLineEvent({type:'timeLineKeyClick',val:animationItem})
    const baseX = event.clientX
    if(animationItem.props.lapsedTime === null ||animationItem.props.type === "superpose"&&animationItem.props.lapsedTime===0)return
    const baseTime = Number(animationItem.props.lapsedTime.toString())
    let saveMoveTime = 0
    let moveTime = 0
    function moveKeyMouseMove(e){
      moveTime = that.pxToTime(e.clientX - baseX)
      let lapsedTime = baseTime + moveTime
      if(lapsedTime < 0){
        lapsedTime = 0
      }else{
        saveMoveTime = moveTime
      }
      animationItem.props.lapsedTime = lapsedTime
    }
    function moveKeyMouseUp(){
      document.removeEventListener('mousemove',moveKeyMouseMove)
      document.removeEventListener('mouseup',moveKeyMouseUp)
      if (saveMoveTime !== 0) {
        // 保存鼠标下数据
        if (animationItem.props.type === "superpose") {
          animationItem.props.fadeInLastTime=animationItem.props.lapsedTime//叠加修改淡入时间
        }
        // if (["flick","focus","gridentColor","motion","move",'object'].includes(animationItem.props.type)) {
        //   if (!animationItem.props.singleTime) {
        //     return
        //   }
        //   let countCode=animationItem.props.type==="flick"?'flickerNum':'loopCount'
        //   animationItem.props[countCode] = Math.round(animationItem.props.lapsedTime / animationItem.props.singleTime)
        //   animationItem.props.lapsedTime=animationItem.props[countCode]*animationItem.props.singleTime
        // }
        editAnimation(that.http, that.baseUrl,animationItem.props).then(res=>{
          that.$emit('refreshTimeLineData',(new Date).getTime())
        })
      }
    }
    document.addEventListener('mousemove',moveKeyMouseMove)
    document.addEventListener('mouseup',moveKeyMouseUp)
}

export function editorTimeScaleDown(event,that){
  let btnType = ''
  if(event.button === 0)btnType = 'left'
  if(event.button === 2)btnType = 'right'
  event.stopPropagation()
  that.animationKeySelectId = ''
  const baseLeft = that.$refs.editorContainerRef.scrollLeft
  const baseX = event.clientX
  const baseTime = that.pxToTime(event.layerX)
  if(btnType === 'left')that.timeLineEvent({type:'changeNowTime',val:baseTime})
  let moveTime = 0
  function _mousemove(e){
    moveTime = that.pxToTime(e.clientX - baseX)
    let moveedTime = baseTime + moveTime
    // that.nowTime = moveedTime
    if(moveedTime){
      if(btnType === 'left')that.timeLineEvent({type:'changeNowTime',val:Math.max(moveedTime,0)})
    }
    if(btnType === 'right')that.$refs.editorContainerRef.scrollLeft = baseLeft - (e.clientX - baseX)
  }
  function _mouseup(){
    document.removeEventListener('mousemove',_mousemove)
    document.removeEventListener('mouseup',_mouseup)
  }
  document.addEventListener('mousemove',_mousemove)
  document.addEventListener('mouseup',_mouseup)
}