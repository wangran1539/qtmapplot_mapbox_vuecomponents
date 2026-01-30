<template>
  <div class="mapViewWrapper">
    <div class="mapViewListContainer">
      <div class="mapViewListScroll">
        <!-- <div
          class="mapViewListItem"
          v-for="(item, index) in viewList"
          :key="index"
          @click="openView(item)"
        >
          <div class="mapViewListItemTitle" :title="item.name">
            {{ item.name }}
          </div>
        </div> -->
        <listTree
          v-model="viewList"
          ref="regionalThemesTree"
          @itemContextmenu="itemContextmenu"
          @selectNodeChange="selectNodeChange"
          :selectNodeIndex="selectNodeIndex"
          :controls="controls"
          :qtPlotManageTreeSelectIds="qtPlotManageTreeSelectIds"
          :reNameId="reNameId"
        />
      </div>
    </div>
    <!-- <div class="viewManageBtnContainer">
      <div class="viewManageBtn" @click="viewManageBtnClick">
        <div
            class="viewManageBtnIcon"
            v-html="svgConfig.broadcastingEditMainAddView"
        ></div>
        视图管理1
      </div>
    </div> -->

    <!-- 视图管理弹框 -->
    <!-- <div
        class="viewManagePopup"
        :style="`left:${viewManagePopupLeft}px;`"
        v-if="viewManagePopupLeft" ref="qtDialogWrapper"
    >
      <div class="viewManagePopupHeader" @mousedown="headerMouseDown">
        <div class="viewManagePopupTitle">视图管理</div>
        <div
            class="viewManagePopupCloseBtn"
            v-html="svgConfig.closeBtn"
            @click="viewManagePopupLeft = 0"
        ></div>
      </div>
      <div class="viewManagePopupContainer">
        <div class="viewManagePopupScroll">
          <div class="viewManagePopupContent">
            <div
                v-for="(value, key) in viewListtype"
                :key="key"
                class="viewListType"
                @contextmenu.prevent="
                 viewListItemContextMenu($event, value, key)
               "
                @click="divFocus($event, value)"
            >
              {{ value.name }}
            </div>
          </div>
        </div>
      </div>
      <div class="viewManagePopupContentAddBtnContainer">
        <div
            class="viewManagePopupContentAddBtn"
            @click="viewManagePopupContentAddBtnClick"
        >
          <div
              class="viewManageBtnIcon"
              v-html="svgConfig.broadcastingEditMainAddView"
          ></div>
          新增当前视图
        </div>
      </div>
    </div> -->
    <!-- 右击菜单 -->
    <qtContextMenu
      :contextMenuList="contextMenuList"
      :contextMenuTypeConfig="contextMenuTypeConfig"
      ref="qtContextMenu"
      @contextMenuItemClick="contextMenuItemClick"
    />
    <!-- 新增视图弹框 -->
    <!-- <div
        class="viewAddPopup"
        :style="`left:${viewAddPopupLeft}px;`"
        v-if="viewAddPopupLeft"
    >
      <div class="viewAddPopupHeader">
        <div class="viewAddPopupHeaderTitle">新增视图</div>
        <div
            class="viewAddPopupHeaderCloseBtn"
            v-html="svgConfig.closeBtn"
            @click="viewAddPopupLeft = 0"
        ></div>
      </div>
      <div class="viewAddPopupContainer">
        <div class="viewAddPopupItem">
          <div class="viewAddPopupItemTitle">视图名称</div>
          <qtTextInput
              class="viewAddPopupItemInput"
              v-model="viewAddParam.name"
          />
        </div>

        <div class="viewAddPopupItem">
          <div class="viewAddPopupItemTitle">视图类型</div>
          <qtSelect
              class="viewAddPopupItemInput"
              v-model="viewAddParam.type"
              :selectList="viewSelectList"
          />
        </div>
      </div>
      <div class="viewAddPopupFooter">
        <div class="viewAddPopupFooterBtn" @click="viewAddBtnClick">确定</div>
        <div class="viewAddPopupFooterBtn" @click="viewAddPopupLeft = 0">
          取消
        </div>
      </div>
    </div> -->
  </div>
</template>

