# 规范

1、按正常业务流程使用下来没有报错

2、在应用层引入时应尽量简洁，自定义入参+自定义监听函数<=3（http\baseUrl等相同性质的入参除外）

3、为保证可读性和详细的组件化，vue文件不能超过1000行

4、禁止直接获取dom元素，可以通过ref获取（vue文件）

5、组件新增依赖时不得直接新增，需要与组件负责人讨论后添加

6、前端界面还原度最低达到90%

7、使用z-index时禁止9999999类似这种想把自己放在最上面

8、勤提交，不允许一次提交大量文件

9、提交时须写清提交内容、禁止无意义的提交内容

以上为产品组件开发的最低要求、达不到直接返工

适用范围2024.1.2后新开发的功能

# 安装

```
npm run lib
```

打包后会在根目录生成lib文件夹

将lib和package.json复制到主项目node_modules/tsbhplugin重启项目即可

# 基础组件

## 粗体开关tsbhBoldSwitch

示例

```javascript
<template>
  <tsbhBoldSwitch class="tsbhBoldSwitch"
                  v-model="indexTextIsBold"
                  @change="indexTextIsBoldChangeEvent" />
</template>

<script>
export default {
  data () {
    return {
      // 是否启用文字加粗开关
      indexTextIsBold: true,
    }
  },
  methods: {
    // 点击事件
    indexTextIsBoldChangeEvent () {
      console.log('点击启用或禁止');
    }
  }
}
</script>

<style lang="scss" scoped>
.tsbhBoldSwitch {
  // 组件宽度为100%，使用时可根据情况设置
  width: 30px;
}
</style>
```

属性

| 参数    | 说明   | 类型    | 可选值     | 默认值 |
| ------- | ------ | ------- | ---------- | ------ |
| v-model | 绑定值 | boolean | true/false |        |

事件

| 事件名称 | 说明       | 回调参数 |
| -------- | ---------- | -------- |
| change   | 改变时触发 | 当前值   |


## 复选框tsbhCheckbox

示例

```javascript
<template>
  <tsbhCheckbox label="单选框"
                v-model="uniformStyle"
                @change="isSyncChange" />
</template>

<script>
export default {
  data () {
    return {
      // 是否勾选
      uniformStyle: true,
    }
  },
  methods: {
    // 点击事件
    isSyncChange () {
      console.log('点击勾选或取消');
    }
  }
}
</script>
```

属性

| 参数    | 说明   | 类型    | 可选值     | 默认值 |
| ------- | ------ | ------- | ---------- | ------ |
| v-model | 绑定值 | boolean | true/false |        |
| label   | 标签   | string  |            |        |

事件

| 事件名称 | 说明       | 回调参数 |
| -------- | ---------- | -------- |
| change   | 改变时触发 | 当前值   |

## 颜色选择器tsbhColorPicker

示例

```javascript
<template>
  <tsbhColorPicker class="tsbhColorPicker"
                   v-model="currentColor"
                   @change="currentColorChange"
                   color-format="rgb" />
</template>

<script>
export default {
  data () {
    return {
      // 颜色默认值
      currentColor: 'rgb(178, 47, 201)',
    }
  },
  methods: {
    // 颜色改变事件
    currentColorChange (val) {
      console.log(val);
    }
  }
}
</script>

<style lang="scss" scoped>
.tsbhColorPicker {
  height: 300px;
  width: 300px;
}
</style>
```

属性

| 参数    | 说明   | 类型    | 可选值     | 默认值 |
| ------- | ------ | ------- | ---------- | ------ |
| v-model | 绑定值 | boolean | true/false |        |
| colorFormat  | 标签   | string  |            |        |

事件

| 事件名称 | 说明       | 回调参数 |
| -------- | ---------- | -------- |
| change   | 改变时触发 | 当前颜色string |
## 斜体开关tsbhItalicsSwitch

示例

```javascript
<template>
  <tsbhItalicsSwitch class="tsbhItalicsSwitch"
                     v-model="indexTextIsItalics"
                     @change="indexTextIsItalicsChangeEvent" />
</template>

<script>
export default {
  data () {
    return {
      // 是否启用文字斜体开关
      indexTextIsItalics: true,
    }
  },
  methods: {
    // 点击事件
    indexTextIsItalicsChangeEvent (val) {
      console.log(val);
    }
  }
}
</script>

<style lang="scss" scoped>
.tsbhItalicsSwitch {
  width: 30px;
}
</style>
```

属性

| 参数    | 说明   | 类型    | 可选值 | 默认值 |
| ------- | ------ | ------- | ------ | ------ |
| v-model | 绑定值 | boolean |        |        |

事件

| 事件名称 | 说明       | 回调参数 |
| -------- | ---------- | -------- |
| change   | 改变时触发 | 当前值   |

## 数字输入框tsbhNumberInput

示例

```javascript
<template>
  <tsbhNumberInput class="tsbhNumberInput"
                   v-model="colorTransparent"
                   :unit="unit"
                   :minNum="minNum"
                   :maxNum="maxNum"
                   :label='label'
                   :disabled="disabled"
                   @input="outTextWidthInputEvent"
                   @change="outTextWidthChangeEvent" />
</template>

<script>
export default {
  data () {
    return {
      // 输入框默认数值
      colorTransparent: 50,
      // 输入框单位
      unit: '%',
      // 输入框最小值
      minNum: 0,
      // 输入框最大值
      maxNum: 100,
      // 输入框文本值
      label: "数字输入框",
      // 输入框是否禁用
      disabled: false,
    }
  },
  methods: {
    // 输入框点击事件
    outTextWidthChangeEvent (val) {
      console.log(val);
    },
    // 输入框输入事件
    outTextWidthInputEvent (val) {
      console.log(val);
    }
  }
}
</script>

<style lang="scss" scoped>
.tsbhNumberInput {
  width: 280px;
}
</style>
```

