export default [
    {
      label: "点标号样式",
      value: "point",
      styles: [
        {
          label: "颜色",
          key: "color",
          type: "colorInput",
        },
        {
          label: "大小",
          key: "scale",
          type: "numberInput",
        },
        {
          label: "透明度",
          key: "opacity",
          type: "numberInput",
        },
      ],
    },
    {
      label: "线标号样式",
      value: "line",
      styles: [
        {
          label: "线宽",
          key: "line-width",
          type: "numberInput",
        },
        {
          label: "线型",
          key: "line-dasharray",
          type: "select",
          selectList: [
            {
              label: "实线",
              value: [1, 0],
            },
            {
              label: "短划线",
              value: [2, 1],
            },
            {
              label: "方点线",
              value: [1, 2],
            },
            {
              label: "点划线",
              value: [4, 2, 1, 2],
            },
            {
              label: "双点线",
              value: [4, 2, 1, 2, 1, 2],
            },
            {
              label: "常规虚线1",
              value: [6, 2],
            },
            {
              label: "常规虚线2",
              value: [6, 2, 3, 2, 3, 2],
            },
            {
              label: "常规虚线3",
              value: [6, 2, 3, 2, 3, 2, 3, 2],
            },
          ],
        },
        {
          label: "颜色",
          key: "line-color",
          type: "colorInput",
        },
        {
          label: "透明度",
          key: "line-opacity",
          type: "numberInput",
        },
      ],
    },
    {
      label: "面标号样式",
      value: "fill",
      styles: [
        {
          label: "线型",
          key: "line-dasharray",
          type: "select",
          selectList: [
            {
              label: "实线",
              value: [1, 0],
            },
            {
              label: "短划线",
              value: [2, 1],
            },
            {
              label: "方点线",
              value: [1, 2],
            },
            {
              label: "点划线",
              value: [4, 2, 1, 2],
            },
            {
              label: "双点线",
              value: [4, 2, 1, 2, 1, 2],
            },
            {
              label: "常规虚线1",
              value: [6, 2],
            },
            {
              label: "常规虚线2",
              value: [6, 2, 3, 2, 3, 2],
            },
            {
              label: "常规虚线3",
              value: [6, 2, 3, 2, 3, 2, 3, 2],
            },
          ],
        },
        {
          label: "边线颜色",
          key: "line-color",
          type: "colorInput",
        },
        {
          label: "边线透明度",
          key: "line-opacity",
          type: "numberInput",
        },

        {
          label: "填充颜色",
          key: "fill-color",
          type: "colorInput",
        },
        {
          label: "填充明度",
          key: "fill-opacity",
          type: "numberInput",
        },
      ],
    },
    {
      label: "箭头标号样式",
      value: "arrow",
      styles: [
        {
          label: "线宽",
          key: "line-width",
          type: "numberInput",
        },
        {
          label: "线型",
          key: "line-dasharray",
          type: "select",
          selectList: [
            {
              label: "实线",
              value: [1, 0],
            },
            {
              label: "短划线",
              value: [2, 1],
            },
            {
              label: "方点线",
              value: [1, 2],
            },
            {
              label: "点划线",
              value: [4, 2, 1, 2],
            },
            {
              label: "双点线",
              value: [4, 2, 1, 2, 1, 2],
            },
            {
              label: "常规虚线1",
              value: [6, 2],
            },
            {
              label: "常规虚线2",
              value: [6, 2, 3, 2, 3, 2],
            },
            {
              label: "常规虚线3",
              value: [6, 2, 3, 2, 3, 2, 3, 2],
            },
          ],
        },
        {
          label: "边线颜色",
          key: "line-color",
          type: "colorInput",
        },
        {
          label: "边线透明度",
          key: "line-opacity",
          type: "numberInput",
        },
        {
          label: "填充颜色",
          key: "fill-color",
          type: "colorInput",
        },
        {
          label: "填充明度",
          key: "fill-opacity",
          type: "numberInput",
        },
      ],
    },
    {
      label: "注记样式",
      value: "label",
      styles: [
        {
          label: "颜色",
          key: "label-color",
          type: "colorInput",
        },
        {
          label: "大小",
          key: "label-size",
          type: "numberInput",
        },
        {
          label: "底衬",
          key: "label-halo-color",
          type: "colorInput",
        },
      ],
    },
]