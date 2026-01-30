<template>
  <div class="box" v-show="visible" :style="{ left: left, top: top }">
    <div
      class="boxItem"
      v-for="item in featureList"
      :key="item.value"
      @click.stop="contextmenuClick(item)"
    >
      {{ item.label }}
    </div>
  </div>
</template>

<script>
import { exportFile } from "@p/http/qtColorOption";
let fun = null;
export default {
  props: ["contextmenuPosition", "http", "baseUrl"],
  watch: {
    contextmenuPosition: {
      deep: true,
      handler(n) {
        // console.log(n);
        if(n && n.event){
          this.visible = n.active;
          this.top = n.event.pageY + 10 + "px";
          this.left = n.event.pageX + 10 + "px";
        }else{
          this.visible = false;
        }
      },
    },
  },
  data() {
    return {
      visible: false,
      left: 0,
      top: 0,
      featureList: [
        {
          label: "删除",
          active: false,
          value: "delete",
        },
        // {
        //   label: "导出",
        //   active: false,
        //   value: "export",
        // },
      ],
    };
  },
  methods: {
    contextmenuClick(item) {
      switch (item.value) {
        case "delete":
          this.$parent.delScheme(this.contextmenuPosition.data);
          break;
        case "export":
          this.exportScheme();
          break;
      }
    },
    // 导出
    exportScheme() {
      exportFile(
        this.http,
        this.baseUrl,
        this.contextmenuPosition.data.id
      ).then((res) => {
        let data = JSON.stringify(res.data, null, 4);
        let blob = new Blob([data], { type: "Application/json" });
        if ("msSaveOrOpenBlob" in navigator) {
          window.navigator.msSaveOrOpenBlob(
            blob,
            this.contextmenuPosition.data.name
          );
        } else {
          const elink = document.createElement("a");
          elink.download = this.contextmenuPosition.data.name + ".json";
          elink.style.display = "none";
          elink.href = URL.createObjectURL(blob);
          document.body.appendChild(elink);
          elink.click();
          URL.revokeObjectURL(elink.href);
          document.body.removeChild(elink);
        }
      });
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
  border: 1px solid #94a5997e;
  // background: #f3f3f3;
  background: #fff;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  .boxItem {
    // width: 100%;
    height: 30px;
    text-align: center;
    border-bottom: 1px solid #e4ebe67e;
    display: flex;
    align-items: center;
    justify-content: space-evenly;
    &:hover{
      background: rgba(230, 162, 60, 0.3215686275);
    }
  }
  &:nth-last-child(1) {
    border-bottom: none;
  }
}
</style>