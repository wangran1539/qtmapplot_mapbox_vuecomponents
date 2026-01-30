export default {
    'point':{
        styleName:'点样式',
        uiConfig:[
            {
                "name": "标号控制",
                "children": [
                    {
                        "name": "显示样式",
                        "children": [
                            [
                                {
                                    "name": "颜色",
                                    "type": "text"
                                },
                                {
                                    "type": "color",
                                    "width": 20,
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "color"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "color"
                                        }
                                    ]
                                },
                                {
                                    "name": "透明度",
                                    "type": "text"
                                },
                                {
                                    "type": "sliderNumber",
                                    "range": [
                                        0,
                                        1
                                    ],
                                    "step": 0.1,
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "opacity"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "opacity"
                                        }
                                    ]
                                }
                            ],
                            [
                                {
                                    "name": "水平镜像",
                                    "type": "text"
                                },
                                {
                                    "range": [
                                        {
                                            "label": "是",
                                            "value": true
                                        },
                                        {
                                            "label": "否",
                                            "value": false
                                        }
                                    ],
                                    "type": "select",
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "isMirror"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "isMirror"
                                        }
                                    ]
                                },
                                {
                                    "name": "垂直镜像",
                                    "type": "text"
                                },
                                {
                                    "range": [
                                        {
                                            "label": "是",
                                            "value": true
                                        },
                                        {
                                            "label": "否",
                                            "value": false
                                        }
                                    ],
                                    "type": "select",
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "isMirrorY"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "isMirrorY"
                                        }
                                    ]
                                }
                            ]
                        ]
                    },
                    {
                        "name": "大小与旋转",
                        "children": [
                            [
                                {
                                    "name": "宽度",
                                    "type": "text"
                                },
                                {
                                    "type": "numberInput",
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "width"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "width"
                                        }
                                    ]
                                },
                                {
                                    "name": "高度",
                                    "type": "text"
                                },
                                {
                                    "type": "numberInput",
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "height"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "height"
                                        }
                                    ]
                                },
                                {
                                    "name": "角度",
                                    "type": "text"
                                },
                                {
                                    "type": "numberInput",
                                    "range": [
                                        0,
                                        360
                                    ],
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "rotation"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "rotation"
                                        }
                                    ]
                                }
                            ]
                        ]
                    }
                ]
            }
        ],
        modelValue:{
            "0": {
                "layer-opacity": 1,
                "type": "10:202000003100",
                "width": 40,
                "height": 40,
                "color": "red",
                "opacity": 1,
                "isMirror": false,
                "isMirrorY": false,
                "rotation": 0,
                "offset": [
                    0,
                    0
                ],
                "scale": 1,
                "text": null,
                "svg-text": "",
                "svg-text-offset": [
                    0,
                    0
                ],
                "svg-text-fill": "#000000",
                "svg-stroke-width": 1,
                "svg-inner-lining-color": "#00000000",
                "svg-outer-lining-color": "#00000000",
                "dynamicMirrorX": [],
                "dynamicMirrorY": [],
                "dynamicOffset": []
            },
            "1": {
                "layer-opacity": 1,
                "text": "点符号",
                "label-color": "red",
                "label-opacity": 1,
                "label-spacing": 0,
                "label-size": 16,
                "label-type": "黑体",
                "label-anchor": "top",
                "label-halo-color": "white",
                "label-halo-width": 0,
                "label-rotation": 0,
                "label-offset": [
                    0,
                    1.2
                ],
                "scale": 1,
                "enable-rotation": false
            }
        }
    },
    'line':{
        styleName:'线样式',
        uiConfig:[
            {
                "name": "边线与填色",
                "children": [
                    {
                        "name": "边线",
                        "children": [
                            [
                                {
                                    "name": "宽度",
                                    "type": "text"
                                },
                                {
                                    "type": "numberInput",
                                    "width": 20,
                                    "range": [
                                        0,
                                        100
                                    ],
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "line-width"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "line-width"
                                        }
                                    ]
                                },
                                {
                                    "name": "线型",
                                    "type": "text"
                                },
                                {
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
                                    "type": "select",
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "line-dasharray"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "line-dasharray"
                                        }
                                    ]
                                }
                            ],
                            [
                                {
                                    "name": "颜色",
                                    "type": "text"
                                },
                                {
                                    "type": "color",
                                    "width": 20,
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "line-color"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "line-color"
                                        }
                                    ]
                                },
                                {
                                    "name": "透明度",
                                    "type": "text"
                                },
                                {
                                    "type": "sliderNumber",
                                    "range": [
                                        0,
                                        1
                                    ],
                                    "step": 0.1,
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "line-opacity"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "line-opacity"
                                        }
                                    ]
                                }
                            ]
                        ]
                    }
                ]
            }
        ],
        modelValue:{
            "0": {
                "line-color": "#FF0000",
                "line-opacity": 1,
                "line-width": 2,
                "line-dasharray": [
                    1,
                    0
                ],
                "line-smooth": false,
                "line-offset": 0,
                "line-number": 1,
                "line-space": 4,
                "line-start-type": "line-open",
                "line-end-type": "line-open",
                "line-height": 24,
                "line-endpoint-angles": [
                    0,
                    0
                ],
                "dynamic-mirror": "",
                "dynamic-mirrorY": "",
                "line-insertsect-count": 2,
                "line-insertsect-percent": [
                    0.2,
                    0.7
                ],
                "line-insertsect-space": [
                    -1,
                    -1
                ],
                "mid-fill": 0,
                "line-insertsect-index": -1
            },
            "0-0": {
                "layer-opacity": 1,
                "text": "",
                "label-color": "#F00030",
                "label-opacity": 1,
                "label-spacing": 0,
                "label-size": 16,
                "label-type": "黑体",
                "label-anchor": "center",
                "label-halo-color": "#fff000",
                "label-halo-width": 0,
                "label-rotation": 0,
                "label-offset": [
                    0,
                    0.2
                ],
                "scale": 1,
                "enable-rotation": true,
                "label-position": 0.5,
                "label-step": 20,
                "fill-color": "#ffffff",
                "fill-opacity": 0.5,
                "fill-visible": false,
                "line-color": "#000000",
                "line-opacity": 1,
                "line-width": 2,
                "line-dasharray": [
                    1,
                    0
                ],
                "line-offset": 0,
                "line-visible": false
            }
        }
    },
    'fill':{
        styleName:'面样式',
        uiConfig:[
            {
                "name": "边线与填色",
                "children": [
                    {
                        "name": "边线",
                        "children": [
                            [
                                {
                                    "name": "宽度",
                                    "type": "text"
                                },
                                {
                                    "type": "numberInput",
                                    "width": 20,
                                    "range": [
                                        0,
                                        100
                                    ],
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "line-width"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "line-width"
                                        }
                                    ]
                                },
                                {
                                    "name": "线型",
                                    "type": "text"
                                },
                                {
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
                                    "type": "select",
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "line-dasharray"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "line-dasharray"
                                        }
                                    ]
                                }
                            ],
                            [
                                {
                                    "name": "颜色",
                                    "type": "text"
                                },
                                {
                                    "type": "color",
                                    "width": 20,
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "line-color"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "line-color"
                                        }
                                    ]
                                },
                                {
                                    "name": "透明度",
                                    "type": "text"
                                },
                                {
                                    "type": "sliderNumber",
                                    "range": [
                                        0,
                                        1
                                    ],
                                    "step": 0.1,
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "line-opacity"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "line-opacity"
                                        }
                                    ]
                                }
                            ]
                        ]
                    },
                    {
                        "name": "填充",
                        "children": [
                            [
                                {
                                    "name": "颜色",
                                    "type": "text"
                                },
                                {
                                    "type": "color",
                                    "width": 20,
                                    "defaultValue": {
                                        "indexs": [
                                            1
                                        ],
                                        "key": "fill-color"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                1
                                            ],
                                            "key": "fill-color"
                                        }
                                    ]
                                },
                                {
                                    "name": "透明度",
                                    "type": "text"
                                },
                                {
                                    "type": "sliderNumber",
                                    "range": [
                                        0,
                                        1
                                    ],
                                    "step": 0.1,
                                    "defaultValue": {
                                        "indexs": [
                                            1
                                        ],
                                        "key": "fill-opacity"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                1
                                            ],
                                            "key": "fill-opacity"
                                        }
                                    ]
                                }
                            ]
                        ]
                    }
                ]
            }
        ],
        modelValue:{
            "0": {
                "line-color": "#FF0000",
                "line-opacity": 1,
                "line-width": 2,
                "line-dasharray": [
                    1,
                    0
                ],
                "line-smooth": false,
                "line-offset": 0
            },
            "1": {
                "layer-opacity": 1,
                "fill-color": "#FF0000",
                "fill-opacity": 0
            }
        }
    },
    'arrow':{
        styleName:'箭头样式',
        uiConfig:[
            {
                "name": "边线与填充",
                "children": [
                    {
                        "name": "边线",
                        "children": [
                            [
                                {
                                    "name": "宽度",
                                    "type": "text"
                                },
                                {
                                    "type": "numberInput",
                                    "width": 20,
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "line-width"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "line-width"
                                        }
                                    ]
                                },
                                {
                                    "name": "线型",
                                    "type": "text"
                                },
                                {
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
                                    "type": "select",
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "line-dasharray"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "line-dasharray"
                                        }
                                    ]
                                }
                            ],
                            [
                                {
                                    "name": "颜色",
                                    "type": "text"
                                },
                                {
                                    "type": "color",
                                    "width": 20,
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "line-color"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "line-color"
                                        }
                                    ]
                                },
                                {
                                    "name": "透明度",
                                    "type": "text"
                                },
                                {
                                    "type": "sliderNumber",
                                    "range": [
                                        0,
                                        1
                                    ],
                                    "step": 0.1,
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "line-opacity"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "line-opacity"
                                        }
                                    ]
                                }
                            ],
                            [
                                {
                                    "name": "箭头宽度",
                                    "type": "text"
                                },
                                {
                                    "type": "numberInput",
                                    "range": [
                                        0,
                                        1
                                    ],
                                    "step": 0.1,
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "head-width-factor"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "head-width-factor"
                                        }
                                    ]
                                },
                                {
                                    "name": "箭头长度",
                                    "type": "text"
                                },
                                {
                                    "range": [
                                        0,
                                        1
                                    ],
                                    "step": 0.1,
                                    "type": "numberInput",
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "head-length-factor"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "head-length-factor"
                                        }
                                    ]
                                }
                            ],
                            [
                                {
                                    "name": "夹角",
                                    "type": "text"
                                },
                                {
                                    "type": "numberInput",
                                    "range": [
                                        0,
                                        1
                                    ],
                                    "step": 0.1,
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "neck-x-factor"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "neck-x-factor"
                                        }
                                    ]
                                },
                                {
                                    "name": "脖宽",
                                    "type": "text"
                                },
                                {
                                    "range": [
                                        0,
                                        1
                                    ],
                                    "step": 0.01,
                                    "type": "numberInput",
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "neck-y-factor"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "neck-y-factor"
                                        }
                                    ]
                                },
                                {
                                    "name": "尾宽",
                                    "type": "text"
                                },
                                {
                                    "type": "numberInput",
                                    "range": [
                                        0,
                                        1
                                    ],
                                    "step": 0.01,
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "tail-width-factor"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "tail-width-factor"
                                        }
                                    ]
                                }
                            ]
                        ]
                    },
                    {
                        "name": "填充",
                        "children": [
                            [
                                {
                                    "name": "透明度",
                                    "type": "text"
                                },
                                {
                                    "type": "sliderNumber",
                                    "range": [
                                        0,
                                        1
                                    ],
                                    "step": 0.1,
                                    "defaultValue": {
                                        "indexs": [
                                            0,
                                            0
                                        ],
                                        "key": "fill-opacity"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0,
                                                0
                                            ],
                                            "key": "fill-opacity"
                                        }
                                    ]
                                }
                            ]
                        ]
                    },
                    {
                        "name": "渐变",
                        "children": [
                            [
                                {
                                    "type": "gradient",
                                    "defaultColors": {
                                        "indexs": [
                                            0,
                                            0
                                        ],
                                        "key": "fill-gradient-colors"
                                    },
                                    "defaultPositions": {
                                        "indexs": [
                                            0,
                                            0
                                        ],
                                        "key": "fill-gradient-stops"
                                    },
                                    "colorStyleNodes": [
                                        {
                                            "indexs": [
                                                0,
                                                0
                                            ],
                                            "key": "fill-gradient-colors"
                                        }
                                    ],
                                    "positionStyleNodes": [
                                        {
                                            "indexs": [
                                                0,
                                                0
                                            ],
                                            "key": "fill-gradient-stops"
                                        }
                                    ]
                                }
                            ]
                        ]
                    }
                ]
            }
        ],
        modelValue:{
            "0": {
                "head-length-factor": 0.2,
                "head-width-factor": 0.3,
                "neck-x-factor": 1,
                "neck-y-factor": 0.4,
                "tail-width-factor": 0.13,
                "line-color": "#FF0000",
                "line-opacity": 1,
                "line-width": 2,
                "line-dasharray": [
                    1,
                    0
                ],
                "line-smooth": false,
                "line-offset": 0
            },
            "0-0": {
                "layer-opacity": 1,
                "fill-gradient-texcoord": "",
                "fill-gradient-stops": [
                    0,
                    1
                ],
                "fill-gradient-colors": [
                    "#FF0000FF",
                    "#FF0000FF"
                ],
                "fill-color": "#ff0000",
                "fill-opacity": 0.5,
                "fill-pattern": "grad4x512-0#FF0000FF-1#FF0000FF",
                "texcoords": [
                    [
                        0.5,
                        0.001
                    ],
                    [
                        0.5,
                        0.001
                    ],
                    [
                        0.5,
                        0.001
                    ],
                    [
                        0.5,
                        0.0017806012350609845
                    ],
                    [
                        0.5,
                        0.0031472284185852777
                    ],
                    [
                        0.5,
                        0.004888979899022282
                    ],
                    [
                        0.5,
                        0.00699900641261372
                    ],
                    [
                        0.5,
                        0.009470461606155561
                    ],
                    [
                        0.5,
                        0.012296502129140364
                    ],
                    [
                        0.5,
                        0.01547028773246068
                    ],
                    [
                        0.5,
                        0.01898498137390409
                    ],
                    [
                        0.5,
                        0.02283374933066863
                    ],
                    [
                        0.5,
                        0.0270097613191518
                    ],
                    [
                        0.5,
                        0.031506190622289765
                    ],
                    [
                        0.5,
                        0.036316214224721054
                    ],
                    [
                        0.5,
                        0.04143301295609244
                    ],
                    [
                        0.5,
                        0.046849771642823945
                    ],
                    [
                        0.5,
                        0.05255967926869578
                    ],
                    [
                        0.5,
                        0.05855592914460799
                    ],
                    [
                        0.5,
                        0.06483171908793071
                    ],
                    [
                        0.5,
                        0.07138025161185481
                    ],
                    [
                        0.5,
                        0.07819473412519524
                    ],
                    [
                        0.5,
                        0.08526837914313477
                    ],
                    [
                        0.5,
                        0.09259440450941696
                    ],
                    [
                        0.5,
                        0.10016603363053117
                    ],
                    [
                        0.5,
                        0.10797649572249295
                    ],
                    [
                        0.5,
                        0.11601902607083309
                    ],
                    [
                        0.5,
                        0.12428686630447149
                    ],
                    [
                        0.5,
                        0.1327732646842002
                    ],
                    [
                        0.5,
                        0.1414714764065361
                    ],
                    [
                        0.5,
                        0.15037476392379007
                    ],
                    [
                        0.5,
                        0.15947639728122293
                    ],
                    [
                        0.5,
                        0.1687696544722593
                    ],
                    [
                        0.5,
                        0.1782478218127873
                    ],
                    [
                        0.5,
                        0.1879041943356475
                    ],
                    [
                        0.5,
                        0.19773207620651917
                    ],
                    [
                        0.5,
                        0.20772478116248308
                    ],
                    [
                        0.5,
                        0.2178756329746824
                    ],
                    [
                        0.5,
                        0.22817796593656356
                    ],
                    [
                        0.5,
                        0.23862512537935596
                    ],
                    [
                        0.5,
                        0.2492104682165648
                    ],
                    [
                        0.5,
                        0.2599273635193959
                    ],
                    [
                        0.5,
                        0.27076919312520803
                    ],
                    [
                        0.5,
                        0.28172935228128665
                    ],
                    [
                        0.5,
                        0.2928012503263891
                    ],
                    [
                        0.5,
                        0.3039783114127925
                    ],
                    [
                        0.5,
                        0.3152539752717708
                    ],
                    [
                        0.5,
                        0.3266216980257364
                    ],
                    [
                        0.5,
                        0.3380749530505481
                    ],
                    [
                        0.5,
                        0.3496072318918468
                    ],
                    [
                        0.5,
                        0.3612120452396341
                    ],
                    [
                        0.5,
                        0.3728829239656998
                    ],
                    [
                        0.5,
                        0.38461342022899186
                    ],
                    [
                        0.5,
                        0.39639710865447736
                    ],
                    [
                        0.5,
                        0.40822758759162814
                    ],
                    [
                        0.5,
                        0.4200984804592664
                    ],
                    [
                        0.5,
                        0.43200343718418094
                    ],
                    [
                        0.5,
                        0.4439361357417103
                    ],
                    [
                        0.5,
                        0.45589028380730284
                    ],
                    [
                        0.5,
                        0.46785962052903635
                    ],
                    [
                        0.5,
                        0.47983791843211404
                    ],
                    [
                        0.5,
                        0.49181898546752434
                    ],
                    [
                        0.5,
                        0.5037966672183947
                    ],
                    [
                        0.5,
                        0.515764849278982
                    ],
                    [
                        0.5,
                        0.5277174598229435
                    ],
                    [
                        0.5,
                        0.5396484723793151
                    ],
                    [
                        0.5,
                        0.5515519088367132
                    ],
                    [
                        0.5,
                        0.5634218426985672
                    ],
                    [
                        0.5,
                        0.5752524026147705
                    ],
                    [
                        0.5,
                        0.5870377762180514
                    ],
                    [
                        0.5,
                        0.5987722142966075
                    ],
                    [
                        0.5,
                        0.6104500353381788
                    ],
                    [
                        0.5,
                        0.6220656304848877
                    ],
                    [
                        0.5,
                        0.6336134689427135
                    ],
                    [
                        0.5,
                        0.645088103894665
                    ],
                    [
                        0.5,
                        0.6564841789724972
                    ],
                    [
                        0.5,
                        0.6677964353483133
                    ],
                    [
                        0.5,
                        0.6790197195146347
                    ],
                    [
                        0.5,
                        0.6901489918296668
                    ],
                    [
                        0.5,
                        0.7011793359135202
                    ],
                    [
                        0.5,
                        0.7121059689912189
                    ],
                    [
                        0.5,
                        0.7229242532895092
                    ],
                    [
                        0.5,
                        0.7336297086067511
                    ],
                    [
                        0.5,
                        0.7442180261887312
                    ],
                    [
                        0.5,
                        0.7546850840579015
                    ],
                    [
                        0.5,
                        0.765026963959433
                    ],
                    [
                        0.5,
                        0.7752399701043348
                    ],
                    [
                        0.5,
                        0.7853206499075753
                    ],
                    [
                        0.5,
                        0.7952658169371813
                    ],
                    [
                        0.5,
                        0.8050725763081524
                    ],
                    [
                        0.5,
                        0.8147383527716978
                    ],
                    [
                        0.5,
                        0.8242609217646377
                    ],
                    [
                        0.5,
                        0.8336384436938518
                    ],
                    [
                        0.5,
                        0.8428695017340678
                    ],
                    [
                        0.5,
                        0.8519531434107458
                    ],
                    [
                        0.5,
                        0.860888926219085
                    ],
                    [
                        0.5,
                        0.8696769674897794
                    ],
                    [
                        0.5,
                        0.8783179986453502
                    ],
                    [
                        0.5,
                        0.8868134238895358
                    ],
                    [
                        0.5,
                        0.8951653832268376
                    ],
                    [
                        0.5,
                        0.9033768195096546
                    ],
                    [
                        0.5,
                        0.9064937526847244
                    ],
                    [
                        0.5,
                        0.9096713223553327
                    ],
                    [
                        0.5,
                        0.9129104455884189
                    ],
                    [
                        0.5,
                        0.9162116923354453
                    ],
                    [
                        0.5,
                        0.9195753188547182
                    ],
                    [
                        0.5,
                        0.9230012986331675
                    ],
                    [
                        0.5,
                        0.9264893507617468
                    ],
                    [
                        0.5,
                        0.9300389658097539
                    ],
                    [
                        0.5,
                        0.9336494293036898
                    ],
                    [
                        0.5,
                        0.9373198429533293
                    ],
                    [
                        0.5,
                        0.9410491437876838
                    ],
                    [
                        0.5,
                        0.944836121371305
                    ],
                    [
                        0.5,
                        0.9486794332709597
                    ],
                    [
                        0.5,
                        0.9525776189367295
                    ],
                    [
                        0.5,
                        0.9565291121523483
                    ],
                    [
                        0.5,
                        0.9605322521984521
                    ],
                    [
                        0.5,
                        0.964585293860533
                    ],
                    [
                        0.5,
                        0.9686864164013533
                    ],
                    [
                        0.5,
                        0.972833731605967
                    ],
                    [
                        0.5,
                        0.9770252909964879
                    ],
                    [
                        0.5,
                        0.9812590923035266
                    ],
                    [
                        0.5,
                        0.9855330852719227
                    ],
                    [
                        0.5,
                        0.9898451768698939
                    ],
                    [
                        0.5,
                        0.9941932359631611
                    ],
                    [
                        0.5,
                        0.9985750975087815
                    ],
                    [
                        0.5,
                        0.999
                    ],
                    [
                        0.5,
                        0.999
                    ],
                    [
                        0.5,
                        0.999
                    ],
                    [
                        0.5,
                        0.999
                    ],
                    [
                        0.5,
                        0.999
                    ],
                    [
                        0.5,
                        0.9985750975087815
                    ],
                    [
                        0.5,
                        0.9941932359631611
                    ],
                    [
                        0.5,
                        0.9898451768698939
                    ],
                    [
                        0.5,
                        0.9855330852719227
                    ],
                    [
                        0.5,
                        0.9812590923035266
                    ],
                    [
                        0.5,
                        0.9770252909964879
                    ],
                    [
                        0.5,
                        0.972833731605967
                    ],
                    [
                        0.5,
                        0.9686864164013533
                    ],
                    [
                        0.5,
                        0.964585293860533
                    ],
                    [
                        0.5,
                        0.9605322521984521
                    ],
                    [
                        0.5,
                        0.9565291121523483
                    ],
                    [
                        0.5,
                        0.9525776189367295
                    ],
                    [
                        0.5,
                        0.9486794332709597
                    ],
                    [
                        0.5,
                        0.944836121371305
                    ],
                    [
                        0.5,
                        0.9410491437876838
                    ],
                    [
                        0.5,
                        0.9373198429533293
                    ],
                    [
                        0.5,
                        0.9336494293036898
                    ],
                    [
                        0.5,
                        0.9300389658097539
                    ],
                    [
                        0.5,
                        0.9264893507617468
                    ],
                    [
                        0.5,
                        0.9230012986331675
                    ],
                    [
                        0.5,
                        0.9195753188547182
                    ],
                    [
                        0.5,
                        0.9162116923354453
                    ],
                    [
                        0.5,
                        0.9129104455884189
                    ],
                    [
                        0.5,
                        0.9096713223553327
                    ],
                    [
                        0.5,
                        0.9064937526847244
                    ],
                    [
                        0.5,
                        0.9033768195096546
                    ],
                    [
                        0.5,
                        0.8951653832268376
                    ],
                    [
                        0.5,
                        0.8868134238895358
                    ],
                    [
                        0.5,
                        0.8783179986453502
                    ],
                    [
                        0.5,
                        0.8696769674897794
                    ],
                    [
                        0.5,
                        0.860888926219085
                    ],
                    [
                        0.5,
                        0.8519531434107458
                    ],
                    [
                        0.5,
                        0.8428695017340678
                    ],
                    [
                        0.5,
                        0.8336384436938518
                    ],
                    [
                        0.5,
                        0.8242609217646377
                    ],
                    [
                        0.5,
                        0.8147383527716978
                    ],
                    [
                        0.5,
                        0.8050725763081524
                    ],
                    [
                        0.5,
                        0.7952658169371813
                    ],
                    [
                        0.5,
                        0.7853206499075753
                    ],
                    [
                        0.5,
                        0.7752399701043348
                    ],
                    [
                        0.5,
                        0.765026963959433
                    ],
                    [
                        0.5,
                        0.7546850840579015
                    ],
                    [
                        0.5,
                        0.7442180261887312
                    ],
                    [
                        0.5,
                        0.7336297086067511
                    ],
                    [
                        0.5,
                        0.7229242532895092
                    ],
                    [
                        0.5,
                        0.7121059689912189
                    ],
                    [
                        0.5,
                        0.7011793359135202
                    ],
                    [
                        0.5,
                        0.6901489918296668
                    ],
                    [
                        0.5,
                        0.6790197195146347
                    ],
                    [
                        0.5,
                        0.6677964353483133
                    ],
                    [
                        0.5,
                        0.6564841789724972
                    ],
                    [
                        0.5,
                        0.645088103894665
                    ],
                    [
                        0.5,
                        0.6336134689427135
                    ],
                    [
                        0.5,
                        0.6220656304848877
                    ],
                    [
                        0.5,
                        0.6104500353381788
                    ],
                    [
                        0.5,
                        0.5987722142966075
                    ],
                    [
                        0.5,
                        0.5870377762180514
                    ],
                    [
                        0.5,
                        0.5752524026147705
                    ],
                    [
                        0.5,
                        0.5634218426985672
                    ],
                    [
                        0.5,
                        0.5515519088367132
                    ],
                    [
                        0.5,
                        0.5396484723793151
                    ],
                    [
                        0.5,
                        0.5277174598229435
                    ],
                    [
                        0.5,
                        0.515764849278982
                    ],
                    [
                        0.5,
                        0.5037966672183947
                    ],
                    [
                        0.5,
                        0.49181898546752434
                    ],
                    [
                        0.5,
                        0.47983791843211404
                    ],
                    [
                        0.5,
                        0.46785962052903635
                    ],
                    [
                        0.5,
                        0.45589028380730284
                    ],
                    [
                        0.5,
                        0.4439361357417103
                    ],
                    [
                        0.5,
                        0.43200343718418094
                    ],
                    [
                        0.5,
                        0.4200984804592664
                    ],
                    [
                        0.5,
                        0.40822758759162814
                    ],
                    [
                        0.5,
                        0.39639710865447736
                    ],
                    [
                        0.5,
                        0.38461342022899186
                    ],
                    [
                        0.5,
                        0.3728829239656998
                    ],
                    [
                        0.5,
                        0.3612120452396341
                    ],
                    [
                        0.5,
                        0.3496072318918468
                    ],
                    [
                        0.5,
                        0.3380749530505481
                    ],
                    [
                        0.5,
                        0.3266216980257364
                    ],
                    [
                        0.5,
                        0.3152539752717708
                    ],
                    [
                        0.5,
                        0.3039783114127925
                    ],
                    [
                        0.5,
                        0.2928012503263891
                    ],
                    [
                        0.5,
                        0.28172935228128665
                    ],
                    [
                        0.5,
                        0.27076919312520803
                    ],
                    [
                        0.5,
                        0.2599273635193959
                    ],
                    [
                        0.5,
                        0.2492104682165648
                    ],
                    [
                        0.5,
                        0.23862512537935596
                    ],
                    [
                        0.5,
                        0.22817796593656356
                    ],
                    [
                        0.5,
                        0.2178756329746824
                    ],
                    [
                        0.5,
                        0.20772478116248308
                    ],
                    [
                        0.5,
                        0.19773207620651917
                    ],
                    [
                        0.5,
                        0.1879041943356475
                    ],
                    [
                        0.5,
                        0.1782478218127873
                    ],
                    [
                        0.5,
                        0.1687696544722593
                    ],
                    [
                        0.5,
                        0.15947639728122293
                    ],
                    [
                        0.5,
                        0.15037476392379007
                    ],
                    [
                        0.5,
                        0.1414714764065361
                    ],
                    [
                        0.5,
                        0.1327732646842002
                    ],
                    [
                        0.5,
                        0.12428686630447149
                    ],
                    [
                        0.5,
                        0.11601902607083309
                    ],
                    [
                        0.5,
                        0.10797649572249295
                    ],
                    [
                        0.5,
                        0.10016603363053117
                    ],
                    [
                        0.5,
                        0.09259440450941696
                    ],
                    [
                        0.5,
                        0.08526837914313477
                    ],
                    [
                        0.5,
                        0.07819473412519524
                    ],
                    [
                        0.5,
                        0.07138025161185481
                    ],
                    [
                        0.5,
                        0.06483171908793071
                    ],
                    [
                        0.5,
                        0.05855592914460799
                    ],
                    [
                        0.5,
                        0.05255967926869578
                    ],
                    [
                        0.5,
                        0.046849771642823945
                    ],
                    [
                        0.5,
                        0.04143301295609244
                    ],
                    [
                        0.5,
                        0.036316214224721054
                    ],
                    [
                        0.5,
                        0.031506190622289765
                    ],
                    [
                        0.5,
                        0.0270097613191518
                    ],
                    [
                        0.5,
                        0.02283374933066863
                    ],
                    [
                        0.5,
                        0.01898498137390409
                    ],
                    [
                        0.5,
                        0.01547028773246068
                    ],
                    [
                        0.5,
                        0.012296502129140364
                    ],
                    [
                        0.5,
                        0.009470461606155561
                    ],
                    [
                        0.5,
                        0.00699900641261372
                    ],
                    [
                        0.5,
                        0.004888979899022282
                    ],
                    [
                        0.5,
                        0.0031472284185852777
                    ],
                    [
                        0.5,
                        0.0017806012350609845
                    ],
                    [
                        0.5,
                        0.001
                    ],
                    [
                        0.5,
                        0.001
                    ],
                    [
                        0.5,
                        0.001
                    ]
                ]
            }
        }
    },
    'label':{
        styleName:'注记样式',
        uiConfig:[
            {
                "name": "文字注记",
                "children": [
                    {
                        "name": "注记",
                        "children": [
                            [
                                {
                                    "name": "字体",
                                    "type": "text"
                                },
                                {
                                    "type": "select",
                                    "width": "20",
                                    "range": [
                                        {
                                            "label": "黑体",
                                            "vaule": "黑体"
                                        },
                                        {
                                            "label": "楷体",
                                            "vaule": "楷体"
                                        },
                                        {
                                            "label": "宋体",
                                            "vaule": "宋体"
                                        },
                                        {
                                            "label": "微软雅黑",
                                            "vaule": "微软雅黑"
                                        }
                                    ],
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "label-type"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "label-type"
                                        }
                                    ]
                                },
                                {
                                    "name": "字号",
                                    "type": "text"
                                },
                                {
                                    "type": "sliderNumber",
                                    "range": [
                                        0,
                                        50
                                    ],
                                    "step": 1,
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "label-size"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "label-size"
                                        }
                                    ]
                                }
                            ],
                            [
                                {
                                    "name": "间距",
                                    "type": "text"
                                },
                                {
                                    "type": "numberInput",
                                    "width": 20,
                                    "range": [
                                        0
                                    ],
                                    "step": 0.1,
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "label-spacing"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "label-spacing"
                                        }
                                    ]
                                },
                                {
                                    "name": "角度",
                                    "type": "text"
                                },
                                {
                                    "type": "sliderNumber",
                                    "range": [
                                        0,
                                        360
                                    ],
                                    "step": 1,
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "label-rotation"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "label-rotation"
                                        }
                                    ]
                                }
                            ],
                            [
                                {
                                    "name": "颜色",
                                    "type": "text"
                                },
                                {
                                    "type": "color",
                                    "width": 20,
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "label-color"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "label-color"
                                        }
                                    ]
                                },
                                {
                                    "name": "透明度",
                                    "type": "text"
                                },
                                {
                                    "type": "sliderNumber",
                                    "range": [
                                        0,
                                        1
                                    ],
                                    "step": 0.1,
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "label-opacity"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "label-opacity"
                                        }
                                    ]
                                }
                            ],
                            [
                                {
                                    "name": "衬色",
                                    "type": "text"
                                },
                                {
                                    "type": "color",
                                    "width": 20,
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "label-halo-color"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "label-halo-color"
                                        }
                                    ]
                                },
                                {
                                    "name": "衬宽",
                                    "type": "text"
                                },
                                {
                                    "type": "sliderNumber",
                                    "range": [
                                        0,
                                        50
                                    ],
                                    "step": 1,
                                    "defaultValue": {
                                        "indexs": [
                                            0
                                        ],
                                        "key": "label-halo-width"
                                    },
                                    "styleNodes": [
                                        {
                                            "indexs": [
                                                0
                                            ],
                                            "key": "label-halo-width"
                                        }
                                    ]
                                }
                            ]
                        ]
                    }
                ]
            }
        ],
        modelValue:{
            "0": {
                "layer-opacity": 1,
                "text": "文本",
                "label-color": "red",
                "label-opacity": 1,
                "label-spacing": 0,
                "label-size": 16,
                "label-type": "黑体",
                "label-anchor": "center",
                "label-halo-color": "white",
                "label-halo-width": 0,
                "label-rotation": 0,
                "label-offset": [
                    0,
                    0
                ],
                "scale": 1,
                "enable-rotation": true
            }
        }
    },
}