属性

| 参数    | 说明   | 类型    | 可选值     | 默认值 |
| ------- | ------ | ------- | ---------- | ------ |
| v-model | 绑定值 | number |  |        |
| maxNum | 最大值 | number |            | 100 |
| minNum | 最小值 | number |            | 0 |
| label | 标签 | string |            |        |
| unit | 单位 | string |            |        |
| disabled | 禁用 | boolean |            | false |

事件

| 事件名称 | 说明       | 回调参数 |
| -------- | ---------- | -------- |
| change   | 改变时触发 | number   |
| input    | 输入时触发 | number   |


## 单选框tsbhRadio

示例

```javascript
<template>
  <div>
    <tsbhRadio v-model="classification"
               :disable="disable"
               label="备选项"
               radioKey="1"
               @change="RadioEventChange" />
    <tsbhRadio v-model="classification"
               :disable="disable"
               label="备选项"
               radioKey="2"
               @change="RadioEventChange" />
  </div>
</template>

<script>
export default {
  data () {
    return {
      // 单选框默认值
      classification: "1",
      // 单选框是否禁用
      disable: false,
    }
  },
  methods: {
    // 单选框点击事件
    RadioEventChange (val) {
      console.log(val);
    },
  }
}
</script>
```

属性

| 参数    | 说明   | 类型    | 可选值     | 默认值 |
| ------- | ------ | ------- | ---------- | ------ |
| v-model | 绑定值 | number |  |        |
| label | 标签 | string |            |        |
| radioKey | 当value等于此值时选中 | string |            |        |
| disabled | 禁用 | boolean |            | false |

事件

| 事件名称 | 说明       | 回调参数 |
| -------- | ---------- | -------- |
| change   | 改变时触发 | 当前值radioKey |

## 下拉选择tsbhSelect

示例

```javascript
<template>
  <tsbhSelect class="tsbhSelect"
              v-model="selectLabel"
              type="minZoom"
              selectSize='mini'
              label="选择器"
              :disabled="disable"
              :showLabel="showLabel"
			        :selectList="selectList"
              @change="selectEventChange" />
</template>

<script>
export default {
  data () {
    return {
      // 下拉选择框默认值
      selectLabel: "请选择",
      // 下拉选择框是否禁用
      disable: false,
      // 下拉选择框内固定显示的文本
      showLabel: "固定显示文本",
      selectList:[
          { label:'标题1' },
          { label:'标题2' },
      ]
    }
  },
  methods: {
    // 下拉选择框更改事件
    selectEventChange (val) {
      console.log(val);
    },
  }
}
</script>

<style lang="scss" scoped>
.tsbhSelect {
  width: 280px;
}
</style>
```

属性

| 参数    | 说明   | 类型    | 可选值     | 默认值 |
| ------- | ------ | ------- | ---------- | ------ |
| v-model | 绑定值 | string |  |        |
| label | 标签 | string |            |        |
| type | 下拉列表类型 | string |  |        |
| showLabel | 固定显示在框内的文本 | string |            |        |
| selectSize | 下拉选择的尺寸 | string | mini |        |
| disabled | 禁用 | boolean |            | false |

type的可选值：

```javascript
      case 'strokeWidth'://描边宽度
      case 'fontSize'://字号
      case 'maxZoom'://最大可见层级
      case 'minZoom'://最小可见层级
      case 'textDirection'://文字方向
      case 'alignment'://居中
      case 'isMirrorFlip'://是否镜像
      case 'country'://国别选择器
      case 'lineType'://线型
      case 'lineStyle'://线段
      case 'lineBeforeArrow'://线段头部箭头
      case 'lineAfterArrow'://线段尾部箭头
      case 'lineArrowSize'://线段箭头大小
      case 'serifType'://衬线类型
      case 'fontType'://字体
      case 'outTextPosition'://注记文字方向
      case 'labelLibrary'://标号库
```

事件

| 事件名称 | 说明       | 回调参数 |
| -------- | ---------- | -------- |
| change   | 改变时触发 | 当前值   |

## 滑块tsbhSlider

示例

```javascript
<template>
  <tsbhSlider class="tsbhSlider"
              label="滑块"
              v-model="colorTransparent"
              :disabled="disable"
              :minNum="minNum"
              :maxNum="maxNum"
              @change="sliderChangeEvent"
              @sliderChange="sliderChange" />
</template>

<script>
export default {
  data () {
    return {
      // 滑块默认值
      colorTransparent: 10,
      // 滑块最小值
      minNum: 0,
      // 滑块最大值
      maxNum: 100,
      // 滑块是否禁用
      disable: false,
    }
  },
  methods: {
    // 滑块更改事件
    sliderChangeEvent (val) {
      console.log(val);
    },
    sliderChange () {
      console.log('滑块位置更改');
    }
  }
}
</script>

<style lang="scss" scoped>
.tsbhSlider {
  width: 280px;
}
</style>
```

属性

| 参数     | 说明   | 类型    | 可选值 | 默认值 |
| -------- | ------ | ------- | ------ | ------ |
| v-model  | 绑定值 | number  |        |        |
| label    | 标签   | string  |        |        |
| maxNum   | 最大值 | number  |        | 100    |
| minNum   | 最小值 | number  |        | 0      |
| disabled | 禁用   | boolean |        | false  |

