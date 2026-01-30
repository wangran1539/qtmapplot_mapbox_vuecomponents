<template>
  <div class="qtabout">
    <qtSitumitionPlanBroadcastControl class="qtSitumitionPlanBroadcastControl" />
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
    <!-- <div class="tsbhSavePlot">
      <tsbhSavePlot @temporaryPlotEventListener="temporaryPlotEventListener"
                    :temporaryPlotTreeData="labelLibraryDataSystem"></tsbhSavePlot>
    </div> -->

    <div class="qtPrint">
      <qtPrint />
    </div>
    <div class="timeEditMain" :style="`width:calc(${timeEditMainWidth} - 480px);height:${timeEditMainHeight};left:470px;`" v-if="isShowTimeEditMain">
      <div class="timeEditMainLeft">
        <qtSelect class="tsbhLabelAttributeContainerCommonNameSelect mgb"
          v-if="isShowTimeEditTabelType"
          :selectList="selectList"
          @change="typeChangeEvent"
          v-model="selectType" />
        排序
        <qtSelect class="tsbhLabelAttributeContainerCommonNameSelect mgb"
          :selectList="selectSortList"
          @change="sortChangeEvent"
          v-model="selectSort" />
        筛选
        <qtSelect class="tsbhLabelAttributeContainerCommonNameSelect mgb"
          :selectList="selectCountryList"
          :isMoreChoose="true"
          @change="countryChangeEvent"
          v-model="selectCountry" />
        <qtSelect class="tsbhLabelAttributeContainerCommonNameSelect mgb"
          :selectList="selectTypeList"
          @change="typeChooseChangeEvent"
          v-model="selectTypeChoose" />
        <qtSelect class="tsbhLabelAttributeContainerCommonNameSelect"
          :selectList="selectStageList"
          @change="stageChangeEvent"
          v-model="selectStage" />
      </div>
      <div class="timeEditMainRight">
        <tsbhStudioEditorEditor :studioData="videoData" :isShowMoudel="isShowMoudel" :isShowRadio="isShowRadio"
        :http="http"
          class="tsbhStudioEditorEditor" />
      </div>
    </div>
  </div>
</template>

<script>
import plotTreeList from './plotTreeList.json'
import svgConfig from '../../plugins/svgConfig'
import standardClassification from "../../plugins/tsbhPlotLibrary/components/standardClassification.json"
import tsbhStudioEditorEditor from '../../plugins/tsbhStudioEditor/editor.vue'
import videoData from './newVideoData.js'

