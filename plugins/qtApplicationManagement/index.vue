<template>
  <div class="colorOption">
    <!-- 国家配色方案 -->
    <colorScheme
      :http="http"
      :baseUrl="baseUrl"
      :schemePositionValue="schemePositionValue"
      @schemePosition="schemePosition"
      class="colorScheme"
    ></colorScheme>
    <!-- 地图视图管理 -->
    <mapScene class="mapScene" :http="http" :baseUrl="baseUrl" />
    <!-- 其他配置管理 -->
    <other class="other" />
    <popup ref="popupRef" :ML="ML"/>
  </div>
</template>
 
<script>
import colorScheme from "./colorScheme.vue";
import mapScene from "./mapScene.vue";
import other from "./other.vue";
import popup from "./popup/index.vue"
import pluginsManager from '@p/js/manager'
export default {
  name: "qtApplicationManagement",
  props: ["http", "baseUrl"],
  components: { colorScheme, mapScene, other, popup },
  data() {
    return {
      schemePositionValue: "",
    };
  },
  created(){
      this.ML = pluginsManager.addClass({ CLASS: "mapLevel"});
  },
  mounted() {},
  methods: {
    schemePosition(val) {
      this.schemePositionValue = val;
    },
  },
  beforeDestroy() {},
};
</script>

<style lang="scss" scoped>
.colorOption {
  display: flex;
  flex-direction: column;
  height: calc(100% - 30px);
  width: 100%;
  padding-bottom: 30px;
  .colorScheme,
  .mapScene {
    flex: 1;
  }
}
</style>