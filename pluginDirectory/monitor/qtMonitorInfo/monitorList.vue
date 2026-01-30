<template>
  <!-- 航班数据 -->
  <div class="smallMode_body">
    <ul v-show="val === 'CH_Product_Real_AirBall'">
      <li v-for="(p, index) in bodaoList" :key="index" @click="ballGoMap(p)">
        {{ p.id }}
      </li>
    </ul>
    <ul v-show="val === 'Product_Real_AirPlace'">
      <li v-for="(p, index) in listData" :key="index" @click="planeGoMap(p)">
        {{ p.id }}--{{ p.name }}--{{ p.coun }}
      </li>
    </ul>
  </div>
</template>

<script>
import qtTree from "@pd/common/qtTree";

export default {
  props: ["http", "baseUrl", "value"],
  components: {
    qtTree,
  },
  data() {
    return {
      listData: [],
      val: "",
      bodaoList: [],
      bodaoGoMap: [],
      wsHB: null,
      wsBD: null,
      publicId: "",
    };
  },
  watch: {
    value(item1) {
      this.val = item1;
      if (item1 === "CH_Product_Real_AirBall") {
        console.log("波导在这里");
        this.bodaoList.splice(0, this.bodaoList.length);
        this.getBallData();
      } else if (item1 === "Product_Real_AirPlace") {
        console.log("航班在这里");
        this.clearBall();
        this.listData.splice(0, this.listData.length);
        this.getPlaneData();
      }
    },
  },
  created() {
    /* this.receiveCooperateMsg(); */
    /* this.getData(); */
  },
  methods: {
    //qtmap.mapObject
    //获取航班数据data.qtPlotManageTreeId
    getPlaneData() {
      if (this.wsBD) {
        this.wsBD.close();
      }
      const publicId = this.publicId;
      const listData = this.listData;
      const HBGoMap = this.HBGoMap;
      this.wsHB = new WebSocket(this.baseUrl.moniUrl);
      this.wsHB.onopen = function () {
        console.log("连接成功");
      };
      this.wsHB.onmessage = function (e) {
        const item = JSON.parse(e.data);
        console.log(item, "item在这里");
        const arr = item.data.style.properties;
        listData.unshift({
          id: arr.id,
          name: arr.attributes.plotName,
          coun: arr.attributes.country,
          planeStyle: item.data.style,
        });
        if (publicId === arr.id) {
          HBGoMap[publicId] = new QTMap.QTMapObject(
            mapSDK,
            Object.assign({}, item.data.style)
          );
          HBGoMap[publicId].addToMap();
        }
      };
    },
    //获取波导数据
    getBallData() {
      if (this.wsHB) {
        this.wsHB.close();
      }
      const bodaoList = this.bodaoList;
      this.wsBD = new WebSocket(this.baseUrl.bodaoUrl);
      this.wsBD.onopen = function () {
        console.log("连接成功");
      };
      this.wsBD.onmessage = function (e) {
        let AW = JSON.parse(e.data);
        console.log(AW, "item在这里");
        bodaoList.unshift({
          id: AW.id,
          //name: arr.attributes.plotName,
          coun: AW.attributes.country,
          ballStyle: AW,
        });
      };
    },
    planeGoMap(data) {
      //this.publicId = data.id;
    },
    ballGoMap(data) {
      let projection = map.getProjection();
      if (projection.name === "mercator") {
        QTC3DEngine.EngineAPI.forceUpdate = true;
        window.map.setProjection("globe"); //切换三维
        mapSDK.set3dMode(true);
      }
      console.log("监控态势数据", data.ballStyle);
      this.bodaoGoMap[data.id] = new QTMap.QTMapObject(
        mapSDK,
        Object.assign({}, data.ballStyle)
      );
      console.log("波导列表", this.bodaoGoMap);
      this.bodaoGoMap[data.id].addToMap();
    },
    clearBall() {
      this.bodaoGoMap.forEach((ball) => {
        ball.remove();
      });
    },
  },
};
</script>

<style lang='scss' scoped>
.smallMode_body {
  margin-left: 20px;
  width: 90%;
  padding: 0px 10px 0px 50px;
  font-size: 18px;
  line-height: 30px;
  box-sizing: border-box;
  flex: 1;
  border: 1px solid black;
  background: white;
  height: 840px;
}
</style>