<template>
  <div class="qtTxcjSystemsManagement">
    <div class="smallMode_head">体系列表</div>
    <div class="sjlb_box">
      <div class="float_left">
        <div class="qt-button" @click="addPopup">新建体系</div>
      </div>
      <div class="control">
        <div class="control_list">
          <label>国家/地区</label>
          <qtSelect
            v-model="countryValue"
            :selectList="countryOptions"
            @change="selectChange"
            class="qtSelect"
          >
          </qtSelect>
        </div>
        <div class="control_list">
          <label>搜索</label>
          <div class="plotSearchInputWrapper">
            <qtTextInput
              class="plotSearchInput"
              v-model="searchText"
              @keydownEnter="plotSearchInputBtnClick($event, true)"
              placeholder="关键字"
            />
            <div
              class="plotSearchInputBtn"
              v-html="
                searching ? svgConfig.inputClear : svgConfig.qtPlotLibrarySearch
              "
              @click="plotSearchInputBtnClick(searchText, true)"
            ></div>
          </div>
        </div>
      </div>
      <qtTree
        class="qtTree qtTree_list"
        :treeData="treeData"
        @nodeObj="nodeObj"
        @changeOpen="changeOpen"
        :checkIdList="checkIdList"
        :isShowLevel="false"
        @contextmenu="contextmenu"
        :activeChooseList="activeChooseList"
        @resetName="editPopup"
      />
      <!-- 按钮列表 -->
      <div class="bottom_box">
        <!-- <div
          class="qt-button"
        >
          导入体系
        </div> -->
      </div>
    </div>
    <qtTxcjSystemsManagementDetail
      class="qtTxcjSystemsManagementDetail"
      :http="http"
      :baseUrl="baseUrl"
      :countryOptions="countryOptions"
      v-if="qtTxcjSystemsManagementDetailFlag"
      @qtTxcjSystemsManagementDetailOpen="
        qtTxcjSystemsManagementDetailFlag = !qtTxcjSystemsManagementDetailFlag
      "
      :dataDetail="dataDetail"
      :typeData="treeDataTypeList"
      :txgcData="txgcData"
      :txgcId="txgcId"
      @changeData="changeData"
      @createSystem="createSystem"
      @changeTreeData="changeTreeData"
    />
    <div
      class="treeRightMenu"
      v-show="isShowTreeRightMenu"
      :style="`top:${treeRightMenu.top}px;left:${treeRightMenu.left}px;`"
    >
      <div
        v-for="(item, index) in treeRightMenuList[treeRightMenu.listIndex]"
        :key="index"
        @mousedown="treeRightMenuItemClick(item)"
        :class="`treeRightMenuRow${item.type || ''}`"
        :style="{ color: item.disabled ? '#ccc' : '#000000' }"
      >
        <span v-html="item.icon" class="btnImg"></span>
        {{ item.name || "" }}
      </div>
    </div>
    <!-- 隐藏input用于实现失焦 -->
    <input
      class="treeRightMenuHideInput"
      ref="treeRightMenuHideInput"
      @blur="closeMenu"
      @focus="openMenu"
      type="text"
    />
    <qtPublicPopup
      class="actionPopup"
      v-if="popupFlag"
      :baseUrl="baseUrl"
      :http="http"
      :defaultConfig="defaultConfig"
      :defaultData="defaultData"
      @close="popupFlag = false"
      @submitData="addDataSetName"
      @editData="editDataSetName"
    />
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import { getDataEntryMap } from "@p/http/qtZzsj.js";
import {
  getTxTreeData,
  createTsSetup,
  deleteTxType,
  deleteTxMapData,
  deleteTxChildren,
  createTxType,
  createTsChildrenSetup,
  getTxListData,
} from "@p/http/qtTxcj.js";
import { addTxToScenario, deleteTxNode } from "@p/http/qtPlotManage";
import { getCountryList } from "@p/http/qtColorOption";
import pluginsManager from "@p/js/manager";
export default {
  name: "qtTxcjSystemsManagement",
  props: ["http", "baseUrl"],
  data() {
    return {
      svgConfig,
      value: "",
      options: [],
      countryValue: "000",
      countryOptions: [],
      activeChooseList: [],
      activeChooseObjList: [],
      isShowTreeRightMenu: false,
      treeRightMenu: { top: 100, left: 100, index: [], listIndex: 0 },
      treeRightMenuList: [
        [
          { name: "修改名称" },
          { name: "编辑" },
          // { name: "导出" },
          { name: "删除" },
        ],
        [
          { name: "修改名称" },
          // { name: "导出" },
          { name: "删除" },
        ],
      ],
      isMoreChoose: false,
      qtTxcjSystemsManagementDetailFlag: false,
      popupFlag: false,
      defaultConfig: {},
      defaultData: {},
      treeData: [],
      treeDataTypeList: [],
      dataDetail: {},
      txgcData: [],
      txgcId: "",
      searchText: "",
      searching: false,
      checkedData: [],
      copyData: [],
      checkIdList: [],
    };
  },
  created() {
    pluginsManager.add(this);
  },
  mounted() {
    this.mapPlotObjList = {};
    this.getCountryList();
    this.getTreeData(this.countryValue);
  },
  methods: {
    changeTreeData() {
      this.getTreeData(this.countryValue);
    },
    createSystem() {
      this.getTreeData(this.countryValue);
    },
    changeData(val) {
      createTsSetup(this.http, this.baseUrl, val)
        .then((res) => {
          if (res.data && res.data.code === 200) {
            this.$message.success("修改成功!");
            this.getTreeData(this.countryValue);
          }
        })
        .catch((error) => {});
    },
    addDataSetName(val) {
      let that = this;
      function createTx() {
        createTsSetup(that.http, that.baseUrl, val)
          .then((res) => {
            if (res.data && res.data.code === 200) {
              that.$message.success("创建成功!");
              that.getTreeData(that.countryValue);
            }
          })
          .catch((error) => {});
      }
      if (val.classifyId && val.classifyId.type) {
        if (val.classifyId.type === "select") {
          val.classifyId = val.classifyId.value;
          createTx();
        } else if (val.classifyId.type === "input") {
          createTxType(this.http, this.baseUrl, { name: val.classifyId.value })
            .then((res) => {
              if (res.data && res.data.code === 200) {
                val.classifyId = res.data.result.id;
                createTx();
              }
            })
            .catch((error) => {});
        }
      }
    },
    findParent(data, target, result) {
      for (let item in data) {
        if (data[item].id === target.id) {
          result.unshift(data[item]);
          return true;
        }
        if (data[item].children && data[item].children.length > 0) {
          let isFind = this.findParent(data[item].children, target, result);
          if (isFind) {
            result.unshift(data[item]);
            return true;
          }
        }
      }
      return false;
    },
    editDataSetName(val) {
      let item = {
        id: val.id,
        name: val.name,
      };
      if (val.type === 1) {
        createTxType(this.http, this.baseUrl, item)
          .then((res) => {
            if (res.data && res.data.code === 200) {
              this.$message.success("修改成功!");
              this.getTreeData(this.countryValue);
            }
          })
          .catch((error) => {});
      } else if (val.type === 2) {
        createTsSetup(this.http, this.baseUrl, item)
          .then((res) => {
            if (res.data && res.data.code === 200) {
              this.$message.success("修改成功!");
              this.getTreeData(this.countryValue);
            }
          })
          .catch((error) => {});
      } else if (val.type === 3) {
        createTsChildrenSetup(this.http, this.baseUrl, item)
          .then((res) => {
            if (res.data && res.data.code === 200) {
              this.$message.success("修改成功!");
              this.getTreeData(this.countryValue);
            }
          })
          .catch((error) => {});
      }
    },
    addPopup() {
      this.defaultConfig = {
        title: "新建体系",
        type: "name",
        options: [
          {
            name: "体系名称",
            type: "textInput",
            key: "name",
          },
          {
            name: "体系分类",
            // type: "select",
            type: "selectInput",
            key: "classifyId",
            selectList: this.treeDataTypeList,
          },
          {
            name: "体系概述",
            type: "textArea",
            key: "describe",
          },
        ],
      };
      this.defaultData = {};
      this.popupFlag = true;
    },
    editPopup(item) {
      this.defaultConfig = {
        title: "修改名称",
        type: "name",
        options: [
          {
            name: item.type === 1 ? "分类名称" : "体系名称",
            type: "textInput",
            key: "name",
          },
        ],
      };
      this.defaultData = item;
      this.popupFlag = true;
    },
    selectChange(val) {
      this.getTreeData(this.countryValue);
    },
    getCountryList() {
      getCountryList(this.http, this.baseUrl).then((res) => {
        if (res.data.code == "200") {
          this.countryOptions = res.data.result.map((v) => ({
            value: v.id,
            label: v.name,
            key: v.id,
          }));
          this.countryOptions.unshift({
            value: "000",
            label: "多国",
            key: "000",
          });
        }
      });
    },
    getTreeData(val) {
      getTxTreeData(this.http, this.baseUrl, { country: val }).then((res) => {
        if (res.data && res.data.code === 200 && res.data.result) {
          let newTreeData = [];
          newTreeData = res.data.result;
          this.treeDataTypeList = [];
          newTreeData.forEach((j) => {
            this.treeDataTypeList.push({ label: j.name, value: j.id });
            j.open = true;
            j.isCheck = false;
            j.showCheckBox = false;
            if (j.children) {
              j.children.forEach((i) => {
                i.open = false;
                i.isCheck = false;
                i.showCheckBox = true;
                if (i.children) {
                  i.children.forEach((k) => {
                    k.open = false;
                    k.isCheck = false;
                    k.showCheckBox = true;
                  });
                }
              });
            }
          });
          let newTreeDataId = [];
          newTreeData.forEach((item) => {
            if (item.name.includes(this.searchText)) {
              newTreeDataId.push(item.id);
            }
            if (item.children) {
              item.children.forEach((j) => {
                if (j.name.includes(this.searchText)) {
                  newTreeDataId.push(j.id);
                }
                if (j.children) {
                  j.children.forEach((i) => {
                    if (i.name.includes(this.searchText)) {
                      newTreeDataId.push(i.id);
                    }
                  });
                }
              });
            }
          });
          newTreeData.forEach((item, index) => {
            if (item.children) {
              item.children.forEach((j, indexJ) => {
                if (j.children) {
                  for (let i = j.children.length - 1; i >= 0; i--) {
                    if (newTreeDataId.indexOf(j.children[i].id) === -1) {
                      j.children.splice(i, 1);
                    }
                  }
                }
              });
              setTimeout(() => {
                for (let k = item.children.length - 1; k >= 0; k--) {
                  if (
                    (!item.children[k].children ||
                      item.children[k].children.length === 0) &&
                    newTreeDataId.indexOf(item.children[k].id) === -1
                  ) {
                    item.children.splice(k, 1);
                  }
                }
              }, 50);
            }
          });
          setTimeout(() => {
            for (let q = newTreeData.length - 1; q >= 0; q--) {
              if (
                (!newTreeData[q].children ||
                  newTreeData[q].children.length === 0) &&
                newTreeDataId.indexOf(newTreeData[q].id) === -1
              ) {
                newTreeData.splice(q, 1);
              }
            }
            this.treeData = newTreeData;
            this.changeCheckIdList();
          }, 100);
        }
      });
    },
    changeCheckIdList() {
      let chooseIdList = [];
      if (
        qtPluginsManager.refs.qtPlotManageTree.treeData &&
        qtPluginsManager.refs.qtPlotManageTree.treeData[1] &&
        qtPluginsManager.refs.qtPlotManageTree.treeData[1].children &&
        qtPluginsManager.refs.qtPlotManageTree.treeData[1].children.length > 0
      ) {
        qtPluginsManager.refs.qtPlotManageTree.treeData[1].children.forEach(
          (item) => {
            if (item.type === 3) {
              chooseIdList.push(item.id);
              if (item.children) {
                item.children.forEach((j) => {
                  chooseIdList.push(j.id);
                });
              }
            }
          }
        );
      }
      this.checkIdList = chooseIdList;
      if (this.treeData.length > 0) {
        this.changeOpen(this.treeData[0]);
      }
    },
    nodeObj(val) {
      if (val.isCheck) {
        this.pushObj(val, this.checkedData);
        addTxToScenario(this.http, this.baseUrl, [
          {
            scenarioId: qtPluginsManager.refs.qtPlotManage.scenesInfo.id,
            setupId: val.id,
          },
        ]).then(async (res) => {
          if (res && res.data && res.data.code === 200) {
            if (qtPluginsManager.refs.qtPlotManageTree)
              await qtPluginsManager.refs.qtPlotManageTree.refreshTreeData(
                undefined,
                [3000]
              );
            qtPluginsManager.refs.qtPlotManageTree.treeData[1].children.forEach(
              (item, index) => {
                console.log(
                  "qttreeData在这里",
                  qtPluginsManager.refs.qtPlotManageTree.treeData
                );
                if (item.id === val.id) {
                  qtPluginsManager.refs.qtPlotManageTree.treeChangeShow(
                    item,
                    index,
                    true
                  );
                }
              }
            );
          }
        });
      } else {
        this.deleteObj(this.checkedData, val);
        let data = {
          id: val.id,
          scenarioId: qtPluginsManager.refs.qtPlotManage.scenesInfo.id,
          setupId: val.id,
        };
        deleteTxNode(this.http, this.baseUrl, data).then((res) => {
          if (res && res.data && res.data.code === 200) {
            if (
              qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.indexOf(
                data.setId
              ) !== -1
            ) {
              qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.splice(
                qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.indexOf(
                  data.setId
                ),
                1
              );
            }
            if (qtPluginsManager.refs.qtPlotManageTree)
              qtPluginsManager.refs.qtPlotManageTree.refreshTreeData(
                undefined,
                [3000]
              );
          }
        });
      }
      if (val.children) {
        val.children.forEach((i) => {
          i.isCheck = val.isCheck;
          if (val.isCheck) {
            this.pushObj(i, this.checkedData);
            addTxToScenario(this.http, this.baseUrl, [
              {
                scenarioId: qtPluginsManager.refs.qtPlotManage.scenesInfo.id,
                setupId: i.id,
              },
            ]).then(async (res) => {
              if (res && res.data && res.data.code === 200) {
                if (qtPluginsManager.refs.qtPlotManageTree)
                  await qtPluginsManager.refs.qtPlotManageTree.refreshTreeData(
                    undefined,
                    [3000]
                  );
                qtPluginsManager.refs.qtPlotManageTree.treeData[1].children.forEach(
                  (item, index) => {
                    if (item.id === val.id) {
                      qtPluginsManager.refs.qtPlotManageTree.treeChangeShow(
                        item,
                        index,
                        true
                      );
                    }
                  }
                );
              }
            });
          } else {
            this.deleteObj(this.checkedData, i);
            let data = {
              id: i.id,
              scenarioId: qtPluginsManager.refs.qtPlotManage.scenesInfo.id,
              setupId: i.id,
            };
            deleteTxNode(this.http, this.baseUrl, data).then((res) => {
              if (res && res.data && res.data.code === 200) {
                if (
                  qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.indexOf(
                    data.setId
                  ) !== -1
                ) {
                  qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.splice(
                    qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.indexOf(
                      data.setId
                    ),
                    1
                  );
                }
                if (qtPluginsManager.refs.qtPlotManageTree)
                  qtPluginsManager.refs.qtPlotManageTree.refreshTreeData(
                    undefined,
                    [3000]
                  );
              }
            });
          }
          if (i.children) {
            i.children.forEach((j) => {
              j.isCheck = val.isCheck;
              if (val.isCheck) {
                this.pushObj(j, this.checkedData);
                addTxToScenario(this.http, this.baseUrl, [
                  {
                    scenarioId:
                      qtPluginsManager.refs.qtPlotManage.scenesInfo.id,
                    setupId: j.id,
                  },
                ]).then(async (res) => {
                  if (res && res.data && res.data.code === 200) {
                    if (qtPluginsManager.refs.qtPlotManageTree)
                      await qtPluginsManager.refs.qtPlotManageTree.refreshTreeData(
                        undefined,
                        [3000]
                      );
                    qtPluginsManager.refs.qtPlotManageTree.treeData[1].children.forEach(
                      (item, index) => {
                        if (item.id === val.id) {
                          qtPluginsManager.refs.qtPlotManageTree.treeChangeShow(
                            item,
                            index,
                            true
                          );
                        }
                      }
                    );
                  }
                });
              } else {
                this.deleteObj(this.checkedData, j);
                let data = {
                  id: j.id,
                  scenarioId: qtPluginsManager.refs.qtPlotManage.scenesInfo.id,
                  setupId: j.id,
                };
                deleteTxNode(this.http, this.baseUrl, data).then((res) => {
                  if (res && res.data && res.data.code === 200) {
                    if (
                      qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.indexOf(
                        data.setId
                      ) !== -1
                    ) {
                      qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.splice(
                        qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.indexOf(
                          data.setId
                        ),
                        1
                      );
                    }
                    if (qtPluginsManager.refs.qtPlotManageTree)
                      qtPluginsManager.refs.qtPlotManageTree.refreshTreeData(
                        undefined,
                        [3000]
                      );
                  }
                });
              }
            });
          }
        });
      } else {
        // this.treeData.forEach((item) => {
        //   if (item.children) {
        //     let check = true;
        //     item.children.forEach((j) => {
        //       if (j.children) {
        //         let checked = true;
        //         j.children.forEach((i) => {
        //           if (i.isCheck === false) {
        //             checked = false;
        //           }
        //         });
        //         j.isCheck = checked;
        //       }
        //       if (j.isCheck === false) {
        //         check = false;
        //       }
        //     });
        //     item.isCheck = check;
        //   }
        // });
      }
      // this.plotAddToMap(this.checkedData)
      this.changeOpen(val);
    },
    deleteObj(oldArr, val) {
      oldArr.forEach((item, index) => {
        if (item.id === val.id) {
          oldArr.splice(index, 1);
        }
      });
    },
    pushObj(val, newArr) {
      let isPush = true;
      if (newArr.length === 0) newArr.push(val);
      newArr.forEach((item) => {
        if (item.id === val.id) {
          isPush = false;
        }
      });
      if (isPush) {
        newArr.push(val);
      }
    },
    async plotAddToMap(checkedData) {
      this.copyData = [];
      if (checkedData.length > 0) {
        for (let i = 0; i < checkedData.length; i++) {
          await getTxListData(this.http, this.baseUrl, checkedData[i].id).then(
            (res) => {
              if (res.data && res.data.code === 200 && res.data.result) {
                let plotIdList = [];
                if (res.data.result.length > 0) {
                  res.data.result.forEach((j) => {
                    plotIdList.push(j.dataId);
                  });
                  plotIdList = [...new Set(plotIdList)];
                  getDataEntryMap(this.http, this.baseUrl, plotIdList).then(
                    (res) => {
                      if (
                        res.data &&
                        res.data.code === 200 &&
                        res.data.result &&
                        res.data.result.length > 0
                      ) {
                        this.copyData = [...this.copyData, ...res.data.result];
                        this.copyData.forEach((item, index) => {
                          if (
                            !this.mapPlotObjList[item.id] ||
                            this.mapPlotObjList[item.id] === undefined
                          ) {
                            var plotTemp = new QTMap.QTMapObject(mapSDK, item);
                            plotTemp.activity = true;
                            if (!item.attributes.movable) {
                              plotTemp.geometryImmutable = true;
                            }
                            plotTemp.addToMap();
                            this.mapPlotObjList[plotTemp.id] = plotTemp;
                          }
                        });
                        if (i === checkedData.length - 1) {
                          this.changePlotFlag();
                        }
                      }
                    }
                  );
                } else {
                  if (i === checkedData.length - 1) {
                    this.changePlotFlag();
                  }
                }
              }
            }
          );
        }
      } else {
        this.copyData = [];
        this.changePlotFlag();
      }
    },
    changePlotFlag() {
      for (let k in this.mapPlotObjList) {
        if (!this.copyData.find((r) => r.id === k)) {
          this.mapPlotObjList[k].remove();
          delete this.mapPlotObjList[k];
        }
      }
    },
    changeOpen(val) {
      if (this.isMoreChoose) {
      } else {
        this.activeChooseList = [];
      }
      this.treeData.forEach((item) => {
        if (item.id === val.id) {
          item.open = !item.open;
          this.activeChooseList.push(item.id);
        } else {
          if (item.children) {
            item.children.forEach((j) => {
              if (j.id === val.id) {
                j.open = !j.open;
                this.activeChooseList.push(j.id);
              } else {
                if (j.children) {
                  j.children.forEach((i) => {
                    if (i.id === val.id) {
                      i.open = !i.open;
                      this.activeChooseList.push(i.id);
                    }
                  });
                }
              }
            });
          }
        }
      });
    },
    closeMenu() {
      this.isShowTreeRightMenu = false;
    },
    openMenu() {
      this.isShowTreeRightMenu = true;
    },
    contextmenu(val) {
      if (val.item.type === 1) {
        this.treeRightMenu.listIndex = 1;
      } else {
        this.treeRightMenu.listIndex = 0;
      }
      this.treeRightMenu.item = val.item;
      this.treeRightMenu.index = val.index;
      this.treeRightMenu.top = val.e.clientY;
      this.treeRightMenu.left = val.e.clientX;
      this.$refs.treeRightMenuHideInput.focus();
      this.activeChooseObjList = [];
      this.activeChooseObjList.push(val.item);
    },
    treeRightMenuItemClick(item) {
      switch (item.name) {
        case "修改名称":
          this.editPopup(this.activeChooseObjList[0]);
          break;
        case "编辑":
          this.txgcData = [];
          let result = [];
          this.dataDetail = "";
          this.findParent(this.treeData, this.activeChooseObjList[0], result);
          this.qtTxcjSystemsManagementDetailFlag = true;

          this.dataDetail = result.find((r) => r.type === 2);
          this.dataDetail.classifyId = result[0].id;
          this.dataDetail.txgc = this.activeChooseObjList[0].id;
          this.txgcId = this.activeChooseObjList[0].id;

          if (this.activeChooseObjList[0].type === 2) {
            this.txgcData.push({
              label: this.activeChooseObjList[0].name,
              value: this.activeChooseObjList[0].id,
            });
            if (
              this.activeChooseObjList[0].children &&
              this.activeChooseObjList[0].children.length > 0
            ) {
              this.activeChooseObjList[0].children.forEach((it) => {
                this.txgcData.push({ label: it.name, value: it.id });
              });
            }
          } else if (this.activeChooseObjList[0].type === 3) {
            if (this.dataDetail) {
              this.txgcData.push({
                label: this.dataDetail.name,
                value: this.dataDetail.id,
              });
              if (this.dataDetail.children && this.dataDetail.children.length) {
                this.dataDetail.children.forEach((it) => {
                  this.txgcData.push({ label: it.name, value: it.id });
                });
              }
            }
          }
          break;
        case "导出":
          break;
        case "删除":
          if (this.activeChooseObjList[0].type === 1) {
            deleteTxType(this.http, this.baseUrl, {
              id: this.activeChooseObjList[0].id,
            }).then((res) => {
              if (res.data && res.data.code === 200) {
                this.$message.success("删除成功!");
                this.getTreeData(this.countryValue);
                if (qtPluginsManager.refs.qtPlotManageTree)
                  qtPluginsManager.refs.qtPlotManageTree.refreshTreeData(
                    undefined,
                    [3000]
                  );
              }
            });
          } else if (this.activeChooseObjList[0].type === 2) {
            deleteTxMapData(this.http, this.baseUrl, {
              id: this.activeChooseObjList[0].id,
            }).then((res) => {
              if (res.data && res.data.code === 200) {
                this.$message.success("删除成功!");
                this.getTreeData(this.countryValue);
                if (qtPluginsManager.refs.qtPlotManageTree)
                  qtPluginsManager.refs.qtPlotManageTree.refreshTreeData(
                    undefined,
                    [3000]
                  );
              }
            });
          } else if (this.activeChooseObjList[0].type === 3) {
            deleteTxChildren(this.http, this.baseUrl, {
              id: this.activeChooseObjList[0].id,
            }).then((res) => {
              if (res.data && res.data.code === 200) {
                this.$message.success("删除成功!");
                this.getTreeData(this.countryValue);
                if (qtPluginsManager.refs.qtPlotManageTree)
                  qtPluginsManager.refs.qtPlotManageTree.refreshTreeData(
                    undefined,
                    [3000]
                  );
              }
            });
          }
          break;
      }
    },
    plotSearchInputBtnClick(val, isEnter) {
      this.searchText = val;
      this.getTreeData(this.countryValue);
    },
  },
  beforeDestroy() {
    pluginsManager.remove(this);
    this.changePlotFlag();
  },
};
</script>