export default {
  components: {
    tsbhStudioEditorEditor
  },
  data () {
    return {
      videoData,
      searchPointList: false,
      defaultAttribute: {},
      testif: false,
      plotTreeList: [],
      actionTreeList: [
        {
          "createTime": 1663224109000,
          "children": [
            {
              "children": [],
              "sourceUser": "admin",
              "name": "声音1",
              "manageId": "7e09686ff9d9cb4489ec86989cf3024a",
              "pid": null,
              "createUser": "admin",
              "id": "a8ea7bcbbc4c4432abe97913b81f0d1e",
              "attr": null,
              "nodeType": "audio",
              "order": 2,
              "handleList": [
                {
                  "svg": "\n    <svg version=\"1.1\" id=\"图层_1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\" viewBox=\"0 0 64 64\" style=\"enable-background:new 0 0 64 64;\" xml:space=\"preserve\">\n      <style type=\"text/css\">\n      .plotTreeItemHideBtn0{fill:#0D5DA4;}\n      .plotTreeItemHideBtn1{fill-rule:evenodd;clip-rule:evenodd;fill:#0D5DA4;}\n      .plotTreeItemHideBtn2{opacity:0.3;fill:#0D5DA4;enable-background:new    ;}\n      .plotTreeItemHideBtn3{opacity:0.5;fill:#FFFFFF;}\n      .plotTreeItemHideBtn4{fill:#FFFFFF;}\n      .plotTreeItemHideBtn5{opacity:0.3;fill:#0D5DA4;}\n    </style>\n      <path class=\"plotTreeItemHideBtn0\" d=\"M32,12.1c-19.6,0-27,19.6-27,19.6s7.4,19.6,27,19.6s27-19.6,27-19.6S51.6,12.1,32,12.1z M32,48\n      C17.7,48,10.5,36.5,8.2,31.8c2.3-4.6,9.6-16.2,23.8-16.2c14.3,0,21.5,11.5,23.8,16.2C53.5,36.4,46.2,48,32,48z\" />\n    </svg>\n  ",
                  "key": "hide"
                },
                {
                  "svg": "\n    <svg version=\"1.1\" id=\"图层_1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\"\n    viewBox=\"0 0 64 64\" style=\"enable-background:new 0 0 64 64;\" xml:space=\"preserve\">\n    <style type=\"text/css\">\n    .plot0{fill:#0D5DA4;}\n    .plot1{fill-rule:evenodd;clip-rule:evenodd;fill:#0D5DA4;}\n    </style>\n    <path class=\"plot0\" d=\"M32.2,10.4l12.7,5.6l2.9,1.1l2.7-1.3l3.8-1.8v36.4l-6.9,3.3l-12.7-5.6l-2.9-1.1l-2.7,1.3l-10.7,5.4l-8.7-3.8V13\n    l6.2,2.7l2.9,1.1l2.7-1.3L32.2,10.4 M61,3L47.6,9.7L32,3L18.6,9.7L3,3v51.3L18.6,61L32,54.3L47.6,61L61,54.3V3L61,3L61,3L61,3z\"/>\n    <path class=\"plot1\" d=\"M6,36.7l0.8,14.1l9.8,8.2c1.8-3.1,6.1-10,11.3-13s13-7,13-7v5l12-14l-18.6,2.5l4.6,2.2c0,0-9,3.9-16.2,4.5\n    C15.4,39.9,14.1,39.8,6,36.7\"/>\n    <rect x=\"18.8\" y=\"26.9\" class=\"plot0\" width=\"3.2\" height=\"15\"/>\n    <path class=\"plot0\" d=\"M39,29.2H18.8v-11H39V29.2z\"/>\n    </svg>\n  "
                }
              ],
              "playTime": 2.0,
              "iconList": [svgConfig.actionPath],
              "stateList": [
                "disabled"
              ],
              "isExpand": true
            },
            {
              "children": [],
              "sourceUser": "admin",
              "name": "无人机A",
              "manageId": "7e09686ff9d9cb4489ec86989cf3024a",
              "pid": null,
              "createUser": "admin",
              "id": "a8ea7bcbbc4c4432abe97913b81f0d1e",
              "attr": null,
              "nodeType": "action",
              "order": 2,
              "handleList": [
                {
                  "svg": "\n    <svg version=\"1.1\" id=\"图层_1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\" viewBox=\"0 0 64 64\" style=\"enable-background:new 0 0 64 64;\" xml:space=\"preserve\">\n      <style type=\"text/css\">\n      .plotTreeItemHideBtn0{fill:#0D5DA4;}\n      .plotTreeItemHideBtn1{fill-rule:evenodd;clip-rule:evenodd;fill:#0D5DA4;}\n      .plotTreeItemHideBtn2{opacity:0.3;fill:#0D5DA4;enable-background:new    ;}\n      .plotTreeItemHideBtn3{opacity:0.5;fill:#FFFFFF;}\n      .plotTreeItemHideBtn4{fill:#FFFFFF;}\n      .plotTreeItemHideBtn5{opacity:0.3;fill:#0D5DA4;}\n    </style>\n      <path class=\"plotTreeItemHideBtn0\" d=\"M32,12.1c-19.6,0-27,19.6-27,19.6s7.4,19.6,27,19.6s27-19.6,27-19.6S51.6,12.1,32,12.1z M32,48\n      C17.7,48,10.5,36.5,8.2,31.8c2.3-4.6,9.6-16.2,23.8-16.2c14.3,0,21.5,11.5,23.8,16.2C53.5,36.4,46.2,48,32,48z\" />\n    </svg>\n  ",
                  "key": "hide"
                },
                {
                  "svg": "\n    <svg version=\"1.1\" id=\"图层_1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\"\n    viewBox=\"0 0 64 64\" style=\"enable-background:new 0 0 64 64;\" xml:space=\"preserve\">\n    <style type=\"text/css\">\n    .plot0{fill:#0D5DA4;}\n    .plot1{fill-rule:evenodd;clip-rule:evenodd;fill:#0D5DA4;}\n    </style>\n    <path class=\"plot0\" d=\"M32.2,10.4l12.7,5.6l2.9,1.1l2.7-1.3l3.8-1.8v36.4l-6.9,3.3l-12.7-5.6l-2.9-1.1l-2.7,1.3l-10.7,5.4l-8.7-3.8V13\n    l6.2,2.7l2.9,1.1l2.7-1.3L32.2,10.4 M61,3L47.6,9.7L32,3L18.6,9.7L3,3v51.3L18.6,61L32,54.3L47.6,61L61,54.3V3L61,3L61,3L61,3z\"/>\n    <path class=\"plot1\" d=\"M6,36.7l0.8,14.1l9.8,8.2c1.8-3.1,6.1-10,11.3-13s13-7,13-7v5l12-14l-18.6,2.5l4.6,2.2c0,0-9,3.9-16.2,4.5\n    C15.4,39.9,14.1,39.8,6,36.7\"/>\n    <rect x=\"18.8\" y=\"26.9\" class=\"plot0\" width=\"3.2\" height=\"15\"/>\n    <path class=\"plot0\" d=\"M39,29.2H18.8v-11H39V29.2z\"/>\n    </svg>\n  "
                }
              ],
              "playTime": 2.0,
              "iconList": [svgConfig.actionPath],
              "stateList": [
                "disabled"
              ],
              "isExpand": true
            },
            {
              "createTime": 1663225752301,
              "children": [
                {
                  "children": [],
                  "sourceUser": "admin",
                  "name": "声音2",
                  "manageId": "6fc0a5b224b393fb29d9798a40395a2c",
                  "pid": "e291c9a04f174294b5b17af867757441",
                  "createUser": "admin",
                  "id": "ac9d611f0ec74b84b7e22452820e7579",
                  "attr": null,
                  "nodeType": "audio",
                  "order": 1,
                  "handleList": [
                    {
                      "svg": "\n    <svg version=\"1.1\" id=\"图层_1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\" viewBox=\"0 0 64 64\" style=\"enable-background:new 0 0 64 64;\" xml:space=\"preserve\">\n      <style type=\"text/css\">\n      .plotTreeItemHideBtn0{fill:#0D5DA4;}\n      .plotTreeItemHideBtn1{fill-rule:evenodd;clip-rule:evenodd;fill:#0D5DA4;}\n      .plotTreeItemHideBtn2{opacity:0.3;fill:#0D5DA4;enable-background:new    ;}\n      .plotTreeItemHideBtn3{opacity:0.5;fill:#FFFFFF;}\n      .plotTreeItemHideBtn4{fill:#FFFFFF;}\n      .plotTreeItemHideBtn5{opacity:0.3;fill:#0D5DA4;}\n    </style>\n      <path class=\"plotTreeItemHideBtn0\" d=\"M32,12.1c-19.6,0-27,19.6-27,19.6s7.4,19.6,27,19.6s27-19.6,27-19.6S51.6,12.1,32,12.1z M32,48\n      C17.7,48,10.5,36.5,8.2,31.8c2.3-4.6,9.6-16.2,23.8-16.2c14.3,0,21.5,11.5,23.8,16.2C53.5,36.4,46.2,48,32,48z\" />\n    </svg>\n  ",
                      "key": "hide"
                    },
                    {
                      "svg": "\n    <svg version=\"1.1\" id=\"图层_1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\"\n    viewBox=\"0 0 64 64\" style=\"enable-background:new 0 0 64 64;\" xml:space=\"preserve\">\n    <style type=\"text/css\">\n    .plot0{fill:#0D5DA4;}\n    .plot1{fill-rule:evenodd;clip-rule:evenodd;fill:#0D5DA4;}\n    </style>\n    <path class=\"plot0\" d=\"M32.2,10.4l12.7,5.6l2.9,1.1l2.7-1.3l3.8-1.8v36.4l-6.9,3.3l-12.7-5.6l-2.9-1.1l-2.7,1.3l-10.7,5.4l-8.7-3.8V13\n    l6.2,2.7l2.9,1.1l2.7-1.3L32.2,10.4 M61,3L47.6,9.7L32,3L18.6,9.7L3,3v51.3L18.6,61L32,54.3L47.6,61L61,54.3V3L61,3L61,3L61,3z\"/>\n    <path class=\"plot1\" d=\"M6,36.7l0.8,14.1l9.8,8.2c1.8-3.1,6.1-10,11.3-13s13-7,13-7v5l12-14l-18.6,2.5l4.6,2.2c0,0-9,3.9-16.2,4.5\n    C15.4,39.9,14.1,39.8,6,36.7\"/>\n    <rect x=\"18.8\" y=\"26.9\" class=\"plot0\" width=\"3.2\" height=\"15\"/>\n    <path class=\"plot0\" d=\"M39,29.2H18.8v-11H39V29.2z\"/>\n    </svg>\n  "
                    }
                  ],
                  "playTime": 2.0,
                  "iconList": [svgConfig.actionPath],
                  "stateList": [
                    "disabled"
                  ]
                },
                {
                  "children": [],
                  "sourceUser": "admin",
                  "name": "卫星1",
                  "manageId": "6fc0a5b224b393fb29d9798a40395a2c",
                  "pid": "e291c9a04f174294b5b17af867757441",
                  "createUser": "admin",
                  "id": "ac9d611f0ec74b84b7e22452820e7579",
                  "attr": null,
                  "nodeType": "action",
                  "order": 1,
                  "handleList": [
                    {
                      "svg": "\n    <svg version=\"1.1\" id=\"图层_1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\" viewBox=\"0 0 64 64\" style=\"enable-background:new 0 0 64 64;\" xml:space=\"preserve\">\n      <style type=\"text/css\">\n      .plotTreeItemHideBtn0{fill:#0D5DA4;}\n      .plotTreeItemHideBtn1{fill-rule:evenodd;clip-rule:evenodd;fill:#0D5DA4;}\n      .plotTreeItemHideBtn2{opacity:0.3;fill:#0D5DA4;enable-background:new    ;}\n      .plotTreeItemHideBtn3{opacity:0.5;fill:#FFFFFF;}\n      .plotTreeItemHideBtn4{fill:#FFFFFF;}\n      .plotTreeItemHideBtn5{opacity:0.3;fill:#0D5DA4;}\n    </style>\n      <path class=\"plotTreeItemHideBtn0\" d=\"M32,12.1c-19.6,0-27,19.6-27,19.6s7.4,19.6,27,19.6s27-19.6,27-19.6S51.6,12.1,32,12.1z M32,48\n      C17.7,48,10.5,36.5,8.2,31.8c2.3-4.6,9.6-16.2,23.8-16.2c14.3,0,21.5,11.5,23.8,16.2C53.5,36.4,46.2,48,32,48z\" />\n    </svg>\n  ",
                      "key": "hide"
                    },
                    {
                      "svg": "\n    <svg version=\"1.1\" id=\"图层_1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\"\n    viewBox=\"0 0 64 64\" style=\"enable-background:new 0 0 64 64;\" xml:space=\"preserve\">\n    <style type=\"text/css\">\n    .plot0{fill:#0D5DA4;}\n    .plot1{fill-rule:evenodd;clip-rule:evenodd;fill:#0D5DA4;}\n    </style>\n    <path class=\"plot0\" d=\"M32.2,10.4l12.7,5.6l2.9,1.1l2.7-1.3l3.8-1.8v36.4l-6.9,3.3l-12.7-5.6l-2.9-1.1l-2.7,1.3l-10.7,5.4l-8.7-3.8V13\n    l6.2,2.7l2.9,1.1l2.7-1.3L32.2,10.4 M61,3L47.6,9.7L32,3L18.6,9.7L3,3v51.3L18.6,61L32,54.3L47.6,61L61,54.3V3L61,3L61,3L61,3z\"/>\n    <path class=\"plot1\" d=\"M6,36.7l0.8,14.1l9.8,8.2c1.8-3.1,6.1-10,11.3-13s13-7,13-7v5l12-14l-18.6,2.5l4.6,2.2c0,0-9,3.9-16.2,4.5\n    C15.4,39.9,14.1,39.8,6,36.7\"/>\n    <rect x=\"18.8\" y=\"26.9\" class=\"plot0\" width=\"3.2\" height=\"15\"/>\n    <path class=\"plot0\" d=\"M39,29.2H18.8v-11H39V29.2z\"/>\n    </svg>\n  "
                    }
                  ],
                  "playTime": 2.0,
                  "iconList": [svgConfig.actionPath],
                  "stateList": [
                    "disabled"
                  ]
                }
              ],
              "name": "阶段1-1",
              "pid": "d220f9dd02d7466aba343f567296955a",
              "createUser": "admin",
              "id": "6fc0a5b224b393fb29d9798a40395a2c",
              "type": 1,
              "nodeType": "stage",
              "order": 2,
              "status": 1,
              "handleList": [
                {
                  "svg": "\n    <svg version=\"1.1\" id=\"图层_1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\" viewBox=\"0 0 64 64\" style=\"enable-background:new 0 0 64 64;\" xml:space=\"preserve\">\n      <style type=\"text/css\">\n      .plotTreeItemHideBtn0{fill:#0D5DA4;}\n      .plotTreeItemHideBtn1{fill-rule:evenodd;clip-rule:evenodd;fill:#0D5DA4;}\n      .plotTreeItemHideBtn2{opacity:0.3;fill:#0D5DA4;enable-background:new    ;}\n      .plotTreeItemHideBtn3{opacity:0.5;fill:#FFFFFF;}\n      .plotTreeItemHideBtn4{fill:#FFFFFF;}\n      .plotTreeItemHideBtn5{opacity:0.3;fill:#0D5DA4;}\n    </style>\n      <path class=\"plotTreeItemHideBtn0\" d=\"M32,12.1c-19.6,0-27,19.6-27,19.6s7.4,19.6,27,19.6s27-19.6,27-19.6S51.6,12.1,32,12.1z M32,48\n      C17.7,48,10.5,36.5,8.2,31.8c2.3-4.6,9.6-16.2,23.8-16.2c14.3,0,21.5,11.5,23.8,16.2C53.5,36.4,46.2,48,32,48z\" />\n    </svg>\n  ",
                  "key": "hide"
                },
                {
                  "svg": "\n    <svg version=\"1.1\" id=\"图层_1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\"\n    viewBox=\"0 0 64 64\" style=\"enable-background:new 0 0 64 64;\" xml:space=\"preserve\">\n    <style type=\"text/css\">\n    .plot0{fill:#0D5DA4;}\n    .plot1{fill-rule:evenodd;clip-rule:evenodd;fill:#0D5DA4;}\n    </style>\n    <path class=\"plot0\" d=\"M32.2,10.4l12.7,5.6l2.9,1.1l2.7-1.3l3.8-1.8v36.4l-6.9,3.3l-12.7-5.6l-2.9-1.1l-2.7,1.3l-10.7,5.4l-8.7-3.8V13\n    l6.2,2.7l2.9,1.1l2.7-1.3L32.2,10.4 M61,3L47.6,9.7L32,3L18.6,9.7L3,3v51.3L18.6,61L32,54.3L47.6,61L61,54.3V3L61,3L61,3L61,3z\"/>\n    <path class=\"plot1\" d=\"M6,36.7l0.8,14.1l9.8,8.2c1.8-3.1,6.1-10,11.3-13s13-7,13-7v5l12-14l-18.6,2.5l4.6,2.2c0,0-9,3.9-16.2,4.5\n    C15.4,39.9,14.1,39.8,6,36.7\"/>\n    <rect x=\"18.8\" y=\"26.9\" class=\"plot0\" width=\"3.2\" height=\"15\"/>\n    <path class=\"plot0\" d=\"M39,29.2H18.8v-11H39V29.2z\"/>\n    </svg>\n  "
                }
              ],
              "playTime": 2.0,
              "iconList": [svgConfig.actionPath],
              "stateList": [
                "disabled"
              ]
            }
          ],
          "name": "阶段1",
          "pid": null,
          "createUser": null,
          "id": "d220f9dd02d7466aba343f567296955a",
          "type": 1,
          "nodeType": "stage",
          "order": 1,
          "status": 1,
          "handleList": [
            {
              "svg": "\n    <svg version=\"1.1\" id=\"图层_1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\" viewBox=\"0 0 64 64\" style=\"enable-background:new 0 0 64 64;\" xml:space=\"preserve\">\n      <style type=\"text/css\">\n      .plotTreeItemHideBtn0{fill:#0D5DA4;}\n      .plotTreeItemHideBtn1{fill-rule:evenodd;clip-rule:evenodd;fill:#0D5DA4;}\n      .plotTreeItemHideBtn2{opacity:0.3;fill:#0D5DA4;enable-background:new    ;}\n      .plotTreeItemHideBtn3{opacity:0.5;fill:#FFFFFF;}\n      .plotTreeItemHideBtn4{fill:#FFFFFF;}\n      .plotTreeItemHideBtn5{opacity:0.3;fill:#0D5DA4;}\n    </style>\n      <path class=\"plotTreeItemHideBtn0\" d=\"M32,12.1c-19.6,0-27,19.6-27,19.6s7.4,19.6,27,19.6s27-19.6,27-19.6S51.6,12.1,32,12.1z M32,48\n      C17.7,48,10.5,36.5,8.2,31.8c2.3-4.6,9.6-16.2,23.8-16.2c14.3,0,21.5,11.5,23.8,16.2C53.5,36.4,46.2,48,32,48z\" />\n    </svg>\n  ",
              "key": "hide"
            },
            {
              "svg": "\n    <svg version=\"1.1\" id=\"图层_1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\"\n    viewBox=\"0 0 64 64\" style=\"enable-background:new 0 0 64 64;\" xml:space=\"preserve\">\n    <style type=\"text/css\">\n    .plot0{fill:#0D5DA4;}\n    .plot1{fill-rule:evenodd;clip-rule:evenodd;fill:#0D5DA4;}\n    </style>\n    <path class=\"plot0\" d=\"M32.2,10.4l12.7,5.6l2.9,1.1l2.7-1.3l3.8-1.8v36.4l-6.9,3.3l-12.7-5.6l-2.9-1.1l-2.7,1.3l-10.7,5.4l-8.7-3.8V13\n    l6.2,2.7l2.9,1.1l2.7-1.3L32.2,10.4 M61,3L47.6,9.7L32,3L18.6,9.7L3,3v51.3L18.6,61L32,54.3L47.6,61L61,54.3V3L61,3L61,3L61,3z\"/>\n    <path class=\"plot1\" d=\"M6,36.7l0.8,14.1l9.8,8.2c1.8-3.1,6.1-10,11.3-13s13-7,13-7v5l12-14l-18.6,2.5l4.6,2.2c0,0-9,3.9-16.2,4.5\n    C15.4,39.9,14.1,39.8,6,36.7\"/>\n    <rect x=\"18.8\" y=\"26.9\" class=\"plot0\" width=\"3.2\" height=\"15\"/>\n    <path class=\"plot0\" d=\"M39,29.2H18.8v-11H39V29.2z\"/>\n    </svg>\n  "
            }
          ],
          "playTime": 2.0,
          "iconList": [svgConfig.actionPath],
          "stateList": [
            "disabled"
          ],
          "isExpand": true
        }
      ],//行动方案编辑中行动列表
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
      labelLibraryDataSystem1: [
        {
          "id": 436,
          "pid": null,
          "name": "组合标号库",
          "order": 3,
          "children": [
            {
              "id": 437,
              "pid": 436,
              "name": "组合标号",
              "order": 1,
              "children": [],
              "last": true,
              "childPlot": []
            },
            {
              "id": 503,
              "pid": 436,
              "name": "辅助标号",
              "order": 3,
              "children": [],
              "last": true,
              "childPlot": []
            }
          ],
          "last": false,
          "childPlot": []
        },
        {
          "id": 447,
          "pid": null,
          "name": "我军标号",
          "order": 4,
          "children": [
            {
              "id": 448,
              "pid": 447,
              "name": "单位与人员",
              "order": 1,
              "children": [
                {
                  "id": 449,
                  "pid": 448,
                  "name": "军兵种、专业兵",
                  "order": 1,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 450,
                  "pid": 448,
                  "name": "指挥机构",
                  "order": 2,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 451,
                  "pid": 448,
                  "name": "级别与人员",
                  "order": 3,
                  "children": [],
                  "last": true,
                  "childPlot": []
                }
              ],
              "last": false,
              "childPlot": []
            },
            {
              "id": 452,
              "pid": 447,
              "name": "装备与设施",
              "order": 2,
              "children": [
                {
                  "id": 453,
                  "pid": 452,
                  "name": "轻武器",
                  "order": 1,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 454,
                  "pid": 452,
                  "name": "火炮",
                  "order": 2,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 455,
                  "pid": 452,
                  "name": "导弹",
                  "order": 3,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 456,
                  "pid": 452,
                  "name": "战斗车辆与指挥车辆",
                  "order": 4,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 457,
                  "pid": 452,
                  "name": "舰、艇、船",
                  "order": 5,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 458,
                  "pid": 452,
                  "name": "航空器",
                  "order": 6,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 459,
                  "pid": 452,
                  "name": "航天器",
                  "order": 7,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 460,
                  "pid": 452,
                  "name": "侦查情报装备与设施",
                  "order": 8,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 461,
                  "pid": 452,
                  "name": "机要装备与设施",
                  "order": 9,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 462,
                  "pid": 452,
                  "name": "通信、指挥信息系统装备与设施",
                  "order": 10,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 463,
                  "pid": 452,
                  "name": "雷达",
                  "order": 11,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 464,
                  "pid": 452,
                  "name": "水生、声测装备与设施",
                  "order": 12,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 465,
                  "pid": 452,
                  "name": "电子对抗装备与设施",
                  "order": 13,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 466,
                  "pid": 452,
                  "name": "网络战装备与设施",
                  "order": 14,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 467,
                  "pid": 452,
                  "name": "工程装备与设施",
                  "order": 15,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 468,
                  "pid": 452,
                  "name": "防化装备与设施",
                  "order": 16,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 469,
                  "pid": 452,
                  "name": "测绘导航、气象水文装备",
                  "order": 17,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 470,
                  "pid": 452,
                  "name": "后勤装备保障装备与设施",
                  "order": 18,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 471,
                  "pid": 452,
                  "name": "舆论战、心理战、法律战装备与设施",
                  "order": 19,
                  "children": [],
                  "last": true,
                  "childPlot": []
                }
              ],
              "last": false,
              "childPlot": []
            },
            {
              "id": 472,
              "pid": 447,
              "name": "联合作战部与行动",
              "order": 3,
              "children": [
                {
                  "id": 473,
                  "pid": 472,
                  "name": "诸军兵种行动、输送、侦查、警戒",
                  "order": 1,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 474,
                  "pid": 472,
                  "name": "联合作战部署",
                  "order": 2,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 475,
                  "pid": 472,
                  "name": "联合作战行动",
                  "order": 3,
                  "children": [],
                  "last": true,
                  "childPlot": []
                }
              ],
              "last": false,
              "childPlot": []
            },
            {
              "id": 476,
              "pid": 447,
              "name": "陆军作战部署的地面作战行动",
              "order": 4,
              "children": [
                {
                  "id": 477,
                  "pid": 476,
                  "name": "陆军作战部署",
                  "order": 1,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 478,
                  "pid": 476,
                  "name": "地面作战行动",
                  "order": 2,
                  "children": [],
                  "last": true,
                  "childPlot": []
                }
              ],
              "last": false,
              "childPlot": []
            },
            {
              "id": 479,
              "pid": 447,
              "name": "海军作战部署与海上作战行动",
              "order": 5,
              "children": [
                {
                  "id": 480,
                  "pid": 479,
                  "name": "海军作战部署",
                  "order": 1,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 481,
                  "pid": 479,
                  "name": "海上作战行动",
                  "order": 2,
                  "children": [],
                  "last": true,
                  "childPlot": []
                }
              ],
              "last": false,
              "childPlot": []
            },
            {
              "id": 482,
              "pid": 447,
              "name": "空军作战部与空军作战行动",
              "order": 6,
              "children": [
                {
                  "id": 483,
                  "pid": 482,
                  "name": "空军作战部署",
                  "order": 1,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 484,
                  "pid": 482,
                  "name": "空中作战行动",
                  "order": 2,
                  "children": [],
                  "last": true,
                  "childPlot": []
                }
              ],
              "last": false,
              "childPlot": []
            },
            {
              "id": 485,
              "pid": 447,
              "name": "火箭军作战部署与作战行动",
              "order": 7,
              "children": [
                {
                  "id": 486,
                  "pid": 485,
                  "name": "火箭军作战部署",
                  "order": 1,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 487,
                  "pid": 485,
                  "name": "火箭军作战行动",
                  "order": 2,
                  "children": [],
                  "last": true,
                  "childPlot": []
                }
              ],
              "last": false,
              "childPlot": []
            },
            {
              "id": 488,
              "pid": 447,
              "name": "航天力量作战部署与作战行动",
              "order": 8,
              "children": [
                {
                  "id": 489,
                  "pid": 488,
                  "name": "航天力量作战部署",
                  "order": 1,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 490,
                  "pid": 488,
                  "name": "航天力量作战行动",
                  "order": 2,
                  "children": [],
                  "last": true,
                  "childPlot": []
                }
              ],
              "last": false,
              "childPlot": []
            },
            {
              "id": 491,
              "pid": 447,
              "name": "后勤、装备保障部署与行动",
              "order": 9,
              "children": [
                {
                  "id": 492,
                  "pid": 491,
                  "name": "后勤、装备保障部署",
                  "order": 1,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 493,
                  "pid": 491,
                  "name": "后勤、装备保障行动",
                  "order": 2,
                  "children": [],
                  "last": true,
                  "childPlot": []
                }
              ],
              "last": false,
              "childPlot": []
            },
            {
              "id": 494,
              "pid": 447,
              "name": "舆论战、心理战、法律战部署与行动",
              "order": 10,
              "children": [
                {
                  "id": 495,
                  "pid": 494,
                  "name": "舆论战、心理战、法律战部署",
                  "order": 1,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 496,
                  "pid": 494,
                  "name": "舆论战、心理战、法律战行动",
                  "order": 2,
                  "children": [],
                  "last": true,
                  "childPlot": []
                }
              ],
              "last": false,
              "childPlot": []
            },
            {
              "id": 497,
              "pid": 447,
              "name": "人民防空部署与行动",
              "order": 11,
              "children": [
                {
                  "id": 498,
                  "pid": 497,
                  "name": "人民防空部署",
                  "order": 1,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 499,
                  "pid": 497,
                  "name": "人民防空行动",
                  "order": 2,
                  "children": [],
                  "last": true,
                  "childPlot": []
                }
              ],
              "last": false,
              "childPlot": []
            },
            {
              "id": 500,
              "pid": 447,
              "name": "自定义",
              "order": 12,
              "children": [
                {
                  "id": 501,
                  "pid": 500,
                  "name": "新增",
                  "order": 1,
                  "children": [],
                  "last": true,
                  "childPlot": []
                },
                {
                  "id": 502,
                  "pid": 500,
                  "name": "通用",
                  "order": 2,
                  "children": [],
                  "last": true,
                  "childPlot": []
                }
              ],
              "last": false,
              "childPlot": []
            }
          ],
          "last": false,
          "childPlot": []
        }
      ],
      plotPanelList:
        [
          {
            "id": 5938,
            "pid": 437,
            "name": "红方对绿方航母编队从后侧实施战略牵制",
            "code": "hfdlfhmbdchfcsszlqz",
            "html": "<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 46.16 21.93\" xml:space=\"preserve\">\n\t\t<line style=\"fill:none;stroke:#008000;stroke-miterlimit:10;\" x1=\"9\" y1=\"10.63\" x2=\"3.61\" y2=\"7.48\"/>\n\t\t<polygon style=\"fill:#008000;\" points=\"3.77,9.21 0,5.64 5.07,6.62 3.71,7.56 \t\t\"/>\n\t\t<polygon class=\"<%=cls%>\" style=\"fill:<color>;\" points=\"42.61,3.85 46.16,0 45.13,5.16 44.28,3.56 \t\t\"/>\n\t\t<path class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-width:0.6;stroke-miterlimit:10;\" d=\"M43.26,12.83c-0.8,1.57-2.78,2.21-4.35,1.41s-2.21-2.78-1.41-4.35s2.78-2.21,4.35-1.41l0,0\n\t\t\tC43.43,9.28,44.09,11.21,43.26,12.83L43.26,12.83z\"/>\n\t\t<polyline style=\"fill:none;stroke:#008000;stroke-miterlimit:10;\" points=\"14.11,10.26 8.9,10.64 11.67,15.04 \t\t\"/>\n\t\t\t<rect x=\"15.59\" y=\"9.39\" transform=\"matrix(0.4551 -0.8904 0.8904 0.4551 -3.7833 24.6427)\"  width=\"5.31\" height=\"12.05\" style=\"fill:none;stroke:#008000;stroke-miterlimit:10;\"  />\n\t\t<line   style=\"fill:none;stroke:#008000;stroke-miterlimit:10;\" x1=\"12.9\" y1=\"12.62\" x2=\"23.63\" y2=\"18.11\"/>\n<line class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-width:0.7;stroke-miterlimit:10;\" x1=\"26.47\" y1=\"16.3\" x2=\"23.71\" y2=\"21.7\"/>\n<path class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-miterlimit:10;\" d=\"M41.89,8.17c1.26-2.47,2.48-4.71,2.48-4.71\"/>\n<path class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-miterlimit:10;\" d=\"M25.14,18.91l2.9,1.48c3.31,1.69,7.39,0.45,9.13-2.83c0.03-0.05,0.05-0.1,0.08-0.15\n\tc0.42-0.83,1.05-1.94,1.55-2.91\"/>\n\t<path d=\"M38.51,12.82l0.01-0.44c0.2,0.04,0.38,0.06,0.53,0.06l1.17,0.04l0.01-0.44l-0.89-0.03c-0.12,0.13-0.26,0.26-0.41,0.39\n\t\tc-0.1-0.12-0.23-0.21-0.39-0.28c0.42-0.24,0.73-0.57,0.94-0.99l-0.58-0.02l-0.01,0.18c0,0.09,0,0.24,0.02,0.44l-0.49-0.01\n\t\tc0.03-0.2,0.05-0.35,0.05-0.44v-0.12c0-0.09-0.01-0.24-0.03-0.45c0.17,0.03,0.32,0.05,0.45,0.06l0.22,0.01\n\t\tc-0.06-0.09-0.14-0.17-0.23-0.25c0.42-0.06,0.75-0.19,0.99-0.37l-0.74-0.02c-0.14,0-0.32,0.01-0.53,0.03l0.01-0.42\n\t\tc0.2,0.03,0.38,0.05,0.53,0.06l1.02,0.03c0.05-0.14,0.08-0.31,0.09-0.52l0.48,0.1c0.07,0.02,0.1,0.04,0.11,0.08\n\t\tc0,0.04-0.03,0.07-0.1,0.09c-0.03,0.01-0.06,0.05-0.09,0.11c0,0.01-0.01,0.03-0.02,0.06c-0.01,0.04-0.02,0.06-0.03,0.08l1.07,0.03\n\t\tc0.16,0.01,0.34,0,0.54-0.02l-0.01,0.42c-0.2-0.03-0.38-0.05-0.53-0.06l-0.69-0.02c0.22,0.12,0.46,0.26,0.72,0.42l-0.21,0.23\n\t\tl0.35,0.01c0.11,0,0.28-0.01,0.5-0.03c-0.04,0.22-0.05,0.37-0.06,0.47v0.06c0,0.12,0,0.26,0.02,0.44l-0.5-0.02\n\t\tc0.03-0.18,0.05-0.32,0.05-0.43v-0.15l-1.53-0.05l0.39,0.06c0.06,0.01,0.1,0.03,0.11,0.07c0.01,0.04-0.02,0.07-0.08,0.11\n\t\tc-0.06,0.03-0.09,0.11-0.09,0.24v0.08l0.55,0.02c0.15,0,0.32,0,0.52-0.02l-0.01,0.42c-0.19-0.03-0.36-0.06-0.51-0.06l-0.55-0.02\n\t\tl-0.01,0.44l0.96,0.03c0.17,0.01,0.34,0,0.54-0.03l-0.01,0.44c-0.19-0.03-0.37-0.06-0.53-0.06l-0.96-0.03l-0.01,0.35\n\t\tc0,0.14,0,0.31,0.02,0.52l-0.5-0.02c0.03-0.22,0.05-0.4,0.05-0.51l0.01-0.35l-1.17-0.04C38.9,12.79,38.73,12.8,38.51,12.82z\n\t\t M40.36,10.26c-0.21,0.23-0.5,0.4-0.87,0.52l1.78,0.05C40.98,10.64,40.68,10.44,40.36,10.26z M39.83,11.5\n\t\tc-0.05,0-0.09,0.03-0.13,0.08l-0.07,0.1l0.61,0.02v-0.08c0.01-0.13,0-0.29-0.02-0.47l-0.73-0.02l0.38,0.21\n\t\tc0.06,0.03,0.08,0.07,0.07,0.1C39.94,11.48,39.9,11.5,39.83,11.5z\"/>\n</svg>\n",
            "htmlLong": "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",
            "ver": "10",
            "order": 26,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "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",
            "styles": "[{\"rtti\":\"QTPercentPointLineStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":3,\"visible\":true,\"line-center-gap\":40}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:xian\",\"cls\":\"cls_1\",\"color\":\"red\",\"visible\":true,\"line-percent\":0,\"along-line\":true,\"along-rotation\":90,\"width\":20,\"height\":20}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:5901\",\"cls\":\"cls_2\",\"color\":\"green\",\"visible\":true,\"line-percent\":0,\"along-line\":true,\"along-rotation\":180,\"width\":60,\"height\":60,\"offset\":[0,-30]}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:yuanquan\",\"cls\":\"cls_1\",\"color\":\"red\",\"visible\":true,\"line-percent\":0.5,\"width\":40,\"height\":40}},{\"rtti\":\"QTMultiTextLineStyle\",\"options\":{\"text\":\"牵\",\"label-anchor\":\"center\",\"visible\":true,\"label-type\":\"黑体\",\"line-percent\":0.5,\"label-color\":\"#000000\",\"label-size\":20,\"label-offset\":[0,0.2]}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:jiantou\",\"cls\":\"cls_1\",\"color\":\"red\",\"visible\":true,\"line-percent\":1,\"along-line\":true,\"width\":30,\"height\":30}}]",
            "drawType": "curve",
            "width": null,
            "height": null,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5927,
            "pid": 437,
            "name": "红方对蓝方两栖攻击舰侧后战略牵制",
            "code": "hfdlflqgjjchzlqz",
            "html": "<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 24.54 27.57\" xml:space=\"preserve\">\n\t\t<polygon  style=\"fill:#FF0000;\" points=\"22.66,3.55 20.86,3.8 24.46,-0.05 23.39,5.08 \t\t\"/>\n\t\t<path   style=\"fill:none;stroke:#FF0000;stroke-width:0.6;stroke-miterlimit:10;\" d=\"M21.93,13.25c-0.76,1.59-2.72,2.28-4.32,1.52c-1.59-0.76-2.28-2.72-1.52-4.32c0.76-1.6,2.72-2.28,4.32-1.52\n\t\t\tl0,0C22,9.69,22.71,11.61,21.93,13.25L21.93,13.25z\"/>\n<line   style=\"fill:none;stroke:#FF0000;stroke-width:0.7;stroke-miterlimit:10;\" x1=\"18.16\" y1=\"20.99\" x2=\"11.92\" y2=\"17.69\"/>\n<path   style=\"fill:none;stroke:#FF0000;stroke-miterlimit:10;\" d=\"M22.68,3.43c0,0-1.12,2.69-2.39,5.16\"/>\n\t<path d=\"M17.18,13.16l0-0.44c0.2,0.03,0.38,0.05,0.53,0.04l1.17,0l0-0.44l-0.89,0c-0.12,0.13-0.25,0.27-0.4,0.4\n\t\tc-0.1-0.12-0.24-0.2-0.4-0.27c0.41-0.25,0.71-0.59,0.91-1.02l-0.58,0l0,0.18c0,0.09,0.01,0.24,0.03,0.44l-0.49,0\n\t\tc0.02-0.2,0.04-0.35,0.04-0.44l0-0.12c0-0.09-0.02-0.24-0.04-0.45c0.17,0.02,0.32,0.04,0.45,0.05l0.22,0\n\t\tc-0.06-0.09-0.15-0.17-0.24-0.24c0.42-0.07,0.74-0.21,0.98-0.4l-0.74,0c-0.14,0-0.32,0.02-0.53,0.05l0-0.42\n\t\tc0.2,0.02,0.38,0.04,0.53,0.04l1.02,0c0.05-0.14,0.07-0.31,0.07-0.52l0.48,0.09c0.07,0.02,0.1,0.04,0.11,0.08\n\t\tc0,0.04-0.03,0.07-0.1,0.09c-0.03,0.01-0.06,0.05-0.09,0.11c0,0.01-0.01,0.03-0.02,0.06c0,0.05-0.01,0.07-0.02,0.09l1.07,0\n\t\tc0.16,0.01,0.34-0.01,0.54-0.04l0,0.42c-0.2-0.02-0.38-0.04-0.53-0.04l-0.69,0c0.22,0.11,0.47,0.25,0.73,0.4l-0.2,0.24l0.35,0\n\t\tc0.11,0,0.28-0.02,0.5-0.04c-0.03,0.22-0.04,0.37-0.05,0.47l0,0.06c0,0.12,0.01,0.26,0.03,0.44l-0.5-0.01\n\t\tc0.02-0.18,0.04-0.32,0.04-0.43l0-0.15l-1.53-0.01l0.39,0.05c0.06,0.01,0.1,0.03,0.11,0.07c0.01,0.04-0.02,0.07-0.08,0.11\n\t\tc-0.06,0.03-0.09,0.11-0.08,0.24l0,0.08l0.55,0c0.15,0,0.32-0.01,0.52-0.04l0,0.42c-0.19-0.02-0.36-0.05-0.51-0.04l-0.55,0l0,0.44\n\t\tl0.96,0c0.17,0,0.34-0.01,0.54-0.05l0,0.44c-0.19-0.02-0.37-0.05-0.53-0.04l-0.96,0l0,0.35c0,0.14,0.01,0.31,0.04,0.52l-0.5-0.01\n\t\tc0.02-0.22,0.04-0.4,0.03-0.51l0-0.35l-1.17,0C17.57,13.13,17.4,13.14,17.18,13.16z M18.96,10.55c-0.2,0.24-0.49,0.41-0.85,0.55\n\t\tl1.78,0.01C19.58,10.92,19.29,10.72,18.96,10.55z M18.46,11.81c-0.05,0-0.09,0.03-0.13,0.08l-0.07,0.1l0.61,0l0-0.08\n\t\tc0.01-0.13-0.01-0.29-0.03-0.47l-0.73,0l0.39,0.2c0.06,0.03,0.08,0.07,0.07,0.1C18.57,11.79,18.53,11.81,18.46,11.81z\"/>\n\t\t<polygon   style=\"fill:none;stroke:#0000FF;stroke-miterlimit:10;\" points=\"4.85,21.2 15.47,26.89 17.96,22.26 7.33,16.57 2.1,16.78 \t\t\"/>\n\t\t<polygon   style=\"fill:#0000FF;\" points=\"7.33,16.57 4.85,21.2 2.1,16.78 \t\t\"/>\n<line   style=\"fill:none;stroke:#0000FF;stroke-miterlimit:10;\" x1=\"6.09\" y1=\"18.89\" x2=\"16.72\" y2=\"24.58\"/>\n<path   style=\"fill:none;stroke:#FF0000;stroke-miterlimit:10;\" d=\"M0,15.71\"/>\n<path   style=\"fill:none;stroke:#FF0000;stroke-miterlimit:10;\" d=\"M17.42,15.06l-2.06,4.18\"/>\n</svg>",
            "htmlLong": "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",
            "ver": "10",
            "order": 15,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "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1694598056785",
            "styles": "[{\"rtti\":\"QTPercentPointLineStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":3,\"visible\":true,\"line-center-gap\":40}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:xian\",\"cls\":\"cls_1\",\"color\":\"red\",\"visible\":true,\"line-percent\":0,\"along-line\":true,\"along-rotation\":90,\"width\":20,\"height\":20}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:lqgjj\",\"cls\":\"cls_2\",\"color\":\"blue\",\"visible\":true,\"line-percent\":0,\"along-line\":true,\"along-rotation\":180,\"width\":54.1,\"height\":18.9,\"offset\":[-4,-12]}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:yuanquan\",\"cls\":\"cls_1\",\"color\":\"red\",\"visible\":true,\"line-percent\":0.5,\"width\":40,\"height\":40}},{\"rtti\":\"QTMultiTextLineStyle\",\"options\":{\"text\":\"牵\",\"visible\":true,\"label-type\":\"黑体\",\"line-percent\":0.5,\"label-color\":\"#000000\",\"label-anchor\":\"center\",\"label-size\":20,\"label-offset\":[0,0.2]}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:jiantou\",\"cls\":\"cls_1\",\"color\":\"red\",\"visible\":true,\"line-percent\":1,\"along-line\":true,\"width\":30,\"height\":30}}]",
            "drawType": "curve",
            "width": null,
            "height": null,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5942,
            "pid": 437,
            "name": "红方航母编队",
            "code": "hfhmbd",
            "html": "<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 27.23 6.33\" xml:space=\"preserve\">\n\t\t<line class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-miterlimit:10;\" x1=\"16.94\" y1=\"3.23\" x2=\"23.17\" y2=\"3.19\"/>\n\t\t<polygon class=\"<%=cls%>\" points=\"22.21,1.77 27.23,3.1 22.31,4.67 23.06,3.19 \t\t\" style=\"fill:<color>;\"/>\n\t\t<polyline class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-miterlimit:10;\" points=\"12.75,5.88 17.02,3.17 12.76,0.51 \t\t\"/>\n\t\t\t<rect x=\"3.87\" y=\"-2.86\" transform=\"matrix(1.325952e-03 -1 1 1.325952e-03 3.3568 9.6883)\" class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-miterlimit:10;\" width=\"5.31\" height=\"12.05\"/>\n\t\t<line class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-miterlimit:10;\" x1=\"12.56\" y1=\"3.23\" x2=\"0.51\" y2=\"3.2\"/>\n</svg>",
            "htmlLong": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtat2u34bWMHV1fDW0+nSuyYEfeum/wy+WuAp5kZwGwlPyMJDbEdFJz1u/aC6EWzaIBIJ64LZ+iYDrUllAIMtL6jWk6E3u+QFgg/6Z/AVPNLg22zSF79XQug+UU5bfZ41unoWwu/h3XixITHhH6uB5b37HWtXWKkIudktJzh5R6cU4yrfzXD/RwCw8YwADCLQbHhxDQUEL6Du2HH/u1jvRuT6/h+Z7p21NYChSN/lHDc6gEuTOiME84/kOZVLWRg/9DMBDIXGt/3wQ6UaS58xCqkJXVDWSLgNHX4h7kY/A49lFA1QMm/4I+Tj0VqhDU4UH1ylSPZTMpE9xKL/AxJWHqB9qC7uTfB1upX0wB8KrbdZ7fAUaNgDAmZjIVzZT994EVtv1pWIZoewpP2NvGqs/jwc084NxBWtwJtek5UJHr8wwm/qZv3eIMnt/anJWCMJok3jLS6L7A+rVLhGucP2xt9oFpbl9+V85hF9x3VKshMDmaEjXXJXsWmgRxCTN9pFGSj8nFV+u0Fc1W56ESS9zdQnFux1U+zMbJwzNS0LxvXColRtxIeOKQLtTMAhEm0VZNgAHM5VNFjK1y2TiKVd2C8Pxdvy7RzJeNM+gyeIml5EOIG/Tq08yOuj+c2WB1Zq7AZfjwc1WsSZgsO+RCP9BFRGWDEjx0dKO//kagusYlSpKd16lO2wjJLelD1+4OOFp/5edNlwjLdRID6MLdB7ncoVxVZzz8J1JDHqQ2UP8LdrZXWdpAPKcg5C5IUUNapNPBMlC17/+1N9THSV+McV1hooymu+ks0TsHFaE3317CR3ImPlbVRtanuuAQ6x7pPbJcj3v9MYHZFq6LldZZvl/W6BUHsueqrRyX8L/0/46jKLugtrf/qNlcltJXNDGubCQ7miNfYFzOgv+Mi5M0nr2a8HMIFcig/YTkdCQvdI2kQtZZoVnoWSPokMx2RsnBphTPeLLt49MbFzPTL8kQLsi2fkhN2HXrso1LzWgbLmBfkMssj7LTTwJM7C60oH+E/eLls=",
            "ver": "10",
            "order": 30,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtat2u34bWMHV1fDW0+nSuyYEfeum/wy+WuAp5kZwGwlPyMJDbEdFJz1u/aC6EWzaIBIJ64LZ+iYDrUllAIMtL6jWk6E3u+QFgg/6Z/AVPNLg22zSF79XQug+UU5bfZ41unoWwu/h3XixITHhH6uB5b37HWtXWKkIudktJzh5R6cU4yrfzXD/RwCw8YwADCLQbHhxDQUEL6Du2HH/u1jvRuT6/h+Z7p21NYChSN/lHDc6gEuTOiME84/kOZVLWRg/9DMBDIXGt/3wQ6UaS58xCqkJXVDWSLgNHX4h7kY/A49lFA1QMm/4I+Tj0VqhDU4UH1ylSPZTMpE9xKL/AxJWHqB9qC7uTfB1upX0wB8KrbdZ7fAUaNgDAmZjIVzZT994EVtv1pWIZoewpP2NvGqs/jwc084NxBWtwJtek5UJHr8wwm/qZv3eIMnt/anJWCMJok3jLS6L7A+rVLhGucP2xt9oFpbl9+V85hF9x3VKshMDmaEjXXJXsWmgRxCTN9pFGSj8nFV+u0Fc1W56ESS9zdQnFux1U+zMbJwzNS0LxvXColRtxIeOKQLtTMAhEm0VZNgAHM5VNFjK1y2TiKVd2C8Pxdvy7RzJeNM+gyeIml5EOIG/Tq08yOuj+c2WB1Zq7AZfjwc1WsSZgsO+RCP9BFRGWDEjx0dKO//kagusYlSpKd16lO2wjJLelD1+4OOFp/5edNlwjLdRID6MLdB7ncoVxVZzz8J1JDHqQ2UP8LdrZXWdpAPKcg5C5IUUNapNPBMlC17/+1N9THSV+McV1hooymu+ks0TsHFaE3317CR3ImPlbVRtanuuAQ6x7pPbJcj3v9MYHZFq6LldZZvl/W6BUHsueqrRyX8L/0/46jKLugtrf/qNlcltJXNDGubCQ7miNfYFzOgv+Mi5M0nr2a8HMIFcig/YTkdCQvdI2kQtZZoVnoWSPokMx2RsnBphTPeLLt49MbFzPTL8kQLsi2fkhN2HXrso1LzWgbLmBfkMssj7LTTwJM7C60oH+E/eLls=1694598056785",
            "styles": "[{\"name\":\"线\",\"rtti\":\"QTLineStyle\",\"options\":{\"line-color\":\"#ff0000\",\"line-opacity\":1,\"line-width\":2}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:jiantou\",\"cls\":\"cls_1\",\"color\":\"red\",\"visible\":true,\"line-percent\":1,\"along-line\":true,\"width\":30,\"height\":30}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:5903\",\"width\":50,\"height\":20,\"cls\":\"cls_1\",\"color\":\"red\",\"visible\":true,\"line-percent\":0,\"along-line\":true,\"isMirror\":false,\"along-rotation\":90,\"offset\":[20,0]}}]",
            "drawType": "curve",
            "width": null,
            "height": null,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5933,
            "pid": 437,
            "name": "红方认知防御",
            "code": "hfrzfy",
            "html": "<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 30.13 26.86\" xml:space=\"preserve\">\n\t\t<polyline class=\"st0\" style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\" points=\"0,6.87 13.24,6.87 13.24,1.5 28.9,13.24 13.46,25.32 13.46,20.17 0,20.17 \t\t\"/>\n\t\t<path class=\"st1\" style=\"fill:none;stroke:#FF0000;stroke-miterlimit:10;\" d=\"M5.35,13.46c6.73,4.38,7.07,4.65,7.07,4.65c2.09,0.67,2.9-1.35,2.9-1.35c0.54-1.14,0.2-2.56-0.81-3.3\n\t\t\tc0.94-0.81,1.28-2.09,0.88-3.23c-1.01-2.29-2.76-1.35-2.96-1.35C12.42,8.88,12.08,9.09,5.35,13.46z\"/>\n\t\t<polyline class=\"st2\" style=\"fill:none;stroke:#FF0000;stroke-width:0.6;stroke-miterlimit:10;\" points=\"11.88,12.05 13.7,12.05 13.7,12.25 12.02,14.67 12.02,14.88 13.9,14.94 \t\t\"/>\n\t\t<line class=\"st1\" style=\"fill:none;stroke:#FF0000;stroke-miterlimit:10;\" x1=\"9.32\" y1=\"10.84\" x2=\"7.64\" y2=\"8.34\"/>\n\t\t<line class=\"st1\" style=\"fill:none;stroke:#FF0000;stroke-miterlimit:10;\" x1=\"7.64\" y1=\"11.85\" x2=\"5.96\" y2=\"9.35\"/>\n\t\t<line class=\"st1\" style=\"fill:none;stroke:#FF0000;stroke-miterlimit:10;\" x1=\"9.32\" y1=\"16.02\" x2=\"7.64\" y2=\"18.51\"/>\n\t\t<line class=\"st1\" style=\"fill:none;stroke:#FF0000;stroke-miterlimit:10;\" x1=\"7.64\" y1=\"15.01\" x2=\"5.96\" y2=\"17.5\"/>\n<path class=\"st3\" style=\"fill:none;stroke:#FF0000;stroke-width:0.6;stroke-linejoin:round;stroke-miterlimit:10;\" d=\"M9.59,15.28v-3.37c0,0,0.61-0.13,1.01,0c0.34,0.07,0.61,0.34,0.61,0.67c0,0,0.2,0.88-1.21,0.88\n\tc0,0,1.14,0.61,1.14,1.82\"/>\n</svg>",
            "htmlLong": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtavs5C+kKyKD0vX1dn5e8lxaYbcMRgqhPk0DxLkhQdEgt3d3lqIhK6qU5OrPejhPjUUF5fjslUaMZNJ7dX1diV8VYjVBbAL8lpM9nH8NR0sPaVHqC5tzNMkzDn57X0MwRS5MLp3z6L+nakyT+BLCH1uE4vaUFVFxg6A6in4a6pGmzm//UE0jG16So/ogbsvXAyVYkntf095Gn65uzhbZkTSVNWi5HdS+se0GlM/ZzIPmN8rz70IAe3R8/OQa0jNDuRr7HfrPdZrnW0N1Ve3Ea/KukohGTHLHr2+wh13HkC2FlJcFyF5b3FTX5Ogus+/nMq0JlYIKj+t8hru9P93w65u9FOBZogRK5rV0mvNLcEYvUKTcCLfOf7ZWsLgtuCqSQET5UCQx3PICSPk9uudUptIJ5XP366vgT4sE4GpyX55FWzYqNL/m+/lMoGbqZyy/wrLpx9OLs5Hm5RjK5A/aGxfI6nX0MOqIp8FbulPpiO+W1vRXxxbHL253r2o1GMKjkgmMh0ChcP9yrsCgLyF5LmL6L53clvQy26fuk7xIunEeVoDVhFQosoPdbMw8jhEnTB0qrSeBiUzaqCjl1q1JZMGSbZzfJv9r7AhF7PSyb+YjGWjTzvxGWX7zg2/P/UorcnMy9ysb4FICneenOr0LmAdqkPJHyU65iNf4zNgANFJs1+9w1Yb9yYmL3ZsryF/4NlSl/1+NN1Krwg2Prhb9xl6UGzM1GlMCmCmNFGZ81/V5kREBcgaiNc/+POD03tdX58/lPNxHDv65g/gHaC090KJJkQcgppFan06Dwu3jrZAQEukbCRuLAHpMBX4FVgp15c/UKMBOJr8pLbyL/vpXNAWe3AZCsGQZN3DZ3Z+8qx68d/bIOJ50DrHoGi+80bZHKUFKx4ocNLqZ91TI6sfCDfJjmj5EaMFWa9LlyfAI8ti1lilFh/L2/p1Ut3LrFATG+zcKgSIo1bMchCMg0g0zX28zlqGR02oowMEKfMSp0ku8FCPiEX9fXNlN4yOeWqcBLCD17RvjV0Ke/YKal/T0YaHiNWew/xVcrKcW/BM6U5JqUNstmklmUqQHS8Kgzni0/dv+PJ9otCEwU1TWJPJYgcaIXeRN/CMP3ZA2WrbozApWQJmdszyJN65d3ZH5wnUFVMOsLN6zMjbmN3bhyUT2N36yrOi9H5s1+DYGTRY7f+9OK8LxDOhjyJ9aTaxNIK3tybIBeOUq9ChtJOqKETLVQuyp8Esfd1M6kBxtEkYw0NoKwiA7VIjv4MMnGR4weanXtkqTBeYouRz6l1+2NYvRSv4MHRF9OO2m4mdafe+Fli2PvmPQ+E0JpfkneQX9HVakQBMqK3twvBviKqGNTpcOKAQed6KDZerxRetv3pFcFOHk8F/cykMLAt9O9itcQzsRxoaj2nzu7QfRLoREghS2F7HM5dVjP2GfKiwm7WcP5mkgaC9zOE0NWK8tz/pXWsAn9wxbTAiTKaWbDp/CkJYbMw/gp0e3e6IiCtjC5ANJ5X+/yLQWzdAaM0hsAmf93/nz5rXKYFMEV8T5+NWYyMid2xOwnW6A6JLDIwoNBSqdjaBlV5WFZEi2NvQL9kW4hYkhKsPQ6CHSwres65XFdZS9hp2LOv6m6tzBjHtJVLjbh7NtJYKFng0swVlZIE6+uVaejyB0LDwxPrC/D+ol3fgFnkOHh/K+BjhSTpTBmJ1sr1OLcnuBSe0u6gTljKgNmr6WdhZ0JkqfH/uvMwSx9zEgDLR4qk49GRNVe4rvo1TBT1IR04AsYa3z4L2utP9uLzywroAQDxLxYHfR6WMcaL6IPwIeZHkJYdBuVWQ56v+CGjzh5fIwu+UgabEIoXcdAevG91Ea4l+Qn/zKzjLKcRi3Ouj4t+EvO/74xAlHqlLbjzS1FpQv//7QD+GzjRhwuClNkkk=",
            "ver": "10",
            "order": 21,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtavs5C+kKyKD0vX1dn5e8lxaYbcMRgqhPk0DxLkhQdEgt3d3lqIhK6qU5OrPejhPjUUF5fjslUaMZNJ7dX1diV8VYjVBbAL8lpM9nH8NR0sPaVHqC5tzNMkzDn57X0MwRS5MLp3z6L+nakyT+BLCH1uE4vaUFVFxg6A6in4a6pGmzm//UE0jG16So/ogbsvXAyVYkntf095Gn65uzhbZkTSVNWi5HdS+se0GlM/ZzIPmN8rz70IAe3R8/OQa0jNDuRr7HfrPdZrnW0N1Ve3Ea/KukohGTHLHr2+wh13HkC2FlJcFyF5b3FTX5Ogus+/nMq0JlYIKj+t8hru9P93w65u9FOBZogRK5rV0mvNLcEYvUKTcCLfOf7ZWsLgtuCqSQET5UCQx3PICSPk9uudUptIJ5XP366vgT4sE4GpyX55FWzYqNL/m+/lMoGbqZyy/wrLpx9OLs5Hm5RjK5A/aGxfI6nX0MOqIp8FbulPpiO+W1vRXxxbHL253r2o1GMKjkgmMh0ChcP9yrsCgLyF5LmL6L53clvQy26fuk7xIunEeVoDVhFQosoPdbMw8jhEnTB0qrSeBiUzaqCjl1q1JZMGSbZzfJv9r7AhF7PSyb+YjGWjTzvxGWX7zg2/P/UorcnMy9ysb4FICneenOr0LmAdqkPJHyU65iNf4zNgANFJs1+9w1Yb9yYmL3ZsryF/4NlSl/1+NN1Krwg2Prhb9xl6UGzM1GlMCmCmNFGZ81/V5kREBcgaiNc/+POD03tdX58/lPNxHDv65g/gHaC090KJJkQcgppFan06Dwu3jrZAQEukbCRuLAHpMBX4FVgp15c/UKMBOJr8pLbyL/vpXNAWe3AZCsGQZN3DZ3Z+8qx68d/bIOJ50DrHoGi+80bZHKUFKx4ocNLqZ91TI6sfCDfJjmj5EaMFWa9LlyfAI8ti1lilFh/L2/p1Ut3LrFATG+zcKgSIo1bMchCMg0g0zX28zlqGR02oowMEKfMSp0ku8FCPiEX9fXNlN4yOeWqcBLCD17RvjV0Ke/YKal/T0YaHiNWew/xVcrKcW/BM6U5JqUNstmklmUqQHS8Kgzni0/dv+PJ9otCEwU1TWJPJYgcaIXeRN/CMP3ZA2WrbozApWQJmdszyJN65d3ZH5wnUFVMOsLN6zMjbmN3bhyUT2N36yrOi9H5s1+DYGTRY7f+9OK8LxDOhjyJ9aTaxNIK3tybIBeOUq9ChtJOqKETLVQuyp8Esfd1M6kBxtEkYw0NoKwiA7VIjv4MMnGR4weanXtkqTBeYouRz6l1+2NYvRSv4MHRF9OO2m4mdafe+Fli2PvmPQ+E0JpfkneQX9HVakQBMqK3twvBviKqGNTpcOKAQed6KDZerxRetv3pFcFOHk8F/cykMLAt9O9itcQzsRxoaj2nzu7QfRLoREghS2F7HM5dVjP2GfKiwm7WcP5mkgaC9zOE0NWK8tz/pXWsAn9wxbTAiTKaWbDp/CkJYbMw/gp0e3e6IiCtjC5ANJ5X+/yLQWzdAaM0hsAmf93/nz5rXKYFMEV8T5+NWYyMid2xOwnW6A6JLDIwoNBSqdjaBlV5WFZEi2NvQL9kW4hYkhKsPQ6CHSwres65XFdZS9hp2LOv6m6tzBjHtJVLjbh7NtJYKFng0swVlZIE6+uVaejyB0LDwxPrC/D+ol3fgFnkOHh/K+BjhSTpTBmJ1sr1OLcnuBSe0u6gTljKgNmr6WdhZ0JkqfH/uvMwSx9zEgDLR4qk49GRNVe4rvo1TBT1IR04AsYa3z4L2utP9uLzywroAQDxLxYHfR6WMcaL6IPwIeZHkJYdBuVWQ56v+CGjzh5fIwu+UgabEIoXcdAevG91Ea4l+Qn/zKzjLKcRi3Ouj4t+EvO/74xAlHqlLbjzS1FpQv//7QD+GzjRhwuClNkkk=1694598056785",
            "styles": "[{\"rtti\":\"QTCenterHeadSymbolStyle\",\"options\":{\"color\":\"#ff0000\",\"cls\":\"cls_1\",\"type\":\"10:renzhi\",\"symbol-scale\":0.2,\"width\":30,\"height\":30,\"rotation-offset\":-90,\"offset\":[0,0]}},{\"rtti\":\"QTArrowOutlineStyle\",\"options\":{\"line-color\":\"#ff0000\",\"line-width\":8,\"line-dasharray\":[1,0]}}]",
            "drawType": "directarrow",
            "width": 30.73,
            "height": 30.73,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5914,
            "pid": 437,
            "name": "红方认知进攻",
            "code": "hfrzjg",
            "html": "<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 31.73 26.86\" xml:space=\"preserve\">\n<polyline class=\"<%=cls%>\" points=\"0,6.87 14.84,6.87 14.84,1.5 30.5,13.24 15.06,25.32 15.06,20.17 0,20.17 \t\t\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\"/>\n<path class=\"<%=cls%>\" d=\"M2.74,13.41c6.42,4.17,6.74,4.43,6.74,4.43c1.99,0.64,2.76-1.28,2.76-1.28c0.51-1.09,0.19-2.44-0.77-3.14\n\tc0.9-0.77,1.22-1.99,0.83-3.08c-0.96-2.18-2.63-1.28-2.82-1.28C9.48,9.05,9.16,9.24,2.74,13.41z\" style=\"fill:none;stroke:<color>;stroke-miterlimit:10;\"/>\n<polyline class=\"<%=cls%>\" points=\"8.97,12.06 10.7,12.06 10.7,12.25 9.1,14.56 9.1,14.76 10.89,14.82 \t\t\" style=\"fill:none;stroke:<color>;stroke-width:0.6;stroke-miterlimit:10;\"/>\n<path class=\"<%=cls%>\" d=\"M6.79,15.14v-3.21c0,0,0.58-0.13,0.96,0c0.32,0.06,0.58,0.32,0.58,0.64c0,0,0.19,0.83-1.15,0.83\n\tc0,0,1.09,0.58,1.09,1.73\" style=\"fill:none;stroke:<color>;stroke-width:0.6;stroke-linejoin:round;stroke-miterlimit:10;\"/>\n<polygon class=\"<%=cls%>\" points=\"18.21,11.93 22.25,13.41 18.21,14.95 19.11,13.41 \t\t\" style=\"fill:<color>;\"/>\n<line class=\"<%=cls%>\" x1=\"19.36\" y1=\"13.41\" x2=\"11.66\" y2=\"13.41\" style=\"fill:none;stroke:<color>;stroke-miterlimit:10;\"/>\n</svg>",
            "htmlLong": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtasaC0Rjbhs8w8MJAPzdCBU2D+jCfmhLjazGvEISGi3hh6SJhsj+yyw5WXzOBnFwAtPBzdkHmaVdqCg0WhlSnXDPIuXXJ3m+Q0HL6CnhV8S8B+3Np2SthFtRpEyJwZzRYIG35nnjr+21ac6d/nMQeEuh47lRtyka7ferCIk5MqFZlvVKUYtf42syQztsUOsNtZlx6iedhafAAjY2iZS6vBVw2v9ThF2s6GK5LJOxj8cH4u8Jjbf8D/eCpKcanff4+hyqhEkh6/QGpFR+5xqpg7wF/PKICpslWKy8qjqkqj3Mg2KIk9tdO0SqpXBr8cnEmvdWofnQ0+Ohkmlk2+rIpH2tP1BF/jHMefLugKbBdR7wyoCO4BuD1EGUdUdZAPifDKOwwtm2BWkQwfkbQNexTMt/AXcQ2HY7OP9hFJo2knY+y4w+LiniqDZCdc4F7NL0kLG5ebAWtyj5QoBI8GL+ErJ5PegDrOKPARvjXRav3tlmPU9RjqeM6rLahO/1zsXgguwqgXeO3ZHkyXBpAhkifV0s55u6YZe0duuAffWsRKdNJjiRKtApBqju3eEUNEhNixDQFWnKp2Rg4zZyFovPaUtwElUwdqt12Q3mXE9Icsqw04ygtx6gUdUO2AaupdLZmDZni2aJeiMuXE/vLmlcqa4MQe77eiTISFR+bzBHwL3nbD2hCaIc3SCpW3wUB7Sp/doteWPQroZURQAkShAOKEknJdM4kgGRCe5SqSCX4wWfE9Ou+ws48KQuAf/It38rXHpD5U0sLHuLkt5evn3Wdbm0Xa478eXkZVCcgDb2/2ZK/CoLzcE6LA1C0+Qx5D332FZfrOifvJSVRlwOdg294AOltYXlfN9927F3kf040VF4yamR9nkTPNuL4rKFQ3M9vS+WqhDnSmDdq48yD1ubpKM2oVujr0qOu3h8LMnK+A7jAXh1m99jjE6SSkbtCFE+owlI6hoLXRlTRgalJYR9Be4bv0LTxVssu/VClvrB0d9BoGoVL11C1NrqZCLHDEf3YUnV8H3QDWtO26ZZBFaZMQZxf956IzLa+jW5knVI7BPekoXoVA1SEOU0aYX8hOaEOHx9KpUOS164YqCkXP31cYh7elN1TJdVZwSL96WvoRiXotvwYMZ0xTdp0MvfeEFJkmWLaAdwIZvnohM681SUGtrfgqimk2HfvWa1QmVtTFxPEYWecge3zZAOxOpPfWbuTLig+K6GHQkssnBlTKlY5birbOHIQyHgu7NhKKkTpSUcAeTAfj3BQvILQnWxXdzuD/3Qg7X+CjIsLzSrcQzUUBMdDEYLN780t7cSyqVD79daW/5F2NNyhFoDNl6X4yr7Iwh3Jedpya1u6/upfMaJQVUwLpnOnm9t8netlOgFe2kCTXFqJijjPulqFwj52rjDZ9oB3qi2fZyL2jH0vYUgsiN8rkdHbPRGk+Yz7FvpUZJo/ym6QCkIgQoUI2QbNb1bRyMEB2i8I3leNF255bXlVH6UZyJNyAHF1wreRAhylLXpXrFyEMwNR5jwow54Gq/twziNlkPrTEZtN2rOQuOwSyTOZX3dD2yNgKDijkIDH8eZjTT3bS3ZHnqzWB2Gj69Vkxw=",
            "ver": "10",
            "order": 2,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtasaC0Rjbhs8w8MJAPzdCBU2D+jCfmhLjazGvEISGi3hh6SJhsj+yyw5WXzOBnFwAtPBzdkHmaVdqCg0WhlSnXDPIuXXJ3m+Q0HL6CnhV8S8B+3Np2SthFtRpEyJwZzRYIG35nnjr+21ac6d/nMQeEuh47lRtyka7ferCIk5MqFZlvVKUYtf42syQztsUOsNtZlx6iedhafAAjY2iZS6vBVw2v9ThF2s6GK5LJOxj8cH4u8Jjbf8D/eCpKcanff4+hyqhEkh6/QGpFR+5xqpg7wF/PKICpslWKy8qjqkqj3Mg2KIk9tdO0SqpXBr8cnEmvdWofnQ0+Ohkmlk2+rIpH2tP1BF/jHMefLugKbBdR7wyoCO4BuD1EGUdUdZAPifDKOwwtm2BWkQwfkbQNexTMt/AXcQ2HY7OP9hFJo2knY+y4w+LiniqDZCdc4F7NL0kLG5ebAWtyj5QoBI8GL+ErJ5PegDrOKPARvjXRav3tlmPU9RjqeM6rLahO/1zsXgguwqgXeO3ZHkyXBpAhkifV0s55u6YZe0duuAffWsRKdNJjiRKtApBqju3eEUNEhNixDQFWnKp2Rg4zZyFovPaUtwElUwdqt12Q3mXE9Icsqw04ygtx6gUdUO2AaupdLZmDZni2aJeiMuXE/vLmlcqa4MQe77eiTISFR+bzBHwL3nbD2hCaIc3SCpW3wUB7Sp/doteWPQroZURQAkShAOKEknJdM4kgGRCe5SqSCX4wWfE9Ou+ws48KQuAf/It38rXHpD5U0sLHuLkt5evn3Wdbm0Xa478eXkZVCcgDb2/2ZK/CoLzcE6LA1C0+Qx5D332FZfrOifvJSVRlwOdg294AOltYXlfN9927F3kf040VF4yamR9nkTPNuL4rKFQ3M9vS+WqhDnSmDdq48yD1ubpKM2oVujr0qOu3h8LMnK+A7jAXh1m99jjE6SSkbtCFE+owlI6hoLXRlTRgalJYR9Be4bv0LTxVssu/VClvrB0d9BoGoVL11C1NrqZCLHDEf3YUnV8H3QDWtO26ZZBFaZMQZxf956IzLa+jW5knVI7BPekoXoVA1SEOU0aYX8hOaEOHx9KpUOS164YqCkXP31cYh7elN1TJdVZwSL96WvoRiXotvwYMZ0xTdp0MvfeEFJkmWLaAdwIZvnohM681SUGtrfgqimk2HfvWa1QmVtTFxPEYWecge3zZAOxOpPfWbuTLig+K6GHQkssnBlTKlY5birbOHIQyHgu7NhKKkTpSUcAeTAfj3BQvILQnWxXdzuD/3Qg7X+CjIsLzSrcQzUUBMdDEYLN780t7cSyqVD79daW/5F2NNyhFoDNl6X4yr7Iwh3Jedpya1u6/upfMaJQVUwLpnOnm9t8netlOgFe2kCTXFqJijjPulqFwj52rjDZ9oB3qi2fZyL2jH0vYUgsiN8rkdHbPRGk+Yz7FvpUZJo/ym6QCkIgQoUI2QbNb1bRyMEB2i8I3leNF255bXlVH6UZyJNyAHF1wreRAhylLXpXrFyEMwNR5jwow54Gq/twziNlkPrTEZtN2rOQuOwSyTOZX3dD2yNgKDijkIDH8eZjTT3bS3ZHnqzWB2Gj69Vkxw=1694598056785",
            "styles": "[{\"rtti\":\"QTCenterHeadSymbolStyle\",\"options\":{\"color\":\"#ff0000\",\"cls\":\"cls_1\",\"type\":\"10:renzhi2\",\"symbol-scale\":0.2,\"width\":30,\"height\":30,\"rotation-offset\":-90,\"offset\":[0,0]}},{\"rtti\":\"QTArrowOutlineStyle\",\"options\":{\"line-color\":\"#ff0000\",\"line-width\":8,\"line-dasharray\":[1,0]}}]",
            "drawType": "directarrow",
            "width": null,
            "height": null,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5915,
            "pid": 437,
            "name": "红方正面对蓝方两栖攻击舰实施战略牵制",
            "code": "hfzmdlflqgjjsszlqz",
            "html": "<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 29.73 24.31\" xml:space=\"preserve\">\n\t\t<polygon class=\"<%=cls%>\" style=\"fill:<color>;\" points=\"26.07,7.93 25.77,6.14 29.73,9.61 24.57,8.71 \t\t\"/>\n\t\t<path class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-width:0.6;stroke-miterlimit:10;\" d=\"M20.57,5.95c-0.75,1.59-2.71,2.29-4.31,1.54c-1.59-0.75-2.29-2.71-1.54-4.31s2.71-2.29,4.31-1.54l0,0\n\t\t\tC20.63,2.39,21.35,4.3,20.57,5.95L20.57,5.95z\"/>\n<line class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-width:0.7;stroke-miterlimit:10;\" x1=\"4.62\" y1=\"15.1\" x2=\"7.86\" y2=\"9.97\"/>\n<path class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-miterlimit:10;\" d=\"M26.2,7.95c0,0-2.73-1.03-5.24-2.22\"/>\n\t<path d=\"M15.82,6.08l0-0.44c0.2,0.03,0.38,0.05,0.53,0.04l1.17,0l0-0.44l-0.89,0c-0.12,0.13-0.25,0.27-0.4,0.4\n\t\tc-0.1-0.12-0.24-0.2-0.4-0.27c0.41-0.25,0.71-0.59,0.91-1.02l-0.58,0l0,0.18c0,0.09,0.01,0.24,0.03,0.44l-0.49,0\n\t\tc0.02-0.2,0.04-0.35,0.04-0.44l0-0.12c0-0.09-0.02-0.24-0.04-0.45c0.17,0.02,0.32,0.04,0.45,0.05l0.22,0\n\t\tc-0.06-0.09-0.15-0.17-0.24-0.24c0.42-0.07,0.74-0.21,0.98-0.4l-0.74,0c-0.14,0-0.32,0.02-0.53,0.05l0-0.42\n\t\tc0.2,0.02,0.38,0.04,0.53,0.04l1.02,0c0.05-0.14,0.07-0.31,0.07-0.52l0.48,0.09c0.07,0.02,0.1,0.04,0.11,0.08\n\t\tc0,0.04-0.03,0.07-0.1,0.09c-0.03,0.01-0.06,0.05-0.09,0.11c0,0.01-0.01,0.03-0.02,0.06C17.84,3,17.83,3.02,17.82,3.04l1.07,0\n\t\tc0.16,0.01,0.34-0.01,0.54-0.04l0,0.42c-0.2-0.02-0.38-0.04-0.53-0.04l-0.69,0c0.22,0.11,0.47,0.25,0.73,0.4l-0.2,0.24l0.35,0\n\t\tc0.11,0,0.28-0.02,0.5-0.04c-0.03,0.22-0.04,0.37-0.05,0.47l0,0.06c0,0.12,0.01,0.26,0.03,0.44l-0.5-0.01\n\t\tc0.02-0.18,0.04-0.32,0.04-0.43l0-0.15l-1.53,0l0.39,0.05c0.06,0.01,0.1,0.03,0.11,0.07c0.01,0.04-0.02,0.07-0.08,0.11\n\t\tc-0.06,0.03-0.09,0.11-0.08,0.24l0,0.08l0.55,0c0.15,0,0.32-0.01,0.52-0.04l0,0.42c-0.19-0.02-0.36-0.05-0.51-0.04l-0.55,0l0,0.44\n\t\tl0.96,0c0.17,0,0.34-0.01,0.54-0.05l0,0.44c-0.19-0.02-0.37-0.05-0.53-0.04l-0.96,0l0,0.35c0,0.14,0.01,0.31,0.04,0.52l-0.5-0.01\n\t\tc0.02-0.22,0.04-0.4,0.03-0.51l0-0.35l-1.17,0C16.21,6.04,16.04,6.05,15.82,6.08z M17.59,3.46c-0.2,0.24-0.49,0.41-0.85,0.55\n\t\tl1.78,0C18.22,3.83,17.92,3.63,17.59,3.46z M17.1,4.72c-0.05,0-0.09,0.03-0.13,0.08l-0.07,0.1l0.61,0l0-0.08\n\t\tc0.01-0.13-0.01-0.29-0.03-0.47l-0.73,0l0.39,0.2c0.06,0.03,0.08,0.07,0.07,0.1C17.21,4.7,17.17,4.72,17.1,4.72z\"/>\n\t\t<polygon style=\"fill:none;stroke:#0000FF;stroke-miterlimit:10;\" points=\"11.14,17.94 21.76,23.63 24.25,19 13.62,13.31 8.39,13.52 \t\t\"/>\n\t\t<polygon style=\"fill:#0000FF;\" points=\"13.62,13.31 11.14,17.94 8.39,13.52 \t\t\"/> \n\t\t\n<line class=\"<%=cls%>\" x1=\"12.38\" y1=\"15.63\" x2=\"23.01\" y2=\"21.32\" style=\"fill:none;stroke:#0000FF;stroke-miterlimit:10;\"/>\n<path class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-miterlimit:10;\" d=\"M14.4,3.08l-4.25-1.92C7.77,0.09,5.46,0.5,3.78,1.14C0.39,2.45-0.63,6.9,1.95,9.46\n\tc0.45,0.45,0.99,0.87,1.59,1.25l2.75,1.74\"/>\n</svg>",
            "htmlLong": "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",
            "ver": "10",
            "order": 3,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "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1694598056785",
            "styles": "[{\"rtti\":\"QTPercentPointLineStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":3,\"visible\":true,\"line-center-gap\":40}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:xian\",\"cls\":\"cls_1\",\"color\":\"red\",\"visible\":true,\"line-percent\":0,\"along-line\":true,\"along-rotation\":90,\"width\":20,\"height\":20}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:lqgjj\",\"cls\":\"cls_2\",\"color\":\"blue\",\"visible\":true,\"line-percent\":0,\"along-line\":true,\"along-rotation\":90,\"width\":54.1,\"height\":18.9,\"offset\":[30,0]}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:yuanquan\",\"cls\":\"cls_1\",\"color\":\"red\",\"visible\":true,\"line-percent\":0.5,\"width\":40,\"height\":40}},{\"rtti\":\"QTMultiTextLineStyle\",\"options\":{\"text\":\"牵\",\"visible\":true,\"label-type\":\"黑体\",\"line-percent\":0.5,\"label-color\":\"#000000\",\"label-size\":20,\"label-anchor\":\"center\",\"label-offset\":[0,0.2]}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:jiantou\",\"cls\":\"cls_1\",\"color\":\"red\",\"visible\":true,\"line-percent\":1,\"along-line\":true,\"width\":30,\"height\":30}}]",
            "drawType": "curve",
            "width": 29.73,
            "height": 24.31,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5925,
            "pid": 437,
            "name": "海上力量编队",
            "code": "hsllbd",
            "html": "<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 30.7 15.79\" xml:space=\"preserve\">\n<polygon   style=\"fill:none;stroke:#FF0000;stroke-width:0.6;stroke-miterlimit:10;\" points=\"17.53,4.66 22.02,4.66 22.02,2.47 17.53,2.47 15.65,3.58 \t\t\"/>\n<polygon  style=\"fill:none;stroke:#FF0000;stroke-width:0.6;stroke-miterlimit:10;\" points=\"17.53,13.38 22.02,13.38 22.02,11.19 17.53,11.19 15.65,12.29 \t\t\"/>\n<polygon   style=\"fill:none;stroke:#FF0000;stroke-width:0.6;stroke-miterlimit:10;\" points=\"10.23,9.21 14.72,9.21 14.72,7.03 10.23,7.03 8.35,8.13 \t\t\"/>\n<path  style=\"fill:none;stroke:#FF0000;stroke-width:0.6;stroke-miterlimit:10;\" d=\"M19.1,9.22c-2.02,0-2.84-1.31-2.84-1.31s1.13-1.29,2.84-1.29s2.86,1.31,2.86,1.31S21.12,9.22,19.1,9.22z\"/>\n<polygon   style=\"fill:none;stroke:#FF0000;stroke-width:0.4;stroke-miterlimit:10;\" points=\"20.2,8.44 18.16,8.44 18.16,7.48 19.19,7.48 20.2,7.48 \t\t\"/>\n<line  style=\"fill:none;stroke:#FF0000;stroke-width:0.4;stroke-miterlimit:10;\" x1=\"19.19\" y1=\"8.44\" x2=\"19.19\" y2=\"7.48\"/>\n<path   style=\"fill:none;stroke:#FF0000;stroke-width:0.6;stroke-miterlimit:10;\" d=\"M26.13,9.22c-2.02,0-2.84-1.31-2.84-1.31s1.13-1.29,2.84-1.29s2.86,1.31,2.86,1.31S28.14,9.22,26.13,9.22z\"/>\n<polygon   style=\"fill:none;stroke:#FF0000;stroke-width:0.4;stroke-miterlimit:10;\" points=\"27.23,8.44 25.19,8.44 25.19,7.48 26.22,7.48 27.23,7.48 \t\t\"/>\n<line   style=\"fill:none;stroke:#FF0000;stroke-width:0.4;stroke-miterlimit:10;\" x1=\"26.22\" y1=\"8.44\" x2=\"26.22\" y2=\"7.48\"/>\n<rect x=\"0.3\" y=\"0.3\"  style=\"fill:none;stroke:#FF0000;stroke-width:0.6;stroke-miterlimit:10;\" width=\"30.1\" height=\"15.19\"/>\n<line   style=\"fill:none;stroke:#FF0000;stroke-width:0.6;stroke-miterlimit:10;\" x1=\"8.32\" y1=\"8.18\" x2=\"4.09\" y2=\"8.22\"/>\n<polygon   style=\"fill:#FF0000;\" points=\"4.87,9.3 1.01,8.28 4.8,7.07 4.22,8.21 \t\t\"/>\n</svg>",
            "htmlLong": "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",
            "ver": "10",
            "order": 13,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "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1694598056785",
            "styles": "[{\"rtti\":\"QTCenterSymbolStyle\",\"options\":{\"color\":\"#ff0000\",\"cls\":\"cls_1\",\"type\":\"10:hsll\",\"symbol-scale\":0.8,\"symbol-ratio\":2,\"offset\":[0,0]}},{\"rtti\":\"QTRectangleOffsetStyle\",\"options\":{\"line-color\":\"#ff0000\",\"line-width\":9,\"line-dasharray\":[1,0]}}]",
            "drawType": "rectangle",
            "width": null,
            "height": null,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5924,
            "pid": 437,
            "name": "舰艇编队",
            "code": "jiantingbiandui",
            "html": "<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 32.05 11.18\" xml:space=\"preserve\">\n\t\t<polyline class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\" points=\"8.68,10.58 15.27,5.62 8.52,0.6 \t\t\"/>\n\t\t<polyline class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\" points=\"11.69,2.93 0.75,2.93 0.75,8.26 11.69,8.26 \t\t\"/>\n\t\t<line class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\" x1=\"25.46\" y1=\"5.83\" x2=\"15.35\" y2=\"5.73\"/>\n\t\t<polygon class=\"<%=cls%>\" style=\"fill:<color>;\" points=\"25,5.8 23.73,3.68 32.05,5.93 23.56,7.84 \t\t\"/>\n</svg>\n",
            "htmlLong": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtaunz7UUcc4qOwYzqolZ5EqtaVIIHVFYu2KjhkjrVRUxffaSq8Kirzo1kU9GDUHU47Mx5LPREDBDxm2kUop8OoS7/AT2PmBS2h0BA6BgbnJVaMugv2B1DQOs6ZKo1YjJW4P0gZdCeZ0eSQvQ58qqkFVioFBsI9wf0Dziib2TUIMfuc3HqUqzpET+PIRskza+j+alPIY41bk572ijo+Ed2WFc3oowfKZwn/wLqUCsFKQLP8iw8EicGIVaVxkKXGvOYeM6asAepi42/rKJWwkH/Gvl0VZXdA/dSVIbLwrc9EgU+3oqoxPprqhqiKQQL401qk+tsnE4v85u1IleAbK9/TZtePek6qR548XVKndOWrv0NF/5T4SMB0ENO34B15zCEfsCCoSuJrQ3CwgXI1511TTRsQ/owf7IOF9fb9Lovjoix5rCXCQ8lEtSQJ9TRXxlPe5CmBLfuM1u+yqu0gi0IfUghS+Z2cU0VvuY5dmS1U1PTX3T/ATYEYE3I577wWVc/PJ5GQF7tDji0VHkGeYJRa3YQDRTix5KvN+JrfDcAkG7UO6NaK/qxBV/nFj/puhwLm40x4ndSmcTQ0FOHr6/hIiXRUUOBpJwK/cTcEJH8U2yxXdSQ444gM6+nfc4HEMJ1jUVWjwVoguyQxwxctxowzAWKhPGknpa7Xrx6X91VR9vzEmL7nyyKn0Zafn7rjt0P9H97WB5jRz114VjEthTCfoZZSKBbpvtH/d15mA1xvGkzcmJ5M6pBXJVVLSQ+cRVt47gKVYM2bbIMoM7XG/4UXhMsLCkBVzcfHYixaYKK9G6cTD9i8C4gDbij4ZQI8TCiQo074R4ios1MU3P031RZBjR",
            "ver": "10",
            "order": 12,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtaunz7UUcc4qOwYzqolZ5EqtaVIIHVFYu2KjhkjrVRUxffaSq8Kirzo1kU9GDUHU47Mx5LPREDBDxm2kUop8OoS7/AT2PmBS2h0BA6BgbnJVaMugv2B1DQOs6ZKo1YjJW4P0gZdCeZ0eSQvQ58qqkFVioFBsI9wf0Dziib2TUIMfuc3HqUqzpET+PIRskza+j+alPIY41bk572ijo+Ed2WFc3oowfKZwn/wLqUCsFKQLP8iw8EicGIVaVxkKXGvOYeM6asAepi42/rKJWwkH/Gvl0VZXdA/dSVIbLwrc9EgU+3oqoxPprqhqiKQQL401qk+tsnE4v85u1IleAbK9/TZtePek6qR548XVKndOWrv0NF/5T4SMB0ENO34B15zCEfsCCoSuJrQ3CwgXI1511TTRsQ/owf7IOF9fb9Lovjoix5rCXCQ8lEtSQJ9TRXxlPe5CmBLfuM1u+yqu0gi0IfUghS+Z2cU0VvuY5dmS1U1PTX3T/ATYEYE3I577wWVc/PJ5GQF7tDji0VHkGeYJRa3YQDRTix5KvN+JrfDcAkG7UO6NaK/qxBV/nFj/puhwLm40x4ndSmcTQ0FOHr6/hIiXRUUOBpJwK/cTcEJH8U2yxXdSQ444gM6+nfc4HEMJ1jUVWjwVoguyQxwxctxowzAWKhPGknpa7Xrx6X91VR9vzEmL7nyyKn0Zafn7rjt0P9H97WB5jRz114VjEthTCfoZZSKBbpvtH/d15mA1xvGkzcmJ5M6pBXJVVLSQ+cRVt47gKVYM2bbIMoM7XG/4UXhMsLCkBVzcfHYixaYKK9G6cTD9i8C4gDbij4ZQI8TCiQo074R4ios1MU3P031RZBjR1694598056785",
            "styles": "[{\"name\":\"线\",\"rtti\":\"QTLineStyle\",\"options\":{\"line-color\":\"#ff0000\",\"line-opacity\":1,\"line-width\":2}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:jiantou\",\"cls\":\"cls_1\",\"color\":\"red\",\"visible\":true,\"line-percent\":1,\"along-line\":true,\"width\":30,\"height\":30}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:jtbd\",\"width\":45,\"height\":20,\"cls\":\"cls_1\",\"color\":\"red\",\"visible\":true,\"line-percent\":0,\"along-line\":true,\"isMirror\":false,\"along-rotation\":90,\"offset\":[20,0]}}]",
            "drawType": "curve",
            "width": null,
            "height": null,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5931,
            "pid": 437,
            "name": "截击线",
            "code": "jiejixian",
            "html": "<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 28.96 27.71\" xml:space=\"preserve\">\n\t<path   style=\"fill:#FF0000;\" d=\"M3.66,0c0.8,0.97,1.62,2.01,2.15,3.24c0.55,1.22,0.75,2.55,0.75,3.85c-0.02,1.3-0.24,2.63-0.79,3.83\n\t\tc-0.53,1.21-1.37,2.24-2.18,3.19c-0.8,0.96-1.56,1.92-2.03,3.01c-0.48,1.09-0.67,2.28-0.68,3.49c0.01,1.21,0.2,2.41,0.7,3.48\n\t\tc0.49,1.08,1.26,2.01,2.08,2.96L2.9,27.71c-0.8-0.96-1.63-2.01-2.15-3.23C0.2,23.25,0,21.92,0,20.62c0.02-1.3,0.24-2.63,0.79-3.84\n\t\tc0.54-1.21,1.37-2.24,2.18-3.19c0.81-0.95,1.56-1.92,2.04-3.01c0.48-1.09,0.67-2.29,0.68-3.49c-0.01-1.21-0.21-2.4-0.7-3.48\n\t\tC4.49,2.52,3.72,1.59,2.9,0.64L3.66,0z\"/>\n\t<path style=\"fill:#0000FF;\" d=\"M6.06,0c0.8,0.97,1.62,2.01,2.15,3.24c0.55,1.22,0.75,2.55,0.75,3.85c-0.02,1.3-0.24,2.63-0.79,3.83\n\t\tc-0.53,1.21-1.37,2.24-2.18,3.19c-0.8,0.96-1.56,1.92-2.03,3.01c-0.48,1.09-0.67,2.28-0.68,3.49c0.01,1.21,0.2,2.41,0.7,3.48\n\t\tc0.49,1.08,1.26,2.01,2.08,2.96L5.3,27.71c-0.8-0.96-1.63-2.01-2.15-3.23C2.6,23.25,2.4,21.92,2.4,20.62\n\t\tc0.02-1.3,0.24-2.63,0.79-3.84c0.54-1.21,1.37-2.24,2.18-3.19c0.81-0.95,1.56-1.92,2.04-3.01c0.48-1.09,0.67-2.29,0.68-3.49\n\t\tc-0.01-1.21-0.21-2.4-0.7-3.48C6.89,2.52,6.12,1.59,5.3,0.64L6.06,0z\"/>\n<line style=\"display:none;fill:none;stroke:#FF0000;stroke-width:0.5;stroke-miterlimit:10;\" x1=\"3.08\" y1=\"-15.48\" x2=\"3.08\" y2=\"58.35\"/>\n</svg>",
            "htmlLong": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtatXy2x0TPEFUNFFRU1ISd0oScB7OQsUWDUKg8puurFc4n/n8AIFJP+XmHSZpbgCd6w3PuWY1bCTQycVeFeiNTwQJbDGiIVRDjad6Ij23JLV7mpZFVDd5Lx1wnp3uDU0EsehcR8agJ4WZvA7BPP7nAIx290beotboneMOW/6uJQsvsdca6J2pLuQCYIMWVrahV55ahUb58vyrKqVV6eCokF9kzS5PnFVq6ygYWDQixivdecphIszQ2ldvk4xLNvOIpaOt0rS5nanvs6keSTrey8wUKe9zsm0CLn+VpKBuLIAhCh1KhXG80VMs0Gcpdq9Btd1tffcD8RhEzoRVHsbXziuaxJrYZ8HeImsoFAGRRTJKI+c1fyzw2AzQ8IsOugVnC2d2uuOPNU7Le2hHsDiCFTpKmlg23F3rx5axM0EGfFKOE3Kod7LdPZ2F+xHFDH/kEsaP9tYC68cps2cizOz5MTXMm0D2xaKf3VGcOezboDn39GkKQgakVwDd2fhXcil8VwvTZarZMep4BMWd1gAQCbyXny6QD+6crBx+DpwDgfiBidHWGTxTeOFfmbFy04k2LBStSk18rxDEpJiSkUIJfQTzcBZUql0ujilZbWCZkx2/OuYYvBBbr5NeMtgEzJnJiInGSeeFg9fqfHR1RevU/FKRA0vTFjhghVcPsU5ITJGxuV3VgrxyjLiwsxSPGTHV0KIBOpM+Trp6K1mprcd3mT7b7JviUN8z2sTpcFATjT1IXdniL3UkkB8mmlLrnb0xrAJFDGkbE30g1s9zCbqizYSfzagP84BT3IoDtXRk17Fsr05nU6KXjphAPeKTjVAdcHJiKGJQusGs3DMFj/MBcXy5Kqpli0uF1qqJj6tnsLKSPljZvHf1DjXpVrFHMNwrgTEHD3RRDA/TXgAosVJ+/Hb1gtYhaE80eyc+PmTBluacyQZ50zgbej1XXfRgGQELzM15TpxgZUutikDZ7Z1qfnAYdNnv5mb0XW1YcfuNv+0EEKUCI3Sh+/tkJnNaLWbnaQT2Uo0A7YAS5LY5NoF2KcbzCEd3FKzJteNxJs3cMCEEh10mJqxSzYGayJZdYuRG6BuLTVS62bLvWtH2U16LU7yipsquDM2x+jdlS0GwFhzVZXdUs0x5Gmi2RE4+boNbyFuutK0hLN2XXXv8m0d/nAZ0E4rWuHKnjnQWiXJDwMr3PkipLzCFbpc6XSRKsNCnLHC6Zcxm5ge8TB/s8djqfEMvH9+EiwpgMWT0jGsbEPXMEcpdnabW1XIy18dyS+5YQOXFg3xc5RR6B1t914aPwi+SU5LZD10NvVhJckIZPLX/LZplFEWyYv1Ls4xRpwBt8QfE9gnVuy0Gh2jafBPoSMsxKos3XMnKrU40AWPV13AdcnnvV8uzzRBjZSV9yz22NiU5VlUUrfXZ8lTMTRJrzXNZfp2BjzxC9ln/RdWdjw+reuaAfUqDp8AKtZ8xPhcefTlICk0iemWn1cbhTmwzysmLGzDbfFqkIhUn1WhIVFUgaEUKkRMhDeE9WWE3ZwwhYn/Nf4hYL7sF8csrc0aMrNBY0OLMbxtGfQw/eqdM+uyjieWSOjjHdRhI4aI7G38xUDD3Y6DRDSa6/CNshbKyZHxsDcYLC8vOdThQ/ezIj4mrevQJkYMOi2/dtse3ULnxhY8K5nVORx4f5IOtZmQg9nLeFGETjqveUYlOm3NL38szW9ktjJJNRrazIz4eL21+CPmVKi2hxziiBSyVFT+pq60",
            "ver": "10",
            "order": 19,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtatXy2x0TPEFUNFFRU1ISd0oScB7OQsUWDUKg8puurFc4n/n8AIFJP+XmHSZpbgCd6w3PuWY1bCTQycVeFeiNTwQJbDGiIVRDjad6Ij23JLV7mpZFVDd5Lx1wnp3uDU0EsehcR8agJ4WZvA7BPP7nAIx290beotboneMOW/6uJQsvsdca6J2pLuQCYIMWVrahV55ahUb58vyrKqVV6eCokF9kzS5PnFVq6ygYWDQixivdecphIszQ2ldvk4xLNvOIpaOt0rS5nanvs6keSTrey8wUKe9zsm0CLn+VpKBuLIAhCh1KhXG80VMs0Gcpdq9Btd1tffcD8RhEzoRVHsbXziuaxJrYZ8HeImsoFAGRRTJKI+c1fyzw2AzQ8IsOugVnC2d2uuOPNU7Le2hHsDiCFTpKmlg23F3rx5axM0EGfFKOE3Kod7LdPZ2F+xHFDH/kEsaP9tYC68cps2cizOz5MTXMm0D2xaKf3VGcOezboDn39GkKQgakVwDd2fhXcil8VwvTZarZMep4BMWd1gAQCbyXny6QD+6crBx+DpwDgfiBidHWGTxTeOFfmbFy04k2LBStSk18rxDEpJiSkUIJfQTzcBZUql0ujilZbWCZkx2/OuYYvBBbr5NeMtgEzJnJiInGSeeFg9fqfHR1RevU/FKRA0vTFjhghVcPsU5ITJGxuV3VgrxyjLiwsxSPGTHV0KIBOpM+Trp6K1mprcd3mT7b7JviUN8z2sTpcFATjT1IXdniL3UkkB8mmlLrnb0xrAJFDGkbE30g1s9zCbqizYSfzagP84BT3IoDtXRk17Fsr05nU6KXjphAPeKTjVAdcHJiKGJQusGs3DMFj/MBcXy5Kqpli0uF1qqJj6tnsLKSPljZvHf1DjXpVrFHMNwrgTEHD3RRDA/TXgAosVJ+/Hb1gtYhaE80eyc+PmTBluacyQZ50zgbej1XXfRgGQELzM15TpxgZUutikDZ7Z1qfnAYdNnv5mb0XW1YcfuNv+0EEKUCI3Sh+/tkJnNaLWbnaQT2Uo0A7YAS5LY5NoF2KcbzCEd3FKzJteNxJs3cMCEEh10mJqxSzYGayJZdYuRG6BuLTVS62bLvWtH2U16LU7yipsquDM2x+jdlS0GwFhzVZXdUs0x5Gmi2RE4+boNbyFuutK0hLN2XXXv8m0d/nAZ0E4rWuHKnjnQWiXJDwMr3PkipLzCFbpc6XSRKsNCnLHC6Zcxm5ge8TB/s8djqfEMvH9+EiwpgMWT0jGsbEPXMEcpdnabW1XIy18dyS+5YQOXFg3xc5RR6B1t914aPwi+SU5LZD10NvVhJckIZPLX/LZplFEWyYv1Ls4xRpwBt8QfE9gnVuy0Gh2jafBPoSMsxKos3XMnKrU40AWPV13AdcnnvV8uzzRBjZSV9yz22NiU5VlUUrfXZ8lTMTRJrzXNZfp2BjzxC9ln/RdWdjw+reuaAfUqDp8AKtZ8xPhcefTlICk0iemWn1cbhTmwzysmLGzDbfFqkIhUn1WhIVFUgaEUKkRMhDeE9WWE3ZwwhYn/Nf4hYL7sF8csrc0aMrNBY0OLMbxtGfQw/eqdM+uyjieWSOjjHdRhI4aI7G38xUDD3Y6DRDSa6/CNshbKyZHxsDcYLC8vOdThQ/ezIj4mrevQJkYMOi2/dtse3ULnxhY8K5nVORx4f5IOtZmQg9nLeFGETjqveUYlOm3NL38szW9ktjJJNRrazIz4eL21+CPmVKi2hxziiBSyVFT+pq601694598056785",
            "styles": "[{\"rtti\":\"QTLineStyle\",\"options\":{\"line-color\":\"#ff0000\",\"line-width\":5,\"visible\":true,\"line-offset\":10}},{\"rtti\":\"QTLineStyle\",\"options\":{\"line-color\":\"#0000ff\",\"line-width\":5,\"visible\":true,\"line-offset\":-10}}]",
            "drawType": "curve",
            "width": 30.73,
            "height": 30.73,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5929,
            "pid": 437,
            "name": "蓝方海空战力保存-疏泊方向",
            "code": "lfhkzlbcsbfx",
            "html": "<svg  x=\"0px\" y=\"0px\" viewBox=\"0 0 42.24 15.76\" xml:space=\"preserve\">\n\t\t<polyline  style=\"fill:none;stroke:#0000FF;stroke-width:1.5;stroke-miterlimit:89;\" points=\"39.93,0.71 11.93,10.21 11.93,14.41 1.43,7.91 11.93,1.51 11.93,5.71 39.93,14.31 \t\t\"/>\n\t\t<polygon style=\"fill:none;stroke:#0000FF;stroke-width:0.5;stroke-miterlimit:10;\" points=\"37.7,8.93 41.99,8.93 41.99,6.82 37.7,6.82 35.89,7.89 \t\t\"/>\n\t\t<line style=\"fill:none;stroke:#0000FF;stroke-width:0.5;stroke-miterlimit:10;\" x1=\"34.47\" y1=\"7.94\" x2=\"27.64\" y2=\"7.94\"/>\n\t\t<line style=\"fill:none;stroke:#0000FF;stroke-width:0.5;stroke-miterlimit:10;\" x1=\"30.12\" y1=\"7.94\" x2=\"32.37\" y2=\"10.22\"/>\n\t\t<line  style=\"fill:none;stroke:#0000FF;stroke-width:0.5;stroke-miterlimit:10;\" x1=\"32.37\" y1=\"5.69\" x2=\"30.12\" y2=\"7.96\"/>\n</svg>\n",
            "htmlLong": "/VIKyDW777DkZhyE+l0QHGklKzTtinga91Tkbs8RouoaqGAYfTyc6OPvb2D44aENPlUsfW4BDSfCpm4Bypn0FS3utd6ft3wDGHE3PmPnZF4IoBQiwQ3DkHsrQ4bd6uuJ4EFzT1mZC+jxuvtOTDZ59UcP1zeDJAPkLXxGNUwRBx44f/JkHcEvnXxSyw8dmNyfhP3Nb22nNsdwBX/qdBh7ClNB54LLDp+uc01KxQE/f9dznAjPfAfNSDb37VJ4J9yoo+38lOA8uAmgs5bU+g/QGV9e/n0qArBOnuCOxextz3oNEgM6uVfVD1CP/6W6Nrbuevq3XtdivksxTjBgf+DGhydouCZx387BAZn+8QJttT7IVBPhuJ+4Ja/7D1MJTZKcauezWd0uxvmSiE6Wk1ArzNQC/ejVUtUIMHLGFOTHkVQoYSBRW2zC8rdnjEbBxGMGSg5nbUjLSWYjOrh52teLGXATmOvN9d6tBVc4M/sGplJnkBYCbZF3fqxy0amQy/zIgz6W674Gu2TOcpXjjO+f05IxEGhJ7FuY4vJabdNXPyFxZmEJhTGfkYiKSlyMyPRfUyTINXRdnbpdR5H0w4Htj5ULG91mDO/g64FLSt3hI2TjZ2A3OoKo1Cymevej5xMnLBIbl3fer4N1Sj+5mrtA/Ekihpv9w86S9bGs8hVng5mvH6tON2BDhbsfR4ab53+acUHEJ5AV0T1GylY1c9Sizlhil8zpdP3Um4Cfw4g5h8Wtj+BFA/DAXP9544qc2uSq55Yo3pPajqmJ8Cb5oknIWYPkzs8xqfBTrl0cXrL/rNoTE9cbblo3+xtzDcg1JNB0SrN+1ASrSYjJyy92n4lAiYrRkEYuefsybXwH074hpMPu61yoLxgG6zsQ7BXEWHkOvG62puAhl+jATnKJV5L4Oan1Nb/17KlAz85Nl9PvgGicXaP9ido8RpcJlW8HZdIe4CQ0lMXTy3Yti7jFU7E7pzTc0I661VBTt7FhJUhTrQvtLPVZh6uj+p6/BwehvtQLa9fR5Bx+x1v5U9qRKVpkupNAWf6zaJycq9ASbV8zP2WQkftfR0V3JZmq1Uu6IXWH",
            "ver": "10",
            "order": 17,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "/VIKyDW777DkZhyE+l0QHGklKzTtinga91Tkbs8RouoaqGAYfTyc6OPvb2D44aENPlUsfW4BDSfCpm4Bypn0FS3utd6ft3wDGHE3PmPnZF4IoBQiwQ3DkHsrQ4bd6uuJ4EFzT1mZC+jxuvtOTDZ59UcP1zeDJAPkLXxGNUwRBx44f/JkHcEvnXxSyw8dmNyfhP3Nb22nNsdwBX/qdBh7ClNB54LLDp+uc01KxQE/f9dznAjPfAfNSDb37VJ4J9yoo+38lOA8uAmgs5bU+g/QGV9e/n0qArBOnuCOxextz3oNEgM6uVfVD1CP/6W6Nrbuevq3XtdivksxTjBgf+DGhydouCZx387BAZn+8QJttT7IVBPhuJ+4Ja/7D1MJTZKcauezWd0uxvmSiE6Wk1ArzNQC/ejVUtUIMHLGFOTHkVQoYSBRW2zC8rdnjEbBxGMGSg5nbUjLSWYjOrh52teLGXATmOvN9d6tBVc4M/sGplJnkBYCbZF3fqxy0amQy/zIgz6W674Gu2TOcpXjjO+f05IxEGhJ7FuY4vJabdNXPyFxZmEJhTGfkYiKSlyMyPRfUyTINXRdnbpdR5H0w4Htj5ULG91mDO/g64FLSt3hI2TjZ2A3OoKo1Cymevej5xMnLBIbl3fer4N1Sj+5mrtA/Ekihpv9w86S9bGs8hVng5mvH6tON2BDhbsfR4ab53+acUHEJ5AV0T1GylY1c9Sizlhil8zpdP3Um4Cfw4g5h8Wtj+BFA/DAXP9544qc2uSq55Yo3pPajqmJ8Cb5oknIWYPkzs8xqfBTrl0cXrL/rNoTE9cbblo3+xtzDcg1JNB0SrN+1ASrSYjJyy92n4lAiYrRkEYuefsybXwH074hpMPu61yoLxgG6zsQ7BXEWHkOvG62puAhl+jATnKJV5L4Oan1Nb/17KlAz85Nl9PvgGicXaP9ido8RpcJlW8HZdIe4CQ0lMXTy3Yti7jFU7E7pzTc0I661VBTt7FhJUhTrQvtLPVZh6uj+p6/BwehvtQLa9fR5Bx+x1v5U9qRKVpkupNAWf6zaJycq9ASbV8zP2WQkftfR0V3JZmq1Uu6IXWH1694598056785",
            "styles": "[{\"rtti\":\"QTJXArrowOutlineStyle\",\"options\":{\"line-color\":\"blue\",\"line-width\":8,\"visible\":true}},{\"rtti\":\"QTMultiPlotPolygonStyle\",\"options\":{\"type\":\"10:6200\",\"cls\":\"cls_2\",\"color\":\"blue\",\"visible\":true,\"width\":40,\"height\":40,\"index\":1}},{\"rtti\":\"QTMultiPlotPolygonStyle\",\"options\":{\"type\":\"10:7200\",\"cls\":\"cls_2\",\"color\":\"blue\",\"visible\":true,\"width\":40,\"height\":40,\"index\":2}}]",
            "drawType": "directarrow",
            "width": null,
            "height": null,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5928,
            "pid": 437,
            "name": "联合布雷",
            "code": "lhbl",
            "html": "<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 44 22.6\" xml:space=\"preserve\">\n\t\t<rect x=\"0.8\" y=\"0.8\" style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\" width=\"42.5\" height=\"21.1\"/>\n\t\t<rect x=\"2.9\" y=\"2.8\" style=\"fill:none;stroke:#FF0000;stroke-miterlimit:10;\" width=\"38.3\" height=\"17\"/>\n\t\t<path style=\"fill:#FF0000;\" d=\"M25.4,12.1c0,1.8-1.5,3.3-3.3,3.3s-3.3-1.5-3.3-3.3s1.5-3.3,3.3-3.3S25.4,10.3,25.4,12.1L25.4,12.1z\"/>\n\t\t<line style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\" x1=\"16.8\" y1=\"8.5\" x2=\"27.6\" y2=\"8.5\"/>\n</svg>\n",
            "htmlLong": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtauX1jO2ZCLtyQgxTUbHCPau3jZGVBXJEqYtmD26qPC0nutL6iEfhvzdor6BZYMKeBOambgJoQBy27OxohqiatUYlHz9AyAGEeIwcGuIm7mRVcFL/5CiNY1Zl/69x/pCe2eFk/t7400d9MA/toYR3TEr1KVqmrCBqcSvlh/PcMXi8JeeCToEFleXyo5O2t1i9TTcih8ASVKNXTUVpWHC/1xM4/9CdS1O0Cvs+d2qEHg8OQOhw/RYREBXFiRlUGiZefQiTR5EvAH5D4xGJZerzXS9Vb0rkR+jAuaCbXE+7udXH0MK63hJrqMVNDgyrAUg0OEFw8fT9qTyCeBo1uzjuneTu5TS2fawXAAKtuEUAs0Upa+sc1o/nBWmv4ZbqvaxOqqolRkU76+NxM78FBw2cesLA2Vjc1/clhC6bBb92NsrfJhBhgMZeemyhfSSy1G13Hn/P/VLbXqm8s7c375MUrOL9DCV/zyb8NyTntLVOR51ba98pKzW+aJdrbq1kB869T70YH8N9lsHs4EG/oHd2uDjh2/kp4rmdYD7ULQ1bkVSvF+5MV8Xoy+IL/F8Q2ccwkyArHtgLhcbOXrH72rD3Eh15hLERCZEnHT8iwcPloggDYUwP/dGP67pILXT9ev/4gnJh/Vm5U/qPuBziWeiaWs+lhXxBS41VKi79153F1nS3tt6hwBHCofwVv+bn88NNTVZKdKM3hnxOtVUv5FZLT2x/hRWb/BTUTBAGHQ142Q9+8ShFFbXpAYbLdB1ytFEsWE=",
            "ver": "10",
            "order": 16,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtauX1jO2ZCLtyQgxTUbHCPau3jZGVBXJEqYtmD26qPC0nutL6iEfhvzdor6BZYMKeBOambgJoQBy27OxohqiatUYlHz9AyAGEeIwcGuIm7mRVcFL/5CiNY1Zl/69x/pCe2eFk/t7400d9MA/toYR3TEr1KVqmrCBqcSvlh/PcMXi8JeeCToEFleXyo5O2t1i9TTcih8ASVKNXTUVpWHC/1xM4/9CdS1O0Cvs+d2qEHg8OQOhw/RYREBXFiRlUGiZefQiTR5EvAH5D4xGJZerzXS9Vb0rkR+jAuaCbXE+7udXH0MK63hJrqMVNDgyrAUg0OEFw8fT9qTyCeBo1uzjuneTu5TS2fawXAAKtuEUAs0Upa+sc1o/nBWmv4ZbqvaxOqqolRkU76+NxM78FBw2cesLA2Vjc1/clhC6bBb92NsrfJhBhgMZeemyhfSSy1G13Hn/P/VLbXqm8s7c375MUrOL9DCV/zyb8NyTntLVOR51ba98pKzW+aJdrbq1kB869T70YH8N9lsHs4EG/oHd2uDjh2/kp4rmdYD7ULQ1bkVSvF+5MV8Xoy+IL/F8Q2ccwkyArHtgLhcbOXrH72rD3Eh15hLERCZEnHT8iwcPloggDYUwP/dGP67pILXT9ev/4gnJh/Vm5U/qPuBziWeiaWs+lhXxBS41VKi79153F1nS3tt6hwBHCofwVv+bn88NNTVZKdKM3hnxOtVUv5FZLT2x/hRWb/BTUTBAGHQ142Q9+8ShFFbXpAYbLdB1ytFEsWE=1694598056785",
            "styles": "[{\"rtti\":\"QTBorderOffsetStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":8}},{\"rtti\":\"QTBorderOffsetStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":5,\"offset\":-13}},{\"rtti\":\"QTSymbolStyle\",\"options\":{\"size\":32,\"visible\":true,\"rotation\":0,\"type\":\"10:leiqu\",\"color\":\"red\",\"cls\":\"cls_1\",\"opacity\":1,\"height\":15.6,\"width\":21.6,\"offset\":[0,0],\"layer-opacity\":1,\"country\":\"\",\"visibleMax\":true,\"isMirror\":false}}]",
            "drawType": "polygon",
            "width": 30.73,
            "height": 30.73,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5916,
            "pid": 437,
            "name": "联合兵力封锁",
            "code": "lhblfs",
            "html": "<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 51.8 30.6\" xml:space=\"preserve\">\n<rect x=\"4.4\" y=\"4.6\" class=\"<%=cls%>\" width=\"42.9\" height=\"21.5\" style=\"fill:none;stroke:<color>;stroke-width:1.8;stroke-miterlimit:10;\"/>\n<rect x=\"6.7\" y=\"6.9\" class=\"<%=cls%>\" width=\"38.3\" height=\"17\" style=\"fill:none;stroke:<color>;stroke-miterlimit:10;\"/>\n<polygon class=\"<%=cls%>\" style=\"fill:<color>;\" points=\"23.8,4.3 25.3,0 26.7,4.4 \t\t\"/>\n<polygon class=\"<%=cls%>\" style=\"fill:<color>;\" points=\"26.7,7.3 25.2,11.7 23.8,7.3 \t\t\"/>\n<polygon class=\"<%=cls%>\" style=\"fill:<color>;\" points=\"47.5,14.4 51.8,15.9 47.5,17.3 \t\t\"/>\n<polygon class=\"<%=cls%>\" style=\"fill:<color>;\" points=\"44.8,17.4 40.4,15.9 44.8,14.4 \t\t\"/>\n<polygon class=\"<%=cls%>\" style=\"fill:<color>;\" points=\"23.6,23.5 25.1,19.2 26.6,23.5 \t\t\"/>\n<polygon class=\"<%=cls%>\" style=\"fill:<color>;\" points=\"26.8,26.2 25.2,30.6 23.8,26.2 \t\t\"/>\n<polygon class=\"<%=cls%>\" style=\"fill:<color>;\" points=\"4.4,17.3 0,15.9 4.3,14.4 \t\t\"/>\n<polygon class=\"<%=cls%>\" style=\"fill:<color>;\" points=\"7.2,14.4 11.6,15.9 7.2,17.4 \t\t\"/>\n</svg>",
            "htmlLong": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtav+5ZpvEtMq74dM36aJmIf8pVmegvfQ2rhWROxGaTiKwKqQd6V9hgAGJfd/pFKImjJOJEGVBkXDTXCjpLF/bA2KjV+VcZZVXSfifUNF33pzguvO4YAoz1ARBLSThK1E7zilYC+DNbAB6z6OU2L8nJXlpAvtA34pB/B+3ScC/MP6UQbPJ9ITlyUQ98T5lKIVw+AesfLk45cd1sjWkYYgpHC5hT7mV/X2qzezFfTgWMzMPwFw4xzcXbRqJQGgiGMBIlzyt9M6/VmdsBNyfEYCH34qqn4t/BRJaPuPF+Za963GOC4aBYWHsckCQAng93A7MjDIT64e3izh7/pxAxSRe4wiO/N9WwVyyxQ2CZHSjEkWxNHeKBmjOTZrTkbE6ME8nPfRQAI0yjjqcbW67mmf2kkozP9xsFLZT9js5Aqr+R+EIWLPyG8WlSvaEkfCkiwrIY4HBV49FnJvU57mGJA/VboLZj88o065GyOiZDZMbEaD9vRRBdQ8QRAVO/3Z3Wl9nVCxNkF06doiZVAY6Hu3N/VC33yvFh4amqZbzhe8WdeoLTOx7zxNB4Ae4+MxlBQjIhR4B88KfE1z++VoelQpFLC9JJ5livutr2Q/3RsOSfNt+78JdwScFJVHRU5T8CUE2HECnvfQ7NLCAtnSlvUlm0jpiBWc40hL8Jjk/Yw7iSd/tzYzQCgL9S00AlA55GhILXweX2y50vJVry4/qglhvYSVJHs3/3vBjd+vXulwv+OwQFUbXRhHSScmJPzLu8Vslf4WymWn3F1gFO9aSPfwatJPFUPjSulIXidmeaC5hBWRBerQ1eYjV2h6VMN+F06XbWWoZUZcXDoBY2ldWdST+NwxxXJNBZM3VigqDH5dvJcp91z5qINdm8ZpUmDaLo9/VhW8lfFU3ZSaQLhrhoiDweEbiVPwavj7hcnJ+hlCaTtPDsvZl8PDojtprtMHnDJWPdelZ8Ac/2gXsD/ySYX0fYRuwwXvlaRg7JQBdFvZft2eymOR/RsLHIY+wf4XjSM+Men4SO8ybnQXeBD8ffaK/vnxixxHrv6Nilyij+kXp0C6B7e4TAluxQlKjS+rV4uzvtXIaRkHa3JE1Tq7N1Dc+Ceb+kj28hltfiTSxJlqMnRyHRyT8vKj16mVrR7TdPPZgEREhove5n7vp1hf+QBByDe7jcR79MmXhz/GVAU/xe/2BmHXfxGDejWoEmS8aDWGxGzoA8dkfywMnbK5I0xKg7Npx+0pFpVrWrNGjxjT3ZhycZUA04AF959JtD6VpyJ2+2qAW7LrBPsiANQ1/inGAuZaeIeB6riKU2GxkUBN2UI8zz8+E0oT8b1J7w86PiKK6WzINVgVZYGBRV9INmTKFNNaHyscon75B9PV8Qlg8tqyjOIH5FC0PBC3nFpBVpJK4iVKk7Lk4QronF3vPrD16cn5",
            "ver": "10",
            "order": 4,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtav+5ZpvEtMq74dM36aJmIf8pVmegvfQ2rhWROxGaTiKwKqQd6V9hgAGJfd/pFKImjJOJEGVBkXDTXCjpLF/bA2KjV+VcZZVXSfifUNF33pzguvO4YAoz1ARBLSThK1E7zilYC+DNbAB6z6OU2L8nJXlpAvtA34pB/B+3ScC/MP6UQbPJ9ITlyUQ98T5lKIVw+AesfLk45cd1sjWkYYgpHC5hT7mV/X2qzezFfTgWMzMPwFw4xzcXbRqJQGgiGMBIlzyt9M6/VmdsBNyfEYCH34qqn4t/BRJaPuPF+Za963GOC4aBYWHsckCQAng93A7MjDIT64e3izh7/pxAxSRe4wiO/N9WwVyyxQ2CZHSjEkWxNHeKBmjOTZrTkbE6ME8nPfRQAI0yjjqcbW67mmf2kkozP9xsFLZT9js5Aqr+R+EIWLPyG8WlSvaEkfCkiwrIY4HBV49FnJvU57mGJA/VboLZj88o065GyOiZDZMbEaD9vRRBdQ8QRAVO/3Z3Wl9nVCxNkF06doiZVAY6Hu3N/VC33yvFh4amqZbzhe8WdeoLTOx7zxNB4Ae4+MxlBQjIhR4B88KfE1z++VoelQpFLC9JJ5livutr2Q/3RsOSfNt+78JdwScFJVHRU5T8CUE2HECnvfQ7NLCAtnSlvUlm0jpiBWc40hL8Jjk/Yw7iSd/tzYzQCgL9S00AlA55GhILXweX2y50vJVry4/qglhvYSVJHs3/3vBjd+vXulwv+OwQFUbXRhHSScmJPzLu8Vslf4WymWn3F1gFO9aSPfwatJPFUPjSulIXidmeaC5hBWRBerQ1eYjV2h6VMN+F06XbWWoZUZcXDoBY2ldWdST+NwxxXJNBZM3VigqDH5dvJcp91z5qINdm8ZpUmDaLo9/VhW8lfFU3ZSaQLhrhoiDweEbiVPwavj7hcnJ+hlCaTtPDsvZl8PDojtprtMHnDJWPdelZ8Ac/2gXsD/ySYX0fYRuwwXvlaRg7JQBdFvZft2eymOR/RsLHIY+wf4XjSM+Men4SO8ybnQXeBD8ffaK/vnxixxHrv6Nilyij+kXp0C6B7e4TAluxQlKjS+rV4uzvtXIaRkHa3JE1Tq7N1Dc+Ceb+kj28hltfiTSxJlqMnRyHRyT8vKj16mVrR7TdPPZgEREhove5n7vp1hf+QBByDe7jcR79MmXhz/GVAU/xe/2BmHXfxGDejWoEmS8aDWGxGzoA8dkfywMnbK5I0xKg7Npx+0pFpVrWrNGjxjT3ZhycZUA04AF959JtD6VpyJ2+2qAW7LrBPsiANQ1/inGAuZaeIeB6riKU2GxkUBN2UI8zz8+E0oT8b1J7w86PiKK6WzINVgVZYGBRV9INmTKFNNaHyscon75B9PV8Qlg8tqyjOIH5FC0PBC3nFpBVpJK4iVKk7Lk4QronF3vPrD16cn51694598056785",
            "styles": "[{\"rtti\":\"QTBorderOffsetStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":8,\"positions\":[\"outer\"]}},{\"rtti\":\"QTBorderOffsetStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":5,\"triangle-width\":10,\"positions\":[\"inner\"],\"offset\":-13}}]",
            "drawType": "polygon",
            "width": 30.73,
            "height": 30.73,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5917,
            "pid": 437,
            "name": "联合登岛集群",
            "code": "lhddjq",
            "html": "<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 29.1 15.6\" xml:space=\"preserve\">\n<rect x=\"0.75\" y=\"0.75\" style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\" width=\"27.6\" height=\"14.1\"/>\n<line  style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\" x1=\"28.25\" y1=\"3.65\" x2=\"0.75\" y2=\"3.65\"/>\n<path d=\"M15.56,7.92v0.45h-2.57V7.96c-0.07,0.08-0.15,0.15-0.22,0.22c-0.52,0.49-1.16,0.92-1.92,1.3l-0.32-0.54\nc0.58-0.26,1.1-0.58,1.57-0.97c-0.28-0.22-0.6-0.47-0.96-0.74l0.42-0.38c0.47,0.35,0.79,0.6,0.97,0.74\nc0.35-0.37,0.63-0.74,0.83-1.11H11.1V5.93h2.91v0.56c-0.24,0.49-0.55,0.94-0.92,1.35h2.4c-0.5-0.56-0.89-1.29-1.2-2.18l0.56-0.11\nc0.12,0.34,0.25,0.64,0.39,0.9c0.53-0.31,0.96-0.59,1.3-0.84l0.38,0.42c-0.39,0.26-0.86,0.55-1.42,0.87\nc0.14,0.21,0.29,0.4,0.46,0.58c0.5-0.29,0.94-0.57,1.33-0.84l0.38,0.42c-0.35,0.24-0.79,0.51-1.31,0.81\nc0.43,0.36,0.97,0.66,1.62,0.9l-0.32,0.58C16.79,8.95,16.08,8.47,15.56,7.92z M15.53,12.08h2.21v0.54H10.8v-0.54h2.26\nc-0.23-0.35-0.44-0.64-0.63-0.88l0.58-0.17c0.25,0.31,0.5,0.66,0.75,1.05h1.09c0.23-0.34,0.45-0.69,0.65-1.06l0.6,0.17\nC15.93,11.5,15.74,11.8,15.53,12.08z M16.62,10.99H11.9V9.05h4.72V10.99z M15.98,10.47v-0.9h-3.43v0.9H15.98z\"/>\n\n</svg>",
            "htmlLong": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtaum0XNYi6hkjl3Yqj512dK/53sPTWm8t/xh8MxO+asPSDi4vOmAw0+zzkvrK8squL2oKb1CIbAF8Q8HrMPJ0MCblB35yvJlISHh+z60p+g30As/6ok6+RjZchWB+w4zCr/jhkzNcGoyNnENuUbQKbkr+Cu8erkMpjg7uP6lB/RTa9/o9py+CFeFv8JHeomZvxN9F5SM87En/A4vP2SzT3OYoZoGr8pQtpgpmvU+0AQzRZdJVjMlfPidPgZA5clygZQ+rfrxyQRGNgDaI9O44cBg27J9MUl064bpKvwo73nxJYWHJT989d7NwARLS5pyCPH9JVb/C5BkMminQbCXniQIO0J6EALt7ohO6e4uAwt5hW32VqTghvSLFEO/7zBN2WUR1hMp/bRH55cfxDYKtiVhEuy+zhoIrEsphnLA3JhBkL4eH31XPgks9x/Wiclz+7uiFflG1sClqrCVY9FKH8WaIeF1mBZUwyxWfJNJQl1nq+34lpI/D+DU9g4QRXVkBNTDWuFMvgoR7d1z1A/E+cG9NvCHC73hXBvWfk3ImZ7yHrowHrnGj4kjO1J3Bl9J/RXd++imwfZxdEcL8SGszV4y9Fd4FSkJdmbVBt1M7jRuMwI2BGyiDJOnHOxA4LkBoc8aSdc1mio+xQInkNq/3Xv0K0W+eUmnv8UdoymZF7u88PUQlyKXkf5plSlIo+09/tdSievKQL5A91kQcuF+A0v1IlJ8jC+36JwqZo6r5B4xfzSjAJQ3YU2KEMw0/jHLShc00H50VgYe1XSF7p8Pq21dODXSdEmFEIzNZg+1qImyY9M4DKbQ/NOi739xCjiYHI7pUNyJFoS99lcaiJEndxkHk6m7d/zTCDRYgk6NvhxHy7stisteeVOOnnho9InMWrVs0TyGsDYh+4omzuHEt1XXE2L9WBuENE+30gRFAaLeLcUHHiYOc06morG/oYsU1VaRBqUGhpxFONBiCcSBGv5vjduDFXs7OpHCkjybqGkVlT3/pPFdJEbuLcFsBuDWVUsiRQabIStgSHqSZPeIpqROH9qlzGXrk/BwllJi04k8VOI9yT6xM/OxC17KZOHwL1vCORcdW7oQ/h4Ilz1xM3fvNHdSK7c+5YeGGbvDzKVuoMn0tq9pNJ7mra4xjc4iq57e4rFivsnqBZKKB+1M64H6hLqVrKsnwkGWRvpYCFy1Y8XkSRJbkraXsTei0S3TG9fwdSrhmRyNKNAF/aoUg+6Gc4hg5eVmsVXl1WzeaGyAv2rEsQFG6jOgneZkyYYFos/SnGyZ0MX52rMd128rLT2tDRfvkNybuNHs1QmQDDOZUjiO/lrrPXBG3rwR9MEnMldR8IQOgQo+zASY5bvrM2E03/4ZdZxNLe/p9LHl6c9UQh9MNMzrbVHCK18JEVcWKg+zvLlYJX4a2EbXcIKY53Al3md+5fQe6yKSXGfNwVx+NTqrO3Q653Ak224kAkSJj3vQphJx7DgrxxKll8KryN2VVRUAvxQssZspOzM4Zh+W4odsLmTw2J8YG8AWTyfxSICBw7MhlNIRkDMQVVEILQOt93J/cnEvY0q1HDXzmVHLU/oApAyKhlkulPOPFDaaQBo=",
            "ver": "10",
            "order": 5,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtaum0XNYi6hkjl3Yqj512dK/53sPTWm8t/xh8MxO+asPSDi4vOmAw0+zzkvrK8squL2oKb1CIbAF8Q8HrMPJ0MCblB35yvJlISHh+z60p+g30As/6ok6+RjZchWB+w4zCr/jhkzNcGoyNnENuUbQKbkr+Cu8erkMpjg7uP6lB/RTa9/o9py+CFeFv8JHeomZvxN9F5SM87En/A4vP2SzT3OYoZoGr8pQtpgpmvU+0AQzRZdJVjMlfPidPgZA5clygZQ+rfrxyQRGNgDaI9O44cBg27J9MUl064bpKvwo73nxJYWHJT989d7NwARLS5pyCPH9JVb/C5BkMminQbCXniQIO0J6EALt7ohO6e4uAwt5hW32VqTghvSLFEO/7zBN2WUR1hMp/bRH55cfxDYKtiVhEuy+zhoIrEsphnLA3JhBkL4eH31XPgks9x/Wiclz+7uiFflG1sClqrCVY9FKH8WaIeF1mBZUwyxWfJNJQl1nq+34lpI/D+DU9g4QRXVkBNTDWuFMvgoR7d1z1A/E+cG9NvCHC73hXBvWfk3ImZ7yHrowHrnGj4kjO1J3Bl9J/RXd++imwfZxdEcL8SGszV4y9Fd4FSkJdmbVBt1M7jRuMwI2BGyiDJOnHOxA4LkBoc8aSdc1mio+xQInkNq/3Xv0K0W+eUmnv8UdoymZF7u88PUQlyKXkf5plSlIo+09/tdSievKQL5A91kQcuF+A0v1IlJ8jC+36JwqZo6r5B4xfzSjAJQ3YU2KEMw0/jHLShc00H50VgYe1XSF7p8Pq21dODXSdEmFEIzNZg+1qImyY9M4DKbQ/NOi739xCjiYHI7pUNyJFoS99lcaiJEndxkHk6m7d/zTCDRYgk6NvhxHy7stisteeVOOnnho9InMWrVs0TyGsDYh+4omzuHEt1XXE2L9WBuENE+30gRFAaLeLcUHHiYOc06morG/oYsU1VaRBqUGhpxFONBiCcSBGv5vjduDFXs7OpHCkjybqGkVlT3/pPFdJEbuLcFsBuDWVUsiRQabIStgSHqSZPeIpqROH9qlzGXrk/BwllJi04k8VOI9yT6xM/OxC17KZOHwL1vCORcdW7oQ/h4Ilz1xM3fvNHdSK7c+5YeGGbvDzKVuoMn0tq9pNJ7mra4xjc4iq57e4rFivsnqBZKKB+1M64H6hLqVrKsnwkGWRvpYCFy1Y8XkSRJbkraXsTei0S3TG9fwdSrhmRyNKNAF/aoUg+6Gc4hg5eVmsVXl1WzeaGyAv2rEsQFG6jOgneZkyYYFos/SnGyZ0MX52rMd128rLT2tDRfvkNybuNHs1QmQDDOZUjiO/lrrPXBG3rwR9MEnMldR8IQOgQo+zASY5bvrM2E03/4ZdZxNLe/p9LHl6c9UQh9MNMzrbVHCK18JEVcWKg+zvLlYJX4a2EbXcIKY53Al3md+5fQe6yKSXGfNwVx+NTqrO3Q653Ak224kAkSJj3vQphJx7DgrxxKll8KryN2VVRUAvxQssZspOzM4Zh+W4odsLmTw2J8YG8AWTyfxSICBw7MhlNIRkDMQVVEILQOt93J/cnEvY0q1HDXzmVHLU/oApAyKhlkulPOPFDaaQBo=1694598056785",
            "styles": "[{\"rtti\":\"QTCenterLabelStyle\",\"options\":{\"label-color\":\"black\",\"label-type\":\"黑体\",\"text\":\"登\",\"label-scale\":0.4,\"label-anchor\":\"center\",\"label-offset\":[0,0.3]}},{\"rtti\":\"QTZJXRectangleStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":8,\"line-percent\":0.3,\"line-dasharray\":[1,0]}},{\"rtti\":\"QTRectangleOffsetStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":8,\"line-dasharray\":[1,0]}}]",
            "drawType": "rectangle",
            "width": null,
            "height": null,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5941,
            "pid": 437,
            "name": "联合火力封锁",
            "code": "lhhlfs",
            "html": "<div  style='display:block;width:<%=width%>px;height:<%=height%>px'><svg x=\"0px\" y=\"0px\" viewBox=\"0 0 44.7 23.3\" xml:space=\"preserve\">\n\t\t<rect x=\"0.9\" y=\"0.9\" class=\"<%=cls%>\" width=\"42.9\" height=\"21.5\" style=\"fill:none;stroke:<color>;stroke-width:1.8;stroke-miterlimit:10;\"/>\n\t\t<rect x=\"3.2\" y=\"3.1\" class=\"<%=cls%>\" width=\"38.3\" height=\"17\" style=\"fill:none;stroke:<color>;stroke-miterlimit:10;\"/>\n\t\t<line class=\"<%=cls%>\" x1=\"19.6\" y1=\"3.1\" x2=\"8.8\" y2=\"20.2\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\"/>\n\t\t<line class=\"<%=cls%>\" x1=\"28\" y1=\"3.1\" x2=\"17.3\" y2=\"20.2\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\"/>\n\t\t<line class=\"<%=cls%>\" x1=\"35.6\" y1=\"3.1\" x2=\"24.9\" y2=\"20.2\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\"/>\n</svg></div>",
            "htmlLong": "JqjogiOn79VwTiYTtLokQoWY3z9bVSKgO7kN7IbV6Y0rQkqEao2VuyCBPvDZcGqG2s+Hp0X85VpZsDhxk1LSIiKtB7+wrLVxNfNBtL0sfUrTx/e27rVaHRrSGeFnnh/VCJqnKa1Yb1PG2y29vjMD9p+qJTycYjxzP+NW8jPnxwF5fF/6XewQNwmYr1G7I83JQf2zxabwMZcymt9mPliyNC8++Z2ZAbOGb07TEDQ0eJUXzfogUpc0lr+Y+4TL28p0sTG3Nszh8Z2B3IzeLSL/Os2RGFTf23nKW78rZfnDNnV0hoMpX19qQEbQaH2sypu/b/nA2+mIMZhwJBR8oMaR+sqdi69y673Ukp4n7w8rKNwe0c0ikQILeWl2SW/cEWQjTJDCPoLtBzFNcZsaNZ5QtR2npFA3ZC7nnFML2kyd5B7BEpPP8jGrZcmmSo4y+9tu5y0A5AZ7Smx7GtNEsaeLjvaItzFUZ+RWW+nz5Y2LiF8sIKPnOWvwepPKZqVGalg1aTOH5BUa+Bz1x7NFIqfC5cd5OfzgeYEUmt6Zkc7EBoTgmQDTWtJ/qitYug049BVDF7uV9m+hgGS7mJBuzDru1W/s+GQJeLvh4j6zpzVYdv2IX1kzsQVnh4UKh4LKwOPO9pbNsVJ4NPZrGdJyhiOHL6zt1Cq6aECRQaHMZHclUgktrJHx1+Qv54BbZKvuUCF3tM4YMxO2Ja/yzj4z5yIiO4RSYFKqoDa2NIXYaCVsGZORL/KGsSWTu3pU2hOpw3Ca5Mtb8N7UVpcbYlnPLXi4RkDezcwUk3J2t4RbupI+kfo/q8x34rCGHOM48Hq7/usPS4sIa5IFYdldEEufaKWxbP+PFE8VvCqi+fg31aFS1J2pjwnN1aI+i2w0jAIaSAIHau6l0FsjT6oHrHG0fNDNWTzPNmsjqeQy6vjSJeCQ/wXhCBDPI8u+Bl8SJYP7Eqwcd2yeYTewEOUBdTOSAEhsGRNvXQ8dlH6Tj2KjSyA4aH5r409qS4CNS77klF7C9wG5qq6KFOID1djG5cvQwjNulu4b2WMLkTyLj6P1mfrFxfFlOoL4wE1Xltjk0yEu+31D7PfnRk1Pv7Xcc2FoFxKE7aGKqbkfQgU726P3Twy9PziUMoeNeesATrWoFUEw880E",
            "ver": "10",
            "order": 29,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "JqjogiOn79VwTiYTtLokQoWY3z9bVSKgO7kN7IbV6Y0rQkqEao2VuyCBPvDZcGqG2s+Hp0X85VpZsDhxk1LSIiKtB7+wrLVxNfNBtL0sfUrTx/e27rVaHRrSGeFnnh/VCJqnKa1Yb1PG2y29vjMD9p+qJTycYjxzP+NW8jPnxwF5fF/6XewQNwmYr1G7I83JQf2zxabwMZcymt9mPliyNC8++Z2ZAbOGb07TEDQ0eJUXzfogUpc0lr+Y+4TL28p0sTG3Nszh8Z2B3IzeLSL/Os2RGFTf23nKW78rZfnDNnV0hoMpX19qQEbQaH2sypu/b/nA2+mIMZhwJBR8oMaR+sqdi69y673Ukp4n7w8rKNwe0c0ikQILeWl2SW/cEWQjTJDCPoLtBzFNcZsaNZ5QtR2npFA3ZC7nnFML2kyd5B7BEpPP8jGrZcmmSo4y+9tu5y0A5AZ7Smx7GtNEsaeLjvaItzFUZ+RWW+nz5Y2LiF8sIKPnOWvwepPKZqVGalg1aTOH5BUa+Bz1x7NFIqfC5cd5OfzgeYEUmt6Zkc7EBoTgmQDTWtJ/qitYug049BVDF7uV9m+hgGS7mJBuzDru1W/s+GQJeLvh4j6zpzVYdv2IX1kzsQVnh4UKh4LKwOPO9pbNsVJ4NPZrGdJyhiOHL6zt1Cq6aECRQaHMZHclUgktrJHx1+Qv54BbZKvuUCF3tM4YMxO2Ja/yzj4z5yIiO4RSYFKqoDa2NIXYaCVsGZORL/KGsSWTu3pU2hOpw3Ca5Mtb8N7UVpcbYlnPLXi4RkDezcwUk3J2t4RbupI+kfo/q8x34rCGHOM48Hq7/usPS4sIa5IFYdldEEufaKWxbP+PFE8VvCqi+fg31aFS1J2pjwnN1aI+i2w0jAIaSAIHau6l0FsjT6oHrHG0fNDNWTzPNmsjqeQy6vjSJeCQ/wXhCBDPI8u+Bl8SJYP7Eqwcd2yeYTewEOUBdTOSAEhsGRNvXQ8dlH6Tj2KjSyA4aH5r409qS4CNS77klF7C9wG5qq6KFOID1djG5cvQwjNulu4b2WMLkTyLj6P1mfrFxfFlOoL4wE1Xltjk0yEu+31D7PfnRk1Pv7Xcc2FoFxKE7aGKqbkfQgU726P3Twy9PziUMoeNeesATrWoFUEw880E1694598056785",
            "styles": "[{\"rtti\":\"QTQXLineStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":4,\"line-offset-percent\":0.2,\"line-offset-delta\":0.2}},{\"rtti\":\"QTQXLineStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":4,\"line-offset-percent\":0.4,\"line-offset-delta\":0.2}},{\"rtti\":\"QTQXLineStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":4,\"line-offset-percent\":0.6,\"line-offset-delta\":0.2}},{\"rtti\":\"QTRectangleOffsetStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":20}},{\"rtti\":\"QTRectangleOffsetStyle\",\"options\":{\"line-color\":\"white\",\"line-width\":2,\"offset-radio\":2}}]",
            "drawType": "rectangle",
            "width": 30.73,
            "height": 30.73,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5921,
            "pid": 437,
            "name": "联合战场遮断",
            "code": "lhzczd",
            "html": "<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 45.1 23.7\" xml:space=\"preserve\">\n<rect x=\"0.9\" y=\"0.9\" class=\"<%=cls%>\" width=\"43.3\" height=\"21.9\" style=\"fill:none;stroke:<color>;stroke-width:1.8;stroke-miterlimit:10;\" />\n<rect x=\"3.3\" y=\"3.3\" class=\"<%=cls%>\" width=\"38.5\" height=\"17\" style=\"fill:none;stroke:<color>;stroke-miterlimit:10;\" />\n<line class=\"st<%=cls%>2\" x1=\"10.6\" y1=\"11.8\" x2=\"17.8\" y2=\"11.8\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\"/>\n<path class=\"<%=cls%>\" d=\"M20,9.9l2.8,6.6l3-6.6c0,0,1.1-3.1-3-3.1S20,9.9,20,9.9z\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\"/>\n<line class=\"<%=cls%>\" x1=\"10.6\" y1=\"9.6\" x2=\"10.6\" y2=\"14.4\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\"/>\n<line class=\"<%=cls%>\" x1=\"34.6\" y1=\"11.8\" x2=\"27.5\" y2=\"11.8\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\"/>\n<line class=\"<%=cls%>\" x1=\"34.6\" y1=\"9.6\" x2=\"34.6\" y2=\"14.4\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\"/>\n</svg>",
            "htmlLong": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtavHnYTA7RXQgwPdSv3qwAj/byOt9narknCAlz+Ftznxx6ud/eC/t9HahZQHGgcwD/mfAGXSDdZ5DelYVs5iud00X5cYXBhZBGuga/5Mi+KgLZONZ3oDhto8r5jNErm4exqTA1vUt2e8DyJEeJbt9aH13u4s3bVmuf7Z5xL18RUIrZ/vsPUVxyg7liFFCl2o1pnnU9726jnxon4x1z9GXfkQ8KzqclaUQ2v3v+1SPQLp7XqRj/B6TrLcijdc6aqJBxKec/+8oPrfEHhqbFpT7TNQMDlKYYUd87dWtsXLSJmMdJQh47qoiMxc0yPJ5VMmT9T58DsqLMAOfghnsw70HVQMphFDdm/NPF63lAl6leVOPhinULRvMCnyPMN+uDh4EbRdk/xKYX+4vXGk/3DF7McdwuM6ixj/WdIDz5lGIF1ioZen2S40j4aCmTpF6AS4gVhuFvJSnNKmvPV9hvPnVGO25u5n172wOn+n4Z50L+t4E/3ViAug4I/x8UHZ/FiVyVxw37apQwJG9dcYDusM+cwL7RWXb/BTidLbM4JYg6Q8jXflryhtBnFBRN9hFA2T4HlCjNvQ0E9EmufzhX83v+83zXA7d6UMMztZO/VGTlDhpCrMp/KYs+Mw71ujAd3t8vBxyZAR5HfKwkbSGiZDKnijeo6j17VIHYFHY36kIDjfwgSCPHsHdhqUen7plz4lctArz0Dco/FsyXBgM4iWLk4tS9Z4BYN9GLqs4AHiQihj2DNgSIqj0Ncb3zLsZgZ82usstJiIaRlHnOvBETIZM/f6mMkRAeu4cdvS4Lbln5Mhadnxn1ivxt9dVxuMjBnNqXQr8czXrdKqMNoBIjM0SY7UO4xq5Lg8laRllWdXm+ZGxEIrJKhqjOCeUgZ46H+rQg9h2OeSYhoVXyHda05vrW5qnDcaOrZ0wKZHEoychMD7hrv7lQ7uNrz3FXbENe5sRpnkVoraWD/IMB2FsZx9Yriw31gC4YfTYpQkA/q+68IAj1mHIfzqaGFmiJGcK58Iw4n5X6pIvWY0UzhAYG8WGcxPsBezDE717pk2fjyl9zWOBVLSAxc8A/iiRXPIo1WhnX/ZEnJ4U+wVk5Iuyxs84DnByED0zH2KwQkozY08NyKhiVM6fcKk0nN7rwGkKhHVb/x8lK6+/gkpcVlN05aDlb8oDB2jj3VjA5w9QV27DkhYlZ+9XomKM6KDgByw3xdQcjO2WKmLwoOE4f1/TJ0XUj3tdAfjqLLbERU6dj9jzyTgiJ7intmeDNw08Vs8A7eLjsDVIOp2zjIOntStPNaABqjPLKZVhFKzLgggRm/OItvkQdxX2lBvH2XWNKePfCy0ieam+qBHzV1jmo4YC4zgw6zwxzcbsSDsABK5LyzIbPaZINWI/G021fLfYlSQfiCU2pI=",
            "ver": "10",
            "order": 9,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtavHnYTA7RXQgwPdSv3qwAj/byOt9narknCAlz+Ftznxx6ud/eC/t9HahZQHGgcwD/mfAGXSDdZ5DelYVs5iud00X5cYXBhZBGuga/5Mi+KgLZONZ3oDhto8r5jNErm4exqTA1vUt2e8DyJEeJbt9aH13u4s3bVmuf7Z5xL18RUIrZ/vsPUVxyg7liFFCl2o1pnnU9726jnxon4x1z9GXfkQ8KzqclaUQ2v3v+1SPQLp7XqRj/B6TrLcijdc6aqJBxKec/+8oPrfEHhqbFpT7TNQMDlKYYUd87dWtsXLSJmMdJQh47qoiMxc0yPJ5VMmT9T58DsqLMAOfghnsw70HVQMphFDdm/NPF63lAl6leVOPhinULRvMCnyPMN+uDh4EbRdk/xKYX+4vXGk/3DF7McdwuM6ixj/WdIDz5lGIF1ioZen2S40j4aCmTpF6AS4gVhuFvJSnNKmvPV9hvPnVGO25u5n172wOn+n4Z50L+t4E/3ViAug4I/x8UHZ/FiVyVxw37apQwJG9dcYDusM+cwL7RWXb/BTidLbM4JYg6Q8jXflryhtBnFBRN9hFA2T4HlCjNvQ0E9EmufzhX83v+83zXA7d6UMMztZO/VGTlDhpCrMp/KYs+Mw71ujAd3t8vBxyZAR5HfKwkbSGiZDKnijeo6j17VIHYFHY36kIDjfwgSCPHsHdhqUen7plz4lctArz0Dco/FsyXBgM4iWLk4tS9Z4BYN9GLqs4AHiQihj2DNgSIqj0Ncb3zLsZgZ82usstJiIaRlHnOvBETIZM/f6mMkRAeu4cdvS4Lbln5Mhadnxn1ivxt9dVxuMjBnNqXQr8czXrdKqMNoBIjM0SY7UO4xq5Lg8laRllWdXm+ZGxEIrJKhqjOCeUgZ46H+rQg9h2OeSYhoVXyHda05vrW5qnDcaOrZ0wKZHEoychMD7hrv7lQ7uNrz3FXbENe5sRpnkVoraWD/IMB2FsZx9Yriw31gC4YfTYpQkA/q+68IAj1mHIfzqaGFmiJGcK58Iw4n5X6pIvWY0UzhAYG8WGcxPsBezDE717pk2fjyl9zWOBVLSAxc8A/iiRXPIo1WhnX/ZEnJ4U+wVk5Iuyxs84DnByED0zH2KwQkozY08NyKhiVM6fcKk0nN7rwGkKhHVb/x8lK6+/gkpcVlN05aDlb8oDB2jj3VjA5w9QV27DkhYlZ+9XomKM6KDgByw3xdQcjO2WKmLwoOE4f1/TJ0XUj3tdAfjqLLbERU6dj9jzyTgiJ7intmeDNw08Vs8A7eLjsDVIOp2zjIOntStPNaABqjPLKZVhFKzLgggRm/OItvkQdxX2lBvH2XWNKePfCy0ieam+qBHzV1jmo4YC4zgw6zwxzcbsSDsABK5LyzIbPaZINWI/G021fLfYlSQfiCU2pI=1694598056785",
            "styles": "[{\"rtti\":\"QTBorderOffsetStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":8}},{\"rtti\":\"QTBorderOffsetStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":5,\"offset\":-13}},{\"rtti\":\"QTCenterSymbolStyle\",\"options\":{\"color\":\"#ff0000\",\"cls\":\"cls_1\",\"type\":\"10:zheduan\",\"symbol-scale\":0.3,\"symbol-ratio\":2,\"width\":13.7,\"height\":13.7,\"offset\":[0,0]}}]",
            "drawType": "polygon",
            "width": 30.73,
            "height": 30.73,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5920,
            "pid": 437,
            "name": "陆基弹道式近程常规导弹集群",
            "code": "ljddsjccgddjq",
            "html": "\n<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 34.427 20.521\" xml:space=\"preserve\">\n\t\t<path style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\" d=\"M33.197,15.5c2.02-6.37-2.17-14.75-15.87-14.75C2.257,0.83-0.083,10.1,0.967,14.77\n\t\t\tc2.1,8.54,10.72,3.06,16.12,3.06C23.217,17.83,30.707,23.48,33.197,15.5z\"/>\n\t\t<polyline style=\"fill:none;stroke:#FF0000;stroke-width:0.8;stroke-miterlimit:10;\" points=\"18.947,15.091 18.947,6.841 18.887,6.791 17.117,3.811 15.337,6.791 15.337,6.841 15.337,15.091 \t\t\n\t\t\t\"/>\n\t\t<line style=\"fill:none;stroke:#FF0000;stroke-width:0.8;stroke-miterlimit:10;\" x1=\"13.387\" y1=\"15.091\" x2=\"21.057\" y2=\"15.091\"/>\n<line style=\"fill:none;stroke:#FF0000;stroke-width:0.8;stroke-miterlimit:10;\" x1=\"15.337\" y1=\"6.841\" x2=\"18.887\" y2=\"6.841\"/>\n</svg>\n",
            "htmlLong": "HEEmXXY+3O0OtARL6/sRFbxoUR/vbojLwGzudf5vUGzjQGjyW01FD3PLO/IwX5q5wPtSyxkjURxUx8QnDQ/KrsTLmdPxR2XlF8r31TyZvpJLaRr81BZQUs0O28fRcLo0d29n2BsoW8+nIZkp50XGryhsh5gpFlH3U4MuNSfqHNjPhio1+dp7s5brSpuA71vA1siPHA6WomR0Sh9pSbZwpU3WQe3EWtC3oIm8H34VoTWe7y2CXe/IelaiWATm8AzHneF0G2ShQsKlhAcAusxlzWP+xTjCRXBdFtFY+9xfmiDyDuvKON7F3MUJxEtGKC7KXQWRm0VnXJ/9MI5AM3N3aBNgDiHPMgzO9ayznc/q2IWmeljwX062EfvzXgNJ/Bs0KXwWwvbkLVh/s0CJ3fkqh3WojMtgigov3daL0XDoB/J9RtyV5S+f2DanNYkJLloRUfngHNXD4j0+2PVH6RZ+gcRCGA2PxJq+OlPtKC1eCZ/dsSULXM2uc+fqbrZ5duJBRhM43Qen4QEZYgoV4A/UiRVbdn0u6bB/wfNqByOv/yY3+vixXLi6v1i2wcASMLeQ/O0IWFO2epNq5C2qEKKPavnkTurnvef50TQSNw1CUU/ppeyf+6OFXKaMYS0ajMGN5i1p6Cu0RK+bz55FfruGkQpDAdIuOITm8yHyPvKSbe6cKPzhoiSnVAVEPgTLINBVnrwf7ra0KNtJBv4iw4POjvNfjdG4ZZ9nrvWSVlblTdBXtDZnYY/M3apkATVt2w1Lhon/hhgOkJRxoD7vVf4b2Pc92xH61FVT9i8r/WcyPv0yPZC72v+B1Xs16q7L5foLUUX/FvOlXy9ts1bPHpqbCt5X4pm3byxeyNDk/7t+9BCV+ONWL5iUvLYU60oh8pITYtXkMDbGPd2Xva8OfmV+vdfPmfm4My0I7xYVJ/s5NHHAgTAfEctzjz1pxo3pIsAGstoZrvG2fvLfgnRVLFD6oFOmTTEKtkhlL1uCCGvx1MECbDdYgRMtbV4LEvZd3GeYSCg4/fK3wyzMls4NankniuSKcVQqgL0weYk6HerkwRMRnWOp8fGgpe/XnpVLq5Av",
            "ver": "10",
            "order": 8,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "HEEmXXY+3O0OtARL6/sRFbxoUR/vbojLwGzudf5vUGzjQGjyW01FD3PLO/IwX5q5wPtSyxkjURxUx8QnDQ/KrsTLmdPxR2XlF8r31TyZvpJLaRr81BZQUs0O28fRcLo0d29n2BsoW8+nIZkp50XGryhsh5gpFlH3U4MuNSfqHNjPhio1+dp7s5brSpuA71vA1siPHA6WomR0Sh9pSbZwpU3WQe3EWtC3oIm8H34VoTWe7y2CXe/IelaiWATm8AzHneF0G2ShQsKlhAcAusxlzWP+xTjCRXBdFtFY+9xfmiDyDuvKON7F3MUJxEtGKC7KXQWRm0VnXJ/9MI5AM3N3aBNgDiHPMgzO9ayznc/q2IWmeljwX062EfvzXgNJ/Bs0KXwWwvbkLVh/s0CJ3fkqh3WojMtgigov3daL0XDoB/J9RtyV5S+f2DanNYkJLloRUfngHNXD4j0+2PVH6RZ+gcRCGA2PxJq+OlPtKC1eCZ/dsSULXM2uc+fqbrZ5duJBRhM43Qen4QEZYgoV4A/UiRVbdn0u6bB/wfNqByOv/yY3+vixXLi6v1i2wcASMLeQ/O0IWFO2epNq5C2qEKKPavnkTurnvef50TQSNw1CUU/ppeyf+6OFXKaMYS0ajMGN5i1p6Cu0RK+bz55FfruGkQpDAdIuOITm8yHyPvKSbe6cKPzhoiSnVAVEPgTLINBVnrwf7ra0KNtJBv4iw4POjvNfjdG4ZZ9nrvWSVlblTdBXtDZnYY/M3apkATVt2w1Lhon/hhgOkJRxoD7vVf4b2Pc92xH61FVT9i8r/WcyPv0yPZC72v+B1Xs16q7L5foLUUX/FvOlXy9ts1bPHpqbCt5X4pm3byxeyNDk/7t+9BCV+ONWL5iUvLYU60oh8pITYtXkMDbGPd2Xva8OfmV+vdfPmfm4My0I7xYVJ/s5NHHAgTAfEctzjz1pxo3pIsAGstoZrvG2fvLfgnRVLFD6oFOmTTEKtkhlL1uCCGvx1MECbDdYgRMtbV4LEvZd3GeYSCg4/fK3wyzMls4NankniuSKcVQqgL0weYk6HerkwRMRnWOp8fGgpe/XnpVLq5Av1694598056785",
            "styles": "[{\"rtti\":\"QTOutlineStyle\",\"options\":{\"color\":\"green\",\"line-width\":8}},{\"name\":\"点图标\",\"rtti\":\"QTCenterSymbolStyle\",\"options\":{\"size\":32,\"visible\":true,\"rotation\":0,\"type\":\"10:4600\",\"color\":\"red\",\"cls\":\"cls_1\",\"height\":30,\"opacity\":1,\"width\":30,\"symbol-scale\":0.3,\"offset\":[0,0],\"layer-opacity\":1}}]",
            "drawType": "gatheringplace",
            "width": null,
            "height": null,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5926,
            "pid": 437,
            "name": "两栖攻击舰编队",
            "code": "lqgjjbd",
            "html": "<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 27.23 6.33\" xml:space=\"preserve\">\n\t\t<line class=\"<%=cls%>\" x1=\"16.94\" y1=\"3.23\" x2=\"23.17\" y2=\"3.19\" style=\"fill:none;stroke:#FF0000;stroke-miterlimit:10;\"/>\n\t\t<polygon class=\"<%=cls%>\" points=\"22.21,1.77 27.23,3.1 22.31,4.67 23.06,3.19 \t\t\" style=\"fill:#FF0000;\"/>\n\t\t<polyline class=\"<%=cls%>\" points=\"12.75,5.88 17.02,3.17 12.76,0.51 \t\t\" style=\"fill:none;stroke:#FF0000;stroke-miterlimit:10;\"/>\n\t\t\t<rect x=\"3.87\" y=\"-2.86\" transform=\"matrix(1.325952e-03 -1 1 1.325952e-03 3.3568 9.6883)\" class=\"<%=cls%>\" width=\"5.31\" height=\"12.05\" style=\"fill:none;stroke:#FF0000;stroke-miterlimit:10;\"/>\n\t\t<line class=\"<%=cls%>\" x1=\"12.56\" y1=\"3.23\" x2=\"0.51\" y2=\"3.2\" style=\"fill:none;stroke:#FF0000;stroke-miterlimit:10;\"/>\n<polygon class=\"<%=cls%>\" points=\"12.75,0.61 16.8,3.21 12.75,5.84 \" style=\"fill:#FF0000;\"/>\n</svg>\n",
            "htmlLong": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtat2u34bWMHV1fDW0+nSuyYEfeum/wy+WuAp5kZwGwlPyMJDbEdFJz1u/aC6EWzaIBJTqY99WCBzsGiSE7E6c+wSW7UCEvWPA+DcMx/0x1WaUcNxmfmmQSK5vUrUFIbgrWj8FasEYRuT+WSbKFTFo4KRhVGRgxMbmSX02YXZ1tiKy4mpAHAHPhLYMeTXcO1Z0SVXVKxImTFFl58tasxOCGkfiSh6tnQxYqLm2Q3+/qGGnPzAsYIDVydNSdh25sKogB9xqdRZOagjAxWxM6PXh29CdteNpFIYOSdLWidTH2AtxUMKQIkIJvHGV1NPqzlIyu1Pcm9Nj62RB1qUCCfTZjK0b7zu1OmGzZjfU56s7xb4TEyW1ebc3XG2xaIBe3T4m+jce7Mv+OsGC9b+hJ6R8U41rAHcQe2z4jo59MBWufL0/X0ZV7Jgss/5YuHTOYSAj/qVFMqvkJqCyRbYUazN4Etd14TXBMHd3FVCqnYyb2c3U19mtQnEjpHaLpYCqMMlrv81DLXbGcQHId/YU8lcu7Trk15HPC9Mr83n5loFuP3RB4pnu+hy7iT9l4r5l/F/478xeYcaeTVHtGnYOdA675zfcPnPpI5rYxCqJarb1RwgLiXWYE8hTWDIZs5yAXrW8QjRX36hFMGIWYmzYCPLww6ubPbo5J8snVwb2NT4fINmn1d/XpsfsCr6nhrpbtrb1KDrXkUMV7jR2ydMbUECGAwcaCuotRSFuQOycHwA1/A0QwOZQboVmWd4dVHRl6jlz/9+0D48pFJuzcpJGK5UUKzv/Nq7s4ga5LLlh6YtaXsZrHLCDDLQ7beh4NMANYSx02tsKa7F43oxmjF1ez+6gAioOX5rKqYRwhzNr/xLzUXAM4Ro4ExNczqwDqOWivqW/+BMOq+N+nN6IO+MPrHAocTRoPwBmfUt/H4tAkggXLHTKRkvd0kQ4DqU7sVnwi6sjbURUp6Z7Sv5T+XJ/eUDSDWP1PnbGNk4OSVZ4iqx62ZHbA3KLCKoT7Zltd5Ov0dEuUuGm5eP3aOPfn0GeEh+VU629wY3lsynn/2Mq82r1TQXZzYSJoEMVV9WFiSYwQN48LiotnEys+/B4bRG6ApGrBsnTNjBl9/+IRRgGJDoFVU/vyv6ihB9hJ64cGP+IE3bo5k=",
            "ver": "10",
            "order": 14,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtat2u34bWMHV1fDW0+nSuyYEfeum/wy+WuAp5kZwGwlPyMJDbEdFJz1u/aC6EWzaIBJTqY99WCBzsGiSE7E6c+wSW7UCEvWPA+DcMx/0x1WaUcNxmfmmQSK5vUrUFIbgrWj8FasEYRuT+WSbKFTFo4KRhVGRgxMbmSX02YXZ1tiKy4mpAHAHPhLYMeTXcO1Z0SVXVKxImTFFl58tasxOCGkfiSh6tnQxYqLm2Q3+/qGGnPzAsYIDVydNSdh25sKogB9xqdRZOagjAxWxM6PXh29CdteNpFIYOSdLWidTH2AtxUMKQIkIJvHGV1NPqzlIyu1Pcm9Nj62RB1qUCCfTZjK0b7zu1OmGzZjfU56s7xb4TEyW1ebc3XG2xaIBe3T4m+jce7Mv+OsGC9b+hJ6R8U41rAHcQe2z4jo59MBWufL0/X0ZV7Jgss/5YuHTOYSAj/qVFMqvkJqCyRbYUazN4Etd14TXBMHd3FVCqnYyb2c3U19mtQnEjpHaLpYCqMMlrv81DLXbGcQHId/YU8lcu7Trk15HPC9Mr83n5loFuP3RB4pnu+hy7iT9l4r5l/F/478xeYcaeTVHtGnYOdA675zfcPnPpI5rYxCqJarb1RwgLiXWYE8hTWDIZs5yAXrW8QjRX36hFMGIWYmzYCPLww6ubPbo5J8snVwb2NT4fINmn1d/XpsfsCr6nhrpbtrb1KDrXkUMV7jR2ydMbUECGAwcaCuotRSFuQOycHwA1/A0QwOZQboVmWd4dVHRl6jlz/9+0D48pFJuzcpJGK5UUKzv/Nq7s4ga5LLlh6YtaXsZrHLCDDLQ7beh4NMANYSx02tsKa7F43oxmjF1ez+6gAioOX5rKqYRwhzNr/xLzUXAM4Ro4ExNczqwDqOWivqW/+BMOq+N+nN6IO+MPrHAocTRoPwBmfUt/H4tAkggXLHTKRkvd0kQ4DqU7sVnwi6sjbURUp6Z7Sv5T+XJ/eUDSDWP1PnbGNk4OSVZ4iqx62ZHbA3KLCKoT7Zltd5Ov0dEuUuGm5eP3aOPfn0GeEh+VU629wY3lsynn/2Mq82r1TQXZzYSJoEMVV9WFiSYwQN48LiotnEys+/B4bRG6ApGrBsnTNjBl9/+IRRgGJDoFVU/vyv6ihB9hJ64cGP+IE3bo5k=1694598056785",
            "styles": "[{\"name\":\"线\",\"rtti\":\"QTLineStyle\",\"options\":{\"line-color\":\"#ff0000\",\"line-opacity\":1,\"line-width\":2}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:jiantou\",\"cls\":\"cls_1\",\"color\":\"red\",\"visible\":true,\"line-percent\":1,\"along-line\":true,\"width\":30,\"height\":30}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:lqgjj\",\"width\":50,\"height\":20,\"cls\":\"cls_1\",\"color\":\"red\",\"visible\":true,\"line-percent\":0,\"along-line\":true,\"isMirror\":false,\"along-rotation\":90,\"offset\":[20,0]}}]",
            "drawType": "curve",
            "width": null,
            "height": null,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5932,
            "pid": 437,
            "name": "文本注记",
            "code": "rotateLabel",
            "html": "\n<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 37.84 13.18\" xml:space=\"preserve\">\n\t<path style=\"fill:#000000;\" d=\"M5.49,9.16c0.9,0.89,2.07,1.59,3.53,2.08c-0.36,0.82-0.62,1.43-0.77,1.82c-1.55-0.71-2.79-1.58-3.73-2.63\n\t\tc-0.93,1.01-2.18,1.92-3.76,2.75L0,11.48c1.45-0.62,2.63-1.4,3.53-2.32c-0.31-0.49-0.6-1.03-0.86-1.62C2.26,6.6,1.92,5.56,1.64,4.4\n\t\tl1.23-0.53C3.25,5.53,3.8,6.89,4.5,7.95c0.73-1.12,1.23-2.48,1.51-4.08H0.2V2.19h3.81C3.9,1.65,3.74,1,3.54,0.25L4.91,0\n\t\tc0.17,0.63,0.34,1.37,0.51,2.19h3.4v1.68H7.36c-0.22,1.26-0.52,2.39-0.91,3.4C6.17,7.96,5.85,8.59,5.49,9.16z\"/>\n\t<path d=\"M15.21,3.84c0.37,1,0.76,1.85,1.16,2.56c0.62,1.09,1.38,2.03,2.28,2.81l-0.69,1.73\n\t\tc-0.98-1.01-1.79-2.13-2.41-3.38c-0.32-0.67-0.59-1.33-0.81-1.99v3.72h1.7v1.58h-1.7v2.26H13.5v-2.26h-1.74V9.29h1.74V5.58\n\t\tc-0.27,0.78-0.55,1.46-0.84,2.03c-0.6,1.23-1.41,2.4-2.43,3.49L9.55,9.43c0.91-0.89,1.69-1.92,2.35-3.07\n\t\tc0.44-0.8,0.82-1.64,1.13-2.52h-2.98V2.18h3.46V0.06h1.24v2.13h3.49v1.66H15.21z\"/>\n\t<path d=\"M21.56,7.03v6.12h-1.11V7.58c-0.24,0.89-0.55,1.74-0.9,2.57l-0.43-1.99c0.6-1.2,1.02-2.52,1.27-3.96h-1.01\n\t\tV2.67h1.08V0.06h1.11v2.61h0.87v1.54h-0.87v1.75l0.38-0.41c0.36,0.6,0.7,1.17,1,1.73l-0.73,1.1C21.95,7.84,21.74,7.39,21.56,7.03z\n\t\t M23.33,6.92l1.06,0.46c-0.4,1.62-0.84,3.11-1.32,4.47l-1.05-0.76C22.54,9.82,22.98,8.43,23.33,6.92z M25.9,5.98v5.2\n\t\tc0,0.61-0.1,1.06-0.29,1.34c-0.2,0.29-0.52,0.46-0.95,0.52c-0.32,0.03-0.64,0.03-0.97,0l-0.22-1.69c0.24,0.06,0.5,0.08,0.78,0.06\n\t\tc0.18-0.02,0.3-0.08,0.38-0.18c0.06-0.12,0.1-0.31,0.1-0.57V5.98h-2.15V4.4h5.59v1.58H25.9z M22.98,0.87h4.73v1.58h-4.73V0.87z\n\t\t M26.09,7.44l1.03-0.52c0.38,1.19,0.79,2.54,1.21,4.05l-1.04,0.71C26.82,9.91,26.42,8.5,26.09,7.44z\"/>\n\t<path  d=\"M28.81,5.4l0.6-1.45c0.65,0.4,1.28,0.84,1.87,1.33l-0.6,1.59C30.01,6.26,29.39,5.77,28.81,5.4z M29.11,12.34\n\t\tc0.42-1.55,0.78-3.14,1.08-4.77l1.13,0.59c-0.32,1.88-0.67,3.53-1.05,4.95L29.11,12.34z M29.19,1.85l0.66-1.44\n\t\tc0.72,0.5,1.33,0.99,1.83,1.47l-0.61,1.57C30.36,2.78,29.73,2.25,29.19,1.85z M35.38,2.43h2.17v1.68H35.2v2.46h2.13v1.68H35.2v2.67\n\t\th2.64v1.69H31.3v-1.69h2.63V8.25H31.9V6.57h2.02V4.11H31.7V2.43h2.32c-0.13-0.75-0.29-1.42-0.47-2.03l1.31-0.36\n\t\tC35.03,0.66,35.2,1.45,35.38,2.43z\"/>\n</svg>\n",
            "htmlLong": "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",
            "ver": "10",
            "order": 20,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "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1694598056785",
            "styles": "[{\"name\":\"点注记\",\"rtti\":\"QTRotateTextLabelStyle\",\"options\":{\"text\":\"点标号注记\",\"label-color\":\"red\",\"label-type\":\"黑体\",\"label-rotation\":0,\"label-offset\":[0,0],\"label-anchor\":\"center\",\"label-queue-rotation\":0,\"objectId\":1,\"label-halo-color\":\"white\",\"label-halo-width\":-1,\"label-visible\":true,\"layer-opacity\":1,\"label-spacing\":0.3,\"label-render-size\":20,\"visibleMax\":true}}]",
            "drawType": "point",
            "width": null,
            "height": null,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5937,
            "pid": 437,
            "name": "慑阻线",
            "code": "shezuxian",
            "html": "<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 36 11.7\" xml:space=\"preserve\">\n\t\t<line class=\"<%=cls%>\" x1=\"0.75\" y1=\"0\" x2=\"0.75\" y2=\"11.7\" style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\"/>\n\t\t<line class=\"<%=cls%>\" x1=\"0.75\" y1=\"4.2\" x2=\"9.85\" y2=\"4.2\" style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\"/>\n\t\t<line class=\"<%=cls%>\" x1=\"0.75\" y1=\"7.5\" x2=\"9.85\" y2=\"7.5\" style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\"/>\n\t\t<line class=\"<%=cls%>\" x1=\"35.25\" y1=\"0\" x2=\"35.25\" y2=\"11.7\" style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\"/>\n\t\t<line class=\"<%=cls%>\" x1=\"35.25\" y1=\"4.2\" x2=\"26.05\" y2=\"4.2\" style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\"/>\n\t\t<line class=\"<%=cls%>\" x1=\"35.25\" y1=\"7.5\" x2=\"26.05\" y2=\"7.5\" style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\"/>\n\t\t\t<path class=\"<%=cls%>\" \tstyle=\"fill:#231815;stroke:#231815;\" d=\"M11.77,5.63c-0.21-0.04-0.4-0.06-0.59-0.06c0.13-0.45,0.23-1.07,0.31-1.87c0.15,0.07,0.32,0.11,0.5,0.11\n\t\t\t\tC11.9,4.57,11.83,5.18,11.77,5.63z M12.72,3.7v3.94c0,0.37,0.01,0.75,0.03,1.12h-0.59c0.02-0.37,0.03-0.74,0.03-1.12V3.67\n\t\t\t\tc0-0.48-0.01-0.92-0.03-1.31h0.59C12.73,2.77,12.72,3.22,12.72,3.7z M15.15,6.05c-0.02,0.17-0.07,0.39-0.14,0.66\n\t\t\t\tc-0.07,0.27-0.15,0.5-0.22,0.68c0.17,0.09,0.35,0.21,0.56,0.33c-0.13,0.13-0.24,0.27-0.33,0.42c-0.17-0.11-0.33-0.21-0.47-0.31\n\t\t\t\tc-0.35,0.37-0.75,0.69-1.17,0.95c-0.07-0.11-0.23-0.23-0.47-0.36c0.48-0.22,0.89-0.5,1.23-0.84c-0.24-0.13-0.55-0.31-0.92-0.53\n\t\t\t\tc0.09-0.09,0.19-0.22,0.28-0.39c0.26,0.17,0.55,0.33,0.87,0.47c0.07-0.19,0.14-0.41,0.2-0.67h-0.48c-0.26,0-0.54,0.01-0.84,0.03\n\t\t\t\tV6.02c0.28,0.02,0.55,0.03,0.81,0.03H15.15z M13.81,4.48c-0.19,0.06-0.35,0.13-0.5,0.22c-0.17-0.45-0.3-0.74-0.39-0.89l0.45-0.22\n\t\t\t\tC13.44,3.72,13.59,4.02,13.81,4.48z M13.42,5.21l0.64-0.03V3c-0.13,0-0.34,0.01-0.64,0.03V2.55c0.33,0.02,0.66,0.03,0.98,0.03\n\t\t\t\th2.37c0.26,0,0.55-0.01,0.87-0.03v0.47C17.34,3.01,17.09,3,16.91,3V5.1l0.78-0.03v0.42l-0.78,0.03v0.39h-0.53V5.54\n\t\t\t\tc-0.5,0-0.99,0.01-1.45,0.04s-0.95,0.07-1.45,0.13L13.42,5.21z M16.38,3.45V3h-1.79v0.45H16.38z M16.38,4.34V3.9h-1.79v0.45\n\t\t\t\tH16.38z M16.38,5.12V4.76h-1.79v0.42L16.38,5.12z M15.23,6.02c0.33,0.02,0.64,0.03,0.92,0.03h1.37\n\t\t\t\tc-0.19,0.86-0.46,1.45-0.81,1.79c0.34,0.22,0.72,0.37,1.15,0.45c-0.15,0.15-0.28,0.33-0.39,0.53c-0.41-0.17-0.77-0.37-1.09-0.61\n\t\t\t\tc-0.37,0.26-0.75,0.48-1.12,0.67c-0.13-0.13-0.3-0.25-0.5-0.36c0.39-0.09,0.81-0.31,1.26-0.64c-0.3-0.37-0.49-0.84-0.59-1.4h-0.2\n\t\t\t\tV6.02z M16.35,7.5c0.28-0.35,0.45-0.7,0.5-1.03h-0.92C16.02,6.97,16.16,7.31,16.35,7.5z\"/>\n\t\t\t<path class=\"<%=cls%>\"  \tstyle=\"fill:#231815;stroke:#231815;\" d=\"M19.31,3.14v5.59h-0.59c0.02-0.6,0.03-1.15,0.03-1.68V3.84c0-0.41-0.01-0.8-0.03-1.17h2.15\n\t\t\t\tc-0.28,0.82-0.5,1.5-0.67,2.04c0.26,0.41,0.44,0.74,0.54,0.98c0.1,0.24,0.14,0.49,0.11,0.75c-0.03,0.26-0.14,0.44-0.35,0.54\n\t\t\t\tc-0.21,0.1-0.46,0.18-0.78,0.24c-0.04-0.19-0.09-0.39-0.17-0.61c0.33,0.02,0.55-0.03,0.64-0.15c0.09-0.12,0.12-0.28,0.08-0.49\n\t\t\t\tc-0.04-0.2-0.12-0.41-0.24-0.6s-0.26-0.39-0.4-0.57c0.09-0.26,0.18-0.53,0.25-0.81l0.22-0.84H19.31z M24.17,3.98v4.05\n\t\t\t\tc0.26,0,0.53-0.01,0.81-0.03v0.56c-0.33-0.02-0.64-0.03-0.92-0.03h-2.4c-0.41,0-0.8,0.01-1.17,0.03V8\n\t\t\t\tc0.24,0.02,0.48,0.03,0.73,0.03V3.98c0-0.45-0.01-0.83-0.03-1.15h3.02C24.18,3.13,24.17,3.51,24.17,3.98z M23.61,4.56V3.31h-1.84\n\t\t\t\tv1.26H23.61z M23.61,6.19V5.01h-1.84v1.17H23.61z M23.61,8.03v-1.4h-1.84v1.4H23.61z\"/>\n</svg>",
            "htmlLong": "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",
            "ver": "10",
            "order": 25,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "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1694598056785",
            "styles": "[{\"rtti\":\"QTPercentPointLineStyle\",\"options\":{\"line-color\":\"#ff0000\",\"line-with\":4,\"visible\":true,\"line-offset\":-7,\"line-center-gap\":35}},{\"rtti\":\"QTPercentPointLineStyle\",\"options\":{\"line-color\":\"#ff0000\",\"line-with\":4,\"visible\":true,\"line-offset\":7,\"line-center-gap\":35}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:xian\",\"cls\":\"cls_1\",\"color\":\"#ff0000\",\"visible\":true,\"line-percent\":0,\"along-line\":true,\"along-rotation\":90,\"width\":20,\"height\":40}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:xian\",\"cls\":\"cls_1\",\"color\":\"#ff0000\",\"visible\":true,\"line-percent\":1,\"along-line\":true,\"along-rotation\":90,\"width\":20,\"height\":40}},{\"rtti\":\"QTMultiTextLineStyle\",\"options\":{\"text\":\"慑阻\",\"label-anchor\":\"center\",\"visible\":true,\"label-type\":\"黑体\",\"line-percent\":0.5,\"along-line\":true,\"along-rotation\":-90,\"label-color\":\"#000000\",\"label-size\":17,\"label-offset\":[0,0.2]}}]",
            "drawType": "polyline",
            "width": 30.73,
            "height": 30.73,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5939,
            "pid": 437,
            "name": "天基攻防卫星",
            "code": "tjgfwx",
            "html": "<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 27.98 10.43\" xml:space=\"preserve\">\n\t\t<path class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-miterlimit:10;\" d=\"M20.68,5.22c0,2.6-2.12,4.72-4.72,4.72s-4.72-2.12-4.72-4.72s2.12-4.72,4.72-4.72l0,0\n\t\t\tC18.56,0.5,20.68,2.62,20.68,5.22L20.68,5.22z\"/>\n\t\t<path class=\"<%=cls%>\" style=\"fill:<color>;\" d=\"M16.2,7.94h-0.71l-0.08-4.09l-2.06,3.37l-0.71-0.3l2.78-4.39h0.71l0.11,4.05l1.19-1.58l0.64,0.26L16.2,7.94z\"\n\t\t\t/>\n\t\t<line class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-miterlimit:10;\" x1=\"15.96\" y1=\"0.5\" x2=\"24.63\" y2=\"0.5\"/>\n\t\t<line class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-miterlimit:10;\" x1=\"15.93\" y1=\"9.9\" x2=\"24.59\" y2=\"9.9\"/>\n\t\t<line class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-miterlimit:10;\" x1=\"20.71\" y1=\"5.25\" x2=\"27.98\" y2=\"5.25\"/>\n\t\t<line class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-miterlimit:10;\" x1=\"3.91\" y1=\"5.25\" x2=\"11.18\" y2=\"5.25\"/>\n\t\t<polygon class=\"<%=cls%>\" style=\"fill:<color>;\" points=\"17.12,4.83 19.09,3.14 18.35,5.69 \t\t\"/>\n<polygon class=\"<%=cls%>\" style=\"fill:<color>;\" points=\"5.07,6.73 0,5.41 5.04,3.89 4.03,5.39 \"/>\n</svg>\n",
            "htmlLong": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtasZ006pwD2XGSSFCHzm4p38RaUUXD64diashL8o2MJg+DuTJqjjV9TikAz25wufPPOYSH3clPVy75VPxJ9mPTewjyKAKvV+JYRntvImWSjserhRfJShezIKspAocvWrGwQLZCAJGp80tOT4iYedqXUMSooEjl9e+p5x18OiUoAngmqVtZWpkf8LgQWGfOk5qZHd9jyAIr5wk7FWgDrEGpPriO7siB4Ir7Sf2BIZHoxlLFKW3ym8ulann9EkI+SFDctByucWijnR3lx3olbEeLfzEKA5PBxaze7MQCZ4eZjyQNGkwMB+DvXl+PTUlVh/rNBhZ4iPRXykr9bm9kDjdMx4oRdui22EsbiO+YSlHDRcGFUloM0M++2amj6yGXprU/9X00qLxrqm72ZlNOR3zbOJ8Am2dfgTwuTh9XFOWhSePnlW/9j4lTDQ1qw5wMAQpS5vfEhXf3h26heaTXYEDILQiC7RQn3ZLO+LIibPN9+M4lPNdxlpF+Dy2hamuBBdCcD8i3AJtRSIMhr9outzXRDPOTkEAKWMMBa2wovWXi3H7MfDiX2ZEBTIMqLWW0sfWGVlgusdVvNaBQOokhWT7mvJrdyWuzUgnaOH9L0yfejU9NzSTTwXfH0FflnNsTSAXvIIOYWuqfqxLzkcQJ2l/lxRg/ynl8drGr+CJpXbPPqH49Z+/dulImHN0FN5/CB3h0mTNEfYFSwkSv2klxob65IO8Jg/XgJwofUH3pI10zYVBdL3coiLdCenQBK6shLIzccEGtZZpN9pA6L6UX3YzGdNFY9p+yGvRljx8Sn4Qu9DqT4NRxFcwtFCuOGzOgKwULhcmZShCiz+nDTrCb6+UEDKVLq9Ln+i+AplanzEQR7A/tZEmyWmo52/cywM6TPuwi04l/vl3AhVRtc7L4O+u57Tgxt1LnOtTdIBkUhUR3wmTKYVGM/a+Bop4ZGnJALrAc9r9YXcsnjtiGJOEGPO4lwlCY0ktjqZJYhtYwd41LEpQLLTh1IGhz+cVZ72Wo9mwBBd5RyopiQ+gi+e13Jh01wQyqX6jIozV3bzpy/G0JmxIYpiksbuvNsWJa5Pnu4KqGVq2UwL2eky/LUqWso1hKmezxs7u0g+FZvmHt4VTIYeh9faQdOJRLFfODgouaktWs4ZBejUfmKoj7xZNoP6eJaZSfg/uP/GWxejtVzspc3Zhr9Xqvi3/Gt+HzRwGQIqW5c92yEHLDWDe8yGh1HjAEJRZ/TH3xgC+Hk8qyK9Rok5oZy18nHEHMjTUuvhb+JNSsvxwGXPCFWfSk/V/T18ij1iFUdvbg1BLKUXC0USeyUBuNwBu9i2aBt+ND5RR3NaiU+Vp6PXH6SvDYhUSqkgE333CywNnw7hInptlDmD+Sthyhv4ax7LsrIrFJ9XtMXtLj0KtR5d63JMpcsUBO3edQu6LDfNRkrA5px+mcMGS1y+Hf83WSxKKA7/xcqOslHJWLpsApPXiIvhsjQvoMenRroyaMPY+kGfiP8BR5u9nC8SQRph4wznLJQfZzRSUagslK4=",
            "ver": "10",
            "order": 27,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtasZ006pwD2XGSSFCHzm4p38RaUUXD64diashL8o2MJg+DuTJqjjV9TikAz25wufPPOYSH3clPVy75VPxJ9mPTewjyKAKvV+JYRntvImWSjserhRfJShezIKspAocvWrGwQLZCAJGp80tOT4iYedqXUMSooEjl9e+p5x18OiUoAngmqVtZWpkf8LgQWGfOk5qZHd9jyAIr5wk7FWgDrEGpPriO7siB4Ir7Sf2BIZHoxlLFKW3ym8ulann9EkI+SFDctByucWijnR3lx3olbEeLfzEKA5PBxaze7MQCZ4eZjyQNGkwMB+DvXl+PTUlVh/rNBhZ4iPRXykr9bm9kDjdMx4oRdui22EsbiO+YSlHDRcGFUloM0M++2amj6yGXprU/9X00qLxrqm72ZlNOR3zbOJ8Am2dfgTwuTh9XFOWhSePnlW/9j4lTDQ1qw5wMAQpS5vfEhXf3h26heaTXYEDILQiC7RQn3ZLO+LIibPN9+M4lPNdxlpF+Dy2hamuBBdCcD8i3AJtRSIMhr9outzXRDPOTkEAKWMMBa2wovWXi3H7MfDiX2ZEBTIMqLWW0sfWGVlgusdVvNaBQOokhWT7mvJrdyWuzUgnaOH9L0yfejU9NzSTTwXfH0FflnNsTSAXvIIOYWuqfqxLzkcQJ2l/lxRg/ynl8drGr+CJpXbPPqH49Z+/dulImHN0FN5/CB3h0mTNEfYFSwkSv2klxob65IO8Jg/XgJwofUH3pI10zYVBdL3coiLdCenQBK6shLIzccEGtZZpN9pA6L6UX3YzGdNFY9p+yGvRljx8Sn4Qu9DqT4NRxFcwtFCuOGzOgKwULhcmZShCiz+nDTrCb6+UEDKVLq9Ln+i+AplanzEQR7A/tZEmyWmo52/cywM6TPuwi04l/vl3AhVRtc7L4O+u57Tgxt1LnOtTdIBkUhUR3wmTKYVGM/a+Bop4ZGnJALrAc9r9YXcsnjtiGJOEGPO4lwlCY0ktjqZJYhtYwd41LEpQLLTh1IGhz+cVZ72Wo9mwBBd5RyopiQ+gi+e13Jh01wQyqX6jIozV3bzpy/G0JmxIYpiksbuvNsWJa5Pnu4KqGVq2UwL2eky/LUqWso1hKmezxs7u0g+FZvmHt4VTIYeh9faQdOJRLFfODgouaktWs4ZBejUfmKoj7xZNoP6eJaZSfg/uP/GWxejtVzspc3Zhr9Xqvi3/Gt+HzRwGQIqW5c92yEHLDWDe8yGh1HjAEJRZ/TH3xgC+Hk8qyK9Rok5oZy18nHEHMjTUuvhb+JNSsvxwGXPCFWfSk/V/T18ij1iFUdvbg1BLKUXC0USeyUBuNwBu9i2aBt+ND5RR3NaiU+Vp6PXH6SvDYhUSqkgE333CywNnw7hInptlDmD+Sthyhv4ax7LsrIrFJ9XtMXtLj0KtR5d63JMpcsUBO3edQu6LDfNRkrA5px+mcMGS1y+Hf83WSxKKA7/xcqOslHJWLpsApPXiIvhsjQvoMenRroyaMPY+kGfiP8BR5u9nC8SQRph4wznLJQfZzRSUagslK4=1694598056785",
            "styles": "[{\"rtti\":\"QTLineStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":3,\"visible\":true}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:jiantou\",\"cls\":\"cls_1\",\"color\":\"red\",\"visible\":true,\"line-percent\":1,\"along-line\":true,\"width\":30,\"height\":30}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:dzdkwx\",\"width\":60,\"height\":30,\"cls\":\"cls_1\",\"color\":\"red\",\"visible\":true,\"line-percent\":0,\"along-line\":true,\"isMirror\":false,\"along-rotation\":90,\"offset\":[30,0]}}]",
            "drawType": "curve",
            "width": null,
            "height": null,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5936,
            "pid": 437,
            "name": "通信网络作战力量",
            "code": "txwlzzll",
            "html": "<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 29.1 15.6\" xml:space=\"preserve\">\n<rect x=\"0.75\" y=\"0.75\"  width=\"27.6\" height=\"14.1\" style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\"/>\n<line x1=\"28.25\" y1=\"3.65\" x2=\"0.75\" y2=\"3.65\" style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\"/>\n<polyline points=\"12.54,11.35 14.77,6.91 14.7,11.65 17.32,7.08 \" style=\"fill:none;stroke:#FF0000;stroke-width:0.8;stroke-linejoin:bevel;stroke-miterlimit:10;\"/>\n<rect x=\"11.56\" y=\"6.02\" transform=\"matrix(0.7071 -0.7071 0.7071 0.7071 -2.2438 13.2601)\"  width=\"6.64\" height=\"6.64\" style=\"fill:none;stroke:#FF0000;stroke-width:0.7;stroke-linejoin:bevel;stroke-miterlimit:10;\"/>\n</svg>",
            "htmlLong": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtaum0XNYi6hkjl3Yqj512dK/53sPTWm8t/xh8MxO+asPSDi4vOmAw0+zzkvrK8squL09EwMTJArmR2GKL0DIvjXswEskPh1E4X594uR4fpl/Z72kCd61v7kB7ljgekiT2qiHqzbj+OWGk7FQV836WqWpAGdALdXh8uZxYCd+XY/+vDz5iWMpSLDC/YQOH1R8ULAiHqZizRTAKw4BBnwKsOxayN3Ai9Ti4GYfTTiS+JyPyBD68H1Jb4TVkLJ+8lkBYB8STPf+buVWtwnF/bNU9P1BqaRD/2OcE27RCHRnnRFKdUbNd4suWUlreGpHTe6wnFsgJIuNj4sFSNOgL9enscvz7Z76x6DPSjHi/PARKCfeezXt/7gLOkyAWbvSw88eXgup657CNuDNoUjzqXYmN/Ohf44ogXeqCzpMLtaE0L/DoyFMoH0xIwjl7O7KnZ5S3GUnlylhoa2i4qlZXAyDWp7YCnR0NS7FQgjc36YEJupnmnR+69Tl3TbuqSy6UVyWiXTtT7XQ2kv63ZynCq7pSKqVytP5cttq65KWukPpSP6Cv6Rd362Yp9hAseY1BBMdMnJsOZ3pSLPFuWUVwlR/5Sobo3cO1yu8hQ4ldLf2LtV4LxGMW4Ib5omR3R9YB7rc/2aVD4prpyGZNZ4PFDkb4epUvs2B8EVkvyTdM2YPQJS28jhNA7kTFYtiyF2BqVVclxESciLBx1XMZropCNGisLoEHXd5tR8DiixpzwDd3an5Q/mAA5WARI3XfRuGU2zJ2vuR4sTTriJXnVZzg9YQHwSfIVnIl4TK38Df1ajE9/1JV/qnWVJ5KDQeEtgyYWJxpSCBuWtYvNElFLoV+2YL8ymOrKgS8KquXlGTU/b8Trsvao2gEC0q7CiyBPK11ob13u56kHEgBGQT4PMl31tK8c8Hq8y9E4RD23QLBmy/Y4s2rw==",
            "ver": "10",
            "order": 24,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtaum0XNYi6hkjl3Yqj512dK/53sPTWm8t/xh8MxO+asPSDi4vOmAw0+zzkvrK8squL09EwMTJArmR2GKL0DIvjXswEskPh1E4X594uR4fpl/Z72kCd61v7kB7ljgekiT2qiHqzbj+OWGk7FQV836WqWpAGdALdXh8uZxYCd+XY/+vDz5iWMpSLDC/YQOH1R8ULAiHqZizRTAKw4BBnwKsOxayN3Ai9Ti4GYfTTiS+JyPyBD68H1Jb4TVkLJ+8lkBYB8STPf+buVWtwnF/bNU9P1BqaRD/2OcE27RCHRnnRFKdUbNd4suWUlreGpHTe6wnFsgJIuNj4sFSNOgL9enscvz7Z76x6DPSjHi/PARKCfeezXt/7gLOkyAWbvSw88eXgup657CNuDNoUjzqXYmN/Ohf44ogXeqCzpMLtaE0L/DoyFMoH0xIwjl7O7KnZ5S3GUnlylhoa2i4qlZXAyDWp7YCnR0NS7FQgjc36YEJupnmnR+69Tl3TbuqSy6UVyWiXTtT7XQ2kv63ZynCq7pSKqVytP5cttq65KWukPpSP6Cv6Rd362Yp9hAseY1BBMdMnJsOZ3pSLPFuWUVwlR/5Sobo3cO1yu8hQ4ldLf2LtV4LxGMW4Ib5omR3R9YB7rc/2aVD4prpyGZNZ4PFDkb4epUvs2B8EVkvyTdM2YPQJS28jhNA7kTFYtiyF2BqVVclxESciLBx1XMZropCNGisLoEHXd5tR8DiixpzwDd3an5Q/mAA5WARI3XfRuGU2zJ2vuR4sTTriJXnVZzg9YQHwSfIVnIl4TK38Df1ajE9/1JV/qnWVJ5KDQeEtgyYWJxpSCBuWtYvNElFLoV+2YL8ymOrKgS8KquXlGTU/b8Trsvao2gEC0q7CiyBPK11ob13u56kHEgBGQT4PMl31tK8c8Hq8y9E4RD23QLBmy/Y4s2rw==1694598056785",
            "styles": "[{\"rtti\":\"QTSymbolRectangleCenterStyle\",\"options\":{\"color\":\"#ff0000\",\"cls\":\"cls_1\",\"type\":\"10:tongxin\",\"symbol-scale\":0.4,\"symbol-ratio\":1,\"width\":13.7,\"height\":13.7,\"center-offset\":[0,-0.15]}},{\"rtti\":\"QTZJXRectangleStyle\",\"options\":{\"line-color\":\"#ff0000\",\"line-width\":8,\"line-percent\":0.3,\"line-dasharray\":[1,0]}},{\"rtti\":\"QTRectangleOffsetStyle\",\"options\":{\"line-color\":\"#ff0000\",\"line-width\":8,\"line-dasharray\":[1,0]}}]",
            "drawType": "rectangle",
            "width": null,
            "height": null,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5913,
            "pid": 437,
            "name": "外层抗击(截击)区临界线",
            "code": "wckjqljx",
            "html": "<svg viewBox=\"0 0 55.4 27.7\">\n\t<path  style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\" d=\"M51.4,14.9c2.1,3.9,3.2,8.3,3.2,12.8\"/>\n\t<path  style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\" d=\"M43.3,5.8c2.2,1.6,4.1,3.4,5.8,5.6\"/>\n\t<path  style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\" d=\"M16.8,3c7.3-3.2,15.6-3,22.8,0.5\"/>\n\t<path  style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\" d=\"M8.2,9.1c1.6-1.7,3.4-3.2,5.4-4.4\"/>\n\t<path  style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\" d=\"M0.8,27.7c0-5.8,1.9-11.5,5.4-16.2\"/>\n\t<line  style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\" x1=\"10.8\" y1=\"6.7\" x2=\"8\" y2=\"3.9\"/>\n\t<line  style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\" x1=\"46.4\" y1=\"8.3\" x2=\"49.4\" y2=\"5.4\"/>\n</svg>",
            "htmlLong": "p0Njw1RUte/vQn2HEsExLb8lIoRRcF1vNYsWnCISNyEin7gzF5iBowdmKTLquq7kef35vFcCp+P7EDcXuritQQ+QVYckvWlVhukPNHJa/28xK3GWVO4vBLy33EoLmprpn+ISsLy/3dRaznTaQ8/UypyNKu44biEgZLFTbRtAD2iQ36GD/ZMzBNh3rNY3a+ektb9L1kgsggnaekvhB0RhvhyQJ1UwAbds/DjhINgG6mf7AHl3O/9kn8ksPflFL/yijm0WNgv9X/NRufrzkQhepIExTDa2zNGfUmoVmI+9bbQyAktYgY6/VC6xqfDWbLUshygF9Dmoqz9uSVpFXVYfZrbPZcX7WtFA/h2WfJvXUyvTHPuTgwqFe8nRQeTtPdv20LgQUOYnc+oW7u1z+lUyewzdQD9HDon5+ALnqYn70ufHQCWlEcOx+qWW0yuFo6s5QJc3W3VZ3S9H6Jjwt904XRZ2sLfmntwdW0r0wfBmXTCn6df9Vb5snbyK0cGSwKcUfz0DqqY3IFLirsCN9/O0OWr5qxSQrJVDBS5qDxql0bM0si/TIXaZG///yWvebsBgCY7CMsNV7sII+olaKHgvb/55zFEa9uAFuV7/a34QAaCxvW2DnPNpSUge5xDms17bmeR6uY3y6YmaLlqQFW/JgjgWOhGQYuX2sV0w+qp1Kajkn9ztmVTOVsT5HfqAENilvdF3uU2F6d8tJzK+036msXmqP5MlOebYUO6fApjp6cxwnoV0zDCUWpjDVGROGoTFWOvfYo7fxFoV2QV/b7h3agp2BavzXGfI1jFrxcxaGVMlAKH0csbVo1rIRaV7U7ZCzzUW0JpjBcTEv+1erL1LJsFTYtOtFK6S4wRML+D0JSRJMXlx6vO3+JF8ORB80NlxI7oEUUthTLAnep1atJkHxrVwQbcG9SZdg46Q22QbY77aeCx6Hzgyt1uue2mJz1Z+UvzLPRMKQ7uoDYqm+5czSIW6jyFBUVkL0gQiOB+7c6mTRFd1KQj7bHHC1jczAeQ5oVvwOS3aBJWj8D6JkRmLaWd7vzDHF0H0kub7IeJP3g+iO2eWLrA54jXOzGuCfrqjICEKuchiDk7mVl9kdkZwiVcE0YmPY1NCZv0tFawTTRgCVjZn2emMsf/d5BGLZS9He+jX4N0sQN2Pe3MnSQpefU2bEcXyCugCWggWYqyIuZETpzWBPjEnI252/YAiTD4S",
            "ver": "10",
            "order": 1,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "p0Njw1RUte/vQn2HEsExLb8lIoRRcF1vNYsWnCISNyEin7gzF5iBowdmKTLquq7kef35vFcCp+P7EDcXuritQQ+QVYckvWlVhukPNHJa/28xK3GWVO4vBLy33EoLmprpn+ISsLy/3dRaznTaQ8/UypyNKu44biEgZLFTbRtAD2iQ36GD/ZMzBNh3rNY3a+ektb9L1kgsggnaekvhB0RhvhyQJ1UwAbds/DjhINgG6mf7AHl3O/9kn8ksPflFL/yijm0WNgv9X/NRufrzkQhepIExTDa2zNGfUmoVmI+9bbQyAktYgY6/VC6xqfDWbLUshygF9Dmoqz9uSVpFXVYfZrbPZcX7WtFA/h2WfJvXUyvTHPuTgwqFe8nRQeTtPdv20LgQUOYnc+oW7u1z+lUyewzdQD9HDon5+ALnqYn70ufHQCWlEcOx+qWW0yuFo6s5QJc3W3VZ3S9H6Jjwt904XRZ2sLfmntwdW0r0wfBmXTCn6df9Vb5snbyK0cGSwKcUfz0DqqY3IFLirsCN9/O0OWr5qxSQrJVDBS5qDxql0bM0si/TIXaZG///yWvebsBgCY7CMsNV7sII+olaKHgvb/55zFEa9uAFuV7/a34QAaCxvW2DnPNpSUge5xDms17bmeR6uY3y6YmaLlqQFW/JgjgWOhGQYuX2sV0w+qp1Kajkn9ztmVTOVsT5HfqAENilvdF3uU2F6d8tJzK+036msXmqP5MlOebYUO6fApjp6cxwnoV0zDCUWpjDVGROGoTFWOvfYo7fxFoV2QV/b7h3agp2BavzXGfI1jFrxcxaGVMlAKH0csbVo1rIRaV7U7ZCzzUW0JpjBcTEv+1erL1LJsFTYtOtFK6S4wRML+D0JSRJMXlx6vO3+JF8ORB80NlxI7oEUUthTLAnep1atJkHxrVwQbcG9SZdg46Q22QbY77aeCx6Hzgyt1uue2mJz1Z+UvzLPRMKQ7uoDYqm+5czSIW6jyFBUVkL0gQiOB+7c6mTRFd1KQj7bHHC1jczAeQ5oVvwOS3aBJWj8D6JkRmLaWd7vzDHF0H0kub7IeJP3g+iO2eWLrA54jXOzGuCfrqjICEKuchiDk7mVl9kdkZwiVcE0YmPY1NCZv0tFawTTRgCVjZn2emMsf/d5BGLZS9He+jX4N0sQN2Pe3MnSQpefU2bEcXyCugCWggWYqyIuZETpzWBPjEnI252/YAiTD4S1694598056785",
            "styles": "[{\"rtti\":\"QTLineSplitStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":3.7,\"visible\":true,\"length-slot\":35}},{\"rtti\":\"QTSymbolOnSplitLineStyle\",\"options\":{\"type\":\"10:jieji\",\"cls\":\"cls_1\",\"color\":\"red\",\"visible\":true,\"width\":24,\"height\":16.35,\"length-slot\":35,\"offset\":[0,-6.3]}}]",
            "drawType": "curve",
            "width": null,
            "height": null,
            "classify": "旧组合标号",
            "xAnchor": 50,
            "yAnchor": 50
          },
          {
            "id": 5935,
            "pid": 437,
            "name": "远箱火打击群",
            "code": "yxjdjq",
            "html": "<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 34.427 20.521\" xml:space=\"preserve\">\n\t\t<path style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\" d=\"M33.197,15.5c2.02-6.37-2.17-14.75-15.87-14.75C2.257,0.83-0.083,10.1,0.967,14.77\n\t\t\tc2.1,8.54,10.72,3.06,16.12,3.06C23.217,17.83,30.707,23.48,33.197,15.5z\"/>\n\t\t<path style=\"fill:none;stroke:#FF0000;stroke-miterlimit:10;\" d=\"M20.537,9.941c0-1.16-0.94-2.1-2.1-2.1s-2.1,0.94-2.1,2.1s0.94,2.1,2.1,2.1l0,0\n\t\t\tC19.597,12.041,20.537,11.101,20.537,9.941z\"/>\n\t\t<line style=\"fill:none;stroke:#FF0000;stroke-miterlimit:10;\" x1=\"9.877\" y1=\"9.941\" x2=\"27.327\" y2=\"9.941\"/>\n\t\t<line \" style=\"fill:none;stroke:#FF0000;stroke-miterlimit:10;\" x1=\"14.077\" y1=\"12.701\" x2=\"22.967\" y2=\"12.701\"/>\n\t\t<line  style=\"fill:none;stroke:#FF0000;stroke-miterlimit:10;\" x1=\"14.077\" y1=\"7.231\" x2=\"22.967\" y2=\"7.231\"/>\n<rect x=\"8.197\" y=\"7.941\"  style=\"fill:none;stroke:#FF0000;stroke-width:0.8;stroke-miterlimit:10;\" width=\"1.69\" height=\"3.57\"/>\n</svg>",
            "htmlLong": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtau7ZogUs9yW9Gb7h6JNCOvwpoQWHV1TzqYDu/A5KePlBhCsacwHdoBducE4T6/R+In50wPJ3FLq7yDeI/XikK0x60ulcyUlMCK1GBzE8F22fcSNoZ6VylzustdN0XURguQSPV1DCYfFSGZIC6ppOyDFL7WU4bmSF+fBcA9kvEb6nr7lXvHM9cit9/OQKIlrgzNPtsGEbJXPETiFW5aCIyelnscyfEtf0d4aIntsxyJVbLiHuY7DHje90elkKW8B6dzgsbkV32arg9Iys76NdrrQ/ttFzfEiYfY+tK34slG2Dt2zcmatusALJK4FWClPL1W+dJDyHFjuJrFnfMEzOvo/aoYLOumWHoLjkaud6pqcV9RPuO7YkiSJinmXe11HuwSZJ7M96anKajbRggJQIajqUaGlEOVB7J8vGR1dPFcWv+ARS1f39OlXKnq0dh6+BuUvAYA9sRf8IMLdHXnuhgspicWct4J21JUhTwQDlRMgwIOCBBSmhNgA3u0uoA470L2VvJoo0ChkuMN1qkLvj7Eb1dISSXI+Vo3VlzCND7BYDukTHJU2YFNDzRpDICBFve0zHSFMSYwrWvtG4t6gm0hsIz8VvjizvFkRcp+NW+IjdIL07JXGJAtTW/4SI32HDw0XVARi1mt+mCtHAEOEn8fsMtmEXLx15svfPHSoTY4mLREX+uBqF2PR2uq6fuVYchwVLogwcQUtaRPdTQtt6bchEWmFTn7b9IhMewDi+9JoZTNiCDBkUXGc1SYlCfxP7ho+FaotCnezvth4jJ/xELk8K/bfNzFXtXH/t8S5cIlCTp8ogEkeN5l/2inToyJV1YV8ylibDUzsWo3zwk6gZ/rjOa0XGhVamnp/LmGVdlK+AcGw46GLpWAgY41rhG86/Lu4hFeIGq1gZaFFpGFrZBCuki6E7hC3UXtjEiWihn/72BrVoZE1zlb4nClFCugfZzAn8nVaEh6fK6jGcUXnko9wn1dJD5GFdpK0EpH4pgV1yNYfd9zHtjPVOc8vcAYjEhZWO2Is0BMNVq3czDUhDhb9QLA92pHeVd8d5I5zCzf+DeVPKAmcDFv+Ym/IZ2HeWLwFJ2GJhJoT8te/fW1AF+YfD+hztg/5corCb/H//QAmNvXyJ/Q+NT1wgNZ9e9XEgmT+HTP8K8pt4JQnvTPmXmUU6HkH8YcOqbXPQ9sKSEjzzZaN8MAJwp0heYFhflzyUj0mt02hOOY3tn5HmHVih184qdjZ2PGtmiRs5cWd4/lQkDOVuFtQBaP0CcOxfDTkA5X6AnRMMtSt1NErJHmtFTm7+qpiKwREWZq2s8cWRMEnEA==",
            "ver": "10",
            "order": 23,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtau7ZogUs9yW9Gb7h6JNCOvwpoQWHV1TzqYDu/A5KePlBhCsacwHdoBducE4T6/R+In50wPJ3FLq7yDeI/XikK0x60ulcyUlMCK1GBzE8F22fcSNoZ6VylzustdN0XURguQSPV1DCYfFSGZIC6ppOyDFL7WU4bmSF+fBcA9kvEb6nr7lXvHM9cit9/OQKIlrgzNPtsGEbJXPETiFW5aCIyelnscyfEtf0d4aIntsxyJVbLiHuY7DHje90elkKW8B6dzgsbkV32arg9Iys76NdrrQ/ttFzfEiYfY+tK34slG2Dt2zcmatusALJK4FWClPL1W+dJDyHFjuJrFnfMEzOvo/aoYLOumWHoLjkaud6pqcV9RPuO7YkiSJinmXe11HuwSZJ7M96anKajbRggJQIajqUaGlEOVB7J8vGR1dPFcWv+ARS1f39OlXKnq0dh6+BuUvAYA9sRf8IMLdHXnuhgspicWct4J21JUhTwQDlRMgwIOCBBSmhNgA3u0uoA470L2VvJoo0ChkuMN1qkLvj7Eb1dISSXI+Vo3VlzCND7BYDukTHJU2YFNDzRpDICBFve0zHSFMSYwrWvtG4t6gm0hsIz8VvjizvFkRcp+NW+IjdIL07JXGJAtTW/4SI32HDw0XVARi1mt+mCtHAEOEn8fsMtmEXLx15svfPHSoTY4mLREX+uBqF2PR2uq6fuVYchwVLogwcQUtaRPdTQtt6bchEWmFTn7b9IhMewDi+9JoZTNiCDBkUXGc1SYlCfxP7ho+FaotCnezvth4jJ/xELk8K/bfNzFXtXH/t8S5cIlCTp8ogEkeN5l/2inToyJV1YV8ylibDUzsWo3zwk6gZ/rjOa0XGhVamnp/LmGVdlK+AcGw46GLpWAgY41rhG86/Lu4hFeIGq1gZaFFpGFrZBCuki6E7hC3UXtjEiWihn/72BrVoZE1zlb4nClFCugfZzAn8nVaEh6fK6jGcUXnko9wn1dJD5GFdpK0EpH4pgV1yNYfd9zHtjPVOc8vcAYjEhZWO2Is0BMNVq3czDUhDhb9QLA92pHeVd8d5I5zCzf+DeVPKAmcDFv+Ym/IZ2HeWLwFJ2GJhJoT8te/fW1AF+YfD+hztg/5corCb/H//QAmNvXyJ/Q+NT1wgNZ9e9XEgmT+HTP8K8pt4JQnvTPmXmUU6HkH8YcOqbXPQ9sKSEjzzZaN8MAJwp0heYFhflzyUj0mt02hOOY3tn5HmHVih184qdjZ2PGtmiRs5cWd4/lQkDOVuFtQBaP0CcOxfDTkA5X6AnRMMtSt1NErJHmtFTm7+qpiKwREWZq2s8cWRMEnEA==1694598056785",
            "styles": "[{\"rtti\":\"QTOutlineStyle\",\"options\":{\"color\":\"green\",\"start-opacity\":1,\"end-opacity\":0,\"line-width\":8}},{\"name\":\"点图标\",\"rtti\":\"QTCenterSymbolStyle\",\"options\":{\"size\":32,\"visible\":true,\"rotation\":0,\"type\":\"10:huopao\",\"color\":\"red\",\"cls\":\"cls_1\",\"height\":30,\"opacity\":1,\"width\":30,\"symbol-scale\":0.3,\"symbol-ratio\":2,\"offset\":[0,0],\"layer-opacity\":1}}]",
            "drawType": "gatheringplace",
            "width": null,
            "height": null,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5940,
            "pid": 437,
            "name": "联合慑阻",
            "code": "zf4lianheniezu",
            "html": "<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 44.7 26.5\" xml:space=\"preserve\">\n\t\t<rect x=\"3.5\" y=\"3.5\" class=\"st0\" style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\" width=\"37.7\" height=\"19.5\"/>\n\t\t<rect x=\"0.9\" y=\"0.9\" class=\"st1\" style=\"fill:none;stroke:#FF0000;stroke-width:1.8;stroke-miterlimit:10;\" width=\"42.9\" height=\"24.7\"/>\n\t\t<line class=\"st0\" style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\" x1=\"3.5\" y1=\"22.9\" x2=\"15.9\" y2=\"3.5\"/>\n\t\t<line class=\"st0\" style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\" x1=\"7.1\" y1=\"22.9\" x2=\"19.6\" y2=\"3.5\"/>\n\t\t<line class=\"st0\" style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\" x1=\"10.7\" y1=\"22.9\" x2=\"23.1\" y2=\"3.5\"/>\n\t\t\t<path class=\"st3\" style=\"fill:#231815;stroke:#231815;\" d=\"M23.8,13.7V13L23.7,13c-0.2-0.4-0.4-0.8-0.5-1.1v4.8c0,0.3,0,0.7,0.1,1h-0.9c0-0.5,0.1-0.9,0.1-1v-4.8\n\t\t\t\tc-0.1,0.1-0.1,0.1-0.1,0.3c-0.1,0.6-0.2,1.1-0.4,1.5c-0.2-0.1-0.5-0.2-0.8-0.3c0.3-0.7,0.5-1.4,0.5-2l0.8,0.2c0,0,0,0,0,0v-0.9\n\t\t\t\tc0-0.2,0-0.6-0.1-1.1l0.9,0.1c0.1,0,0.2,0.1,0.2,0.1c0,0.1,0,0.2-0.1,0.2c-0.1,0.1-0.1,0.3-0.1,0.6v0.7l0.5-0.3\n\t\t\t\tc0.3,0.5,0.6,1,0.8,1.5l-0.5,0.3c0.3,0,0.6,0.1,0.9,0.1h0.1v-2.3c-0.2,0-0.5,0-0.8,0.1V9.9c0.4,0,0.7,0.1,0.8,0.1h3.3\n\t\t\t\tc0.2,0,0.5,0,0.8-0.1v0.8c-0.3-0.1-0.6-0.1-0.8-0.1h0v2.2l0.2,0c0.4,0,0.7-0.1,1-0.1v0.8c-0.4,0-0.7-0.1-1-0.1l-0.2,0\n\t\t\t\tc0,0.1,0,0.2,0,0.4c0,0.1,0,0.1,0,0.1h-0.9c0-0.2,0.1-0.4,0.1-0.5l-2.5,0.1C24.6,13.6,24.3,13.7,23.8,13.7z M23.9,15.1l0.4-0.4\n\t\t\t\tc0,0,0,0,0,0c-0.2,0-0.4,0-0.5,0.1V14c0.4,0,0.6,0.1,0.8,0.1h0.9c0.2,0,0.5,0,0.9-0.1c-0.2,0.8-0.3,1.3-0.5,1.7\n\t\t\t\tc0.1,0.1,0.2,0.2,0.4,0.3c0.1,0.1,0.2,0.2,0.3,0.2L26,16.8c-0.2-0.2-0.4-0.4-0.6-0.5c-0.3,0.4-0.8,0.8-1.5,1.2\n\t\t\t\tc-0.2-0.2-0.4-0.5-0.7-0.7c0.7-0.2,1.3-0.6,1.6-1C24.6,15.7,24.3,15.4,23.9,15.1z M24.4,14.7c0.3,0.2,0.6,0.4,0.9,0.6\n\t\t\t\tc0.1-0.2,0.1-0.4,0.2-0.6H24.4z M26.2,17.8c-0.1-0.2-0.3-0.4-0.6-0.7c0,0,0,0,0,0c0.6-0.1,1.2-0.4,1.7-0.9\n\t\t\t\tc-0.3-0.4-0.5-0.9-0.7-1.5l-0.2,0.1V14c0.3,0,0.6,0.1,0.9,0.1h1.1c0.3,0,0.6,0,0.9-0.1c-0.3,1.1-0.6,1.8-1,2.3\n\t\t\t\tc0.3,0.3,0.8,0.5,1.5,0.7c-0.3,0.2-0.5,0.4-0.7,0.7c-0.5-0.3-1-0.6-1.4-0.9C27.5,17.1,26.9,17.4,26.2,17.8z M25.7,10.6V11h1.7\n\t\t\t\tv-0.3H25.7z M25.7,11.6v0.3h1.7v-0.3H25.7z M25.7,12.6v0.4l1.7-0.1v-0.3H25.7z M28.3,14.7h-1c0.1,0.5,0.3,0.8,0.5,1.1\n\t\t\t\tC28,15.5,28.2,15.1,28.3,14.7z\"/>\n\t\t\t<path class=\"st3\" style=\"fill:#231815;stroke:#231815;\" d=\"M30.6,10c0.3,0,0.6,0.1,0.9,0.1h1.1c0.1,0,0.4,0,0.9-0.1c-0.4,1-0.7,1.8-1,2.6c0.6,0.6,0.9,1.3,0.9,1.9\n\t\t\t\tc0,0.9-0.6,1.3-1.7,1.3c0-0.2-0.1-0.5-0.3-0.7v1.8c0,0.2,0,0.5,0.1,0.8h-1c0-0.4,0.1-0.6,0.1-0.8v-5.9\n\t\t\t\tC30.6,10.6,30.6,10.3,30.6,10z M31.5,10.7v4.1c0.3,0,0.5,0.1,0.6,0.1c0.4,0,0.6-0.2,0.6-0.5c0-0.6-0.4-1.1-1-1.7\n\t\t\t\tc0.3-0.6,0.5-1.2,0.7-1.9H31.5z M33.8,16.5h0.1v-5.6c0-0.3,0-0.6-0.1-0.9c0.3,0.1,0.6,0.1,0.8,0.1h2.1c0.2,0,0.5,0,0.8-0.1\n\t\t\t\tc-0.1,0.4-0.1,0.7-0.1,0.9v5.6c0.2,0,0.4,0,0.8-0.1v0.8c-0.3,0-0.6-0.1-0.9-0.1h-3.7c-0.3,0-0.6,0-0.9,0.1v-0.8\n\t\t\t\tC33.3,16.5,33.5,16.5,33.8,16.5z M34.7,12.2h2v-1.4h-2V12.2z M34.7,12.9v1.4h2v-1.4H34.7z M34.7,15v1.5h2V15H34.7z\"/>\n</svg>",
            "htmlLong": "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",
            "ver": "10",
            "order": 28,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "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",
            "styles": "[{\"rtti\":\"QTQXLineStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":4,\"line-offset-percent\":0.05,\"line-offset-delta\":0.2}},{\"rtti\":\"QTQXLineStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":4,\"line-offset-percent\":0.15,\"line-offset-delta\":0.2}},{\"rtti\":\"QTQXLineStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":4,\"line-offset-percent\":0.25,\"line-offset-delta\":0.2}},{\"rtti\":\"QTRectangleOffsetStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":20}},{\"rtti\":\"QTRectangleOffsetStyle\",\"options\":{\"line-color\":\"white\",\"line-width\":2,\"offset-radio\":2}},{\"rtti\":\"QTCenterLabelStyle\",\"options\":{\"label-color\":\"black\",\"label-type\":\"黑体\",\"text\":\"慑阻\",\"label-scale\":0.3,\"label-anchor\":\"center\",\"label-offset\":[0.8,0]}}]",
            "drawType": "rectangle",
            "width": 30.73,
            "height": 30.73,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5919,
            "pid": 437,
            "name": "空中遮断",
            "code": "zf5kzzd",
            "html": "<svg x=\"0px\" y=\"0px\"  viewBox=\"0 0 40 21.5\" xml:space=\"preserve\">\n\t\t<rect x=\"0.75\" y=\"0.75\" class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\" width=\"38.5\" height=\"20\"/>\n\t\t<path class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\" d=\"M26.25,10.65c0,3.4-2.7,6.1-6.1,6.1s-6.1-2.7-6.1-6.1s2.7-6.1,6.1-6.1S26.25,7.25,26.25,10.65L26.25,10.65z\"\n\t\t\t/>\n\t\t<line class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\" x1=\"15.95\" y1=\"11.65\" x2=\"24.05\" y2=\"11.65\"/>\n\t\t<line class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\" x1=\"18.85\" y1=\"11.65\" x2=\"17.25\" y2=\"8.25\"/>\n\t\t<line class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\" x1=\"21.45\" y1=\"11.65\" x2=\"22.75\" y2=\"8.15\"/>\n\t\t<line class=\"<%=cls%>\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\" x1=\"20.05\" y1=\"11.65\" x2=\"20.05\" y2=\"7.45\"/>\n</svg>",
            "htmlLong": "oFgLN+GpY0GN22/ECEgopJNHd10tetISboHujOywv1f3vaTLNfn/HwCvgXlfhd9LfVU00Pr2mibcdNy44Hw47lxKOnJbB9n4fC/JslDUQ7Lxo0B39iO+rMR5JuN7qGTgpL60d8IjKewaPMyz5I6ETA1uw9hambDDwQd1X+ziYtlIT9lAH7CvWPTjeNKQcNmkRG6GMHrUtEMBFkcftnEeGkWblqCtYZjqVU5W3HFFQhb3IpuzBGKTYTkEXz9N3FXxGN4ARMwhEpILYUX/vEMUBgdHQZJ80S1/oFSNcTRn93f5/U6ie6DFt1e4bARtL6g+tuElonxHHttY8K79lKPH5jTCyvuJzt6VCPDY8oO6uChDgL4LgM/PoDwiYVKNavJGfBp+6ni7vwbvnEaPS+g294VdXTvq9Imm7QQC1SpQFxkhMCrI4qDoa6BNO993YWK2dgNpwyzkple/VviEnBJXkftkBf//HHwyw3IehwX4rYvV694+mHAXmM/BcEsY4zkkTmihFNrIRLoQ06lUSPQeY8/T+KKkaEqGXoPVk3HZbXPEAtNwJO50+apxs0YS4/VnWsfxViCOsia2rPjdGnBnE63vPaWB+vq+2eDULUBtOBbxGpipvdw5B8euONLwi818/Yb+vWUL0jVkP+x09S9F3vE/VeVxW5+AxVcj02vm1u8DXJmD8JZgg4VhEa8ZGKscXGvX+GlRGndmeDDnhHO198C1BXLHNNST3NPLK5sXjLaJKqJ+saMBSzwsnqxG8GWb013dIiEGvwcsXmIlb/7QRP7xS1uxvVsma2XIC6cum8vzuzru9gPyZinDPAB83aW114lBYTvmNTu4+xHk6zKuY82QcSFAFkNt0Z55yCc9mrnAdMRJsUvufr/m6D9nb3nkIUPgUi7ZWmwE1kDSDQcVF/Wvc+qa9hWiuDWpietSFbaGXa68M2em1UXJ5yCNAYpfa6OE8x7TWDvTrhph7hJPMkW7aLMXrmUNR224DaRvS6YaQoHqBXxpzOzrn0hUPEpn200px3RtNl3q5VE8rEPPSMtbJWISfsDwrCGjh2nSBD2RkW1B3CubqyXWCGP3+STVnH2vPp3/T/NDKAs/qhzN28pbxemasfnIFaMZ9MiPcibj+D8VQVPOSlIUZTzuDwoWapIuUFQRWsDyPWx2C3WE2ue6ghCxf4VS7YqFboeBSgbg0E7h43gtOBgc7qEb7r2vagk+QJDnxewTjWfLjYJ/jtx4CWYBllS8Nhoup4AYdW7XMfm9lKKaMaqcw5PQJ/XKlu3bQ4b69X756HTHiaafBRgMLWeoKabyLVAF1klU1ubC+fKWykKrE2L68kiPu3zwF/7PFVlKvGxKTjVeVLFM+TiwaCHFv5ohtlSpG8S4rYM=",
            "ver": "10",
            "order": 7,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "oFgLN+GpY0GN22/ECEgopJNHd10tetISboHujOywv1f3vaTLNfn/HwCvgXlfhd9LfVU00Pr2mibcdNy44Hw47lxKOnJbB9n4fC/JslDUQ7Lxo0B39iO+rMR5JuN7qGTgpL60d8IjKewaPMyz5I6ETA1uw9hambDDwQd1X+ziYtlIT9lAH7CvWPTjeNKQcNmkRG6GMHrUtEMBFkcftnEeGkWblqCtYZjqVU5W3HFFQhb3IpuzBGKTYTkEXz9N3FXxGN4ARMwhEpILYUX/vEMUBgdHQZJ80S1/oFSNcTRn93f5/U6ie6DFt1e4bARtL6g+tuElonxHHttY8K79lKPH5jTCyvuJzt6VCPDY8oO6uChDgL4LgM/PoDwiYVKNavJGfBp+6ni7vwbvnEaPS+g294VdXTvq9Imm7QQC1SpQFxkhMCrI4qDoa6BNO993YWK2dgNpwyzkple/VviEnBJXkftkBf//HHwyw3IehwX4rYvV694+mHAXmM/BcEsY4zkkTmihFNrIRLoQ06lUSPQeY8/T+KKkaEqGXoPVk3HZbXPEAtNwJO50+apxs0YS4/VnWsfxViCOsia2rPjdGnBnE63vPaWB+vq+2eDULUBtOBbxGpipvdw5B8euONLwi818/Yb+vWUL0jVkP+x09S9F3vE/VeVxW5+AxVcj02vm1u8DXJmD8JZgg4VhEa8ZGKscXGvX+GlRGndmeDDnhHO198C1BXLHNNST3NPLK5sXjLaJKqJ+saMBSzwsnqxG8GWb013dIiEGvwcsXmIlb/7QRP7xS1uxvVsma2XIC6cum8vzuzru9gPyZinDPAB83aW114lBYTvmNTu4+xHk6zKuY82QcSFAFkNt0Z55yCc9mrnAdMRJsUvufr/m6D9nb3nkIUPgUi7ZWmwE1kDSDQcVF/Wvc+qa9hWiuDWpietSFbaGXa68M2em1UXJ5yCNAYpfa6OE8x7TWDvTrhph7hJPMkW7aLMXrmUNR224DaRvS6YaQoHqBXxpzOzrn0hUPEpn200px3RtNl3q5VE8rEPPSMtbJWISfsDwrCGjh2nSBD2RkW1B3CubqyXWCGP3+STVnH2vPp3/T/NDKAs/qhzN28pbxemasfnIFaMZ9MiPcibj+D8VQVPOSlIUZTzuDwoWapIuUFQRWsDyPWx2C3WE2ue6ghCxf4VS7YqFboeBSgbg0E7h43gtOBgc7qEb7r2vagk+QJDnxewTjWfLjYJ/jtx4CWYBllS8Nhoup4AYdW7XMfm9lKKaMaqcw5PQJ/XKlu3bQ4b69X756HTHiaafBRgMLWeoKabyLVAF1klU1ubC+fKWykKrE2L68kiPu3zwF/7PFVlKvGxKTjVeVLFM+TiwaCHFv5ohtlSpG8S4rYM=1694598056785",
            "styles": "[{\"rtti\":\"QTBorderOffsetStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":8}},{\"rtti\":\"QTCenterSymbolStyle\",\"options\":{\"color\":\"#ff0000\",\"cls\":\"cls_1\",\"type\":\"10:zheduan2\",\"symbol-scale\":0.3,\"symbol-ratio\":1,\"width\":13.7,\"height\":13.7,\"offset\":[0,0]}}]",
            "drawType": "polygon",
            "width": 30.73,
            "height": 30.73,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5930,
            "pid": 437,
            "name": "战略防御",
            "code": "zlfy",
            "html": "<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 37.36 40.05\" xml:space=\"preserve\">\n<polyline   points=\"0.31,9.07 13.91,15.16 13.91,8.09 22.11,20.42 13.91,32.74 13.91,25.75 0.66,32.39 \t\t\" style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\" />\n<polyline   points=\"14.31,11.9 19.92,20.42 14.11,29.42 \t\t\" style=\"fill:none;stroke:#FF0000;stroke-miterlimit:10;\"/>\n<path   d=\"M15.36,3.72l5.1,0.4c7.23,0.88,12.6,7.21,12.6,15.87l0,0c0,7.84-7.03,15.18-12.6,15.87l-4.9,0.4\" style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\"/>\n<line   x1=\"21.5\" y1=\"0.44\" x2=\"21.19\" y2=\"4.28\" style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\"/>\n<line   x1=\"18.73\" y1=\"0.06\" x2=\"18.41\" y2=\"3.9\" style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\"/>\n<line   x1=\"21.91\" y1=\"35.97\" x2=\"22.2\" y2=\"39.85\" style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\"/>\n<line   x1=\"19.11\" y1=\"36.12\" x2=\"19.4\" y2=\"40\" style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\"/>\n<line   x1=\"37.36\" y1=\"19.09\" x2=\"33.36\" y2=\"19.09\" style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\"/>\n<line  x1=\"37.26\" y1=\"22\" x2=\"33.26\" y2=\"22\" style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\"/>\n</svg>",
            "htmlLong": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtasZm7xIFZaSE2V6V5qNXoGg3y+HDZpzUHhs3iU18VHdCTDebQi3V+v2v8D3g7cb5uxyUMVzCPWsJDOClX8zAbFW5q6KflUlmp8LQukQ2feGhLipp5Rw5BsjeuPniJxwxhoPQleyNYyYy7oH3TFgrUgX/U2dzLkuBH5jahok6DE7oCqCGbb0bpMXezxOlP4IoJuHbCUCA69LTPZyRG35XwuLVXXNi8mg55yi7n4qDOtPcSjAUQciUQaq0TdBrH5/d80GYYe8cWl1P+5ip5McmKqYM+KlvoxR1YDAZ++oABqNQiiVEKW/BdgojtvJMm81hR5jWac6E6hPcyROz8E2DqR/3Q2tptRIzkcTDilaKNC5UAw7MRhLPYaKupa1MTxqp2/LPnzWpzBo9QksDAndRfGfM0a+B3yEwQUWIJ07RFeZgTPtsVnM3yLdtlkP0rVf/iJ3BImHUDVygRQn6u49pHNXx/M6NEJDbOAuShSHnNO2P/ztV2gcG8VUeTfULrbnOhwCJsbbsBPROtEQNeEXT/1dWq+dR2zjmPqd4zDAINSF2AZ8tj3t7u1axEGqMA5KUY3TZ6acfLZOkE0wr7qulRPVhbtdcOSLIyvPmkUQ0oaPMdY0EfqqOzte0VpVbxP/cSQJi1sDMOjkyx4f53+mm4kVMho6zW+saPMPAW5W4afeVUPijP1aWmFvUXK2UsLm0RgNAN3BqwVWiYL411W6laufCg/h9iDrrjPrDaesjlWLhkVK9Ej9VvvIpqauCPckDkFiDjFxZYtFqEDNTNRi7ir8Oq4+ro9LoMLfREQX8zXMRkG2mewDzA9o6mJADjBqtoTVTZBdyAbEcBMLpEUdz51TVaToioBe4iHbnAwQPd/Q3vjZYXnCxsMeCDpZv/YEse+pS5nEKyOT0OhdDqU9Y1d0aLORX4H6R/xqHE5AnriKxzAtcFf0cE4KFqUoE4DE237e0zOVaVXiDvtIWEf+bhCxVNEdIoGsbXFCwk8ynXyyAn/ChF1HbDyyPI95IJyeXfwoJtNCOQSTGdL/ItyxI2YLTk3IvPRtsNMP+2MTikATdjaDgTyDstw9j9Cpk8k1MttMzOyDIA3sT4I6D7CrX1Xhc63WPXfltaf2IMtENIIS0TIho/PFAtS2NC2DWYzisOdCFeKCWAXfATD1RNSEm26rqLnq1E04Ow91HmPkBefej2YwSYOGa7me0ZhjRTEHZXYPMGXwclzzx04g6JD69ughAw/DHQkosVyvpKKpgqC9XJ8pMI1hxHxCAr4hMLwaeJSLIaSd1rJ/zQAb+kQnURnvGgNkgSpe9kug6Iigj+pivslpglhtyZEjO4kMiBL7Ub//d6GPkursfAlmfHLQZQIcw9daCDwdKgdCgG7Fa3Du2ywZvDm8bkgMbQ74Ho1Kpu46dnRZpQQGsjjb6XDh3KJ3EDFyJlQpE9Cb3vTQWn88E9EXQ9t9ZmtOFE1/2sR+1b4ynSI9clBSx17t7DSsm6pyvumeESUw9KbzWrtgEbQtMmYTSQuXB4bvdAnm9+XD+Hnbx6f1nuxY6odeth4hbqFvA+7doDWjrkEv0tNbUxWOH6Buv6cgtJ+xOWJtPxU6tap0Wg3DXV6nACfl6RVezy3xgr2TXiDjTnbDF+jCUyy7/WpYrGxv9T6/r+6OBIUkVoRCm2RB2p15ZOG3HbRmiF/VEPRdLJONW68qwFTn3v8+DAvG8p2hyPZ3HQZ07zwiRNQ=",
            "ver": "10",
            "order": 18,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtasZm7xIFZaSE2V6V5qNXoGg3y+HDZpzUHhs3iU18VHdCTDebQi3V+v2v8D3g7cb5uxyUMVzCPWsJDOClX8zAbFW5q6KflUlmp8LQukQ2feGhLipp5Rw5BsjeuPniJxwxhoPQleyNYyYy7oH3TFgrUgX/U2dzLkuBH5jahok6DE7oCqCGbb0bpMXezxOlP4IoJuHbCUCA69LTPZyRG35XwuLVXXNi8mg55yi7n4qDOtPcSjAUQciUQaq0TdBrH5/d80GYYe8cWl1P+5ip5McmKqYM+KlvoxR1YDAZ++oABqNQiiVEKW/BdgojtvJMm81hR5jWac6E6hPcyROz8E2DqR/3Q2tptRIzkcTDilaKNC5UAw7MRhLPYaKupa1MTxqp2/LPnzWpzBo9QksDAndRfGfM0a+B3yEwQUWIJ07RFeZgTPtsVnM3yLdtlkP0rVf/iJ3BImHUDVygRQn6u49pHNXx/M6NEJDbOAuShSHnNO2P/ztV2gcG8VUeTfULrbnOhwCJsbbsBPROtEQNeEXT/1dWq+dR2zjmPqd4zDAINSF2AZ8tj3t7u1axEGqMA5KUY3TZ6acfLZOkE0wr7qulRPVhbtdcOSLIyvPmkUQ0oaPMdY0EfqqOzte0VpVbxP/cSQJi1sDMOjkyx4f53+mm4kVMho6zW+saPMPAW5W4afeVUPijP1aWmFvUXK2UsLm0RgNAN3BqwVWiYL411W6laufCg/h9iDrrjPrDaesjlWLhkVK9Ej9VvvIpqauCPckDkFiDjFxZYtFqEDNTNRi7ir8Oq4+ro9LoMLfREQX8zXMRkG2mewDzA9o6mJADjBqtoTVTZBdyAbEcBMLpEUdz51TVaToioBe4iHbnAwQPd/Q3vjZYXnCxsMeCDpZv/YEse+pS5nEKyOT0OhdDqU9Y1d0aLORX4H6R/xqHE5AnriKxzAtcFf0cE4KFqUoE4DE237e0zOVaVXiDvtIWEf+bhCxVNEdIoGsbXFCwk8ynXyyAn/ChF1HbDyyPI95IJyeXfwoJtNCOQSTGdL/ItyxI2YLTk3IvPRtsNMP+2MTikATdjaDgTyDstw9j9Cpk8k1MttMzOyDIA3sT4I6D7CrX1Xhc63WPXfltaf2IMtENIIS0TIho/PFAtS2NC2DWYzisOdCFeKCWAXfATD1RNSEm26rqLnq1E04Ow91HmPkBefej2YwSYOGa7me0ZhjRTEHZXYPMGXwclzzx04g6JD69ughAw/DHQkosVyvpKKpgqC9XJ8pMI1hxHxCAr4hMLwaeJSLIaSd1rJ/zQAb+kQnURnvGgNkgSpe9kug6Iigj+pivslpglhtyZEjO4kMiBL7Ub//d6GPkursfAlmfHLQZQIcw9daCDwdKgdCgG7Fa3Du2ywZvDm8bkgMbQ74Ho1Kpu46dnRZpQQGsjjb6XDh3KJ3EDFyJlQpE9Cb3vTQWn88E9EXQ9t9ZmtOFE1/2sR+1b4ynSI9clBSx17t7DSsm6pyvumeESUw9KbzWrtgEbQtMmYTSQuXB4bvdAnm9+XD+Hnbx6f1nuxY6odeth4hbqFvA+7doDWjrkEv0tNbUxWOH6Buv6cgtJ+xOWJtPxU6tap0Wg3DXV6nACfl6RVezy3xgr2TXiDjTnbDF+jCUyy7/WpYrGxv9T6/r+6OBIUkVoRCm2RB2p15ZOG3HbRmiF/VEPRdLJONW68qwFTn3v8+DAvG8p2hyPZ3HQZ07zwiRNQ=1694598056785",
            "styles": "[{\"name\":\"线\",\"rtti\":\"QTBJArrowOutlineStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":8,\"head-angle\":100,\"tail-angle\":45,\"wing-angle\":37}},{\"rtti\":\"QTMUlitiVerticalARCLineStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":8,\"line-length\":0.004,\"line-dasharray\":[1,0],\"basePrevent\":0.01,\"line-space\":0.06,\"head-angle\":100,\"tail-angle\":45,\"wing-angle\":40}},{\"rtti\":\"QTZXStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":4,\"arrowOffset\":8,\"head-angle\":100,\"tail-angle\":45,\"wing-angle\":40}}]",
            "drawType": "directarrow",
            "width": null,
            "height": null,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5934,
            "pid": 437,
            "name": "战略进攻",
            "code": "zljg",
            "html": "<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 28.09 35.36\" xml:space=\"preserve\">\n\t\t<polyline   points=\"0.31,3.89 17.09,11.39 17.09,2.68 27.19,17.68 17.09,32.48 17.09,23.86 0.75,32.04 \t\t\" style=\"fill:none;stroke:#FF0000;stroke-width:1.5;stroke-miterlimit:10;\"/>\n\t\t<polyline  points=\"17.58,6.98 24.7,17.68 17.53,28.58 \t\t\" style=\"fill:none;stroke:#FF0000;stroke-miterlimit:10;\"/>\n</svg>\n",
            "htmlLong": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtas1pUkrUtb9JQ24uXT7HuUOPM0Nvk8Bhrc++o36DS9zsOaos+8YsElSZ1BULCt16lsJwISjBJKxdf5tdub5H6zeROSluMgSgyE9heo/w4CqwWLEW8nRcy2WHU3IqjXbmAeTH6KujpiSp1k7kzQ8HddGPe4d/wCoVy0I4BjfmJ39s2i7lX9kDKKolMsqx8u5OcRSODevvlom/V2Lb4VIrXfbkXjB4DznvYrEoai9ifxQgkafLWqT+NWSZsfUb0Veo6AcesYlxt1pxUwLWgb+2VWGaPQghu4i2rhxZY0jcMmvhA2Dff4Vaxr8XJmeZat3RRt3O6KKRYSyVFadyiQViiAy03J+//pJOCCbDDVxeb4Gy8IY8bMeXmUG8igklTHtzdQXuAAeKcLSv/9XvhapPH64hoqR+rrncVqJgSTAfQTSbYyjia+RQc8voCJ7Qsr+VXhzNLghNPlgjKqVOHYOb+puzumtrvAvVPwO3kEiz/rsCC9rtlicuzXy4KFywpcxJoU=",
            "ver": "10",
            "order": 22,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtas1pUkrUtb9JQ24uXT7HuUOPM0Nvk8Bhrc++o36DS9zsOaos+8YsElSZ1BULCt16lsJwISjBJKxdf5tdub5H6zeROSluMgSgyE9heo/w4CqwWLEW8nRcy2WHU3IqjXbmAeTH6KujpiSp1k7kzQ8HddGPe4d/wCoVy0I4BjfmJ39s2i7lX9kDKKolMsqx8u5OcRSODevvlom/V2Lb4VIrXfbkXjB4DznvYrEoai9ifxQgkafLWqT+NWSZsfUb0Veo6AcesYlxt1pxUwLWgb+2VWGaPQghu4i2rhxZY0jcMmvhA2Dff4Vaxr8XJmeZat3RRt3O6KKRYSyVFadyiQViiAy03J+//pJOCCbDDVxeb4Gy8IY8bMeXmUG8igklTHtzdQXuAAeKcLSv/9XvhapPH64hoqR+rrncVqJgSTAfQTSbYyjia+RQc8voCJ7Qsr+VXhzNLghNPlgjKqVOHYOb+puzumtrvAvVPwO3kEiz/rsCC9rtlicuzXy4KFywpcxJoU=1694598056785",
            "styles": "[{\"name\":\"线\",\"rtti\":\"QTBJArrowOutlineStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":8,\"head-angle\":100,\"tail-angle\":45,\"wing-angle\":37}},{\"rtti\":\"QTZXStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":4,\"arrowOffset\":8,\"head-angle\":100,\"tail-angle\":45,\"wing-angle\":40}}]",
            "drawType": "directarrow",
            "width": null,
            "height": null,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5922,
            "pid": 437,
            "name": "战略警巡-海空",
            "code": "zljxhk",
            "html": "<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 43.3 12.57\" xml:space=\"preserve\">\n<polyline class=\"<%=cls%>\" points=\"9.35,6.18 0.75,6.18 0.75,9.98 \t\t\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\"/>\n<line class=\"<%=cls%>\" x1=\"20.85\" y1=\"6.18\" x2=\"12.25\" y2=\"6.18\"/>\n<polyline class=\"<%=cls%>\" points=\"18.87,3.36 15.06,6.18 18.87,8.99 \t\t\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\"/>\n<polygon class=\"<%=cls%>\" points=\"23.85,6.08 29.65,3.88 29.65,8.38 \t\t\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\"/>\n<polyline class=\"<%=cls%>\" points=\"42.55,2.28 42.55,6.28 33.55,6.28 \t\t\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\"/>\n<rect x=\"9.45\" y=\"0.5\" class=\"<%=cls%>\" width=\"24.1\" height=\"11.57\" style=\"fill:none;stroke:<color>;stroke-miterlimit:10;\"/>\n</svg>\n",
            "htmlLong": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtatQO2x8i5PK+NkWzjyYgkSgRguORd4z88RxSlVn4fJnCxuxaF7SdTwAKQmThwBAb/7a8Kfhja1s3yXvdqRsc0oONNqSRQJifTEMqqXfjjAbyga3cNPeWOZu3BiQej8/kOeCwGHRiscEWYAp+6E6qVcdHgUEUSAlE6BknT296XzSKBowC3bB8kukX6rCdA6mo2Sjm8WzjzQCyyTlisohwzbayvBXSR9HlW7Ie7Wu9M9eTuNgt866XLHp6aV5b6jsN1c2TlqD/J6y3k4LEzXF7konz9zkwblOtO/7D3ZyDDp3R1RVAmcUqJzIVNhXoRoBgi1QKGFDyGxYsGxmTTLiHsze5+54Fmyc/TtF2HxNXoFOi47XHG2PrnQGUKBTapWtbaPKFsfZHvG6cVK+CjdvjW4osL3gTjpn3FW1WwqscFQJcGVN4OxhBXHOdKzteu+vBzC0VmJ+ZYH2RfCc//3JdggQk2Mf0b/NVwsYyiUVrij722dfudYh288VmKfiqqRkV4BXojZZXUPoe/lBiwON5nPL9qF+sb/i5Eftd7J1hKdQ2EBMgUZkIjnmU0ymF2DepZ7SjD4pKjUl/dkgqBZn62A+U2kzzivwBj9rXXFhblETO5LLUA0ty74KFYTH09X8Vb2XWgK7WKp/J1wmPJjGDQC/Q9Z7MSlAXV8Yv3OQJeCX0ZYJR3DgxHRbYgJ9qzcE2/XXlZPF4btWvJ3Sq0+d6KxrkwZSiZZDWEdsDNNwBus8h/CgvKoPZp0al/fmWYKKXZdMYhXCQEnH5RfZMzWUzxjUT7JOfu4pea2JqkMCrzlKUfutX6Af/5lqjxjkqMJfE1Wn3Cw09XywEWWmiJohO6TDZA+EwrIzi4qAHrwndMM6vJKBEEiN/Znpix8FNRe7fiquELdnWdmDTRWvl1FeJS07xEadAILmtavhKS9ezqujLf6f5Dwq+PXWhY5VUJyejC8nWdYZg/0whFJxvn/o54y0Ku2SmZGYMIte9MwKFX1r/QFlv0fYk6gCE9xsd8FGpEj7XVqoGiJ8SWXRk6JG54+et6dzB5U1YxJE0Um9sJYkm7Cr1N+2jdvTtwyjZN7Wm+1YsdVRR553eMKyn6MI/nI9x83Ge2vUe3JYKKFh81CVUmSQypjKLxJGGTnGlmxew4Q=",
            "ver": "10",
            "order": 10,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtatQO2x8i5PK+NkWzjyYgkSgRguORd4z88RxSlVn4fJnCxuxaF7SdTwAKQmThwBAb/7a8Kfhja1s3yXvdqRsc0oONNqSRQJifTEMqqXfjjAbyga3cNPeWOZu3BiQej8/kOeCwGHRiscEWYAp+6E6qVcdHgUEUSAlE6BknT296XzSKBowC3bB8kukX6rCdA6mo2Sjm8WzjzQCyyTlisohwzbayvBXSR9HlW7Ie7Wu9M9eTuNgt866XLHp6aV5b6jsN1c2TlqD/J6y3k4LEzXF7konz9zkwblOtO/7D3ZyDDp3R1RVAmcUqJzIVNhXoRoBgi1QKGFDyGxYsGxmTTLiHsze5+54Fmyc/TtF2HxNXoFOi47XHG2PrnQGUKBTapWtbaPKFsfZHvG6cVK+CjdvjW4osL3gTjpn3FW1WwqscFQJcGVN4OxhBXHOdKzteu+vBzC0VmJ+ZYH2RfCc//3JdggQk2Mf0b/NVwsYyiUVrij722dfudYh288VmKfiqqRkV4BXojZZXUPoe/lBiwON5nPL9qF+sb/i5Eftd7J1hKdQ2EBMgUZkIjnmU0ymF2DepZ7SjD4pKjUl/dkgqBZn62A+U2kzzivwBj9rXXFhblETO5LLUA0ty74KFYTH09X8Vb2XWgK7WKp/J1wmPJjGDQC/Q9Z7MSlAXV8Yv3OQJeCX0ZYJR3DgxHRbYgJ9qzcE2/XXlZPF4btWvJ3Sq0+d6KxrkwZSiZZDWEdsDNNwBus8h/CgvKoPZp0al/fmWYKKXZdMYhXCQEnH5RfZMzWUzxjUT7JOfu4pea2JqkMCrzlKUfutX6Af/5lqjxjkqMJfE1Wn3Cw09XywEWWmiJohO6TDZA+EwrIzi4qAHrwndMM6vJKBEEiN/Znpix8FNRe7fiquELdnWdmDTRWvl1FeJS07xEadAILmtavhKS9ezqujLf6f5Dwq+PXWhY5VUJyejC8nWdYZg/0whFJxvn/o54y0Ku2SmZGYMIte9MwKFX1r/QFlv0fYk6gCE9xsd8FGpEj7XVqoGiJ8SWXRk6JG54+et6dzB5U1YxJE0Um9sJYkm7Cr1N+2jdvTtwyjZN7Wm+1YsdVRR553eMKyn6MI/nI9x83Ge2vUe3JYKKFh81CVUmSQypjKLxJGGTnGlmxew4Q=1694598056785",
            "styles": "[{\"rtti\":\"QTPercentPointLineStyle\",\"options\":{\"line-color\":\"red\",\"line-with\":5,\"visible\":true,\"line-center-gap\":58.3}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:xunjing\",\"cls\":\"cls_1\",\"color\":\"red\",\"visible\":true,\"line-percent\":0.5,\"along-line\":true,\"along-rotation\":90,\"width\":58.5,\"height\":31.4}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:xian\",\"cls\":\"cls_1\",\"color\":\"red\",\"visible\":true,\"line-percent\":0,\"along-line\":true,\"along-rotation\":90,\"width\":20,\"height\":20,\"offset\":[0,10]}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:xian\",\"cls\":\"cls_1\",\"color\":\"red\",\"visible\":true,\"line-percent\":1,\"along-line\":true,\"along-rotation\":90,\"width\":20,\"height\":20,\"offset\":[0,-10]}}]",
            "drawType": "curve",
            "width": null,
            "height": null,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5923,
            "pid": 437,
            "name": "战略警巡-空",
            "code": "zljxk",
            "html": "\n<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 39.86 10.72\" xml:space=\"preserve\">\n\t\t<line class=\"<%=cls%>\" x1=\"0.75\" y1=\"8.46\" x2=\"0.75\" y2=\"1.74\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\"/>\n\t\t<line class=\"<%=cls%>\" x1=\"39.11\" y1=\"8.68\" x2=\"39.11\" y2=\"1.96\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\"/>\n\t\t<line class=\"<%=cls%>\" x1=\"27.71\" y1=\"7.14\" x2=\"27.71\" y2=\"2.84\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\"/>\n\t\t<line class=\"<%=cls%>\" x1=\"11.36\" y1=\"5.17\" x2=\"27.71\" y2=\"5.17\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\"/>\n\t\t<polyline class=\"<%=cls%>\" points=\"22.02,0.5 17.79,5.17 22.46,10.21 \t\t\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\"/>\n\t\t<line class=\"<%=cls%>\" x1=\"0.46\" y1=\"5.25\" x2=\"8.86\" y2=\"5.25\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\"/>\n\t\t<line class=\"<%=cls%>\" x1=\"38.52\" y1=\"5.03\" x2=\"31.14\" y2=\"5.03\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\"/>\n</svg>",
            "htmlLong": "HEEmXXY+3O0OtARL6/sRFbxoUR/vbojLwGzudf5vUGzrZRgEtEHX13gfUWcxuKtcTDgZ0pGD6T89ZT+oJbwqHQrKomVx6Q1uu4wCGtNUePypatwoP4j3mB80wVgg9DeJzxVeCMcV5BVx5q9B+1YwMqAlha6mrY+XjCBXn8tS1jFxs721dxO7vlE93LuZ9oRpAq5a3Abc86tbNeZLe4JbQu02rNI7aFVwaRV9PaelvVvmwNJCxD5L66PhKnFE+D331HsNeAfsBh8YPbGydLPOXJ/YnQ1P3zTGlJrLxw0TL1riZPtyds1W9uUot6KsPyO07ATRNAOndjaOpTLqoSg+XRpmdoFPc7v/7Yx5hygOKVqXDsLIdEcQ7ozpBhwyAGsNNGj0SFx2dYoQNyjtpwsCn27anc6sNsSXw9trwVCPP1r90uyTqTfvX0DI+2c106Evhi6jFb5M4GyYBE7NZ0Crzsco1Jf8iTCtm+7xBkVZRPiBGfQPztI+u05srxWtn3Y2+6Ds3uCdC3IIK3bM3yHuQdzMoSoUV/Hku7XsKTAWKnbInTFqPZ20EIXOKM/JaSMwRddkN2Nzb+aXnW47Tr4VKHElEmcudiX7wGNLqTFmP4DmadqO1LiT8y47J8QCe4iXDbzMM47UbNS55/bwz1rRwIOCfMlphmxLEXURNBUABGEt5ycd7vxmYwqkZdG1Xq4jX7GjQG8FG2TNcubRahMiXZGovGAXHBlsvOdEFX3Y0Kvxqc8o5c/SFbcMIMmLuMwPeNXagPiXUskfQ9m1zgZlOckwtEuGIMJ0MYZ4K3NxOWNI+AOJYAbDYRKiLcGIWmJzm2OKDcV65Px4lWi6pZWa3qoE4k8pQZ89THgP4vHyR8tikqgfKq7nNFpYqgDOLBRwPwoHgsA/GoKmqpoKlYKUs0ok0m2SBJnXaQRyPKWQLgSNLkIzJDtEHFFgliNv6i0w0UpdWHanDkKD+fwm/p/Pw6Du11l8XK8H9dDK8Kw6HdBB7hMrdlwS7OEl+rse4EGztvIB/u5Tv4D+4Wk7CQHHMNIU0dIbZYGIx6di1gJTmn7RNtplcqnWdhGwS7lASbleKQHNiD9oAqWcu0HnoUXf5wJYLsCTxwCohlgC6EHEG7JSHRcRk+wQ+pq7p35R70Wa6xK2pI31Ygvov/s3lFBOLrHpaE2DfsUbTVqHHCKqdE0vv3M2IkXS/yFZgBjezYzdR6BU4GHKEc1qzvjuDS/ovQ9AyJUkE5CfO+oDOr5lhpCT6stDMyxfR2uoUAUxiGpSU5PLJM4y8iwLwNv+b+TdJuAqM3UVFD3s+nIFsAyBr2VkrJIXQXhOuSEn/Ek2MUC9TPvilGQ78fHuUJK7mvcbrXMyxXfRh9bn62a9c45/gEo29loW9GF5ZiKz1t+wWveGhPDTyI58vTbljQNU1L+Ujui2ZBRbr3gH6cq7msv+PLmUW4I/rc/fLS8twcJTXxNb",
            "ver": "10",
            "order": 11,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "HEEmXXY+3O0OtARL6/sRFbxoUR/vbojLwGzudf5vUGzrZRgEtEHX13gfUWcxuKtcTDgZ0pGD6T89ZT+oJbwqHQrKomVx6Q1uu4wCGtNUePypatwoP4j3mB80wVgg9DeJzxVeCMcV5BVx5q9B+1YwMqAlha6mrY+XjCBXn8tS1jFxs721dxO7vlE93LuZ9oRpAq5a3Abc86tbNeZLe4JbQu02rNI7aFVwaRV9PaelvVvmwNJCxD5L66PhKnFE+D331HsNeAfsBh8YPbGydLPOXJ/YnQ1P3zTGlJrLxw0TL1riZPtyds1W9uUot6KsPyO07ATRNAOndjaOpTLqoSg+XRpmdoFPc7v/7Yx5hygOKVqXDsLIdEcQ7ozpBhwyAGsNNGj0SFx2dYoQNyjtpwsCn27anc6sNsSXw9trwVCPP1r90uyTqTfvX0DI+2c106Evhi6jFb5M4GyYBE7NZ0Crzsco1Jf8iTCtm+7xBkVZRPiBGfQPztI+u05srxWtn3Y2+6Ds3uCdC3IIK3bM3yHuQdzMoSoUV/Hku7XsKTAWKnbInTFqPZ20EIXOKM/JaSMwRddkN2Nzb+aXnW47Tr4VKHElEmcudiX7wGNLqTFmP4DmadqO1LiT8y47J8QCe4iXDbzMM47UbNS55/bwz1rRwIOCfMlphmxLEXURNBUABGEt5ycd7vxmYwqkZdG1Xq4jX7GjQG8FG2TNcubRahMiXZGovGAXHBlsvOdEFX3Y0Kvxqc8o5c/SFbcMIMmLuMwPeNXagPiXUskfQ9m1zgZlOckwtEuGIMJ0MYZ4K3NxOWNI+AOJYAbDYRKiLcGIWmJzm2OKDcV65Px4lWi6pZWa3qoE4k8pQZ89THgP4vHyR8tikqgfKq7nNFpYqgDOLBRwPwoHgsA/GoKmqpoKlYKUs0ok0m2SBJnXaQRyPKWQLgSNLkIzJDtEHFFgliNv6i0w0UpdWHanDkKD+fwm/p/Pw6Du11l8XK8H9dDK8Kw6HdBB7hMrdlwS7OEl+rse4EGztvIB/u5Tv4D+4Wk7CQHHMNIU0dIbZYGIx6di1gJTmn7RNtplcqnWdhGwS7lASbleKQHNiD9oAqWcu0HnoUXf5wJYLsCTxwCohlgC6EHEG7JSHRcRk+wQ+pq7p35R70Wa6xK2pI31Ygvov/s3lFBOLrHpaE2DfsUbTVqHHCKqdE0vv3M2IkXS/yFZgBjezYzdR6BU4GHKEc1qzvjuDS/ovQ9AyJUkE5CfO+oDOr5lhpCT6stDMyxfR2uoUAUxiGpSU5PLJM4y8iwLwNv+b+TdJuAqM3UVFD3s+nIFsAyBr2VkrJIXQXhOuSEn/Ek2MUC9TPvilGQ78fHuUJK7mvcbrXMyxXfRh9bn62a9c45/gEo29loW9GF5ZiKz1t+wWveGhPDTyI58vTbljQNU1L+Ujui2ZBRbr3gH6cq7msv+PLmUW4I/rc/fLS8twcJTXxNb1694598056785",
            "styles": "[{\"rtti\":\"QTPercentPointLineStyle\",\"options\":{\"line-color\":\"red\",\"line-with\":5,\"visible\":true,\"line-center-gap\":40}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:7600\",\"cls\":\"cls_1\",\"color\":\"red\",\"visible\":true,\"line-percent\":0.5,\"along-line\":true,\"width\":40,\"height\":40}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:xian\",\"cls\":\"cls_1\",\"color\":\"red\",\"visible\":true,\"line-percent\":0,\"along-line\":true,\"along-rotation\":90,\"width\":40,\"height\":20}},{\"rtti\":\"QTMultiPlotLineStyle\",\"options\":{\"type\":\"10:xian\",\"cls\":\"cls_1\",\"color\":\"red\",\"visible\":true,\"line-percent\":1,\"along-line\":true,\"along-rotation\":90,\"width\":40,\"height\":20}}]",
            "drawType": "curve",
            "width": null,
            "height": null,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          },
          {
            "id": 5918,
            "pid": 437,
            "name": "战略瞰制",
            "code": "zlkz",
            "html": "<svg x=\"0px\" y=\"0px\" viewBox=\"0 0 31.6 31\" xml:space=\"preserve\">\n\t\t<rect x=\"5\" y=\"5\" class=\"<%=cls%>\" width=\"21.7\" height=\"21.1\" style=\"fill:none;stroke:<color>;stroke-width:1.5;stroke-miterlimit:10;\" />\n\t\t<rect x=\"7.1\" y=\"7.1\" class=\"<%=cls%>\" width=\"17.5\" height=\"17\" style=\"fill:none;stroke:<color>;stroke-miterlimit:10;\" />\n\t\t<polygon class=\"<%=cls%>\" points=\"14.4,4.5 15.9,0 17.3,4.6 \t\t\" style=\"fill:<color>;\" />\n\t\t<polygon class=\"<%=cls%>\" points=\"27.1,14.2 31.6,15.7 27.1,17.1 \t\t\" style=\"fill:<color>;\" />\n\t\t<polygon class=\"<%=cls%>\" points=\"17.4,26.4 15.8,31 14.4,26.4 \t\t\" style=\"fill:<color>;\" />\n\t\t<polygon class=\"<%=cls%>\" points=\"4.8,17.1 0,15.7 4.9,14 \t\t\" style=\"fill:<color>;\" />\n<circle class=\"<%=cls%>\" cx=\"15.9\" cy=\"15.3\" r=\"4.47\" style=\"fill:none;stroke:#0000FF;stroke-width:0.7;stroke-miterlimit:10;\" />\n<circle class=\"<%=cls%>\" cx=\"15.9\" cy=\"15.3\" r=\"3.36\" style=\"fill:#0000FF;\" />\n</svg>\n",
            "htmlLong": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtavdC6ROlhfalGFAFCXNNOv2ADMMK8DCkLrqsbLVEa5Dt3gJ/WEovVsORyksgjch1mG/Augcd9sRYFGAYAZdCOGHqeDNMPytqV4SXNHLLnCaeUmiR9Bq+F7yPeQDugL6Nnb8G2J7Bx1cFZWpLAh04/hhNQY9uaD2sPxKxhbpViaFZ4h1Vfg+X3+ccHkm54kCJDCRS7OPOTkEEruv6IDD3jGwnjIZoa7rYMbJmKug5VBavsBEMDQGhEjF05p4xp3XAu9yWtdOMv771B6e1l2c37+6+/oWYZyuraCRmkULHQqXTpvR3Dm3N/ZRvzFHBNC+iGjCqdMwRFrulyiQAIoDGHHKyWjjpXdWw9UEE3NsxSP6rG7ZiAypHA1B3jOXOm1DIo6ajV2AZSxGq3kcCPduW8v3BOoE+7VYXZ3DCulzymHwF2/+qfkW7vb0Jyde4er/ScEoiCw8QhLNImh8phzkA5YiGIfz5cFBq7ZMauADeiaAN44WtAk9TMGYzsrDqRs5RFcS8gprerYpwFrB9cz44wgbyBzyfUCOPcw52FSa9hXacNc9E0APCHq2gQOFbkt8UUBaUfDJZQghlgX7porqkIzcms/ADkud1ZR+omarqTy7vW6fuw486Wul3rgUOwUIBSmkzHOt+ue7hwL9K80yC9McCVAq0APjSLWy00UVwhHKWOUT5jY0zwj2lLZMlmGoAgMcWStD0X0GPKmX6fa4qyoM4yQ9DggVJyFfEldItjLyhTfa5QqKd/Q9FaGd7DOD3ibWv5GRf5Z2yZM2NR6PR44LrpDZztDjwB0SUG1+FvwZq/4nUCdOtOQiEvm+QTpqBC+oPngc8VWcOLVK/qpm1PnozaRTn9hQV14wy1pHllly/wHAG1sKQEM4RgMhqbO+/wctbvERWTTWIa/Rami4apTI8a+2b+HDSezxt3VOOs78OG87q8MXSYCvu+n+o+RwrFg9E+rQ53HoaHY2i/PPS50czbg4VueZNbTKKWchlM++TSe1YTTOt44XAaBYbC9EKXHD6YFuIE93QYCrpbQWqH7zxgdppLGmtUnkn5/TdgkqKP5Ulvn70Oa+05/9Kz+Uw/Rfs328m8N2sUQ9vc2suvhQud1f4iKN1+TEwHpguhkzmDM87WW75DXvrYKrIyEIoq2cFU4H0Um4I0ZvvTb/4ZlMALOS6sqUypQAIonK9kiQUORc+vpkk4Xwl9qz9H9JgGGe4wUaftxV89N7pNoEcOBm",
            "ver": "10",
            "order": 6,
            "iif": "3",
            "category": "我军",
            "matchCode": "",
            "geomType": "复合",
            "htFactor": 1,
            "htmlShort": "oFgLN+GpY0GN22/ECEgopO2u+4cTdImZmWdjy4bNtavdC6ROlhfalGFAFCXNNOv2ADMMK8DCkLrqsbLVEa5Dt3gJ/WEovVsORyksgjch1mG/Augcd9sRYFGAYAZdCOGHqeDNMPytqV4SXNHLLnCaeUmiR9Bq+F7yPeQDugL6Nnb8G2J7Bx1cFZWpLAh04/hhNQY9uaD2sPxKxhbpViaFZ4h1Vfg+X3+ccHkm54kCJDCRS7OPOTkEEruv6IDD3jGwnjIZoa7rYMbJmKug5VBavsBEMDQGhEjF05p4xp3XAu9yWtdOMv771B6e1l2c37+6+/oWYZyuraCRmkULHQqXTpvR3Dm3N/ZRvzFHBNC+iGjCqdMwRFrulyiQAIoDGHHKyWjjpXdWw9UEE3NsxSP6rG7ZiAypHA1B3jOXOm1DIo6ajV2AZSxGq3kcCPduW8v3BOoE+7VYXZ3DCulzymHwF2/+qfkW7vb0Jyde4er/ScEoiCw8QhLNImh8phzkA5YiGIfz5cFBq7ZMauADeiaAN44WtAk9TMGYzsrDqRs5RFcS8gprerYpwFrB9cz44wgbyBzyfUCOPcw52FSa9hXacNc9E0APCHq2gQOFbkt8UUBaUfDJZQghlgX7porqkIzcms/ADkud1ZR+omarqTy7vW6fuw486Wul3rgUOwUIBSmkzHOt+ue7hwL9K80yC9McCVAq0APjSLWy00UVwhHKWOUT5jY0zwj2lLZMlmGoAgMcWStD0X0GPKmX6fa4qyoM4yQ9DggVJyFfEldItjLyhTfa5QqKd/Q9FaGd7DOD3ibWv5GRf5Z2yZM2NR6PR44LrpDZztDjwB0SUG1+FvwZq/4nUCdOtOQiEvm+QTpqBC+oPngc8VWcOLVK/qpm1PnozaRTn9hQV14wy1pHllly/wHAG1sKQEM4RgMhqbO+/wctbvERWTTWIa/Rami4apTI8a+2b+HDSezxt3VOOs78OG87q8MXSYCvu+n+o+RwrFg9E+rQ53HoaHY2i/PPS50czbg4VueZNbTKKWchlM++TSe1YTTOt44XAaBYbC9EKXHD6YFuIE93QYCrpbQWqH7zxgdppLGmtUnkn5/TdgkqKP5Ulvn70Oa+05/9Kz+Uw/Rfs328m8N2sUQ9vc2suvhQud1f4iKN1+TEwHpguhkzmDM87WW75DXvrYKrIyEIoq2cFU4H0Um4I0ZvvTb/4ZlMALOS6sqUypQAIonK9kiQUORc+vpkk4Xwl9qz9H9JgGGe4wUaftxV89N7pNoEcOBm1694598056785",
            "styles": "[{\"rtti\":\"QTBorderOffsetStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":8,\"positions\":[\"outer\"],\"triangle-width\":12}},{\"rtti\":\"QTBorderOffsetStyle\",\"options\":{\"line-color\":\"red\",\"line-width\":5,\"triangle-width\":10,\"offset\":-13}},{\"rtti\":\"QTCenterSymbolStyle\",\"options\":{\"color\":\"#0000ff\",\"cls\":\"cls_1\",\"type\":\"10:kanzhi\",\"symbol-scale\":0.3,\"symbol-ratio\":1,\"offset\":[0,0]}}]",
            "drawType": "polygon",
            "width": 30.73,
            "height": 30.73,
            "classify": "旧组合标号",
            "xAnchor": null,
            "yAnchor": null
          }
        ],
      treeListSelectIdUser: 42,
      treeListSelectIdSystem: 50,
      commonLabelData: {
        "name": "常用标号",
        "childPlot": [
          {
            "id": 3682,
            "pid": 4,
            "code": "1234",
            "order": 1,
            "type": 1,
            "classify": "常用标号库",
            "name": "阿斯蒂芬",
            "html": "<svg id=\"b\" data-name=\"图层 2\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 30.73 30.73\">\n  <g id=\"c\" data-name=\"图层 1\">\n    <circle cx=\"15.36\" cy=\"15.36\" r=\"14.86\" style=\"fill: rgba(255, 0, 0, .1); stroke: #e71f19; stroke-miterlimit: 10;stroke-width: 10\"/>\n  </g>\n</svg>",
            "ver": "10",
            "matchCode": "",
            "geomType": "复合"
          }
        ],
      },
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
      }],
      isShowTimeEditChoose:true,
      timeEditMainWidth:'100%',
      timeEditMainHeight:'30%',
      isShowTimeEditMain:false,
      isShowMoudel: true,
      isShowRadio: false,
      selectType:'阶段',
      selectSort:'起始时间',
      selectCountry:'中国,俄罗斯',
      selectTypeChoose:'类型1',
      selectStage:'阶段1',
      selectList:[
        {label:'阶段'},
        {label:'声音'}
      ],
      selectSortList:[
        {label:'起始时间'},
        {label:'持续时间'},
        {label:'结束时间'},
      ],
      selectCountryList:[
        { label: '中国', color: '#d20001' },
        { label: '俄罗斯', color: '#c800a8' },
        { label: '朝鲜', color: '#c87d00' },
        { label: '美国', color: '#0000dc' },
        { label: '印度', color: '#0071c1' },
        { label: '日本', color: '#538234' },
        { label: '英国', color: '#538234' },
        { label: '澳大利亚', color: '#538234' },
        { label: '加拿大', color: '#538234' },
        { label: '越南', color: '#807700' },
        { label: '蒙古', color: '#767070' },
      ],
      selectTypeList:[
        {label:'类型1'},
        {label:'类型2'}
      ],
      selectStageList:[
        {label:'阶段1',id:'111'},
        {label:'阶段2',id:'222'}
      ],
      isShowTimeEditTabelType:true
    }
  },
  created () {
    this.plotTreeList = this.filterTreeList(plotTreeList, [
      { key: 'handleList', value: [{ svg: svgConfig.plotTreeItemHideBtn, key: 'hide' }] },
      { key: 'stateList', value: ['disabled'] },
    ])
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
    layersAttributeEventListener (val) {
      console.log(val)
      // this.testif = false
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
    timeEditShowWidth(val){
      this.timeEditMainWidth = val
    },
    timeEditShowHeight(val){
      this.timeEditMainHeight = val
    },
    isShowTimeEdit(val){
      this.isShowTimeEditMain = val
    },
    typeChangeEvent(val){
      if(val === '阶段'){
        this.isShowMoudel = true
        this.isShowRadio = false
      }else{
        this.isShowRadio = true
        this.isShowMoudel = false
      }
    },
    sortChangeEvent(val){

    },
    countryChangeEvent(val){
    },
    typeChooseChangeEvent(val){

    },
    stageChangeEvent(val){
      console.log(val);
      // this.selectStageList.forEach(item => {
      // })
    },
    changeIsShowTimeEditTabelType(val){
      this.isShowTimeEditTabelType = val
      if(!this.isShowTimeEditTabelType){
        this.isShowMoudel = true
        this.isShowRadio = true
      }else{
        this.isShowMoudel = true
        this.isShowRadio = false
      }
    }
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
.qtabout {
  height: 100%;
  .qtSitumitionPlanBroadcastControl {
    position: fixed;
    bottom: 10px;
    left: 420px;
  }
}
.tsbhSavePlot {
  position: fixed;
  left: 1000px;
  top: 800px;
}
.qtPrint {
  position: fixed;
  box-sizing: border-box;
  right: 10px;
  top: 10px;
  width: 400px;
  height: 1000px;
  padding: 10px;
}
.timeEditMain{
  position: fixed;
  bottom: 0;
  // right:10px;
  // width: calc(100% - 470px);
  // height: 50%;
  background-color: #f3f3f3;
  // border-left: 1px solid #ccc;
  // border-right: 1px solid #ccc;
  border: 1px solid #ccc;
  padding-top: 10px;
  display: flex;
  .timeEditMainLeft{
    width: 100px;
    height: calc(100% - 10px);
    padding-left: 10px;
    .tsbhLabelAttributeContainerCommonNameSelect {
      width: 100%;
      height: 28px;
    }
    .mgb{
      margin-bottom: 10px;
    }
  }
  .timeEditMainRight{
    width: calc(100% - 130px);
    height: calc(100% - 10px);
    margin-left: 20px;
  }
}
</style>