const playControlList = [
    { label: "与上一项同时", value: 1, icon:"qtPlotAnimationEditPlayMeanshileControl" },
    { label: "上一项结束后开始", value: 2, icon:"qtPlotAnimationEditPlayAfterControl" },
    { label: "设定时间开始...", value: 4, icon: "qtPlotAnimationEditPlaySetTimeControl" },
    { label: "手动开始", value: 0, icon: "qtPlotAnimationEditPlayHandOptControl" },
    { label: "从声音书签开始", value: 3, icon: "qtPlotAnimationEditPlayFromAudioControl" },
    { label: "当前演播时刻", value: 5, icon: "qtPlotAnimationEditPlaySetTimeControl" },
]

const commonActionDefaultValue = {
    'playControl':2,
    'delay':0,
    'startTime':0,
}

const actionDefaultValue = {
    'show':{ "visible": true },
    'fadeIn':{ lapsedTime:1000 },
    'moveIn':{ lapsedTime:1000, moveDirection:'右', moveDistanceScale:.5 },
    'scaleIn':{ lapsedTime:1000, scaleMode:'缩小', scale:3, afterHide:false, beforeShow:false },
    'scaleOut':{ beforeShow:false, "afterHide": true, lapsedTime:1000, scaleMode:'缩小', scale:0.1 },
    'flick':{ singleTime:1000, flickerNum:3 },
    'wave':{ waveType:'circle', color:'#FC7A00', speed:10, radiusScale:1, direction:0, waveContinute:0,waveTime:10000 ,lineWidth:4, fill:false},
    'focus':{ focusType:'circle', focusColor:'#FC7A00', singleTime:500, loopCount:3, focusScale:3, direction:'1',lineWidth:5 },
    'superpose':{ superposeType:'10:101030311000', superposePosition:'centerPoint', color:'#ff0000', size:1, 
        ifFadeIn:false, fadeInLastTime:1000, scale:3, superposeContinute:0, superposeTime:10000
    },
    'gridentColor':{ color:'#ff0000', opacity:1, gridentColorDuration:1000, loopCount:3, gridentContinute:0, gridentDuration:10000 },
    'motion':{ positionChecked:false, angleChecked:false, scaleChecked:false, startPosition:[0,0], endPosition:[0,0], loopDirection:0, loopCount:1,
        singleTime:5000, timeModel:'time', speedModel:"DefaultSpeed", speedNum:1, fadeInLastTime:0, fadeOutLastTime:0,
        startAngle:0, startScale:1, endAngle:0, endScale:1, isLoop:true, fadeInLastTimeChecked:false, fadeOutLastTimeChecked:false,
    },
    'transform':{ ccw:false, playControl:5 },
    'move':{ isFollowPath:true, moveModel:'line', lineType:'polyLine', isFollowHeight:false, frontRotation:"0", scale:1, timeModel:'time',
        speedModel:"DefaultSpeed", speedNum:1, singleTime:5000, loopCount:1, isLoop:true, fadeInLastTimeChecked:true,
        fadeInLastTime:1000, fadeOutLastTimeChecked:false, fadeOutLastTime:1000
    },
    'grow':{ lapsedTime:5000, fadeInLastTimeChecked:true, fadeInLastTime:1000, fadeOutLastTimeChecked:false, fadeOutLastTime:1000 },
    'deform':{ playControl:5 },
    'morph':{ playControl:5 },
    'flow':{ lapsedTime:5000, moveDirection:'front', speed:1, fadeInLastTimeChecked:false,
        fadeInLastTime:1000, fadeOutLastTimeChecked:false, fadeOutLastTime:1000
    },
    'action':{ actionType:'beam', lineColor:'#ff0000', opacity:1, animationSize:1, actionSpeed:1,
        lapsedTime:10000, rotateCheck:false, rotateType:'1', rotateAngle:0, flowSpeed:1,
        plotInfo:{
            "beam-fillColor": "#ff0000",
            "beam-opacity": 1,
            "beam-heading": -90,
            "beam-pitch": 90,
            "beam-roll": 0,
            "beam-angle": 30,
            "beam-offx": 0,
            "beam-offy": 0,
            "beam-offz": 0,
            "beam-type": "detection",
            "beam-ringColor": "#ff0000",
            "beam-ringWidth": 0.06,
            "beam-ringNum": 20,
            "beam-speed": 0.005,
            "beam-fill": false
        },
        operatingMode:1
    },
    'attack':{ lineDashArray:[ 1, 0 ], lineWidth:1, tailPosition:1, tailSymbol:'10:001010106300', tailSymbolSize:1,
        lineColor:'#ff0000', opacity:1, lapsedTime:10000, growthDurationChecked:false, growthDuration:1000,
        textChecked:false, text:'注记文字', actionSpeedChecked:false, actionSpeed:1, blastType:0,
        animationSize:1, animationDuration:10000, animationDelay:0
    },
    'hide':{ "visible": false },
    'fadeOut':{ lapsedTime:1000 },
    'moveOut':{ lapsedTime:1000, moveDirection:'左', moveDistanceScale:.5, },
    'pause':{ lapsedTime:4000 }
}