<script>
import pluginsManager from "@p/js/manager";
import svgConfig from "@p/svgConfig";
import {
  viewList,
  viewListByType,
  viewSaveOrUpdate,
  viewGetViewTypes,
  viewDelete,
  viewListForChild,
} from "../http/qtMapManage";
import listTree from "./listTree.vue";
export default {
  props: ["http", "baseUrl"],
  components: {
    listTree,
  },
  data() {
    return {
      svgConfig,
      viewManagePopupLeft: 0,
      viewAddPopupLeft: 0,
      viewTypeDict: {},
      viewList: [],
      viewSelectList: [],
      viewAddParam: {},
      viewDeleteParam: {},
      contextMenuList: [
        [{ name: "新建视图" }, { name: "重命名" }],
        [
          { name: "新建视图" },
          { type: "Dashline" },
          { name: "重命名" },
          { name: "更新当前视图" },
          { type: "Dashline" },
          { name: "删除视图" },
        ],
        [{ name: "删除视图" }],
      ],
      contextMenuTypeConfig: ["classify", "regionalTheme", "checkList"],
      selectNodeIndex: [],
      editForm: "",
      // 选中的IDS
      qtPlotManageTreeSelectIds: [],
      // 记录按shift的基准信息
      treeRowShiftBaseInfo: false,
      controls: {
        expandIds: [],
        lockIds: [],
        treeNodeShowIds: [],
        realTimeId: "",
      },
      reNameId: "",
    };
  },
  created() {
    pluginsManager.add(this);
        this.MV = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: "mapViewAdmin",
        });
    this.refreshViewList();
    viewGetViewTypes(this.http, this.baseUrl).then((res) => {
      this.viewTypeDict = res.data.result;
      for (let i in this.viewTypeDict) {
        this.viewSelectList.push({
          label: this.viewTypeDict[i],
          value: i,
        });
      }
    });
    this.$bus.$off()
    this.$bus.$on('openView',this.openView)
    this.$bus.$on('viewManagePopupContentAddBtnClick',this.viewManagePopupContentAddBtnClick)
  },
  methods: {
    itemContextmenu(e, item, index) {
      e.preventDefault();
      this.selectNodeIndex = index;
      if (index.length === 1) {
        item.type = "classify";
      } else if (index.length === 2) {
        item.type = "regionalTheme";
      }
      if (this.qtPlotManageTreeSelectIds.length > 1) {
        item.type = "checkList";
      }
      this.$refs.qtContextMenu.itemContextmenu(e, item, index);
    },
    selectNodeChange(event, indexs, item, treeIndex, treeData) {
      if (event.shiftKey) {
        // if (!this.treeRowShiftBaseInfo)
        //   this.treeRowShiftBaseInfo = {
        //     event,
        //     indexs,
        //     item,
        //     treeIndex,
        //     treeData,
        //   };
        // if (
        //   this.treeRowShiftBaseInfo.indexs.length === indexs.length &&
        //   treeIndex.join(",") === this.treeRowShiftBaseInfo.treeIndex.join(",")
        // ) {
        //   let selectIds = [];
        //   const maxIndex = Math.max(
        //     this.lastItem(indexs),
        //     this.lastItem(this.treeRowShiftBaseInfo.indexs)
        //   );
        //   const minIndex = Math.min(
        //     this.lastItem(indexs),
        //     this.lastItem(this.treeRowShiftBaseInfo.indexs)
        //   );
        //   treeData.forEach((v, i) => {
        //     if (i <= maxIndex && i >= minIndex) {
        //       selectIds.push(v.id);
        //     }
        //   });
        //   this.qtPlotManageTreeSelectIds = selectIds;
        // }
      } else if (event.ctrlKey) {
        this.qtPlotManageTreeSelectIds.push(item.id);
      } else {
        this.qtPlotManageTreeSelectIds = [item.id];
      }
      if (item.geoLocation) {
        this.openView(item);
      }
    },
    lastItem(list) {
      return list[list.length - 1];
    },
    check(node, checked, val) {
      this.contextmenuPosition = "";
      this.editForm.name = node.name;
      this.editForm.id = node.id;
      // this.getSchemePosition(node, val);
    },
    viewDelete(data) {
      viewDelete(this.http, this.baseUrl, data).then((res) => {
        this.refreshViewList();
      });
    },
    viewListItemContextMenu(item, index) {
      this.$refs.qtContextMenu.itemContextmenu(e, item, index);
      this.viewDeleteParam = item;
      this.refreshViewList();
    },
    contextMenuItemClick(item, menu) {
      switch (item.name) {
        case "新建视图":
          this.viewManagePopupContentAddBtnClick(menu.item);
          break;
        case "重命名":
          this.editposition(menu.item);
          break;
        case "更新当前视图":
          this.viewManagePopupContentAddBtnClick(menu.item, {
            id: menu.item.id,
            name:menu.item.name,
          });
          break;
        case "删除视图":
          if (this.qtPlotManageTreeSelectIds) {
            this.qtPlotManageTreeSelectIds.forEach((item) => {
              this.viewDelete({
                id: item,
              });
            });
          }
          break;
      }
    },
    // 打开修改立场名称
    editposition(item) {
      // this.reNameId = item.id
      let dom =
        this.$refs.regionalThemesTree.$children[0].$refs[
          "nameInput" + item.id
        ][0];

      this.resetName(undefined, dom, true, item);
    },
    resetName(event, dom, isShowOldName, item) {
      if (event) event.preventDefault();
      // //获取div的文本
      let oldHtml = dom.innerText;
      // //创建input输入框并赋予属性值
      dom.innerHTML = "";
      let newInput = document.createElement("input");
      newInput.type = "text";
      isShowOldName ? (newInput.value = oldHtml) : (newInput.value = "");
      newInput.style.fontSize = "16px";
      newInput.style.padding = "5px";
      newInput.style.outline = "none";
      newInput.style.boxSizing = "border-box";
      newInput.style.width = "100%";
      // //将input置入div中
      dom.appendChild(newInput);
      newInput.focus();
      document.addEventListener("keydown", keyDownMethod);
      // //input失焦事件
      newInput.onblur = function () {
        document.removeEventListener("keydown", keyDownMethod);
        if (newInput.value !== "") {
          dom.innerHTML = newInput.value;
        } else {
          dom.innerHTML = oldHtml;
        }
      };
      function keyDownMethod(event) {
        if (event.code === "Enter") {
          newInput.blur();
        } else if (event.code === "Escape") {
          newInput.blur();
        }
      }
    },
    viewAddBtnClick() {
      viewSaveOrUpdate(this.http, this.baseUrl, this.viewAddParam).then(
        (res) => {
          this.refreshViewList();
        }
      );
      this.viewAddPopupLeft = 0;
    },
    refreshViewList() {
      viewListForChild(this.http, this.baseUrl).then((res) => {
        this.viewList = res.data.result.children || [];
        this.viewListtype = res.data.result.children || [];
        this.viewList.forEach((item) => {
          item.listType = item.id;
          if (item.children && item.children.length) {
            item.children.forEach((ite) => {
              ite.listType = item.id;
            });
          }
        });
      });
    },
    //文本聚焦事件
    divFocus(event, value) {
      let that = this;
      //获取div的文本
      let oldHtml = event.target.innerHTML;
      //创建input输入框并赋予属性值
      let newInput = document.createElement("input");
      newInput.type = "text";
      newInput.value = oldHtml;
      newInput.style.fontSize = "16px";
      newInput.style.padding = "5px";
      //div中文字置空
      event.target.innerHTML = "";
      //将input置入div中
      event.target.appendChild(newInput);
      newInput.setSelectionRange(0, oldHtml.length);
      //input聚焦
      newInput.focus();
      //input失焦事件
      newInput.onblur = function () {
        event.target.innerHTML = this.value == oldHtml ? oldHtml : this.value;
        let viewAddParam = {
          id: value.id,
          geoLocation: value.geoLocation,
          name: JSON.parse(JSON.stringify(event.target.innerHTML)),
        };
        let viewParam = JSON.parse(JSON.stringify(viewAddParam));
        that.changeBiew(viewParam);
      };
    },

    changeBiew(viewParam) {
      viewSaveOrUpdate(this.http, this.baseUrl, viewParam).then((res) => {
        viewListForChild(this.http, this.baseUrl).then((res) => {
          this.viewList = res.data.result;
        });
      });
    },

    viewManageBtnClick(e) {
      this.viewManagePopupLeft = e.clientX + 300;
    },
    viewManagePopupContentAddBtnClick(item, data, e, viewName = "新的视图") {
      let mapData = {};
      if (
        mapSDK._extension.solar &&
        mapSDK._extension.solar.engine &&
        mapSDK._extension.solar.engine._isEnterEarth === false
      ) {
        // 宇宙视角
        mapData = mapSDK._extension.solar.engine.currentPosition;
        mapData["earth"] = false;
      } else {
        mapData = {
          center: [
            mapSDK._coreMap._mapboxMap.getCenter().lng,
            mapSDK._coreMap._mapboxMap.getCenter().lat,
          ],
          pitch: mapSDK._coreMap._mapboxMap.getPitch(),
          zoom: mapSDK._coreMap._mapboxMap.getZoom(),
          bearing: mapSDK._coreMap._mapboxMap.getBearing(),
          earth: true,
        };
        if (
          qtPluginsManager.refs["qtMapToolBar"].ueScene &&
          qtPluginsManager.refs["qtMapToolBar"].ueScene._isEnter
        ) {
          mapData["ue"] = true;
        }
      }
      let viewAddParam = {
        geoLocation: JSON.stringify(mapData),
        name: viewName,
        type: item.listType,
      };
      viewAddParam = { ...viewAddParam, ...data };
      // this.viewAddPopupLeft = e.clientX + 240;
      viewSaveOrUpdate(this.http, this.baseUrl, viewAddParam).then((res) => {
        this.refreshViewList();
        this.MV.viewListForChild();
      });
    },
    //打开视图
    async openView(data) {
      let mapData = JSON.parse(data.geoLocation);
      let _this = this;
      //data.geoLocation && window.map &&window.map.fitBounds(JSON.parse(data.geoLocation));
      let solarView = function () {
        return new Promise((resolve, reject) => {
          try {
            if (_this._endPosition && _this._endPosition.earth === false) {
              _this._mapSDK._extension.solar &&
                _this._mapSDK._extension.solar.engine &&
                _this._mapSDK._extension.solar.engine.goTo(_this._endPosition);
              resolve();
            } else {
              if (_this._mapSDK._extension.solar.engine._isEnterEarth) {
                resolve();
              } else {
                _this._mapSDK._extension.solar &&
                  _this._mapSDK._extension.solar.engine &&
                  _this._mapSDK._extension.solar.engine.enterEarth(() => {
                    resolve();
                  });
              }
            }
          } catch (e) {
            console.error("solar animation error", e);
            resolve();
          }
        });
      };
      let ueView = function () {
        return new Promise((resolve, reject) => {
          try {
            if (_this._endPosition && _this._endPosition["ue"]) {
              qtPluginsManager.refs["qtMapToolBar"].enterUESceneBeijing_onclick(
                () => {
                  resolve();
                }
              );
            } else {
              if (!mapSDK.ueScene._isEnter) {
                resolve();
              } else {
                qtPluginsManager.refs[
                  "qtMapToolBar"
                ].exitUESceneBeijing_onclick(() => {
                  resolve();
                });
              }
            }
          } catch (e) {
            console.error("ue animation error", e);
            resolve();
          }
        });
      };

      let mapView = function () {
        if (mapData.earth !== false && !mapData["ue"]) {
          data.geoLocation &&
            window.map &&
            mapData.center &&
            window.map.setCenter(mapData.center);
          data.geoLocation &&
            window.map &&
            mapData.zoom &&
            window.map.setZoom(mapData.zoom);
          data.geoLocation &&
            window.map &&
            mapData.pitch &&
            window.map.setPitch(mapData.pitch);
          data.geoLocation &&
            window.map &&
            mapData.bearing &&
            window.map.setBearing(mapData.bearing);
        }
      };
      // await solarView();
      // await ueView();
      mapView();
    },
    headerMouseDown(e) {
      this.disx = e.pageX - this.$refs.qtDialogWrapper.offsetLeft;
      this.disy = e.pageY - this.$refs.qtDialogWrapper.offsetTop;
      if (e.preventDefault) {
        e.preventDefault();
      } else {
        e.returnValue = false; // 解决快速频繁拖动滞后问题
      }
      document.addEventListener("mousemove", this.headerMouseMove);
      document.addEventListener("mouseup", this.headerMouseUp);
    },

    headerMouseMove(e) {
      // 鼠标位置-鼠标相对元素位置=元素位置
      let left = e.clientX - this.disx;
      let top = e.clientY - this.disy;
      // 限制拖拽范围不超出可视区
      if (left <= 0) {
        left = 5; // 设置成5,离边缘不要太近
      } else if (
        left >
        document.documentElement.clientWidth -
          this.$refs.qtDialogWrapper.clientWidth
      ) {
        // document.documentElement.clientWidth屏幕可视区宽度
        left =
          document.documentElement.clientWidth -
          this.$refs.qtDialogWrapper.clientWidth -
          5;
      }
      if (top <= 0) {
        top = 5;
      } else if (
        top >
        document.documentElement.clientHeight -
          this.$refs.qtDialogWrapper.clientHeight
      ) {
        top =
          document.documentElement.clientHeight -
          this.$refs.qtDialogWrapper.clientHeight -
          5;
      }
      // this.$refs.qtDialogWrapper.style.position = 'fixed'
      this.$refs.qtDialogWrapper.style.left = `${left}px`;
      this.$refs.qtDialogWrapper.style.top = `${top}px`;
    },
    headerMouseUp() {
      document.removeEventListener("mousemove", this.headerMouseMove);
      document.removeEventListener("mouseup", this.headerMouseUp);
    },
  },
};
</script>