事件

| 事件名称     | 说明               | 回调参数 |
| ------------ | ------------------ | -------- |
| change       | 改变时触发         | 当前值   |
| sliderChange | 滑块位置改变时触发 | 当前值   |

## 文本域tsbhTextArea

示例

```javascript
<template>
  <tsbhTextArea class="tsbhTextArea"
                v-model="labelTextArea"
                @change="labelTextAreaChangeEvent" />
</template>

<script>
export default {
  data () {
    return {
      // 文本域默认值
      labelTextArea: "文本域内容",
    }
  },
  methods: {
    // 文本域更改事件
    labelTextAreaChangeEvent (val) {
      console.log(val);
    },
  }
}
</script>
```

属性

| 参数    | 说明   | 类型   | 可选值 | 默认值 |
| ------- | ------ | ------ | ------ | ------ |
| v-model | 绑定值 | string |        |        |

事件

| 事件名称     | 说明               | 回调参数 |
| ------------ | ------------------ | -------- |
| change       | 改变时触发         | 当前值   |

## 文本输入框tsbhTextInput

示例

```javascript
<template>
  <tsbhTextInput class="tsbhTextInput"
                 v-model="inputText"
                 :disabled="disabled"
                 :inputPlaceholder="inputPlaceholder"
                 @change="inputChangeEvent"
                 @textInputClear="inputClearEvent"
                 clearable></tsbhTextInput>
</template>

<script>
export default {
  data () {
    return {
      // 输入框默认值
      inputText: "输入框内容",
      // 输入框是否禁用
      disabled: false,
      // 输入框占位文本
      inputPlaceholder: "占位文本"
    }
  },
  methods: {
    // 输入框更改事件
    inputChangeEvent (val) {
      console.log(val);
    },
    // 输入框清空事件
    inputClearEvent () {
      console.log('输入框清空');
    },
  }
}
</script>

<style lang="scss" scoped>
.tsbhTextInput {
  width: 280px;
}
</style>
```

属性

| 参数             | 说明           | 类型    | 可选值 | 默认值 |
| ---------------- | -------------- | ------- | ------ | ------ |
| v-model          | 绑定值         | string  |        |        |
| disabled         | 禁用           | boolean |        | false  |
| inputPlaceholder | 输入框占位文本 | string  |        |        |
| clearable        | 是否可清空     | boolean |        | false  |

事件

| 事件名称     | 说明               | 回调参数 |
| ------------ | ------------------ | -------- |
| change       | 改变时触发         | 当前值   |
| textInputClear       | 文本框清空时触发 |    |


## 树tsbhTree

示例

```javascript
<template>
  <tsbhTree v-model="treeListSystem"
            :childKey="childKey"
            :selectNodeIndex="selectNodeIndex"
            :treeConfig="treeConfig"
            @change="change"
            @selectNodeChange="selectNodeChange"
            @handleItemClick="handleItemClick"
            @itemContextmenu="itemContextmenu" />
</template>

<script>
export default {
  data () {
    return {
      // 树数据
      treeListSystem: [{
        name: '一级 1',
        children: [{
          name: '二级 1-1'
        }]
      }],
      // 子级字段名称
      childKey: 'children',
      // 选中数据的下标
      selectNodeIndex: [],
      // 树配置项
      treeConfig: [
        // 树配置项下标对应数据的层级
        { NationalFlag: true, checkbox: false }
      ],
    }
  },
  methods: {
    // 列表点击
    selectNodeChange (index, item) {
      // arguments（下标，选中对象）
      console.log('列表点击', item);
    },
    // 操作按钮点击回调
    handleItemClick (index, key, item) {
      // arguments（下标，按钮key，选中对象）
      console.log('操作按钮点击回调', item);
    },
    // 列表右击
    itemContextmenu (e, item, index) {
      // arguments（事件对象，选中对象，选中下标）
      console.log('列表右击', item);
    },
    change (val) {
      console.log('change', val);
    }
  }
}
</script>
```

属性

| 参数            | 说明                                             | 类型   | 可选值                             | 默认值    |
| --------------- | ------------------------------------------------ | ------ | ---------------------------------- | --------- |
| v-model         | 绑定值                                           | array  |                                    |           |
| childKey        | 读取子节点的key                                  | string |                                    | childNode |
| selectNodeIndex | 处于选中状态的下标                               | array  |                                    |           |
| treeConfig      | 树结构配置，可以对每一层进行配置，下标对应着层级 | array  | NationalFlag国旗，checkbox是否可选 |           |

事件

| 事件名称     | 说明               | 回调参数 |
| ------------ | ------------------ | -------- |
| change       | 改变时触发         | 当前值   |
| itemContextmenu | 树的右键事件 | 事件对象，选中对象，选中下标 |
| handleItemClick | 操作按钮点击回调 | 下标，按钮key，选中对象 |
| selectNodeChange | 选中节点改变，在单击节点时触发 | 下标，选中对象 |

## 下划线开关tsbhUnderlineSwitch

示例

```javascript
<template>
  <tsbhUnderlineSwitch class="tsbhUnderlineSwitch"
                       v-model="indexTextFontUnderline"
                       @change="indexTextFontUnderlineChangeEvent" />
</template>

<script>
export default {
  data () {
    return {
      // 是否启用文字下划线开关
      indexTextFontUnderline: false,
    }
  },
  methods: {
    // 点击事件
    indexTextFontUnderlineChangeEvent () {
      console.log('点击启用或禁止');
    }
  }
}
</script>

<style lang="scss" scoped>
.tsbhUnderlineSwitch {
  width: 30px;
}
</style>
```

