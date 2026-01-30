<template>
  <div class="tspage">
    <!-- <tsbhTimeLine class="tspageTimeLine"
                  :defaultStartTime="startTime"
                  :defaultEndTime="endTime"
                  :customList="customList"
                  :eventList="eventList"
                  :isSpeed="false"
                  :isPause="false"
                  @change="timeChange" /> -->
    <!-- <tsbhStudioEditor :studioData="videoData"
                      class="tsbhStudioEditorDefault" /> -->
    <!-- <tsbhStudioEditor class="tsbhStudioEditorHeight"
                      uiType="heightUi" /> -->
    <!-- <tsbhStudioEditor class="tsbhStudioEditorHeightWidth"
    :studioData="videoData"
                      uiType="heightWidthUi" /> -->

    <!-- <timeLineEditor /> -->
    <qtTable class="qtTable" :tableHeadObj="tableHeadObj" :desserts="desserts" :selectList="selectList" 
    :isShowCheck="true" @nodeCheckObj="nodeCheckObj" @handleTr="handleTr" :tableChooseList="tableChooseList" @contextmenu="contextmenu"/>
    <qtTree class="qtTree" :treeData="treeData" @nodeObj="nodeObj" :checkIdList="checkIdList" @changeOpen="changeOpen" :isShowLevel="false" :isShowIcon="true" @contextmenu="contextmenu" :activeChooseList="activeChooseList"/>
    <div class="treeRightMenu"
          v-show="isShowTreeRightMenu"
          :style="`top:${treeRightMenu.top}px;left:${treeRightMenu.left}px;`">
      <div v-for="(item,index) in treeRightMenuList[treeRightMenu.listIndex]"
            :key="index"
            @mousedown="treeRightMenuItemClick(item)"
            :class="`treeRightMenuRow${item.type || ''}`"
            :style="{'color':item.disabled?'#ccc':'#000000'}">
        <span v-html="item.icon"
              class="btnImg"></span>
        {{ item.name || ''}}
        <div v-if="item.children" class="treeRightMenuRightPop">
          <div class="treeRightMenuRightPopLi" v-for="(j,index) in item.children" :key="index" @mousedown="treeRightMenuItemClick(j)">{{ j.name }}</div>
        </div>
      </div>
    </div>
    <!-- 隐藏input用于实现失焦 -->
    <input class="treeRightMenuHideInput"
          ref="treeRightMenuHideInput"
          @blur="closeMenu"
          @focus="openMenu"
          type="text">
    <!-- <tsbhTimeLineEditor class="tsbhStudioEditorDefault" :studioData="videoData" /> -->
    <!-- <div class="qtSelectTabel">
      <qtSelectTabel :tableHeadObj="tableHeadObj" :desserts="desserts" :selectList="selectList" @nodeCheckObj="nodeCheckObj" @handleTr="handleTr" :tableChooseList="tableChooseList" @contextmenu="contextmenu" :countryOptions="countryOptions" :options="options" :countryValue="countryValue" :pxValue="pxValue" :chooseText="chooseText" @treeData="treeData"/>
    </div> -->
    <div class="qtIntelligentPlot">
      <qtDevIntelligentPlot />
    </div>
    <div class="qtByPlotModel">
      <qtByPlotModel />
    </div>
    <!-- <qtToolTabs class="qtToolTabs"/> -->
  </div>
</template>

<script>
import videoData from './videoData'
import {treeData} from './treeData'
// import {getDataSet} from '../../plugins/js/qtSituationBroadcast'

