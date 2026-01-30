<template>
  <div class="statellite-sh-panel">
    <!-- <el-input placeholder="输入关键字进行过滤" v-model="filterText"> </el-input> -->
    <el-tree
        class="filterText"
        :data="saveList"
        :props="defaultProps"
        default-expand-all
        ref="tree"
        @node-click="handleTreeClick"
      >
      </el-tree>
   <div class='btn-group'>
        <el-button type='primary' size="small" @click="()=>{}">button</el-button>
        <el-button type='primary' size="small" @click="updateData">显示地图</el-button>

   </div>
  </div>
</template>

<script>
import axios from "axios";
export default {
  name: "qtStatelliteSH",
  components: {},
  props: ["infoUrl", "bodyContent", "webSocketUrl"],
  data() {
    return {
      //baseInfoUrl:"test url",
      //bodyContent:"test bodyContent"
      defaultProps: {
        label: "name",
        children: "children",
      },
      satellite: [],
      saveList: [],
      treeData: [],
      filterText: "",
    };
  },
  watch: {
    filterText(val) {
      this.$refs.tree.filter(val);
    },
  },
  created() {},
  methods: {
    handleTreeClick(row){
        console.log('i am click ', row)
    },
    filterNode(value, data) {
      if (!value) return true;
      return data.label.indexOf(value) !== -1;
    },
    async loadData() {
      console.log("get data from, infoUrl = ", this.infoUrl);
      this.satellite = await axios.get(this.infoUrl);
      this.satellite = this.satellite.data;
      console.log("get data ok, satellite = ", this.satellite);
    },
    parseData() {
      let saveList = [];
      this.satellite.data.forEach((dataItem) => {
        // console.log(dataItem.HFFJ,'dataItem.HFFJ')
        saveList.push(
          ...dataItem.HFFJ.map((v) => {
            return {
              plotColor: "red",
              code: "10:101020603000",
              dataType: "HFFJ",
              lng: v.XHCS.CSWZJD,
              lat: v.XHCS.CSWZWD,
              name: v.XHCS.EQUIPMENTNAME,
            };
          })
        );
        // console.log(dataItem.LFFJ,'dataItem.LFFJ')
        saveList.push(
          ...dataItem.LFFJ.map((v) => {
            return {
              plotColor: "blue",
              code: "10:101020603000",
              dataType: "LFFJ",
              lng: v.XHCS.CSWZJD,
              lat: v.XHCS.CSWZWD,
              name: v.XHCS.EQUIPMENTNAME,
            };
          })
        );
        // console.log(dataItem.HFDDDD,'dataItem.HFDDDD')
        saveList.push(
          ...dataItem.HFDDDD.map((v) => {
            return {
              plotColor: "red",
              code: "10:101020301000",
              dataType: "HFDDDD",
              lng: v.BSWZ_JD,
              lat: v.BSWZ_WD,
              name: v.DDMC,
            };
          })
        );
        // console.log(dataItem.LFDDDD,'dataItem.LFDDDD')
        saveList.push(
          ...dataItem.LFDDDD.map((v) => {
            return {
              plotColor: "blue",
              code: "10:101020301000",
              dataType: "LFDDDD",
              lng: v.BSWZ_JD,
              lat: v.BSWZ_WD,
              name: v.DDMC,
            };
          })
        );
        // console.log(dataItem.HFJC,'dataItem.HFJC')
        saveList.push(
          ...dataItem.HFJC.map((v) => {
            return {
              plotColor: "red",
              code: "10:101020501000",
              dataType: "HFJC",
              lng: v.XHCS.CSWZJD,
              lat: v.XHCS.CSWZWD,
              name: v.XHCS.EQUIPMENTNAME,
            };
          })
        );
        // console.log(dataItem.LFJC,'dataItem.LFJC')
        saveList.push(
          ...dataItem.LFJC.map((v) => {
            return {
              plotColor: "blue",
              code: "10:101020501000",
              dataType: "LFJC",
              lng: v.XHCS.CSWZJD,
              lat: v.XHCS.CSWZWD,
              name: v.XHCS.EQUIPMENTNAME,
            };
          })
        );
      });
      this.saveList = saveList;

      //树列表
      let p = 0;
      this.treeData = saveList.map((v) => {
        return { id: p++, label: v.name, children: [] };
      });
      //    this.data = this.treeData;
      console.log("tree data = ", this.treeData);
    },
    updateData() {
      const plotBaseZoom = mapSDK.drawPlotZoom || 3;
      const labelColorDict = { red: "#000", blue: "#001" };
      const labelSize = 6;
      let symbolScale = 0.38;
      let plotList = [];
      let symbolOption = {};
      let labelOffset = [0, 0.8];

      this.saveList.forEach((v) => {
        if (["HFJC", "LFJC"].includes(v.dataType)) symbolScale = 0.3;
        if (v.name.includes("航空母舰"))
          symbolOption = { width: 50, height: 25 };
        const itemPlot = new QTMap.QTMapObject(mapSDK, {
          controlPoints: [+v.lng, +v.lat],
          code: v.code,
          baseZoom: plotBaseZoom,
          attributes: {
            plotName: v.name,
            plotVerCode: v.code,
            qtPlotManageSetBaseZoom: plotBaseZoom,
            country: "中国",
            toMapType: "handleSync",
          },
          visible: true,
          zoomVisible: true,
          name: "F-15_10 29",
          version: "2.4.0",
          styles: [
            {
              rtti: "QT2DStyleNode",
              children: [
                {
                  rtti: "QTSymbolStyle",
                  options: {
                    color: v.plotColor,
                    scale: symbolScale,
                    ...symbolOption,
                  },
                  children: [
                    {
                      rtti: "QTConnectionLineStyle",
                    },
                  ],
                },
                {
                  rtti: "QTLabelStyle",
                  options: {
                    "label-visible": true,
                    "label-color": labelColorDict[v.plotColor],
                    color: labelColorDict[v.plotColor],
                    "label-size": labelSize,
                    "label-offset": labelOffset,
                    "depth-test-distance":0
                  },
                },
              ],
            },
            {
              rtti: "QT3DStyleNode",
              children: [
                {
                  rtti: "QT3DSymbolModelStyle",
                  children: [
                    {
                      rtti: "QT3DHeightLineStyle",
                    },
                  ],
                },
                {
                  rtti: "QT3DTreeLabelStyle",
                  options: {
                    "label-visible": true,
                    "label-color": labelColorDict[v.plotColor],
                    color: labelColorDict[v.plotColor],
                    "label-size": labelSize,
                    "label-offset": labelOffset,
                    "depth-test-distance":0
                  },
                },
              ],
            },
          ],
          geometryImmutable: false,
        });
        plotList.push(itemPlot);
        setTimeout(() => {
          itemPlot.fixScreenSize = true;
        }, 500);
        setTimeout(() => {
          itemPlot.fixScreenSize = true;
        }, 1000);
      });
      QTMap.mapSDK._commandManager.do(
        new QTCommandAdd(QTMap.mapSDK).bindObjects(plotList)
      );
    },
  },
  async mounted() {
    await this.loadData();
    this.parseData();
    //this.updateData();
  },
};
</script>

<style lang="scss" scoped>
    .statellite-sh-panel{
        position: relative;
        overflow: hidden;
        .filterText{
            position: relative;
            height: calc(100% - 100px);
            overflow: auto;
        }
    }
</style>