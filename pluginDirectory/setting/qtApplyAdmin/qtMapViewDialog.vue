<template>
    <div class="qtMapViewDialogWrapper">
        <div @click="menuClick('new')">新建视图</div>
        <div @click="menuClick('resetName')" v-if="!nodeInfo.children&&nodeInfo.dataType===1">重命名</div>
        <div @click="menuClick('update')" v-if="!nodeInfo.children&&nodeInfo.dataType===1">更新当前视图</div>
        <div @click="menuClick('delete')" v-if="!nodeInfo.children&&nodeInfo.dataType===1">删除视图</div>
    </div>
</template>
<script>
import pluginsManager from "@p/js/manager";

export default {
    name: "qtMapViewDialog",
    props: ["http", "baseUrl"],
    data() {
        return {
            addScenarioData:{},
            nodeInfo: {},
            nodeEdit: false,
            selectList: [],
        };
    },
    created() {
        this.TB = pluginsManager.addClass({ 
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'toolbar'
        })
        this.MV = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: "mapViewAdmin",
        });
        this.MV.on("nodeInfoChange", (e) => {
            this.nodeInfo = e;
        });
        this.MV.on("nodeEditChange", (e) => {
            this.nodeEdit = e;
        });
        this.MV.on("selectListChange", (e) => {
            this.selectList = e;
        });
    },
    methods: {
        //菜单点击事件
        menuClick(value) {
            switch (value) {
                case "new":
                    const obj = { name: "新的视图", listType: this.nodeInfo.children ? this.nodeInfo.id : this.nodeInfo.type };
                    this.addScenarioSave(obj)
                    break;
                case "resetName":
                    this.MV.changeClassData('nodeEdit',true);
                    break;
                case "update":
                    this.addScenarioSave({ id: this.nodeInfo.id, name: this.nodeInfo.name });
                    break;
                case "delete":
                    const selectListIds = this.selectList.map((i) => {
                        return i.id;
                    });
                    this.MV.deleteViews(selectListIds);
                    break;
            }
        },
        addScenarioSave (item) {
            let mapData = {};
            if (this.MV.MS._extension.solar && this.MV.MS._extension.solar.engine && this.MV.MS._extension.solar.engine._isEnterEarth === false) {
                // 宇宙视角
                mapData = this.MV.MS._extension.solar.engine.currentPosition;
                mapData["earth"] = false;
            } else {
                mapData = {
                center: [
                    this.MV.MS._coreMap._mapboxMap.getCenter().lng,
                    this.MV.MS._coreMap._mapboxMap.getCenter().lat,
                ],
                pitch: this.MV.MS._coreMap._mapboxMap.getPitch(),
                zoom: this.MV.MS._coreMap._mapboxMap.getZoom(),
                bearing: this.MV.MS._coreMap._mapboxMap.getBearing(),
                earth: true
                };
            }
                // if(this.addScenarioData.type === '单屏视图'){
                //     this.addScenarioData.type = "0"
                // }else{
                //     this.addScenarioData.type = this.addScenarioData.type.value
                //     if (this.addScenarioData.type !== '1' && this.addScenarioData.type !== '0') {
                //         this.addScenarioData.type = '2'
                //     }
                // }
            if(item.id){
                var obj={
                    id:item.id,
                    name:item.name,
                    type:item.listType,
                    geoLocation:JSON.stringify(mapData)
                }
            }else{
                var obj={
                    name:'新的视图',
                    type:item.listType,
                    geoLocation:JSON.stringify(mapData)
                } 
            }
            this.TB.H.viewSaveOrUpdate(obj).then((res) => {
                    if (res.data.code === 200) {
                        this.MV.viewListForChild();
                    }
            });
        },
    },
};
</script>

<style lang='scss' scoped>
.qtMapViewDialogWrapper {
    background-color: #fff;
    border: 1px solid #474747;
    padding: 6px;
    div {
        padding: 6px;
        &:hover {
            cursor: pointer;
        }
    }
    div:nth-child(2) {
        border-top: #989898 solid 1px;
    }
    div:nth-child(3) {
        border-bottom: #989898 solid 1px;
    }
}
  
</style>