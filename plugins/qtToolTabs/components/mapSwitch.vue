<template>
    <div class="mapSwitchWrapper" @wheel='scrollXFun'>
        <div class="mapSwitchItem" :class="{ mapSwitchItemHover: item.key !== 'mapStyleSwitch' }"
            v-for="(item, index) in mapSwitchList" :key="index" @click="btnClick(item.key)">
            <!-- <span>{{item.label}}</span> -->
            <div class="mapStyleSwitchContent" v-if="item.key === 'mapStyleSwitch'">
                <div class="button_view" v-for="(item, key) in mapStyleOption" :key="key" :title="item.name"
                    @click="mapStyleBtnClick(item, key)">
                    <div class="bgdiv">
                        <img :class="{ 'imgActive': getUserStyleData.styleId == item.id, imgDefault: true }"
                            :src="baseUrl.mapImgUrl + item.picPath" />
                    </div>
                    {{ item.name }}
                </div>
            </div>

        </div>
    </div>
</template>

<script>
import svgConfig from '@p/svgConfig';
import { styleGetMapStyle, getMapStyleByUser } from "../../http/qtMapManage";
export default {
    props: ["http", "baseUrl"],
    components: {},
    data() {
        return {
            svgConfig,
            nowStyle: 'default',
            mapSwitchList: [
                // {
                //     label:"二/三维切换",
                //     key:'projectionSwitch'
                // },
                // {
                //     label:"晨昏线开关",
                //     key:"terminatorSwitch"
                // },
                {
                    label: "地图样式切换",
                    key: "mapStyleSwitch"
                }
            ],
            nowStyle: '暖绿',
            mapStyleOption: [],
            active: '',
            getUserStyleData: {}
        };
    },
    mounted() {
        styleGetMapStyle(this.http, this.baseUrl).then((res) => {
                this.mapStyleOption = res.data.result;
                this.getMapStyleByUserFun()
        });
    },
    methods: {
        getMapStyleByUserFun() {
            getMapStyleByUser(this.http, this.baseUrl).then((res) => {
                if (res.data.code === 200) {
                    if (res.data.result) {
                        this.getUserStyleData = res.data.result
                    } else {
                        this.getUserStyleData = { styleId: this.mapStyleOption[0].id }
                    }
                }
            });
        },
        scrollXFun(e) {
            if (e.deltaY > 0) {
                e.currentTarget.scrollLeft += 30
            } else {
                e.currentTarget.scrollLeft -= 30
            }
            e.preventDefault()
        },
        btnClick(key) {
            switch (key) {
                case "projectionSwitch":
                    this.projectionSwitch()
                    break
                case "terminatorSwitch":
                    dayNightTerminatorLayer.show = !dayNightTerminatorLayer.show
                    break
            }
        },
        projectionSwitch() {
            if (map) {
                let projection = map.getProjection();
                if (projection.name === "globe") {
                    QTC3DEngine.EngineAPI.forceUpdate = false
                    window.map.setProjection("mercator"); //切换二维
                } else {
                    QTC3DEngine.EngineAPI.forceUpdate = true
                    window.map.setProjection("globe"); //切换三维
                }
            }
        },
        mapStyleBtnClick(data, index) {
            const nowStyle = JSON.parse(this.mapStyleOption.filter(r => r.name == this.nowStyle)[0].styles)
            const newStyle = JSON.parse(data.styles);
            for (let i in nowStyle.layers) {
                if (map.getLayer(nowStyle.layers[i].id)) map.removeLayer(nowStyle.layers[i].id)
            }
            for (let i in nowStyle.sources) {
                if(map.getSource(i) && (!['terrain-rgb','qworld_country'].includes(i)))map.removeSource(i)
            }
            for (let i in newStyle.sources) {
                if (!map.getSource(i)) map.addSource(i, newStyle.sources[i])
            }
            for (let i in newStyle.layers) {
                map.addLayer(newStyle.layers[i], 'baseLayer')
            }
            this.nowStyle = data.name
            this.active = index
            if (qtPluginsManager.refs.qtMapStyleMapData) qtPluginsManager.refs.qtMapStyleMapData.getData(data.classType)
            this.$emit('savaMapStatus', {"styleId": data.id,})
        }
    },
};
</script>

<style lang="scss" scoped>
.mapSwitchWrapper {
    background: #fff;
    white-space: nowrap;
    border: 1px solid #000;
    max-height: 500px;
    overflow-y: auto;
    padding: 6px;
    min-width: 100px;

    .mapSwitchItem {
        padding: 2px;
        text-align: center;
        cursor: pointer;
        user-select: none;

        .mapStyleSwitchContent {
            display: flex;
            // grid-gap: 4px;
            width: 300px;

            .button_view {
                display: flex;
                flex-direction: column;
                flex-wrap: nowrap;
                align-items: center;
                justify-content: center;
                padding: 5px;

                .bgdiv {
                    width: 50px;
                    height: 50px;
                    border-radius: 10px;
                    -webkit-border-radius: 10px;
                    -moz-border-radius: 10px;
                    -ms-border-radius: 10px;
                    -o-border-radius: 10px;
                    background: rgba(25, 103, 206, 0.589);
                    cursor: pointer;
                    user-select: none;

                    .imgDefault {
                        border: 2px solid #f3f3f3;
                        width: 50px;
                        height: 50px;
                        border-radius: 10px;
                        box-sizing: border-box;
                    }

                    .imgActive {
                        border: 2px solid #005aff;
                    }
                }
            }
        }
    }

    .mapSwitchItemHover {
        &:hover {
            background: #ffe699;
        }
    }
}

::-webkit-scrollbar {
    width: 8px;
    height: 8px;
}

::-webkit-scrollbar-thumb {
    background-color: rgba(144, 147, 153, .5);
}
</style>