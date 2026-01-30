<template>
  <div class="about">
    <div @click="getTsbhPlotData">
      获取标绘图管理树
    </div>
    <div @click="testClick">
      测试图层组属性默认值
    </div>
    <tsbhPlot class="tsbhPlot"
              :plotTreeList="plotTreeList"
              :commonLabelData="commonLabelData"
              :searchLabelList="searchLabelList"
              :treeDisabledColor="`#353535`"
              ref="tsbhPlot"
              childKey="children"
              :searchPointList="searchPointList"
              :standardLabelTreeData="standardLabelTreeData"
              :extendedLabelTreeData="extendedLabelTreeData"
              @plotCommonEventListener="plotCommonEventListener"
              @plotManageEventListener="plotManageEventListener"
              @openTsbhLabelManagement="openTsbhLabelManagement" />
    <div class="tsbhLabelManagement">
      <tsbhLabelManagement v-if="tsbhLabelManagementFlag"
                           @closeTsbhLabelManagement="closeTsbhLabelManagement"
                           :tellTreeListTypeName="tellTreeListTypeName"
                           :tellTreeListType="tellTreeListType"
                           :labelLibraryDataUser="labelLibraryDataUser"
                           :labelLibraryDataSystem="labelLibraryDataSystem"
                           :treeListSelectIdUser="treeListSelectIdUser"
                           :treeListSelectIdSystem="treeListSelectIdSystem"
                           :labelListUser="labelListUser"
                           :labelListSystem="labelListSystem"
                           @labelManagementEventListener="labelManagementEventListener"></tsbhLabelManagement>
    </div>
    <tsbhLayerListAttribute v-if="testif"
                            :defaultAttribute="defaultAttribute"
                            @layersAttributeEventListener="layersAttributeEventListener" />
    <div class="tsbhTextPopup">
      <tsbhTextPopup :title="tsbhTextPopupTitle"
                     text="分类名称"
                     v-if="tsbhTextPopupFlag"
                     :value="tsbhTextPopupValue"
                     @submitTypeName="submitTypeName"
                     @closeTypePopop="closeTypePopop"></tsbhTextPopup>
    </div>
    <div class="tsbhSavePlot">
      <tsbhSavePlot @temporaryPlotEventListener="temporaryPlotEventListener"
                    :temporaryPlotTreeData="labelLibraryDataSystem"></tsbhSavePlot>
    </div>
  </div>
</template>

<script>
import plotTreeList from './plotTreeList.json'
import svgConfig from '../../plugins/svgConfig'
import standardClassification from "../../plugins/tsbhPlotLibrary/components/standardClassification.json"

