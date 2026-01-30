<template>
  <div class="qtNumberManagement">
    <systemLabelLibrary :http="http" :baseUrl="baseUrl"></systemLabelLibrary>
    <customizeLabelLibrary
      :http="http"
      :baseUrl="baseUrl"
    ></customizeLabelLibrary>
  </div>
</template>

<script>
import customizeLabelLibrary from "./customizeLabelLibrary.vue";
import systemLabelLibrary from "./systemLabelLibrary.vue";
export default {
  name: "qtNumberManagement",
  props: ["http", "baseUrl"],
  components: {
    customizeLabelLibrary,
    systemLabelLibrary,
  },
  data() {
    return {};
  },
};
</script>

<style lang="scss" scoped>
.qtNumberManagement{
    width: 100%;
    height: 100%;
}
</style>