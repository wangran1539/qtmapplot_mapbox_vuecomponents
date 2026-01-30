var CameraDict = {
  '全局视角': {
    name: '全局态势',
    bbox: [[289.85040764775033, 70.26653024708597],
    [2.308366031613758, -37.40018450793911]],
    bboxBig: [[278.6480186299, 59.7054918310],
    [19.695960529, -11.0443556]],
    pitch: 5,
    bearing: 0,
    zoom: 2.702824376136307,
    essential: true,
    ifUpAnimation: false,
    delyTime: 2000
  },

  '巴以冲突': {
    name: '巴以冲突',
    bbox: [[34.977297106457854, 31.689089241998104],
    [33.798721449235956, 31.197568083770435]],
    bboxBig: [[34.977297106457854, 31.689089241998104],
    [33.798721449235956, 31.197568083770435]],
    pitch: 5,
    bearing: 0,
    zoom: 10.471248804584361
  },
  '巴以冲突热点事件': {
    name: '巴以冲突热点事件',
    bbox: [[165.59944034872876, 71.42417841218233],
    [-148.1240070830873, -44.369476822089645]],
    bboxBig: [[165.59944034872876, 71.42417841218233],
    [-148.1240070830873, -44.369476822089645]],
    pitch: 5,
    bearing: 0,
    zoom: 2.4801191924519586
  },
  '巴以冲突定位': {
    name: '巴以冲突定位',
    bbox: [[49.287268941347634, 38.22774115556635], [22.485851071803495, 27.234765522143064]],
    bboxBig: [[49.287268941347634, 38.22774115556635], [22.485851071803495, 27.234765522143064]],
    pitch: 5,
    bearing: 0,
    zoom: 2.985618
  },
  '热点事件': {
    name: '热点事件',
    bbox: [[226.9725406680122, 75.41283191257173], [-53.202139756954665, -18.85450169103052]]
  }
}


var layerIdList = {
  gjss:{

  }
}

class YXUtils {

  constructor() {
    this._name = '原型系统工具类'

  }

  static setCameraByName (name) {
    console.log(this)
    var cameraData = CameraDict[name];
    if (!cameraData) {
      throw new Error('当前名称的相机动画不存在！！');
      return;
    }
    setTimeout(() => {
      let bbox = null;
      if (window.screen && (window.screen.width / window.screen.height) == (16 / 9)) {
        bbox = cameraData.bbox
      } else {
        bbox = cameraData.bboxBig
      }
      map.fitBounds(cameraData.bbox, { animate: true, duration: 2000 });
    }, 1000);
  }

  static _judgeIfMapRenderComplete (key, callBack) {
    var timer = setInterval(() => {
      if (key == 'loadComplete' && window.mapSDK && window.mapSDK.loadComplete) {
        clearInterval(timer);
        if (callBack && callBack instanceof Function) callBack(true)
      }
    }, 10)
  }

  static getUUid () {
    var n = 32
    var str = "abcdefghijklmnopqrstuvwxyz0123456789"; // 可以作为常量放到random外面
    var result = "";
    for (var i = 0; i < n; i++) {
      result += str[parseInt(Math.random() * str.length)];
    }
    return result;
  }


  static setVisibleLayer (dict, check) {
    dict.map((v) => {
      if (map.getLayer(v)) {
        map.setLayoutProperty(v, "visibility", check ? "visible" : "none");
      }
    });

  }
}


export {
  YXUtils
}