属性

| 参数    | 说明   | 类型    | 可选值 | 默认值 |
| ------- | ------ | ------- | ------ | ------ |
| v-model | 绑定值 | boolean |        |        |

事件

| 事件名称 | 说明       | 回调参数 |
| -------- | ---------- | -------- |
| change   | 改变时触发 | 当前值   |

## 上传文件tsbhUploadInput

示例

```javascript
<template>
  <tsbhUploadInput @change="uploadInputChangeEvent" />
</template>

<script>
export default {
  methods: {
    // 改变时触发
    uploadInputChangeEvent (e) {
      console.log('改变时触发', e);
    }
  }
}
</script>

<style lang="scss" scoped>
.tsbhUploadInput {
  width: 280px;
}
</style>
```

事件

| 事件名称 | 说明       | 回调参数 |
| -------- | ---------- | -------- |
| change   | 改变时触发 | 文件对象   |

# 弹框

## 颜色编辑弹框tsbhColorEditPopup

示例

```javascript
<template>
  <tsbhColorEditPopup :latelyColorList="latelyColorList"
                      :customColorList="customColorList"
                      :defaultColor="defaultColor"
                      @confirmEvent="colorEditConfirmEvent"
                      @cancelEvent="colorEditCancelEvent" />
</template>

<script>
export default {
  data () {
    return {
      // 默认颜色
      defaultColor: '#f00030',
      // 最近使用的颜色列表
      latelyColorList: ['#feb908', '#00afff'],
      // 自定义颜色列表
      customColorList: ['#feb908', '#00afff'],
    }
  },
  methods: {
    // 确定按钮点击回调事件
    colorEditConfirmEvent (val) {
      console.log('确定', val);
    },
    // 取消按钮点击回调事件
    colorEditCancelEvent (val) {
      console.log('取消', val);
    }
  }
}
</script>
```

属性

| 参数            | 说明               | 类型   | 可选值 | 默认值  |
| --------------- | ------------------ | ------ | ------ | ------- |
| latelyColorList | 最近使用的颜色列表 | Array  |        |         |
| customColorList | 自定义颜色列表     | Array  |        |         |
| defaultColor    | 默认颜色           | String |        | #409EFF |

事件

| 事件名称     | 说明                 | 回调参数                                               |
| ------------ | -------------------- | ------------------------------------------------------ |
| confirmEvent | 确定按钮点击回调事件 | {currentColor:当前颜色,customColorList:自定义颜色列表} |
| cancelEvent  | 取消按钮点击回调事件 | {currentColor:当前颜色,customColorList:自定义颜色列表} |


## 主要武器装备列表弹框tsbhWeaponryListPopup

示例

```javascript
<template>
  <tsbhWeaponryListPopup :armsListData="armsListData"
                         :treeConfig="treeConfig"
                         :childKey="childKey"
                         :CountryTypeData="CountryTypeData"
                         @searchList="searchList"
                         @ArmsListEventListener="ArmsListEventListener" />
</template>

<script>
export default {
  data () {
    return {
      // 树数据
      armsListData: [
        {
          "children": [
            {
              "name": "分类1-2",
              "id": 12,
            }
          ],
          "name": "分类1",
          "id": 1,
          "isExpand": false
        }
      ],
      // 树配置项
      treeConfig: [
        // 树配置项下标对应数据的层级
        { NationalFlag: false, checkbox: true },
        { NationalFlag: false, checkbox: true },
      ],
      // 子级字段名称
      childKey: 'children',
      // 默认展开数据
      CountryTypeData: { country: "美国", type: "分类1-2" },
    }
  },
  methods: {
    // 操作监听函数
    ArmsListEventListener (val) {
      console.log('事件', val);
    },
    // 搜索事件
    searchList (val) {
      console.log('搜索事件', val);
    }
  }
}
</script>
```

属性

| 参数            | 说明                                                   | 类型   | 可选值 | 默认值 |
| --------------- | ------------------------------------------------------ | ------ | ------ | ------ |
| CountryTypeData | 默认展开数据（数据格式：{country:国家,type:武器类型}） | Object |        |        |
| armsListData    | 武器装备列表                                           | Array  |        |        |
| childKey        | 子级字段名称                                           | String |        |        |
| treeConfig      | 目录树配置                                             | Array  |        |        |

事件

| 事件名称              | 说明               | 回调参数                |
| --------------------- | ------------------ | ----------------------- |
| ArmsListEventListener | 组件大回调函数事件 | {type:事件类型，val:值} |
| searchList            | 搜索事件           | 搜索名称                |

## 文本输入弹框tsbhTextPopup

示例

```javascript
<template>
  <tsbhTextPopup :title="title"
                 :text="text"
                 :value="value"
                 @submitTypeName="submitTypeName"
                 @closeTypePopop="closeTypePopop"></tsbhTextPopup>
</template>

<script>
export default {
  data () {
    return {
      // 文本输入框名称
      text: '分类名称',
      // 弹窗标题
      title: '弹窗标题',
      // 文本输入框默认值
      value: ""
    }
  },
  methods: {
    // 确认事件
    submitTypeName (val) {
      console.log('确认', val);
    },
    // 取消事件
    closeTypePopop () {
      console.log('取消弹窗');
    }
  }
}
</script>
```

属性