<style lang="scss" scoped>
.mapViewWrapper {
  width: 100%;
  height: 100%;

  .mapViewListContainer {
    width: 100%;
    height: 100%;
    padding: 0 0;
    box-sizing: border-box;

    .mapViewListScroll {
      box-sizing: border-box;
      width: 100%;
      height: 100%;
      max-height: 100%;
      overflow: auto;
      background: #fff;
      // display: flex;
      padding: 10px;
      flex-wrap: wrap;
      border: 1px solid #808080;

      &::-webkit-scrollbar {
        background-color: #dadada;
        width: 5px;
        height: 2px;
      }

      &::-webkit-scrollbar-thumb {
        background: #c4c4c4;
      }

      .mapViewListItem {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        // width: 25%;
        padding: 4px;
        cursor: pointer;
        user-select: none;

        .mapViewListItemIcon {
          width: 46px;
          height: 46px;
          background: #4472c4;
          border-radius: 6px;
        }

        .mapViewListItemTitle {
          width: 100%;
          text-overflow: ellipsis;
          overflow: hidden;
          word-break: break-all;
          white-space: nowrap;
          // display: flex;
          // justify-content: space-evenly;
        }
      }
    }
  }

  .viewManageBtnContainer {
    width: 100%;
    display: flex;
    justify-content: center;
    margin-top: 8px;

    .viewManageBtn {
      display: flex;
      align-items: center;
      border: 1px solid #000;
      border-radius: 6px;
      padding: 4px 30px;
      cursor: pointer;
      user-select: none;

      .viewManageBtnIcon {
        width: 30px;
        height: 30px;
        margin-right: 6px;
        background: #e6e6e6;
      }
    }
  }

  .viewManagePopup {
    position: absolute;
    top: 10%;
    height: 50%;
    width: 300px;
    background: #f3f3f3;
    border: 1px solid #0d5da4;
    display: flex;
    flex-direction: column;
    padding-bottom: 20px;

    .viewManagePopupHeader {
      height: 34px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 10px;
      background: #0d5da4;

      .viewManagePopupTitle {
        color: #fff;
        font-size: 18px;
      }

      .viewManagePopupCloseBtn {
        width: 20px;
        height: 20px;
        cursor: pointer;
        user-select: none;
      }
    }

    .viewManagePopupContainer {
      flex: 1;
      border: 1px solid #737373;
      background: #fff;
      margin: 20px;
      overflow-y: auto;

      .viewManagePopupScroll {
        width: 100%;
        height: 100%;
        max-height: 100%;
        overflow: auto;

        .viewManagePopupContent {
          padding: 0 20px 0 20px;

          .viewListType {
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            cursor: default;
            padding: 5px 0;

            .viewListItem {
              padding-left: 20px;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
              cursor: pointer;
            }
          }
        }
      }
    }

    .viewManagePopupContentAddBtnContainer {
      display: flex;
      justify-content: center;

      .viewManagePopupContentAddBtn {
        display: flex;
        align-items: center;
        border: 1px solid #000;
        border-radius: 6px;
        padding: 0 20px;
        cursor: pointer;
        user-select: none;

        .viewManageBtnIcon {
          width: 30px;
          height: 30px;
        }
      }
    }
  }

  .viewAddPopup {
    position: fixed;
    top: 14%;
    width: 300px;
    background: #f3f3f3;
    border: 1px solid #0d5da4;

    .viewAddPopupHeader {
      height: 34px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 10px;
      background: #284977;

      .viewAddPopupHeaderTitle {
        color: #fff;
        font-size: 18px;
      }

      .viewAddPopupHeaderCloseBtn {
        width: 20px;
        height: 20px;
        cursor: pointer;
        user-select: none;
      }
    }

    .viewAddPopupContainer {
      padding: 20px;
      padding-bottom: 4px;

      .viewAddPopupItem {
        margin-bottom: 14px;
        display: flex;
        height: 30px;
        align-items: center;

        .viewAddPopupItemTitle {
          width: 70px;
          white-space: nowrap;
        }

        .viewAddPopupItemInput {
          flex: 1;
          width: 100%;
          height: 100%;
          box-sizing: border-box;
        }
      }
    }

    .viewAddPopupFooter {
      display: flex;
      justify-content: space-around;
      padding: 0 40px;
      margin-bottom: 20px;

      .viewAddPopupFooterBtn {
        background: #e6e6e6;
        border: 1px solid #808080;
        padding: 2px 20px;
        border-radius: 6px;
        cursor: pointer;
        user-select: none;
      }
    }
  }
}
</style>