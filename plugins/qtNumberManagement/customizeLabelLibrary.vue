<template>
  <div class="customizeLabelLibrary">
    <div class="smallMode_head">自定义标号库编辑</div>
    <div class="smallMode_body">
      <div class="customizeButton">
        <div class="controlClassify" @click="controlClassifyOpen">分类管理</div>
        <div class="selectClassify" @click="openSelectLibrary">
          <div>选择分类</div>
          <div class="selectClick" >
            <div class="selectIcon"></div>
          </div>
        </div>
        <div class="libraryList" v-if="libraryListVisible">
          <div class="libraryListTitle">自定义标号：</div>
          <div
            class="libraryItem"
            v-for="item in libraryList"
            :key="item.value"
          >
            {{ item.label }}
          </div>
        </div>
      </div>
      <div class="customizeContent">
        <div class="qtPlotLibraryBodyScroll" ref="qtPlotLibraryBodyScroll">
          <div class="qtPlotLibraryBodyContent">
            <plotLibraryList
              :http="http"
              :baseUrl="baseUrl"
              :lsConfig="lsConfig"
              :searching="searching"
              :searchList="searchList"
              ref="plotLibraryList"
            />
          </div>
        </div>
      </div>
      <div class="qtStyleLibraryMangerListControl">
        <div class="qtStyleLibraryMangerListControlRow">
          <div class="qtStyleLibraryMangerListControlRowLeft">
            <div
              class="qtStyleLibraryMangerListControlRowLeftBtn"
              v-html="svgConfig.thumbnailPhoto"
            ></div>
            <div
              class="qtStyleLibraryMangerListControlRowLeftBtn"
              v-html="svgConfig.listPhoto"
            ></div>
          </div>
          <div class="qtStyleLibraryMangerListControlRowRight">
            <div
              class="qtStyleLibraryMangerListEditBtn"
              @click="styleLibraryMangerEdit"
            >
              <div
                class="qtStyleLibraryMangerListEditBtnIcon"
                v-html="svgConfig.qtEdit"
              ></div>
              信息编辑
            </div>
            <div
              class="qtStyleLibraryMangerListCloseBtn"
              v-html="svgConfig.qtPlotManageDel"
              @click="qtStyleLibraryDel"
            ></div>
          </div>
        </div>
        <div class="qtStyleLibraryMangerListControlRow">
          <div class="qtStyleLibraryMangerListNewStyleBtn" @click="createStyle">
            <div
              class="qtStyleLibraryMangerListNewStyleBtnIcon"
              v-html="svgConfig.qtPlotManageAdd"
            ></div>
            创建自定义标号
          </div>
          <div
            class="qtStyleLibraryMangerListNewStyleBtn"
            @click="createSystemStyle"
          >
            <div
              class="qtStyleLibraryMangerListNewStyleBtnIcon"
              v-html="svgConfig.qtPlotManageAdd"
            ></div>
            添加库内标号
          </div>
        </div>
      </div>
      <controlClassifyDialog
        v-if="controlClassifyVisible"
      ></controlClassifyDialog>
      <labelBlock
        :title="labelBlockTitle"
        v-if="labelBlockVisible"
        @close="labelBlockClose"
      ></labelBlock>
      <systemLabelAdd
        v-if="systemLabelAddVisible"
        @close="createSystemStyle"
      ></systemLabelAdd>
    </div>
  </div>
</template>

<script>
import plotLibraryList from "./plotList.vue";
import svgConfig from "@p/svgConfig";
import { getPlotDict } from "../http/qtPlotLibrary";
import controlClassifyDialog from "./controlClassifyDialog.vue";
import labelBlock from "./labelBlock.vue";
import systemLabelAdd from "./systemLabelAdd.vue";

export default {
  name: "customizeLabelLibrary",
  props: ["baseUrl", "http"],
  components: {
    plotLibraryList,
    controlClassifyDialog,
    labelBlock,
    systemLabelAdd,
  },
  data() {
    return {
      svgConfig,
      libraryList: [],
      libraryListVisible: false,
      lsConfig: {
        commonPlot: "qtPlotLibraryCommonPlot", //常用标号
        plotList: "qtPlotLibraryPlotList", //标号列表
      },
      searching: false,
      searchList: [{ name: "搜索结果", children: [] }],
      controlClassifyVisible: false,
      labelBlockVisible: false,
      labelBlockTitle: "默认",
      labelBlockList: [],
      systemLabelAddVisible: false,
    };
  },
  created() {},
  methods: {
    controlClassifyOpen() {
      this.controlClassifyVisible = !this.controlClassifyVisible;
    },
    openSelectLibrary() {
      this.libraryListVisible = !this.libraryListVisible;
    },
    labelBlockClose() {
      this.labelBlockVisible = false;
    },
    styleLibraryMangerEdit() {
      //   this.$parent.editDialog(this.selectInfo);
      this.labelBlockVisible = true;
      this.labelBlockTitle = "标号信息";
    },
    qtStyleLibraryDel() {
      //   if (this.selectInfo && this.selectInfo.id) {
      //     styleManageApi
      //       .removeStyleByIds(this.http, this.baseUrl, [this.selectInfo.id])
      //       .then(() => {
      //         this.selectInfo = {};
      //         this.getAllStyle();
      //       });
      //   }
    },
    createStyle() {
      this.labelBlockVisible = true;
      this.labelBlockTitle = "增加选定标号";
    },
    createSystemStyle() {
      this.systemLabelAddVisible = !this.systemLabelAddVisible;
    },
  },
};
</script>


