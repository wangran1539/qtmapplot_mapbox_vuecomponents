<template>
    <div id="toponymicServices" v-drag>
        <!-- 搜索框 -->
        <div class="serveSearch" @mousedown.stop>
            <div class="searchContent">
                <div class="searchSelect">
                    <qtTextInput
                        class="qtTextInput"
                        :placeholder="isShowseniorSearch ? '高级检索' : '全局搜索/定位'"
                        v-model="formData.keywords"
                        @textInputClear="clearOptions"
                        @handleCompositionstart="handleCompositionstart"
                        @keydownEnter="plotSearchInputBtnClick($event)"
                    />
                    <span class="clearWordIcon" v-html="svgConfig.placeSearchInputClearIcons" @click="clearKeyWords"></span>
                    <span class="searchIcon" v-html="svgConfig.placeSearchInputIcon" @click="search"></span>
                </div>
                <div
                    class="seniorSearchIcon"
                    v-html="svgConfig.qtSeniorSerachIcon"
                    @click="changeSeniorSearch"
                    :style="{ background: isShowseniorSearch ? '#d0eefe' : '' }"
                ></div>
            </div>
            <div class="searchInfo" v-if="isShow && !searching">
                <div class="stairItem" v-for="(stairItem, indexs) in list" :key="indexs">
                    <div class="stairItemTitle">
                        <div class="treeExpandBtn" :style="`transform: rotate(${showList.includes(stairItem.id) ? 225 : 135}deg);`" @click="openSecondMenu(stairItem.id)"></div>
                        <div class="titleType" @click="openSecondMenu(stairItem.id)">
                            {{ stairItem.name }}
                        </div>
                    </div>
                    <div class="SecondItem" v-if="showList.includes(stairItem.id)">
                        <div
                            class="infoList"
                            v-for="(item, index) in stairItem.children"
                            :key="index"
                        >
                            <div class="qtBarCloseBtn" v-html="stairItemSvg(indexs)"></div>
                            <div
                                class="items"
                                :title="item.address ? item.address : item.name"
                                @click="selectPos(item)"
                            >
                                <div
                                    style="max-width: 90%;overflow: hidden;text-overflow: ellipsis;white-space: nowrap;"
                                    :title="item.address ? item.address : item.name"
                                >
                                    {{item.name ? item.name : item.props.name}}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="searchInfo" v-if="list.length == 0 && searching">
                <div
                    class="loading"
                    v-loading="searching"
                    element-loading-text="查询中……"
                    element-loading-spinner="el-icon-loading"
                    element-loading-background="rgba(0, 0, 0, 0)"
                ></div>
            </div>
            <div class="seniorSearchWrapper" v-if="isShowseniorSearch">
                <div
                    class="seniorSearchItem"
                    v-for="(item, index) in seniorSearchList"
                    :key="index"
                >
                    <div>{{ item.label }}</div>
                    <div class="qtSelectWrapper">
                        <qtSeniorSearchSelect
                            class="qtSelect"
                            v-if="item.type == 'multiple'"
                            v-model="seniorSearchForm[item.key]"
                            :selectList="item.selectList"
                        />
                        <qtSelect
                            class="qtSelect"
                            v-model="seniorSearchForm[item.key]"
                            v-if="item.type == 'select'"
                            :selectList="item.selectList"
                        />
                        <el-date-picker
                            class="elDatePicker"
                            type="daterange"
                            range-separator="至"
                            v-if="item.type == 'date'"
                            v-model="seniorSearchForm[item.key]"
                            value-format="yyyy-MM-dd"
                            format="MM--dd"
                        />
                        <button v-if="item.label === '检索区域'" @click="draw">
                            绘制
                        </button>
                    </div>
                </div>
                <div class="seniorSearchInfo">
                    <div v-for="(item, index) in resultList" :key="index">
                        <div>
                            <div class="seniorSearchItemTitle">
                                <div class="ExpandBtnWrapper" @click="openSecondMenu(item.id)">
                                    <div
                                        class="treeExpandBtn"
                                        :style="`transform: rotate(${showList.includes(item.id)? 225: 135}deg);`"
                                    ></div>
                                </div>
                                <div class="seniorSearchItemName">
                                    <div>{{ item.name }}</div>
                                    <div v-if="item.children">
                                        ({{ item.total }})
                                    </div>
                                    <div class="btnWrapper" v-if="item.total > 10" >
                                        <div class="moreData" v-if="isShowMore" @click="getMoreData(item.id)">
                                            查看更多
                                        </div>
                                        <div v-else @click="returnList">
                                            返回列表
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div v-if="item.children.length &&showList.includes(item.id)">
                            <div
                                class="seniorSearchItemChilren"
                                v-for="(chilrenItem, inindex) in item.children"
                                :key="inindex"
                            >
                                <div class="qtBarCloseBtn" v-html="getSeniorSvg(index)"></div>
                                <div
                                    class="childrenNameWrapper"
                                    @click="seniorItemClick(item.id, chilrenItem)"
                                >
                                    {{ chilrenItem.name }}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div
                            class="loading"
                            v-loading="isshowSeniorLoading"
                            element-loading-text="查询中……"
                            element-loading-spinner="el-icon-loading"
                            element-loading-background="rgba(0, 0, 0, 0)"
                        ></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
  <script>