export default {
  data () {
    return {
      videoData,
      treeData:treeData,
      startTime: 1676458713752,
      endTime: 1676631513752,
      customList: [
        { title: '退出', callback: this.testCallback },
        { title: '退出退出', callback: this.testCallback },
      ],
      eventList: [
        { title: '示例1', startTime: 1676501913752, endTime: 1676511933752, color: 'red' },
        { title: '示例2', startTime: 1676523513752, endTime: 1676533533752, color: 'blue' },
        { title: '示例3', startTime: 1676545113752, endTime: 1676555133752, color: 'pink' },
        { title: '示例4', startTime: 1676566713752, endTime: 1676576733752, color: 'yellow' },
      ],
      treeRightMenu: { top: 100, left: 100, index: [], listIndex: 0 },
      treeRightMenuList: [
        [
          { name: '显示等级设定'},
          { name: '一级'},
          { name: '二级'},
          { name: '三级'},
          { name: '四级'},
          { type: 'Dashline' },
          { name: '样式' },
          { name: '重命名' },
          { type: 'Dashline' },
          { name: '删除' },
        ],
        [
          { name: '显示等级设定'},
          { name: '一级'},
          { name: '二级'},
          { name: '三级'},
          { name: '四级'},
          { type: 'Dashline' },
          { name: '移入子系统 >' , children: [
            {
              name: '子系统1',
            },
            {
              name: '子系统2',
            },
            {
              name: '子系统3',
            },
            {
              name: '子系统4',
            },
          ]},
          { type: 'Dashline' },
          { name: '查看数据' },
          { name: '关联数据' },
        ],
      ],
      isShowTreeRightMenu:false,
      checkIdList:[],
      isMoreChoose:false,
      activeChooseList:[],
      activeChooseObjList:[],
      tableHeadObj: {
        id: "表头",
        isCheck: false,
        // tableHeadList: ["序号", "设施名称", "国家/地区", "显示等级"],
        tableHeadList: [
          {
            text: "序号",
            code: "index",
          },
          {
            text: "设施名称",
            code: "name",
          },
          {
            text: "国家/地区",
            code: "country",
          },
          {
            text: "显示等级",
            code: "displayLevel",
          },
        ],
      },
      desserts:[
    {
        "id": "2454461796916920385",
        "name": "雷达(TRS 2215型雷达)",
        "displayLevel": 3,
        "country": 2,
        "plot": null,
        "plotStyle": null,
        "featureField": [
            {
                "fieldName": "ID",
                "fieldType": "int4",
                "fieldAlias": "#DBID"
            },
            {
                "fieldName": "Name",
                "fieldType": "text",
                "fieldAlias": "名称"
            },
            {
                "fieldName": "Comments",
                "fieldType": "text",
                "fieldAlias": "注释"
            },
            {
                "fieldName": "Type",
                "fieldType": "text",
                "fieldAlias": "类型"
            },
            {
                "fieldName": "Category",
                "fieldType": "text",
                "fieldAlias": "类别"
            },
            {
                "fieldName": "ParentDirId",
                "fieldType": "text",
                "fieldAlias": "所属分类"
            },
            {
                "fieldName": "OperatorCountry",
                "fieldType": "text",
                "fieldAlias": "所属国"
            },
            {
                "fieldName": "OperatorService",
                "fieldType": "text",
                "fieldAlias": "所属军种"
            },
            {
                "fieldName": "YearCommissioned",
                "fieldType": "int",
                "fieldAlias": "服役年"
            },
            {
                "fieldName": "YearDecommissioned",
                "fieldType": "int",
                "fieldAlias": "退役年"
            },
            {
                "fieldName": "Area",
                "fieldType": "int",
                "fieldAlias": "面积(平方米)"
            },
            {
                "fieldName": "Length",
                "fieldType": "int",
                "fieldAlias": "长度(米)"
            },
            {
                "fieldName": "Width",
                "fieldType": "int",
                "fieldAlias": "宽度(米)"
            },
            {
                "fieldName": "Crew",
                "fieldType": "int",
                "fieldAlias": "人数"
            },
            {
                "fieldName": "ArmorGeneral",
                "fieldType": "text",
                "fieldAlias": "装甲类型"
            },
            {
                "fieldName": "DamagePoints",
                "fieldType": "int",
                "fieldAlias": "损伤点"
            },
            {
                "fieldName": "MastHeight",
                "fieldType": "int",
                "fieldAlias": "桅杆高度（米）"
            },
            {
                "fieldName": "MissileDefense",
                "fieldType": "int",
                "fieldAlias": "防御该设施所需导弹数量（枚）"
            },
            {
                "fieldName": "OODADetectionCycle",
                "fieldType": "int",
                "fieldAlias": "OODA探测时间（秒）"
            },
            {
                "fieldName": "OODATargetingCycle",
                "fieldType": "int",
                "fieldAlias": "OODA瞄准时间（秒）"
            },
            {
                "fieldName": "OODAEvasiveCycle",
                "fieldType": "int",
                "fieldAlias": "OODA规避时间（秒）"
            },
            {
                "fieldName": "MountsAreAimpoints",
                "fieldType": "boolean",
                "fieldAlias": "武器系统是否有目标值"
            },
            {
                "fieldName": "Radius",
                "fieldType": "int",
                "fieldAlias": "兵力散布半径（米）"
            },
            {
                "fieldName": "Hypothetical",
                "fieldType": "boolean",
                "fieldAlias": "是否假设的"
            },
            {
                "fieldName": "Cost",
                "fieldType": "double",
                "fieldAlias": "造价(百万，￥)"
            },
            {
                "fieldName": "IconType",
                "fieldType": "text",
                "fieldAlias": "军标编号"
            },
            {
                "fieldName": "Model3D",
                "fieldType": "text",
                "fieldAlias": "三维模型"
            },
            {
                "fieldName": "Description",
                "fieldType": "text",
                "fieldAlias": "简介"
            },
            {
                "fieldName": "MobileCategory",
                "fieldType": "text",
                "fieldAlias": "子分类"
            }
        ],
        "describe": null,
        "feature": {
            "ID": 575,
            "Name": "雷达(TRS 2215型雷达)",
            "Comments": "2x",
            "Category": 3001,
            "MobileCategory": "",
            "OperatorCountry": 2096,
            "OperatorService": 2001,
            "YearCommissioned": 1982,
            "YearDecommissioned": 0,
            "Area": 144,
            "Length": 12,
            "Width": 12,
            "Crew": 0,
            "ArmorGeneral": 1001,
            "DamagePoints": 1,
            "MastHeight": 30,
            "MissileDefense": 2,
            "OODADetectionCycle": 15,
            "OODATargetingCycle": 0,
            "OODAEvasiveCycle": 2,
            "MountsAreAimpoints": 0,
            "Radius": 0,
            "Hypothetical": 0,
            "Cost": 0,
            "Model3D": "",
            "Description": "",
            "IconType": "101840001",
            "Type": 5004,
            "ParentDirId": 76,
            "CommonIconType": "110550001",
            "entry_id": 2454461796916920300
        }
    },
    {
        "id": "2454461796916920495",
        "name": "雷达 (ASR-9 GCA型机场监视雷达)",
        "displayLevel": 1,
        "country": 2,
        "plot": null,
        "plotStyle": null,
        "featureField": [
            {
                "fieldName": "ID",
                "fieldType": "int4",
                "fieldAlias": "#DBID"
            },
            {
                "fieldName": "Name",
                "fieldType": "text",
                "fieldAlias": "名称"
            },
            {
                "fieldName": "Comments",
                "fieldType": "text",
                "fieldAlias": "注释"
            },
            {
                "fieldName": "Type",
                "fieldType": "text",
                "fieldAlias": "类型"
            },
            {
                "fieldName": "Category",
                "fieldType": "text",
                "fieldAlias": "类别"
            },
            {
                "fieldName": "ParentDirId",
                "fieldType": "text",
                "fieldAlias": "所属分类"
            },
            {
                "fieldName": "OperatorCountry",
                "fieldType": "text",
                "fieldAlias": "所属国"
            },
            {
                "fieldName": "OperatorService",
                "fieldType": "text",
                "fieldAlias": "所属军种"
            },
            {
                "fieldName": "YearCommissioned",
                "fieldType": "int",
                "fieldAlias": "服役年"
            },
            {
                "fieldName": "YearDecommissioned",
                "fieldType": "int",
                "fieldAlias": "退役年"
            },
            {
                "fieldName": "Area",
                "fieldType": "int",
                "fieldAlias": "面积(平方米)"
            },
            {
                "fieldName": "Length",
                "fieldType": "int",
                "fieldAlias": "长度(米)"
            },
            {
                "fieldName": "Width",
                "fieldType": "int",
                "fieldAlias": "宽度(米)"
            },
            {
                "fieldName": "Crew",
                "fieldType": "int",
                "fieldAlias": "人数"
            },
            {
                "fieldName": "ArmorGeneral",
                "fieldType": "text",
                "fieldAlias": "装甲类型"
            },
            {
                "fieldName": "DamagePoints",
                "fieldType": "int",
                "fieldAlias": "损伤点"
            },
            {
                "fieldName": "MastHeight",
                "fieldType": "int",
                "fieldAlias": "桅杆高度（米）"
            },
            {
                "fieldName": "MissileDefense",
                "fieldType": "int",
                "fieldAlias": "防御该设施所需导弹数量（枚）"
            },
            {
                "fieldName": "OODADetectionCycle",
                "fieldType": "int",
                "fieldAlias": "OODA探测时间（秒）"
            },
            {
                "fieldName": "OODATargetingCycle",
                "fieldType": "int",
                "fieldAlias": "OODA瞄准时间（秒）"
            },
            {
                "fieldName": "OODAEvasiveCycle",
                "fieldType": "int",
                "fieldAlias": "OODA规避时间（秒）"
            },
            {
                "fieldName": "MountsAreAimpoints",
                "fieldType": "boolean",
                "fieldAlias": "武器系统是否有目标值"
            },
            {
                "fieldName": "Radius",
                "fieldType": "int",
                "fieldAlias": "兵力散布半径（米）"
            },
            {
                "fieldName": "Hypothetical",
                "fieldType": "boolean",
                "fieldAlias": "是否假设的"
            },
            {
                "fieldName": "Cost",
                "fieldType": "double",
                "fieldAlias": "造价(百万，￥)"
            },
            {
                "fieldName": "IconType",
                "fieldType": "text",
                "fieldAlias": "军标编号"
            },
            {
                "fieldName": "Model3D",
                "fieldType": "text",
                "fieldAlias": "三维模型"
            },
            {
                "fieldName": "Description",
                "fieldType": "text",
                "fieldAlias": "简介"
            },
            {
                "fieldName": "MobileCategory",
                "fieldType": "text",
                "fieldAlias": "子分类"
            }
        ],
        "describe": null,
        "feature": {
            "ID": 1017,
            "Name": "雷达 (ASR-9 GCA型机场监视雷达)",
            "Comments": "1x, Tunis-Carthage",
            "Category": 3001,
            "MobileCategory": "",
            "OperatorCountry": 2096,
            "OperatorService": 2001,
            "YearCommissioned": 1996,
            "YearDecommissioned": 0,
            "Area": 144,
            "Length": 12,
            "Width": 12,
            "Crew": 0,
            "ArmorGeneral": 1001,
            "DamagePoints": 1,
            "MastHeight": 10,
            "MissileDefense": 2,
            "OODADetectionCycle": 15,
            "OODATargetingCycle": 0,
            "OODAEvasiveCycle": 2,
            "MountsAreAimpoints": 0,
            "Radius": 0,
            "Hypothetical": 0,
            "Cost": 0,
            "Model3D": "",
            "Description": "",
            "IconType": "101840001",
            "Type": 5004,
            "ParentDirId": 76,
            "CommonIconType": "110550001",
            "entry_id": 2454461796916920300
        }
    },
    {
        "id": "2454461796916920513",
        "name": "雷达 (“方结”火控雷达)",
        "displayLevel": 1,
        "country": 3,
        "plot": null,
        "plotStyle": null,
        "featureField": [
            {
                "fieldName": "ID",
                "fieldType": "int4",
                "fieldAlias": "#DBID"
            },
            {
                "fieldName": "Name",
                "fieldType": "text",
                "fieldAlias": "名称"
            },
            {
                "fieldName": "Comments",
                "fieldType": "text",
                "fieldAlias": "注释"
            },
            {
                "fieldName": "Type",
                "fieldType": "text",
                "fieldAlias": "类型"
            },
            {
                "fieldName": "Category",
                "fieldType": "text",
                "fieldAlias": "类别"
            },
            {
                "fieldName": "ParentDirId",
                "fieldType": "text",
                "fieldAlias": "所属分类"
            },
            {
                "fieldName": "OperatorCountry",
                "fieldType": "text",
                "fieldAlias": "所属国"
            },
            {
                "fieldName": "OperatorService",
                "fieldType": "text",
                "fieldAlias": "所属军种"
            },
            {
                "fieldName": "YearCommissioned",
                "fieldType": "int",
                "fieldAlias": "服役年"
            },
            {
                "fieldName": "YearDecommissioned",
                "fieldType": "int",
                "fieldAlias": "退役年"
            },
            {
                "fieldName": "Area",
                "fieldType": "int",
                "fieldAlias": "面积(平方米)"
            },
            {
                "fieldName": "Length",
                "fieldType": "int",
                "fieldAlias": "长度(米)"
            },
            {
                "fieldName": "Width",
                "fieldType": "int",
                "fieldAlias": "宽度(米)"
            },
            {
                "fieldName": "Crew",
                "fieldType": "int",
                "fieldAlias": "人数"
            },
            {
                "fieldName": "ArmorGeneral",
                "fieldType": "text",
                "fieldAlias": "装甲类型"
            },
            {
                "fieldName": "DamagePoints",
                "fieldType": "int",
                "fieldAlias": "损伤点"
            },
            {
                "fieldName": "MastHeight",
                "fieldType": "int",
                "fieldAlias": "桅杆高度（米）"
            },
            {
                "fieldName": "MissileDefense",
                "fieldType": "int",
                "fieldAlias": "防御该设施所需导弹数量（枚）"
            },
            {
                "fieldName": "OODADetectionCycle",
                "fieldType": "int",
                "fieldAlias": "OODA探测时间（秒）"
            },
            {
                "fieldName": "OODATargetingCycle",
                "fieldType": "int",
                "fieldAlias": "OODA瞄准时间（秒）"
            },
            {
                "fieldName": "OODAEvasiveCycle",
                "fieldType": "int",
                "fieldAlias": "OODA规避时间（秒）"
            },
            {
                "fieldName": "MountsAreAimpoints",
                "fieldType": "boolean",
                "fieldAlias": "武器系统是否有目标值"
            },
            {
                "fieldName": "Radius",
                "fieldType": "int",
                "fieldAlias": "兵力散布半径（米）"
            },
            {
                "fieldName": "Hypothetical",
                "fieldType": "boolean",
                "fieldAlias": "是否假设的"
            },
            {
                "fieldName": "Cost",
                "fieldType": "double",
                "fieldAlias": "造价(百万，￥)"
            },
            {
                "fieldName": "IconType",
                "fieldType": "text",
                "fieldAlias": "军标编号"
            },
            {
                "fieldName": "Model3D",
                "fieldType": "text",
                "fieldAlias": "三维模型"
            },
            {
                "fieldName": "Description",
                "fieldType": "text",
                "fieldAlias": "简介"
            },
            {
                "fieldName": "MobileCategory",
                "fieldType": "text",
                "fieldAlias": "子分类"
            }
        ],
        "describe": null,
        "feature": {
            "ID": 1116,
            "Name": "雷达 (“方结”火控雷达)",
            "Comments": "SSC-3",
            "Category": 3001,
            "MobileCategory": "None",
            "OperatorCountry": 2053,
            "OperatorService": 2002,
            "YearCommissioned": 1987,
            "YearDecommissioned": 0,
            "Area": 144,
            "Length": 12,
            "Width": 12,
            "Crew": 0,
            "ArmorGeneral": 1001,
            "DamagePoints": 1,
            "MastHeight": 30,
            "MissileDefense": 2,
            "OODADetectionCycle": 15,
            "OODATargetingCycle": 0,
            "OODAEvasiveCycle": 2,
            "MountsAreAimpoints": 0,
            "Radius": 0,
            "Hypothetical": 0,
            "Cost": 0,
            "Model3D": "",
            "Description": null,
            "IconType": "101840001",
            "Type": 5004,
            "ParentDirId": 76,
            "CommonIconType": "110550001",
            "entry_id": 2454461796916920300
        }
    },
    {
        "id": "2454461796916920563",
        "name": "P-19型监视/目标获取雷达",
        "displayLevel": 1,
        "country": 3,
        "plot": null,
        "plotStyle": null,
        "featureField": [
            {
                "fieldName": "ID",
                "fieldType": "int4",
                "fieldAlias": "#DBID"
            },
            {
                "fieldName": "Name",
                "fieldType": "text",
                "fieldAlias": "名称"
            },
            {
                "fieldName": "Comments",
                "fieldType": "text",
                "fieldAlias": "注释"
            },
            {
                "fieldName": "Type",
                "fieldType": "text",
                "fieldAlias": "类型"
            },
            {
                "fieldName": "Category",
                "fieldType": "text",
                "fieldAlias": "类别"
            },
            {
                "fieldName": "ParentDirId",
                "fieldType": "text",
                "fieldAlias": "所属分类"
            },
            {
                "fieldName": "OperatorCountry",
                "fieldType": "text",
                "fieldAlias": "所属国"
            },
            {
                "fieldName": "OperatorService",
                "fieldType": "text",
                "fieldAlias": "所属军种"
            },
            {
                "fieldName": "YearCommissioned",
                "fieldType": "int",
                "fieldAlias": "服役年"
            },
            {
                "fieldName": "YearDecommissioned",
                "fieldType": "int",
                "fieldAlias": "退役年"
            },
            {
                "fieldName": "Area",
                "fieldType": "int",
                "fieldAlias": "面积(平方米)"
            },
            {
                "fieldName": "Length",
                "fieldType": "int",
                "fieldAlias": "长度(米)"
            },
            {
                "fieldName": "Width",
                "fieldType": "int",
                "fieldAlias": "宽度(米)"
            },
            {
                "fieldName": "Crew",
                "fieldType": "int",
                "fieldAlias": "人数"
            },
            {
                "fieldName": "ArmorGeneral",
                "fieldType": "text",
                "fieldAlias": "装甲类型"
            },
            {
                "fieldName": "DamagePoints",
                "fieldType": "int",
                "fieldAlias": "损伤点"
            },
            {
                "fieldName": "MastHeight",
                "fieldType": "int",
                "fieldAlias": "桅杆高度（米）"
            },
            {
                "fieldName": "MissileDefense",
                "fieldType": "int",
                "fieldAlias": "防御该设施所需导弹数量（枚）"
            },
            {
                "fieldName": "OODADetectionCycle",
                "fieldType": "int",
                "fieldAlias": "OODA探测时间（秒）"
            },
            {
                "fieldName": "OODATargetingCycle",
                "fieldType": "int",
                "fieldAlias": "OODA瞄准时间（秒）"
            },
            {
                "fieldName": "OODAEvasiveCycle",
                "fieldType": "int",
                "fieldAlias": "OODA规避时间（秒）"
            },
            {
                "fieldName": "MountsAreAimpoints",
                "fieldType": "boolean",
                "fieldAlias": "武器系统是否有目标值"
            },
            {
                "fieldName": "Radius",
                "fieldType": "int",
                "fieldAlias": "兵力散布半径（米）"
            },
            {
                "fieldName": "Hypothetical",
                "fieldType": "boolean",
                "fieldAlias": "是否假设的"
            },
            {
                "fieldName": "Cost",
                "fieldType": "double",
                "fieldAlias": "造价(百万，￥)"
            },
            {
                "fieldName": "IconType",
                "fieldType": "text",
                "fieldAlias": "军标编号"
            },
            {
                "fieldName": "Model3D",
                "fieldType": "text",
                "fieldAlias": "三维模型"
            },
            {
                "fieldName": "Description",
                "fieldType": "text",
                "fieldAlias": "简介"
            },
            {
                "fieldName": "MobileCategory",
                "fieldType": "text",
                "fieldAlias": "子分类"
            }
        ],
        "describe": null,
        "feature": {
            "ID": 1304,
            "Name": "P-19型监视/目标获取雷达",
            "Comments": "-",
            "Category": 3001,
            "MobileCategory": "",
            "OperatorCountry": 2053,
            "OperatorService": 2001,
            "YearCommissioned": 0,
            "YearDecommissioned": 0,
            "Area": 144,
            "Length": 12,
            "Width": 12,
            "Crew": 0,
            "ArmorGeneral": 1001,
            "DamagePoints": 1,
            "MastHeight": 0,
            "MissileDefense": 3,
            "OODADetectionCycle": 15,
            "OODATargetingCycle": 0,
            "OODAEvasiveCycle": 2,
            "MountsAreAimpoints": 0,
            "Radius": 0,
            "Hypothetical": 0,
            "Cost": 0,
            "Model3D": "",
            "Description": "概述：P-19雷达（北约名称：FLAT FACE B）是一种在“C”频段工作的移动式2-D预警雷达。\n\n详情：FLAT FACE B是移动预警雷达。 P-19可能在三个预先设定的频率之间转换，以避免有源干扰，并可能采用多普勒滤波来区分箔条的返回。它也包含一个IFF。与P-19相关的武器系统包括SA-2导弹，SA-3 GOA，SA-6 GAINFUL和SA-8 GEKO，以及SA-60 57毫米AAA炮。\n\n产品规格：\n\n频率：825-890兆赫（C波段）\n功率输出：\nPRF：\n距离分辨率：2.5公里/ 2度方位角\n运行时间：长达3.3分钟\n设置时间：长达20分钟\n\n检测范围（2.5平方米RCS，塔高14米，检测几率为50％）\n100米海拔：32公里\n1000米海拔：80公里\n4000米高尔夫球场：140公里\n\n\n注：IOC 1974. P-19系统安装在两辆车上：天线安装在一辆卡车上，电子设备安装在另一辆卡车上。据报道该系统易维护，可靠性高，对抗性高，低海拔检测特性好。由于其低功率孔径等级，这种雷达系列对于低可观测的飞机和无人机并不被认为是非常有效的。\n\n\n\n资料来源：简氏雷达和电子战系统，“P-15 / P-19系列预警雷达”，2004年10月22日; W“雷达基础”。 Grundlagen Der Radartechnik。 2015年3月8日访问; “P-19雷达”。维基百科，自由的百科全书。 2015年3月8日访问http://en.wikipedia.org/wiki/P-19_radar; “P-19MA / P-190U | www.litak-tak.eu”首页| Www.litak-tak.eu。访问2015年3月8日。http://www.litak-tak.eu/en/products/radars/p-19ma-p-190u/; http://www.radartutorial.eu/19.kartei/karte910.en.html。 http://www.radartutorial.eu/19.kartei/karte908.en.html; “P-15平坦的脸”。 GlobalSecurity.org - 可靠的安全信息。访问2015年3月8日。http://www.globalsecurity.org/military/world/russia/flat-face.htm; http://pvo.guns.ru/rtv/p15.htm; “俄罗斯/解放军低频监视雷达系统（计数低可观测技术雷达）”。澳大利亚航空。访问2015年3月8日。http://www.ausairpower.net/APA-Rus-Low-Band-Radars.html#mozTocId6430; Deftech全球有限公司 - P-19和P-18雷达现代化。 （不详）。取自http://www.deftech-ltd.com/defence-products/air-defence/radars/p-19-and-p-18-radar-modernization; 19R - 雷达P - 雷达 -  -  。 （不详）。取自http://www.kbradar.by/text/pages-view-116.html\n\n\n",
            "IconType": "101840001",
            "Type": 5004,
            "ParentDirId": 76,
            "CommonIconType": "110550001",
            "entry_id": 2454461796916920300
        }
    },
    {
        "id": "2454461796916920568",
        "name": "雷达 (“方结”[Rangout]雷达)",
        "displayLevel": 3,
        "country": 1,
        "plot": null,
        "plotStyle": null,
        "featureField": [
            {
                "fieldName": "ID",
                "fieldType": "int4",
                "fieldAlias": "#DBID"
            },
            {
                "fieldName": "Name",
                "fieldType": "text",
                "fieldAlias": "名称"
            },
            {
                "fieldName": "Comments",
                "fieldType": "text",
                "fieldAlias": "注释"
            },
            {
                "fieldName": "Type",
                "fieldType": "text",
                "fieldAlias": "类型"
            },
            {
                "fieldName": "Category",
                "fieldType": "text",
                "fieldAlias": "类别"
            },
            {
                "fieldName": "ParentDirId",
                "fieldType": "text",
                "fieldAlias": "所属分类"
            },
            {
                "fieldName": "OperatorCountry",
                "fieldType": "text",
                "fieldAlias": "所属国"
            },
            {
                "fieldName": "OperatorService",
                "fieldType": "text",
                "fieldAlias": "所属军种"
            },
            {
                "fieldName": "YearCommissioned",
                "fieldType": "int",
                "fieldAlias": "服役年"
            },
            {
                "fieldName": "YearDecommissioned",
                "fieldType": "int",
                "fieldAlias": "退役年"
            },
            {
                "fieldName": "Area",
                "fieldType": "int",
                "fieldAlias": "面积(平方米)"
            },
            {
                "fieldName": "Length",
                "fieldType": "int",
                "fieldAlias": "长度(米)"
            },
            {
                "fieldName": "Width",
                "fieldType": "int",
                "fieldAlias": "宽度(米)"
            },
            {
                "fieldName": "Crew",
                "fieldType": "int",
                "fieldAlias": "人数"
            },
            {
                "fieldName": "ArmorGeneral",
                "fieldType": "text",
                "fieldAlias": "装甲类型"
            },
            {
                "fieldName": "DamagePoints",
                "fieldType": "int",
                "fieldAlias": "损伤点"
            },
            {
                "fieldName": "MastHeight",
                "fieldType": "int",
                "fieldAlias": "桅杆高度（米）"
            },
            {
                "fieldName": "MissileDefense",
                "fieldType": "int",
                "fieldAlias": "防御该设施所需导弹数量（枚）"
            },
            {
                "fieldName": "OODADetectionCycle",
                "fieldType": "int",
                "fieldAlias": "OODA探测时间（秒）"
            },
            {
                "fieldName": "OODATargetingCycle",
                "fieldType": "int",
                "fieldAlias": "OODA瞄准时间（秒）"
            },
            {
                "fieldName": "OODAEvasiveCycle",
                "fieldType": "int",
                "fieldAlias": "OODA规避时间（秒）"
            },
            {
                "fieldName": "MountsAreAimpoints",
                "fieldType": "boolean",
                "fieldAlias": "武器系统是否有目标值"
            },
            {
                "fieldName": "Radius",
                "fieldType": "int",
                "fieldAlias": "兵力散布半径（米）"
            },
            {
                "fieldName": "Hypothetical",
                "fieldType": "boolean",
                "fieldAlias": "是否假设的"
            },
            {
                "fieldName": "Cost",
                "fieldType": "double",
                "fieldAlias": "造价(百万，￥)"
            },
            {
                "fieldName": "IconType",
                "fieldType": "text",
                "fieldAlias": "军标编号"
            },
            {
                "fieldName": "Model3D",
                "fieldType": "text",
                "fieldAlias": "三维模型"
            },
            {
                "fieldName": "Description",
                "fieldType": "text",
                "fieldAlias": "简介"
            },
            {
                "fieldName": "MobileCategory",
                "fieldType": "text",
                "fieldAlias": "子分类"
            }
        ],
        "describe": null,
        "feature": {
            "ID": 1348,
            "Name": "雷达 (“方结”[Rangout]雷达)",
            "Comments": "SSC-3",
            "Category": 3001,
            "MobileCategory": "",
            "OperatorCountry": 2003,
            "OperatorService": 2002,
            "YearCommissioned": 1988,
            "YearDecommissioned": 0,
            "Area": 144,
            "Length": 12,
            "Width": 12,
            "Crew": 0,
            "ArmorGeneral": 1001,
            "DamagePoints": 1,
            "MastHeight": 30,
            "MissileDefense": 2,
            "OODADetectionCycle": 15,
            "OODATargetingCycle": 0,
            "OODAEvasiveCycle": 2,
            "MountsAreAimpoints": 0,
            "Radius": 0,
            "Hypothetical": 0,
            "Cost": 0,
            "Model3D": "",
            "Description": "",
            "IconType": "101840001",
            "Type": 5004,
            "ParentDirId": 76,
            "CommonIconType": "110550001",
            "entry_id": 2454461796916920300
        }
    },
    {
        "id": "2454461796916920655",
        "name": "雷达 (“高国王” A [P-14])",
        "displayLevel": 3,
        "country": 3,
        "plot": null,
        "plotStyle": null,
        "featureField": [
            {
                "fieldName": "ID",
                "fieldType": "int4",
                "fieldAlias": "#DBID"
            },
            {
                "fieldName": "Name",
                "fieldType": "text",
                "fieldAlias": "名称"
            },
            {
                "fieldName": "Comments",
                "fieldType": "text",
                "fieldAlias": "注释"
            },
            {
                "fieldName": "Type",
                "fieldType": "text",
                "fieldAlias": "类型"
            },
            {
                "fieldName": "Category",
                "fieldType": "text",
                "fieldAlias": "类别"
            },
            {
                "fieldName": "ParentDirId",
                "fieldType": "text",
                "fieldAlias": "所属分类"
            },
            {
                "fieldName": "OperatorCountry",
                "fieldType": "text",
                "fieldAlias": "所属国"
            },
            {
                "fieldName": "OperatorService",
                "fieldType": "text",
                "fieldAlias": "所属军种"
            },
            {
                "fieldName": "YearCommissioned",
                "fieldType": "int",
                "fieldAlias": "服役年"
            },
            {
                "fieldName": "YearDecommissioned",
                "fieldType": "int",
                "fieldAlias": "退役年"
            },
            {
                "fieldName": "Area",
                "fieldType": "int",
                "fieldAlias": "面积(平方米)"
            },
            {
                "fieldName": "Length",
                "fieldType": "int",
                "fieldAlias": "长度(米)"
            },
            {
                "fieldName": "Width",
                "fieldType": "int",
                "fieldAlias": "宽度(米)"
            },
            {
                "fieldName": "Crew",
                "fieldType": "int",
                "fieldAlias": "人数"
            },
            {
                "fieldName": "ArmorGeneral",
                "fieldType": "text",
                "fieldAlias": "装甲类型"
            },
            {
                "fieldName": "DamagePoints",
                "fieldType": "int",
                "fieldAlias": "损伤点"
            },
            {
                "fieldName": "MastHeight",
                "fieldType": "int",
                "fieldAlias": "桅杆高度（米）"
            },
            {
                "fieldName": "MissileDefense",
                "fieldType": "int",
                "fieldAlias": "防御该设施所需导弹数量（枚）"
            },
            {
                "fieldName": "OODADetectionCycle",
                "fieldType": "int",
                "fieldAlias": "OODA探测时间（秒）"
            },
            {
                "fieldName": "OODATargetingCycle",
                "fieldType": "int",
                "fieldAlias": "OODA瞄准时间（秒）"
            },
            {
                "fieldName": "OODAEvasiveCycle",
                "fieldType": "int",
                "fieldAlias": "OODA规避时间（秒）"
            },
            {
                "fieldName": "MountsAreAimpoints",
                "fieldType": "boolean",
                "fieldAlias": "武器系统是否有目标值"
            },
            {
                "fieldName": "Radius",
                "fieldType": "int",
                "fieldAlias": "兵力散布半径（米）"
            },
            {
                "fieldName": "Hypothetical",
                "fieldType": "boolean",
                "fieldAlias": "是否假设的"
            },
            {
                "fieldName": "Cost",
                "fieldType": "double",
                "fieldAlias": "造价(百万，￥)"
            },
            {
                "fieldName": "IconType",
                "fieldType": "text",
                "fieldAlias": "军标编号"
            },
            {
                "fieldName": "Model3D",
                "fieldType": "text",
                "fieldAlias": "三维模型"
            },
            {
                "fieldName": "Description",
                "fieldType": "text",
                "fieldAlias": "简介"
            },
            {
                "fieldName": "MobileCategory",
                "fieldType": "text",
                "fieldAlias": "子分类"
            }
        ],
        "describe": null,
        "feature": {
            "ID": 1875,
            "Name": "雷达 (“高国王” A [P-14])",
            "Comments": "-",
            "Category": 3001,
            "MobileCategory": "",
            "OperatorCountry": 2053,
            "OperatorService": 2001,
            "YearCommissioned": 0,
            "YearDecommissioned": 0,
            "Area": 144,
            "Length": 12,
            "Width": 12,
            "Crew": 0,
            "ArmorGeneral": 1001,
            "DamagePoints": 1,
            "MastHeight": 10,
            "MissileDefense": 2,
            "OODADetectionCycle": 15,
            "OODATargetingCycle": 0,
            "OODAEvasiveCycle": 2,
            "MountsAreAimpoints": 0,
            "Radius": 0,
            "Hypothetical": 0,
            "Cost": 0,
            "Model3D": "",
            "Description": "",
            "IconType": "101840001",
            "Type": 5004,
            "ParentDirId": 76,
            "CommonIconType": "110550001",
            "entry_id": 2454461796916921000
        }
    },
    {
        "id": "2454461796916920656",
        "name": "雷达 (“背网” [P-80])",
        "displayLevel": 1,
        "country": 3,
        "plot": null,
        "plotStyle": null,
        "featureField": [
            {
                "fieldName": "ID",
                "fieldType": "int4",
                "fieldAlias": "#DBID"
            },
            {
                "fieldName": "Name",
                "fieldType": "text",
                "fieldAlias": "名称"
            },
            {
                "fieldName": "Comments",
                "fieldType": "text",
                "fieldAlias": "注释"
            },
            {
                "fieldName": "Type",
                "fieldType": "text",
                "fieldAlias": "类型"
            },
            {
                "fieldName": "Category",
                "fieldType": "text",
                "fieldAlias": "类别"
            },
            {
                "fieldName": "ParentDirId",
                "fieldType": "text",
                "fieldAlias": "所属分类"
            },
            {
                "fieldName": "OperatorCountry",
                "fieldType": "text",
                "fieldAlias": "所属国"
            },
            {
                "fieldName": "OperatorService",
                "fieldType": "text",
                "fieldAlias": "所属军种"
            },
            {
                "fieldName": "YearCommissioned",
                "fieldType": "int",
                "fieldAlias": "服役年"
            },
            {
                "fieldName": "YearDecommissioned",
                "fieldType": "int",
                "fieldAlias": "退役年"
            },
            {
                "fieldName": "Area",
                "fieldType": "int",
                "fieldAlias": "面积(平方米)"
            },
            {
                "fieldName": "Length",
                "fieldType": "int",
                "fieldAlias": "长度(米)"
            },
            {
                "fieldName": "Width",
                "fieldType": "int",
                "fieldAlias": "宽度(米)"
            },
            {
                "fieldName": "Crew",
                "fieldType": "int",
                "fieldAlias": "人数"
            },
            {
                "fieldName": "ArmorGeneral",
                "fieldType": "text",
                "fieldAlias": "装甲类型"
            },
            {
                "fieldName": "DamagePoints",
                "fieldType": "int",
                "fieldAlias": "损伤点"
            },
            {
                "fieldName": "MastHeight",
                "fieldType": "int",
                "fieldAlias": "桅杆高度（米）"
            },
            {
                "fieldName": "MissileDefense",
                "fieldType": "int",
                "fieldAlias": "防御该设施所需导弹数量（枚）"
            },
            {
                "fieldName": "OODADetectionCycle",
                "fieldType": "int",
                "fieldAlias": "OODA探测时间（秒）"
            },
            {
                "fieldName": "OODATargetingCycle",
                "fieldType": "int",
                "fieldAlias": "OODA瞄准时间（秒）"
            },
            {
                "fieldName": "OODAEvasiveCycle",
                "fieldType": "int",
                "fieldAlias": "OODA规避时间（秒）"
            },
            {
                "fieldName": "MountsAreAimpoints",
                "fieldType": "boolean",
                "fieldAlias": "武器系统是否有目标值"
            },
            {
                "fieldName": "Radius",
                "fieldType": "int",
                "fieldAlias": "兵力散布半径（米）"
            },
            {
                "fieldName": "Hypothetical",
                "fieldType": "boolean",
                "fieldAlias": "是否假设的"
            },
            {
                "fieldName": "Cost",
                "fieldType": "double",
                "fieldAlias": "造价(百万，￥)"
            },
            {
                "fieldName": "IconType",
                "fieldType": "text",
                "fieldAlias": "军标编号"
            },
            {
                "fieldName": "Model3D",
                "fieldType": "text",
                "fieldAlias": "三维模型"
            },
            {
                "fieldName": "Description",
                "fieldType": "text",
                "fieldAlias": "简介"
            },
            {
                "fieldName": "MobileCategory",
                "fieldType": "text",
                "fieldAlias": "子分类"
            }
        ],
        "describe": null,
        "feature": {
            "ID": 1876,
            "Name": "雷达 (“背网” [P-80])",
            "Comments": "-",
            "Category": 3001,
            "MobileCategory": "",
            "OperatorCountry": 2053,
            "OperatorService": 2001,
            "YearCommissioned": 0,
            "YearDecommissioned": 0,
            "Area": 144,
            "Length": 12,
            "Width": 12,
            "Crew": 0,
            "ArmorGeneral": 1001,
            "DamagePoints": 1,
            "MastHeight": 30,
            "MissileDefense": 2,
            "OODADetectionCycle": 15,
            "OODATargetingCycle": 0,
            "OODAEvasiveCycle": 2,
            "MountsAreAimpoints": 0,
            "Radius": 0,
            "Hypothetical": 0,
            "Cost": 0,
            "Model3D": "",
            "Description": "",
            "IconType": "101840001",
            "Type": 5004,
            "ParentDirId": 76,
            "CommonIconType": "110550001",
            "entry_id": 2454461796916921000
        }
    },
    {
        "id": "2454461796916920750",
        "name": "雷达 (MYS-M1E型对海搜索雷达)",
        "displayLevel": 1,
        "country": 1,
        "plot": null,
        "plotStyle": null,
        "featureField": [
            {
                "fieldName": "ID",
                "fieldType": "int4",
                "fieldAlias": "#DBID"
            },
            {
                "fieldName": "Name",
                "fieldType": "text",
                "fieldAlias": "名称"
            },
            {
                "fieldName": "Comments",
                "fieldType": "text",
                "fieldAlias": "注释"
            },
            {
                "fieldName": "Type",
                "fieldType": "text",
                "fieldAlias": "类型"
            },
            {
                "fieldName": "Category",
                "fieldType": "text",
                "fieldAlias": "类别"
            },
            {
                "fieldName": "ParentDirId",
                "fieldType": "text",
                "fieldAlias": "所属分类"
            },
            {
                "fieldName": "OperatorCountry",
                "fieldType": "text",
                "fieldAlias": "所属国"
            },
            {
                "fieldName": "OperatorService",
                "fieldType": "text",
                "fieldAlias": "所属军种"
            },
            {
                "fieldName": "YearCommissioned",
                "fieldType": "int",
                "fieldAlias": "服役年"
            },
            {
                "fieldName": "YearDecommissioned",
                "fieldType": "int",
                "fieldAlias": "退役年"
            },
            {
                "fieldName": "Area",
                "fieldType": "int",
                "fieldAlias": "面积(平方米)"
            },
            {
                "fieldName": "Length",
                "fieldType": "int",
                "fieldAlias": "长度(米)"
            },
            {
                "fieldName": "Width",
                "fieldType": "int",
                "fieldAlias": "宽度(米)"
            },
            {
                "fieldName": "Crew",
                "fieldType": "int",
                "fieldAlias": "人数"
            },
            {
                "fieldName": "ArmorGeneral",
                "fieldType": "text",
                "fieldAlias": "装甲类型"
            },
            {
                "fieldName": "DamagePoints",
                "fieldType": "int",
                "fieldAlias": "损伤点"
            },
            {
                "fieldName": "MastHeight",
                "fieldType": "int",
                "fieldAlias": "桅杆高度（米）"
            },
            {
                "fieldName": "MissileDefense",
                "fieldType": "int",
                "fieldAlias": "防御该设施所需导弹数量（枚）"
            },
            {
                "fieldName": "OODADetectionCycle",
                "fieldType": "int",
                "fieldAlias": "OODA探测时间（秒）"
            },
            {
                "fieldName": "OODATargetingCycle",
                "fieldType": "int",
                "fieldAlias": "OODA瞄准时间（秒）"
            },
            {
                "fieldName": "OODAEvasiveCycle",
                "fieldType": "int",
                "fieldAlias": "OODA规避时间（秒）"
            },
            {
                "fieldName": "MountsAreAimpoints",
                "fieldType": "boolean",
                "fieldAlias": "武器系统是否有目标值"
            },
            {
                "fieldName": "Radius",
                "fieldType": "int",
                "fieldAlias": "兵力散布半径（米）"
            },
            {
                "fieldName": "Hypothetical",
                "fieldType": "boolean",
                "fieldAlias": "是否假设的"
            },
            {
                "fieldName": "Cost",
                "fieldType": "double",
                "fieldAlias": "造价(百万，￥)"
            },
            {
                "fieldName": "IconType",
                "fieldType": "text",
                "fieldAlias": "军标编号"
            },
            {
                "fieldName": "Model3D",
                "fieldType": "text",
                "fieldAlias": "三维模型"
            },
            {
                "fieldName": "Description",
                "fieldType": "text",
                "fieldAlias": "简介"
            },
            {
                "fieldName": "MobileCategory",
                "fieldType": "text",
                "fieldAlias": "子分类"
            }
        ],
        "describe": null,
        "feature": {
            "ID": 3064,
            "Name": "雷达 (MYS-M1E型对海搜索雷达)",
            "Comments": "-",
            "Category": 3001,
            "MobileCategory": "",
            "OperatorCountry": 2003,
            "OperatorService": 2002,
            "YearCommissioned": 0,
            "YearDecommissioned": 2010,
            "Area": 144,
            "Length": 12,
            "Width": 12,
            "Crew": 0,
            "ArmorGeneral": 1001,
            "DamagePoints": 1,
            "MastHeight": 30,
            "MissileDefense": 2,
            "OODADetectionCycle": 15,
            "OODATargetingCycle": 0,
            "OODAEvasiveCycle": 2,
            "MountsAreAimpoints": 0,
            "Radius": 0,
            "Hypothetical": 0,
            "Cost": 0,
            "Model3D": "",
            "Description": "",
            "IconType": "101840001",
            "Type": 5004,
            "ParentDirId": 76,
            "CommonIconType": "110550001",
            "entry_id": 2454461796916921000
        }
    },
    {
        "id": "2454461796916920755",
        "name": "雷达 (“雪堆”搜索雷达[9S18M1])",
        "displayLevel": 1,
        "country": 1,
        "plot": null,
        "plotStyle": null,
        "featureField": [
            {
                "fieldName": "ID",
                "fieldType": "int4",
                "fieldAlias": "#DBID"
            },
            {
                "fieldName": "Name",
                "fieldType": "text",
                "fieldAlias": "名称"
            },
            {
                "fieldName": "Comments",
                "fieldType": "text",
                "fieldAlias": "注释"
            },
            {
                "fieldName": "Type",
                "fieldType": "text",
                "fieldAlias": "类型"
            },
            {
                "fieldName": "Category",
                "fieldType": "text",
                "fieldAlias": "类别"
            },
            {
                "fieldName": "ParentDirId",
                "fieldType": "text",
                "fieldAlias": "所属分类"
            },
            {
                "fieldName": "OperatorCountry",
                "fieldType": "text",
                "fieldAlias": "所属国"
            },
            {
                "fieldName": "OperatorService",
                "fieldType": "text",
                "fieldAlias": "所属军种"
            },
            {
                "fieldName": "YearCommissioned",
                "fieldType": "int",
                "fieldAlias": "服役年"
            },
            {
                "fieldName": "YearDecommissioned",
                "fieldType": "int",
                "fieldAlias": "退役年"
            },
            {
                "fieldName": "Area",
                "fieldType": "int",
                "fieldAlias": "面积(平方米)"
            },
            {
                "fieldName": "Length",
                "fieldType": "int",
                "fieldAlias": "长度(米)"
            },
            {
                "fieldName": "Width",
                "fieldType": "int",
                "fieldAlias": "宽度(米)"
            },
            {
                "fieldName": "Crew",
                "fieldType": "int",
                "fieldAlias": "人数"
            },
            {
                "fieldName": "ArmorGeneral",
                "fieldType": "text",
                "fieldAlias": "装甲类型"
            },
            {
                "fieldName": "DamagePoints",
                "fieldType": "int",
                "fieldAlias": "损伤点"
            },
            {
                "fieldName": "MastHeight",
                "fieldType": "int",
                "fieldAlias": "桅杆高度（米）"
            },
            {
                "fieldName": "MissileDefense",
                "fieldType": "int",
                "fieldAlias": "防御该设施所需导弹数量（枚）"
            },
            {
                "fieldName": "OODADetectionCycle",
                "fieldType": "int",
                "fieldAlias": "OODA探测时间（秒）"
            },
            {
                "fieldName": "OODATargetingCycle",
                "fieldType": "int",
                "fieldAlias": "OODA瞄准时间（秒）"
            },
            {
                "fieldName": "OODAEvasiveCycle",
                "fieldType": "int",
                "fieldAlias": "OODA规避时间（秒）"
            },
            {
                "fieldName": "MountsAreAimpoints",
                "fieldType": "boolean",
                "fieldAlias": "武器系统是否有目标值"
            },
            {
                "fieldName": "Radius",
                "fieldType": "int",
                "fieldAlias": "兵力散布半径（米）"
            },
            {
                "fieldName": "Hypothetical",
                "fieldType": "boolean",
                "fieldAlias": "是否假设的"
            },
            {
                "fieldName": "Cost",
                "fieldType": "double",
                "fieldAlias": "造价(百万，￥)"
            },
            {
                "fieldName": "IconType",
                "fieldType": "text",
                "fieldAlias": "军标编号"
            },
            {
                "fieldName": "Model3D",
                "fieldType": "text",
                "fieldAlias": "三维模型"
            },
            {
                "fieldName": "Description",
                "fieldType": "text",
                "fieldAlias": "简介"
            },
            {
                "fieldName": "MobileCategory",
                "fieldType": "text",
                "fieldAlias": "子分类"
            }
        ],
        "describe": null,
        "feature": {
            "ID": 3139,
            "Name": "雷达 (“雪堆”搜索雷达[9S18M1])",
            "Comments": "SA-17",
            "Category": 3001,
            "MobileCategory": "None",
            "OperatorCountry": 2003,
            "OperatorService": 2003,
            "YearCommissioned": 2015,
            "YearDecommissioned": 0,
            "Area": 144,
            "Length": 12,
            "Width": 12,
            "Crew": 0,
            "ArmorGeneral": 1001,
            "DamagePoints": 1,
            "MastHeight": 30,
            "MissileDefense": 2,
            "OODADetectionCycle": 15,
            "OODATargetingCycle": 0,
            "OODAEvasiveCycle": 2,
            "MountsAreAimpoints": 0,
            "Radius": 0,
            "Hypothetical": 0,
            "Cost": 0,
            "Model3D": "",
            "Description": "",
            "IconType": "101840001",
            "Type": 5004,
            "ParentDirId": 76,
            "CommonIconType": "110550001",
            "entry_id": 2454461796916921000
        }
    },
    {
        "id": "2454461796916920564",
        "name": "雷达(“平面A”雷达[P-15])",
        "displayLevel": 1,
        "country": 1,
        "plot": null,
        "plotStyle": null,
        "featureField": [
            {
                "fieldName": "ID",
                "fieldType": "int4",
                "fieldAlias": "#DBID"
            },
            {
                "fieldName": "Name",
                "fieldType": "text",
                "fieldAlias": "名称"
            },
            {
                "fieldName": "Comments",
                "fieldType": "text",
                "fieldAlias": "注释"
            },
            {
                "fieldName": "Type",
                "fieldType": "text",
                "fieldAlias": "类型"
            },
            {
                "fieldName": "Category",
                "fieldType": "text",
                "fieldAlias": "类别"
            },
            {
                "fieldName": "ParentDirId",
                "fieldType": "text",
                "fieldAlias": "所属分类"
            },
            {
                "fieldName": "OperatorCountry",
                "fieldType": "text",
                "fieldAlias": "所属国"
            },
            {
                "fieldName": "OperatorService",
                "fieldType": "text",
                "fieldAlias": "所属军种"
            },
            {
                "fieldName": "YearCommissioned",
                "fieldType": "int",
                "fieldAlias": "服役年"
            },
            {
                "fieldName": "YearDecommissioned",
                "fieldType": "int",
                "fieldAlias": "退役年"
            },
            {
                "fieldName": "Area",
                "fieldType": "int",
                "fieldAlias": "面积(平方米)"
            },
            {
                "fieldName": "Length",
                "fieldType": "int",
                "fieldAlias": "长度(米)"
            },
            {
                "fieldName": "Width",
                "fieldType": "int",
                "fieldAlias": "宽度(米)"
            },
            {
                "fieldName": "Crew",
                "fieldType": "int",
                "fieldAlias": "人数"
            },
            {
                "fieldName": "ArmorGeneral",
                "fieldType": "text",
                "fieldAlias": "装甲类型"
            },
            {
                "fieldName": "DamagePoints",
                "fieldType": "int",
                "fieldAlias": "损伤点"
            },
            {
                "fieldName": "MastHeight",
                "fieldType": "int",
                "fieldAlias": "桅杆高度（米）"
            },
            {
                "fieldName": "MissileDefense",
                "fieldType": "int",
                "fieldAlias": "防御该设施所需导弹数量（枚）"
            },
            {
                "fieldName": "OODADetectionCycle",
                "fieldType": "int",
                "fieldAlias": "OODA探测时间（秒）"
            },
            {
                "fieldName": "OODATargetingCycle",
                "fieldType": "int",
                "fieldAlias": "OODA瞄准时间（秒）"
            },
            {
                "fieldName": "OODAEvasiveCycle",
                "fieldType": "int",
                "fieldAlias": "OODA规避时间（秒）"
            },
            {
                "fieldName": "MountsAreAimpoints",
                "fieldType": "boolean",
                "fieldAlias": "武器系统是否有目标值"
            },
            {
                "fieldName": "Radius",
                "fieldType": "int",
                "fieldAlias": "兵力散布半径（米）"
            },
            {
                "fieldName": "Hypothetical",
                "fieldType": "boolean",
                "fieldAlias": "是否假设的"
            },
            {
                "fieldName": "Cost",
                "fieldType": "double",
                "fieldAlias": "造价(百万，￥)"
            },
            {
                "fieldName": "IconType",
                "fieldType": "text",
                "fieldAlias": "军标编号"
            },
            {
                "fieldName": "Model3D",
                "fieldType": "text",
                "fieldAlias": "三维模型"
            },
            {
                "fieldName": "Description",
                "fieldType": "text",
                "fieldAlias": "简介"
            },
            {
                "fieldName": "MobileCategory",
                "fieldType": "text",
                "fieldAlias": "子分类"
            }
        ],
        "describe": null,
        "feature": {
            "ID": 1319,
            "Name": "雷达(“平面A”雷达[P-15])",
            "Comments": "SA-3",
            "Category": 3001,
            "MobileCategory": "",
            "OperatorCountry": 2003,
            "OperatorService": 2001,
            "YearCommissioned": 0,
            "YearDecommissioned": 0,
            "Area": 144,
            "Length": 12,
            "Width": 12,
            "Crew": 0,
            "ArmorGeneral": 1001,
            "DamagePoints": 1,
            "MastHeight": 0,
            "MissileDefense": 3,
            "OODADetectionCycle": 15,
            "OODATargetingCycle": 0,
            "OODAEvasiveCycle": 2,
            "MountsAreAimpoints": 0,
            "Radius": 0,
            "Hypothetical": 0,
            "Cost": 0,
            "Model3D": "",
            "Description": "",
            "IconType": "101840001",
            "Type": 5004,
            "ParentDirId": 76,
            "CommonIconType": "110550001",
            "entry_id": 2454461796916920300
        }
    }
],
      selectList: [
        {
          text:'自定数据项',
          value:0
        },
        {
          text:'所属面积',
          value:'protein'
        },
        {
          text:'简要描述',
          value:'calories'
        }
      ],
      tableChooseList:[],
      tableChooseObjList:[],
      countryOptions:[],
      options: [
        {
          value: "country",
          label: "国家",
        },
        {
          value: "name",
          label: "名称",
        },
        {
          value: "displayLevel",
          label: "显示等级",
        },
        {
          value: "zdy",
          label: "自定数据项",
        },
      ],
      countryValue: "",
      pxValue: "country",
      chooseText: "",
    }
  },
  mounted () {
    document.addEventListener('keydown',(event) => {
      if(event.ctrlKey){
        this.isMoreChoose = true
      }
    })
    document.addEventListener('keyup',(event) => {
      if(!event.ctrlKey){
        this.isMoreChoose = false
      }
    })
  },
  methods: {
    timeChange (time) {
    },
    testCallback () {
      console.log('退出')
    },
    nodeObj(val){
      console.log(val,'val');
      if(val.children){
        val.children.forEach(i => {
          i.isCheck = val.isCheck
          if(i.children){
            i.children.forEach(j => {
              j.isCheck = val.isCheck
            })
          }
        })
      }else{
        this.treeData.forEach(item => {
          if(item.children){
            let check = true
            item.children.forEach(j => {
              if(j.children){
                let checked = true 
                j.children.forEach(i => {
                  if(i.isCheck === false){
                    checked = false
                  }
                })
                j.isCheck = checked
              }
              if(j.isCheck === false){
                check = false
              }
            })
            item.isCheck = check
          }
        })
      }
      this.changeOpen(val)
    },
    changeOpen(val){
      console.log(val,'dianji');
      if(this.isMoreChoose){
      }else{
        this.activeChooseList = []
      }
      this.treeData.forEach(item => {
        if(item.id === val.id){
          item.open = !item.open
          this.activeChooseList.push(item.id)
          if(item.children){
            item.children.forEach(i => {
              i.open = !i.open
              this.activeChooseList.push(i.id)
              if(i.children){
                i.children.forEach(j => {
                  this.activeChooseList.push(j.id)
                })
              }
            })
          }
        }else{
          if(item.children){
            item.children.forEach(j => {
              if(j.id === val.id){
                j.open = !j.open
                this.activeChooseList.push(j.id)
                if(j.children){
                  j.children.forEach(k => {
                    this.activeChooseList.push(k.id)
                  })
                }
              }else{
                if(j.children){
                  j.children.forEach(k => {
                    if(k.id === val.id){
                      k.open = !k.open
                      this.activeChooseList.push(k.id)
                    }
                  })
                }
              }
            })
          }
        }
      })
      this.activeChooseList = [...new Set(this.activeChooseList)]
      console.log(this.activeChooseList,'this.activeChooseList');
    },
    closeMenu () {
      this.isShowTreeRightMenu = false
    },
    openMenu () {
      this.isShowTreeRightMenu = true 
    },
    contextmenu(val){
      console.log(val,'val');
      this.treeRightMenu.listIndex = val.listIndex
      this.treeRightMenu.item = val.item
      this.treeRightMenu.index = val.index
      this.treeRightMenu.top = val.e.clientY
      this.treeRightMenu.left = val.e.clientX
      this.$refs.treeRightMenuHideInput.focus();
      this.activeChooseObjList = []
      this.treeData.forEach(j => {
        if(j.children){
          if(j.id === val.item.id){
            j.children.forEach(i => {
              this.activeChooseObjList.push(i)
            })
          }else{
            j.children.forEach(i => {
              if(this.activeChooseList.indexOf(i.id) !== -1){
                this.activeChooseObjList.push(i)
              }else if(i.id === val.item.id){
                this.activeChooseObjList.push(i)
              }
            })
          }
        }else{
          if(this.activeChooseList.indexOf(j.id) !== -1){
            this.activeChooseObjList.push(j)
          }else if(j.id === val.item.id){
            this.activeChooseObjList.push(j)
          }
        }
      })
      console.log(this.activeChooseObjList,'this.activeChooseObjList');
      this.tableChooseObjList = []
      this.desserts.forEach(k => {
        if(this.tableChooseList.indexOf(k.id) !== -1){
          this.tableChooseObjList.push(k)
        }else if(k.id === val.item.id){
          this.tableChooseObjList.push(k)
        }
      })
      console.log(this.tableChooseObjList,'this.tableChooseObjList');
    },
    treeRightMenuItemClick(item){
      console.log(item,'item');
      if(this.treeRightMenu.listIndex === 0){
        switch (item.name) {
          case '一级':
            this.checkIdList = ['水域_id','1','2']
          break;
          case '二级':
            this.checkIdList = []
          break;
          case '三级':
            // this.activeChooseObjList.forEach(j => {
              
            // })
            this.treeData[0].children.push(
                {
                  "id": this.treeData[0].id + "-1",
                  "name": "新增",
                  "layers": "vec_marinas_area,vec_cn_river_line_bu,vec_row_water_polygon,vec_row_river_line,vec_water_areas_layer,vec_waterway_other_intermittent,vec_waterway_other,vec_water_way_name,vec_waterway/label/dock,vec_changjianghuanghe_label,vec_water area/label/glacier,vec_row_water_label",
                  "children": null,
                  "isLayer": 1,
                  "open": true,
                  "level":"一级",
                  "isCheck":false
              }
            )
          break;
          case '删除':
            
          break;
        }
      }else if(this.treeRightMenu.listIndex === 1){
        switch (item.name) {
          case '一级':
            this.tableChooseList = [1,2]
          break;
          case '二级':
            this.tableChooseList = []
          break;
        }
      }
    },
    nodeCheckObj(val){
      console.log(val,'val');
      if(val.id !== this.tableHeadObj.id){
        let changeAllCheck = true
        this.desserts.forEach(item => {
          if(item.isCheck === false){
            changeAllCheck = false
          }
        })
        this.tableHeadObj.isCheck = changeAllCheck
      }else{
        this.desserts.forEach(item => {
          item.isCheck = val.isCheck
        })
      }
    },
    handleTr(val){
      if(this.isMoreChoose){
      }else{
        this.tableChooseList = []
      }
      if(val.id === this.tableHeadObj.id){
      }else{
        this.tableChooseList.push(val.id)
      }
      console.log(this.tableChooseList,'this.tableChooseList');
    }
  }
}
</script>

