<template>
  <div class="viewSwitchWrapper">
       <div class="viewListContainer">
            <div class="viewItem" v-for="(item,index) in viewList" :key="index" @click="openView(item)">{{item.name}}</div>
       </div>
       <div class="viewLine"></div>
       <div class="createViewBrn" @click="createViewShow">创建视图</div>
  </div>
</template>

<script>
import {
  viewList
} from "../../http/qtMapManage";
export default {
  components:{},
  data() {
    return {
        viewList:[],
    };
  },
  props: ['http','baseUrl'],
  mounted() {
    this.getViewList()
  },
  methods: {
    getViewList(){
        viewList(this.http, this.baseUrl).then((res) => {
            this.viewList = res.data.result?res.data.result:[];
        });
    },
     openView(data) {
        let mapData = JSON.parse(data.geoLocation);
        //data.geoLocation && window.map &&window.map.fitBounds(JSON.parse(data.geoLocation));
        data.geoLocation && window.map && mapData.center && window.map.setCenter(mapData.center);
        data.geoLocation && window.map && mapData.zoom && window.map.setZoom(mapData.zoom);
        data.geoLocation && window.map && mapData.pitch && window.map.setPitch(mapData.pitch);
        data.geoLocation && window.map && mapData.bearing && window.map.setBearing(mapData.bearing);
    },
    createViewShow(){
        this.$parent.createViewDialogVisible=true
    }

  },
};
</script>

<style lang="scss" scoped>
.viewSwitchWrapper {
    background: #fff;
    white-space: nowrap;
    border: 1px solid #000;
    max-height: 500px;
    overflow-y: auto;
    padding: 6px;
    min-width: 100px;
    .viewItem{
        padding: 2px;
        text-align: center;
        cursor: pointer;
        user-select: none;
        &:hover{
            background: #ffe699;
        }
    }
    .viewLine{
        border-top: 1px solid #000;
        height: 0px;
        margin: 6px 0;
    }
    .createViewBrn{
        padding: 2px;
        text-align: center;
        cursor: pointer;
        user-select: none;
        &:hover{
            background: #ffe699;
        }

    }
}
</style>