const commonActionPopupConfig = [
    { name:'播放控制', type:'playControl', key:'playControl' },
    { name:'动作延迟', type:'timeInput', key:'delay' },
]

const unUseCommon = ['transform', 'deform', 'morph']

const actionIconConfig = {
    'show':'broadcastingEditAppear', 'fadeIn':'broadcastingEditFadeIn', 'moveIn':'qtActionMoveIn', 'scaleIn':'broadcastingEditZoom',
    'scaleOut':'qtActionZoom', 'flick':'broadcastingEditTwinkle', 'wave':'qtActionWave', 'focus':'qtActionFocus',
    'superpose':'qtActionOverlay', 'gridentColor':'qtActionColor', 'motion':'qtActionSport', 'transform':'qtActionState',
    'move':'qtActionPath', 'grow':'broadcastingEditGrow', 'deform':'qtActionTransform', 'morph':'qtActionEvolve',
    'flow':'qtActionFlow', 'action':'qtActionAct', 'attack':'qtActionAttack', 'hide':'qtActionDisappear', 'fadeOut':'qtActionFadeout',
    'moveOut':'qtActionMoveout', 'pause':'qtActionPause'
}

const actionListGroupConfig = {
    '进入':['show', 'fadeIn', 'moveIn', 'scaleIn'],
    '退出':['hide', 'fadeOut', 'moveOut', 'scaleOut'],
    '强调':['flick', 'wave', 'focus', 'superpose', 'gridentColor'],
    '动态':['motion', 'transform','move', 'pause'],
    '线面':['grow', 'deform','morph', 'flow' ],
    '行动': ['action', 'attack'],
}

const actionGroupTypeConfig = {
    '进入':'A_in',
    '退出':'A_out',
    '强调':'A_emphasize',
    '动态':'A_dynamic',
    '线面':'A_linePlane',
    '行动':'A_action',
}

const actionGroupType = {

}
for(let i in actionListGroupConfig){
    actionListGroupConfig[i].forEach(v=>{
        actionGroupType[v] = actionGroupTypeConfig[i]
    })
}

//组合编组grow
// const objectGroupActionList = ['show', 'hide', 'fadeIn', 'fadeOut', 'scaleIn', 'scaleOut', 'flick', 'wave', 'focus', 'superpose', 'gridentColor', 'pause', 'moveIn','moveOut' ,'transform','motion','move']
const objectGroupActionList = ['show', 'fadeIn','moveIn','scaleIn','hide','fadeOut','moveOut','scaleOut','flick','transform', 'motion','move']

//单次循环动画列表
const singleLoopActionList = ['flick', 'focus', 'motion', 'move']
//始终存在动画列表
const alwaysActionList = ['gridentColor','wave','superpose']


const actionShortName = {
    'show':'出现', 'fadeIn':'淡入', 'moveIn':'移入', 'scaleIn':'缩放', 'scaleOut':'缩放',
    'flick':'闪烁', 'wave':'波动', 'focus':'聚焦', 'superpose':'叠加', 'gridentColor':'颜色',
    'motion':'运动', 'transform':'状态', 'move':'路径', 'grow':'生长', 'deform':'变形',
    'morph':'演变', 'flow':'流动', 'action':'网电', 'attack':'打击', 'hide':'消失',
    'fadeOut':'淡出', 'moveOut':'移出', 'pause':'暂停'
}

