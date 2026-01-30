import { imgPopupChangeData, jsjdChangeData } from './popupChangeData'
import { YXUtils } from '../utils.js'

//点
export function screenPoint (data, obj, index) {

  let id = null
  if (data.properties.class == "静态部署" || data.properties.class == "动态部署") {
    id = data.properties.Id + 'jtbs'
  }
  var baseScale = 0.95;
  if (data.properties.type == '维和部队') baseScale = 0.8
  var options = {
    "controlPoints": data.geometry.coordinates,//目标控制点坐标，[经度,纬度]
    "id": id || obj + index, //唯一值
    "plotType": 'point',//对象类型
    styles: [//对象组成单元
      {
        "rtti": "QTSymbolStyle",//点图标单元
        "options": {
          "visible": data.properties.show == false ? false : true,//可见性
          "rotation": data.rotation || (data.properties.angle ? Number(data.properties.angle) + 90 : 0),//旋转角度
          "type": data.type,//标号的类型代号，与window.PlotDict中的键或者标号库的类型编码对应
          "color": data.properties.color || "#0000ff",//颜色 默认红色-建议16进制或者rgb格式
          "cls": "cls_1",//标号全局样式控制，必填（之后会优化为选填）
          "height": data.height ? data.height * baseScale : 10,//标号高度 宽高默认30*30
          'opacity': data.opacity == 0 ? data.opacity : 1,//标号透明度
          "width": data.width ? data.width * baseScale : 10,//标号宽度 宽高默认30*30
          "offset": data.properties.offset || [0, 0],//标号偏移度
          'isMirror': data.isMirror || false,//标号是否开启镜像
        }
      },
      {
        "rtti": "QTLabelStyle",//注记单元
        "options": {
          "text": data.properties.name,//注记内容
          "label-color": data.properties.classify || "#000",//注记颜色-建议16进制或者rgb格式
          "label-opacity": data.label_opacity ? data.label_opacity : 0,//注记透明度
          "label-size": 16,//注记大小
          "label-type": "黑体",//注记字体 与QTMap.QTMapFontDicts对应
          "label-rotation": 0,//注记方位角
          "label-offset": data.lable_offset ? data.lable_offset : [0, 0.8],//注记偏移 上下，左右
          "label-anchor": "top",//注记锚点
          "label-halo-color": "#ffffff",//注记底衬颜色
          "label-halo-width": 2,//注记底衬宽度，注意为0的时候也会有一点点宽度，所以最好设置为-1
          "label-visible": data.properties.show == false ? false : true,//注记可见性
          'label-spacing': 0,//注记文字之间的空隙
          "enable-rotation": false//注记是否能调整角度
        }
      }
    ],
    attributes: {//自定义属性，可以随意添加字段与值
      area: '全美',
      type: data.properties.type,
      classify: data.properties.classify,
      properties: data.properties,
      coordinates: data.geometry.coordinates,
      abilities: {
        id: data.properties.id + "ld_line",
        endAngle: data.properties.t_angle,
        startAngle:
          data.properties.f_angle > data.properties.t_angle
            ? data.properties.f_angle - 360
            : data.properties.f_angle,
        radius:
          data.properties.rad_action == 0
            ? data.properties.inter_dis
            : data.properties.rad_action,
      },
      abilitiesData: data.properties.abilitiesData
    },
    "baseZoom": 4,//"3.411909443574867",
  }
  return options
};