| 参数  | 说明           | 类型   | 可选值 | 默认值 |
| ----- | -------------- | ------ | ------ | ------ |
| title | 弹窗标题       | String |        |        |
| text  | 文本输入框名称 | String |        |        |
| value | 文本输入框值   | String |        |        |

事件

| 事件名称       | 说明     | 回调参数 |
| -------------- | -------- | -------- |
| submitTypeName | 确认事件 | 输入框值 |
| closeTypePopop | 取消事件 |          |

## 保存临时标绘图弹框tsbhSavePlot

示例

```javascript
<template>
  <tsbhSavePlot :childKey="childKey"
                :temporaryPlotTreeData="temporaryPlotTreeData"
                @temporaryPlotEventListener="temporaryPlotEventListener"></tsbhSavePlot>
</template>

<script>
export default {
  data () {
    return {
      // 目录树数据
      temporaryPlotTreeData: [{
        name: '一级 1',
        children: [{
          name: '二级 1-1'
        }]
      }],
      // 子级字段名称
      childKey: "children"
    }
  },
  methods: {
    // 操作监听函数
    temporaryPlotEventListener (val) {
      console.log('事件', val);
    },
  }
}
</script>
```

属性

| 参数                  | 说明             | 类型   | 可选值 | 默认值 |
| --------------------- | ---------------- | ------ | ------ | ------ |
| temporaryPlotTreeData | 已有标绘库树数据 | Array  |        |        |
| childKey              | 子级字段名称     | String |        |        |

事件

| 事件名称                   | 说明               | 回调参数                |
| -------------------------- | ------------------ | ----------------------- |
| temporaryPlotEventListener | 组件大回调函数事件 | {type:事件类型，val:值} |

## 渐变编辑弹框tsbhEditGradientPopup

示例

```javascript
<template>
  <tsbhEditGradientPopup :defaultColor="defaultGradientColor"
                         @confirmEvent="confirmEvent"
                         @cancelEvent="cancelEvent" />
</template>

<script>
export default {
  data () {
    return {
      defaultGradientColor: [
        { color: 'rgb(0,0,0)', position: 0, transparent: 100 },
        { color: 'rgb(255,0,0)', position: 25, transparent: 100 }
      ],
    }
  },
  methods: {
    // 确认事件
    confirmEvent (val) {
      console.log('事件', val);
    },
    // 取消事件
    cancelEvent (val) {
      console.log('事件', val);
    },
  }
}
</script>
```

属性

| 参数         | 说明       | 类型  | 可选值 | 默认值 |
| ------------ | ---------- | ----- | ------ | ------ |
| defaultColor | 默认渐变色 | Array |        |        |

事件

| 事件名称                      | 说明                 | 回调参数 |
| ----------------------------- | -------------------- | -------- |
| gradientColorEditConfirmEvent | 确定按钮点击回调事件 | 当前颜色 |
| gradientColorEditCancelEvent  | 取消按钮点击回调事件 |          |


## 标号管理弹框tsbhLabelManagement

示例

```javascript
<template>
  <tsbhLabelManagement class="tsbhLabelManagement"
                       :labelLibraryDataUser="labelLibraryDataUser"
                       :labelLibraryDataSystem="labelLibraryDataSystem"
                       :treeListSelectIdUser="treeListSelectIdUser"
                       :treeListSelectIdSystem="treeListSelectIdSystem"
                       :labelListUser="labelListUser"
                       :labelListSystem="labelListSystem"
                       :userChildKey="userChildKey"
                       :systemChildKey="systemChildKey"
                       @closeTsbhLabelManagement="closeTsbhLabelManagement"
                       @labelManagementEventListener="labelManagementEventListener"></tsbhLabelManagement>
</template>

<script>
export default {
  data () {
    return {
      // 用户工作库树数据
      labelLibraryDataUser: [{
        name: '一级 1',
        children: [{
          name: '二级 1-1'
        }]
      }],
      // 系统工作库树数据
      labelLibraryDataSystem: [{
        name: '一级 1',
        children: [{
          name: '二级 1-1'
        }]
      }],
      // 用户工作库树下默认选中ID
      treeListSelectIdUser: 10,
      // 系统工作库树下默认选中ID
      treeListSelectIdSystem: 50,
      // 用户工作库标号集
      labelListUser: [{
        "id": 10,
        "name": "名称1",
        "htFactor": 1,
        "html": "<svg></svg>",
      }],
      // 系统工作库标号集
      labelListSystem: [{
        "id": 21,
        "name": "名称12",
        "htFactor": 1,
        "html": "<svg></svg>",
      }],
      // 用户工作库子级字段名称
      userChildKey: "children",
      // 系统工作库子级字段名称
      systemChildKey: "children"
    }
  },
  methods: {
    // 操作监听函数
    labelManagementEventListener (val) {
      console.log('事件', val);
    },
    // 关闭事件
    closeTsbhLabelManagement () {
      console.log('关闭');
    },
  }
}
</script>
```

属性

| 参数                   | 说明                     | 类型   | 可选值 | 默认值 |
| ---------------------- | ------------------------ | ------ | ------ | ------ |
| labelLibraryDataUsery  | 用户工作库树数据         | Array  |        |        |
| labelLibraryDataSystem | 系统工作库树数据         | Array  |        |        |
| treeListSelectIdUser   | 用户工作库树下默认选中ID | String |        |        |
| treeListSelectIdSystem | 系统工作库树下默认选中ID | String |        |        |
| labelListUser          | 用户工作库标号集         | Array  |        |        |
| labelListSystem        | 系统工作库标号集         | Array  |        |        |