const actionFullName = {
    ...actionShortName,
    'action':'网络/电磁行动', 'attack':'打击行动'
}

const actionPopupConfig = {
    'show':[],
    'fadeIn':[
        { name: "持续时间", type: "timeInput", key: "lapsedTime" },
    ],
    'moveIn':[
        { name: "持续时间", type: "timeInput", key: "lapsedTime" },
        { name: "运动方向", type: "select", key: "moveDirection", selectList: [
                { label: "向上", value: "上" },
                { label: "向下", value: "下" },
                { label: "向左", value: "左" },
                { label: "向右", value: "右" },
            ],
        },
        { name: "运动距离", type: "numberInput", key: "moveDistanceScale", max: Infinity, min: 0 },
    ],
    'scaleIn':[
        { name: "持续时间", type: "timeInput", key: "lapsedTime" },
        { name: "缩放模式", type: "scaleMode", key: "scaleMode", scaleName:'起始倍数', scaleKey:'scale', '缩小':{ max:50, min:1, step:1 }, '放大':{ max:1, min:.1, step:.1 }, selectList: [
                { label: "放大", value: "放大" },
                { label: "缩小", value: "缩小" }
            ]
        },
    ],
    'flick':[
        { name: "单次时间", type: "timeInput", key: "singleTime" },
        { name: "循环次数", type: "numberInput", key: "flickerNum" },
    ],
    'wave':[
        // { name: "持续时间", type: "timeInput", key: "lapsedTime" },
        { name:'波动持续', type:'superposeTimeModel', key:'waveContinute', timeKey:'waveTime', bindTimeKeys:['lapsedTime'], selectList:[
            { label: "始终波动", value: 0 },
            { label: "按持续时间", value: 1 },
        ]},
        { name: "波动形状", type: "select", key: "waveType", selectList: [
                { label: "圆形", value: "circle" },
                { label: "方形", value: "rectangle" },
                { label: "菱形", value: "diamond" },
                { label: "五角星", value: "pentagram" }
            ]
        },
        { name: "波动填色", type: "select", key: "fill", selectList: [
                { label: "无填色", value: false },
                { label: "填色", value: true }
            ]
        },
        { name: "波动线宽", type: "numberInput", key: "lineWidth" },
        { name: "波动颜色", type: "colorInput", key: "color" },
        { name: "波动快慢", type: "numberInput", key: "speed" },
        { name: "波动大小", type: "numberInput", key: "radiusScale" },
        { name: "波动方向", type: "select", key: "direction", selectList:[
                { label: "向内", value: 1 },
                { label: "向外", value: 0 },
            ] 
        },
    ],
    'focus':[
        { name: "聚焦形状", type: "select", key: "focusType", selectList: [
                { label: "圆形", value: "circle" },
                { label: "方形", value: "rectangle" },
                { label: "菱形", value: "diamond" },
                { label: "五角星", value: "pentagram" },
                { label: "准星", value: "quasicenter" }
            ]
        },
        { name: "聚焦线宽", type: "numberInput", key: "lineWidth" },
        { name: "聚焦颜色", type: "colorInput", key: "focusColor" },
        { name: "单次时间", type: "timeInput", key: "singleTime" },
        { name: "循环次数", type: "numberInput", key: "loopCount" },
        { name: "聚焦大小", type: "numberInput", key: "focusScale" },
        { name: "聚焦方向", type: "select", key: "direction", selectList:[
                { label: "向内", value: 1 },
                { label: "向外", value: 0 },
            ] 
        },
    ],
    'superpose':[
        { name:'叠加持续', type:'superposeTimeModel', key:'superposeContinute', timeKey:'superposeTime', bindTimeKeys:['lapsedTime'], selectList:[
            { label: "始终叠加", value: 0 },
            { label: "按持续时间", value: 1 },
        ],ifFadeInKey:'ifFadeIn'},
        { name: "叠加标号", type: "svgSelect", key: "superposeType" },
        { name: "叠加位置", type: "select", key: "superposePosition", selectList:[
                { label: "几何中心点", value: 'centerPoint' },
                { label: "标号定位点", value: 'positionPoint' },
            ] 
        },
        { name: "标号颜色", type: "colorInput", key: "color" },
        { name: "标号大小", type: "numberInput", key: "size", max: Infinity, min: 0 },
        { name: '淡入效果', type:'checkbox', key:'ifFadeIn' },
        { name: "时间", type: "timeInput", key: "fadeInLastTime", disabledKey:'ifFadeIn' },
        { name: "缩放", type: "numberInput", key: "scale", disabledKey:'ifFadeIn' },

    ],
    'gridentColor':[
        { name:'变色持续', type:'superposeTimeModel', key:'gridentContinute', timeKey:'gridentDuration', selectList:[
            { label: "始终改变颜色", value: 0 },
            { label: "按持续时间", value: 1 },
        ], countKey:'loopCount', oneTimeKey:'gridentColorDuration', },
        { name: "变化颜色", type: "colorInput", key: "color" },
        { name: "透明度", type: "numberInput", key: "opacity", max: 1, min: 0, step:.1 },
        { name: "单次时间", type: "timeInput", key: "gridentColorDuration" },
        { name: "循环次数", type: "numberInput", key: "loopCount" },
    ],
    'motion':[
        { name: '起始状态', type: 'getPlotInfoBtn', btnName:'获取当前状态', position:'startPosition', angle:'startAngle', scale:'startScale' },
        { name: "位置", type: "checkPlaceInput", checkKey:'positionChecked', key: "startPosition" },
        { name: "角度", type: "checkNumberInput", checkKey:'angleChecked', key: "startAngle", min: -360, max: 360 },
        { name: "大小", type: "checkNumberInput", checkKey:'scaleChecked', key: "startScale", min: 0, max: Infinity },
        { name: '结束状态', type: 'getPlotInfoBtn', btnName:'获取当前状态', position:'endPosition', angle:'endAngle', scale:'endScale' },
        { name: "位置", type: "checkPlaceInput", checkKey:'positionChecked', key: "endPosition" },
        { name: "角度", type: "checkNumberInput", checkKey:'angleChecked', key: "endAngle", min: -360, max: 360 },
        { name: "大小", type: "checkNumberInput", checkKey:'scaleChecked', key: "endScale", min: 0, max: Infinity },
        // { name: "单次时间", type: "timeInput", key: "singleTime" },
        { name: "时间模式", type: "timeModel", key: "timeModel", timeKey:'singleTime', speedKey:'speedModel', speedNum:'speedNum', selectList:[
                { label: "持续时间", value: 'time' },
                { label: "基准速度计算时间", value: 'speed' }
            ]
        },
        { name: "旋转方向", type: "select", key: "loopDirection", selectList:[
                { label: "顺时针", value: 0 },
                { label: "逆时针", value: 1 }
            ] 
        },
        { name: "循环次数", type: "numberInput", key: "loopCount" },
        { name: "循环类型", type: "select", key: "isLoop", selectList:[
                { label: "往返循环", value: true },
                { label: "重复循环", value: false }
            ]
        },
        { name: "淡入", type: "checkTimeInput", checkKey:'fadeInLastTimeChecked', key: "fadeInLastTime" },
        { name: "淡出", type: "checkTimeInput", checkKey:'fadeOutLastTimeChecked', key: "fadeOutLastTime" },
    ],
    'transform':[
        { name:'播放控制', type:'playControl', key:'playControl' },
        { name: "旋转方向", type: "select", key: "ccw", selectList: [
                { label: "顺时针", value:false },
                { label: "逆时针", value:true }
            ], 
        },
    ],
    'move':[
        { name: "模式", type: "drawModel", key: "moveModel", selectList: [
                { label: "绘制路径", value:'line' },
                { label: "选择标绘对象", value:'obj' }
            ],
            lineName:'路径线型', lineKey:'line',lineControlPointsKey:'lineControlPoints', lineSelectKey:'lineType', lineBtnName:'绘制路径', lineSelectList:[
                { label: "折线", value: "polyLine" },
                { label: "曲线", value: "curve" }
            ],
            objName: '标绘对象', objIdKey: 'blastObjId', objLineKey: 'line', objLineControlPointsKey: 'lineControlPoints', objKey: 'plotName', objBtnName: '选取对象',
            heightName:"高度变化", heightSelectKey:"isFollowHeight",heightSelectList:[
                { label: "跟随路径高度", value: true },
                { label: "不随路径高度", value: false }
            ]
        },
        { name: "当前标号", type: "svgSelect", key: "superposeType", disabled:true },
        { name: "角度变化", type: "select", key: "isFollowPath", selectList: [
                { label: "跟随路径旋转", value: true },
                { label: "不随路径旋转", value: false }
            ],
        },
        { name: "向前方向", type: "select", key: "frontRotation", selectList: [
                { label: "上", value: "0" },
                { label: "下", value: "180" },
                { label: "左", value: "270" },
                { label: "右", value: "90" }
            ],
        },
        { name: "缩放倍数", type: "numberInput", key: "scale", max: 50, min: 0.1 },
        // { name: "单次时间", type: "timeInput", key: "singleTime" },
        { name: "时间模式", type: "timeModel", key: "timeModel", timeKey:'singleTime', speedKey:'speedModel', speedNum:'speedNum', selectList:[
                { label: "持续时间", value: 'time' },
                { label: "基准速度计算时间", value: 'speed' }
            ]
        },
        { name: "循环次数", type: "numberInput", key: "loopCount" },
        { name: "循环类型", type: "select", key: "isLoop", selectList: [
                { label: "往返循环", value: true },
                { label: "重复循环", value: false }
            ],
        },
        { name: "淡入", type: "checkTimeInput", checkKey:'fadeInLastTimeChecked', key: "fadeInLastTime" },
        { name: "淡出", type: "checkTimeInput", checkKey:'fadeOutLastTimeChecked', key: "fadeOutLastTime" },
    ],
    'grow':[
        { name: "持续时间", type: "timeInput", key: "lapsedTime" },
        { name: "淡入", type: "checkTimeInput", checkKey:'fadeInLastTimeChecked', key: "fadeInLastTime" },
        { name: "淡出", type: "checkTimeInput", checkKey:'fadeOutLastTimeChecked', key: "fadeOutLastTime" },
    ],
    'deform':[
        { name:'修改标号的形状', type:'li', liType:'controlPoints', key:'startKeyframes' },
        { name:'播放控制', type:'playControl', key:'playControl' },
    ],
    'morph':[
        { name:'修改占领区的形状', type:'li', liType:'shapeEdit', key:'startKeyframes' },
        { name:'播放控制', type:'playControl', key:'playControl' },
    ],
    'flow':[
        { name: "持续时间", type: "timeInput", key: "lapsedTime" },
        { name: "流动方向", type: "select", key: "moveDirection", selectList: [
                { label: "正向", value: "front" },
                { label: "反向", value: "back" }
            ],
        },
        { name: "流动速度", type: "numberInput", key: "speed", max: Infinity, min: 0 },
        { name: "淡入", type: "checkTimeInput", checkKey:'fadeInLastTimeChecked', key: "fadeInLastTime" },
        { name: "淡出", type: "checkTimeInput", checkKey:'fadeOutLastTimeChecked', key: "fadeOutLastTime" },
    ],
    'action':[
        { name: "动作模式", type: "select", key: "operatingMode", selectList: [
                { label: "单独", value: 1 },
                { label: "挂接", value: 2 }
            ],
        },
        { name: "动作类型", type: "select", key: "actionType", selectList: [
                { label: "定向波束探测", value: "beam" }, 
                { label: "定向干扰", value: "interference" }, 
                { label: "定向渐变圆锥探测", value: "gradientcone" }, 
                { label: "定向圆锥探测", value: "cone" }, 
                { label: "动态双曲面探测", value: "hyperbolic" }, 
                { label: "静态半球探测", value: "hemisphere" }, 
                { label: "静态反向半球探测", value: "reversehemisphere" }, 
                { label: "定向扇形探测", value: "fanshaped" }, 
                { label: "定向立锥探测", value: "verticalcone" }, 
            ],
        },
        { name: "动作颜色", type: "colorOpacity", colorKey: "lineColor", opacityKey:'opacity' },
        { name: '瞄准点', type: 'getPlotIdBtn', btnName:'标定瞄准点/标号对象', positionKey:'endPos', plotIdKey:'blastObjId' },
        { name: "形状大小", type: "numberInput", key: "actionSize", max: Infinity, min: 0 },
        { name: "动画速度", type: "numberInput", max: Infinity, min: 0, key: "actionSpeed" },
        { name: "持续时间", type: "timeInput", key: "lapsedTime" },
        { name: '转动', type:'checkbox', key:'rotateCheck' },
        { name: "类型", type: "select", key: "rotateType", disabledKey:'rotateCheck', selectList: [
                { label: "来回摆动", value: "1" },
                { label: "同向转动", value: "2" }
            ],
        },
        { name: "角度", type: "numberInput", key: "rotateAngle", disabledKey:'rotateCheck' },
        { name: "速度", type: "numberInput", key: "flowSpeed", disabledKey:'rotateCheck' },
    ],
    'attack':[
        { name: '瞄准点', type: 'getPlotIdBtn', btnName: '标定瞄准点/标号对象', positionKey: 'endPos', plotIdKey: 'blastObjId', requiredCode: "endPos" },
        { name: "线型", type: "lineSelect", key: "lineDashArray", selectList:  [
            { "label": "实线", "value": [1, 0] },
            { "label": "方点线", "value": [ 1, 2 ] },
            { "label": "短划线1", "value": [2, 2] },
            { "label": "短划线2", "value": [4, 2] },
            { "label": "短划线3", "value": [ 6, 2 ] },
            { "label": "点划线1", "value": [ 4, 2, 1, 2 ] },
            { "label": "点划线2", "value": [ 4, 2, 1, 2, 1, 2 ] },
            { "label": "点划线3", "value": [ 4, 2, 1, 2, 1, 2, 1, 2 ] },
            { "label": "常规虚线1", "value": [ 6, 2, 3, 2 ] },
            { "label": "常规虚线2", "value": [ 6, 2, 3, 2, 3, 2 ] },
            { "label": "常规虚线3", "value": [ 6, 2, 3, 2, 3, 2, 3, 2 ] }
         ],
        },
        { name: "线宽", type: "numberInput", key: "lineWidth" },
        { name: "尾部位置", type: "numberInput", max:1, min:0, step:.1, key: "tailPosition" },
        { name: "尾部形状", type: "svgSelect", key: "tailSymbol", "range": [ 130 ] },
        { name: "尾部大小", type: "numberInput", key: "tailSymbolSize" },
        { name: "动作颜色", type: "colorOpacity", colorKey: "lineColor", opacityKey:'opacity' },
        { name: "持续时间", type: "timeInput", key: "lapsedTime" },
        { name: "生长", type: "checkTimeInput", checkKey:'growthDurationChecked', key: "growthDuration" },
        { name: "注记", type: "checkTextInput", checkKey:'textChecked', key: "text" },
        { name: "流动", type: "checkNumberInput", checkKey:'actionSpeedChecked', key: "actionSpeed" },
        { name: "炸点动效", type: "select", key: "blastType", selectList: [
                { label: "无", value: 0 },
                { label: "爆炸", value: 1 },
                { label: "地面爆炸", value: 2 },
                { label: "空中爆炸", value: 3 },
                { label: "多个炸点", value: 4 },
                { label: "红波动", value: 5 },
                { label: "黄波动", value: 6 },
            ],
        },
        { name: "动效大小", type: "numberInput", key: "animationSize", disabledKey:'blastType' },
        { name: "动效时长", type: "timeInput", key: "animationDuration", disabledKey:'blastType' },
        { name: "动效延迟", type: "timeInput", key: "animationDelay", disabledKey:'blastType' },
    ],
    'hide':[],
    'fadeOut':[
        { name: "持续时间", type: "timeInput", key: "lapsedTime" },
    ],
    'moveOut':[
        { name: "持续时间", type: "timeInput", key: "lapsedTime" },
        { name: "运动方向", type: "select", key: "moveDirection", selectList: [
                { label: "向上", value: "上" },
                { label: "向下", value: "下" },
                { label: "向左", value: "左" },
                { label: "向右", value: "右" },
            ]
        },
        { name: "运动距离", type: "numberInput", key: "moveDistanceScale", max: Infinity, min: 0 },
    ],
    'scaleOut':[
        { name: "持续时间", type: "timeInput", key: "lapsedTime" },
        { name: "缩放模式", type: "scaleMode", key: "scaleMode", scaleName:'终止倍数', scaleKey:'scale', '缩小':{ max:1, min:.1, step:.1 }, '放大':{ max:50, min:1, step:1 }, selectList: [
                { label: "放大", value: "放大" },
                { label: "缩小", value: "缩小" }
            ]
        },
    ],
    'pause':[
        { name: "持续时间", type: "timeInput", key: "lapsedTime" },
    ]
}

