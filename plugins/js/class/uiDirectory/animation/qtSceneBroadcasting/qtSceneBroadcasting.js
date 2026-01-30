import { uiBase } from '@p/js/class/ui/ui.js'
import { qtSceneBroadcastingApi } from './api'
class qtSceneBroadcasting extends uiBase {
    constructor({ QP }) {
        super({ QP })
        this.rtti = 'qtSceneBroadcasting'
        this.emitConfig = {
        }
        this.sceneTreeList = [{
            name: "场景1",
            action: 2,
            visible: 1,
            mode: 1,
            children: [
                {
                    "id": "4e9b604ca05f1adfdcb71656f0052feb",
                    "name": "第1章节",
                    "type": 4,
                    "startTime": 0,
                    "endTime": 2000,
                    "orders": null,
                    "props": {
                        "createTime": "2025-02-14 11:13:48",
                        "updateTime": "2025-02-14 11:13:48",
                        "id": "4e9b604ca05f1adfdcb71656f0052feb",
                        "name": "第1章节",
                        "describe": null,
                        "viewId": null,
                        "infoId": "dd4c307b881d5e13f2c8813a8d6a8fe5",
                        "switchMode": null,
                        "switchTime": null,
                        "scenarioId": "dd4c307b881d5e13f2c8813a8d6a8fe5",
                        "orders": 0,
                        "switchControl": null,
                        "isAstronomy": null,
                        "astronomyStartTime": null,
                        "astronomyEndTime": null,
                        "timeControl": null,
                        "astronomyLapsedTime": null,
                        "studioShowProperties": null,
                        "tsStudioView": null,
                        "startTime": null,
                        "endTime": null,
                        "speed": null
                    },
                    "cameras": [],
                    "studioSubtitles": [],
                    "audios": null,
                    "audioLists": [
                        [],
                        []
                    ]
                },
                {
                    "id": "0f567a3e84f83eb392eae5ae667e507b",
                    "name": "第2章节",
                    "type": 4,
                    "startTime": 2000,
                    "endTime": 2000,
                    "orders": null,
                    "props": {
                        "createTime": "2025-02-20 10:57:18",
                        "updateTime": "2025-02-20 10:57:18",
                        "id": "0f567a3e84f83eb392eae5ae667e507b",
                        "name": "第2章节",
                        "describe": null,
                        "viewId": null,
                        "infoId": "dd4c307b881d5e13f2c8813a8d6a8fe5",
                        "switchMode": 0,
                        "switchTime": 0,
                        "scenarioId": "dd4c307b881d5e13f2c8813a8d6a8fe5",
                        "orders": 1,
                        "switchControl": 2,
                        "isAstronomy": false,
                        "astronomyStartTime": 1739894400665,
                        "astronomyEndTime": 1740067200667,
                        "timeControl": 0,
                        "astronomyLapsedTime": 0,
                        "studioShowProperties": null,
                        "tsStudioView": null,
                        "startTime": null,
                        "endTime": null,
                        "speed": 1
                    },
                    "cameras": [],
                    "studioSubtitles": [],
                    "audios": null,
                    "audioLists": [
                        [],
                        []
                    ]
                }
            ]
        }, {
            action: 2,
            visible: 1,
            mode: 1,
            "id": "4e9b604ca05f1adfdcb71656f0052feb",
            "name": "【第1章节】场景2",
            "type": 4,
            "startTime": 0,
            "endTime": 2000,
            "orders": null,
            "props": {
                "createTime": "2025-02-14 11:13:48",
                "updateTime": "2025-02-14 11:13:48",
                "id": "4e9b604ca05f1adfdcb71656f0052feb",
                "name": "第1章节",
                "describe": null,
                "viewId": null,
                "infoId": "dd4c307b881d5e13f2c8813a8d6a8fe5",
                "switchMode": null,
                "switchTime": null,
                "scenarioId": "dd4c307b881d5e13f2c8813a8d6a8fe5",
                "orders": 0,
                "switchControl": null,
                "isAstronomy": null,
                "astronomyStartTime": null,
                "astronomyEndTime": null,
                "timeControl": null,
                "astronomyLapsedTime": null,
                "studioShowProperties": null,
                "tsStudioView": null,
                "startTime": null,
                "endTime": null,
                "speed": null
            },
            "cameras": [],
            "studioSubtitles": [],
            "audios": null,
            "audioLists": [
                [],
                []
            ]
        },]
        this.playControlList = [
            { label: "与上一项同时", value: 1, icon: "qtPlotAnimationEditPlayMeanshileControl" },
            { label: "上一项结束后开始", value: 2, icon: "qtPlotAnimationEditPlayAfterControl" },
            { label: "手动开始", value: 0, icon: "qtPlotAnimationEditPlayHandOptControl" }
        ]
        this.H = new qtSceneBroadcastingApi({ QP, parent: this });
    }
    addScenePlan() {
        console.log("新增逻辑");
    }
    updateScenePlan() {
        console.log("修改逻辑");
    }
}
export { qtSceneBroadcasting }