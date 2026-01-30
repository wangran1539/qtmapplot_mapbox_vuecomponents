<template>
  <div class="qtModelAttriubteWrapper">
    <div class="tsbhLabelAttributeHeader">
      <div class="tsbhLabelAttributeHeaderTitle">标号属性</div>
      <div class="tsbhLabelAttributeHeaderControl">
        <!-- 收起控制按钮 -->
        <div class="tsbhLabelAttributeHeaderControlToggle"
             :style="isShowTsbhLabelAttributeContainer
                    ? ''
                    : `transform: rotate(180deg);`
                    "
             @click="toggleExpandCollapse"
             v-html="svgConfig.tsbhsvgtoggleOpen"></div>
        <!-- 关闭控制按钮 -->
        <div class="tsbhLabelAttributeHeaderControlClose"
             @click="closeLabelAttribute"
             v-html="svgConfig.closeBtn">
        </div>
      </div>
    </div>
    <div class="tsbhLabelAttributeContainer"
         v-show="isShowTsbhLabelAttributeContainer">
      <qtTabs class="qtTabs"
              v-model="tabsSelect"
              :tabsList="tabsList" />
      <div class="qtModelAttriubteStyle">
        <div class="qtModelAttriubteStyleContainer"
             v-show="tabsSelect === '三维样式'">
          <qtModelAttriubtePlotStyle v-if="modelValue"
                                     :styleUiConfig="styleUiConfig"
                                     :uiConfig="uiConfig"
                                     :modelValue="modelValue"
                                     :http="http"
                                     :baseUrl="baseUrl"
                                     :unShowList="unShowList"
            :disabledList="disabledList"
                                      @addChangList="addChangList"
            @addChangDisabledList="addChangDisabledList"
                                     @styleChange="plotStyleChange" />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import svgConfig from "@p/svgConfig";