//相机切换
const cameraSwitchModeList = [
    { label: "直接切换", value: 0, rtti:"QT2DCameraAnimationJump" },
    { label: "平移切换", value: 1, rtti:"QT2DCameraAnimation"/*不加也是它*/ },
    { label: "跳跃切换", value: 2, rtti:"QT2DCameraAnimationFly" } 
]
  
//相机运动
const cameraSwitchMoveList = [
    { label: "无", value: 0, },
    { label: "跟随运动", value: 1, rtti:"QT2DCameraAnimationFollow" },
    { label: "旋转运动", value: 2, rtti:"QT2DCameraAnimationRotate" }
]

  //切换模式
const chapterSwitchMoldeList = [
    { label: "直接切换", value: 0, icon: "qtActionPlanEditorCamera" },
    { label: "直线运动", value: 1, icon: "qtActionPlanEditorSwitchMode2" },
    { label: "拉升运动", value: 2, icon: "qtActionPlanEditorSwitchMode2" },
]

const speedOptionList = [
    { label: '通用基准速度', key: 'DefaultSpeed', value: 100, unit: "km/h" },
    { label: '飞机速度', key: 'aircraftSpeed', value: 900, unit: "km/h" },
    { label: '直升机速度', key: 'helicopterSpeed', value: 200, unit: "km/h" },
    { label: '舰船速度', key: 'boatSpeed', value: 30, unit: "knots" },
    { label: '车辆速度', key: 'carSpeed', value: 40, unit: "km/h" },
    { label: '潜艇速度', key: 'submarineSpeed', value: 20, unit: "knots" },
    { label: '超音速导弹', key: 'supersonicSpeed', value: 2000, unit: "km/h" },
    { label: '音速导弹', key: 'sonicSpeed', value: 1224, unit: "km/h" }, 
    { label: '普通导弹', key: 'missileSpeed', value: 800, unit: "km/h" }
]

// 不直接提交的名单
const notSubmitDirectly = ["motion", "move", "deform", "action", 'range', 'attack', 'morph', 'transform','superpose']

// 扩展字段，每次添加修改字段都需要找后端改代码太繁琐了，后端提议添加一个扩展字段
// 扩展字段的内容是一个对象，在添加和修改的时候转换一下即可
const extDataKeys = ['plotInfo','operatingMode','isFollowHeight']

export {
    actionGroupType,
    notSubmitDirectly,
    playControlList,
    actionPopupConfig,
    commonActionPopupConfig,
    commonActionDefaultValue,
    actionDefaultValue,
    unUseCommon,
    cameraSwitchModeList,
    cameraSwitchMoveList,
    actionFullName,
    actionShortName,
    actionListGroupConfig,
    actionIconConfig,
    chapterSwitchMoldeList,
    objectGroupActionList,
    singleLoopActionList,
    alwaysActionList,
    speedOptionList,
    extDataKeys
}