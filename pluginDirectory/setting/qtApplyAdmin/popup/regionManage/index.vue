<template>
    <div class="qtRegionManageDialogWrapper"  v-drag>
        <div class="qtRegionManagetitle">
            区域管理
            <div class="closeBtn" v-html="svgConfig.closeBtn" @click="close"></div>
        </div>
        <div @mousedown.stop>
            <div class="qtRegionManageTreeContainer">
                <qtRegionManageTree
                    class="qtRegionManageTree"
                    :treeData="treeData"
                    :selectList="selectList"
                    :RM="RM"
                    :showIds="showIds"
                    @treeEvent="treeEvent"
                />
                <button class="qtRegionManagetBtn" @click="openDialog">新建区域</button>
            </div>
            <newRegionDialog
                class="newRegionDialog"
                ref="newRegionDialog"
                v-if="isShowNewRegionDialog"
                :RM="RM"
                :dialogType="dialogType"
                :formData="formData"
                @showRegions='showRegions'
            />
            <qtRegionManageContextMenu :RM="RM" @updateData="updateData" @removeRegion='removeRegion' />
        </div>
    </div>
</template>
<script>
import pluginsManager from "@p/js/manager";
import qtRegionManageContextMenu from "./qrRegionManageContextMenu.vue";
import qtRegionManageTree from "./qtRegionManageTree.vue";
import svgConfig from "@p/svgConfig";
import newRegionDialog from "./newRegionDialog.vue";

export default {
    name: "qtRegionManageDialog",
    components: {
        qtRegionManageTree,
        newRegionDialog,
        qtRegionManageContextMenu,
    },
    data() {
        return {
            showIds: [],
            isShowNewRegionDialog: false,
            dialogType: "新建",
            formData: { categoryId: "", name: "", geoJson: "", type: 1},
            isShowNewRegion: true,
            svgConfig,
            treeData: [],
            selectList: [],
        };
    },
    created() {
        this.init();
        this.RM.on("clickInforChange", (e) => {
            this.changeShowIds(e)
        });
    },
    watch: {
        treeData(newVal, oldVal) {
            if (oldVal.length == 0) {
                this.showIds = this.getShowIds();
                this.showRegions(this.showIds);
            }
        },
    },
    methods: {
        init() {
            this.regionObj = {};
            this.RM = pluginsManager.addClass({
                REQUEST: this.http,
                URLCONFIG: this.baseUrl,
                CLASS: "regionManage",
            });
            this.RM.on("listTreeAreaChange", (e) => {
                this.treeData = JSON.parse(JSON.stringify(e)) ;
            });
            this.RM.refreshTree();
        },
        close(){
            for (const key in this.regionObj) {
                this.regionObj[key].remove()
            }
            this.$emit("close")
        },
        //删除区域时删除页面绘制的区域
        removeRegion(id){
            this.regionObj[id].remove()
            delete this.regionObj[id]
        },
        //组件加载时，获取所有的id或坐标点
        getShowIds() {
            const showIds = [];
            this.treeData.map((item) => {
                if (item.children.length) {
                    item.children.map((childrenItem) => {
                        childrenItem.show = false
                        showIds.push({id: childrenItem.id,controlPoints: JSON.parse(childrenItem.geoJson),});
                    });
                }
            });
            return showIds;
        },
        //组件加载时，将区域绘制页面上
        showRegions(idArr) {
            if(idArr.lentgh===0){
                return
            }
            idArr.map((item) => {
                this.regionObj[item.id] = this.drawRegion(item.controlPoints);
                // console.log(this.regionObj[item.id].visible );
                this.regionObj[item.id].visible = false
            });
        },
        //往地图上绘制区域
        drawRegion(controlPoints) {
            const style = {
                id: this.RM.U.uuid(),
                plotType: "polygon",
                styles: [
                    {
                        name: "2D样式",
                        rtti: "QT2DStyleNode",
                        visible: true,
                        options: {
                            "layer-opacity": 1,
                        },
                        children: [
                            {
                                rtti: "QTFillColorStyle",
                                options: {
                                    visible: true,
                                    "fill-color": "#FF0000",
                                    "fill-opacity": 0.5,
                                },
                            },
                        ],
                    },
                ],
                controlPoints: controlPoints,
                attributes: {},
                baseZoom: this.RM.MS.getDrawPlotZoom(),
            };
            const o = new QTMap.QTMapObject(this.RM.MS,Object.assign({}, style));
            o.addToMap();
            return o;
        },
        updateData({ type, val }) {
            this[type] = val;
        },
        openDialog() {
            this.dialogType = "新建";
            this.formData = {
                categoryId: "",
                name: "",
                geoJson: "",
                type: 0,
            };
            this.isShowNewRegionDialog = true;
        },
        treeEvent({ type, val }) {
            if (this[type]) {
                this[type](val);
            } else {
                console.warn(`当前组件中没有${type}方法`);
            }
        },
        nodeClick({ e, item, index }) {
            if (item.children) {
                return;
            }
            if (!e.ctrlKey) {
                this.selectList = [];
            }
            this.selectList.push(item);
        },
        //显示/隐藏
        changeShowIds ({ item }) {
            item.show = !item.show
            this.showIds.map((i, index) => {
                if (i.id == item.id) {
                    this.showIds.splice(index, 1);
                }
            });
            if (!item.show) {
                this.regionObj[item.id].visible = false;
            } else {
                this.showIds.push({id: item.id,controlPoints: JSON.parse(item.geoJson),});
                this.regionObj[item.id].visible = true;
            }
        },
    },
};
</script>

<style lang='scss' scoped>
.qtRegionManageDialogWrapper {
    user-select: none;
    width: 300px;
    height: 600px;
    background-color: #f1f1f1;
    border: #7d7d7d solid 1px;
    .qtRegionManageTreeContainer {
        width: 85%;
        margin: 0 auto;
        margin-top: 20px;
        .qtRegionManageTree {
            width: 100%;
            height: 450px;
            background-color: #fff;
            overflow-y: auto;
            &::-webkit-scrollbar {
                background-color: #dadada;
                width: 5px;
                height: 2px;
            }

            &::-webkit-scrollbar-thumb {
                background: #c4c4c4;
            }
        }
    }
    .qtRegionManagetitle {
        width: 100%;
        height: 38px;
        background-color: #284977;
        font-size: 18px;
        color: #ffffff;
        display: flex;
        align-items: center;
        box-sizing: border-box;
        justify-content: space-between;
        padding: 0px 8px;
        .closeBtn {
            width: 20px;
            height: 20px;
            cursor: pointer;
        }
    }
    .qtRegionManagetBtn {
        width: 120px;
        height: 30px;
        border: 1px solid #4d4d4d;
        background: #e6e6e6;
        border-radius: 6px;
        cursor: pointer;
        user-select: none;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 0 20px;
        margin-top: 20px;
    }
}
</style>