import svgConfig from "@p/svgConfig";
import pluginsManager from "@p/js/manager";

var marker_geo = null;
var markerPos;
export default {
    props: ["http", "baseUrl", "TB"],
    data() {
        return {
            isShowMore: true,
            seniorSearchAllData: [],
            resultList: [],
            isshowSeniorLoading: false,
            selectedItem: null,
            date: "",
            seniorSearchForm: {
                time: "",
                nationalPositions: [],
                dataTypes: "all",
                searchRange: [],
            },
            isShowseniorSearch: false,
            seniorSearchList: [
                {
                    key: "dataTypes",
                    label: "数据类型",
                    type: "multiple",
                    selectList: [
                        [{ label: "全部", value: "all" }],
                        [{label: "当前场景标绘数据",value: 0,},
                        {label: "其他标绘数据",value: 1,},
                        { label: "作战数据", value: 2 },
                        { label: "地理数据", value: 3 },
                        { label: "监控数据", value: 4 },],
                    ],
                },
                {
                    key: "nationalPositions",
                    label: "国家立场",
                    type: "multiple",
                    selectList: [
                        [{ label: "全部", value: " " }],
                        [
                            { label: "中国", value: "中国" },
                            { label: "中国台湾", value: "中国台湾" },
                            { label: "美国", value: "美国" },
                            { label: "日本", value: "日本" },
                            { label: "韩国", value: "韩国" },
                            { label: "朝鲜", value: "朝鲜" },
                            { label: "菲律宾", value: "菲律宾" },
                            { label: "越南", value: "越南" },
                            { label: "马来西亚", value: "马来西亚" },
                        ],
                    ],
                },
                {
                    key: "time",
                    label: "时间范围",
                    type: "date",
                },
                {
                    key: "searchRange",
                    label: "检索区域",
                    type: "select",
                    selectList: [
                        { label: "全部", value: [] },
                        { label: "当前绘制区域", value: "" },
                    ],
                },
            ],
            searching: false,
            list: [],
            formData: { keywords: null },
            searchType: "地名",
            svgConfig,
            stairItemList: [
                { show: true, type: "标绘", svg: svgConfig.placeSearchMapDataIcon,},
                { show: true, type: "地图数据", svg: svgConfig.placeSearchMapDataIcon,},
                { show: true, type: "作战数据", svg: svgConfig.placeSearchMapDataIcon,},
            ],
            seniorSvgList: [
                { type: "当前标绘",svg: svgConfig.seniorSerachPlot,},
                { type: "其他标绘", svg: svgConfig.seniorSerachPlot,},
                { type: "作战数据", svg: svgConfig.scenarioInfo,},
                { type: "地图数据", svg: svgConfig.placeSearchMapDataIcon,},
                { type: "监控态势", svg: svgConfig.placeSearchMapDataIcon,},
            ],
            isShow: false,
            showList: [],
            searchShow: true,
        };
    },
    created() {
        this.init();
        this.CC = pluginsManager.addClass({ 
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'countryColorAdmin'
        })
        this.PM = pluginsManager.addClass({ 
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'plotManage'
        })
        this.CC.on("getNowStandpoint", (e) => {
            if (this.seniorSearchList[1].selectList.length > 2) {
                this.seniorSearchList[1].selectList.splice(1, 1);
            }
            if(!e.campVOS.length) return
            const newSelectList = e.campVOS.map((i) => {
                return i.positionVOS.filter(item => item && item.name).map(item => ({
                    label: item.name,
                    value: item.rpositionCountryVOS ? item.rpositionCountryVOS.map(country => country.tsDictCountry.name).join(',') : '',
                }));
            });
            let arr = []
            newSelectList.map(arrItem =>{
                arrItem.forEach(childrenItem=>{
                    arr.push(childrenItem)
                })
            })
            this.seniorSearchList[1].selectList.splice(1, 0, arr);
        });
    },
    methods: {
        getResultList(list) {
            let newList = JSON.parse(JSON.stringify(list));
            newList = list.map((item) => {
                return {
                    id: item.id,
                    name: item.name,
                    total: item.children.length,
                    children:item.children.length > 10 ? item.children.splice(0, 10) : item.children,
                };
            });
            return newList
        },
        getMoreData(id) {
            this.isShowMore = false;
            this.seniorSearchAllData.map((item) => {
                if (item.id == id) {
                    item.total = item.children.length;
                    this.resultList = [item];
                }
            });
        },
        returnList() {
            this.isShowMore = true;
            this.resultList = this.getResultList(this.seniorSearchAllData);
        },
        init() {
            this.plotObj = {};
            this.CC = pluginsManager.addClass({
                REQUEST: this.http,
                URLCONFIG: this.baseUrl,
                CLASS: "countryColorAdmin",
            });
            this.RM = pluginsManager.addClass({
                REQUEST: this.http,
                URLCONFIG: this.baseUrl,
                CLASS: "regionManage",
            });
            this.RM.on("listAreaChange", (e) => {
                this.seniorSearchList[3].selectList = [
                    { label: "全部", value: [] },
                    { label: "当前绘制区域", value: "" },
                ];
                this.seniorSearchList[3].selectList.push(...e.map((item) => {
                        return {
                            label: item.name,
                            value: JSON.parse(item.geoJson),
                        };
                    })
                );
            });
            this.seniorSearchList[3].selectList.push(...this.RM.listArea);
        },
        //高级检索item点击事件
        seniorItemClick(type, item) {
            switch (type) {
                case "dangqianbiaohuiid":
                    this.clickPlot(item);
                    break;
                case "qitabiaohuiid":
                    this.TB.H.getPlotInfo(item.id).then((res) => {
                        this.$confirm(`您选择的标绘数据不在当前场景中，是否在当前场景打开"${res.data.result.name}"?`,"提示",{confirmButtonText: "确定",cancelButtonText: "取消",type: "warning",}).then(() => {
                                // this.clearSeniorSearch()
                                this.scenesAddPlotTree([res.data.result])
                            }).catch(() => {
                            // console.log("点击关闭");
                        });
                    });
                    break;
                case "zuozhanshujuid":
                    return;
                case "ditushujuid":
                    this.CC.M.flyTo({
                        center: item.location.coordinates, //中心点
                        zoom: 9, //缩放比例
                        curve: 1,
                        easing(t) {
                            return t;
                        },
                    });
                    break;
                case "jiankongtaishiid":
                    break;
                case "zuobiaodingweiid":
                    this.CC.M.flyTo({
                        center: item.coordinates, //中心点
                        zoom: 5, //缩放比例
                        curve: 1,
                        easing(t) {
                            return t;
                        },
                    });
                    break;
            }
        },
        // 把标绘图添加到场景中
        scenesAddPlotTree(list) {
            let plotMapList = this.PM.PMT.treeDataMap['biaohuiid'].children
            const lastOrder = plotMapList && plotMapList.length ? Number(plotMapList[plotMapList.length - 1].order) : 0
            list.forEach((ite, ind) => { ite.order = lastOrder + ind + 1 })
            this.PM.H.tsRScenarioNodeSaveOrUpdateBatch(list).then(() => {
                this.PM.PMT.tsRScenarioNodeSearch()
            })
            // 然后重新获取列表信息
        },
        //绘制
        draw() {
            var _this = this;
            if (_this.plotTemp) {
                _this.plotTemp.remove();
                _this.plotTemp = null;
                return;
            }
            _this.TB.MS._interactionManager.startInteraction(
                new QTMap.QTDrawPlotInteraction( _this.TB.MS, "polygon", function (feature) {
                        var featureObj = {
                            id: QTMap.QTMapUtils.createUUID(), //唯一值
                            plotType: "polyline", //绘制类型
                            //目标控制点坐标
                            controlPoints: feature.geometry.coordinates[0],
                            styles: [
                                //必填
                                {
                                    rtti: "QTLineStyle", //线单元
                                    options: {
                                        "line-color": "blue", //线颜色-建议16进制或者rgb格式
                                        "line-width": 5, //线宽度
                                        "line-dasharray": [1, 1], //虚线的间隔比例,如果为[1,0]则绘制的是实线
                                        "line-opacity": 0.5, //线透明度
                                        // "line-offset": 20//线偏移量，像素单位
                                    },
                                },
                            ],
                        };
                        _this.plotTemp = new QTMap.QTMapObject( _this.TB.MS, featureObj);
                        _this.plotTemp.addToMap();
                        //给当前绘制区域的select的value赋值
                        feature.properties.coordinates.push(feature.properties.coordinates[0]);
                        _this.seniorSearchList[3].selectList[1].value = feature.properties.coordinates;
                        // _this.boxSelectFlag = true;
                        _this.TB.MS._interactionManager.startInteraction(new QTMap.QTDynamicEditInteraction(_this.TB.MS));
                    }
                )
            );
        },
        //高级检索切换
        changeSeniorSearch() {
            this.isShowseniorSearch = !this.isShowseniorSearch;
        },
        handleCompositionstart() {
            this.$emit("handleCompositionstart");
        },
        selectPos(item, event) {
            if (item.type === 10) {
                this.clickPlot(item, event);
                return;
            }
            // this.formData.keywords = item.address ? item.address : item.name;
            // this.list = [];
            // this.isShow = false;
            this.removeMarker();
            if (item.props.bounds) {
                var line = turf.lineString(item.props.bounds.coordinates[0][0]);
                var bbox = turf.bbox(line);
                let bound = [
                    [bbox[0], bbox[3]],
                    [bbox[2], bbox[1]],
                ];
                map.fitBounds(bound, {
                    duration: 500,
                    // padding: { top: 100, bottom: 100, left: 100, right: 100 },
                }); // 这两组坐标其实是指的是区域的东南角的点和西北角的点。写一个值就是定到一个点
                marker_geo = new mapboxgl.Marker().setLngLat(item.props.point).addTo(map);
            } else {
                map.flyTo({
                    center: item.props.point, //中心点
                    zoom: 10, //缩放比例
                    curve: 1,
                    easing(t) {
                        return t;
                    },
                });
                marker_geo = new mapboxgl.Marker().setLngLat(item.props.point).addTo(map);
            }
            this.selectedItem = item;
            let dom = marker_geo.getElement();
            dom.addEventListener("click", this.handleClick)
        },
        removeMarker() {
            // if (!markerPos) return
            // markerPos.remove()
            if (!marker_geo) return;
            let dom = marker_geo.getElement();
            this.selectedItem = null;
            dom.removeEventListener("click", this.handleClick)
            marker_geo.remove();
        },
        //清除坐标
        removeSeniorMarker() {
            this.resultList[0].children.map((item) => {
                this.plotObj[item.id].remove();
            });
        },
        //高级检索
        seniorSearch() {
            this.isshowSeniorLoading = true;
            if (this.formData.keywords == "") {
                this.$message.warning("搜索内容不能为空!");
                this.isshowSeniorLoading = false;
                return;
            }
            //坐标搜索
            const searchArray = JSON.parse(JSON.stringify(this.formData.keywords)).toString().split("");
            //判断输入了中文逗号或者英文逗号
            if (searchArray.includes(",") || searchArray.includes("，")) {
                const plotRangeList = searchArray.includes(",") ? this.formData.keywords.split(",") : this.formData.keywords.split("，");
                //先判断输入的坐标位数是否是偶数
                if (plotRangeList.length % 2 != 0) {
                    this.$message.warning("请输入正确的坐标位数");
                    this.isshowSeniorLoading = false;
                    return;
                }
                this.resultList = [
                    { name: "坐标定位", children: [], id: "zuobiaodingweiid" ,total:0},
                ];
                plotRangeList.map((item, index) => {
                    //奇数位
                    if (index % 2 === 0) {
                        let plot = new QTMap.QTMapObject(this.CC.MS, {
                            controlPoints: [ Number(plotRangeList[index]), Number(plotRangeList[index + 1]),],
                            code: "10:202010001500",
                        });
                        plot.addToMap();
                        plot.spreadUpdate({
                            text: `${plot.controlPoints[0]},${plot.controlPoints[1]}`,
                            color: "blue",
                            "label-visible": true,
                            "use-object-name": false,
                            "label-color": "blue",
                        });
                        this.plotObj[index] = plot;
                        this.resultList[0].children.push({
                            name: `${plot.controlPoints[0]},${plot.controlPoints[1]}`,
                            id: index,
                            coordinates: plot.controlPoints,
                        });
                        this.resultList[0].total++
                    }
                });
            } else {
                this.resultList = [];
                const obj = {
                    name: this.formData.keywords,
                    dataTypes: this.seniorSearchForm.dataTypes == "all" ? [0, 1, 2, 3, 4] : this.seniorSearchForm.dataTypes,
                    endTime: "",
                    nationalPositions:this.nationalPositionsIsArr(),
                    searchRange: [{ lat: 0, lon: 0 }],
                    startTime: "",
                    size: 10000,
                };
                obj.searchRange = this.seniorSearchForm.searchRange.map((item) => {
                        return { lon: item[0], lat: item[1] };
                    }
                );
                if (this.seniorSearchForm.time) {
                    obj.startTime = `${this.seniorSearchForm.time[0]} 00:00:00`;
                    obj.endTime = `${this.seniorSearchForm.time[1]} 23:59:59`;
                }
                //获取场景id
                obj.scenarioId = this.CC.DATAPASSAGE("plotManage","scenesInfo").id;
                this.TB.H.seniorSearch(obj).then((res) => {
                    this.seniorSearchAllData = JSON.parse(JSON.stringify(res.data.data));
                    this.resultList=this.getResultList(res.data.data)
                    //拼接默认10条数据
                });
            }
            setTimeout(() => {
                this.isshowSeniorLoading = false;
            }, 50);
        },
        // 判断nationalPositions 传参是否应该是[]
        nationalPositionsIsArr(){
            return   this.seniorSearchForm.nationalPositions = this.seniorSearchForm.nationalPositions.flatMap(position => position.split(',').map(country => country.trim())).filter(country => country !== '');
        },
        //普通检索
        normalSearch() {
            if (this.formData.keywords) {
                this.list = [];
                this.searching = true;
                this.TB.H.globalSearch({
                    params: {
                        name: this.formData.keywords,
                        scenarioId: this.TB.DATAPASSAGE("plotManage","scenesInfo").id,
                    },
                }).then((res) => {
                        if (res.data.code === 200 && res.data.result) {
                            this.list = res.data.result;
                            this.searching = false;
                            this.isShow = true;
                            this.list.forEach((item) => {
                                this.showList.push(item.id);
                            });
                        }
                    })
                    .catch((error) => {
                        this.$message.error("查询失败，请稍后再试！！");
                        this.searching = false;
                    });
                this.searchShow = false;
            } else {
                this.$message.warning("搜索内容不能为空!");
            }
        },
        //查询
        search() {
            //高级检索
            if (this.isShowseniorSearch) {
                this.seniorSearch();
            } else {
                this.normalSearch();
            }
        },
        clearOptions() {
            this.removeMarker();
            this.list = [];
        },
        close() {
            this.$emit("closeBtnClick");
        },
        handleClick(){
            this.$bus.$emit("qtPlaceSearchItemClick", this.selectedItem);
        },
        //清除
        clearKeyWords() {
            if (this.isShowseniorSearch) {
                this.clearSeniorSearch();
            } else {
                this.clearNormalSearch();
            }
        },
        //普通查询清除
        clearNormalSearch() {
            this.formData.keywords = "";
            this.list = [];
            this.isShow = false;
            this.searchShow = true;
        },
        //高级检索清除
        clearSeniorSearch() {
            this.formData.keywords = "";
            if (Object.keys(this.plotObj).length) {
                this.removeSeniorMarker();
            }
            this.resultList = [];
            this.list = [];
        },
        //点击打开二级菜单
        openSecondMenu(val) {
            if (!this.showList.includes(val)) {
                this.showList.push(val);
            } else {
                this.showList = this.showList.filter((item) => item !== val);
            }
        },
        plotSearchInputBtnClick(event) {
            this.formData.keywords = event;
            this.search();
        },
        stairItemSvg(index) {
            return this.stairItemList[index].svg;
        },
        getSeniorSvg(index) {
            return this.seniorSvgList[index].svg;
        },
        //点击标号跳转到对应的位置
        clickPlot(item, event) {
            const plotList = this.TB.DATAPASSAGE("plotManage", "treeData");
            plotList[0].children.forEach((treeView, indexView) => {
                if (treeView.children.length > 0) {
                    treeView.children.forEach((treePlot, indexPlot) => {
                        if (item.id === treePlot.id) {
                            let indexs = [0, indexView];
                            let treeIndex = [...indexs, indexPlot];
                            this.TB.METHODPASSAGE("plotManage","treeRowClick",false,indexs,item,treeIndex,plotList);
                        }
                    });
                }
            });
        },
    },
};
</script>
  
