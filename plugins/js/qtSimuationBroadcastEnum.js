import svgConfig from "@p/svgConfig"
//添加动画效果选项弹框是否显示
var isShowActionPopupConfig = ["motion", "move", "deform", "action", 'range', 'attack', 'morph', 'transform']
var isAnimationlapsedTimeNotChange= ['morph','transform']
//组合编组支持动画
var objectGroupActionList = ['show', 'hide', 'fadeIn', 'fadeOut', 'scaleIn', 'scaleOut', 'flick', 'wave', 'focus', 'superpose', 'gridentColor', 'pause', 'grow', 'object','transform']
var playControlList = [
  {
    label: "手动开始",
    value: 0,
    icon: svgConfig.qtActionPlanEditorPlayControl1
  },
  {
    label: "与上一项同时",
    value: 1,
  },
  {
    label: "上一项结束后开始",
    value: 2,
  },
  {
    label: "上一声音结束后开始",
    value: 3,
    icon: svgConfig.qtActionPlanEditorPlayControl3,
    disabled: true
  },
  {
    label: "设定时间开始...",
    value: 4,
    icon: svgConfig.qtActionPlanEditorPlayControl2
  },
  {
    label: "当前演播时刻",
    value: 5,
    icon: null,
    disabled: true
  },
]
//相机切换模式
var cameraSwitchModeList = [
  {
    label: "直接切换",
    value: 0,
    rtti:"QT2DCameraAnimationJump"
  },
  {
    label: "平移切换",
    value: 1,
    rtti:"QT2DCameraAnimation"//不加也是它
  },
  {
    label: "跳跃切换",
    value: 2,
    rtti:"QT2DCameraAnimationFly"
  } 
]
//相机切换平滑
var cameraSwitchSmoothList = [
  {
    label: "无平滑",
    value: 0,
  },
  {
    label: "自动平滑",
    value: 1,
  }
]
//相机运动
var cameraSwitchMoveList = [
  {
    label: "无",
    value: 0,
  },
  {
    label: "跟随运动",
    value: 1,
    rtti:"QT2DCameraAnimationFollow"
  },
  {
    label: "旋转运动",
    value: 2,
    rtti:"QT2DCameraAnimationRotate"
  }
]
var actionList = [
  {
    title: '出现', type: 'show', icon: svgConfig.broadcastingEditAppear, enable: true, options: [
      {
        name: "播放控制",
        type: "select",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 2
      },
      {
        name: "开始时间",
        type: "timeInput",
        key: "startTime",
        showCondition: (val) => {
          if (val && val.playControl && val.playControl === 4) {
            return true
          }
          return false
        },
        defaultValue: new Date(57600000),
      },
      {
        name: "显隐",
        type: "noDisplay",
        key: "visible",
        defaultValue: true
      },
    ]
  },
  {
    title: '淡入', type: 'fadeIn', icon: svgConfig.broadcastingEditFadeIn, enable: true, options: [
      {
        name: "播放控制",
        type: "select",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 2,
      },
      {
        name: "开始时间",
        type: "timeInput",
        key: "startTime",
        showCondition: (val) => {
          if (val && val.playControl && val.playControl === 4) {
            return true
          }
          return false
        },
        defaultValue: new Date(57600000),
      },
      {
        name: "起始透明度",
        type: "numberInput",
        max: 1,
        min: 0,
        key: "startOpacity",
        defaultValue: 0,
      },
      {
        name: "结束透明度",
        type: "numberInput",
        max: 1,
        min: 0,
        key: "endOpacity",
        defaultValue: 1,
      },
      {
        name: "持续时间",
        type: "timeInput",
        key: "lapsedTime",
        defaultValue: new Date(57604000),
      },
    ]
  },
  {
    title: '移入', type: 'moveIn', icon: svgConfig.qtActionMoveIn, enable: true, options: [
      {
        name: "播放控制",
        type: "select",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 2,
      },
      {
        name: "开始时间",
        type: "timeInput",
        key: "startTime",
        showCondition: (val) => {
          if (val && val.playControl && val.playControl === 4) {
            return true
          }
          return false
        },
        defaultValue: new Date(57600000),
      },
      {
        name: "持续时间",
        type: "timeInput",
        key: "lapsedTime",
        defaultValue: new Date(57605000)
      },
      {
        name: "运动方向",
        type: "select",
        selectList: [
          {
            label: "向上",
            value: "上",
          },
          {
            label: "向下",
            value: "下",
          },
          {
            label: "向左",
            value: "左",
          },
          {
            label: "向右",
            value: "右",
          },
        ],
        key: "moveDirection",
        defaultValue: '左',
      },
      {
        name: "运动距离",
        type: "numberInput",
        key: "moveDistanceScale",
        max: Infinity,
        min: 0,
        defaultValue: 4,
      },
      {
        name: "叠加淡入",
        type: "singleCheckbox",
        key: "fadeInLastTime",
        ckecked: true,
        defaultValue:1
      }
    ]
  },
  {
    title: '缩放', type: 'scaleIn', icon: svgConfig.broadcastingEditZoom, enable: true, options: [
      {
        name: "播放控制",
        type: "select",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 2,
      },
      {
        name: "开始时间",
        type: "timeInput",
        key: "startTime",
        showCondition: (val) => {
          if (val && val.playControl && val.playControl === 4) {
            return true
          }
          return false
        },
        defaultValue: new Date(57600000),
      },
      {
        name: "持续时间",
        type: "timeInput",
        key: "lapsedTime",
        defaultValue: new Date(57604000),
      },
      {
        name: "缩放模式",
        type: "select",
        selectList: [{
          label: "放大",
          value: "放大",
        },
        {
          label: "缩小",
          value: "缩小"
        }],
        key: "scaleMode",
        defaultValue: '缩小',
      },
      {
        name: "起始倍数",
        type: "numberInput",
        key: "startScale",
        relationKey: 'scaleMode',
        max: (type) => {
          if (type === '放大') {
            return 1
          } else if (type === '缩小') {
            return 50
          }

        },
        min: (type) => {
          if (type === '放大') {
            return 0.1
          } else if (type === '缩小') {
            return 1
          }
        },
        defaultValue: 3,
      },
      {
        name: "是否在结束之后隐藏",
        type: "noDisplay",
        key: "afterHide",
        defaultValue: false
      },
      {
        name: "叠加淡入",
        type: "singleCheckbox",
        key: "fadeInLastTime",
        ckecked: true,
        defaultValue:1
      }
    ]
  },
  {
    title: '消失', type: 'hide', icon: svgConfig.qtActionDisappear, enable: true, options: [
      {
        name: "播放控制",
        type: "select",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 2,
      },
      {
        name: "开始时间",
        type: "timeInput",
        key: "startTime",
        showCondition: (val) => {
          if (val && val.playControl && val.playControl === 4) {
            return true
          }
          return false
        },
        defaultValue: new Date(57600000),
      },
      {
        name: "显隐",
        type: "noDisplay",
        key: "visible",
        defaultValue: false
      },
    ]
  },
  {
    title: '淡出', type: 'fadeOut', icon: svgConfig.qtActionFadeout, enable: true, options: [
      {
        name: "播放控制",
        type: "select",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 2,
      },
      {
        name: "开始时间",
        type: "timeInput",
        key: "startTime",
        showCondition: (val) => {
          if (val && val.playControl && val.playControl === 4) {
            return true
          }
          return false
        },
        defaultValue: new Date(57600000),
      },
      {
        name: "起始透明度",
        type: "numberInput",
        key: "startOpacity",
        max: 1,
        min: 0,
        defaultValue: 1,
      },
      {
        name: "结束透明度",
        type: "numberInput",
        max: 1,
        min: 0,
        key: "endOpacity",
        defaultValue: 0,
      },
      {
        name: "持续时间",
        type: "timeInput",
        key: "lapsedTime",
        defaultValue: new Date(57604000),
      },

    ]
  },
  {
    title: '移出', type: 'moveOut', icon: svgConfig.qtActionMoveout, enable: true, options: [
      {
        name: "播放控制",
        type: "select",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 2,
      },
      {
        name: "开始时间",
        type: "timeInput",
        key: "startTime",
        showCondition: (val) => {
          if (val && val.playControl && val.playControl === 4) {
            return true
          }
          return false
        },
        defaultValue: new Date(57600000),
      },
      {
        name: "持续时间",
        type: "timeInput",
        key: "lapsedTime",
        defaultValue: new Date(57605000)
      },
      {
        name: "运动方向",
        type: "select",
        selectList: [
          {
            label: "向上",
            value: "上",
          },
          {
            label: "向下",
            value: "下",
          },
          {
            label: "向左",
            value: "左",
          },
          {
            label: "向右",
            value: "右",
          },
        ],
        key: "moveDirection",
        defaultValue: '左',
      },
      {
        name: "运动距离",
        type: "numberInput",
        key: "moveDistanceScale",
        max: Infinity,
        min: 0,
        defaultValue: 4,
      },
      {
        name: "叠加淡出",
        type: "singleCheckbox",
        key: "fadeOutLastTime",
        ckecked: true,
        defaultValue:1
      }
    ]
  },
  {
    title: '缩放', type: 'scaleOut', icon: svgConfig.qtActionZoom, enable: true, options: [
      {
        name: "播放控制",
        type: "select",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 2,
      },
      {
        name: "开始时间",
        type: "timeInput",
        key: "startTime",
        showCondition: (val) => {
          if (val && val.playControl && val.playControl === 4) {
            return true
          }
          return false
        },
        defaultValue: new Date(57600000),
      },
      {
        name: "持续时间",
        type: "timeInput",
        key: "lapsedTime",
        defaultValue: new Date(57604000),
      },
      {
        name: "缩放模式",
        type: "select",
        selectList: [{
          label: "放大",
          value: "放大",
        },
        {
          label: "缩小",
          value: "缩小"
        }],
        key: "scaleMode",
        defaultValue: '缩小',
      },
      {
        name: "起始倍数",
        type: "numberInput",
        key: "startScale",
        relationKey: 'scaleMode',
        max: (type) => {
          if (type === '放大') {
            return 1
          } else if (type === '缩小') {
            return 50
          }

        },
        min: (type) => {
          if (type === '放大') {
            return 0.1
          } else if (type === '缩小') {
            return 1
          }
        },
        defaultValue: 3,
      },
      {
        name: "是否在结束之后隐藏",
        type: "noDisplay",
        key: "afterHide",
        defaultValue: true
      },
      {
        name: "叠加淡出",
        type: "singleCheckbox",
        key: "fadeOutLastTime",
        ckecked: true,
        defaultValue:1
      }
    ]
  },
  {
    title: '闪烁', type: 'flick', icon: svgConfig.broadcastingEditTwinkle, enable: true, options: [
      {
        name: "播放控制",
        type: "select",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 2,
      },
      {
        name: "开始时间",
        type: "timeInput",
        key: "startTime",
        showCondition: (val) => {
          if (val && val.playControl && val.playControl === 4) {
            return true
          }
          return false
        },
        defaultValue: new Date(57600000),
      },
      {
        name: "闪烁时间",
        type: "timeInput",
        key: "lapsedTime",
        defaultValue: new Date(57604000),
      },
      {
        name: "循环次数",
        type: "select",
        selectList: [
          {
            label: "至下一节点",
            value: 1,
          },
          {
            label: "1次",
            value: 1
          },
          {
            label: "2次",
            value: 2
          },
          {
            label: "3次",
            value: 3
          },
          {
            label: "4次",
            value: 4
          },
          {
            label: "5次",
            value: 5
          },
          {
            label: "10次",
            value: 10
          },
          {
            label: "至退出",
            value: 20
          }

        ],
        key: "flickerNum",
        defaultValue: 4,
      },
    ]
  },
  {
    title: '波动', type: 'wave', icon: svgConfig.qtActionWave, enable: true, options: [
      {
        name: "播放控制",
        type: "select",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 2,
      },
      {
        name: "开始时间",
        type: "timeInput",
        key: "startTime",
        showCondition: (val) => {
          if (val && val.playControl && val.playControl === 4) {
            return true
          }
          return false
        },
        defaultValue: new Date(57600000),
      },
      {
        name: "波动时间",
        type: "timeInput",
        key: "lapsedTime",
        defaultValue: new Date(57604000),
      },
      {
        name: "循环次数",
        type: "select",
        selectList: [
          {
            label: "至下一节点",
            value: 0,
          },
          {
            label: "1次",
            value: 1
          },
          {
            label: "2次",
            value: 2
          },
          {
            label: "3次",
            value: 3
          },
          {
            label: "4次",
            value: 4
          },
          {
            label: "5次",
            value: 5
          },
          {
            label: "10次",
            value: 10
          },
          {
            label: "至退出",
            value: 100
          }

        ],
        defaultValue: 4,
        key: "loopCount"
      },
      {
        name: "波动倍数",
        type: "numberInput",
        key: "radiusScale",
        max: Infinity,
        min: 1,
        defaultValue: 2,
      },
      {
        name: "波动形状",
        type: "select",
        selectList: [
          {
            label: "圆形",
            value: "circle",
          },
          {
            label: "方形",
            value: "rectangle",
          },
          {
            label: "菱形",
            value: "diamond",
          }
        ],
        key: "waveType",
        defaultValue: "circle",
      },
      {
        name: "波动颜色",
        type: "colorInput",
        key: "color",
        defaultValue: "#ff7f7f",
      }
    ]
  },
  {
    title: '聚焦', type: 'focus', icon: svgConfig.qtActionFocus, enable: true, options: [{
      name: "播放控制",
      type: "select",
      key: "playControl",
      selectList: playControlList,
      defaultValue: 2,
    },
    {
      name: "开始时间",
      type: "timeInput",
      key: "startTime",
      showCondition: (val) => {
        if (val && val.playControl && val.playControl === 4) {
          return true
        }
        return false
      },
      defaultValue: new Date(57600000),
    },
    {
      name: "聚焦时间",
      type: "timeInput",
      key: "lapsedTime",
      defaultValue: new Date(57604000),
    },
    {
      name: "循环次数",
      type: "select",
      selectList: [
        {
          label: "至下一节点",
          value: 0,
        },
        {
          label: "1次",
          value: 1
        },
        {
          label: "2次",
          value: 2
        },
        {
          label: "3次",
          value: 3
        },
        {
          label: "4次",
          value: 4
        },
        {
          label: "5次",
          value: 5
        },
        {
          label: "10次",
          value: 10
        },
        {
          label: "至退出",
          value: 100
        }

      ],
      defaultValue: 4,
      key: "loopCount"
    },
    {
      name: "聚焦倍数",
      type: "numberInput",
      key: "focusScale",
      max: Infinity,
      min: 1,
      defaultValue: 2,
    },
    {
      name: "聚焦形状",
      type: "select",
      selectList: [
        // {
        //   label: "准心",
        //   value: "zhunxin",
        // },
        {
          label: "圆形",
          value: "circle",
        },
        {
          label: "方形",
          value: "rectangle",
        },
        {
          label: "菱形",
          value: "diamond",
        }
      ],
      key: "focusType",
      defaultValue: "circle",
    },
    {
      name: "聚焦颜色",
      type: "colorInput",
      key: "focusColor",
      defaultValue: "#ff0000",
    }]
  },
  {
    title: '叠加', type: 'superpose', icon: svgConfig.qtActionOverlay, enable: true, options: [
      {
        name: "播放控制",
        type: "select",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 2,
      },
      {
        name: "开始时间",
        type: "timeInput",
        key: "startTime",
        showCondition: (val) => {
          if (val && val.playControl && val.playControl === 4) {
            return true
          }
          return false
        },
        defaultValue: new Date(57600000),
      },
      {
        name: "叠加标号",
        type: "svgSelect",
        key: "superposeType",
        defaultValue: "10:101010101000",
      },
      {
        name: "标号颜色",
        type: "colorInput",
        key: "color",
        defaultValue: "#ff0000",
      },
      {
        name: "标号大小",
        type: "numberInput",
        key: "size",
        max: Infinity,
        min: 0,
        defaultValue: 1,
      },
      {
        name: "淡入",
        type: "checkTimeInput",
        ckecked: false,
        key: "fadeInLastTime",
      },
      {
        name: "缩放",
        valueName: "缩放倍数",
        type: "checkNumberInput",
        min: 0,
        max: 50,
        ckecked: false,
        key: "scale",
      }
    ]
  },
  {
    title: '颜色', type: 'gridentColor', icon: svgConfig.qtActionColor, enable: true, options: [{
      name: "播放控制",
      type: "select",
      key: "playControl",
      selectList: playControlList,
      defaultValue: 2,
    },
    {
      name: "开始时间",
      type: "timeInput",
      key: "startTime",
      showCondition: (val) => {
        if (val && val.playControl && val.playControl === 4) {
          return true
        }
        return false
      },
      defaultValue: new Date(57600000),
    },
    {
      name: "变化颜色",
      type: "colorInput",
      key: "color",
      defaultValue: "#ff0000",
    },
    {
      name: "透明度",
      type: "numberInput",
      key: "opacity",
      max: 1,
      min: 0,
      defaultValue: 1,
    },
    {
      name: "持续时间",
      type: "timeInput",
      key: "lapsedTime",
      defaultValue: new Date(57604000),
    },
    {
      name: "循环次数",
      type: "select",
      selectList: [
        {
          label: "至下一节点",
          value: 0,
        },
        {
          label: "1次",
          value: 1
        },
        {
          label: "2次",
          value: 2
        },
        {
          label: "3次",
          value: 3
        },
        {
          label: "4次",
          value: 4
        },
        {
          label: "5次",
          value: 5
        },
        {
          label: "10次",
          value: 10
        },
        {
          label: "至退出",
          value: 100
        }

      ],
      defaultValue: 4,
      key: "loopCount"
    },
      // {
      //   name: "往返循环",
      //   type: "singleRelationCheckbox",
      //   key: "isLoop",
      //   relationKey: "loopCount",
      //   disabled: (count) => {
      //     if (count && count > 1) return false
      //     return true
      //   }
      // }
    ]
  },
  {
    title: '运动', type: 'motion', icon: svgConfig.qtActionSport, enable: true, options: [
      {
        name: "播放控制",
        type: "select",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 2,
      },
      {
        name: "开始时间",
        type: "timeInput",
        key: "startTime",
        showCondition: (val) => {
          if (val && val.playControl && val.playControl === 4) {
            return true
          }
          return false
        },
        defaultValue: new Date(57600000),
      },
      {
        name: '起始状态',
        type: 'onlyLabel'
      },
      {
        name: "位置",
        type: "checkPlaceInput",
        relationControl: true,
        relationControlKey: 'positionChecked',
        defaultValue: [0, 0],
        min: -360,
        max: 360,
        key: "startPosition",
      },
      {
        name: "角度",
        type: "checkNumberInput",
        relationControl: true,
        relationControlKey: 'angleChecked',
        key: "startAngle",
        min: -360,
        max: 360
      },
      {
        name: "大小",
        type: "checkNumberInput",
        relationControl: true,
        relationControlKey: 'scaleChecked',
        key: "startScale",
        min: 0,
        max: Infinity
      },
      {
        type: "btns",
        btnList: [
          {
            name: "当前状态",
            type: 'start'
          }
        ]
      },
      {
        name: '结束状态',
        type: 'onlyLabel'
      },
      {
        name: "位置",
        type: "checkPlaceInput",
        relationControl: true,
        relationControlKey: 'positionChecked',
        min: -360,
        max: 360,
        key: "endPosition",
        defaultValue: [0, 0],
      },
      {
        name: "角度",
        type: "checkNumberInput",
        relationControl: true,
        relationControlKey: 'angleChecked',
        key: "endAngle",
        min: -360,
        max: 360
      },
      {
        name: "大小",
        type: "checkNumberInput",
        relationControl: true,
        relationControlKey: 'scaleChecked',
        key: "endScale",
        min: 0,
        max: Infinity
      },
      {
        type: "btns",
        btnList: [
          {
            name: "当前状态",
            type: 'end'
          }
        ]
      },
      {
        name: "持续时间",
        type: "timeInput",
        key: "lapsedTime",
        defaultValue: new Date(57604000),
      },

      {
        name: "循环次数",
        type: "select",
        selectList: [
          {
            label: "至下一节点",
            value: 0,
          },
          {
            label: "1次",
            value: 1
          },
          {
            label: "2次",
            value: 2
          },
          {
            label: "3次",
            value: 3
          },
          {
            label: "4次",
            value: 4
          },
          {
            label: "5次",
            value: 5
          },
          {
            label: "10次",
            value: 10
          },
          {
            label: "至退出",
            value: 100
          }

        ],
        key: "loopCount",
        defaultValue: 4,
      },
      {
        name: "旋转方向",
        type: "select",
        selectList: [
          {
            label: "顺时针",
            value: 0,
          },
          {
            label: "逆时针",
            value: 1
          }],
        key: "loopDirection",
        defaultValue: 0,
      },
      {
        name: "淡入",
        type: "checkTimeInput",
        ckecked: false,
        key: "fadeInLastTime",
      },
      {
        name: "淡出",
        type: "checkTimeInput",
        ckecked: false,
        key: "fadeOutLastTime",
      },
    ]
  },
  {
    title: '状态', type: 'transform', icon: svgConfig.qtActionState, enable: true, options: [
      {
        name: "播放控制",
        type: "noDisplay",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 5,
      },
      {
        name: "开始时间",
        type: "noDisplay",
        key: "startTime",
        defaultValue: new Date(57600000),
      },
      // {
      //   name: "持续时间",
      //   type: "noDisplay",
      //   key: "lapsedTime",
      //   defaultValue: 0,
      // },
      {
        type: "onlyText",
        text:"修改当前时刻的对象状态",
        name: '变形控制',
        key: "startKeyframes",
        defaultValue: [],
      },
      {
        name: "旋转方向",
        type: "select",
        selectList: [
          {
            label: "顺时针",
            value:false
          },
          {
            label: "逆时针",
            value:true
          }
        ],
        key: "ccw",
        defaultValue: false,
      },
    ]
  },
  {
    title: '路径', type: 'move', icon: svgConfig.qtActionPath, enable: true, options: [
      {
        name: "播放控制",
        type: "select",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 2,
      },
      {
        name: "开始时间",
        type: "timeInput",
        key: "startTime",
        showCondition: (val) => {
          if (val && val.playControl && val.playControl === 4) {
            return true
          }
          return false
        },
        defaultValue: new Date(57600000),
      },
      {
        name: "路径线形",
        type: "select",
        selectList: [
          {
            label: "折线",
            value: "polyLine",
          },
          {
            label: "曲线",
            value: "curve"
          }],
        key: "lineType",
        defaultValue: "polyLine",
      },
      {
        name: "线坐标数据",
        type: "noDisplay",
        key: "line",
      },
      {
        type: "btns",
        btnList: [
          {
            name: "绘制路径",
          },
          // {
          //   name: "导入轨迹线",
          //   disabled: true
          // }
        ]
      },
      {
        name: "角度变化",
        type: "select",
        selectList: [
          {
            label: "跟随路径",
            value: true,
          },
          {
            label: "不旋转变化",
            value: false
          }],
        key: "isFollowPath",
        defaultValue: false,
      },
      {
        name: "向前方向",
        type: "select",
        selectList: [
          {
            label: "上",
            value: "0",
          },
          {
            label: "下",
            value: "180",
          },
          {
            label: "左",
            value: "270",
          },
          {
            label: "右",
            value: "90",
          }
        ],
        key: "frontRotation",
        defaultValue: "270",
      },
      {
        name: "缩放倍数",
        type: "numberInput",
        key: "scale",
        max: 50,
        min: 0.1,
        defaultValue: 1,
      },

      {
        name: "持续时间",
        type: "timeInput",
        key: "lapsedTime",
        defaultValue: new Date(57604000),
      },
      {
        name: "循环次数",
        type: "select",
        selectList: [
          {
            label: "至下一节点",
            value: 0,
          },
          {
            label: "1次",
            value: 1
          },
          {
            label: "2次",
            value: 2
          },
          {
            label: "3次",
            value: 3
          },
          {
            label: "4次",
            value: 4
          },
          {
            label: "5次",
            value: 5
          },
          {
            label: "10次",
            value: 10
          },
          {
            label: "至退出",
            value: 100
          }

        ],
        key: "loopCount",
        defaultValue: 0,
      },
      {
        name: "往返循环",
        type: "singleRelationCheckbox",
        key: "isLoop",
        relationKey: "loopCount",
        disabled: (count) => {
          if (count && count > 1) return false
          return true
        }
      },
      {
        name: "淡入",
        type: "checkTimeInput",
        ckecked: false,
        key: "fadeInLastTime",
      },
      {
        name: "淡出",
        type: "checkTimeInput",
        ckecked: false,
        key: "fadeOutLastTime",
      },
    ]
  },
  {
    title: '数据', type: 'data', icon: svgConfig.qtActionData, enable: true, options: [
      {
        name: "播放控制",
        type: "select",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 2,
      },
      {
        name: "开始时间",
        type: "timeInput",
        key: "startTime",
        showCondition: (val) => {
          if (val && val.playControl && val.playControl === 4) {
            return true
          }
          return false
        },
        defaultValue: new Date(57600000),
      },
      {
        name: "持续时间",
        type: "timeInput",
        key: "lapsedTime",
        defaultValue: new Date(57604000),
      },
      {
        name: "播放倍数",
        type: "numberInput",
        key: "loopSpeed",
        max: Infinity,
        min: 0,
        defaultValue: 1,
      },
    ]
  },
  {
    title: '暂停', type: 'pause', icon: svgConfig.qtActionPause, enable: true, options: [
      {
        name: "播放控制",
        type: "select",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 2,
      },
      {
        name: "开始时间",
        type: "timeInput",
        key: "startTime",
        showCondition: (val) => {
          if (val && val.playControl && val.playControl === 4) {
            return true
          }
          return false
        },
        defaultValue: new Date(57600000),
      },
      {
        name: "持续时间",
        type: "timeInput",
        key: "lapsedTime",
        defaultValue: new Date(57604000),
      },

    ]
  },
  {
    title: '生长', type: 'grow', icon: svgConfig.broadcastingEditGrow, enable: true, options: [
      {
        name: "播放控制",
        type: "select",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 2,
      },
      {
        name: "开始时间",
        type: "timeInput",
        key: "startTime",
        showCondition: (val) => {
          if (val && val.playControl && val.playControl === 4) {
            return true
          }
          return false
        },
        defaultValue: new Date(57600000),
      },
      // {
      //   name: "生长方向",
      //   type: "select",
      //   selectList: [
      //     {
      //       label: "向前",
      //       value: "向前",
      //     },
      //     {
      //       label: "向后",
      //       value: "向后"
      //     }],
      //   key: "frontRotation"
      // },
      {
        name: "持续时间",
        type: "timeInput",
        key: "lapsedTime",
        defaultValue: new Date(57604000),
      },
      // {
      //   name: "循环次数",
      //   type: "select",
      //   selectList: [
      //     {
      //       label: "至下一节点",
      //       value: "0",
      //     },
      //     {
      //       label: "1次",
      //       value: "1"
      //     },
      //     {
      //       label: "2次",
      //       value: "2"
      //     },
      //     {
      //       label: "3次",
      //       value: "3"
      //     },
      //     {
      //       label: "4次",
      //       value: "4"
      //     },
      //     {
      //       label: "5次",
      //       value: "5"
      //     },
      //     {
      //       label: "10次",
      //       value: "10"
      //     },
      //     {
      //       label: "至退出",
      //       value: "100"
      //     }
      //   ],
      //   key: "frontRotation"
      // },
      {
        name: "淡入",
        type: "checkTimeInput",
        ckecked: false,
        key: "fadeInLastTime",
      },
      {
        name: "淡出",
        type: "checkTimeInput",
        ckecked: false,
        key: "fadeOutLastTime",
      },
    ]
  },
  {
    title: '变形', type: 'deform', icon: svgConfig.qtActionTransform, enable: true, options: [
      {
        name: "播放控制",
        type: "select",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 2,
      },
      {
        name: "开始时间",
        type: "timeInput",
        key: "startTime",
        showCondition: (val) => {
          if (val && val.playControl && val.playControl === 4) {
            return true
          }
          return false
        },
        defaultValue: new Date(57600000),
      },
      {
        name: "持续时间",
        type: "noDisplay",
        key: "lapsedTime",
        defaultValue: 0,
      },
      {
        type: "noDisplay",
        name: '变形控制',
        key: "deformControls",
        defaultValue: [],
      },
    ]
  },
  {
    title: '演变', type: 'morph', icon: svgConfig.qtActionEvolve, enable: true, options: [
      {
        name: "播放控制",
        type: "noDisplay",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 5,
      },
      {
        name: "开始时间",
        type: "noDisplay",
        key: "startTime",
        defaultValue: new Date(57600000),
      },
      // {
      //   name: "持续时间",
      //   type: "noDisplay",
      //   key: "lapsedTime",
      //   defaultValue: 0,
      // },
      {
        type: "onlyText",
        text:"修改当前时刻的占领区状态",
        name: '变形控制',
        key: "startKeyframes",
        defaultValue: [],
      },
    ]
  },
  {
    title: '流动', type: 'flow', icon: svgConfig.qtActionFlow, enable: true, options: [
      {
        name: "播放控制",
        type: "select",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 2,
      },
      {
        name: "开始时间",
        type: "timeInput",
        key: "startTime",
        showCondition: (val) => {
          if (val && val.playControl && val.playControl === 4) {
            return true
          }
          return false
        },
        defaultValue: new Date(57600000),
      },
      {
        name: "对象标号",
        type: "svgSelect",
        key: "sportType",
        defaultValue: "10:101010101000",
      },
      {
        name: "流动方向",
        type: "select",
        selectList: [
          {
            label: "向前",
            value: "front",
          },
          {
            label: "向后",
            value: "back"
          }],
        key: "moveDirection",
        defaultValue: "front",
      },
      {
        name: "流动速度",
        type: "numberInput",
        key: "flowSpeed",
        max: Infinity,
        min: 0,
        defaultValue: 1,
      },
      {
        name: "持续时间",
        type: "timeInput",
        key: "lapsedTime",
        defaultValue: new Date(57604000),
      },

    ]
  },
  {
    title: '对象', type: 'object', icon: svgConfig.qtActionObject, enable: true, options: [
      {
        name: "播放控制",
        type: "select",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 2,
      },
      {
        name: "开始时间",
        type: "timeInput",
        key: "startTime",
        showCondition: (val) => {
          if (val && val.playControl && val.playControl === 4) {
            return true
          }
          return false
        },
        defaultValue: new Date(57600000),
      },
      {
        name: "对象标号",
        type: "svgSelect",
        key: "sportType",
        defaultValue: "10:101010101000",
      },
      {
        name: "标号颜色",
        type: "colorInput",
        key: "sportPlotColor",
        defaultValue: "#ff0000",
        // withStrock:true,
        // checked:false,
      },
      {
        name: "运动方向",
        type: "select",
        selectList: [
          {
            label: "向前",
            value: "front",
          },
          {
            label: "向后",
            value: "back"
          }],
        key: "moveDirection",
        defaultValue: "front",
      },
      {
        name: "运动范围",
        type: "numberRangeInput",
        key: "startDisRadio",
        min: 0,
        max: 1,
        defaultValue: 0,
        key1: "endDisRadio",
        defaultValue1: 1,
        min1: 0,
        max1: 1,
      },
      {
        name: "角度变化",
        type: "select",
        selectList: [
          {
            label: "跟随路径",
            value: true,
          },
          {
            label: "不旋转变化",
            value: false
          }],
        key: "isFollowPath",
        defaultValue: false,
      },
      {
        name: "向前方向",
        type: "select",
        selectList: [
          {
            label: "上",
            value: "0",
          },
          {
            label: "下",
            value: "180",
          },
          {
            label: "左",
            value: "270",
          },
          {
            label: "右",
            value: "90",
          }
        ],
        key: "frontRotation",
        defaultValue: "270",
      },
      {
        name: "缩放倍数",
        type: "numberInput",
        key: "scale",
        max: 50,
        min: 0.1,
        defaultValue: 1
      },
      {
        name: "持续时间",
        type: "timeInput",
        key: "lapsedTime",
        defaultValue: new Date(57604000),
      },
      {
        name: "循环次数",
        type: "select",
        selectList: [
          {
            label: "至下一节点",
            value: 3,
          },
          {
            label: "1次",
            value: 1
          },
          {
            label: "2次",
            value: 2
          },
          {
            label: "3次",
            value: 3
          },
          {
            label: "4次",
            value: 4
          },
          {
            label: "5次",
            value: 5
          },
          {
            label: "10次",
            value: 10
          },
          {
            label: "至退出",
            value: 100
          }

        ],
        key: "loopCount",
        defaultValue: 0,
      },
      {
        name: "往返循环",
        type: "singleRelationCheckbox",
        key: "isLoop",
        relationKey: "loopCount",
        disabled: (count) => {
          if (count && count > 1) return false
          return true
        }
      },
      {
        name: "淡入",
        type: "checkTimeInput",
        ckecked: false,
        key: "fadeInLastTime",
      },
      {
        name: "淡出",
        type: "checkTimeInput",
        ckecked: false,
        key: "fadeOutLastTime",
      },
    ]
  },
  {
    title: '动作', type: 'action', icon: svgConfig.qtActionAct, enable: true, options: [
      {
        name: "播放控制",
        type: "select",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 2,
      },
      {
        name: "开始时间",
        type: "timeInput",
        key: "startTime",
        showCondition: (val) => {
          if (val && val.playControl && val.playControl === 4) {
            return true
          }
          return false
        },
        defaultValue: new Date(57600000),
      },
      {
        name: "动作类型",
        type: "select",
        selectList: [
          {
            label: "侦察电波",
            value: "concentric",
          },
          {
            label: "侦察扫描",
            value: "sector",
          },
          // {
          //   label: "电子干扰",
          //   value: "segment",
          // },
          // {
          //   label: "网络攻击",
          //   value: "curve",
          // }
          {
            label: "电子干扰",
            value: "curve",
          }
        ],
        key: "actionType",
        defaultValue: "sector",
      },
      {
        type: "btns",
        name: '瞄准点',
        key: "endPos",
        btnList: [
          {
            name: "标定瞄准点",
          }
        ]
      },
      {
        name: "形状大小",
        type: "numberInput",
        max: Infinity,
        min: 0,
        key: "actionSize",
        defaultValue: 100,
      },
      {
        name: "动画速度",
        type: "numberInput",
        max: Infinity,
        min: 0,
        key: "actionSpeed",
        defaultValue: 1,
      },
      {
        name: "转动",
        type: "actionrotate",
        key: "rotateCheck",
        defaultValue: false,
        list: [
          {
            name: "类型",
            type: "select",
            selectList: [
              {
                label: "来回摆动",
                value: "1",
              },
              {
                label: "同向转动",
                value: "2",
              },
            ],
            key: "rotateType",
            defaultValue: "1",
          },
          {
            name: "角度",
            type: "numberInput",
            max: 360,
            min: -360,
            key: "rotateAngle",
            defaultValue: 0,
          },
          {
            name: "速度",
            type: "numberInput",
            max: Infinity,
            min: 0,
            key: "flowSpeed",
            defaultValue: 1,
          },
        ]

      },
      {
        name: "持续时间",
        type: "timeInput",
        key: "lapsedTime",
        defaultValue: new Date(57604000),
      },
      {
        name: "淡入",
        type: "checkTimeInput",
        ckecked: false,
        key: "fadeInLastTime",
      },
      {
        name: "淡出",
        type: "checkTimeInput",
        ckecked: false,
        key: "fadeOutLastTime",
      },
    ]
  },
  {
    title: '范围', type: 'range', icon: svgConfig.broadcastingEditScope, enable: true, options: [

      {
        name: "播放控制",
        type: "select",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 2,
      },
      {
        name: "开始时间",
        type: "timeInput",
        key: "startTime",
        showCondition: (val) => {
          if (val && val.playControl && val.playControl === 4) {
            return true
          }
          return false
        },
        defaultValue: new Date(57600000),
      },
      {
        name: "范围形状",
        type: "select",
        selectList: [
          {
            label: "圆形",
            value: "circle",
          },
          {
            label: "扇形",
            value: "sector",
          },
        ],
        key: "shapeType",
        defaultValue: "circle",
      },
      {
        name: "朝向",
        type: "select",
        showCondition: (val) => {
          if (val && val.shapeType && val.shapeType === 'sector') {
            return true
          }
          return false
        },
        selectList: [
          {
            label: "向前",
            value: "0",
          },
          {
            label: "固定方向",
            value: "1",
          },
          {
            label: "指定对象",
            value: "2",
          },
        ],
        key: "shapeHead",
        defaultValue: "0",
      },
      {
        name: "形状大小",
        type: "numberInput",
        max: 360,
        min: 0,
        showCondition: (val) => {
          if (val && val.shapeType && val.shapeType === 'sector') {
            return true
          }
          return false
        },
        key: "actionSize",
        defaultValue: 30,
      },
      {
        type: "btns",
        name: '瞄准点',
        key: "endPos",
        btnList: [
          {
            name: "标定瞄准点",
          }
        ],
        showCondition: (val) => {
          if (val && val.shapeHead && val.shapeType === 'sector' && val.shapeHead === '1') {
            return true
          }
          return false
        },
      },
      {
        type: "btns",
        name: '选择对象',
        key: "endPos",
        btnList: [
          {
            name: "选择对象",
          }
        ],
        showCondition: (val) => {
          if (val && val.shapeHead && val.shapeType === 'sector' && val.shapeHead === '2') {
            return true
          }
          return false
        },
      },
      {
        name: "范围距离",
        type: "numberInput",
        max: Infinity,
        min: 0,
        key: "rangeRadius",
        defaultValue: 100,
      },
      // {
      //   name: "形状样式",
      //   type: "select",
      //   selectList: [
      //     {
      //       label: "我方侦察样式1",
      //       value: "我方侦察样式1",
      //     },
      //   ],
      //   key: "attackLineType",
      //   defaultValue: "我方侦察样式1",
      // },
      {
        name: "注记",
        type: "checkTextInput",
        ckecked: false,
        key: "text",
      },
      {
        name: "持续时间",
        type: "timeInput",
        key: "lapsedTime",
        defaultValue: new Date(57604000),
      },
      {
        name: "淡入",
        type: "checkTimeInput",
        ckecked: false,
        key: "fadeInLastTime",
      },
      {
        name: "淡出",
        type: "checkTimeInput",
        ckecked: false,
        key: "fadeOutLastTime",
      },

    ]
  },
  {
    title: '打击', type: 'attack', icon: svgConfig.qtActionAttack, enable: true, options: [
      {
        name: "播放控制",
        type: "select",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 2,
      },
      {
        name: "开始时间",
        type: "timeInput",
        key: "startTime",
        showCondition: (val) => {
          if (val && val.playControl && val.playControl === 4) {
            return true
          }
          return false
        },
        defaultValue: new Date(57600000),
      },
      {
        type: "btns",
        name: '瞄准点',
        key: "endPos",
        btnList: [
          {
            name: "标定瞄准点",
          }
        ]
      },
      {
        name: "线型样式",
        type: "select",
        selectList: [
          {
            label: "我方攻击样式1",
            value: "我方攻击样式1",
          },
        ],
        key: "attackLineType",
        defaultValue: "我方攻击样式1",
      },
      {
        name: "注记",
        type: "checkTextInput",
        ckecked: false,
        key: "text",
      },
      {
        name: "流动",
        valueName: "速度",
        type: "checkNumberInput",
        min: 0,
        max: Infinity,
        ckecked: false,
        key: "actionSpeed",
      },
      {
        name: "持续时间",
        type: "timeInput",
        key: "lapsedTime",
        defaultValue: new Date(57604000),
      },
      {
        name: "淡入",
        type: "checkTimeInput",
        ckecked: false,
        key: "fadeInLastTime",
      },
      {
        name: "淡出",
        type: "checkTimeInput",
        ckecked: false,
        key: "fadeOutLastTime",
      },
      {
        name: "炸点动效",
        type: "select",
        selectList: [
          {
            label: "无",
            value: 0,
          },
          {
            label: "爆炸",
            value: 1,
          },
          {
            label: "地面爆炸",
            value: 2,
          },
          {
            label: "空中爆炸",
            value: 4,
          },
          {
            label:"多个炸点",
            value: 3,
          },
        ],
        key: "blastType",
        defaultValue: 0,
      },
      {
        name: "动效大小",
        type: "numberInput",
        max: Infinity,
        min: 0,
        key: "animationSize",
        defaultValue: 1,
      },
      {
        name: "动效时长",
        type: "timeInput",
        key: "animationDuration",
        defaultValue: new Date(57610000),
      },
      {
        name: "动效延迟",
        type: "timeInput",
        key: "animationDelay",
        defaultValue: new Date(57600000),
      },
    ]
  },
  {
    title: '播放', type: 'play', icon: svgConfig.broadcastingEditTwinkle, enable: true, options: [
      {
        name: "播放控制",
        type: "select",
        key: "playControl",
        selectList: playControlList,
        defaultValue: 2,
      },
      {
        name: "开始时间",
        type: "timeInput",
        key: "startTime",
        showCondition: (val) => {
          if (val && val.playControl && val.playControl === 4) {
            return true
          }
          return false
        },
        defaultValue: new Date(57600000),
      },
      {
        name: "持续时间",
        type: "timeInput",
        key: "lapsedTime",
        defaultValue: new Date(57604000),
      },
    ]
  },
]
const actionListGroupConfig = {
  '进入':['show', 'fadeIn', 'moveIn', 'scaleIn'],
  '退出':['hide', 'fadeOut', 'moveOut', 'scaleOut'],
  '强调':['flick', 'wave', 'focus', 'superpose', 'gridentColor'],
  '动态':['motion', 'transform','move', 'pause'],//'data'
  '线面':['grow', 'deform','morph', 'flow', 'object'],
  '行动': ['action', 'attack'],//'range'
  '三维':['play'],
}
export default {
  isShowActionPopupConfig,
  isAnimationlapsedTimeNotChange,
  //切换模式
  switchMoldeList: [
    {
      label: "硬切 ",
      value: 0,
      icon: svgConfig.qtActionPlanEditorCamera
    },
    {
      label: "直线运动",
      value: 1,
      icon: svgConfig.qtActionPlanEditorSwitchMode2
    },
    {
      label: "拉升运动",
      value: 2,
      icon: svgConfig.qtActionPlanEditorSwitchMode2
    },
  ],
  //播放控制
  playControlList: playControlList,
  //效果选项
  actionList: actionList,
  actionListGroupConfig,
  objectGroupActionList,
  actionListGroup: [
    {
      groupName: '进入',
      actionGroup: actionList.filter(item => actionListGroupConfig['进入'].includes(item.type))
    },
    {
      groupName: '退出',
      actionGroup: actionList.filter(item => actionListGroupConfig['退出'].includes(item.type))
    },
    {
      groupName: '强调',
      actionGroup: actionList.filter(item => actionListGroupConfig['强调'].includes(item.type))
    },
    {
      groupName: '动态',
      actionGroup: actionList.filter(item => actionListGroupConfig['动态'].includes(item.type))
    },
    {
      groupName: '线面',
      actionGroup: actionList.filter(item => actionListGroupConfig['线面'].includes(item.type))
    },
    {
      groupName: '行动',
      actionGroup: actionList.filter(item => actionListGroupConfig['行动'].includes(item.type))
    },
  ],
  cameraSwitchModeList,
  cameraSwitchSmoothList,
  cameraSwitchMoveList

}