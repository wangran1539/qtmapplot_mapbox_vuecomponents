<template>
  <div class="mapstyle">
    <monitorInfo
      :http="http"
      :baseUrl="baseUrl"
      v-on:updateVal="updateValue"
    ></monitorInfo>
    <monitorList :http="http" :baseUrl="baseUrl" :value="value"></monitorList>
  </div>
</template>
 
<script>
import monitorInfo from "./monitorInfo.vue";
import monitorList from "./monitorList.vue";
export default {
  name: "qtMonitorInfo",
  props: ["http", "baseUrl"],
  components: {
    monitorInfo,
    monitorList,
  },
  data() {
    return {
      value: "",
    };
  },
  mounted() {
    this.$emit("to-info");
  },
  methods: {
    updateValue(e) {
      this.value = e;
    },
  },
  beforeDestroy() {},
};
</script>

<style scoped>
.mapstyle {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}
</style>