import tsbhLabelAttribute from './tsbhLabelAttribute/index.vue'//标号属性面板
import tsbhTextInput from './tsbhTextInput/index.vue'//文字输入框
import tsbhSelect from './tsbhSelect/index.vue'//下拉选择器
import tsbhButtonAllow from './tsbhButtonAllow/index.vue'//按钮中的箭头
import tsbhStyleContainer from './tsbhStyleContainer/index.vue'//样式面板
import tsbhCheckbox from './tsbhCheckbox/index.vue'//复选框
import tsbhNumberInput from './tsbhNumberInput/index.vue'//数字输入框
import tsbhSlider from './tsbhSlider/index.vue'//百分比滑块选择器
import tsbhRadio from './tsbhRadio/index.vue'//百分比滑块选择器
import tsbhColorBox from './tsbhColorBox/index.vue'//颜色选择方块
import tsbhItalicsSwitch from './tsbhItalicsSwitch/index.vue'//斜体开关
import tsbhBoldSwitch from './tsbhBoldSwitch/index.vue'//粗体开关
import tsbhColorEditPopup from './tsbhColorEditPopup'//颜色编辑弹框
import tsbhColorPicker from './tsbhColorPicker'//颜色选择器
import tsbhEditGradientPopup from './tsbhEditGradientPopup'
import tsbhPerformanceParameter from './tsbhPerformanceParameter/index.vue'//性能参数面板
import tsbhWeaponryListPopup from './tsbhWeaponryListPopup/index.vue'//武器装备列表弹窗
import tsbhUploadInput from './tsbhUploadInput'//上传文件输入框
import tsbhTextArea from './tsbhTextArea'//文本域
import tsbhUnderlineSwitch from './tsbhUnderlineSwitch'//文字下划线开关
import tsbhLabelTable from './tsbhLabelTable'//标注表格可操作
import tsbhMatchingLabelEditPopup from './tsbhMatchingLabelEditPopup'//搭配标号编辑弹框
import tsbhTree from './tsbhTree'//树组件
import tsbhPlotLibrary from './tsbhPlotLibrary/index.vue'//标绘库
import tsbhPlot from './tsbhPlot'//态势标绘图弹框
import tsbhPlotManage from './tsbhPlotManage'//标绘图管理组件
import tsbhLabelManagement from './tsbhLabelManagement/index.vue'//标号管理弹窗
import tsbhLayerListAttribute from './tsbhLayerListAttribute'//图层组属性
import tsbhTextPopup from './tsbhTextPopup/index.vue'   //文本弹窗
import tsbhSavePlot from './tsbhSavePlot/index.vue'   //临时标绘弹窗
import tsbhTimeLine from './tsbhTimeLine/index.vue'   //临时标绘弹窗
import tsbhStudioEditor from './tsbhStudioEditor/index.vue'   //演播编辑
import tsbhTimeInput from './tsbhTimeInput'
// import timeLineEditor from './timelineEditor/index.vue'