<style lang="scss" scoped>
.customizeLabelLibrary {
  width: 100%;
  margin-top: 20px;
  height: calc(100% - 290px);

  .smallMode_head {
    color: #3074b0;
    font-weight: bold;
  }
  .smallMode_body {
    width: 100%;
    padding: 10px 10px 40px 10px;
    box-sizing: border-box;
    height: calc(100% - 21px);
    display: flex;
    flex-direction: column;
    .customizeButton {
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: relative;
      .controlClassify {
        border: 1px solid #000;
        font-size: 16px;
        line-height: 20px;
        border-radius: 6px;
        padding: 4px 30px;
        cursor: pointer;
        user-select: none;
      }
      .selectClassify {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border: 1px solid #000;
        font-size: 16px;
        // line-height: 20px;
        border-radius: 6px;
        padding: 4px 0px 4px 30px;
        cursor: pointer;
        user-select: none;
        .selectClick {
          height: 100%;
          padding-right: 20px;
          .selectIcon {
            box-sizing: unset;
            width: 6px;
            height: 6px;
            border-top: 1px solid #000;
            border-left: 1px solid #000;
            transition: all 0.4s;
            margin-left: 8px;
            transform: rotate(135deg);
            position: relative;
          }
        }
      }
    }

    .qtStyleLibraryMangerListControl {
      .qtStyleLibraryMangerListControlRow {
        display: flex;

        &:nth-child(1) {
          justify-content: space-between;
          margin-top: 6px;
        }
        &:nth-child(2) {
          justify-content: space-around;
          margin-top: 10px;
        }
        .qtStyleLibraryMangerListControlRowLeft {
          display: flex;
          .qtStyleLibraryMangerListControlRowLeftBtn {
            width: 25px;
            height: 25px;
            margin-right: 10px;
            border: 1px solid #000000;
            padding: 3px;
            background: #e6e6e6;
            display: flex;
            justify-content: center;
            align-items: center;
            box-sizing: border-box;
          }
        }
        .qtStyleLibraryMangerListControlRowRight {
          display: flex;
          .qtStyleLibraryMangerListEditBtn {
            display: flex;
            align-items: center;
            background: #e6e6e6;
            border: 1px solid #000;
            padding: 0px 8px;
            cursor: pointer;
            user-select: none;
            .qtStyleLibraryMangerListEditBtnIcon {
              user-select: none;
              width: 16px;
              height: 16px;
            }
          }
          .qtStyleLibraryMangerListCloseBtn {
            width: 22px;
            height: 22px;
            margin-left: 4px;
            cursor: pointer;
            user-select: none;
            background: #e6e6e6;
            border: 1px solid #000;
          }
        }
        .qtStyleLibraryMangerListNewStyleBtn {
          width: 150px;
          height: 30px;
          display: flex;
          justify-content: center;
          align-items: center;
          border: 1px solid #575757;
          border-radius: 4px;
          background: #e6e6e6;
          cursor: pointer;
          user-select: none;
          .qtStyleLibraryMangerListNewStyleBtnIcon {
            user-select: none;
            width: 16px;
            height: 16px;
          }
        }
      }
    }
    .customizeContent {
      border: 1px solid grey;
      margin-top: 10px;
      //   height: 700px;
      background: #fff;
      display: flex;
      flex: 1;
      .qtPlotLibraryBodyScroll {
        width: 100%;
        // height: 100%;
        // max-height: 100%;
        overflow: auto;
        flex: 1;
        &::-webkit-scrollbar {
            background-color: #f0f0f0;
            width: 8px;
            height: 8px;
        }

        &::-webkit-scrollbar-thumb {
            background: #ccc;
            border-radius: 20px;
            cursor: default;
            &:hover {
                background: #aaa;
            }
        }
        &:hover{
            cursor: pointer;
            &::-webkit-scrollbar:hover {
                width: 10px;
                transition: all 1s;
            }
        }
      }
    }
    // .customizeContent {
    //   box-sizing: border-box;
    //   width: 100%;
    //   height: 100%;
    //   overflow: auto;
    //   background: #fff;
    //   padding: 10px;
    //   flex-wrap: wrap;
    //   border: 1px solid #808080;
    //   margin-top: 10px;
    //   &::-webkit-scrollbar {
    //     background-color: #dadada;
    //     width: 5px;
    //     height: 2px;
    //   }

    //   &::-webkit-scrollbar-thumb {
    //     background: #c4c4c4;
    //   }
    // }
    .libraryList {
      position: absolute;
      border: 1px solid #737373;
      background: #f3f3f3;
      max-height: 200px;
      overflow: auto;
      top: 0;
      right: -124px;
      z-index: 2;
      user-select: none;
      .libraryListTitle {
        font-size: 17px;
        font-weight: 600;
        padding: 5px 5px;
      }
      .libraryItem {
        padding: 5px 10px;
      }
      &::-webkit-scrollbar {
        background-color: #dadada;
        width: 5px;
        height: 2px;
      }

      &::-webkit-scrollbar-thumb {
        background: #c4c4c4;
      }
    }
  }
}
</style>
