<template>
  <div class="txcj">
    <qtTxcjSystemsManagement style="width:400px" :treeData="treeData"/>
  </div>
</template>

<script>
import {treeData} from './treeData'
export default {
  data() {
    return {
      treeData:treeData,
    };
  },
  created() {},
  methods: {},
};
</script>

<style lang="scss" scoped>
.txcj {
  display: flex;
  height: 100%;
}
</style>