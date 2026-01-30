<!--
 * @Date: 2023-10-23 10:32:58
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-10-25 17:52:16
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\qtPlotAttriubte\performance.vue
-->
<template>
    <div>
        <div class="per_box">
            <div class="btns">
                <el-button class="qt-button" @click="dialogVisible = !dialogVisible">指定性能参数</el-button>
                <el-button class="qt-button" @click="defaultList = true">清除</el-button>
            </div>
            <div class="parms_grid">
                <!-- <div class="grid_item" v-for="(item,key) in gridOption" :key="key"></div> -->
                <div class="tsbhWeaponAttributeListBox">
                    <div class="tsbhWeaponAttributeList">
                        <div v-if="!defaultList">
                            <div
                                v-for="(item, index) in weaponPerformanceList"
                                :key="index"
                            >
                                <div
                                    v-for="(ite, ind) in item.attr"
                                    class="tsbhWeaponAttributeASet"
                                    :key="ind"
                                >
                                    <div
                                        v-for="(text, value) in ite"
                                        class="tsbhWeaponAttributeARow"
                                        :key="value"
                                    >
                                        <div
                                            v-if="
                                                value == 0 &&
                                                typeof text == 'string'
                                            "
                                            class="tsbhWeaponAttributeListTitle"
                                        >
                                            {{ text }}
                                        </div>
                                        <div
                                            v-else
                                            class="tsbhWeaponAttributeListRow"
                                        >
                                            <div
                                                v-for="(tex, val) in text"
                                                class="tsbhWeaponAttributeListCol"
                                                :class="{
                                                    secendCol: val == 1 && text[2],
                                                }"
                                                :key="val"
                                            >
                                                {{ tex }}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div v-if="defaultList">
                            <div
                                class="tsbhWeaponAttributeListRow"
                                v-for="(item, index) in tableLength"
                                :key="index"
                            >
                                <div class="tsbhWeaponAttributeListCol">&nbsp;</div>
                                <div class="tsbhWeaponAttributeListCol">&nbsp;</div>
                                <div class="tsbhWeaponAttributeListCol">&nbsp;</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <performanceDialog :http="http" :baseUrl="baseUrl" v-if="dialogVisible"  @close="dialogVisible = false"></performanceDialog>
    </div>
</template>
 
<script>
import performanceDialog from './performanceDialog'
export default {
    props: ["http","baseUrl"],
    components:{
        performanceDialog
    },
    data() {
        return {
            defaultList: false,
            weaponPerformanceList: [
                {
                    children: [],
                    name: "F-15-1",
                    pid: 8,
                    id: 9,
                    attr: [
                        [
                            ["名称","F-15-1"]
                        ],
                        [
                            ["型号", "阿利伯克级Flight III型"],
                            ["类别", "导弹驱逐舰"],
                            ["原产地", "美国"],
                        ],
                        [
                            "一般特征",
                            ["排水量", "9800", "吨"],
                            ["长度", "155.448", "米"],
                            ["宽度", "20.239", "米"],
                            ["吃水", "9.3", "米"],
                            ["动力来源", "4", "组"],
                            ["", "10.8", "万马力"],
                            ["乘员", "31", "人"],
                            ["船员", "6012", "人"],
                            ["战技性能", "", ""],
                            ["速度", "30", "节"],
                            ["续航距离", "4400", "海里"],
                        ],
                        [
                            "武器系统",
                            ["MK 41垂直发射系统", "96", "具"],
                            ["5英寸（127mm/62）MK 45 Mod 4轻型舰炮", "1", "具"],
                        ],
                    ],
                    type: 2,
                },
                {
                    children: [],
                    name: "F-15-1",
                    pid: 8,
                    id: 9,
                    attr: [
                        [
                            ["名称","F-15-1"]
                        ],
                        [
                            "一般特征",
                            ["机组人员", "9800"],
                            ["排水量", "9800"],
                            ["长度", "9800"],
                        ],
                        [
                            "一般特征2",
                            ["机组人员", "1", "人", ""],
                            ["排水量", "9800", "吨", ""],
                            ["长度", "155.48", "米", ""],
                        ],
                    ],
                    type: 2,
                },
            ],
            tableLength:10,
            dialogVisible:false
        };
    },
    mounted() {},
    methods: {
        //获得参数信息
        getPerferMation(data){
            this.defaultList = false;
            this.weaponPerformanceList = [
                {
                    name: data.dirName,
                    pid: data.pid,
                    id: data.id,
                    attr: [
                        [
                            "名称"
                            ["名称",data.dirName]
                        ],
                        [
                            ["型号", data.dirName],
                            ["类别", data.typeName],
                            ["原产地", data.comments],
                        ],
                        [
                            "概述",
                            ["概述",data.description]
                        ],
                        [
                            "一般特征",
                            ["长度",data.length,'米'],
                            ["宽度",data.spanm,'米'],
                            ["高度",data.height,'米'],
                            ["飞行员数量", data.crew],
                            ["国家", data.operatorCountry],
                            ["军种", data.operatorService],
                            ["服役年份", data.yearCommissioned],
                            ["退役年份", data.yearDecommissioned],
                            ["空载重量", data.weightEmpty, "公斤"],
                            ["满载重量", data.weightMax, "公斤"],
                            ["有效载荷", data.weightPayload, "公斤"],
                            ["机动性", data.agility],
                            ["爬升速率", data.climbRate, "米/秒"],
                            ["OODA探测时间", data.oodaDetectionCycle, "秒"],
                            ["OODA瞄准时间", data.oodaTargetingCycle, "秒"],
                            ["OODA规避时间", data.oodaEvasiveCycle, "秒"],
                            ["总耐力", data.totalEndurance],
                            ["物理尺寸级别", data.physicalSizeCodeName],
                            ["跑道长度", data.runwayLengthCodeName],
                            ["是否假设的", data.hypothetical],
                            ["是否假设的", data.cost],
                            ["造价", data.damagePoints],
                            ["损伤点", data.aircraftEngineArmor],
                            ["飞机发动机装甲类型", data.aircraftFuselageArmor],
                            ["飞机机身装甲类型", data.aircraftCockpitArmor],
                            ["飞机驾驶室装甲类型", data.aircraftCockpitArmor],
                            ["驾驶员视线等级", data.visibilityName,'前/侧/后'],
                            ["燃油卸载速度", data.fuelOffloadRate, '升/秒'],
                            ["所属分类", data.parentDirName],
                        ],
                        [
                            "武器系统",
                        ]
                    ],
                }
            ];
        }
    },
    beforeDestroy() {},
};
</script>