import qtModelAttriubtePlotStyle from './modelStyle.vue'
// import { config1 } from "../js/modelAttriubte";
import { eachTreeDataAndSet, findPlotTreeDataItem } from '../utils'
var styleUiConfig = {
  text: "文字",
  textInput: "文本输入框",
  textArea: '文本域输入框',
  color: "颜色",
  sliderNumber: "滑块数值选择器",
  select: "下拉",
  numberInput: "数值调整框",
  doubleNumberInput: "双数值调整框",
  arrayInput: "数组输入框",
  gradient: '渐变色',
  plotSelect: '标号下拉',
  plotTypeSelect: '标号分类下拉',
  richText: '富文本',
  imagePath: "图片路径",
  // model: "模型",
  moudel: "模型",
  curveEdit:"曲线编辑",
  check:"显示"
};
export default {
  name: "qtModelAttriubte",
  props: ["http", "baseUrl"],
  components: { qtModelAttriubtePlotStyle },
  data () {
    return {
      // 是否展开
      isShowTsbhLabelAttributeContainer: true,
      svgConfig,
      styleUiConfig,
      tabsList: [
        { label: "三维样式", name: "三维样式" },
      ],
      tabsSelect: "三维样式",
      uiConfig: [
        {
          "name": "空间控制",
          "children": [
            {
              "name": "空间形式",
              "children": [
                [
                  {
                    "name": "形式",
                    "type": "text"
                  },
                  {
                    "defaultValue": {
                      "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                      "indexs": [
                        0
                      ],
                      "key": "zzz"
                    },
                    "styleNodes": [
                      {
                        "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                        "indexs": [
                          0
                        ],
                        "key": "zzz"
                      }
                    ],
                    "range": [
                      {
                        "label": "平行地面",
                        "value": "平行地面",
                        "changeObj":{
                          "changeType":'hide',
                          "changeList":['002','003']
                        }
                      },
                      {
                        "label": "跟随相机",
                        "value": "跟随相机",
                        "changeObj":{
                          "changeType":'hide',
                          "changeList":['002','003']
                        }
                      },
                      {
                        "label": "贴地",
                        "value": "贴地",
                        "changeObj":{
                          "changeType":'hide',
                          "changeList":['001']
                        }
                      }
                    ],
                    "width": 30,
                    "type": "select"
                  }
                ],
                [
                  {
                    "name": "高度",
                    "type": "text"
                  },
                  {
                    "defaultValue": {
                      "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                      "indexs": [
                        0
                      ],
                      "key": "line-height"
                    },
                    "styleNodes": [
                      {
                        "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                        "indexs": [
                          0
                        ],
                        "key": "line-height"
                      }
                    ],
                    "range": [
                      0
                    ],
                    "type": "numberInput"
                  },
                  {
                    "name": "厚度",
                    "type": "text"
                  },
                  {
                    "defaultValue": {
                      "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                      "indexs": [
                        0
                      ],
                      "key": "line-thick"
                    },
                    "styleNodes": [
                      {
                        "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                        "indexs": [
                          0
                        ],
                        "key": "line-thick"
                      }
                    ],
                    "range": [
                      0
                    ],
                    "type": "numberInput"
                  }
                ]
              ]
            }
          ]
        },
        {
          "name": "三维格式",
          "id":'001',
          "children": [
            {
              "name": "模型",
              "children": [
                [
                  {
                    "name": "模型",
                    "type": "moudel",
                    "id":'00518',
                    "defaultValue": {
                      "panelId": "5e2d0435c4b3462da8c81674165ac4aa",
                      "indexs": [
                        0
                      ],
                      "key": "model-code"
                    },
                    "styleNodes": [
                      {
                        "panelId": "5e2d0435c4b3462da8c81674165ac4aa",
                        "indexs": [
                          0
                        ],
                        "key": "model-code"
                      }
                    ],
                    "name2": "材质",
                    "defaultValue2": {
                      "panelId": "5e2d0435c4b3462da8c81674165ac4aa",
                      "indexs": [
                        0
                      ],
                      "key": "model-outline-color"
                    },
                    "styleNodes2": [
                      {
                        "panelId": "5e2d0435c4b3462da8c81674165ac4aa",
                        "indexs": [
                          0
                        ],
                        "key": "model-outline-color"
                      }
                    ],
                    "name3": "状态",
                    "defaultValue3": {
                      "panelId": "5e2d0435c4b3462da8c81674165ac4aa",
                      "indexs": [
                        0
                      ],
                      "key": "moudelTypes",
                      "range": [
                        {
                          "label": "水面",
                          "value": [
                            1,
                            0
                          ]
                        },
                        // {
                        //   "label": "短划线",
                        //   "value": [
                        //     2,
                        //     1
                        //   ]
                        // },
                        // {
                        //   "label": "方点线",
                        //   "value": [
                        //     1,
                        //     2
                        //   ]
                        // },
                        // {
                        //   "label": "点划线",
                        //   "value": [
                        //     4,
                        //     2,
                        //     1,
                        //     2
                        //   ]
                        // },
                        // {
                        //   "label": "双点线",
                        //   "value": [
                        //     4,
                        //     2,
                        //     1,
                        //     2,
                        //     1,
                        //     2
                        //   ]
                        // },
                        // {
                        //   "label": "常规虚线1",
                        //   "value": [
                        //     6,
                        //     2
                        //   ]
                        // },
                        // {
                        //   "label": "常规虚线2",
                        //   "value": [
                        //     6,
                        //     2,
                        //     3,
                        //     2,
                        //     3,
                        //     2
                        //   ]
                        // },
                        // {
                        //   "label": "常规虚线3",
                        //   "value": [
                        //     6,
                        //     2,
                        //     3,
                        //     2,
                        //     3,
                        //     2,
                        //     3,
                        //     2
                        //   ]
                        // }
                      ]
                    },
                    "styleNodes3": [
                      {
                        "panelId": "5e2d0435c4b3462da8c81674165ac4aa",
                        "indexs": [
                          0
                        ],
                        "key": "moudelTypes"
                      }
                    ],
                  }
                ],
                [
            {
              "name": "大小",
              "type": "text",
              "id": "77864042-38a5-4ba4-8c1e-ff004a77328c"
            },
            {
              "defaultValue": {
                "panelId": "a38ad533-a360-4961-b15f-7c0fc9a61578",
                "indexs": [
                  0
                ],
                "key": "model-size-type"
              },
              "styleNodes": [
                {
                  "panelId": "a38ad533-a360-4961-b15f-7c0fc9a61578",
                  "indexs": [
                    0
                  ],
                  "key": "model-size-type"
                }
              ],
              "range": [
                {
                  "label": "真实大小",
                  "value": "real",
                  "changeObj": {
                    "changeType": "disabled",
                    "changeList": [
                      "22c4111a-fadc-47fe-89f3-f09d894b24d7",
                      "8fe0078e-9238-42e8-9de3-b6d73fb30163",
                      '00518'
                    ]
                  }
                },
                {
                  "label": "视觉大小",
                  "value": "visual"
                }
              ],
              "type": "select",
              "id": "6edd3c0b-2835-43d8-84a8-ef516ddf6fa3"
            },
            {
              "name": "缩放",
              "type": "text",
              "id": "22c4111a-fadc-47fe-89f3-f09d894b24d7"
            },
            {
              "defaultValue": {
                "panelId": "a38ad533-a360-4961-b15f-7c0fc9a61578",
                "indexs": [
                  0
                ],
                "key": "model-pixel-size"
              },
              "styleNodes": [
                {
                  "panelId": "a38ad533-a360-4961-b15f-7c0fc9a61578",
                  "indexs": [
                    0
                  ],
                  "key": "model-pixel-size"
                }
              ],
              "range": [
                0
              ],
              "type": "numberInput",
              "id": "8fe0078e-9238-42e8-9de3-b6d73fb30163"
            }
          ],
          [
            {
              "name": "描边",
              "type": "text",
              "id": "136e7bd6-deea-48a5-94f0-41b7131bd568"
            },
            {
              "defaultValue": {
                "panelId": "a38ad533-a360-4961-b15f-7c0fc9a61578",
                "indexs": [
                  0
                ],
                "key": "model-outline-color"
              },
              "styleNodes": [
                {
                  "panelId": "a38ad533-a360-4961-b15f-7c0fc9a61578",
                  "indexs": [
                    0
                  ],
                  "key": "model-outline-color"
                }
              ],
              "type": "color",
              "id": "0a29f798-27c0-4744-81cb-afa1fcb1c2f4"
            },
            {
              "name": "线宽",
              "type": "text",
              "id": "694299a6-bf0c-430c-a255-a520610dcdf8"
            },
            {
              "defaultValue": {
                "panelId": "a38ad533-a360-4961-b15f-7c0fc9a61578",
                "indexs": [
                  0
                ],
                "key": "model-outline-width"
              },
              "styleNodes": [
                {
                  "panelId": "a38ad533-a360-4961-b15f-7c0fc9a61578",
                  "indexs": [
                    0
                  ],
                  "key": "model-outline-width"
                }
              ],
              "range": [
                0
              ],
              "type": "numberInput",
              "id": "3f289b3c-4d5e-4635-908e-6f4151a59e18"
            }
          ]
              ]
            }
          ]
        },
        {
          "name": "边线控制",
          "children": [
            {
              "name": "边线",
              "id":"123",
              "children": [
                [
                  {
                    "name": "颜色",
                    "type": "text",
                    "id":'002',
                  },
                  {
                    "id":'003',
                    "defaultValue": {
                      "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                      "indexs": [
                        0
                      ],
                      "key": "line-color"
                    },
                    "styleNodes": [
                      {
                        "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                        "indexs": [
                          0
                        ],
                        "key": "line-color"
                      }
                    ],
                    "width": 20,
                    "range": [
                      0
                    ],
                    "type": "color"
                  },
                  {
                    "name": "透明度",
                    "type": "text"
                  },
                  {
                    "defaultValue": {
                      "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                      "indexs": [
                        0
                      ],
                      "key": "line-opacity"
                    },
                    "styleNodes": [
                      {
                        "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                        "indexs": [
                          0
                        ],
                        "key": "line-opacity"
                      }
                    ],
                    "step": 0.1,
                    "range": [
                      0,
                      1
                    ],
                    "type": "sliderNumber"
                  }
                ]
              ]
            }
          ]
        },
        {
          "name": "垂直剖面与隔线",
          "children": [
            {
              "name": "",
              // "isCheck":false,
              "id":"124",
              "children": [
                [
                  {
                    "name": "显示",
                    "type": "text"
                  },
                  {
                    "defaultValue": {
                      "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                      "indexs": [
                        0
                      ],
                      "key": "line-side-visible"
                    },
                    "styleNodes": [
                      {
                        "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                        "indexs": [
                          0
                        ],
                        "key": "line-side-visible"
                      }
                    ],
                    "width": 20,
                    "range": [
                      {
                        "value": true,
                      },
                      {
                        "value": false,
                        "changeObj":{
                          "changeType":'disabled',
                          "changeList":['004','005','006','007','123','124']
                        }
                      }
                    ],
                    "type": "check"
                  }
                ]
              ]
            },
            {
              "name": "垂直剖面",
              // "isCheck":false,
              "id":"124",
              "children": [
                [
                  {
                    "name": "显示",
                    "type": "text"
                  },
                  {
                    "defaultValue": {
                      "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                      "indexs": [
                        0
                      ],
                      "key": "line-side-visible"
                    },
                    "styleNodes": [
                      {
                        "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                        "indexs": [
                          0
                        ],
                        "key": "line-side-visible"
                      }
                    ],
                    "width": 20,
                    "range": [
                      {
                        "value": true,
                      },
                      {
                        "value": false,
                        "changeObj":{
                          "changeType":'disabled',
                          "changeList":['004','005','006','007','123','124']
                        }
                      }
                    ],
                    "type": "check"
                  }
                ],
                [
                  {
                    "name": "颜色",
                    "type": "text",
                    "id":"004"
                  },
                  {
                    "id":"005",
                    "defaultValue": {
                      "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                      "indexs": [
                        0
                      ],
                      "key": "line-side-color"
                    },
                    "styleNodes": [
                      {
                        "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                        "indexs": [
                          0
                        ],
                        "key": "line-side-color"
                      }
                    ],
                    "width": 20,
                    "range": [
                      0
                    ],
                    "type": "color"
                  },
                  {
                    "name": "透明度",
                    "type": "text",
                    "id":"006"
                  },
                  {
                    "id":"007",
                    "defaultValue": {
                      "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                      "indexs": [
                        0
                      ],
                      "key": "line-side-opacity"
                    },
                    "styleNodes": [
                      {
                        "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                        "indexs": [
                          0
                        ],
                        "key": "line-side-opacity"
                      }
                    ],
                    "step": 0.1,
                    "range": [
                      0,
                      1
                    ],
                    "type": "sliderNumber"
                  }
                ]
              ]
            },
            {
              "name": "隔线",
              "children": [
                [
                  {
                    "name": "显示",
                    "type": "text"
                  },
                  {
                    "defaultValue": {
                      "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                      "indexs": [
                        0
                      ],
                      "key": "line-divide-visible"
                    },
                    "styleNodes": [
                      {
                        "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                        "indexs": [
                          0
                        ],
                        "key": "line-divide-visible"
                      }
                    ],
                    "width": 20,
                    "range": [
                      {
                        "label": "显示",
                        "value": true
                      },
                      {
                        "label": "隐藏",
                        "value": false
                      }
                    ],
                    "type": "select"
                  }
                ],
                [
                  {
                    "name": "颜色",
                    "type": "text"
                  },
                  {
                    "defaultValue": {
                      "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                      "indexs": [
                        0
                      ],
                      "key": "line-divide-color"
                    },
                    "styleNodes": [
                      {
                        "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                        "indexs": [
                          0
                        ],
                        "key": "line-divide-color"
                      }
                    ],
                    "width": 20,
                    "range": [
                      0
                    ],
                    "type": "color"
                  },
                  {
                    "name": "透明度",
                    "type": "text"
                  },
                  {
                    "defaultValue": {
                      "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                      "indexs": [
                        0
                      ],
                      "key": "line-divide-opacity"
                    },
                    "styleNodes": [
                      {
                        "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                        "indexs": [
                          0
                        ],
                        "key": "line-divide-opacity"
                      }
                    ],
                    "step": 0.1,
                    "range": [
                      0,
                      1
                    ],
                    "type": "sliderNumber"
                  }
                ],
                [
                  {
                    "name": "数量",
                    "type": "text"
                  },
                  {
                    "defaultValue": {
                      "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                      "indexs": [
                        0
                      ],
                      "key": "line-divide-n"
                    },
                    "styleNodes": [
                      {
                        "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                        "indexs": [
                          0
                        ],
                        "key": "line-divide-n"
                      }
                    ],
                    "range": [
                      0
                    ],
                    "type": "numberInput"
                  },
                  {
                    "name": "宽度",
                    "type": "text"
                  },
                  {
                    "defaultValue": {
                      "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                      "indexs": [
                        0
                      ],
                      "key": "line-divide-width"
                    },
                    "styleNodes": [
                      {
                        "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                        "indexs": [
                          0
                        ],
                        "key": "line-divide-width"
                      }
                    ],
                    "range": [
                      0
                    ],
                    "type": "numberInput"
                  }
                ],
                [
                  {
                    "name": "线型",
                    "type": "text"
                  },
                  {
                    "defaultValue": {
                      "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                      "indexs": [
                        0
                      ],
                      "key": "line-divide-dasharray"
                    },
                    "styleNodes": [
                      {
                        "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                        "indexs": [
                          0
                        ],
                        "key": "line-divide-dasharray"
                      }
                    ],
                    "width": 34,
                    "range": [
                      {
                        "label": "实线",
                        "value": [
                          1,
                          0
                        ]
                      },
                      {
                        "label": "短划线",
                        "value": [
                          2,
                          1
                        ]
                      },
                      {
                        "label": "方点线",
                        "value": [
                          1,
                          2
                        ]
                      },
                      {
                        "label": "点划线",
                        "value": [
                          4,
                          2,
                          1,
                          2
                        ]
                      },
                      {
                        "label": "双点线",
                        "value": [
                          4,
                          2,
                          1,
                          2,
                          1,
                          2
                        ]
                      },
                      {
                        "label": "常规虚线1",
                        "value": [
                          6,
                          2
                        ]
                      },
                      {
                        "label": "常规虚线2",
                        "value": [
                          6,
                          2,
                          3,
                          2,
                          3,
                          2
                        ]
                      },
                      {
                        "label": "常规虚线3",
                        "value": [
                          6,
                          2,
                          3,
                          2,
                          3,
                          2,
                          3,
                          2
                        ]
                      }
                    ],
                    "type": "select"
                  }
                ]
              ]
            },
            {
              "name": "阴影",
              "children": [
                [
                  {
                    "name": "显示",
                    "type": "text"
                  },
                  {
                    "defaultValue": {
                      "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                      "indexs": [
                        0
                      ],
                      "key": "line-shadow-visible"
                    },
                    "styleNodes": [
                      {
                        "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                        "indexs": [
                          0
                        ],
                        "key": "line-shadow-visible"
                      }
                    ],
                    "width": 20,
                    "range": [
                      {
                        "label": "显示",
                        "value": true
                      },
                      {
                        "label": "隐藏",
                        "value": false
                      }
                    ],
                    "type": "select"
                  }
                ],
                [
                  {
                    "name": "颜色",
                    "type": "text"
                  },
                  {
                    "defaultValue": {
                      "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                      "indexs": [
                        0
                      ],
                      "key": "line-shadow-color"
                    },
                    "styleNodes": [
                      {
                        "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                        "indexs": [
                          0
                        ],
                        "key": "line-shadow-color"
                      }
                    ],
                    "width": 20,
                    "range": [
                      0
                    ],
                    "type": "color"
                  },
                  {
                    "name": "透明度",
                    "type": "text"
                  },
                  {
                    "defaultValue": {
                      "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                      "indexs": [
                        0
                      ],
                      "key": "line-shadow-opacity"
                    },
                    "styleNodes": [
                      {
                        "panelId": "776db32e-fdd7-40b2-8d34-3f92a6ff6feb",
                        "indexs": [
                          0
                        ],
                        "key": "line-shadow-opacity"
                      }
                    ],
                    "step": 0.1,
                    "range": [
                      0,
                      1
                    ],
                    "type": "sliderNumber"
                  }
                ]
              ]
            }
          ]
        }
      ],
      // uiConfig: [
      //   {
      //     "name": "边线与填色",
      //     "children": [
      //       {
      //         "name": "边线",
      //         "children": [
      //           [
      //             {
      //               "name": "宽度",
      //               "type": "text"
      //             },
      //             {
      //               "defaultValue": {
      //                 "panelId": "5e2d0435c4b3462da8c81674165ac4aa",
      //                 "indexs": [
      //                   0
      //                 ],
      //                 "key": "line-width"
      //               },
      //               "styleNodes": [
      //                 {
      //                   "panelId": "5e2d0435c4b3462da8c81674165ac4aa",
      //                   "indexs": [
      //                     0
      //                   ],
      //                   "key": "line-width"
      //                 }
      //               ],
      //               "width": 20,
      //               "range": [
      //                 0,
      //                 100
      //               ],
      //               "type": "numberInput"
      //             },
      //             {
      //               "name": "线型",
      //               "type": "text"
      //             },
      //             {
      //               "defaultValue": {
      //                 "panelId": "5e2d0435c4b3462da8c81674165ac4aa",
      //                 "indexs": [
      //                   0
      //                 ],
      //                 "key": "line-dasharray"
      //               },
      //               "styleNodes": [
      //                 {
      //                   "panelId": "5e2d0435c4b3462da8c81674165ac4aa",
      //                   "indexs": [
      //                     0
      //                   ],
      //                   "key": "line-dasharray"
      //                 }
      //               ],
      //               "range": [
      //                 {
      //                   "label": "实线",
      //                   "value": [
      //                     1,
      //                     0
      //                   ]
      //                 },
      //                 {
      //                   "label": "短划线",
      //                   "value": [
      //                     2,
      //                     1
      //                   ]
      //                 },
      //                 {
      //                   "label": "方点线",
      //                   "value": [
      //                     1,
      //                     2
      //                   ]
      //                 },
      //                 {
      //                   "label": "点划线",
      //                   "value": [
      //                     4,
      //                     2,
      //                     1,
      //                     2
      //                   ]
      //                 },
      //                 {
      //                   "label": "双点线",
      //                   "value": [
      //                     4,
      //                     2,
      //                     1,
      //                     2,
      //                     1,
      //                     2
      //                   ]
      //                 },
      //                 {
      //                   "label": "常规虚线1",
      //                   "value": [
      //                     6,
      //                     2
      //                   ]
      //                 },
      //                 {
      //                   "label": "常规虚线2",
      //                   "value": [
      //                     6,
      //                     2,
      //                     3,
      //                     2,
      //                     3,
      //                     2
      //                   ]
      //                 },
      //                 {
      //                   "label": "常规虚线3",
      //                   "value": [
      //                     6,
      //                     2,
      //                     3,
      //                     2,
      //                     3,
      //                     2,
      //                     3,
      //                     2
      //                   ]
      //                 }
      //               ],
      //               "type": "select"
      //             }
      //           ],
      //           [
      //             {
      //               "name": "颜色",
      //               "type": "text"
      //             },
      //             {
      //               "defaultValue": {
      //                 "panelId": "5e2d0435c4b3462da8c81674165ac4aa",
      //                 "indexs": [
      //                   0
      //                 ],
      //                 "key": "line-color"
      //               },
      //               "styleNodes": [
      //                 {
      //                   "panelId": "5e2d0435c4b3462da8c81674165ac4aa",
      //                   "indexs": [
      //                     0
      //                   ],
      //                   "key": "line-color"
      //                 }
      //               ],
      //               "width": 20,
      //               "type": "color"
      //             },
      //             {
      //               "name": "透明度",
      //               "type": "text"
      //             },
      //             {
      //               "defaultValue": {
      //                 "panelId": "5e2d0435c4b3462da8c81674165ac4aa",
      //                 "indexs": [
      //                   0
      //                 ],
      //                 "key": "line-opacity"
      //               },
      //               "styleNodes": [
      //                 {
      //                   "panelId": "5e2d0435c4b3462da8c81674165ac4aa",
      //                   "indexs": [
      //                     0
      //                   ],
      //                   "key": "line-opacity"
      //                 }
      //               ],
      //               "range": [
      //                 0,
      //                 1
      //               ],
      //               "step": 0.1,
      //               "type": "sliderNumber"
      //             }
      //           ]
      //         ]
      //       }
      //     ]
      //   },
      //   {
      //     "name": "三维格式",
      //     "children": [
      //       {
      //         "name": "模型",
      //         "children": [
      //           [
      //             {
      //               "name": "模型",
      //               "type": "moudel"
      //             },
      //             {
      //               "defaultValue": {
      //                 "panelId": "5e2d0435c4b3462da8c81674165ac4aa",
      //                 "indexs": [
      //                   0
      //                 ],
      //                 "key": "moudel-image"
      //               },
      //               "styleNodes": [
      //                 {
      //                   "panelId": "5e2d0435c4b3462da8c81674165ac4aa",
      //                   "indexs": [
      //                     0
      //                   ],
      //                   "key": "moudel-image"
      //                 }
      //               ],
      //               "width": 0.01,
      //               "type": "image"
      //             }
      //           ],
      //         ]
      //       }
      //     ]
      //   },
      //   {
      //     "name": "文字注记",
      //     "children": [
      //       {
      //         "name": "注记",
      //         "children": [
      //           [
      //             {
      //               "name": "位置",
      //               "type": "text"
      //             },
      //             {
      //               "defaultValue": {
      //                 "panelId": "b0180528c6f94e14aeabd86056b393c4",
      //                 "indexs": [
      //                   0,
      //                   0
      //                 ],
      //                 "key": "label-anchor"
      //               },
      //               "styleNodes": [
      //                 {
      //                   "panelId": "b0180528c6f94e14aeabd86056b393c4",
      //                   "indexs": [
      //                     0,
      //                     0
      //                   ],
      //                   "key": "label-anchor"
      //                 }
      //               ],
      //               "width": 20,
      //               "range": [
      //                 {
      //                   "label": "上",
      //                   "value": "bottom"
      //                 },
      //                 {
      //                   "label": "中",
      //                   "value": "center"
      //                 },
      //                 {
      //                   "label": "下",
      //                   "value": "top"
      //                 }
      //               ],
      //               "type": "select"
      //             },
      //             {
      //               "name": "文本",
      //               "type": "text"
      //             },
      //             {
      //               "defaultValue": {
      //                 "panelId": "b0180528c6f94e14aeabd86056b393c4",
      //                 "indexs": [
      //                   0,
      //                   0
      //                 ],
      //                 "key": "text"
      //               },
      //               "styleNodes": [
      //                 {
      //                   "panelId": "b0180528c6f94e14aeabd86056b393c4",
      //                   "indexs": [
      //                     0,
      //                     0
      //                   ],
      //                   "key": "text"
      //                 }
      //               ],
      //               "type": "textInput"
      //             }
      //           ],
      //           [
      //             {
      //               "name": "字体",
      //               "type": "text"
      //             },
      //             {
      //               "defaultValue": {
      //                 "panelId": "b0180528c6f94e14aeabd86056b393c4",
      //                 "indexs": [
      //                   0,
      //                   0
      //                 ],
      //                 "key": "label-type"
      //               },
      //               "styleNodes": [
      //                 {
      //                   "panelId": "b0180528c6f94e14aeabd86056b393c4",
      //                   "indexs": [
      //                     0,
      //                     0
      //                   ],
      //                   "key": "label-type"
      //                 }
      //               ],
      //               "width": "20",
      //               "range": [
      //                 {
      //                   "label": "黑体",
      //                   "value": "黑体"
      //                 },
      //                 {
      //                   "label": "楷体",
      //                   "value": "楷体"
      //                 },
      //                 {
      //                   "label": "宋体",
      //                   "value": "宋体"
      //                 },
      //                 {
      //                   "label": "微软雅黑",
      //                   "value": "微软雅黑"
      //                 }
      //               ],
      //               "type": "select"
      //             },
      //             {
      //               "name": "字号",
      //               "type": "text"
      //             },
      //             {
      //               "defaultValue": {
      //                 "panelId": "b0180528c6f94e14aeabd86056b393c4",
      //                 "indexs": [
      //                   0,
      //                   0
      //                 ],
      //                 "key": "label-size"
      //               },
      //               "styleNodes": [
      //                 {
      //                   "panelId": "b0180528c6f94e14aeabd86056b393c4",
      //                   "indexs": [
      //                     0,
      //                     0
      //                   ],
      //                   "key": "label-size"
      //                 }
      //               ],
      //               "range": [
      //                 0,
      //                 50
      //               ],
      //               "step": 1,
      //               "type": "sliderNumber"
      //             }
      //           ],
      //           [
      //             {
      //               "name": "颜色",
      //               "type": "text"
      //             },
      //             {
      //               "defaultValue": {
      //                 "panelId": "b0180528c6f94e14aeabd86056b393c4",
      //                 "indexs": [
      //                   0,
      //                   0
      //                 ],
      //                 "key": "label-color"
      //               },
      //               "styleNodes": [
      //                 {
      //                   "panelId": "b0180528c6f94e14aeabd86056b393c4",
      //                   "indexs": [
      //                     0,
      //                     0
      //                   ],
      //                   "key": "label-color"
      //                 }
      //               ],
      //               "width": 20,
      //               "type": "color"
      //             },
      //             {
      //               "name": "透明度",
      //               "type": "text"
      //             },
      //             {
      //               "defaultValue": {
      //                 "panelId": "b0180528c6f94e14aeabd86056b393c4",
      //                 "indexs": [
      //                   0,
      //                   0
      //                 ],
      //                 "key": "label-opacity"
      //               },
      //               "styleNodes": [
      //                 {
      //                   "panelId": "b0180528c6f94e14aeabd86056b393c4",
      //                   "indexs": [
      //                     0,
      //                     0
      //                   ],
      //                   "key": "label-opacity"
      //                 }
      //               ],
      //               "range": [
      //                 0,
      //                 1
      //               ],
      //               "step": 0.1,
      //               "type": "sliderNumber"
      //             }
      //           ],
      //           [
      //             {
      //               "name": "间距",
      //               "type": "text"
      //             },
      //             {
      //               "defaultValue": {
      //                 "panelId": "b0180528c6f94e14aeabd86056b393c4",
      //                 "indexs": [
      //                   0,
      //                   0
      //                 ],
      //                 "key": "label-spacing"
      //               },
      //               "styleNodes": [
      //                 {
      //                   "panelId": "b0180528c6f94e14aeabd86056b393c4",
      //                   "indexs": [
      //                     0,
      //                     0
      //                   ],
      //                   "key": "label-spacing"
      //                 }
      //               ],
      //               "width": 20,
      //               "range": [
      //                 0
      //               ],
      //               "step": 0.1,
      //               "type": "numberInput"
      //             },
      //             {
      //               "name": "文字起点",
      //               "type": "text"
      //             },
      //             {
      //               "defaultValue": {
      //                 "panelId": "b0180528c6f94e14aeabd86056b393c4",
      //                 "indexs": [
      //                   0,
      //                   0
      //                 ],
      //                 "key": "label-position"
      //               },
      //               "styleNodes": [
      //                 {
      //                   "panelId": "b0180528c6f94e14aeabd86056b393c4",
      //                   "indexs": [
      //                     0,
      //                     0
      //                   ],
      //                   "key": "label-position"
      //                 }
      //               ],
      //               "range": [
      //                 0,
      //                 1
      //               ],
      //               "step": 0.1,
      //               "type": "sliderNumber"
      //             }
      //           ],
      //           [
      //             {
      //               "name": "倒转",
      //               "type": "text"
      //             },
      //             {
      //               "defaultValue": {
      //                 "panelId": "b0180528c6f94e14aeabd86056b393c4",
      //                 "indexs": [
      //                   0,
      //                   0
      //                 ],
      //                 "key": "label-inversion"
      //               },
      //               "styleNodes": [
      //                 {
      //                   "panelId": "b0180528c6f94e14aeabd86056b393c4",
      //                   "indexs": [
      //                     0,
      //                     0
      //                   ],
      //                   "key": "label-inversion"
      //                 }
      //               ],
      //               "range": [
      //                 {
      //                   "label": "是",
      //                   "value": true
      //                 },
      //                 {
      //                   "label": "否",
      //                   "value": false
      //                 }
      //               ],
      //               "type": "select"
      //             },
      //             {
      //               "name": "反向",
      //               "type": "text"
      //             },
      //             {
      //               "defaultValue": {
      //                 "panelId": "b0180528c6f94e14aeabd86056b393c4",
      //                 "indexs": [
      //                   0,
      //                   0
      //                 ],
      //                 "key": "label-reverse"
      //               },
      //               "styleNodes": [
      //                 {
      //                   "panelId": "b0180528c6f94e14aeabd86056b393c4",
      //                   "indexs": [
      //                     0,
      //                     0
      //                   ],
      //                   "key": "label-reverse"
      //                 }
      //               ],
      //               "range": [
      //                 {
      //                   "label": "是",
      //                   "value": true
      //                 },
      //                 {
      //                   "label": "否",
      //                   "value": false
      //                 }
      //               ],
      //               "type": "select"
      //             }
      //           ],
      //           [
      //             {
      //               "name": "衬色",
      //               "type": "text"
      //             },
      //             {
      //               "defaultValue": {
      //                 "panelId": "b0180528c6f94e14aeabd86056b393c4",
      //                 "indexs": [
      //                   0,
      //                   0
      //                 ],
      //                 "key": "label-halo-color"
      //               },
      //               "styleNodes": [
      //                 {
      //                   "panelId": "b0180528c6f94e14aeabd86056b393c4",
      //                   "indexs": [
      //                     0,
      //                     0
      //                   ],
      //                   "key": "label-halo-color"
      //                 }
      //               ],
      //               "width": 20,
      //               "type": "color"
      //             },
      //             {
      //               "name": "衬宽",
      //               "type": "text"
      //             },
      //             {
      //               "defaultValue": {
      //                 "panelId": "b0180528c6f94e14aeabd86056b393c4",
      //                 "indexs": [
      //                   0,
      //                   0
      //                 ],
      //                 "key": "label-halo-width"
      //               },
      //               "styleNodes": [
      //                 {
      //                   "panelId": "b0180528c6f94e14aeabd86056b393c4",
      //                   "indexs": [
      //                     0,
      //                     0
      //                   ],
      //                   "key": "label-halo-width"
      //                 }
      //               ],
      //               "range": [
      //                 -1,
      //                 50
      //               ],
      //               "step": 1,
      //               "type": "sliderNumber"
      //             }
      //           ]
      //         ]
      //       }
      //     ]
      //   }
      // ],
      // modelValue: {
      //   "0": {
      //     "space-type": 2,
      //     "model-height": 5000,
      //   },
      //   "0-0": {
      //     "layer-opacity": 1,
      //     "text": "",
      //     "label-color": "#F00030",
      //     "label-opacity": 1,
      //     "label-spacing": 0,
      //     "label-size": 16,
      //     "label-type": "黑体",
      //     "label-anchor": "center",
      //     "label-halo-color": "#fff000",
      //     "label-halo-width": -1,
      //     "label-rotation": 0,
      //     "label-offset": [
      //       0,
      //       0.2
      //     ],
      //     "scale": 1,
      //     "enable-rotation": true,
      //     "text-max-width": 10,
      //     "text-justify": "center",
      //     "label-position": 0.5,
      //     "label-step": 20,
      //     "label-inversion": false,
      //     "label-reverse": false,
      //     "fill-color": "#ffffff",
      //     "fill-opacity": 0.5,
      //     "fill-visible": false,
      //     "line-color": "#000000",
      //     "line-opacity": 1,
      //     "line-width": 2,
      //     "line-dasharray": [
      //       1,
      //       0
      //     ],
      //     "line-offset": 0,
      //     "line-visible": false,
      //     "moudel-image":'aaa',
      //     "type": "10:001010106300"
      //   }
      // },
      modelValue: {
        "0": {
          "layer-opacity": 1,
          "line-color": "#FEB908",
          "line-thick": 10,
          "line-width": 10,
          "line-height": 399999,
          "line-opacity": 1,
          "line-side-color": "#95CD56",
          "line-side-opacity": 0.5,
          "line-side-visible": true,
          "line-divide-n": 2,
          "line-divide-color": "#ff9913",
          "line-divide-opacity": 0.61,
          "line-divide-width": 7,
          "line-divide-type": "dash",
          "line-divide-visible": true,
          "line-shadow-color": "#010101",
          "line-shadow-opacity": 1,
          "line-shadow-visible": true,
          "isArrow": false,
          "visible": true,
          "model-code": "1747868172882472962",
          "model-outline-color": "#fff000",
          "moudelTypes": [1, 0],
          "zzz":"平行地面",
          "model-size-type":"real"
        }
      },
      changeObj:{},
      unShowList:[],
      disabledList:[],
      selectSetInterval: null,
    }
  },
  mounted () {
    this.addPlotClickEvent()
  },
  methods: {
    addPlotClickEvent () {
      this.selectSetInterval = setInterval(() => {
        if (window.mapSDK._selectSet) {
          clearInterval(this.selectSetInterval)
          window.mapSDK._selectSet.EventSelectSetChanged.addEventHandler((...param) => {
            let clickPlot = param[1].objectArray[0]
            this.plotTarget = clickPlot
          });
        }
      }, 1000);
    },
    toggleExpandCollapse () {
      //切换面板展开收起状态
      this.isShowTsbhLabelAttributeContainer =
        !this.isShowTsbhLabelAttributeContainer;
      this.$emit("commonEventListener", {
        type: "toggleExpandCollapse",
        val: this.isShowTsbhLabelAttributeContainer,
      });
    },
    closeLabelAttribute () {
      //关闭弹框
      this.modelValue = false
      this.styles = false
    },
    addChangList(val){
      this.unShowList = [...this.unShowList,...val]
    },
    addChangDisabledList(val){
      this.disabledList = [...this.disabledList,...val]
    },
    plotStyleChange (value, item, isdo = true) {
      // console.log(value, item, 'value,item');
      if(item.range && item.range.length > 0){
        let addList = []
        let disabledList = []
        item.range.forEach(j => {
          if(j.value === value && j.changeObj){
            switch (j.changeObj.changeType) {
              case "hide":
                addList = j.changeObj.changeList
              break;
              case "disabled":
                disabledList = j.changeObj.changeList
              break;
            }
          }else{
            if(j.changeObj){
              let set2 = new Set(j.changeObj.changeList)
              this.unShowList = this.unShowList.filter(k => !set2.has(k))
              this.disabledList = this.disabledList.filter(k => !set2.has(k))
            }
          }
        })
        this.unShowList = [...this.unShowList,...addList]
        this.disabledList = [...this.disabledList,...disabledList]
      }
      // console.log(this.plotTarget, 'this.plotTarget');
      // var groupCommand = new QTCommandGroup(mapSDK)
      // let rootNodeChildNodes = this.plotTarget._styleNodeManager.rootNode.childNodes
      // rootNodeChildNodes.forEach(nodeItem => {
      //   if (nodeItem.rtti === 'QT3DStyleNode') rootNodeChildNodes = nodeItem.childNodes
      // })
      // findPlotTreeDataItem(
      //   rootNodeChildNodes,
      //   item.defaultValue.indexs,
      //   0,
      //   (findItem) => {
      //     console.log(findItem);
      //     if (findItem) {
      //       const propertiesKey = item.defaultValue.key
      //       let returnValue = JSON.parse(JSON.stringify(value))
      //       const properties = [{ name: propertiesKey, val: returnValue }];
      //       groupCommand.commands.push(new QTCommandModifyProperties(mapSDK).bindObjects(findItem).modifyProperties(properties))
      //     }
      //   },
      //   "childNodes"
      // );
      // if (isdo) {
      //   // 让command历史里更清晰一些，去除不必要的groupCommand。
      //   if (groupCommand.commands.length == 1)
      //     mapSDK._commandManager.do(groupCommand.commands[0])
      //   else
      //     mapSDK._commandManager.do(groupCommand)
      // } else {
      //   return groupCommand
      // }
    },
  }
}
</script>
<style lang="scss" scoped>
.qtModelAttriubteWrapper {
  width: 400px;
  border: 1px solid #3d8191;
  background: #f3f3f3;
  position: fixed;
  right: 10%;
  top: 10%;

  .tsbhLabelAttributeHeader {
    box-sizing: border-box;
    height: 34px;
    width: 100%;
    background: #0d5da4;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 10px 0 16px;

    .tsbhLabelAttributeHeaderTitle {
      font-size: 20px;
      font-weight: bold;
      color: #f9fff2;
      line-height: 34px;
    }

    .tsbhLabelAttributeHeaderControl {
      display: flex;

      .tsbhLabelAttributeHeaderControlToggle,
      .tsbhLabelAttributeHeaderControlClose {
        width: 18px;
        height: 18px;
        cursor: pointer;
        user-select: none;
      }

      .tsbhLabelAttributeHeaderControlToggle {
        margin-right: 6px;
      }
    }
  }

  .tsbhLabelAttributeContainer {
    padding: 22px 0;

    .qtModelAttriubteStyle {
      padding: 0 24px;
      margin-top: 14px;
      width: 100%;
      box-sizing: border-box;

      .qtModelAttriubteStyleContainer {
        border-top: 2px solid #b8b8b8;
        padding-top: 20px;

        .qtModelAttriubteStyleTreeSelect {
          height: 36px;
          margin-bottom: 20px;
        }

        .qtModelAttriubteSimplifyStyle {
          .qtModelAttriubteSimplifyStyleTitle {
            color: #125e9e;
            margin-bottom: 10px;
          }
        }
      }
    }
  }
}
</style>