<style lang="scss" scoped>

.qtTxcjSystemsManagement {
  display: flex;
  height: calc(100% - 50px);
  // border: 1px solid red;
  background-color: rgb(243, 243, 243);
  padding-bottom: 50px;
  width: 100%;
  flex-direction: column;
  overflow: hidden;
  .actionPopup {
    position: absolute;
    top: 20px;
    left: 450px;
  }
  .qtTxcjSystemsManagementDetail {
    width: 630px;
    position: fixed;
    left: 470px;
    top: 0;
    // border: 1px solid red;
  }
  .smallMode_head {
    color: #3074b0;
    font-weight: bold;
    margin-top: 20px;
  }
  .sjlb_box {
    width: 100%;
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    padding: 10px 10px 0px 20px;
    box-sizing: border-box;
    overflow: hidden;
    // border: 1px solid red;
    .qtTree {
      width: 100%;
      box-sizing: border-box;
      border: 1px solid black;
      background-color: #fff;
      overflow-y: auto;
      overflow-x: hidden;
      padding: 10px 25px 10px 0;
      margin: 0;
      flex: 1;
    }
    .float_left {
      width: 100%;
      .qt-button {
        width: 40%;
      }
    }
    .control {
      width: 100%;
      .control_list {
        margin: 10px 0;
        width: 100%;
        display: flex;
        height: 30px;
        flex-direction: row;
        label {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          margin-right: 5px;
          width: 72px;
        }
        .qtSelect {
          flex: 1;
        }
        .plotSearchInputWrapper {
          flex: 1;
          height: 100%;
          display: flex;
          position: relative;
          .plotSearchInput {
            flex: 1;
            height: 100%;
          }
          .plotSearchInputBtn {
            position: absolute;
            right: 10px;
            top: 50%;
            width: 18px;
            height: 18px;
            transform: translateY(-50%);
            cursor: pointer;
            user-select: none;
          }
        }
      }
    }
    .bottom_box {
      margin-top: 20px;
      user-select: none;
      cursor: pointer;
    }
  }
  .treeRightMenu {
    position: fixed;
    background: #fff;
    border: solid 1px #7f7f7f;
    padding: 10px;
    z-index: 11;
    display: flex;
    flex-direction: column;
    grid-gap: 10px;
    .treeRightMenuRow {
      display: flex;
      cursor: pointer;
      user-select: none;
      &:hover {
        background: #ffe699;
      }
    }
    .treeRightMenuRowDashline {
      height: 1px;
      border-bottom: 1px solid #d9d9d9;
    }
  }
  .treeRightMenuHideInput {
    position: fixed;
    width: 0px;
    height: 0px;
    overflow: hidden;
    max-width: 0px;
    max-height: 0px;
    border: 0;
    left: -100%;
    top: -100%;
  }
}
</style>