<style lang="scss" scoped>
.per_box {
    width: 100%;
    height: 300px;
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    .btns {
        display: flex;
        height: 30px;
        margin: 5px;
    }
    .parms_grid {
        // display: grid;
        // background: #000;
        // gap: 1px;
        overflow: auto;
    }
}
.qt-button {
    display: flex;
    font-size: 0.5rem;
    flex-direction: row;
    align-items: center;
    justify-content: space-evenly;
    border-radius: 5px;
    background: rgb(230, 230, 230);
    border: 1px solid #000;
}
.tsbhWeaponAttributeListBox {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    margin-top: 5px;
    border-top: 1px solid #a2a2a2;
    border-bottom: 1px solid #a2a2a2;
    scrollbar-color: #c4c4c4 #dadada;
    scrollbar-width: thin;
    -ms-overflow-style: none;
    &::-webkit-scrollbar {
        background-color: #dadada;
        width: 5px;
        height: 2px;
    }
    &::-webkit-scrollbar-thumb {
        background: #c4c4c4;
    }
    .tsbhWeaponAttributeList {
        border-top: 1px solid #a2a2a2;
        font-size: 15px;
        .tsbhWeaponAttributeASet {
            .tsbhWeaponAttributeARow:last-child {
                .tsbhWeaponAttributeListRow:last-child {
                    .tsbhWeaponAttributeListCol {
                        border-bottom: none;
                    }
                }
            }
        }
        .tsbhWeaponAttributeListTitle {
            background-color: #81a8c9;
            text-align: center;
            color: #fff;
            border: 1px solid #678199;
        }
        .tsbhWeaponAttributeListRow {
            display: flex;
            border-left: 1px solid #a2a2a2;

            .tsbhWeaponAttributeListCol:first-child {
                width: 175px;
                justify-content: center;
            }
            .tsbhWeaponAttributeListCol {
                border-right: 1px solid #a2a2a2;
                border-bottom: 1px solid #a2a2a2;
                line-height: 25px;
                padding: 0 1px;
                display: flex;
                align-items: center;
            }
            .secendCol {
                &:nth-child(2) {
                    justify-content: right;
                }
            }
            .tsbhWeaponAttributeListCol:nth-child(n + 2) {
                flex: 1;
            }
        }
    }
}
</style>