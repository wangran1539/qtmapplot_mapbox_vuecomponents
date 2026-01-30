<template>
  <div class="qtZzsjFacilityDataInformation">
    <div class="head">
      <div class="head_list head_list_ssmc">
        <label>设施名称</label>
        <div class="formOptionItem_ssmc">{{ copyInfoData.name }}</div>
      </div>
      <div class="head_list">
        <div class="head_list_li">
          <label>设施类别</label>
          <!-- <qtTextInput class="formOptionItem" value="aasd" /> -->
          <div class="formOptionItem"></div>
        </div>
        <div class="head_list_li">
          <label>设施等级</label>
          <!-- <qtTextInput
            class="formOptionItem"
            :value="copyInfoData.displayLevel"
          /> -->
          <div class="formOptionItem">{{ copyInfoData.displayLevel }}</div>
        </div>
        <div class="head_list_li">
          <label>显示等级</label>
          <qtSelect
            v-model="copyInfoData.displayLevel"
            :selectList="levelOptions"
            @change="selectChange"
            class="qtSelect"
          >
          </qtSelect>
        </div>
      </div>
      <div class="head_list">
        <label class="head_list_label">国家/地区:</label>
        <div class="head_list_li">
          <label>隶属</label>
          <!-- <qtTextInput class="formOptionItem" :value="copyInfoData.country" /> -->
          <div class="formOptionItem">{{ copyInfoData.country }}</div>
        </div>
        <div class="head_list_li">
          <label>驻地</label>
          <!-- <qtTextInput class="formOptionItem" :value="copyInfoData.country" /> -->
          <div class="formOptionItem">{{ copyInfoData.country }}</div>
        </div>
        <div class="head_list_li">
          <label>实控</label>
          <!-- <qtTextInput class="formOptionItem" :value="copyInfoData.country" /> -->
          <div class="formOptionItem">{{ copyInfoData.country }}</div>
        </div>
      </div>
    </div>
    <!-- <div class="qtZzsjFacilityDataInformation_content">
      <div
        class="qtZzsjFacilityDataInformation_content_li"
        v-for="(item, index) in infoData"
        :key="index"
      >
        <div class="qtZzsjFacilityDataInformation_content_li_title">
          <div
            class="qtSelectBtn"
            :style="`transform: rotate(${item.flag ? -135 : -225}deg);`"
            @click="toggle(item)"
          ></div>
          <div
            class="qtZzsjFacilityDataInformation_content_li_title_text"
            @click="toggle(item)"
          >
            {{ item.label }}
          </div>
        </div>
        <div
          class="qtZzsjFacilityDataInformation_content_li_list_box"
          v-if="item.flag"
        >
          <div
            class="qtZzsjFacilityDataInformation_content_li_list"
            v-for="(ite, ind) in item.value"
            :key="ind"
          >
            <label>{{ ite.label }}</label>
            <qtTextInput class="formOptionItem_ssmc" :value="ite.value" />
          </div>
        </div>
      </div>
    </div> -->
    <div class="qtZzsjFacilityDataInformation_content">
      <div class="qtZzsjFacilityDataInformation_content_li">
        <div class="qtZzsjFacilityDataInformation_content_li_title">
          <div
            class="qtSelectBtn"
            :style="`transform: rotate(${infoFlag ? -135 : -225}deg);`"
            @click="infoFlag = !infoFlag"
          ></div>
          <div
            class="qtZzsjFacilityDataInformation_content_li_title_text"
            @click="infoFlag = !infoFlag"
          >
            功能特性
          </div>
        </div>
        <div
          class="qtZzsjFacilityDataInformation_content_li_list_box"
          v-if="infoFlag"
        >
          <div
            class="qtZzsjFacilityDataInformation_content_li_list"
            v-for="(item, index) in copyInfoData.featureField"
            :key="index"
          >
            <label>{{ item.fieldAlias }}</label>
            <!-- <qtTextInput
              class="formOptionItem_ssmc"
              :value="copyInfoData.feature[item.fieldName]"
            /> -->
            <div class="formOptionItem_ssmc">
              {{ copyInfoData.feature[item.fieldName] }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "qtZzsjFacilityDataInformation",
  props: ["infoData"],
  data() {
    return {
      value: "",
      options: [],
      infoFlag: true,
      levelOptions: [
        {
          value: 1,
          label: "一级",
        },
        {
          value: 2,
          label: "二级",
        },
        {
          value: 3,
          label: "三级",
        },
        {
          value: 4,
          label: "四级",
        },
      ],
      copyInfoData: {},
      // infoData: [
      //   {
      //     label: "物理特性",
      //     value: [
      //       {
      //         label: "XXXXXX",
      //         value: "XXXXXX",
      //       },
      //     ],
      //     flag: true,
      //   },
      // ],
    };
  },
  created() {
    this.changeInfo(this.infoData);
  },
  mounted() {},
  methods: {
    toggle(item) {
      item.flag = !item.flag;
    },
    selectChange() {
      this.$emit("changePlotLevel", {
        id: this.copyInfoData.id,
        val: this.copyInfoData.displayLevel,
      });
    },
    changeLevel(val) {
      let changeVal = 0;
      if (val === "一级") {
        changeVal = 1;
      } else if (val === "二级") {
        changeVal = 2;
      } else if (val === "三级") {
        changeVal = 3;
      } else if (val === "四级") {
        changeVal = 4;
      }
      return changeVal;
    },
    changeInfo(val) {
      this.copyInfoData = JSON.parse(JSON.stringify(val));
      this.copyInfoData.displayLevelTo = this.changeLevel(
        this.copyInfoData.displayLevel
      );
    },
  },
  watch: {
    infoData: {
      handler(val) {
        // console.log(val, "val");
        this.changeInfo(val);
      },
    },
  },
};
</script>

