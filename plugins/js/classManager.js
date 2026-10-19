import { qtPlugins } from './class/index'
import { toolbar } from '@ud/popupbox/toolbar/toolbar'
import { animationEditPlay } from '@ud/animation/animationEditPlay/animationEditPlay.js'
import { replayEdit } from '@ud/animation/replay/replayEdit.js'
import { plotManage } from '@ud/scene/plotManage/plotManage.js'
import { mapAdmin } from '@ud/setting/mapAdmin/mapAdmin'
import { countryColorAdmin } from '@ud/setting/applyAdmin/countryColorAdmin'
import { SceneManagement } from '@ud/setting/SceneManagement/sceneManagement'
import { mapViewAdmin } from '@ud/setting/applyAdmin/mapViewAdmin'
import { plotControlTool } from '@ud/popupbox/plotControlTool/plotControlTool.js'
import { mapLevel} from '@ud/setting/applyAdmin/mapLevel'
import { plotAttribute } from '@ud/popupbox/plotAttribute/plotAttribute'
import { countryManagement } from '@ud/setting/applyAdmin/countryManagement'
import {imageAndVideoPrint} from '@ud/animation/animationEditPlay/imageAndVideoPrint'
import {statisticalChartThemes} from '@ud/sysTheme/statisticalChartThemes/statisticalChartThemes.js'
import { regionalTheme } from '@ud/sysTheme/regionalTheme/regionalTheme.js'
import { regionManage } from '@ud/setting/applyAdmin/regionManage'
import { qtGeneralScenario } from "@ud/setting/qtThreeDimensionalSimulation/qtGeneralScenario.js"
import {monitorWarning} from "@ud/monitorSituation/monitorWarning/monitorWarning.js"
// import { combatData } from '@ud/dataSystem/combatData/combatData.js'
import { cluster } from '@ud/setting/cluster/cluster.js'
import { monitor } from '@ud/monitorSituation/monitor/monitor.js'
import { warData } from '@ud/combatData/warData/warData.js'
import { battlefieldEnvironment } from '@ud/combatData/battlefieldEnvironment/battlefieldEnvironment.js'
import { plotLibraryDraw } from '@ud/drawing/plotLibraryDraw/plotLibraryDraw.js'
import { eventTopic } from '@ud/sysTheme/eventTopic/eventTopic.js'
import { monitoringSituation } from '@ud/monitorSituation/monitoringSituation/monitoringSituation.js'
import { qtSceneBroadcasting } from '@ud/animation/qtSceneBroadcasting/qtSceneBroadcasting.js'
import { aggregationEdit } from '@ud/setting/aggregation/aggregation.js'

class QPClassManager{
    constructor({ parent, MAPSDK, REQUEST, URLCONFIG, C3D}){
        this.P = parent
        this.P.QP = new qtPlugins({ MAPSDK, REQUEST, URLCONFIG, C3D})
        this.P.QPM = this
        this.classMap = {
            toolbar,plotManage, animationEditPlay, replayEdit, plotControlTool, mapAdmin, SceneManagement,countryColorAdmin,
            mapViewAdmin, mapLevel, plotAttribute ,countryManagement, imageAndVideoPrint, eventTopic,
            regionalTheme,qtGeneralScenario,regionManage,monitorWarning,statisticalChartThemes,battlefieldEnvironment,
            cluster,monitor,warData,plotLibraryDraw, monitoringSituation,qtSceneBroadcasting,aggregationEdit
        }
        this.instancesMap = {}
        this.init()
    }
    init(){
        for(let i in this.classMap){
            this.initClass(i)
        }
    }
    add(className){
        return this.instancesMap[className]
    }
    initClass(className){
        const instances = new this.classMap[className]({ QP:this.P.QP })
        this.instancesMap[className] = instances
        this.P.QP.uiInstancesMap[className] = instances
        return instances
    }
}

export default QPClassManager