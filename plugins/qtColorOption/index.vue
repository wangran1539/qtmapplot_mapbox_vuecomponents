<template>
  <div class="colorOption">
    <colorScheme :http="http"
                 :baseUrl="baseUrl"
                 :schemePositionValue="schemePositionValue"
                 @schemePosition="schemePosition"></colorScheme>
    <standColorOption :http="http"
                      :baseUrl="baseUrl"
                      :schemePositionValue="schemePositionValue"></standColorOption>
  </div>
</template>
 
<script>
import colorScheme from "./colorScheme.vue";
import standColorOption from "./standColorOption.vue";
export default {
  name: "qtColorOption",
  props: ["http", "baseUrl"],
  components: {
    colorScheme,
    standColorOption,
  },
  data () {
    return {
      schemePositionValue: "",
    };
  },
  mounted () { },
  methods: {
    schemePosition (val) {
      this.schemePositionValue = val;
    },
  },
  beforeDestroy () { },
};
</script>

<style scoped>
</style>