import qtTabs from '@pd/common/qtTabs'
import qtTextInput from './qtTextInput/index.vue'
import qtTextInput1 from './qtTextInput1/index.vue'//用于态势标绘面板
import qtNumberInput from './qtNumberInput'
import qtTimeInput from './qtTimeInput'
import qtTreeSelect from './qtTreeSelect'
import qtTreeLazySelect from './qtTreeLazySelect'//下拉选择树(懒加载)
import qtSelect from './qtSelect'
import qtSelectInput from './qtSelectInput'
import qtSelectImg from './qtSelectImg'
import qtColorBox from './qtbhColorBox'
import qtButtonAllow from './qtButtonAllow/index.vue'//新按钮中的箭头
import qtPlotControlMenu from './qtPlotControlMenu/index.vue'//新态势标绘图弹框控制按钮菜单
import qtTreeFrame from './qtTreeFrame'//带框的树组件
import qtAdvancedToolset from './qtAdvancedToolset/index.vue'//高级工具集
import qtAdvancedToolControlMenu from './qtAdvancedToolControlMenu/index.vue'//高级工具集控制按钮菜单
import qtAdvancedToolOption from './qtAdvancedToolOption/index.vue'//高级工具集控制按钮选项区
import qtCheckBox from './qtCheckBox/index.vue'//复选框
import qtThreeStatueCheckBox from './qtCheckThreeStatus/index.vue'//多状态复选框
import qtRadio from './qtRadio/index.vue'//单选框
import qtActionPlanEditor from './qtActionPlanEditor'//行动方案编辑
import qtMapManage from './qtMapManage'//地图管理
import qtTimeLine from './qtTimeLine/index.vue'   //临时标绘弹窗
import qtPlotTabs from './qtMenuIconTabs'
import qtMapStyle from './qtMapStyle/index.vue';//地图管理
import qtMapAdmin from '@pd/setting/qtMapAdmin/index.vue';//新的地图管理
import qtColorOption from './qtColorOption/index.vue';//颜色配置
import qtNumberManagement from './qtNumberManagement/index.vue';//标号管理
import qtBattleGround from './qtBattleGround/index.vue';//战场环境
import qtBorderDialog from './qtBorderDialog/index.vue';//弹窗样式
import qtSubtitle from './qtSubtitle'//字幕
import qtScenarioSituationBroadcastPlanManagement from './qtScenarioSituationBroadcastPlanManagement'//场景联播计划管理
import qtSituationBroadcast from './qtSituationBroadcast'//态势演播
import qtSituationBroadcastPlan from './qtSituationBroadcastPlan'//态势演播
import qtSitumitionPlanBroadcastControl from './qtSitumitionPlanBroadcastControl'//态势演播计划全屏控制
import qtScenarioPlanManagement from './qtScenarioPlanManagement'//场景/计划管理
import qtScenarioManagement from './qtScenarioManagement'//场景管理
import qtPlotMapManagement from './qtPlotMapManagement'//标绘图管理
import qtPlotMapTxScenior from './qtPlotMapTxScenior'//体系图管理
import qtPlotMapZzData from './qtPlotMapZzData'//数据图管理
import qtLabelManage from './qtLabelManager/index.vue';//标号管理
import qtQuickPage from './qtQuickPage/index.vue';
import qtStyleSqlManager from './qtStyleSqlManager';//样式库管理
import iconGrid from './qtLabelManager/iconGrid.vue';//图片列表组件
import qtModelManager from './qtModelManager';//模型管理组件
import qtArrayInput from './qtArrayInput'
import qtToolTabs from './qtToolTabs'
import qtBarWrapper from './qtToolTabs/components/plotTool.vue'
import qtModelSelect from './qtModelSelect'

import qtPlotControlMenuToolbar from './qtPlotControlMenuToolbar' //工具栏
import qtOverburden from './qtOverburden' //遮罩层
import qtPlotLibraryPopup from './qtPlotLibraryPopup' //标号库弹窗
import qtLocation from './qtLocation' //地图定位弹窗
import qtBufferPopup from './qtBufferPopup' //地图定位弹窗
import qtFishbone from './qtFishbone' //鱼骨图
import qtPlotAttriubtePlotStylePlotConfig from './qtPlotAttriubte/plotStyle'//面板配置专用，应用层禁用
import qtStyleLibraryManger from './qtStyleLibraryManger'
import qtDialogWrapper from '@pd/common/qtDialogWrapper'
import qtAbilityMenu from './qtAbilityMenu'//能力菜单
import tsbhTimeLineEditor from './tsbhTimeLineEditor'
import qtTimeListEdit from './qtTimeListEdit'
import qtPlotSelect from './qtPlotSelect'
import qtContextMenu from './qtContextMenu'//右键菜单
import qtTable from './qtTable'
import qtImageAttribute from './qtImageAttribute'//图片地址编辑框
import qtTable2 from './qtTable2'//列表2
import qtTable3 from './qtTable3'//表格3
import qtPagination from './qtPagination' //分页
import qtFormPopup from './qtFormPopup'
import qtPlotListPopup from './qtPlotListPopup'
import qtSwPlotListPop from './qtSwPlotListPop'
import qtSwjPlotListPop from './qtSwjPlotListPop'
import qtZbptCopyList from './qtZbptCopyList'

import qtZzsjHierarchicalStyle from './qtZzsjHierarchicalStyle'//层级样式
import qtZzsjDeployment from './qtZzsjDeployment' //兵力部署
import qtZzsjEquipmentDetail from './qtZzsjEquipmentDetail/index.vue'//装备平台-数据
import qtZzsjEquipmentData from './qtZzsjEquipmentDetail/qtZzsjEquipmentData.vue' //战场设施数据管理-设施数据信息
import qtZzsjEquipmentDataEdit from './qtZzsjEquipmentDetail/qtZzsjEquipmentDataEdit.vue' //战场设施数据管理-设施数据信息
import qtZzsjBattlefieldFacilitiesDetail from './qtZzsjBattlefieldFacilitiesDetail/index.vue' //战场设施数据管理
import qtZzsjDefaultInfoEdit from './qtZzsjBattlefieldFacilitiesDetail/qtZzsjDefaultInfoEdit.vue' //战场设施数据管理-基础数据编辑
import qtZzsjInfoEdit from './qtZzsjBattlefieldFacilitiesDetail/qtZzsjInfoEdit' //战场设施数据管理-数据集编辑
import qtZzsjFacilityDataInformation from './qtZzsjBattlefieldFacilitiesDetail/qtZzsjFacilityDataInformation.vue' //战场设施数据管理-设施数据信息
import qtZzsjFacilityRelatedData from './qtZzsjBattlefieldFacilitiesDetail/qtZzsjFacilityRelatedData.vue' //战场设施数据管理-设施关联数据
import qtNewTreeSelect from './qtNewTreeSelect'

