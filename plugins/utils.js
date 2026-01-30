export function sdkLoaded(callback) {
  if (window.mapSDK && window.mapSDK.loadComplete && window.mapSDK._selectSet && window.mapSDK._interactionManager && window.mapSDK._commandManager && window.QTC3DEngine.EngineAPI) {
    callback()
  } else {
    let loadInterval = setInterval(() => {
      if (window.mapSDK && window.mapSDK.loadComplete && window.mapSDK._selectSet && window.mapSDK._interactionManager && window.mapSDK._commandManager && window.QTC3DEngine.EngineAPI) {
        clearInterval(loadInterval)
        callback()
      }
    }, 400)
  }
}

//list 树list  indexList:item的index, recursionIndex写0
export function findPlotTreeDataItem(list, indexList, recursionIndex, callback, childrenKey = 'children') {//根据下标查找树结构中的元素进行操作
  if (recursionIndex === (indexList.length - 1)) {
    return callback(list[indexList[recursionIndex]], indexList)
  } else {
    return findPlotTreeDataItem(list[indexList[recursionIndex]][childrenKey], indexList, recursionIndex + 1, callback, childrenKey)
  }
}
export function findPlotTreeDataItem2(list, id, indexList, recursionIndex, callback, childrenKey = 'children') {
  for (let index = 0; index < list.length; index++) {
    const item = list[index];
    if (!item.panelId) {
      findPlotTreeDataItem(list, indexList, recursionIndex, (findItem) => {
        callback(findItem)
      }, childrenKey)
      break;
    }
    if (item.panelId == id) {
      callback(item)
    }
    else findPlotTreeDataItem2(item[childrenKey], id, indexList, recursionIndex, callback, childrenKey)
  }
}

//通过激活标绘图id查找树数据项    recursionType=1表示标绘图层级不再向下寻找
export function findPlotTreeDataItemById(list, id, recursionType, callback, indexs = [], childrenKey = 'children') {//根据下标查找树结构中的元素进行操作
  for (let i = 0; i < list.length; i++) {
    if (list[i].id === id) {
      indexs.push(i)
      return callback(list[i], id, indexs)
    } else {
      if (list[i].type !== recursionType && list[i][childrenKey] && list[i][childrenKey].length) {
        // if (list[i][childrenKey] && list[i][childrenKey].length) {
        indexs.push(i)
        let find = findPlotTreeDataItemById(list[i][childrenKey], id, recursionType, callback, indexs, childrenKey)
        if (find) return find
      }
    }
  }
}

// 递归循环树结构并对每一项进行操作
export function eachTreeDataAndSet(list, callback, indexs = [], zoomInfo = { baseZoom: '', maxZoom: '', minZoom: '' }, groupObject, parentItem) {
    return new Promise(async resolve => {
        var promiseList = []
        promiseList = getPromiseList(list, callback, indexs = [], zoomInfo = { baseZoom: '', maxZoom: '', minZoom: '' }, groupObject, parentItem)
        await Promise.all(promiseList)
        resolve()
    }) 
    function getPromiseList(list, callback, indexs = [], zoomInfo = { baseZoom: '', maxZoom: '', minZoom: '' }, groupObject, parentItem) {
        let eachPromiseList =[]
        list.forEach((item, index) => {
            let copyZoomInfo = JSON.parse(JSON.stringify(zoomInfo))
            let promiseItem = new Promise(async listResolve => {
                if (!item) {
                    listResolve()
                } else {
                    if (item.baseZoom !== '' && item.baseZoom !== undefined && item.baseZoom !== null) copyZoomInfo.baseZoom = item.baseZoom
                    if (item.maxZoom !== '' && item.maxZoom !== undefined && item.maxZoom !== null) copyZoomInfo.maxZoom = item.maxZoom
                    if (item.minZoom !== '' && item.minZoom !== undefined && item.minZoom !== null) copyZoomInfo.minZoom = item.minZoom
                    await callback(item, index, [...indexs, index], copyZoomInfo, groupObject, parentItem)
                    listResolve()
                }
            })
            if (item.children && item.children.length) {
                let list = getPromiseList(item.children, callback, [...indexs, index], copyZoomInfo, item.groupObject, item)
                eachPromiseList.push(...list)
            }
            eachPromiseList.push(promiseItem)
        })
        return eachPromiseList
    }
}