//旗帜
export function screenFlag (data, obj, index) {
  var flagObj = {
    "styles": [
      {
        "name": "2D样式",
        "rtti": "QT2DStyleNode",
        "id": YXUtils.getUUid(),
        "objectId": data.properties.id + obj + index,
        "visible": true,
        "options": {
          "layer-opacity": 1
        },
        "children": [
          {
            "name": "基本指挥所",
            "rtti": "QTSymbolStyle",
            "id": YXUtils.getUUid(),
            "objectId": data.properties.id + obj + index,
            "visible": true,
            "options": {
              "layer-opacity": 1,
              "type": "10:101010201000",
              "width": 27.4,
              "height": 32.3,
              "color": "#FF0000",
              "opacity": 1,
              "isMirror": false,
              "isMirrorY": false,
              "rotation": 0,
              "offset": [
                0,
                0
              ],
              "scale": 1.48954768829676,
              "text": null,
              "svg-text": "维和部队",
              "svg-text-offset": [
                0,
                0
              ],
              "svg-text-fill": "#000000",
              "svg-stroke-width": 11.01,
              "svg-inner-lining-color": "#FFFFFF",
              "svg-outer-lining-color": "#ffffff",
              "dynamicMirrorX": [],
              "dynamicMirrorY": [],
              "dynamicOffset": []
            },
            "panelId": "10-01020100_1-QTSymbolStyle-0",
            "children": [
              {
                "name": "",
                "rtti": "QTConnectionLineStyle",
                "id": YXUtils.getUUid(),
                "objectId": data.properties.id + obj + index,
                "visible": true,
                "options": {
                  "layer-opacity": 1,
                  "line-color": "#FF0000",
                  "line-opacity": 1,
                  "line-width": 1,
                  "line-dasharray": [
                    1,
                    0
                  ],
                  "line-smooth": false,
                  "line-offset": 0,
                  "linetype": "straightline",
                  "line-direction": 60,
                  "line-start-offset": [
                    0,
                    0
                  ],
                  "line-length": 0,
                  "anglepercent": 0.5,
                  "angle-space-percent": 0.1,
                  "enable-connline": 0
                },
                "panelId": "10-01020100_1-QTConnectionLineStyle-00",
                "children": []
              }
            ]
          },
          {
            "name": "",
            "rtti": "QTLabelStyle",
            "id": YXUtils.getUUid(),
            "objectId": data.properties.id + obj + index,
            "visible": true,
            "options": {
              "layer-opacity": 1,
              "text": "",
              "label-color": "#FF0000",
              "label-opacity": 1,
              "label-spacing": 0,
              "label-size": 16,
              "label-type": "黑体",
              "label-anchor": "top",
              "label-halo-color": "#FFFFFF",
              "label-halo-width": 0,
              "label-rotation": 0,
              "label-offset": [
                0,
                1
              ],
              "scale": 6.68954768829676,
              "enable-rotation": false,
              "text-max-width": 10,
              "text-justify": "center"
            },
            "panelId": "10-01020100_1-QTLabelStyle-1",
            "children": []
          }
        ]
      },
      // {
      //   "name": "3D样式",
      //   "rtti": "QT3DStyleNode",
      //   "id": YXUtils.getUUid(),
      //   "objectId": data.properties.id + obj + index,
      //   "visible": true,
      //   "options": {
      //     "layer-opacity": 1
      //   },
      //   "children": [
      //     {
      //       "name": "",
      //       "rtti": "QT3DSymbolModelStyle",
      //       "id": YXUtils.getUUid(),
      //       "objectId": data.properties.id + obj + index,
      //       "visible": true,
      //       "options": {
      //         "layer-opacity": 1,
      //         "extrude-height": 1,
      //         "cls": "cls_1",
      //         "type": "10:202000004700",
      //         "color": "#ff0000",
      //         "width": 26.5 * 1.5,
      //         "height": 31.35 * 1.5,
      //         "isMirror": false,
      //         "isMirrorY": false,
      //         "opacity": 1,
      //         "scale": 1000,
      //         "rotation": 0,
      //         "immediatelyUpdate": false,
      //         "xAnchor": 50,
      //         "yAnchor": 50,
      //         "text": null,
      //         "svg-text": "",
      //         "svg-text-offset": [
      //           0,
      //           0
      //         ],
      //         "svg-text-fill": "#000000",
      //         "svg-stroke-width": 1,
      //         "svg-inner-lining-color": "#00000000",
      //         "svg-outer-lining-color": "#00000000",
      //         "dynamicMirrorX": [],
      //         "dynamicMirrorY": [],
      //         "dynamicOffset": [],
      //         "point-height": 0,
      //         "spatial-form": "camera",
      //         "model-code": "",
      //         "model-heading": 0,
      //         "model-pitch": 0,
      //         "model-roll": 0,
      //         "model-scale": 17813.396840298472,
      //         "model-outline-color": "#FFFFFF",
      //         "model-outline-width": 0,
      //         "model-material": "#FFFFFF",
      //         "model-material-mode": 0,
      //         "model-size-type": "visual",
      //         "model-pixel-size": 50,
      //         "model-nodes-animation": {}
      //       },
      //       "panelId": "10-01020100_1-QT3DSymbolModelStyle-0",
      //       "children": [
      //         // {
      //         //   "name": "",
      //         //   "rtti": "QT3DHeightLineStyle",
      //         //   "id": YXUtils.getUUid(),
      //         //   "objectId": data.properties.id + obj + index,
      //         //   "visible": true,
      //         //   "options": {
      //         //     "layer-opacity": 1,
      //         //     "line-color": "#129EFF",
      //         //     "line-type": "dash",
      //         //     "line-width": 1,
      //         //     "line-opacity": 0.5,
      //         //     "line-height": 0
      //         //   },
      //         //   "panelId": "10-01020100_1-QT3DHeightLineStyle-00",
      //         //   "children": []
      //         // }
      //       ]
      //     },
      //     // {
      //     //   "name": "",
      //     //   "rtti": "QT3DTreeLabelStyle",
      //     //   "id": YXUtils.getUUid(),
      //     //   "objectId": data.properties.id + obj + index,
      //     //   "visible": true,
      //     //   "options": {
      //     //     "layer-opacity": 1,
      //     //     "text": "",
      //     //     "label-color": "#000000",
      //     //     "label-opacity": 1,
      //     //     "label-spacing": 0,
      //     //     "label-size": 30,
      //     //     "label-type": "Arial",
      //     //     "label-anchor": "center",
      //     //     "label-halo-color": "#ffb700",
      //     //     "label-halo-width": 0,
      //     //     "enable-rotation": true,
      //     //     "label-offset": [
      //     //       0,
      //     //       40
      //     //     ],
      //     //     "label-rotation": 0,
      //     //     "label-visible": true,
      //     //     "scale": 1,
      //     //     "text-max-width": 10,
      //     //     "text-justify": "center",
      //     //     "point-height": 0,
      //     //     "spatial-form": "camera"
      //     //   },
      //     //   "panelId": "10-01020100_1-QT3DTreeLabelStyle-1",
      //     //   "children": []
      //     // }
      //   ]
      // }
    ],
    "plotType": "point",
    "controlPoints": data.geometry.coordinates,
    // "stylesThree": [
    //   {
    //     "rtti": "QT3DSymbolModelStyle",
    //     "options": {
    //       "type": "10:202000004700",
    //       "spatial-form": "camera",
    //       "model-code": "",
    //       "model-heading": 0,
    //       "model-pitch": 0,
    //       "model-roll": 0,
    //       "model-scale": 1,
    //       "model-size-type": "visual",
    //       "model-pixel-size": 50,
    //       "model-outline-color": "#FFFFFF",
    //       "model-outline-width": 0,
    //       "extrude-height": 1,
    //       "point-height": 0,
    //       "cls": "cls_1",
    //       "color": "#ff0000",
    //       "width": 26.5,
    //       "height": 31.35,
    //       "isMirror": false,
    //       "isMirrorY": false,
    //       "opacity": 1,
    //       "layer-opacity": 1,
    //       "scale": 1000,
    //       "rotation": 0,
    //       "immediatelyUpdate": false,
    //       "xAnchor": 50,
    //       "yAnchor": 50
    //     },
    //     "children": [
    //       {
    //         "rtti": "QT3DHeightLineStyle",
    //         "visible": true,
    //         "options": {
    //           "line-color": "#129EFF",
    //           "line-type": "dash",
    //           "line-width": 1,
    //           "line-opacity": 0.5
    //         },
    //         "panelId": "10-01020100_1-QT3DHeightLineStyle-00"
    //       }
    //     ],
    //     "panelId": "10-01020100_1-QT3DSymbolModelStyle-0"
    //   },
    //   {
    //     "rtti": "QT3DTreeLabelStyle",
    //     "options": {
    //       "text": "",
    //       "label-color": "#000000",
    //       "label-opacity": 1,
    //       "label-size": 30,
    //       "label-type": "Arial",
    //       "label-anchor": "center",
    //       "label-halo-color": "#ffb700",
    //       "label-halo-width": 0,
    //       "label-offset": [
    //         0,
    //         40
    //       ],
    //       "label-visible": true,
    //       "layer-opacity": 1,
    //       "scale": 1,
    //       "spatial-form": "camera",
    //       "point-height": 0
    //     },
    //     "panelId": "10-01020100_1-QT3DTreeLabelStyle-1"
    //   }
    // ],
    "attributes": {
      "plotName": "基本指挥所",
      "plotVerCode": "10:202000004700",
      "plotId": 7471,
      "plotDrawType": "point",
      "country": "中国",
      "qtPlotManageSetBaseZoom": "3.411909443574867"
    },
    "animateAllow": "attack,action,scaleIn,scaleOut,show,fadeIn,fadeOut,moveIn,moveOut,hide,flick,wave,focus,superpose,gridentColor,motion,move,pause,play,transform",
    "baseZoom": "4.411909443574867",
    "id": data.properties.id + obj + index
  }


  // var flagObj = {
  //   id: data.properties.id + obj + index,//唯一值
  //   datas: [
  //     {
  //       height: data.width,//高度，必需值
  //       width: data.height,//宽度
  //       text: data.properties.name,//文本内容
  //       // fillColor: 'blue',//旗面颜色
  //       lineColor: data.properties.color ? data.properties.color : "#0000ff",//线颜色
  //       lineWidth: 2,//线宽
  //       fontBold: 1000,//文字是否加粗
  //       lineLength: 100,//连线线长
  //       angle: 0,//连线初始角度
  //     },
  //   ],
  //   controlPoints: data.geometry.coordinates//基点经纬度
  // }
  return flagObj
}