<style lang="scss" scoped>
.tspage {
  width: 100%;
  height: 100%;
  background-color: #ccc;
  overflow: hidden;
  .tspageTimeLine {
    width: 1600px;
  }
  .tsbhStudioEditorDefault {
    width: 1700px;
    height: 383px;
    position: fixed;
    bottom: 0;
    left: 100px;
  }
  .tsbhStudioEditorHeight {
    width: 754px;
    height: 100%;
    position: fixed;
    left: 200px;
    top: 0;
  }
  .tsbhStudioEditorHeightWidth {
    width: 1206px;
    height: 100%;
    position: fixed;
    left: 200px;
    top: 0;
  }
  .qtTable{
    width: 600px;
    height: 900px;
    position: fixed;
    left: 500px;
    top: 50px;
    padding: 10px;
    overflow: hidden;
  }
  .qtTree{
    width: 400px;
    height: 600px;
    // position: fixed;
    // left: 200px;
    // top: 0;
    margin-left: 50px;
    margin-top: 50px;
    border: 1px solid black;
    background-color: #fff;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 10px 20px 10px 0;
  }
  .treeRightMenu {
    position: fixed;
    background: #fff;
    border: solid 1px #7f7f7f;
    padding: 10px;
    z-index: 11;
    display: flex;
    flex-direction: column;
    grid-gap: 10px;
    .treeRightMenuRow {
      display: flex;
      cursor: pointer;
      user-select: none;
      &:hover {
        background: #ffe699;
      }
      .treeRightMenuRightPop{
        position: absolute;
        right: -98px;
        margin-top: -10px;
        width: 75px;
        background: #fff;
        border: solid 1px #7f7f7f;
        padding: 10px;
        .treeRightMenuRightPopLi{
          width: 100%;
          height: 25px;
          line-height: 25px;
          text-align: center;
          &:hover{
            background: #ffe699;
          }
        }
      }
    }
    .treeRightMenuRowDashline {
      height: 1px;
      border-bottom: 1px solid #d9d9d9;
    }
    
  }
  .treeRightMenuHideInput {
    position: fixed;
    width: 0px;
    height: 0px;
    overflow: hidden;
    max-width: 0px;
    max-height: 0px;
    border: 0;
    left: -100%;
    top: -100%;
  }
  .qtSelectTabel{
    position: fixed;
    right: 100px;
    top: 50px;
    width: 800px;
    height: 1000px;
    background-color: #fff;
  }
  .qtIntelligentPlot{
    position: fixed;
    right: 1000px;
    top: 50px;
    width: 300px;
    height: 1000px;
  }
  .qtByPlotModel{
    position: fixed;
    right: 500px;
    top: 50px;
    width: 300px;
    height: 1000px;
    padding: 20px;
  }
  .qtToolTabs{
    position: fixed;
    right: 6px;
    top: 10px;
  }
}
</style>