// 递归循环树结构并对每一项进行操作
export function eachTreeDataAndSet2(list, callback, zoomInfo = { baseZoom: '', maxZoom: '', minZoom: '' }, groupObject, parentItem) {
  return new Promise(async resolve => {
    const eachPromiseList = list.map((item, index) => {
      return new Promise(async listResolve => {
        let copyZoomInfo = JSON.parse(JSON.stringify(zoomInfo))
        if (!item) {
          listResolve()
        } else {
          if (item.baseZoom !== '' && item.baseZoom !== undefined && item.baseZoom !== null) copyZoomInfo.baseZoom = item.baseZoom
          if (item.maxZoom !== '' && item.maxZoom !== undefined && item.maxZoom !== null) copyZoomInfo.maxZoom = item.maxZoom
          if (item.minZoom !== '' && item.minZoom !== undefined && item.minZoom !== null) copyZoomInfo.minZoom = item.minZoom
          await callback(item, item.panelId, copyZoomInfo, groupObject, parentItem)
          if (item.children && item.children.length) {
            await eachTreeDataAndSet2(item.children, callback, copyZoomInfo, item.groupObject, item)
          }
          listResolve()
        }
      })
    })
    await Promise.all(eachPromiseList)
    resolve()
  })
}
export function filterMaxMinZoom(zoom) {
  if (zoom === 0 || zoom === '0') return 0
  if (!zoom) return undefined
  if (zoom) return Number(zoom)
}

export function localStorageSetItem(key, value) {
  return localStorage.setItem(key, JSON.stringify(value))
}

export function localStorageGetItem(key) {
  return JSON.parse(localStorage.getItem(key))
}

export function uuid() {
  var d = new Date().getTime();
  var uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      var r = (d + Math.random() * 16) % 16 | 0;
      d = Math.floor(d / 16);
      return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
  return uuid;
}

export function replacePlotHtml(v) {
  let html = v.replace(/<color>/g, "red").replace(new RegExp("{text}", 'g'), "").replace(/<text-fill>/g, "#000000").replace(/<inner-lining-color>/g, "#00000000").replace(/<outer-lining-color>/g, "#00000000")
  var reg = new RegExp("(?<=stroke-width:).*?(?=<stroke-width>)", "g")
  var swArr = html.match(reg)
  if (swArr && swArr.length) {
    for (var i = 0; i < swArr.length; i++) {
      var sw = swArr[i].replace("*", "")
      html = html.replace(sw + "*<stroke-width>", Number(sw) * 1);
    }
  }
  return html
}

// 日期格式化
export function parseTime(time, pattern) {
  if (arguments.length === 0 || [null,undefined].includes(time)) {
    return null
  }
  const format = pattern || '{y}-{m}-{d} {h}:{i}:{s}'
  let date
  if (typeof time === 'object') {
    date = time
  } else {
    if ((typeof time === 'string') && (/^[0-9]+$/.test(time))) {
      time = parseInt(time)
    } else if (typeof time === 'string') {
      time = time.replace(new RegExp(/-/gm), '/').replace('T', ' ').replace(new RegExp(/\.[\d]{3}/gm), '');
    }
    if ((typeof time === 'number') && (time.toString().length === 10)) {
      time = time * 1000
    }
    date = new Date(time)
  }
  const formatObj = {
    y: date.getFullYear(),
    m: date.getMonth() + 1,
    d: date.getDate(),
    h: date.getHours(),
    i: date.getMinutes(),
    s: date.getSeconds(),
    a: date.getDay()
  }
  const time_str = format.replace(/{(y|m|d|h|i|s|a)+}/g, (result, key) => {
    let value = formatObj[key]
    // Note: getDay() returns 0 on Sunday
    if (key === 'a') { return ['日', '一', '二', '三', '四', '五', '六'][value] }
    if (result.length > 0 && value < 10) {
      value = '0' + value
    }
    return value || 0
  })
  return time_str
}

// 最简单的递归循环
export function eachTreeData(list, cb, indexs = []) {
  list.forEach((item, index) => {
    cb(item, index, [...indexs, index])
    if (item.children && item.children.length) {
      eachTreeData(item.children, cb, [...indexs, index])
    }
  })
}

// 将转义符转换成普通字符
export function escape2Html(str) {
  var arrEntities = { 'lt': '<', 'gt': '>', 'nbsp': ' ', 'amp': '&', 'quot': '"' };
  return str.replace(/&(lt|gt|nbsp|amp|quot);/ig, function (all, t) { return arrEntities[t]; });
}
// 查找节点
export function treeFind(tree, func) {
  for (const data of tree) {
    if (func(data)) return data;
    if (data.children) {
      const res = treeFind(data.children, func);
      if (res) return res;
    }
  }
  return null;
}