//线
export function screenLine (data) {
  var options = {
    "id": data.properties.id, //唯一值
    "plotType": "polyline",//绘制类型
    "controlPoints": data.geometry.coordinates,
    "styles": [//必填
      {
        "rtti": "QTLineStyle",//线单元
        "options": {
          "line-color": "blue",//线颜色-建议16进制或者rgb格式
          "line-width": 1,//线宽度
          "line-dasharray": [4, 3, 1, 3],//虚线的间隔比例,如果为[1,0]则绘制的是实线，注意不能为空
          'line-opacity': 1,//线透明度
          // "line-offset": 20//线偏移量，像素单位
        }
      },
      {
        "name": "注记",
        "rtti": "QTAlongLineLabelStyle",
        "options": {
          "label-color": "#F00030",
          "text": "",
          "label-size": 16,
          "label-type": "黑体",
          "label-anchor": "center",
          "label-halo-width": -1,
          "label-halo-color": "#fff",
          "label-visible": false,
          "line-placement": "line"
        }
      }
    ],
    attributes: {//自定义属性，可以随意添加字段与值
      area: '全美',
      type: data.properties.type
    }
  }
  return options
}

//面
export function screenPolygon (data) {
  var options = {
    "id": data.properties.id, //唯一值
    "plotType": "polygon",//绘制类型
    "controlPoints": data.geometry.coordinates[0][0],
    "styles": [//必填
      {
        "rtti": "QTFillStyle",//填充单元
        "options": {
          "fill-opacity": 0,//填充透明度
          "fill-color": data.properties.classify,//填充颜色
        }
      },
      {
        "rtti": "QTOutlineStyle",//外边框单元
        "options": {
          "line-color": data.properties.classify,//线颜色-建议16进制或者rgb格式
          "line-width": 2,//线宽度
          "line-dasharray": [1, 0],//虚线的间隔比例,如果为空则绘制的是实线
          'line-opacity': 0.5,//线透明度
          // "line-offset": 20//线偏移量，像素单位
        }
      }
    ],
    attributes: {//自定义属性，可以随意添加字段与值
      area: '全美',
      type: data.properties.type
    }
  }
  return options
}