import qtSelectTabel from './qtSelectTabel/index.vue'//体系管理
import qtTxcjSystemsManagementDetail from './qtTxcjSystemsManagementDetail/index.vue'//体系管理-详情
import qtTxcjSystemData from './qtTxcjSystemsManagementDetail/qtTxcjSystemData.vue'//体系管理-详情-体系数据

import qtPublicPopup from './qtPublicPopup/index.vue'// 系统公共弹窗
import qtLevelManagement from './qtMapLevelManagement/index.vue'// 地图层级管理
// 新版颜色编辑器
import qtColorEdit from './qtColorEdit/index.vue'//新版颜色编辑器
import qtQuickGetStart from './qtQuickGetStart/index.vue'//快速入门提示
import qtEventWall from './qtEventWall'//事件专题
import qtFlexScrollContainer from './qtFlexScrollContainer'
import qtTextArea from './qtTextArea'
import qtModelAttriubte from './qtModelAttriubte/index.vue'
import qtModelAttriubteModelStyleModelConfig from './qtModelAttriubte/modelStyle.vue'
import qtGraphEditor from './qtGraphEditor/index.vue'  // 曲线编辑器
import qtMapToolBar from '@pd/popupbox/qtMapToolBar'
import qtMapChange from '@pd/popupbox/qtMapToolBar/qtMapChange.vue' //地图切换组件
import qtSceneManagement from '@pd/setting/qtSceneManagements' // 场景管理
import qtSceneManagements from '@pd/setting/qtSceneManagements/index.vue'//新场景管理
import qtApplicationManagement from './qtApplicationManagement/index.vue' // 应用管理
import qtSeniorManagement from './qtSeniorManagement/index.vue'//高级管理
import qtRichTextEditor from '@pd/popupbox/qtRichTextEditor'
import qtPlotAttriubte from '../pluginDirectory/popupbox/qtPlotAttriubte'
import qtMonitorWarn from '@pd/monitor/qtMonitorWarn/index.vue' //监视预警

import qtTree from '@pd/common/qtTree'
import qtPrint from '@pd/animation/qtPrint' //打印
import qtSeniorPlot from '@pd/drawing/qtSeniorPlot' //高级标绘
import qtScenarioSituationBroadcastPlan from '@pd/animation/qtScenarioSituationBroadcastPlan'//场景联播
import qtApplyAdmin from '@pd/setting/qtApplyAdmin/index';//应用管理
import qtPlotManage from '@pd/scene/qtPlotManage'//标绘图管理
import qtPlotLibrary from '@pd/drawing/qtPlotLibrary'//标绘库
import qtRichTextAttribute from '@pd/popupbox/qtRichTextAttribute'//富文本编辑框
import qtZzsjBattlefieldEnvironment from '@pd/combatData/qtZzsjBattlefieldEnvironment'//战场环境
import qtNewBattlefieldEnvironment from '@pd/combatData/qtNewBattlefieldEnvironment'//新的战场环境
import qtZzsjBattlefieldFacilities from '@pd/combatData/qtZzsjBattlefieldFacilities' //战场设施
import qtZzsjEquipment from '@pd/combatData/qtZzsjEquipment' //装备平台
import qtZzsjStyleEdit from '@pd/combatData/qtZzsjBattlefieldEnvironment/qtZzsjStyleEdit.vue'//样式编辑面板
import qtTxcjSystemsManagement from '@pd/sysTheme/qtTxcjSystemsManagement/index.vue'//体系管理
import qtIntelligentPlot from '@pd/drawing/qtIntelligentPlot'//智能标绘
import qtDevIntelligentPlot from '@pd/drawing/qtIntelligentPlot/qtDevIndex.vue'//智能标绘dev
import qtByPlotModel from '@pd/drawing/qtByPlotModel'//北约军标
import qtRegionalThemes from '@pd/sysTheme/qtRegionalThemes'//区域专题
import qtEventThemes from '@pd/sysTheme/qtEventThemes'//事件专题
import qtPlotT3dEditor from '@pd/popupbox/qtPlotT3dEditor'
import qtMonitor from '@pd/monitor/qtMonitor'
import qtMonitorInfo from '@pd/monitor/qtMonitorInfo'
import qtPlotAnimationEditPlay from '@pd/animation/qtPlotAnimationEditPlay'
import qtReplay from '@pd/animation/qtReplay'
import qtSituationReplay from '@pd/animation/qtReplay/situationReplay.vue'