<style lang="scss" scoped>
.qtZzsjFacilityDataInformation {
  display: flex;
  width: 100%;
  height: calc(100%);
  box-sizing: border-box;
  // border: 1px solid red;
  padding-bottom: 50px;
  flex-direction: column;
  .qtZzsjFacilityDataInformation_content {
    // border: 1px solid rgb(0, 255, 8);
    // height: 500px;
    overflow-y: auto;
    .qtZzsjFacilityDataInformation_content_li {
      // border: 1px solid rgb(158, 7, 7);
      .qtZzsjFacilityDataInformation_content_li_title {
        display: flex;
        flex-direction: row;
        color: #0d5da4;
        font-weight: 600;
        align-items: center;
        margin: 5px 0;
        user-select: none;
        cursor: pointer;
      }
    }
  }
  .qtSelectBtn {
    box-sizing: unset;
    width: 8px;
    height: 8px;
    border-top: 1px solid #000;
    border-left: 1px solid #000;
    transition: all 0.4s;
    cursor: pointer;
    user-select: none;
    margin-right: 10px;
  }
  .qtZzsjFacilityDataInformation_content_li_list_box {
    padding-left: 30px;
    padding-right: 10px;
    .qtZzsjFacilityDataInformation_content_li_list {
      width: 100%;
      display: flex;
      flex-direction: row;
      margin-bottom: 8px;
      justify-content: space-between;
      height: 36px;
      align-items: center;
      margin: 10px 0;
      // border: 1px solid red;
      .formOptionItem_ssmc {
        flex: 1;
        height: 36px;
        margin-left: 5px;
      }
      label {
        width: 120px;
      }
    }
  }
  .head {
    margin: 20px 0 10px 0;
    width: 100%;
    .head_list {
      display: flex;
      flex-direction: row;
      margin-bottom: 8px;
      justify-content: space-between;
      .head_list_label {
        width: 91px;
        margin-right: 0;
      }
      .head_list_li {
        display: flex;
        flex-direction: row;
        width: 33%;
        overflow-x: hidden;
        justify-content: space-between;
      }
      label {
        display: flex;
        align-items: center;
        margin: 0 5px 0 15px;
      }
      .formOptionItem {
        width: 70px;
        flex: 1;
      }
      .formOptionItem,
      .formOptionItem_ssmc {
        height: 36px;
      }
      .formOptionItem_ssmc {
        width: 55%;
      }
    }
    .head_list_ssmc {
      justify-content: flex-start;
    }
  }
  .formOptionItem,
  .formOptionItem_ssmc {
    height: 36px;
    line-height: 36px;
    border: 1px solid #8e8e8e;
    border-radius: 6px;
    padding-left: 8px;
    font-size: unset;
    // box-sizing: border-box;
    outline: none;
  }
  ::-webkit-scrollbar {
    width: 6px;
    height: 10px;
  }
  ::-webkit-scrollbar-track {
    width: 6px;
    background: rgba(218, 218, 218);
  }
  ::-webkit-scrollbar-thumb {
    background-color: rgb(146, 146, 146);
    background-clip: padding-box;
    min-height: 28px;
    transition: background-color 0.3s;
    cursor: pointer;
  }
  ::-webkit-scrollbar-thumb:hover {
    background-color: rgb(146, 146, 146);
  }
}
</style>