<style  scoped lang="scss">
.elDatePicker {
    margin: 0 !important;
    transform: scale(0.9);
    width: 400px !important;
    height: 36px !important;
}
.seniorSearchWrapper {
    .seniorSearchItem {
        margin-top: 10px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        font-size: 14px;
        color: #000000;
        .qtSelectWrapper {
            width: 200px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            .qtSelect {
                height: 28px;
                margin-left: 8px;
                flex: 1;
            }
            button {
                margin-left: 8px;
                height: 24px;
                width: 40px;
                padding: 2px;
                border-radius: 5px;
                font-size: 12px;
                border: #303030 solid 1px;
                padding: 0px;
                &:hover {
                    cursor: pointer;
                }
            }
        }
    }
    .seniorSearchInfo {
        padding-top: 10px;
        .loading {
            width: 90%;
            height: 100px;
            margin: 0 auto;
        }
        .seniorSearchItemChilren {
            
            display: flex;
            align-items: center;
            padding-left: 26px;
            color: #292929;
            font-size: 15px;
            .qtBarCloseBtn {
                width: 16px;
                height: 16px;
            }
            .childrenNameWrapper {
                overflow: hidden;
                white-space: nowrap;
                text-overflow: ellipsis;
                width: 90%;
                padding: 8px 4px;
                &:hover {
                    background-color: #f2f2f2;
                }
            }
        }
        width: 100%;
        background-color: #fff;
        height: 300px;
        margin-top: 10px;
        border: #7f7f7f solid 1px;
        &::-webkit-scrollbar {
            width: 6px;
        }
        &::-webkit-scrollbar-thumb {
            background: #cdcdcd;
        }
        overflow-y: auto;
        .seniorSearchItemTitle {
            color: #000;
            font-weight: bold;
            display: flex;
            align-items: center;
            padding: 2px 10px;
            .ExpandBtnWrapper {
                width: 18px;
                height: 18px;
                display: flex;
                justify-content: center;
                align-items: center;
            }
            .seniorSearchItemName {
                display: flex;
                padding: 4px 8px;
                background-color: #e2eaf5;
                width: 95%;
                align-items: center;
                position: relative;
                .btnWrapper {
                    position: absolute;
                    right: 10px;
                    font-size: 12px;
                    display: flex;
                    align-items: center;
                    font-weight: normal;
                    cursor: pointer;
                }
            }
            .treeExpandBtn {
                width: 6px;
                height: 6px;
                border-left: 1px solid #303030;
                border-top: 1px solid #303030;
                margin: 2px 5px 0 0;
                cursor: pointer;
                transform-origin: center;
            }
        }
    }
}
.seniorSearchIcon {
    width: 22px;
    height: 22px;
    border-radius: 5px;
    background-color: #e7e7e7;
    border: #666666 solid 1px;
    :hover {
        cursor: pointer;
    }
}
#toponymicServices {
    border: #a3a3a3 solid 1px;
    box-sizing: border-box;
    padding: 4px 10px;
    position: fixed;
    right: 60px;
    top: 100px;
    user-select: none;
    z-index: 1;
    display: flex;
    width: 284px;
    background-color: #f3f3f3;
}
.serveSearch {
    width: 100%;
    background: #f3f3f3;
}
.searchContent {
    display: flex;
    align-items: center;
    grid-gap: 10px;
}
.searchSelect {
    display: flex;
    align-items: center;
    height: 100%;
    position: relative;
    .searchIcon {
        cursor: pointer;
        position: absolute;
        top: calc(50% - 10px);
        right: 15px;
    }
    .clearWordIcon {
        cursor: pointer;
        position: absolute;
        top: calc(50% - 9px);
        right: 32px;
        // ::v-deep svg {
        //     width: 8%;
        //     height: 8%;
        // }
    }
    .clearIcon {
        cursor: pointer;
        position: absolute;
        top: -5px;
        right: -295px;
        ::v-deep svg {
            width: 6%;
            height: 6%;
        }
    }
}
.qtTextInput {
    box-sizing: border-box;
    height: 30px;
    width: 220px;
    margin-right: 4px;
    font-size: 12px;
}