import qtSystemOption from '@pd/setting/qtSystemOption/index.vue' //系统选项
import qtAggregation from '@pd/setting/qtAggregation/index.vue' //聚合解聚
import qtCluster from '@pd/setting/qtCluster'
import qtStatisticalChartThemes from '@pd/sysTheme/qtStatisticalChartThemes'//统计图表
import qtScreenChart from '@pd/sysTheme/qtStatisticalChartThemes/components/qtScreenChart.vue'//统计图表

import qtMenuTabs from '@pd/common/qtMenuTabs'
//三维模拟
import qtGeneralScenario from '@pd/setting/qtThreeDimensionalSimulation/qtGeneralScenario.vue' //通用场景
import qtTwinningScenario from '@pd/setting/qtThreeDimensionalSimulation/qtTwinningScenario.vue' //孪生场景
//switch开关
import qtSwitch from '@pd/common/qtSwitch/index.vue' 
//立场中的多项下拉
import qtSeniorSearchSelect from "@pd/common/qtSeniorSearchSelect/qtSeniorSearchSelect.vue";
import qtWarData from '@pd/combatData/qtWarData/index.vue'
import qtDragTree from '@pd/common/qtDragTree/index.vue'
import qtPlotAttriubteOld from './qtPlotAttriubte'
import qtSideMenuWrapper from '@pd/common/qtSideMenuWrapper/index.vue'
import qtSvgIcon from '@pd/common/qtSvgIcon/index.vue'
import qtEventTopic from '@pd/sysTheme/qtEventTopic/index.vue'
import qtEventTopicPanels from '@pd/sysTheme/qtEventTopicPanels/index.vue'
import qtMonitoringSituation from '@pd/monitor/qtMonitoringSituation/index.vue'
import qtStatelliteTarget from '@pd/monitor/qtStatelliteTarget/index.vue'
import qtSceneBroadcasting from '@pd/animation/qtSceneBroadcasting'//场景联播(新)

//沙河卫星组件
//import qtStatelliteSH from '@pd/monitor/qtStatelliteSH/index.vue'
import qtStatelliteSH from '@pd/monitor/qtStatelliteSH/statelliteTree.vue'