事件

| 事件名称                     | 说明               | 回调参数                |
| ---------------------------- | ------------------ | ----------------------- |
| labelManagementEventListener | 组件大回调函数事件 | {type:事件类型，val:值} |
| closeTsbhLabelManagement     | 关闭弹窗事件       |                         |

## 标号属性弹框tsbhLabelAttribute

示例

```javascript
<template>
  <tsbhLabelAttribute class="tsbhLabelAttribute"
                      ref="tsbhLabelAttribute"
                      :commonAttribute="commonAttribute"
                      :styleCommonAttribute="styleCommonAttribute"
                      :styleDefaultItemAttribute="styleDefaultItemAttribute"
                      @commonEventListener="commonEventListener"
                      @performanceParameterEventListener="performanceParameterEventListener"
                      @styleCommonEventListener="styleCommonEventListener" />
</template>

<script>
export default {
  data () {
    return {
      // 组件顶部公共属性
      commonAttribute: {
        name: '测试名称',
        country: '中国'
      },
      // 样式tab公共属性
      styleCommonAttribute: {
        isColorByCountry: true,
        controlList: ['边线', '填充', '文字', '注记'],
      },
      // 样式内容区域配置项
      styleDefaultItemAttribute: {
        styleTitleList: ['边线与填色', '文字注记', '标号控制'],
        lineAttribute: {//边线属性
          lineWidth: 1,//线宽
          lineType: '1',//线型
          lineStyle: '1',//线段
          lineBeforeArrow: '1',//头部箭头
          lineAfterArrow: '1',//尾部箭头
          lineArrowSize: '1',//箭头大小
          lineColorType: 'color',//颜色、渐变二选一
          lineColor: 'rgb(255,0,0)',
          lineGradienColor: 'rgb(255,0,0)',
          serifLineColor: 'rgb(255,0,0)',
          colorTransparent: 0,//颜色透明度
          isSerif: true,//是否衬线
          serifWidth: 1,//衬线宽度
          serifType: '内衬',//衬线类型
          lineSerifTypeSelectList: [],//衬线线型下拉列表
        },
        // 填充属性
        areaAttribute: {
          colorTransparent: 0,
          areaColorType: 'color',
          areaColor: 'rgb(255,0,0)',
          areaGradientColor: 'rgb(255,0,0)',
        },
        // 内部文字属性
        containerTextAttribute: {
          contentTextIndex: '索引1',
          indexTextContent: '',//索引文字内容
          indexFontType: '黑体',//索引文字字体
          indexFontSize: 15,
          indexTextIsBold: false,
          indexTextIsItalics: false,
          contentTextColor: 'rgb(255,0,0)',
          textIndexSelectList: [],
          fontTypeSelectList: []
        },
        // 注记属性
        labelTextAttribute: {
          outTextPosition: '下',
          outTextContent: '战斗机',
          outTextFontType: '黑体',
          outTextFontSize: 15,
          outTextFontIsBold: false,
          outTextFontIsItalics: false,
          outTextInterval: 0,
          outTextSpace: 0,
          outTextWidth: 100,
          outTextIsBackground: false,
          outTextBackgroundTransparent: 0,
          outTextIsStroke: false,
          outTextStrokeWidth: 3,
          outTextColor: 'rgb(255,0,0)',
          outTextBackgroundColor: 'rgb(255,0,0)',
          outTextStrokeColor: 'rgb(255,0,0)',
          textIndexSelectList: [],
          fontTypeSelectList: [],
          windthConfig: ['outTextInterval', 'outTextSpace', 'outTextWidth']
        },
        // 填充图片属性
        areaImageAttribute: {
          imageMirrorFlip: '无',
          imageTransparent: 0,
          isAutoSize: true,
          offsetX: 5,
          offsetY: 10,
          zoomX: 100,
          zoomY: 100,
          imageMirrorFlipSelectList: [],
        },
        // 线状标号内部文字属性
        lineContainerAttribute: {
          lineContentText: '',
          lineFontType: '黑体',//索引文字字体
          lineFontSize: 15,
          lineTextIsBold: false,
          lineTextIsItalics: false,
          textPositon: '线上',
          isStroke: false,
          lineStrokeWidth: 3,
          lineTextColor: 'rgb(255,0,0)',
          lineStrokeColor: 'rgb(255,0,0)',
          lineTextfontTypeSelectList: [],
          textPositonSelectList: [],
        },
        // 标注文字属性
        tagTextAttribute: {
          labelTextIndex: '索引1',
          labelTextdirection: '横排',
          labelTextArea: '123',
          indexFontType: '黑体',
          indexFontSize: 0,
          indexTextIsBold: '',
          indexTextIsItalics: '',
          indexTextFontUnderline: '',
          labelTextFontSpace: 0,
          labelTextFontWidth: 0,
          labelTextFontStroke: '',
          labelTextFontStrokeColor: 'rgb(255,0,0)',
          labelTextFontColor: 'rgb(255,0,0)',
          labelTextFontStrokeWidth: 0,
          labelTextRowSpace: 0,
          labelTextFlat: '居中',
          labelTextVertical: '居中',
          labelTextLeftSpace: 0,
          labelTextRightSpace: 0,
          labelTextTopSpace: 0,
          labelTextBottomSpace: 0,
          labelTextIndexSelectList: [],
          labelTextdirectionSelectList: [],
          labelTextFontTypeSelectList: [],
          labelTextFlatSelectList: [],
          labelTextVerticalSelectList: [],
        },
        // 多旗标号内部文字属性
        multiFlagContainerTextAttribute: {
          multiFlagFontType: '黑体',
          multiFlagTextSize: 0,
          multiFlagTextBold: '',
          multiFlagTextItalics: '',
          multiFlagTextColor: 'rgb(255,0,0)',
          multiFlagLabelTableData: [
            { type: '1', text: '2' },
            { type: '3', text: '4' },
            { type: '1', text: '1' }
          ],
          multiFlagFontTypeSelectList: []
        },
        // 目标标注文字属性
        targetTagTextAttribute: {
          indexFontType: '黑体',
          indexFontSize: 0,
          indexTextIsBold: '',
          indexTextIsItalics: '',
          indexTextFontUnderline: '',
          targetOutsideFontSpace: 0,
          targetOutsideFontWidth: 0,
          targetOutsideFontStroke: '',
          targetOutsideFontStrokeColor: '',
          targetOutsideFontStrokeWidth: 0,
          targetOutsideRowSpace: 0,
          targetOutsideFlat: '居中',
          targetOutsideVertical: '居中',
          targetOutsideLeftSpace: 0,
          targetOutsideRightSpace: 0,
          targetOutsideTopSpace: 0,
          targetOutsideBottomSpace: 0,
          targetOutsideFontColor: 'rgb(255,0,0)',
          targetOutsideLabelTableData: [
            { type: '1', text: '1', size: '1' },
            { type: '1', text: '3', size: '1' },
            { type: '1', text: '4', size: '1' },
          ],
          targetOutsideFontTypeSelectList: [],
          targetOutsideFlatSelectList: [],
          targetOutsideVerticalSelectList: []
        },
        // 搭配标号属性
        matchingLabelAttribute: {
          gradeList: [
            { label: '搭配点1' },
            { label: '搭配点2' },
            { label: '搭配点3' },
            { label: '搭配点4' }
          ],
          isGradeColor: false,
          isLineWidth: false,
          gradeColor: 'rgb(255,0,0)',
          lineWidth: 1
        },
        // 显示层级属性
        showZoomAttribute: {
          isZoom: true,
          minZoom: 0,
          maxZoom: 20
        },
        // 大小与旋转属性
        sizeRotateAttribute: {
          svgConfig,
          gradeWidth: 20,
          gradeHeight: 15,
          gradeRotate: 180,
          isWHProportion: true,//长宽比默认值
          WHProportion: [4, 3],
          isWHProportionDisabled: false,//是否禁用长宽比
        },
        // 偏移属性
        offsetAttribute: {
          isGradeOffset: false,
          gradeOffsetType: 'straightLine',
          isWidthGradient: true,
        },
      },
    }
  },
  methods: {
    // 关闭弹窗事件
    commonEventListener () {
      console.log('关闭');
    },
    // 性能参数面板监听函数
    performanceParameterEventListener (val) {
      console.log('性能参数事件', val);
    },
    // 样式面板监听函数
    styleCommonEventListener (val) {
      console.log('样式事件', val);
    },
  }
}
</script>

<style lang="scss" scoped>
.tsbhLabelAttribute {
  // 组件过长，且tab下长度不一致，建议设置最大高
  max-height: 1200px;
}
</style>
```