.searchInfo {
    overflow: auto;
    background: #fff;
    width: 100%;
    border: 1px solid #a2a2a2;
    margin-top: 10px;
    box-sizing: border-box;
    padding: 10px 5px 10px 10px;
    .stairItem {
        .stairItemTitle {
            display: flex;
            align-items: center;
            .treeExpandBtn {
                width: 6px;
                height: 6px;
                border-left: 1px solid #303030;
                border-top: 1px solid #303030;
                margin: 2px 5px 0 0;
                cursor: pointer;
            }
            .titleType {
                font-weight: 600;
                background: #e2eaf5;
                width: 90%;
                padding: 3px 0;
                margin-top: 5px;
                cursor: pointer;
            }
        }
    }
}
.infoList {
    flex: 1;
    display: flex;
    //   flex-direction: column;
    align-items: center;
    //   width: 100%;
    margin-left: 15px;
    .qtBarCloseBtn {
        margin-top: 4px;
    }
}
.infoList > .items {
    width: 100%;
    height: 36px;
    display: flex;
    font-size: 14px;
    font-weight: 500;
    align-items: center;
    padding-left: 5px;
    box-sizing: border-box;
}
.infoList:last-child > .items {
    border: 0;
}
.infoList > .items:hover {
    background: #f3f3f3;
    cursor: pointer;
}
.loading {
    height: 80px;
    width: 100%;
}
.mapMeasureRight {
    // width: 20px;
    // height: 20px;
    position: absolute;
    right: -23px;
    top: calc(50% - 15px);
    // background: #f0f3f5;
    // transform: rotate(45deg);
    // border-top: 1px solid #c6c4c5;
    // border-right: 1px solid #c6c4c5;
}
::v-deep .qtClose {
    right: -20px !important;
    top: -10px;
}
</style>