//弹框
export function screenPopup (data) {
  let jsjdDom = imgPopupChangeData({
    id: data.properties.id + 'alignPopup',
    popupImg: data.popupImg,
  })
  var popupObject = {
    id: data.properties.id,//唯一值 必填
    coordinates: data.geometry.coordinates,// 坐标,必填 一般与绑定的点目标相同
    type: 'geographical',//地理对齐 必填
    popupDom: jsjdDom,//弹窗dom,必填，为创建好的element元素，为弹窗最终显示的窗内内容
    lineType: "broken",
    connectionDomId: data.properties.id + 'alignPopup', //连接线唯一值
    lineLength: 0.1,//线长 像素单位
    rotation: -45,//方位角
    parallelLineLength: 0.1,
    linearGradient: ['#8b8b8b8e', '#222222'],
    attributes: {//自定义属性，可以随意添加字段与值
      area: '全美',
      type: data.properties.type
    }
  }
  return popupObject
}


//单图片上图
export function screenDom (data) {
  let jsjdDom = imgPopupChangeData({
    id: data.properties.id + 'alignPopup',
    popupImg: data.popupImg,
    // width: 200,
  })
  return jsjdDom
}

//标题带文字弹框
export function jsjdPopup (data) {
  let jsjdDom = jsjdChangeData({
    id: data.properties.id + 'Popup',
    title: data.properties.name,
    type: data.properties.type + "基地",
    popupType: data.properties.popupType
  })

  let jsjdPopupObject = {
    id: data.properties.id,
    coordinates: data.geometry.coordinates,
    type: 'geographical',
    popupDom: jsjdDom,
    lineType: "broken",
    connectionDomId: data.properties.id + 'alignPopup',
    lineLength: parseFloat(data.properties && data.properties.attributes && data.properties.attributes.popup ? data.properties.attributes.popup.armLength : data.properties.armLength) || 100,
    rotation: parseFloat(data.properties && data.properties.attributes && data.properties.attributes.popup ? data.properties.attributes.popup.rotationAngle : data.properties.rotationAngle) || -45,
    parallelLineLength: 0.1,
    linearGradient: ['#8b8b8b8e', '#222222'],
    visible: false
  }
  return jsjdPopupObject
}