// 存储组件列表
const components = [
    qtMonitor,
    qtMonitorInfo,
    tsbhLabelAttribute,
    tsbhTextInput,
    tsbhSelect,
    tsbhButtonAllow,
    tsbhStyleContainer,
    tsbhCheckbox,
    tsbhNumberInput,
    tsbhSlider,
    tsbhRadio,
    tsbhColorBox,
    tsbhItalicsSwitch,
    tsbhBoldSwitch,
    tsbhColorEditPopup,
    tsbhColorPicker,
    tsbhEditGradientPopup,
    tsbhPerformanceParameter,
    tsbhWeaponryListPopup,
    tsbhUploadInput,
    tsbhTextArea,
    tsbhUnderlineSwitch,
    tsbhLabelTable,
    tsbhMatchingLabelEditPopup,
    tsbhTree,
    tsbhPlotLibrary,
    tsbhPlot,
    tsbhPlotManage,
    tsbhLabelManagement,
    tsbhLayerListAttribute,
    tsbhTextPopup,
    tsbhSavePlot,
    tsbhTimeLine,
    tsbhStudioEditor,
    // timeLineEditor,
    tsbhTimeInput,
    qtTabs,
    qtTextInput,
    qtTextInput1,
    qtNumberInput,
    qtTimeInput,
    qtTreeSelect,
    qtTreeLazySelect,
    qtSelect,
    qtSelectInput,
    qtSelectImg,
    qtColorBox,
    qtButtonAllow,
    qtPlotControlMenu,
    qtActionPlanEditor,
    qtPlotManage,
    qtPlotLibrary,
    qtTreeFrame,
    qtAdvancedToolset,
    qtAdvancedToolControlMenu,
    qtAdvancedToolOption,
    qtCheckBox,
    qtRadio,
    qtSituationBroadcast,
    qtSituationBroadcastPlan,
    qtScenarioSituationBroadcastPlan,
    qtScenarioSituationBroadcastPlanManagement,
    qtSitumitionPlanBroadcastControl,
    qtMapManage,
    qtTimeLine,
    qtPlotTabs,
    // qtIntelligentPlotting,
    qtPlotControlMenuToolbar,
    qtOverburden,
    qtPlotLibraryPopup,
    qtMapStyle,
    qtMapAdmin,
    qtColorOption,
    qtNumberManagement,
    qtBorderDialog,
    qtLabelManage,
    qtQuickPage,
    qtStyleSqlManager,
    iconGrid,
    qtModelManager,
    qtArrayInput,
    qtBattleGround,
    qtSeniorPlot,
    qtLocation,
    qtBufferPopup,
    qtFishbone,
    qtPlotAttriubtePlotStylePlotConfig,
    qtPrint,
    qtStyleLibraryManger,
    qtDialogWrapper,
    qtAbilityMenu,
    tsbhTimeLineEditor,
    qtPlotSelect,
    qtTimeListEdit,
    qtContextMenu,
    qtTree,
    qtTable,
    qtRichTextAttribute,
    qtImageAttribute,
    qtTable2,
    qtTable3,
    qtPagination,
    qtFormPopup,
    qtPlotListPopup,
    qtSwPlotListPop,
    qtSwjPlotListPop,
    qtZbptCopyList,
    qtScenarioPlanManagement,
    qtScenarioManagement,
    qtPlotMapManagement,
    qtPlotMapTxScenior,
    qtPlotMapZzData,

    qtZzsjBattlefieldEnvironment,
    qtNewBattlefieldEnvironment,
    qtZzsjHierarchicalStyle,
    qtZzsjBattlefieldFacilities,
    qtZzsjDeployment,
    qtZzsjEquipment,
    qtZzsjEquipmentDetail,
    qtZzsjEquipmentData,
    qtZzsjEquipmentDataEdit,
    qtZzsjBattlefieldFacilitiesDetail,
    qtZzsjDefaultInfoEdit,
    qtZzsjInfoEdit,
    qtPlotAnimationEditPlay,
    qtReplay,
    qtSituationReplay,
    qtSubtitle,
    qtZzsjFacilityDataInformation,
    qtZzsjFacilityRelatedData,
    qtZzsjStyleEdit,
    qtNewTreeSelect,
    qtTxcjSystemsManagement,
    qtSelectTabel,
    qtTxcjSystemsManagementDetail,
    qtTxcjSystemData,
    qtToolTabs,
    qtIntelligentPlot,
    qtDevIntelligentPlot,
    qtByPlotModel,
    qtPublicPopup,
    qtLevelManagement,
    qtModelSelect,
    qtColorEdit,
    qtQuickGetStart,
    qtRegionalThemes,
    qtFlexScrollContainer,
    qtTextArea,
    qtBarWrapper,
    qtModelAttriubte,
    qtModelAttriubteModelStyleModelConfig,
    qtGraphEditor,
    qtPlotT3dEditor,
    qtEventThemes,
    qtEventWall,
    qtMapToolBar,
    qtMapChange,
    qtSceneManagement,
    qtApplicationManagement,
    qtSceneManagements,
    qtApplyAdmin,
    qtSeniorManagement,
    qtSystemOption,
    qtThreeStatueCheckBox,
    qtRichTextEditor,
    qtPlotAttriubte,
    qtAggregation,
    qtCluster,
    qtStatisticalChartThemes,
    qtScreenChart,
    qtMonitorWarn,
    qtGeneralScenario,
    qtTwinningScenario,
    qtMenuTabs,
    qtSwitch,
    qtSeniorSearchSelect,
    qtWarData,
    qtDragTree,
    qtPlotAttriubteOld,
    qtSideMenuWrapper,
    qtSvgIcon,
    qtEventTopic,
    qtEventTopicPanels,
    qtMonitoringSituation,
    qtStatelliteTarget,
    qtSceneBroadcasting,

    qtStatelliteSH
]
/* 
  定义install 方法，接收Vue作为参数，如果使用use注册插件，则所有的组件都将被注册
*/
const install = function (Vue) {
  // 判断是否安装
  if (install.installed) { return }
  // 遍历所有组件
  components.map(item => {
    Vue.component(item.name, item)
  })
}
// 判断是否引入文件
if (typeof window !== 'undefined' && window.Vue) {
  install(window.Vue)
}
export default {
  install,
  ...components
}