属性

| 参数                      | 说明               | 类型   | 可选值 | 默认值 |
| ------------------------- | ------------------ | ------ | ------ | ------ |
| commonAttribute           | 组件顶部公共属性   | Object |        |        |
| styleCommonAttribute      | 样式tab公共属性    | Object |        |        |
| styleDefaultItemAttribute | 样式内容区域配置项 | Object |        |        |

事件

| 事件名称                          | 说明                 | 回调参数 |
| --------------------------------- | -------------------- | -------- |
| commonEventListener               | 关闭弹窗事件         |          |
| performanceParameterEventListener | 性能参数面板监听函数 |          |
| styleCommonEventListener          | 样式面板监听函数     |          |

方法

| 方法名                          | 说明                 | 参数 |
| --------------------------------- | -------------------- | -------- |
| getStyleAttribute | 获取当前面板所有数值 |  |
| setStyleItemAttribute | 设置样式面板中的单个样式 | 类型,key,value |
| setCommonAttribute | 设置公共区域属性 | 类型,key,value |



## 图层组属性弹框tsbhLayerListAttribute

示例

```javascript
<template>
  <tsbhLayerListAttribute :defaultAttribute="defaultAttribute"
                          @layersAttributeEventListener="layersAttributeEventListener" />
</template>

<script>
export default {
  data () {
    return {
      defaultAttribute: {
        isShow: true,
        layerTransparency: 100,
        maxZoom: "无上限",
        minZoom: "无下限",
        isShowLabel: true,
        uniformStyle: true,
        layerAttributeFontSize: "五号",
        labelTextColor: "rgb(0,255,0)",
        layerAttributeStrokeWidth: "2",
        labelStrokeColor: "rgb(0,255,0)",
        isSync: true,
        labelMaxZoom: "无上限",
        labelMinZoom: "无下限",
        layerAttributeMaxzoomSelectList: [],
        layerAttributeMinzoomSelectList: [],
        layerAttributeFontSizeSelectList: [],
        strokeWidthSelectList: [],
        layerAttributeMaxzoomSelectList: [],
        layerAttributeMinzoomSelectList: [],
      }
    }
  },
  methods: {
    // 操作监听函数
    layersAttributeEventListener (val) {
      console.log('事件', val);
    },
  }
}
</script>
```

属性

