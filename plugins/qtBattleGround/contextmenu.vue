<template>
  <div class="box" v-show="visible" :style="{ left: left, top: top }">
    <div
      class="boxItem"
      v-for="item in featureList"
      :key="item.value"
      @click="contextmenuClick(item)"
    >
      {{ item.label }}
    </div>
  </div>
</template>

<script>
let fun = null;
export default {
  props: ["contextmenuPosition", "http", "baseUrl"],
  watch: {
    contextmenuPosition: {
      deep: true,
      handler(n) {
        this.top = n.event.pageY + 10 + "px";
        this.left = n.event.pageX + 10 + "px";
        this.featureList = n.menu;
      },
    },
  },
  data() {
    return {
      visible: false,
      left: 0,
      top: 0,
      featureList: [],
    };
  },
  methods: {
    contextmenuClick(item) {
      item.callback(item);
    },
  },
  mounted() {
    fun = () => {
      this.visible = false;
    };
    window.addEventListener("click", fun);
  },
  beforeMount() {
    window.removeEventListener("click", fun);
  },
};
</script>

<style lang="scss" scoped>
.box {
  width: 80px;
  position: fixed;
  border: 1px solid #000;
  background: #FFF;
  cursor: pointer;
  font-size: 13px;
  .boxItem {
    box-sizing: border-box;
    width: 100%;
    height: 20px;
    text-align: center;
    border-bottom: 1px solid #000;
    padding: 3px;
    &:hover {
      background: rgba(230, 162, 60, 0.3215686275);
    }
  }
  &:nth-last-child(1) {
    border-bottom: none;
  }
}
</style>