export default {
  data () {
    return {
      searchPointList: false,
      defaultAttribute: {},
      testif: false,
      plotTreeList: [],
      svgConfig,
      testPlotTreeList: [
        { name: '1', handleList: [{ svg: svgConfig.plotTreeItemHideBtn, key: 'hide' }], stateList: ['disabled'] }
      ],
      tsbhLabelManagementFlag: false,
      tsbhTextPopupTitle: "",
      tsbhTextPopupValue: "",
      tsbhTextPopupFlag: false,
      tellTreeListTypeName: "",
      tellTreeListType: "",
      labelLibraryDataUser: [{
        "id": 41,
        "pid": 2,
        "name": "用户标号",
        "type": 1,
        "order": 1,
        "createUser": "admin",
        "childNode": [
          {
            "id": 42,
            "pid": 41,
            "name": "用户1",
            "type": 1,
            "order": 1,
            "createUser": "admin",
            "childNode": [],
            "childPlot": [
              {
                "id": 68,
                "pid": 42,
                "code": "6600",
                "order": 1,
                "type": null,
                "classify": "sd-1",
                "name": "用户1-1",
                "html": "<div class='10:6600Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M8.5,35.8h19L18,1.2L8.5,35.8z M10.4,34.3l4-14.8h6.9l4,14.8H10.4z' style='fill:<color>' /></svg></div>"
              },
              {
                "id": 68,
                "pid": 42,
                "code": "6600",
                "order": 1,
                "type": null,
                "classify": "sd-1",
                "name": "用户1-1",
                "html": "<div class='10:6600Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M8.5,35.8h19L18,1.2L8.5,35.8z M10.4,34.3l4-14.8h6.9l4,14.8H10.4z' style='fill:<color>' /></svg></div>"
              }
            ]
          },
        ],
        "childPlot": []
      }],
      labelLibraryDataSystem: [{
        "id": 41,
        "pid": 2,
        "name": "系统标号",
        "type": 1,
        "order": 1,
        "createUser": "admin",
        "childNode": [
          {
            "id": 50,
            "pid": 41,
            "name": "系统1",
            "type": 1,
            "order": 1,
            "createUser": "admin",
            "childNode": [],
            "childPlot": [
              {
                "id": 68,
                "pid": 42,
                "code": "6600",
                "order": 1,
                "type": null,
                "classify": "sd-1",
                "name": "系统1-1",
                "html": "<div class='10:6600Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M8.5,35.8h19L18,1.2L8.5,35.8z M10.4,34.3l4-14.8h6.9l4,14.8H10.4z' style='fill:<color>' /></svg></div>"
              }
            ]
          },
        ],
        "childPlot": []
      }],
      treeListSelectIdUser: 42,
      treeListSelectIdSystem: 50,
      commonLabelData: [{
        name: "12",
        html: svgConfig.closeBtn
      }, {
        name: "12",
        html: svgConfig.closeBtn
      }, {
        name: "12",
        html: svgConfig.closeBtn
      }],
      searchLabelList: [{
        name: '卫星名称11',
        type: "太空部队/卫星装备"
      }, {
        name: '卫星名称',
        type: "太空部队/卫星装备"
      }, {
        name: '卫星名称',
        type: "太空部队/卫星装备"
      }, {
        name: '卫星名称',
        type: "太空部队/卫星装备"
      }, {
        name: '卫星名称',
        type: "太空部队/卫星装备"
      }, {
        name: '卫星名称',
        type: "太空部队/卫星装备"
      }, {
        name: '卫星名称',
        type: "太空部队/卫星装备"
      }, {
        name: '卫星名称',
        type: "太空部队/卫星装备"
      }, {
        name: '卫星名称',
        type: "太空部队/卫星装备"
      }],
      standardClassification,
      standardLabelTreeData: [
        {
          "id": 160,
          "pid": 3,
          "name": "航空器",
          "type": 3,
          "order": 1,
          "createUser": "admin",
          "children": [],
          "childPlot": [
            {
              "id": 770,
              "pid": 160,
              "code": "7200",
              "order": 1,
              "type": null,
              "classify": "航空器",
              "name": "歼击机",
              "html": "<div class='10:7200Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><polygon class='<%=cls%>' points='8.7,20.3 16.8,12.4 16.8,30.7 13.8,33.5 14.8,34.5 17.5,32 20.2,34.5 21.2,33.5 18.3,30.7 18.3,12.2  27.3,20.3 28.3,19.2 18.3,10.2 18.3,2 16.8,2 16.8,10.3 7.7,19.2 ' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 771,
              "pid": 160,
              "code": "7300",
              "order": 2,
              "type": null,
              "classify": "航空器",
              "name": "强击机(攻击机)",
              "html": "<div class='10:7300Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M10.7,18.6l7.1-7V28h0.2l-3.7,6.3h8.6L19.1,28h0.2V11.5l7.2,7.1l1.1-1.1l-8.3-8.2V2h-1.5v7.5l-8.1,8L10.7,18.6  z M16.8,32.8l1.7-2.8l1.7,2.8H16.8z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 772,
              "pid": 160,
              "code": "7400",
              "order": 3,
              "type": null,
              "classify": "航空器",
              "name": "轰炸机",
              "html": "<div class='10:7400Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M9.7,18.6l7.1-7v16c-1.5,0.4-2.5,1.7-2.5,3.3c0,1.9,1.5,3.4,3.4,3.4s3.4-1.5,3.4-3.4c0-1.6-1.2-3-2.7-3.3V11.5  l7.2,7.1l1.1-1.1l-8.3-8.2V2h-1.5v7.5l-8.1,8L9.7,18.6z M19.5,30.9c0,1-0.8,1.9-1.9,1.9s-1.9-0.8-1.9-1.9c0-1,0.8-1.9,1.9-1.9  S19.5,29.8,19.5,30.9z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 773,
              "pid": 160,
              "code": "7600",
              "order": 4,
              "type": null,
              "classify": "航空器",
              "name": "侦察机",
              "html": "<div class='10:7600Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><polygon class='<%=cls%>' points='9.7,19.6 16.8,12.6 16.8,30.8 14,30.8 14,32.3 21,32.3 21,30.8 18.3,30.8 18.3,12.5 25.5,19.6  26.5,18.5 18.3,10.4 18.3,3 16.8,3 16.8,10.5 8.6,18.5 ' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 774,
              "pid": 160,
              "code": "7900",
              "order": 5,
              "type": null,
              "classify": "航空器",
              "name": "运输机",
              "html": "<div class='10:7900Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M9.7,19.6l7.1-7v16.1h-4v5.5h9.5v-5.5h-4V12.5l7.2,7.1l1.1-1.1l-8.3-8.2V3h-1.5v7.5l-8.1,8L9.7,19.6z   M20.8,32.8h-6.5v-2.5h6.5V32.8z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 775,
              "pid": 160,
              "code": "7100",
              "order": 6,
              "type": null,
              "classify": "航空器",
              "name": "预警机",
              "html": "<div class='10:7100Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M10.6,18.6l7.1-7v12.6c-1.9,0.4-3.3,2-3.3,4c0,1.3,0.6,2.4,1.5,3.1l-1.3,2.3l1.3,0.7l1.3-2.3  c0.4,0.1,0.8,0.2,1.3,0.2s0.9-0.1,1.3-0.2l1.3,2.3l1.3-0.7l-1.3-2.3c0.9-0.7,1.5-1.9,1.5-3.1c0-2-1.4-3.7-3.3-4V11.5l7.1,7l1.1-1.1  l-8.2-8.1V2h-1.5v7.4l-8.2,8.1L10.6,18.6z M15.9,28.2c0-1.2,0.8-2.1,1.8-2.5V28l-1.1,2C16.2,29.5,15.9,28.9,15.9,28.2z M18.5,30.7  c-0.2,0-0.4,0-0.5-0.1l0.5-1l0.5,1C18.9,30.7,18.7,30.7,18.5,30.7z M21.1,28.2c0,0.7-0.3,1.3-0.7,1.8l-1.1-2v-2.3  C20.3,26,21.1,27,21.1,28.2z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 776,
              "pid": 160,
              "code": "8200",
              "order": 7,
              "type": null,
              "classify": "航空器",
              "name": "无人机",
              "html": "<div class='10:8200Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M10.7,19.6l7.1-7v6.8c-1,0.3-1.8,1.3-1.8,2.5c0,1.2,0.8,2.1,1.8,2.5V33h1.5v-8.6c1.1-0.3,2-1.3,2-2.5  c0-1.2-0.8-2.2-2-2.5v-6.9l7.2,7.1l1.1-1.1l-8.3-8.2V3h-1.5v7.5l-8.1,8L10.7,19.6z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 777,
              "pid": 160,
              "code": "8400",
              "order": 8,
              "type": null,
              "classify": "航空器",
              "name": "直升机",
              "html": "<div class='10:8400Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><polygon class='<%=cls%>' points='8.3,16.4 17.8,11.6 17.8,32 19.3,32 19.3,11.6 28.7,16.4 29.3,15.1 20.1,10.4 29.3,5.7 28.7,4.3  18.5,9.5 8.3,4.3 7.7,5.7 16.9,10.4 7.7,15.1 ' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 778,
              "pid": 160,
              "code": "8402",
              "order": 9,
              "type": null,
              "classify": "航空器",
              "name": "攻击直升机(武装直升机)",
              "html": "<div class='10:8402Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M8.3,16.4l9.4-4.8v17l-3.6,5.6h8.7l-3.6-5.6v-17l9.4,4.8l0.7-1.3l-9.2-4.7l9.2-4.7l-0.7-1.3L18.5,9.5L8.3,4.3  L7.7,5.7l9.2,4.7l-9.2,4.7L8.3,16.4z M16.9,32.8l1.6-2.5l1.6,2.5H16.9z' style='fill:<color>' /></svg></div>"
            }
          ],
        },
        {
          "id": 161,
          "pid": 3,
          "name": "导弹",
          "type": 3,
          "order": 2,
          "createUser": "admin",
          "children": [],
          "childPlot": [
            {
              "id": 779,
              "pid": 161,
              "code": "4900",
              "order": 1,
              "type": null,
              "classify": "导弹",
              "name": "岸舰导弹",
              "html": "<div class='10:4900Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><polygon class='<%=cls%>' points='8,19.3 13.8,19.3 13.8,23.3 27,23.3 27,21.8 15.3,21.8 15.3,19.3 34,19.3 34,17.8 15.3,17.8  15.3,15.3 27,15.3 27,13.8 13.8,13.8 13.8,17.8 8,17.8 8,16.5 1.9,18.5 8,20.5 ' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 780,
              "pid": 161,
              "code": "4703",
              "order": 2,
              "type": null,
              "classify": "导弹",
              "name": "海基巡航导弹",
              "html": "<div class='10:4703Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M10,28.8V29c-0.5-0.7-0.9-1.5-1.3-2.4l-1.4,0.6c1.9,4.6,5.5,7.1,10.2,7.1s8.3-2.5,10.2-7.1l-1.4-0.6  c-0.4,0.9-0.8,1.7-1.3,2.4v-0.2h-2.8v-7.6l3.2,3l1-1.1l-4.3-4v-10l-4.8-7.7l-4.8,7.7v10l-4.3,4l1,1.1l3.2-3v7.6H10z M17.5,32.8  c-2.6,0-4.8-0.9-6.4-2.5h12.8C22.3,31.9,20.1,32.8,17.5,32.8z M20.3,8.8h-5.6l2.8-4.5L20.3,8.8z M14.3,19.8l0.1-0.1l-0.1-0.1v-9.3  h6.5v9.3l-0.1,0.1l0.1,0.1v9h-6.5V19.8z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 781,
              "pid": 161,
              "code": "4704",
              "order": 3,
              "type": null,
              "classify": "导弹",
              "name": "空基巡航导弹",
              "html": "<div class='10:4704Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><rect x='11' y='32.8' class='<%=cls%>'  style='fill:<color>' width='15' height='1.5' /><path class='<%=cls%>' d='M26.5,24.2l1-1.1l-4.3-4v-10l-4.8-7.7l-4.8,7.7v10l-4.3,4l1,1.1l3.2-3v8.6H11v1.5h15v-1.5h-2.8v-8.6L26.5,24.2  z M21.3,8.8h-5.6l2.8-4.5L21.3,8.8z M21.8,29.8h-6.5v-10l0.1-0.1l-0.1-0.1v-9.3h6.5v9.3l-0.1,0.1l0.1,0.1V29.8z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 782,
              "pid": 161,
              "code": "4800",
              "order": 4,
              "type": null,
              "classify": "导弹",
              "name": "地空导弹",
              "html": "<div class='10:4800Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><polygon class='<%=cls%>' points='21.4,29.4 22.6,28.6 19.3,23.4 19.3,8 20.5,8 18.5,1.9 16.5,8 17.8,8 17.8,23.1 17.7,23.1 14.4,28.6  15.6,29.4 17.8,25.9 17.8,32.8 16,32.8 16,34.3 21,34.3 21,32.8 19.3,32.8 19.3,26.2 ' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 783,
              "pid": 161,
              "code": "4801",
              "order": 5,
              "type": null,
              "classify": "导弹",
              "name": "便携式地空导弹",
              "html": "<div class='10:4801Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><polygon class='<%=cls%>' points='19.3,34 19.3,26.2 21.4,29.4 22.6,28.6 19.3,23.4 19.3,8 20.5,8 18.5,1.9 16.5,8 17.8,8 17.8,23.1  17.7,23.1 14.4,28.6 15.6,29.4 17.8,25.9 17.8,34 ' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 784,
              "pid": 161,
              "code": "4600",
              "order": 6,
              "type": null,
              "classify": "导弹",
              "name": "陆基弹道式常规导弹",
              "html": "<div class='10:4600Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M18.5,1.4l-4.8,7.7v23.7H11v1.5h15v-1.5h-2.8V9.1L18.5,1.4z M21.3,8.8h-5.6l2.8-4.5L21.3,8.8z M15.3,10.3h6.5  v22.5h-6.5V10.3z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 785,
              "pid": 161,
              "code": "4700",
              "order": 7,
              "type": null,
              "classify": "导弹",
              "name": "陆基巡航导弹",
              "html": "<div class='10:4700Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M13.8,23.2v9.6H11v1.5h15v-1.5h-2.8v-9.6l3.2,3l1-1.1l-4.3-4v-12l-4.8-7.7l-4.8,7.7v12l-4.3,4l1,1.1L13.8,23.2  z M21.8,32.8h-6.5v-11l0.1-0.1l-0.1-0.1V10.3h6.5v11.3l-0.1,0.1l0.1,0.1V32.8z M21.3,8.8h-5.6l2.8-4.5L21.3,8.8z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 786,
              "pid": 161,
              "code": "5000",
              "order": 8,
              "type": null,
              "classify": "导弹",
              "name": "反坦克导弹",
              "html": "<div class='10:5000Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M17.5,23.1l7.8-3.9H34v-1.5h-8.3l-8.3-4.1l-8.3,4.1H1v1.5h8.8L17.5,23.1z M17.5,21.4l-4.4-2.2h8.8L17.5,21.4z   M17.5,15.3l4.9,2.4h-9.8L17.5,15.3z' style='fill:<color>' /></svg></div>"
            }
          ]
        },
        {
          "id": 162,
          "pid": 3,
          "name": "舰、艇、船",
          "type": 3,
          "order": 3,
          "createUser": "admin",
          "children": [],
          "childPlot": [
            {
              "id": 787,
              "pid": 162,
              "code": "6100",
              "order": 1,
              "type": null,
              "classify": "舰、艇、船",
              "name": "驱逐舰",
              "html": "<div class='10:6100Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M17.5,1.3l-6.2,11.3v23h13.5V12.6L17.5,1.3z M22.8,12.2h-9.5l4.3-7.9L22.8,12.2z M12.8,34.2V13.7h10.5v20.5  H12.8z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 788,
              "pid": 162,
              "code": "6200",
              "order": 2,
              "type": null,
              "classify": "舰、艇、船",
              "name": "护卫艇",
              "html": "<div class='10:6200Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M11.3,35.7h13.5V12.6L18.1,1.3l-6.8,11.3V35.7z M23.3,13v21.1H12.8V13l5.3-8.8L23.3,13z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 789,
              "pid": 162,
              "code": "6300",
              "order": 3,
              "type": null,
              "classify": "舰、艇、船",
              "name": "登陆舰",
              "html": "<div class='10:6300Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M18.2,1.4l-6.8,11.1v23.1h13.5V12.5L18.2,1.4z M23.4,34.1H12.9V13l0.4-0.6H23l0.4,0.6V34.1z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 790,
              "pid": 162,
              "code": "6700",
              "order": 4,
              "type": null,
              "classify": "舰、艇、船",
              "name": "潜艇",
              "html": "<div class='10:6700Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M25.2,22.9V0.8H11.7v33.4L25.2,22.9z M23.7,2.3v19.9L13.2,31V2.3H23.7z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 791,
              "pid": 162,
              "code": "6500",
              "order": 5,
              "type": null,
              "classify": "舰、艇、船",
              "name": "护卫舰",
              "html": "<div class='10:6500Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M8.5,35.8h19L18,1.2L8.5,35.8z M10.4,34.3L18,6.9l7.5,27.4H10.4z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 792,
              "pid": 162,
              "code": "6502",
              "order": 6,
              "type": null,
              "classify": "舰、艇、船",
              "name": "导弹艇",
              "html": "<div class='10:6502Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><g><path class='<%=cls%>'  style='fill:<color>' d='M8.5,35.8h19L18,1.2L8.5,35.8z M10.4,34.3L18,6.9l7.5,27.4H10.4z' /><path class='<%=cls%>'  style='fill:<color>' d='M18.7,17.5L18,14l-0.7,3.5h-0.1v0.3l-0.7,3.7h0.7v7.1c-0.7,0.3-1.3,1-1.3,1.9c0,1.1,0.9,2,2,2s2-0.9,2-2   c0-0.8-0.5-1.6-1.3-1.9v-7.1h0.8l-0.8-3.7L18.7,17.5L18.7,17.5z' /></g></svg></div>"
            },
            {
              "id": 793,
              "pid": 162,
              "code": "6600",
              "order": 7,
              "type": null,
              "classify": "舰、艇、船",
              "name": "登陆艇",
              "html": "<div class='10:6600Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M8.5,35.8h19L18,1.2L8.5,35.8z M10.4,34.3l4-14.8h6.9l4,14.8H10.4z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 794,
              "pid": 162,
              "code": "6800",
              "order": 8,
              "type": null,
              "classify": "舰、艇、船",
              "name": "勤务船",
              "html": "<div class='10:6800Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M24.5,17.7c0-10.3-3.8-15.5-6.1-17.6l-0.5-0.5l-0.5,0.5c-2.1,2.1-5.7,7.1-5.7,17.7c0,9.1,3.6,14.8,5.8,17.3  l0.6,0.7l0.6-0.6C20.8,32.7,24.5,27.1,24.5,17.7z M13.1,17.8c0-9.4,3-14.1,4.8-16.1C20,4,23,8.8,23,17.8c0,8.1-2.9,13.1-5,15.7  C16,30.8,13.1,25.6,13.1,17.8z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 795,
              "pid": 162,
              "code": "6900",
              "order": 9,
              "type": null,
              "classify": "舰、艇、船",
              "name": "民用船只",
              "html": "<div class='10:6900Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M11.2,21.9v13.9h12.5V21.9c0-7.4-1.7-13-5.6-18.7l-0.7-0.9l-0.6,1C13,9.4,11.2,15.3,11.2,21.9z M22.2,21.9  v12.4h-9.5V21.9c0-6,1.5-11.2,4.8-16.9C20.8,10.1,22.2,15.3,22.2,21.9z' style='fill:<color>' /></svg></div>"
            }
          ]
        }
      ],
      extendedLabelTreeData: [
        {
          "id": 160,
          "pid": 3,
          "name": "航空器",
          "type": 3,
          "order": 1,
          "createUser": "admin",
          "children": [],
          "childPlot": [
            {
              "id": 770,
              "pid": 160,
              "code": "7200",
              "order": 1,
              "type": null,
              "classify": "航空器",
              "name": "歼击机",
              "html": "<div class='10:7200Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><polygon class='<%=cls%>' points='8.7,20.3 16.8,12.4 16.8,30.7 13.8,33.5 14.8,34.5 17.5,32 20.2,34.5 21.2,33.5 18.3,30.7 18.3,12.2  27.3,20.3 28.3,19.2 18.3,10.2 18.3,2 16.8,2 16.8,10.3 7.7,19.2 ' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 771,
              "pid": 160,
              "code": "7300",
              "order": 2,
              "type": null,
              "classify": "航空器",
              "name": "强击机(攻击机)",
              "html": "<div class='10:7300Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M10.7,18.6l7.1-7V28h0.2l-3.7,6.3h8.6L19.1,28h0.2V11.5l7.2,7.1l1.1-1.1l-8.3-8.2V2h-1.5v7.5l-8.1,8L10.7,18.6  z M16.8,32.8l1.7-2.8l1.7,2.8H16.8z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 772,
              "pid": 160,
              "code": "7400",
              "order": 3,
              "type": null,
              "classify": "航空器",
              "name": "轰炸机",
              "html": "<div class='10:7400Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M9.7,18.6l7.1-7v16c-1.5,0.4-2.5,1.7-2.5,3.3c0,1.9,1.5,3.4,3.4,3.4s3.4-1.5,3.4-3.4c0-1.6-1.2-3-2.7-3.3V11.5  l7.2,7.1l1.1-1.1l-8.3-8.2V2h-1.5v7.5l-8.1,8L9.7,18.6z M19.5,30.9c0,1-0.8,1.9-1.9,1.9s-1.9-0.8-1.9-1.9c0-1,0.8-1.9,1.9-1.9  S19.5,29.8,19.5,30.9z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 773,
              "pid": 160,
              "code": "7600",
              "order": 4,
              "type": null,
              "classify": "航空器",
              "name": "侦察机",
              "html": "<div class='10:7600Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><polygon class='<%=cls%>' points='9.7,19.6 16.8,12.6 16.8,30.8 14,30.8 14,32.3 21,32.3 21,30.8 18.3,30.8 18.3,12.5 25.5,19.6  26.5,18.5 18.3,10.4 18.3,3 16.8,3 16.8,10.5 8.6,18.5 ' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 774,
              "pid": 160,
              "code": "7900",
              "order": 5,
              "type": null,
              "classify": "航空器",
              "name": "运输机",
              "html": "<div class='10:7900Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M9.7,19.6l7.1-7v16.1h-4v5.5h9.5v-5.5h-4V12.5l7.2,7.1l1.1-1.1l-8.3-8.2V3h-1.5v7.5l-8.1,8L9.7,19.6z   M20.8,32.8h-6.5v-2.5h6.5V32.8z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 775,
              "pid": 160,
              "code": "7100",
              "order": 6,
              "type": null,
              "classify": "航空器",
              "name": "预警机",
              "html": "<div class='10:7100Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M10.6,18.6l7.1-7v12.6c-1.9,0.4-3.3,2-3.3,4c0,1.3,0.6,2.4,1.5,3.1l-1.3,2.3l1.3,0.7l1.3-2.3  c0.4,0.1,0.8,0.2,1.3,0.2s0.9-0.1,1.3-0.2l1.3,2.3l1.3-0.7l-1.3-2.3c0.9-0.7,1.5-1.9,1.5-3.1c0-2-1.4-3.7-3.3-4V11.5l7.1,7l1.1-1.1  l-8.2-8.1V2h-1.5v7.4l-8.2,8.1L10.6,18.6z M15.9,28.2c0-1.2,0.8-2.1,1.8-2.5V28l-1.1,2C16.2,29.5,15.9,28.9,15.9,28.2z M18.5,30.7  c-0.2,0-0.4,0-0.5-0.1l0.5-1l0.5,1C18.9,30.7,18.7,30.7,18.5,30.7z M21.1,28.2c0,0.7-0.3,1.3-0.7,1.8l-1.1-2v-2.3  C20.3,26,21.1,27,21.1,28.2z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 776,
              "pid": 160,
              "code": "8200",
              "order": 7,
              "type": null,
              "classify": "航空器",
              "name": "无人机",
              "html": "<div class='10:8200Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M10.7,19.6l7.1-7v6.8c-1,0.3-1.8,1.3-1.8,2.5c0,1.2,0.8,2.1,1.8,2.5V33h1.5v-8.6c1.1-0.3,2-1.3,2-2.5  c0-1.2-0.8-2.2-2-2.5v-6.9l7.2,7.1l1.1-1.1l-8.3-8.2V3h-1.5v7.5l-8.1,8L10.7,19.6z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 777,
              "pid": 160,
              "code": "8400",
              "order": 8,
              "type": null,
              "classify": "航空器",
              "name": "直升机",
              "html": "<div class='10:8400Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><polygon class='<%=cls%>' points='8.3,16.4 17.8,11.6 17.8,32 19.3,32 19.3,11.6 28.7,16.4 29.3,15.1 20.1,10.4 29.3,5.7 28.7,4.3  18.5,9.5 8.3,4.3 7.7,5.7 16.9,10.4 7.7,15.1 ' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 778,
              "pid": 160,
              "code": "8402",
              "order": 9,
              "type": null,
              "classify": "航空器",
              "name": "攻击直升机(武装直升机)",
              "html": "<div class='10:8402Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M8.3,16.4l9.4-4.8v17l-3.6,5.6h8.7l-3.6-5.6v-17l9.4,4.8l0.7-1.3l-9.2-4.7l9.2-4.7l-0.7-1.3L18.5,9.5L8.3,4.3  L7.7,5.7l9.2,4.7l-9.2,4.7L8.3,16.4z M16.9,32.8l1.6-2.5l1.6,2.5H16.9z' style='fill:<color>' /></svg></div>"
            }
          ],
        },
        {
          "id": 161,
          "pid": 3,
          "name": "导弹",
          "type": 3,
          "order": 2,
          "createUser": "admin",
          "children": [],
          "childPlot": [
            {
              "id": 779,
              "pid": 161,
              "code": "4900",
              "order": 1,
              "type": null,
              "classify": "导弹",
              "name": "岸舰导弹",
              "html": "<div class='10:4900Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><polygon class='<%=cls%>' points='8,19.3 13.8,19.3 13.8,23.3 27,23.3 27,21.8 15.3,21.8 15.3,19.3 34,19.3 34,17.8 15.3,17.8  15.3,15.3 27,15.3 27,13.8 13.8,13.8 13.8,17.8 8,17.8 8,16.5 1.9,18.5 8,20.5 ' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 780,
              "pid": 161,
              "code": "4703",
              "order": 2,
              "type": null,
              "classify": "导弹",
              "name": "海基巡航导弹",
              "html": "<div class='10:4703Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M10,28.8V29c-0.5-0.7-0.9-1.5-1.3-2.4l-1.4,0.6c1.9,4.6,5.5,7.1,10.2,7.1s8.3-2.5,10.2-7.1l-1.4-0.6  c-0.4,0.9-0.8,1.7-1.3,2.4v-0.2h-2.8v-7.6l3.2,3l1-1.1l-4.3-4v-10l-4.8-7.7l-4.8,7.7v10l-4.3,4l1,1.1l3.2-3v7.6H10z M17.5,32.8  c-2.6,0-4.8-0.9-6.4-2.5h12.8C22.3,31.9,20.1,32.8,17.5,32.8z M20.3,8.8h-5.6l2.8-4.5L20.3,8.8z M14.3,19.8l0.1-0.1l-0.1-0.1v-9.3  h6.5v9.3l-0.1,0.1l0.1,0.1v9h-6.5V19.8z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 781,
              "pid": 161,
              "code": "4704",
              "order": 3,
              "type": null,
              "classify": "导弹",
              "name": "空基巡航导弹",
              "html": "<div class='10:4704Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><rect x='11' y='32.8' class='<%=cls%>'  style='fill:<color>' width='15' height='1.5' /><path class='<%=cls%>' d='M26.5,24.2l1-1.1l-4.3-4v-10l-4.8-7.7l-4.8,7.7v10l-4.3,4l1,1.1l3.2-3v8.6H11v1.5h15v-1.5h-2.8v-8.6L26.5,24.2  z M21.3,8.8h-5.6l2.8-4.5L21.3,8.8z M21.8,29.8h-6.5v-10l0.1-0.1l-0.1-0.1v-9.3h6.5v9.3l-0.1,0.1l0.1,0.1V29.8z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 782,
              "pid": 161,
              "code": "4800",
              "order": 4,
              "type": null,
              "classify": "导弹",
              "name": "地空导弹",
              "html": "<div class='10:4800Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><polygon class='<%=cls%>' points='21.4,29.4 22.6,28.6 19.3,23.4 19.3,8 20.5,8 18.5,1.9 16.5,8 17.8,8 17.8,23.1 17.7,23.1 14.4,28.6  15.6,29.4 17.8,25.9 17.8,32.8 16,32.8 16,34.3 21,34.3 21,32.8 19.3,32.8 19.3,26.2 ' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 783,
              "pid": 161,
              "code": "4801",
              "order": 5,
              "type": null,
              "classify": "导弹",
              "name": "便携式地空导弹",
              "html": "<div class='10:4801Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><polygon class='<%=cls%>' points='19.3,34 19.3,26.2 21.4,29.4 22.6,28.6 19.3,23.4 19.3,8 20.5,8 18.5,1.9 16.5,8 17.8,8 17.8,23.1  17.7,23.1 14.4,28.6 15.6,29.4 17.8,25.9 17.8,34 ' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 784,
              "pid": 161,
              "code": "4600",
              "order": 6,
              "type": null,
              "classify": "导弹",
              "name": "陆基弹道式常规导弹",
              "html": "<div class='10:4600Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M18.5,1.4l-4.8,7.7v23.7H11v1.5h15v-1.5h-2.8V9.1L18.5,1.4z M21.3,8.8h-5.6l2.8-4.5L21.3,8.8z M15.3,10.3h6.5  v22.5h-6.5V10.3z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 785,
              "pid": 161,
              "code": "4700",
              "order": 7,
              "type": null,
              "classify": "导弹",
              "name": "陆基巡航导弹",
              "html": "<div class='10:4700Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M13.8,23.2v9.6H11v1.5h15v-1.5h-2.8v-9.6l3.2,3l1-1.1l-4.3-4v-12l-4.8-7.7l-4.8,7.7v12l-4.3,4l1,1.1L13.8,23.2  z M21.8,32.8h-6.5v-11l0.1-0.1l-0.1-0.1V10.3h6.5v11.3l-0.1,0.1l0.1,0.1V32.8z M21.3,8.8h-5.6l2.8-4.5L21.3,8.8z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 786,
              "pid": 161,
              "code": "5000",
              "order": 8,
              "type": null,
              "classify": "导弹",
              "name": "反坦克导弹",
              "html": "<div class='10:5000Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M17.5,23.1l7.8-3.9H34v-1.5h-8.3l-8.3-4.1l-8.3,4.1H1v1.5h8.8L17.5,23.1z M17.5,21.4l-4.4-2.2h8.8L17.5,21.4z   M17.5,15.3l4.9,2.4h-9.8L17.5,15.3z' style='fill:<color>' /></svg></div>"
            }
          ]
        },
        {
          "id": 162,
          "pid": 3,
          "name": "舰、艇、船",
          "type": 3,
          "order": 3,
          "createUser": "admin",
          "children": [],
          "childPlot": [
            {
              "id": 787,
              "pid": 162,
              "code": "6100",
              "order": 1,
              "type": null,
              "classify": "舰、艇、船",
              "name": "驱逐舰",
              "html": "<div class='10:6100Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M17.5,1.3l-6.2,11.3v23h13.5V12.6L17.5,1.3z M22.8,12.2h-9.5l4.3-7.9L22.8,12.2z M12.8,34.2V13.7h10.5v20.5  H12.8z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 788,
              "pid": 162,
              "code": "6200",
              "order": 2,
              "type": null,
              "classify": "舰、艇、船",
              "name": "护卫艇",
              "html": "<div class='10:6200Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M11.3,35.7h13.5V12.6L18.1,1.3l-6.8,11.3V35.7z M23.3,13v21.1H12.8V13l5.3-8.8L23.3,13z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 789,
              "pid": 162,
              "code": "6300",
              "order": 3,
              "type": null,
              "classify": "舰、艇、船",
              "name": "登陆舰",
              "html": "<div class='10:6300Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M18.2,1.4l-6.8,11.1v23.1h13.5V12.5L18.2,1.4z M23.4,34.1H12.9V13l0.4-0.6H23l0.4,0.6V34.1z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 790,
              "pid": 162,
              "code": "6700",
              "order": 4,
              "type": null,
              "classify": "舰、艇、船",
              "name": "潜艇",
              "html": "<div class='10:6700Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M25.2,22.9V0.8H11.7v33.4L25.2,22.9z M23.7,2.3v19.9L13.2,31V2.3H23.7z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 791,
              "pid": 162,
              "code": "6500",
              "order": 5,
              "type": null,
              "classify": "舰、艇、船",
              "name": "护卫舰",
              "html": "<div class='10:6500Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M8.5,35.8h19L18,1.2L8.5,35.8z M10.4,34.3L18,6.9l7.5,27.4H10.4z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 792,
              "pid": 162,
              "code": "6502",
              "order": 6,
              "type": null,
              "classify": "舰、艇、船",
              "name": "导弹艇",
              "html": "<div class='10:6502Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><g><path class='<%=cls%>'  style='fill:<color>' d='M8.5,35.8h19L18,1.2L8.5,35.8z M10.4,34.3L18,6.9l7.5,27.4H10.4z' /><path class='<%=cls%>'  style='fill:<color>' d='M18.7,17.5L18,14l-0.7,3.5h-0.1v0.3l-0.7,3.7h0.7v7.1c-0.7,0.3-1.3,1-1.3,1.9c0,1.1,0.9,2,2,2s2-0.9,2-2   c0-0.8-0.5-1.6-1.3-1.9v-7.1h0.8l-0.8-3.7L18.7,17.5L18.7,17.5z' /></g></svg></div>"
            },
            {
              "id": 793,
              "pid": 162,
              "code": "6600",
              "order": 7,
              "type": null,
              "classify": "舰、艇、船",
              "name": "登陆艇",
              "html": "<div class='10:6600Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M8.5,35.8h19L18,1.2L8.5,35.8z M10.4,34.3l4-14.8h6.9l4,14.8H10.4z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 794,
              "pid": 162,
              "code": "6800",
              "order": 8,
              "type": null,
              "classify": "舰、艇、船",
              "name": "勤务船",
              "html": "<div class='10:6800Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M24.5,17.7c0-10.3-3.8-15.5-6.1-17.6l-0.5-0.5l-0.5,0.5c-2.1,2.1-5.7,7.1-5.7,17.7c0,9.1,3.6,14.8,5.8,17.3  l0.6,0.7l0.6-0.6C20.8,32.7,24.5,27.1,24.5,17.7z M13.1,17.8c0-9.4,3-14.1,4.8-16.1C20,4,23,8.8,23,17.8c0,8.1-2.9,13.1-5,15.7  C16,30.8,13.1,25.6,13.1,17.8z' style='fill:<color>' /></svg></div>"
            },
            {
              "id": 795,
              "pid": 162,
              "code": "6900",
              "order": 9,
              "type": null,
              "classify": "舰、艇、船",
              "name": "民用船只",
              "html": "<div class='10:6900Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 36 36' style='enable-background:new 0 0 36 36;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><path class='<%=cls%>' d='M11.2,21.9v13.9h12.5V21.9c0-7.4-1.7-13-5.6-18.7l-0.7-0.9l-0.6,1C13,9.4,11.2,15.3,11.2,21.9z M22.2,21.9  v12.4h-9.5V21.9c0-6,1.5-11.2,4.8-16.9C20.8,10.1,22.2,15.3,22.2,21.9z' style='fill:<color>' /></svg></div>"
            }
          ]
        }
      ],
      labelListUser: [{
        "id": 1,
        "pid": 4,
        "name": "陆军asdsad",
        htFactor: 1,
        "code": "1234",
        "html": "<div class='10:1234Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 24 24' style='enable-background:new 0 0 24 24;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><g><path class='<%=cls%>'  style='fill:<color>' d='M12.5,14c1.4,0,2.5-1.1,2.5-2.5S13.9,9,12.5,9c-1.4,0-2.5,1.1-2.5,2.5S11.1,14,12.5,14z M12.5,10   c0.8,0,1.5,0.7,1.5,1.5S13.3,13,12.5,13S11,12.3,11,11.5S11.7,10,12.5,10z' /><polygon class='<%=cls%>'  style='fill:<color>' points='17,12 12.5,18.4 8,12 2,12 2,13 7.5,13 12.5,20.1 17.5,13 23,13 23,12  ' /></g></svg></div>",
        "htmlLong": "XvZYUm+f1Aw/Mi4RCGzRmSpMpzkje92TSX6ZDZawXZK4UnW819kq47cvZ8p4Zp2Sbp5FYcJnzTxPUchgEXldb+uaaGJGWf4Ig7H7+zGHMih63HAFoLDpzuaG5Iql1J8H+JPrzy5A2+a2F5OpB3P4QVMcOlTl0z2URJEstS7XhIfNFPhXZL/jJLCL85fCBTfhzdp3Ld2xl2D9IXP1vFNL/tyDdHJs+SzCkzkhCxzB4ljJKG4Qkmc/N1k2H7413HVNCl6OK3RZn7f6z7eLuhVFN52FRy1dV9TsoqHl3MX0c5v/9pi/Ly7TEVQYXtVfO9Xb7EFtl89NecwRpVLV+1f54Oboc4ycpOsXiH+eP980e3U3FAgyvNtuZPAsDR8puQB9x2/KkbNaeBxqa/P7To+4lijUmdyNTxRF7tQwoi9e60JAvv4LqyQBzS3bHmozOcOOB0vex5FSNbqaBug/sDd4kXmX6m+5o5zs0lg5Zhfu2CHxpbSNSW5CvbscQAuKMZ3WKA7tNcmCjR3rAHpTjBs1zsGZck9TcVlH43sYgk+Xjc9X04r86NGdf18ajUrxKkWGQwa8mvnenAggoTK2tFwko93c0h8gjhfdcpUKCoQdx124RVwZcTkEoXXryuGRwYVaEmuRIPLAKBqc97p1F+aKm5ceKSvwq44XzSuTqHJbMGjc2y1kFEV916R2UPfQP+wc3Eow9lthNyXQJwXvPnMYuWsRRySG4ysGE56rpZcJsNQMbLAvmdRiaCKSAiR95aCP0PWsFQkteR7Eyxmu6S0C1fvUM1HSwZpKFmHQZwR3226GDIfXBxFWTITasQp8d697hcDbnou5tDfTnNAZ68sy8rXwx03BHdtjvQu299jUUADRbSbKMASO0fwdaPxB+g9P",
        "ver": "10",
        "order": 1,
        "iif": "3",
        "category": "我军",
        "matchCode": "10031000001104000000",
        "geomType": "点",
        "htmlShort": "XvZYUm+f1Aw/Mi4RCGzRmSpMpzkje92TSX6ZDZawXZK4UnW819kq47cvZ8p4Zp2Sbp5FYcJnzTxPUchgEXldb+uaaGJGWf4Ig7H7+zGHMih63HAFoLDpzuaG5Iql1J8H+JPrzy5A2+a2F5OpB3P4QVMcOlTl0z2URJEstS7XhIfNFPhXZL/jJLCL85fCBTfhzdp3Ld2xl2D9IXP1vFNL/tyDdHJs+SzCkzkhCxzB4ljJKG4Qkmc/N1k2H7413HVNCl6OK3RZn7f6z7eLuhVFN52FRy1dV9TsoqHl3MX0c5v/9pi/Ly7TEVQYXtVfO9Xb7EFtl89NecwRpVLV+1f54Oboc4ycpOsXiH+eP980e3U3FAgyvNtuZPAsDR8puQB9x2/KkbNaeBxqa/P7To+4lijUmdyNTxRF7tQwoi9e60JAvv4LqyQBzS3bHmozOcOOB0vex5FSNbqaBug/sDd4kXmX6m+5o5zs0lg5Zhfu2CHxpbSNSW5CvbscQAuKMZ3WKA7tNcmCjR3rAHpTjBs1zsGZck9TcVlH43sYgk+Xjc9X04r86NGdf18ajUrxKkWGQwa8mvnenAggoTK2tFwko93c0h8gjhfdcpUKCoQdx124RVwZcTkEoXXryuGRwYVaEmuRIPLAKBqc97p1F+aKm5ceKSvwq44XzSuTqHJbMGjc2y1kFEV916R2UPfQP+wc3Eow9lthNyXQJwXvPnMYuWsRRySG4ysGE56rpZcJsNQMbLAvmdRiaCKSAiR95aCP0PWsFQkteR7Eyxmu6S0C1fvUM1HSwZpKFmHQZwR3226GDIfXBxFWTITasQp8d697hcDbnou5tDfTnNAZ68sy8rXwx03BHdtjvQu299jUUADRbSbKMASO0fwdaPxB+g9P1663056736483",
        "classify": "军兵种"
      }, {
        "id": 1,
        "pid": 4,
        "name": "陆军2",
        htFactor: 2,
        "code": "1234",
        "html": "<div class='10:1234Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 24 24' style='enable-background:new 0 0 24 24;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><g><path class='<%=cls%>'  style='fill:<color>' d='M12.5,14c1.4,0,2.5-1.1,2.5-2.5S13.9,9,12.5,9c-1.4,0-2.5,1.1-2.5,2.5S11.1,14,12.5,14z M12.5,10   c0.8,0,1.5,0.7,1.5,1.5S13.3,13,12.5,13S11,12.3,11,11.5S11.7,10,12.5,10z' /><polygon class='<%=cls%>'  style='fill:<color>' points='17,12 12.5,18.4 8,12 2,12 2,13 7.5,13 12.5,20.1 17.5,13 23,13 23,12  ' /></g></svg></div>",
        "htmlLong": "XvZYUm+f1Aw/Mi4RCGzRmSpMpzkje92TSX6ZDZawXZK4UnW819kq47cvZ8p4Zp2Sbp5FYcJnzTxPUchgEXldb+uaaGJGWf4Ig7H7+zGHMih63HAFoLDpzuaG5Iql1J8H+JPrzy5A2+a2F5OpB3P4QVMcOlTl0z2URJEstS7XhIfNFPhXZL/jJLCL85fCBTfhzdp3Ld2xl2D9IXP1vFNL/tyDdHJs+SzCkzkhCxzB4ljJKG4Qkmc/N1k2H7413HVNCl6OK3RZn7f6z7eLuhVFN52FRy1dV9TsoqHl3MX0c5v/9pi/Ly7TEVQYXtVfO9Xb7EFtl89NecwRpVLV+1f54Oboc4ycpOsXiH+eP980e3U3FAgyvNtuZPAsDR8puQB9x2/KkbNaeBxqa/P7To+4lijUmdyNTxRF7tQwoi9e60JAvv4LqyQBzS3bHmozOcOOB0vex5FSNbqaBug/sDd4kXmX6m+5o5zs0lg5Zhfu2CHxpbSNSW5CvbscQAuKMZ3WKA7tNcmCjR3rAHpTjBs1zsGZck9TcVlH43sYgk+Xjc9X04r86NGdf18ajUrxKkWGQwa8mvnenAggoTK2tFwko93c0h8gjhfdcpUKCoQdx124RVwZcTkEoXXryuGRwYVaEmuRIPLAKBqc97p1F+aKm5ceKSvwq44XzSuTqHJbMGjc2y1kFEV916R2UPfQP+wc3Eow9lthNyXQJwXvPnMYuWsRRySG4ysGE56rpZcJsNQMbLAvmdRiaCKSAiR95aCP0PWsFQkteR7Eyxmu6S0C1fvUM1HSwZpKFmHQZwR3226GDIfXBxFWTITasQp8d697hcDbnou5tDfTnNAZ68sy8rXwx03BHdtjvQu299jUUADRbSbKMASO0fwdaPxB+g9P",
        "ver": "10",
        "order": 1,
        "iif": "3",
        "category": "我军",
        "matchCode": "10031000001104000000",
        "geomType": "点",
        "htmlShort": "XvZYUm+f1Aw/Mi4RCGzRmSpMpzkje92TSX6ZDZawXZK4UnW819kq47cvZ8p4Zp2Sbp5FYcJnzTxPUchgEXldb+uaaGJGWf4Ig7H7+zGHMih63HAFoLDpzuaG5Iql1J8H+JPrzy5A2+a2F5OpB3P4QVMcOlTl0z2URJEstS7XhIfNFPhXZL/jJLCL85fCBTfhzdp3Ld2xl2D9IXP1vFNL/tyDdHJs+SzCkzkhCxzB4ljJKG4Qkmc/N1k2H7413HVNCl6OK3RZn7f6z7eLuhVFN52FRy1dV9TsoqHl3MX0c5v/9pi/Ly7TEVQYXtVfO9Xb7EFtl89NecwRpVLV+1f54Oboc4ycpOsXiH+eP980e3U3FAgyvNtuZPAsDR8puQB9x2/KkbNaeBxqa/P7To+4lijUmdyNTxRF7tQwoi9e60JAvv4LqyQBzS3bHmozOcOOB0vex5FSNbqaBug/sDd4kXmX6m+5o5zs0lg5Zhfu2CHxpbSNSW5CvbscQAuKMZ3WKA7tNcmCjR3rAHpTjBs1zsGZck9TcVlH43sYgk+Xjc9X04r86NGdf18ajUrxKkWGQwa8mvnenAggoTK2tFwko93c0h8gjhfdcpUKCoQdx124RVwZcTkEoXXryuGRwYVaEmuRIPLAKBqc97p1F+aKm5ceKSvwq44XzSuTqHJbMGjc2y1kFEV916R2UPfQP+wc3Eow9lthNyXQJwXvPnMYuWsRRySG4ysGE56rpZcJsNQMbLAvmdRiaCKSAiR95aCP0PWsFQkteR7Eyxmu6S0C1fvUM1HSwZpKFmHQZwR3226GDIfXBxFWTITasQp8d697hcDbnou5tDfTnNAZ68sy8rXwx03BHdtjvQu299jUUADRbSbKMASO0fwdaPxB+g9P1663056736483",
        "classify": "军兵种"
      }],
      labelListSystem: [{
        "id": 1,
        "pid": 4,
        "name": "陆军",
        htFactor: 1,
        "code": "1234",
        "html": "<div class='10:1234Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 24 24' style='enable-background:new 0 0 24 24;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><g><path class='<%=cls%>'  style='fill:<color>' d='M12.5,14c1.4,0,2.5-1.1,2.5-2.5S13.9,9,12.5,9c-1.4,0-2.5,1.1-2.5,2.5S11.1,14,12.5,14z M12.5,10   c0.8,0,1.5,0.7,1.5,1.5S13.3,13,12.5,13S11,12.3,11,11.5S11.7,10,12.5,10z' /><polygon class='<%=cls%>'  style='fill:<color>' points='17,12 12.5,18.4 8,12 2,12 2,13 7.5,13 12.5,20.1 17.5,13 23,13 23,12  ' /></g></svg></div>",
        "htmlLong": "XvZYUm+f1Aw/Mi4RCGzRmSpMpzkje92TSX6ZDZawXZK4UnW819kq47cvZ8p4Zp2Sbp5FYcJnzTxPUchgEXldb+uaaGJGWf4Ig7H7+zGHMih63HAFoLDpzuaG5Iql1J8H+JPrzy5A2+a2F5OpB3P4QVMcOlTl0z2URJEstS7XhIfNFPhXZL/jJLCL85fCBTfhzdp3Ld2xl2D9IXP1vFNL/tyDdHJs+SzCkzkhCxzB4ljJKG4Qkmc/N1k2H7413HVNCl6OK3RZn7f6z7eLuhVFN52FRy1dV9TsoqHl3MX0c5v/9pi/Ly7TEVQYXtVfO9Xb7EFtl89NecwRpVLV+1f54Oboc4ycpOsXiH+eP980e3U3FAgyvNtuZPAsDR8puQB9x2/KkbNaeBxqa/P7To+4lijUmdyNTxRF7tQwoi9e60JAvv4LqyQBzS3bHmozOcOOB0vex5FSNbqaBug/sDd4kXmX6m+5o5zs0lg5Zhfu2CHxpbSNSW5CvbscQAuKMZ3WKA7tNcmCjR3rAHpTjBs1zsGZck9TcVlH43sYgk+Xjc9X04r86NGdf18ajUrxKkWGQwa8mvnenAggoTK2tFwko93c0h8gjhfdcpUKCoQdx124RVwZcTkEoXXryuGRwYVaEmuRIPLAKBqc97p1F+aKm5ceKSvwq44XzSuTqHJbMGjc2y1kFEV916R2UPfQP+wc3Eow9lthNyXQJwXvPnMYuWsRRySG4ysGE56rpZcJsNQMbLAvmdRiaCKSAiR95aCP0PWsFQkteR7Eyxmu6S0C1fvUM1HSwZpKFmHQZwR3226GDIfXBxFWTITasQp8d697hcDbnou5tDfTnNAZ68sy8rXwx03BHdtjvQu299jUUADRbSbKMASO0fwdaPxB+g9P",
        "ver": "10",
        "order": 1,
        "iif": "3",
        "category": "我军",
        "matchCode": "10031000001104000000",
        "geomType": "点",
        "htFactor": 1,
        "htmlShort": "XvZYUm+f1Aw/Mi4RCGzRmSpMpzkje92TSX6ZDZawXZK4UnW819kq47cvZ8p4Zp2Sbp5FYcJnzTxPUchgEXldb+uaaGJGWf4Ig7H7+zGHMih63HAFoLDpzuaG5Iql1J8H+JPrzy5A2+a2F5OpB3P4QVMcOlTl0z2URJEstS7XhIfNFPhXZL/jJLCL85fCBTfhzdp3Ld2xl2D9IXP1vFNL/tyDdHJs+SzCkzkhCxzB4ljJKG4Qkmc/N1k2H7413HVNCl6OK3RZn7f6z7eLuhVFN52FRy1dV9TsoqHl3MX0c5v/9pi/Ly7TEVQYXtVfO9Xb7EFtl89NecwRpVLV+1f54Oboc4ycpOsXiH+eP980e3U3FAgyvNtuZPAsDR8puQB9x2/KkbNaeBxqa/P7To+4lijUmdyNTxRF7tQwoi9e60JAvv4LqyQBzS3bHmozOcOOB0vex5FSNbqaBug/sDd4kXmX6m+5o5zs0lg5Zhfu2CHxpbSNSW5CvbscQAuKMZ3WKA7tNcmCjR3rAHpTjBs1zsGZck9TcVlH43sYgk+Xjc9X04r86NGdf18ajUrxKkWGQwa8mvnenAggoTK2tFwko93c0h8gjhfdcpUKCoQdx124RVwZcTkEoXXryuGRwYVaEmuRIPLAKBqc97p1F+aKm5ceKSvwq44XzSuTqHJbMGjc2y1kFEV916R2UPfQP+wc3Eow9lthNyXQJwXvPnMYuWsRRySG4ysGE56rpZcJsNQMbLAvmdRiaCKSAiR95aCP0PWsFQkteR7Eyxmu6S0C1fvUM1HSwZpKFmHQZwR3226GDIfXBxFWTITasQp8d697hcDbnou5tDfTnNAZ68sy8rXwx03BHdtjvQu299jUUADRbSbKMASO0fwdaPxB+g9P1663056736483",
        "classify": "军兵种"
      }, {
        "id": 1,
        "pid": 4,
        "name": "陆军2",
        htFactor: 2,
        "code": "1234",
        "html": "<div class='10:1234Plot' style='display:block;width:<%=width%>px;height:<%=height%>px'><svg version='1.1' id='图层_1' x='0px' y='0px' viewBox='0 0 24 24' style='enable-background:new 0 0 24 24;' xml:space='preserve' width='<%=width%>' height='<%=height%>'><g><path class='<%=cls%>'  style='fill:<color>' d='M12.5,14c1.4,0,2.5-1.1,2.5-2.5S13.9,9,12.5,9c-1.4,0-2.5,1.1-2.5,2.5S11.1,14,12.5,14z M12.5,10   c0.8,0,1.5,0.7,1.5,1.5S13.3,13,12.5,13S11,12.3,11,11.5S11.7,10,12.5,10z' /><polygon class='<%=cls%>'  style='fill:<color>' points='17,12 12.5,18.4 8,12 2,12 2,13 7.5,13 12.5,20.1 17.5,13 23,13 23,12  ' /></g></svg></div>",
        "htmlLong": "XvZYUm+f1Aw/Mi4RCGzRmSpMpzkje92TSX6ZDZawXZK4UnW819kq47cvZ8p4Zp2Sbp5FYcJnzTxPUchgEXldb+uaaGJGWf4Ig7H7+zGHMih63HAFoLDpzuaG5Iql1J8H+JPrzy5A2+a2F5OpB3P4QVMcOlTl0z2URJEstS7XhIfNFPhXZL/jJLCL85fCBTfhzdp3Ld2xl2D9IXP1vFNL/tyDdHJs+SzCkzkhCxzB4ljJKG4Qkmc/N1k2H7413HVNCl6OK3RZn7f6z7eLuhVFN52FRy1dV9TsoqHl3MX0c5v/9pi/Ly7TEVQYXtVfO9Xb7EFtl89NecwRpVLV+1f54Oboc4ycpOsXiH+eP980e3U3FAgyvNtuZPAsDR8puQB9x2/KkbNaeBxqa/P7To+4lijUmdyNTxRF7tQwoi9e60JAvv4LqyQBzS3bHmozOcOOB0vex5FSNbqaBug/sDd4kXmX6m+5o5zs0lg5Zhfu2CHxpbSNSW5CvbscQAuKMZ3WKA7tNcmCjR3rAHpTjBs1zsGZck9TcVlH43sYgk+Xjc9X04r86NGdf18ajUrxKkWGQwa8mvnenAggoTK2tFwko93c0h8gjhfdcpUKCoQdx124RVwZcTkEoXXryuGRwYVaEmuRIPLAKBqc97p1F+aKm5ceKSvwq44XzSuTqHJbMGjc2y1kFEV916R2UPfQP+wc3Eow9lthNyXQJwXvPnMYuWsRRySG4ysGE56rpZcJsNQMbLAvmdRiaCKSAiR95aCP0PWsFQkteR7Eyxmu6S0C1fvUM1HSwZpKFmHQZwR3226GDIfXBxFWTITasQp8d697hcDbnou5tDfTnNAZ68sy8rXwx03BHdtjvQu299jUUADRbSbKMASO0fwdaPxB+g9P",
        "ver": "10",
        "order": 1,
        "iif": "3",
        "category": "我军",
        "matchCode": "10031000001104000000",
        "geomType": "点",
        "htFactor": 1,
        "htmlShort": "XvZYUm+f1Aw/Mi4RCGzRmSpMpzkje92TSX6ZDZawXZK4UnW819kq47cvZ8p4Zp2Sbp5FYcJnzTxPUchgEXldb+uaaGJGWf4Ig7H7+zGHMih63HAFoLDpzuaG5Iql1J8H+JPrzy5A2+a2F5OpB3P4QVMcOlTl0z2URJEstS7XhIfNFPhXZL/jJLCL85fCBTfhzdp3Ld2xl2D9IXP1vFNL/tyDdHJs+SzCkzkhCxzB4ljJKG4Qkmc/N1k2H7413HVNCl6OK3RZn7f6z7eLuhVFN52FRy1dV9TsoqHl3MX0c5v/9pi/Ly7TEVQYXtVfO9Xb7EFtl89NecwRpVLV+1f54Oboc4ycpOsXiH+eP980e3U3FAgyvNtuZPAsDR8puQB9x2/KkbNaeBxqa/P7To+4lijUmdyNTxRF7tQwoi9e60JAvv4LqyQBzS3bHmozOcOOB0vex5FSNbqaBug/sDd4kXmX6m+5o5zs0lg5Zhfu2CHxpbSNSW5CvbscQAuKMZ3WKA7tNcmCjR3rAHpTjBs1zsGZck9TcVlH43sYgk+Xjc9X04r86NGdf18ajUrxKkWGQwa8mvnenAggoTK2tFwko93c0h8gjhfdcpUKCoQdx124RVwZcTkEoXXryuGRwYVaEmuRIPLAKBqc97p1F+aKm5ceKSvwq44XzSuTqHJbMGjc2y1kFEV916R2UPfQP+wc3Eow9lthNyXQJwXvPnMYuWsRRySG4ysGE56rpZcJsNQMbLAvmdRiaCKSAiR95aCP0PWsFQkteR7Eyxmu6S0C1fvUM1HSwZpKFmHQZwR3226GDIfXBxFWTITasQp8d697hcDbnou5tDfTnNAZ68sy8rXwx03BHdtjvQu299jUUADRbSbKMASO0fwdaPxB+g9P1663056736483",
        "classify": "军兵种"
      }]
    }
  },
  created () {
    this.plotTreeList = this.filterTreeList(plotTreeList, [
      { key: 'handleList', value: [{ svg: svgConfig.plotTreeItemHideBtn, key: 'hide' }] },
      { key: 'stateList', value: ['disabled'] },
    ])
    setTimeout(() => {
      this.$refs.tsbhPlot.setPlotName('你好')
      this.$refs.tsbhPlot.refreshTreeDataState()
    }, 3000)
  },
  methods: {
    temporaryPlotEventListener (val) {
      console.log(val);
    },
    labelManagementEventListener (val) {
      console.log('标号管理弹窗事件监听', val);
      if (val.type == "treeListCreate") {
        this.tsbhTextPopupFlag = true
        this.tellTreeListType = "create"
        this.tsbhTextPopupTitle = "创建分类"
        this.tsbhTextPopupValue = ""
      } else if (val.type == "treeListRename") {
        this.tsbhTextPopupFlag = "rename"
        this.tsbhTextPopupTitle = "修改分类"
        this.tsbhTextPopupValue = val.val.name
      }
    },
    plotCommonEventListener (val) {
      console.log(val)
      // if (val.type == 'searchLabel') {
      //   this.searchPointList = true
      // } else if (val.type == 'inputClear') {
      //   this.searchPointList = false
      // }
    },
    testClick () {
      this.defaultAttribute = {
        layerTransparency: Math.round(Math.random() * 100)
      }
      this.testif = true
    },
    layersAttributeEventListener (val) {
      console.log(val)
      // this.testif = false
    },
    getTsbhPlotData () {
      console.log(this.$refs.tsbhPlot.getTsbhPlotData())
      this.$refs.tsbhPlot.setTsbhPlotData([])
    },
    filterTreeList (list, keyValueList) {
      return list.map(item => {
        keyValueList.forEach(v => {
          item[v.key] = v.value
        })
        if (item.children && item.children.length > 0) {
          item.children = this.filterTreeList(item.children, keyValueList)
        }
        return item
      })
    },
    plotManageEventListener (val) {
      console.log(val)
    },
    openTsbhLabelManagement () {
      console.log('打开弹窗');
      this.tsbhLabelManagementFlag = true
    },
    closeTsbhLabelManagement () {
      console.log('关闭弹窗');
      this.tsbhLabelManagementFlag = false
    },
    addTypeToWorkLibrary (data) {
      console.log('添加分类到工作区', data);
    },
    addIconToWorkLibrary (data) {
      console.log('添加图标到工作区', data);
    },
    // typeCreateOrRename (data, type) {
    //   this.tsbhTextPopupFlag = true
    //   this.tellTreeListType = type
    //   if (data.name) {
    //     if (type == 'create') {
    //       this.tsbhTextPopupTitle = "创建分类"
    //       this.tsbhTextPopupValue = ""
    //     } else if (type == 'rename') {
    //       this.tsbhTextPopupTitle = "修改分类"
    //       this.tsbhTextPopupValue = data.name
    //     }
    //   }
    // },
    submitTypeName (name) {
      this.tsbhTextPopupFlag = false
      this.tellTreeListTypeName = name
    },
    closeTypePopop () {
      this.tsbhTextPopupFlag = false
    },
  }
}
</script>

<style lang="scss" scoped>
.tsbhLabelManagement {
  position: fixed;
  left: 600px;
  top: 100px;
}
.tsbhTextPopup {
  position: fixed;
  left: 1500px;
  top: 100px;
}
.tsbhPlot {
  height: 800px;
}
.tsbhSavePlot {
  position: fixed;
  left: 1000px;
  top: 800px;
}
</style>