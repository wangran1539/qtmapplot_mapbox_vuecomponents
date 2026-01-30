<template>
  <div class="qtSceneManagement">
    <div
      v-for="(item, index) in listData"
      :key="index"
      :class="{
        qtSceneManagementli: true,
        qtSceneManagementli_active: checkIndex === index,
      }"
    >
      <div class="qtSceneManagementli_title" @click="changeIndex(index)">
        <div
          class="qtSceneManagementli_title_icon"
          :style="`transform: rotate(${checkIndex === index ? 225 : 135}deg);`"
        ></div>
        {{ item.text }}
      </div>
      <div class="qtSceneManagementli_box" v-show="checkIndex === index"></div>
    </div>
  </div>
</template>

<script>
export default {
  name: "qtSceneManagement",
  props: ["http", "baseUrl"],
  data() {
    return {
      listData: [
        {
          text: "标绘图管理",
        },
        {
          text: "态势场景管理",
        },
        {
          text: "联播计划管理",
        },
      ],
      checkIndex: 1,
    };
  },
  methods: {
    changeIndex(index) {
      if (this.checkIndex === index) {
        this.checkIndex = undefined;
      } else {
        this.checkIndex = index;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.qtSceneManagement {
  width: 100%;
  height: calc(100% - 20px);
  padding-top: 20px;
  display: flex;
  flex-direction: column;
  .qtSceneManagementli {
    display: flex;
    flex-direction: column;
    .qtSceneManagementli_title {
      color: #0d5da4;
      font-weight: bold;
      margin-bottom: 10px;
      cursor: pointer;
      user-select: none;
      display: flex;
      flex-direction: row;
      align-items: center;
      .qtSceneManagementli_title_icon {
        width: 6px;
        margin-right: 10px;
        height: 6px;
        border-left: 1px solid #303030;
        border-top: 1px solid #303030;
      }
    }
    .qtSceneManagementli_box {
      flex: 1;
      background: #fff;
      margin-bottom: 10px;
      border: 1px solid #666;
    }
  }
  .qtSceneManagementli_active {
    height: calc(100% - 100px);
  }
}
</style>