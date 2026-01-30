<template>
  <div class="actionSelect">
    <div
      class="actionSelectContainer"
      @mouseenter="actionSelectEnter"
      @mouseleave="actionSelectLeave"
    >
      <div class="commonActionSelectList">
        <div
          class="actionSelectItem"
          v-for="(item, index) in commonActionList"
          @click="checkCommonAction(item)"
          :key="index"
        >
          <span v-html="item.icon" class="actionSelectItemIcon" />
          <div
            class="actionSelectItemName"
            :class="{ actionSelectItemNameDisable: item && !item.enable }"
          >
            {{ item.title }}
          </div>
        </div>
      </div>
      <div class="actionSelectOpen"></div>
      <div class="actionSelectList" v-show="actionListVisible">
        <div
          class="actionGroupContainer"
          v-for="(group, index) in Enum.actionListGroup"
          :key="index"
        >
          <span class="actionGroupName">{{ group.groupName }}</span>
          <div
            class="actionSelectItem"
            v-for="(act, ind) in group.actionGroup"
            @click="checkAction(act)"
            :key="ind"
          >
            <span v-html="act.icon" class="actionSelectItemIcon" />
            <div
              class="actionSelectItemName"
              :class="{ actionSelectItemNameDisable: act && !act.enable }"
            >
              {{ act.title }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import Enum from "@p/js/qtSimuationBroadcastEnum";
import { getCommonActionList } from "@p/js/qtSituationBroadcast";
export default {
  props: ['http','baseUrl'],
  data() {
    return {
      svgConfig,
      Enum,
      actionListVisible: false,
      hoverTimeOut: null,
      hoverTime: 1000,
      commonActionList:[]
    };
  },
  mounted() {
    this.getCommonActionList();
  },
  methods: {
    //获取常用动画列表
    getCommonActionList() {
      getCommonActionList(this.http, this.baseUrl).then((res) => {
        if (res.data.code === 200) {
          let list = res.data.result ? res.data.result : [];
          this.commonActionList = Enum.actionList.filter((item) =>
            list.includes(item.type)
          );
        }
      });
    },
    checkCommonAction(item) {
      if (item && !item.enable) {
        this.$message.warning("该动画暂不支持此标号!");
        return;
      }
      this.$emit("commonActionSelect", item);
    },
    checkAction(item) {
      if (item && !item.enable) {
        this.$message.warning("该动画暂不支持此标号!");
        return;
      }
      this.$emit("actionSelect", item);
    },
    actionSelectEnter() {
      clearTimeout(this.hoverTimeOut);
      this.actionListVisible = true;
    },
    actionSelectLeave() {
      clearTimeout(this.hoverTimeOut);
      this.hoverTimeOut = setTimeout(() => {
        this.actionListVisible = false;
      }, this.hoverTime);
    },
  },
};
</script>

<style lang="scss" scoped>
.actionSelect {
  border: 1px solid #909090;
  .actionSelectContainer {
    height: 70px;
    display: flex;
    background: #fff;
    position: relative;
    .actionSelectItem {
      width: 30px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      justify-self: center;
      cursor: pointer;
      user-select: none;
      .actionSelectItemIcon {
        width: 30px;
        height: 30px;
      }
      .actionSelectItemName {
        font-size: 12px;
      }
      .actionSelectItemNameDisable {
        color: #ccc;
      }
    }
    .commonActionSelectList {
      flex: 1;
      display: grid;
      grid-gap: 10px;
      grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
      padding: 0 10px;
    }
    .actionSelectList {
      position: absolute;
      left: 100%;
      border: 1px solid #909090;
      padding: 10px;
      background: #fff;
      top: -1px;
      .actionGroupContainer {
        display: flex;
        grid-gap: 10px;
        align-items: center;
        border-bottom: 1px solid #ccc;
        padding: 4px 0;
        .actionGroupName {
          width: 32px;
          align-self: flex-start;
        }
      }
      .actionGroupContainer:last-child {
        border-bottom: none;
        padding-bottom: 0px;
      }
    }

    .actionSelectOpen {
      width: 15px;
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      background: #ececec;
      cursor: pointer;
      user-select: none;
      &::after {
        content: "";
        width: 7px;
        height: 7px;
        border-top: 1px solid #0b0b0b;
        border-right: 1px solid #0b0b0b;
        transform: rotate(45deg);
        margin-left: -4px;
        cursor: pointer;
        user-select: none;
      }
    }
  }
}
</style>