| 参数             | 说明       | 类型 | 可选值 | 默认值 |
| ---------------- | ---------- | ---- | ------ | ------ |
| defaultAttribute | 默认属性值 |      |        |        |

事件

| 事件名称                     | 说明       | 回调参数                |
| ---------------------------- | ---------- | ----------------------- |
| layersAttributeEventListener | 总事件监听 | {type:事件类型，val:值} |


## 搭配标号弹框tsbhMatchingLabelEditPopup

示例

```javascript
<template>
  <tsbhMatchingLabelEditPopup :labelClass="labelClass"
                              :labelList="labelList"
                              :classConfig="classConfig"
                              :childKey="childKey"
                              @classChange="classChange"
                              @confirmEvent="confirmEvent"
                              @cancelEvent="cancelEvent" />
</template>

<script>
export default {
  data () {
    return {
      // 子级字段名称
      childKey: "children",
      // 树数据
      labelClass: [{
        name: '一级 1',
        children: [{
          name: '二级 1-1'
        }]
      }],
      // 配置项
      classConfig: [
        { NationalFlag: false, checkbox: false }
      ],
      // 标号集数据
      labelList: [{
        svg: "<svg></svg>"
      }],
    }
  },
  methods: {
    // 目录树列表监听函数
    classChange (val) {
      console.log('选中列表下标', val);
    },
    // 确认事件
    confirmEvent (val) {
      console.log('确认', val);
    },
    // 取消事件
    cancelEvent (val) {
      console.log('取消', val);
    },
  }
}
</script>
```

属性

| 参数        | 说明                                       | 类型  | 可选值 | 默认值 |
| ----------- | ------------------------------------------ | ----- | ------ | ------ |
| labelClass  | 标号类                                     | Array |        |        |
| classConfig | 类设置（具体查看tsbhTree的treeConfig参数） | Array |        |        |
| labelList   | 标号列表                                   | Array |        |        |

事件

| 事件名称     | 说明                 | 回调参数 |
| ------------ | -------------------- | -------- |
| confirmEvent | 确定按钮点击回调事件 |          |
| cancelEvent  | 取消按钮点击回调事件 |          |
| classChange  | 标号类               |          |


## 态势标绘弹框tsbhPlot

示例

```javascript
<template>
  <tsbhPlot ref="tsbhPlot"
            :plotTreeList="plotTreeList"
            :commonLabelData="commonLabelData"
            :searchLabelList="searchLabelList"
            :childKey="childKey"
            :standardLabelTreeData="standardLabelTreeData"
            :extendedLabelTreeData="extendedLabelTreeData"
            @plotCommonEventListener="plotCommonEventListener"
            @plotManageEventListener="plotManageEventListener"
            @openTsbhLabelManagement="openTsbhLabelManagement" />
</template>

<script>
export default {
  data () {
    return {
      // 子级字段名称
      childKey: "children",
      // 树数据
      plotTreeList: [{
        name: '一级 1',
        children: [{
          name: '二级 1-1'
        }]
      }],
      // 配置项
      classConfig: [
        { NationalFlag: false, checkbox: false }
      ],
      // 标号集数据
      labelList: [{
        svg: "<svg></svg>"
      }],
      commonLabelData: [{
        name: "12",
        html: "<svg></svg>",
      }],
      // 搜索标号数据
      searchLabelList: [{
        name: '名称',
        type: "类型"
      }],
      // 扩展标号
      extendedLabelTreeData: [{
        "name": '一级 1',
        "id": 1,
        "isExpand": false,
        "childPlot": [
          {
            "id": 2127,
            "name": "名称",
            "html": "<svg></svg>",
            "isExpand": false
          },
        ],
      }],
      // 标准标号
      standardLabelTreeData: [{
        name: '一级 1',
        "id": 3,
        "isExpand": false,
        "childPlot": [
          {
            "id": 2129,
            "name": "名称",
            "html": "<svg></svg>",
            "isExpand": false
          },
        ],
      }]
    }
  },
  methods: {
    // 标绘库监听函数
    plotCommonEventListener (val) {
      console.log('标绘库', val);
    },
    // 标绘图监听函数
    plotManageEventListener (val) {
      console.log('标绘图', val);
    },
    // 打开标号管理弹窗事件
    openTsbhLabelManagement () {
      console.log('打开标号管理弹窗');
    },
  }
}
</script>
```

属性

| 参数                  | 说明                 | 类型   | 可选值 | 默认值 |
| --------------------- | -------------------- | ------ | ------ | ------ |
| plotTreeList          | 标绘图管理树数据     | Array  |        |        |
| commonLabelData       | 标绘库--常用标号数据 | Array  |        |        |
| searchLabelList       | 标绘库--搜索标号数据 | Array  |        |        |
| standardLabelTreeData | 标绘库--标准标号数据 | Array  |        |        |
| extendedLabelTreeData | 标绘库--扩展标号数据 | Array  |        |        |
| childKey              | 子级字段名称         | String |        |        |

事件

| 事件名称                | 说明                     | 回调参数                |
| ----------------------- | ------------------------ | ----------------------- |
| plotCommonEventListener | 标绘库组件大回调函数事件 | {type:事件类型，val:值} |
| plotManageEventListener | 标绘图组件大回调函数事件 |                         |
| openTsbhLabelManagement | 标号管理图标点击事件     |                         |

方法

| 方法名                          | 说明                 | 参数 |
| --------------------------------- | -------------------- | -------- |
| closeMenu | 关闭右键菜单 |  |
| refreshTreeDataState | 刷新标绘图管理tree数据状态 | |