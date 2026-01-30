<template>
  <div class="statellite-sh-panel">
    <el-tree
      :data="treeData"
      @check="handleNodeCheck"
      @node-click="nodeHandleClick"
      show-checkbox
      default-expand-all
      node-key="id"
      ref="tree"
      highlight-current
      :props="defaultProps"
      :default-checked-keys="checkedKeys"
      :check-strictly="false"
      class="filterText"
    ></el-tree>
    <!-- 卫星树 -->
    <div class="monitoringSituationFooter">
      <div class="monitoringSituationFooterList">
        <div
          class="monitoringSituationFooterItem"
          v-for="item in MST"
          :key="item.id"
          :class="{ active: btnCheckedsId.includes(item.id), disabled: item.id == 0 && disabledSateBtn }"
          @click="evClickItem(item.id)"
        >
          <div
            class="monitoringSituationFooterItemIcon"
            v-html="svgConfig[item.icon]"
          ></div>
          <div class="monitoringSituationFooterItemName">{{ item.name }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapTool } from "./mapTool.js";
import * as satelliteApi from "./satellite.js";
import axios from "axios";
import svgConfig from "@p/svgConfig";
import { MST } from "./satelliteConst.js";

// let _satelliteApi = null;
let satelliteIds = ['redTeam', 'blueTeam', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21'];
export default {
  name: "qtStatelliteSH",
  props: {
    zIndex: {
      type: Number,
      default: 10,
    },
    isNebula: { // 默认显示卫星非星云模式: false（刘扬）
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      svgConfig,
      satelliteData: [],
      title: "卫星树",
      treeData: [],
      beamShow: true,
      orbitShow: true,
      heatShow: true,
      checkedKeys: [],
      btnCheckedsId: [], //底部复选按钮选项
      selectSatelliteArr: [], //已选中的卫星对象
      defaultProps: {
        children: "children",
        label: "label",
      },
      switchVisible: true,
      disabledSateBtn : false,
      MST,
      _satelliteApi: {},
      plotMap: new Map(),
      bufferList: [],
      timer: null,
    };
  },
  async mounted() {
    this.checkedKeys = ['redTeam', 'blueTeam'];
  },
  destroyed() {},
  methods: {
    // 清空上图数据
    clearMap(){
      this.beamShow = true;
      this.orbitShow = true;
      this.checkedKeys = [];
      this.btnCheckedsId = [];
      this.hideStatellite();
      this._satelliteApi.destroyHeatMap();
    },
    // 获取上图数据
    getMapData(){
      // this.testVal = {btnCheckedsId:this.btnCheckedsId,checkedKeys:this.checkedKeys}
      return {btnCheckedsId:this.btnCheckedsId,checkedKeys:this.checkedKeys}
    },
    // 上图数据回显
    setMapData({btnCheckedsId,checkedKeys}){
      // btnCheckedsId = this.testVal.btnCheckedsId//[0,1,2,3,4,5]
      // checkedKeys = this.testVal.checkedKeys
      if(!btnCheckedsId.includes(0)) return
      btnCheckedsId = btnCheckedsId.filter(id => id !== 0)
      this.evClickItem(0,checkedKeys)
      
      const loadInterval = setInterval(()=>{
        if(!this.disabledSateBtn){
          clearInterval(loadInterval)
          btnCheckedsId.forEach(id=>this.evClickItem(id))
          // this.$refs.tree.setCheckedKeys(checkedKeys)
          this.handleNodeCheck()
        }
      },400)
    },
    /**
     * @param fn 事件触发的回调函数
     * @param delay 延迟时间
     * @description 防抖
     */
    debounce(fn, delay = 100){
      let timer = null;

      return function () {
        if(timer) {
          clearTimeout(timer);
        }
        timer = setTimeout(() => {
          fn.apply(this, arguments);
          timer = null;
        }, delay);
      }
    },
    /**
     * @description 节流 
     * @param cb 
     * @param t 
     */
    trottle(cb, t) {
      let isFirst = true, timerId = null;
      return function () {
        if(isFirst) {
          cb();
          let execDate = +new Date();
          isFirst = false;
        } else {
          const currentDate = +new Date();
          if (currentDate - execDate >= t) {
            cb();
            execDate = +new Date();
          } else {
            timerId && clearTimeout(timerId);
            const timeWait = t - (+new Date() - execDate);
            timerId = setTimeout(() => {
              cb();
              execDate = +new Date();
            }, timeWait);
          }
        }
      }
    },
    /**
     * @author liuy
     * @description 底部 UI 按钮的复选和反选
     * @param operationItemId 
     */
    evClickItem(operationItemId,checkedKeys = ['redTeam', 'blueTeam']) {
      if (!this.btnCheckedsId.includes(0) && !this.btnCheckedsId.length && operationItemId !== 0) { // 当选中的按钮中没有"卫星显隐"按钮时，清空之前所选按钮状态
        this.$message({
          message: '请先点击"卫星显隐"按钮',
          type: 'warning'
        });
        return;
      }
      if (this.disabledSateBtn) {
        this.$message({
          message: '卫星数据正在渲染，请稍后操作！',
          type: 'warning'
        });
        return;
      }
      if (this.btnCheckedsId.includes(operationItemId)) {
        this.btnCheckedsId = this.btnCheckedsId.filter(
          (v) => v !== operationItemId
        );
      } else {
        this.btnCheckedsId.push(operationItemId);
      }
      switch (operationItemId) {
        case 0: //显示隐藏卫星
          if (this.btnCheckedsId.includes(operationItemId)) {
            this.disabledSateBtn = true;
            this.checkedKeys = checkedKeys;
            this.showStatellite();
          } else {
            this.beamShow = true;
            this.orbitShow = true;
            this.checkedKeys = [];
            this.btnCheckedsId = [];
            this.hideStatellite();
            this._satelliteApi.destroyHeatMap();
          }
          break;
        case 1: //显示隐藏卫星光束
          this.showHidden({typeName: "beam"});
          break;
        case 2: //显示隐藏卫星轨道
          this.showHidden({typeName: "orbit"});
          break;
        case 3:  //显示隐藏广告牌 Label
          this._satelliteApi.setVisibleLabels(this.btnCheckedsId.includes(operationItemId));
          break;
        case 4: //显示隐藏红色热力图
          this.showHidden({typeName: "heat", camp: "red", isVisibleHeatMap: this.btnCheckedsId.includes(operationItemId)});
          break;
        case 5: //显示隐藏蓝色热力图
          this.showHidden({typeName: "heat", camp: "blue", isVisibleHeatMap: this.btnCheckedsId.includes(operationItemId)});
          break;
        case 6: // 显示隐藏打击塔
            if(this.btnCheckedsId.includes(operationItemId)){
                this.showBlowPlots();
            }else{
                this.hideBlowPlots();
            }
        default:
          break;
      }
    },
    /**
     * 隐藏打击塔数据
     */
    hideBlowPlots(){
        let features = [...this.plotMap.values()];
        for(let i = 0; i < features.length; i++){
            let feature = features[i];
            feature.remove();
        }
        clearInterval(this.timer)
    },
    /**
     * 获取打击塔的数据并添加到地图上
     */
    async showBlowPlots(){
        let url = "data/statellite/sh/plots.json";
        let ret = await axios.get(url);
        let plots = ret.data.plots;
        for(let i = 0; i < plots.length; i++){
            let plot = plots[i];
            let style= {
                plotType: "point",
                styles:[
                    {
                       "rtti": "QTSymbolStyle",
                        "options": {
                            "visible": true,
                            "type":"10:" + plot.code,
                            "color": plot.color,
                            "width": 14.2,
                            "height": 36.23
                        },
                    }
                ],
                controlPoints:[plot.longitude, plot.latitude],
                fixScreenSize: true
            }
            let feature = new QTMap.QTMapObject(mapSDK,style);
             feature.geometryImmutable = true;
             let turfPoint = turf.point([plot.longitude, plot.latitude]);
             let buffer = turf.buffer(turfPoint, 500);
             buffer.properties.featureId = feature.id;
            this.bufferList.push(buffer);
            this.plotMap.set(feature.id, feature);
            feature.addToMap();
        }
        this.timer = setInterval(() => {
            let satelliteList = this._satelliteApi.getSatelliteList();
            for(let key in satelliteList){
                let point = satelliteList[key];
                 let cartographic = Cesium.Cartographic.fromCartesian(point.position);
                 let lng = Cesium.Math.toDegrees(cartographic.longitude);
                 let lat = Cesium.Math.toDegrees(cartographic.latitude);
                 let turfPoint = turf.point([lng, lat]);
                 this.isBlowSatellite(turfPoint, point);
            }
            // satelliteList.forEach(item =>{
            //     let cartographic = Cesium.Cartographic.formCartesian(item.position);
                
            // })
        }, 3000);
    },
    /**
     * 判断是否进行打击
     */
    isBlowSatellite(point, wxPoint){
        for(let i = 0; i < this.bufferList.length; i++){
            let buffer = this.bufferList[i];
            let isBlow = turf.booleanPointInPolygon(point, buffer);
            if(isBlow){
                debugger
            }
        }
    },
    /**
     * @author liuy
     * @description 隐藏全部卫星
     */
    async hideStatellite() {
      await this._satelliteApi.cancelAnimation();
      await this.setHideWxTreeData();
    },
    /**
     * @author liuy
     * @description 显示所有卫星
     */
    async showStatellite() {
      await this.getAllJSONData();
      await this.setWxTreeData();

      mapTool.sdkLoaded(() => {
        this._satelliteApi = new satelliteApi.SpaceClass(mapSDK, this.isNebula);  // 默认显示星云模式: true（刘扬）
        this._satelliteApi.setVisibleLabels(this.btnCheckedsId.includes(3)); // 默认隐藏广告牌
        setTimeout(() => {
          this.disabledSateBtn = false;
        }, 1000);
      });
    },
    async getAllJSONData() {
      let url = "data/statellite/sh/getTsjson.json";
      let ret = await axios.get(url);
      this.satelliteData = ret;
      window.satelliteJson = ret.data;
    },
    // 获取所有树的节点
    getAllNodeKeys(data) {
      for (let item of data) {
        if (item.children && item.children.length > 0) {
          this.getAllNodeKeys(item.children);
        }
      }
    },
    /**
     * @author liuy
     * @description 对象数组去重
     */
    removeDuplicates(arr) {
      const uniqueArr = [...new Map(arr.map(item => [item.id, item])).values()];
      return uniqueArr;
    },
    /**
     * @author liuy
     * @description 获取单个卫星对象数据
     * @param treeData 
     * @param id 
     */
    getSingalSatellite(treeData, id) {
      if (Array.isArray(treeData) && !treeData.length) {
        return [];
      } else if(Array.isArray(treeData)) {
        for (let i = 0; i < treeData.length; i++) {
          if (treeData[i].id !== id) {
            //遍历子节点
            if (treeData[i].children && treeData[i].children.length > 0) {
              for (let item of treeData[i].children) {
                const currentItem = this.getSingalSatellite(item, id);
                if(currentItem) return currentItem;
              }
            }
          }
        }
      } else {
        if (treeData.id === id) {
          return treeData;
        } else {
          //遍历子节点
          if (treeData.children && treeData.children.length > 0) {
            for (let item of treeData.children) {
              const currentItem = this.getSingalSatellite(item, id);
              if(currentItem) return currentItem;
            }
          }
        }
      }
      return undefined;
    },
    /**
     * @author liuy
     * @description 收集获取树上所有卫星 id 存入一维数组
     * @param data 
     * @param treeDataIds 
     */
    recursionTreeData(data, treeDataIds = []) {
      treeDataIds.push(data.id);
      if (data.children && data.children.length) {
        data.children.forEach(v => {
          treeDataIds.push(v.id);
        })
        this.recursionTreeData(data.children, treeDataIds);
      }
      return treeDataIds;
    },
    // 树点击事件
    async handleNodeCheck(data, object) {
      let oldCheckeys = JSON.parse(JSON.stringify(satelliteIds));
      let checkedKeys = this.$refs.tree.getCheckedKeys();
      checkedKeys.forEach(v => {
        oldCheckeys = oldCheckeys.filter(ov => ov !== v);
        this._satelliteApi.makeEntityVisible(v, checkedKeys.includes(v));
        let currentItem = this.getSingalSatellite(this.treeData, v); // 在这儿递归获取树上已选中结点收集到数组
        if (currentItem) {
          currentItem.checked = true;
          this.selectSatelliteArr.push(currentItem);
        }
      });
      oldCheckeys.forEach(v => {
        this._satelliteApi.makeEntityVisible(v, checkedKeys.includes(v));
        let currentItem = this.getSingalSatellite(this.treeData, v);
        if (currentItem) {
          currentItem.checked = false;
        }
      });
      if (checkedKeys.length > 0) {
        this.selectSatelliteArr = this.removeDuplicates(this.selectSatelliteArr);
        this.selectSatelliteArr = this.selectSatelliteArr.filter(v => v.checked == true);
      } else {
        this.selectSatelliteArr = [];
      }
      let isRedSatellite = this.selectSatelliteArr.some(item => item.flag == 'red');
      let isBlueSatellite = this.selectSatelliteArr.some(item => item.flag == 'blue');
      if (!checkedKeys.includes("redTeam") && !isRedSatellite) { // 红色热力图根据红色卫星是否选中来显隐
        this._satelliteApi.hideHeat("red");
        this.btnCheckedsId = this.btnCheckedsId.filter(v => v !== 4);
      }
      if (!checkedKeys.includes("blueTeam") && !isBlueSatellite) { // 蓝色热力图根据蓝色卫星是否选中来显隐
        this._satelliteApi.hideHeat("blue");
        this.btnCheckedsId = this.btnCheckedsId.filter(v => v !== 5);
      }
      if (checkedKeys.includes("redTeam") && this.btnCheckedsId.includes(4)) {
        this._satelliteApi.showHeat("red");
      }
      if (checkedKeys.includes("blueTeam") && this.btnCheckedsId.includes(5)) {
        this._satelliteApi.showHeat("blue");
      }
      this.checkedKeys = checkedKeys;
    },
    nodeHandleClick(data, checked) {
      this._satelliteApi.flyTo(data.id);
    },
    // 初始化TreeData
    initTreeData(){
      return [
        {
          label: "红方",
          id: "redTeam",
          chceked: false,
          flag: "red",
          children: [
            { label: "无", id: "10", children: [], checked: false, flag: "red" },
            { label: "低轨", id: "11", children: [], checked: false, flag: "red" },
            { label: "中轨", id: "12", children: [], checked: false, flag: "red" },
            { label: "高轨", id: "13", children: [], checked: false, flag: "red" },
            { label: "不在轨", id: "14", children: [], checked: false, flag: "red" },
            { label: "其他", id: "15", children: [], checked: false, flag: "red" },
          ],
        },
        {
          label: "蓝方",
          id: "blueTeam",
          chceked: false,
          flag: "blue",
          children: [
            { label: "无", id: "16", children: [], checked: false, flag: "blue" },
            { label: "低轨", id: "17", children: [], checked: false, flag: "blue" },
            { label: "中轨", id: "18", children: [], checked: false, flag: "blue" },
            { label: "高轨", id: "19", children: [], checked: false, flag: "blue" },
            { label: "不在轨", id: "20", children: [], checked: false, flag: "blue" },
            { label: "其他", id: "21", children: [], checked: false, flag: "blue" },
          ],
        },
      ]; 
    },
    // 设置卫星数数据
    setWxTreeData() {
      this.treeData = [];
      let treeData = this.initTreeData();

      const idOrderDict = {
        // id:下标
        0: 0,
        1: 1,
        2: 2,
        3: 3,
        4: 4,
      };
      this.satelliteData.data.data.forEach((itemData) => {
        itemData.HFWX.forEach((hfItem) => {
          satelliteIds.push(hfItem.ZBNM);
          if (Object.keys(idOrderDict).includes(hfItem.GDLX)) {
            treeData[0].children[idOrderDict[hfItem.GDLX]].children.push({
              ...hfItem,
              id: hfItem.ZBNM,
              label: hfItem.HTQMC || hfItem.ZWMC,
              checked: false,
              flag: 'red'
            });
          } else {
            treeData[0].children[5].children.push({
              ...hfItem,
              id: hfItem.ZBNM,
              label: hfItem.HTQMC || hfItem.ZWMC,
              checked: false,
              flag: 'red'
            });
          }
        });
        itemData.LFWX.forEach((lfItem) => {
          satelliteIds.push(lfItem.ZBNM);
          if (Object.keys(idOrderDict).includes(lfItem.GDLX)) {
            treeData[1].children[idOrderDict[lfItem.GDLX]].children.push({
              ...lfItem,
              id: lfItem.ZBNM,
              label: lfItem.HTQMC || lfItem.ZWMC,
              checked: false,
              flag: 'blue'
            });
          } else {
            treeData[1].children[5].children.push({
              ...lfItem,
              id: lfItem.ZBNM,
              label: lfItem.HTQMC || lfItem.ZWMC,
              checked: false,
              flag: 'blue'
            });
          }
        });
      });
      this.treeData = treeData;
    },
    setHideWxTreeData() {
      let treeData = [];
      this.satelliteData.data.data.forEach((itemData) => {
        itemData.HFWX.forEach((hfItem) => {
          this._satelliteApi.destroySatellite(hfItem.ZBNM);
        });
        itemData.LFWX.forEach((lfItem) => {
          this._satelliteApi.destroySatellite(lfItem.ZBNM);
        });
      });
      // this._satelliteApi.destroySatellite();
      this.treeData = treeData;
    },
    // setTreeData() {
    //   const treeData = [];

    //   // 第一层级按照这个分类
    //   const oneLevel = [
    //     { selectedField: "HFWX", label: "红方2", id: "red" },
    //     { selectedField: "LFWX", label: "蓝方", id: "blue" },
    //   ];

    //   // 第二层级的分类
    //   const twoLevel = [
    //     { selectedField: "WXLX", label: "3", id: "3wxlx" },
    //     { selectedField: "WXLX", label: "4", id: "4wxlx" },
    //   ];
    //   const threeLevel = [
    //     { selectedField: "WXLX", label: "3", id: "3wxlx" },
    //     { selectedField: "WXLX", label: "4", id: "4wxlx" },
    //   ];

    //   // 先把红方、蓝方分别收集起来
    //   oneLevel.forEach((onLevelItem) => {
    //     const firstLevelItem = {
    //       id: onLevelItem.id,
    //       label: onLevelItem.label,
    //       children: [],
    //     };

    //     // 此处收集的的只是红方或蓝方里面没有再分类的卫星
    //     satelliteJson.data.forEach((dataItem) => {
    //       dataItem[onLevelItem.selectedField].forEach((satellite) => {
    //         firstLevelItem.children.push({
    //           ...satellite,
    //           id: satellite.ZBNM,
    //           label: satellite.HTQMC || satellite.ZWMC,
    //         });
    //       });
    //     });

    //     const secondChildren = [];

    //     // 根据第二层级分类标准，再分
    //     twoLevel.forEach((twoLevelItem) => {
    //       const secondLevelItem = {
    //         id: twoLevelItem.id,
    //         label: twoLevelItem.label,
    //         children: [],
    //       };
    //       secondLevelItem.children = firstLevelItem.children.filter(
    //         (satellite) => satellite.WXLX === parseInt(twoLevelItem.id) + ""
    //       );

    //       // 如果是蓝方，再根据国家分类
    //       if (onLevelItem.id === "blue") {
    //         // todo
    //       }
    //       secondChildren.push(secondLevelItem);
    //     });
    //     firstLevelItem.children = secondChildren;
    //     treeData.push(firstLevelItem);
    //   });

    //   console.log("satelliteJson treeData", treeData);
    //   this.treeData = treeData;
    // },

    showHidden({typeName, camp = undefined, isVisibleHeatMap = false}) {
      // this._satelliteApi.addLine()
      switch (typeName) {
        case "beam":
          if (this.beamShow) {
            this._satelliteApi.show(typeName);
            this.beamShow = false;
          } else {
            this._satelliteApi.hide(typeName);
            this.beamShow = true;
          }
          break;
        case "orbit":
          if (this.orbitShow) {
            this._satelliteApi && this._satelliteApi.show(typeName);
            this.orbitShow = false;
          } else {
            this._satelliteApi && this._satelliteApi.hide(typeName);
            this.orbitShow = true;
          }
          break;

        case "heat":
          if (camp === "red") {
            let isRedSatellite = this.selectSatelliteArr.some(item => item.flag == 'red');
            if ((isRedSatellite && isVisibleHeatMap) || (this.checkedKeys.includes("redTeam") && isVisibleHeatMap)) {
              this._satelliteApi.showHeat("red");
            } else {
              this._satelliteApi.hideHeat("red");
            }
          } else if (camp === "blue") {
            let isBlueSatellite = this.selectSatelliteArr.some(item => item.flag == 'blue');
            if ((isBlueSatellite && isVisibleHeatMap) || (this.checkedKeys.includes("blueTeam") && isVisibleHeatMap)) {
              this._satelliteApi.showHeat("blue");
            } else {
              this._satelliteApi.hideHeat("blue");
            }
          }
          case 'blow':

          break;
      }
    },

    hide(name) {
      //orbit=>轨道, satellite=>卫星点, beam=>波束
      this._satelliteApi.hide(name);
    },
    show(name) {
      this._satelliteApi.show(name);
    },

    /**
     * 显示热力图
     */
    showHeat() {
      this._satelliteApi.showHeat();
    },

    /**
     * 隐藏热力图
     */
    hideHeat() {
      this._satelliteApi.hideHeat();
    },

    close() {
      this.$emit("close", { panelKey: this.panelKey });
    },
    openDia() {
      this.$emit("openDia");
      this.switchVisible = !this.switchVisible;
    },
  },
};
</script>

<style lang="scss" scoped>
.statellite-sh-panel {
  position: relative;
  overflow: hidden;
  height: 100%;
  .filterText {
    position: relative;
    // height: calc(100% - 138px);
    height:  calc(100% - 100px);
    overflow: auto;
  }
  .monitoringSituationFooter {
    margin: 10px auto 0;
    width: 100%;
    .monitoringSituationFooterList {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      flex-wrap: wrap;
      gap: 2px;
      .monitoringSituationFooterItem {
        background: #e6e6e6;
        border: 1px solid #737373;
        border-radius: 6px;
        display: flex;
        justify-content: space-evenly;
        align-items: center;
        cursor: pointer;
        user-select: none;
        width: 32%;
        margin: 5px 0px;
        font-size: 14px;
        .monitoringSituationFooterItemIcon {
          margin-top: 3px;
          width: 28px;
          height: 28px;
        }
      }
      .active {
        background: #d0eefe;
      }
      .disabled {
        // pointer-events: none;
        opacity: 0.6;
        user-select: none;
        cursor: not-allowed;
        background: rgba(255, 255, 255, 0.5);
      }
    }
  }
}
</style>
