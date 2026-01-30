<template>
  <div class="qtZzsjDefaultInfoEdit">
    <div class="head">
      <div class="head_list">
        <label>国家/地区筛选</label>
        <qtSelect v-model="countryValue" :selectList="countryOptions" @change="selectChange" placeholder="国家/地区"
          class="qtSelect" :isMoreChoose="true">
        </qtSelect>
        <qtTextInput ref="formOptionItemCountry" class="formOptionItem" :value="countryValue" :disabled="true"/>
      </div>
      <div class="head_list">
        <label>类型筛选</label>
        <qtNewTreeSelect ref="qtNewTreeSelect" class="qtSelect" :treeData="treeData" :http="http" :baseUrl="baseUrl" @chooseObj="chooseObj" />
        <qtTextInput ref="formOptionItem" class="formOptionItem" :value="chooseText" :disabled="true" />
      </div>
      <div class="head_list">
        <label>排序方式</label>
        <qtSelect v-model="pxValue" :selectList="options" @change="selectChange" class="qtSelect">
        </qtSelect>
        <div class="qt-button_right">
          <div class="qt-button" @click="clearPlot">清除图上显示</div>
        </div>
      </div>
    </div>
    <div class="table_box">
      <qtTable class="qtTable" :tableHeadObj="tableHeadObj" :desserts="desserts" :selectList="selectList" :isShowCheck="true"
        @nodeCheckObj="nodeCheckObj" @handleTr="handleTr" :tableChooseList="tableChooseList" @contextmenu="contextmenu"
        @currentChange="currentChange" @sizeChange="sizeChange" :size="sizePage" :total="total" :current="currentPage"
        @selectValue="selectValue" />
    </div>
    <div class="control_box">
      <div class="control_box_title">选中项至数据集</div>
      <div class="control_box_button">
        <!-- <div class="qt-button" @click="changeDataArray('new')">创建到新数据集</div> -->
        <div class="qt-button" @click="openPopup('new')">创建到新数据集</div>
        <div class="qt-button" @click="openPopup('old')">添加到已有数据集</div>
      </div>
      <div class="control_box_button">正在编辑数据集</div>
      <div class="control_box_button">
        <div class="qt-button show_info_btn">{{ nowEditData.name }}</div>
        <div class="qt-button" @click="changeDataArray('now')">
          添加至此数据集
        </div>
      </div>
    </div>
    <div class="treeRightMenu" v-show="isShowTreeRightMenu"
      :style="`top:${treeRightMenu.top}px;left:${treeRightMenu.left}px;`">
      <div v-for="(item, index) in treeRightMenuList[treeRightMenu.listIndex]" :key="index"
        @mousedown="treeRightMenuItemClick(item)" :class="`treeRightMenuRow${item.type || ''}`"
        :style="{ color: item.disabled ? '#ccc' : '#000000' }">
        <span v-html="item.icon" class="btnImg"></span>
        {{ item.name || "" }}
      </div>
    </div>
    <!-- 隐藏input用于实现失焦 -->
    <input class="treeRightMenuHideInput" ref="treeRightMenuHideInput" @blur="closeMenu" @focus="openMenu" type="text" />
  </div>
</template>

<script>
import {
  getDataSet,
  editDataSet,
  editDataEntry,
  zzsjGetDefaultList,
  zzsjGetDefaultTypeList,
  addDataSet,
} from "@p/http/qtZzsj.js";
export default {
  name: "qtZzsjDefaultInfoEdit",
  props: ["countryOptions", "http", "baseUrl", "zcssId", "creatDataOptions","nowStyleDataObj"],
  data() {
    return {
      treeData: [],
      countryValue: "",
      typeValue: "country",
      options: [
        {
          value: "country",
          label: "国家",
        },
        {
          value: "name",
          label: "名称",
        },
        {
          value: "displayLevel",
          label: "显示等级",
        },
        {
          value: "zdy",
          label: "自定数据项",
        },
      ],
      tableHeadObj: {
        id: "表头",
        isCheck: false,
        // tableHeadList: ["序号", "设施名称", "国家/地区", "显示等级"],
        tableHeadList: [
          {
            text: "序号",
            code: "index",
          },
          {
            text: "设施名称",
            code: "name",
          },
          {
            text: "国家/地区",
            code: "country",
          },
          {
            text: "显示等级",
            code: "displayLevel",
          },
        ],
      },
      desserts: [],
      selectList: [],
      tableChooseList: [],
      tableChooseObjList: [],
      pxValue: "country",
      sizePage: 10,
      total: 10,
      currentPage: 1,
      activeChooseList: [],
      typesSelectTreeData: [
        {
          label: "111",
          value: "1",
          children: [
            {
              label: "222",
              value: "2",
            },
          ],
        },
      ],
      treeRightMenu: { top: 100, left: 100, index: [], listIndex: 0 },
      treeRightMenuList: [
        [
          { name: "显示等级设定" },
          { name: "一级" },
          { name: "二级" },
          { name: "三级" },
          { name: "四级" },
          { type: "Dashline" },
          { name: "查看数据" },
          { name: "关联数据" },
        ],
      ],
      isShowTreeRightMenu: false,
      isMoreChoose: false,
      chooseText: "",
      checkDataSetId: "",
      checkIdList: [],
      selectValueText: "",
      nowEditData: "",
      dataOptions: {},
      getSeleteData: [],
      tabelCheckedList: [],
      updataListNum: 1
    };
  },
  created() {
  },
  mounted() {
    document.addEventListener("keydown", (event) => {
      if (event.ctrlKey) {
        this.isMoreChoose = true;
      }
    });
    document.addEventListener("keyup", (event) => {
      if (!event.ctrlKey) {
        this.isMoreChoose = false;
      }
    });
    this.getList();
    this.getTreeData();
    this.$refs.formOptionItemCountry.$el.children[0].style.backgroundColor = "#ccc"
    this.$refs.formOptionItem.$el.children[0].style.backgroundColor = "#ccc"
  },
  methods: {
    openPopup(type) {
      this.popupType = type;
      if (type === "new") {
        this.$emit("openPopup", {
          title: "创建数据集",
          type: "name",
          options: [
            {
              name: "名称",
              type: "textInput",
              key: "name",
            },
          ],
        });
      } else if (type === "old") {
        getDataSet(this.http, this.baseUrl, this.zcssId, false).then((res) => {
          if (res.data && res.data.code === 200 && res.data.result) {
            this.getSeleteData = []
            res.data.result.forEach((item) => {
              this.getSeleteData.push({ value: item.id, label: item.name, ...item });
            });
            this.$emit("openPopup", {
              title: "选择数据集",
              type: "name",
              options: [
                {
                  name: "数据集",
                  type: "select",
                  key: "id",
                  selectList: this.getSeleteData,
                },
              ],
            });
          }
        });
      }
    },
    changeDataArray(type) {
      this.popupType = type || this.popupType;
      let data = {
        pid: this.zcssId,
        // name: "123456",
        dataEntries: this.tabelCheckedList,
        additionalInfo: JSON.stringify(this.nowStyleDataObj),
        dataSets: [],
        describe: "",
      };
      if (this.popupType === "new") {
        data.name = this.dataOptions.name;
      } else if (this.popupType === "now") {
        data.id = this.nowEditData.id;
        data.name = this.nowEditData.name;
      } else if (this.popupType === "old") {
        data.id = this.dataOptions.id;
        this.nowEditData = this.getSeleteData.find(r => r.id === data.id)
      }
      if(this.nowEditData !== ''){
        this.addDataSet(data);
      }else{
        this.$message.warning("请先打开或创建一个数据集！")
      }
    },
    addDataSet(data) {
      addDataSet(this.http, this.baseUrl, data).then((res) => {
        if (res.data && res.data.code === 200) {
          this.$message.success("创建成功!");
          this.$emit('updataListNum', this.updataListNum * 2)
          this.nowEditData = res.data.result;
        }
      });
    },
    nodeObj(val) {
      let mapData = [];
      this.treeData.forEach((item) => {
        if (item.id === val.id) {
          item.isCheck = val.isCheck;
          if (item.children) {
            item.children.forEach((j) => {
              j.isCheck = item.isCheck;
              if (j.isCheck) {
                mapData.push(j.id);
              }
            });
          }
        } else {
          if (item.children) {
            item.children.forEach((j) => {
              if (j.id === val.id) {
                j.isCheck = val.isCheck;
                if (j.isCheck) {
                  mapData.push(j.id);
                }
              }
            });
          }
        }
      });
      this.treeData.forEach((item) => {
        if (item.children) {
          let check = false;
          item.children.forEach((j) => {
            if (j.isCheck === true) {
              check = true;
            }
          });
          item.isCheck = check;
        }
      });
      this.changeOpen(val);
      mapData = [...new Set(mapData)];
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
          if (item.children) {
            item.children.forEach((i) => {
              this.activeChooseList.push(i.id);
            });
          } else {
            getDataSet(this.http, this.baseUrl, item.id, true, "107").then(
              (res) => {
                if (
                  res.data &&
                  res.data.code === 200 &&
                  res.data.result &&
                  res.data.result.length > 0
                ) {
                  item.children = res.data.result;
                  item.children.forEach((j) => {
                    j.open = false;
                    j.isCheck = item.isCheck;
                    j.showCheckBox = true;
                    this.activeChooseList.push(j.id);
                  });
                }
              }
            );
          }
        } else {
          if (item.children) {
            item.children.forEach((j) => {
              if (j.id === val.id) {
                j.open = !j.open;
                this.activeChooseList.push(j.id);
              }
            });
          }
        }
      });
      this.activeChooseList = [...new Set(this.activeChooseList)];
    },
    getTreeData() {
      getDataSet(this.http, this.baseUrl, this.zcssId, true, "107").then(
                (res) => {
                  if (res.data && res.data.code === 200 && res.data.result) {
                    this.treeData = res.data.result;
                    this.treeData.forEach((j) => {
                      j.open = false;
                      j.isCheck = false;
                      j.showCheckBox = true;
                      getDataSet(this.http, this.baseUrl, j.id, true, "107").then(
                        (r) => {
                          if (
                            r.data &&
                            r.data.code === 200 &&
                            r.data.result &&
                            r.data.result.length > 0
                          ) {
                            j.children = r.data.result;
                            j.children.forEach((w) => {
                              w.open = false;
                              w.isCheck = false;
                              w.showCheckBox = true;
                            });
                          }
                        }
                      );
                    });
                  }
                }
              );
    },
    clearPlot() {
      this.$emit("clearPlot");
      this.tableHeadObj.isCheck = false
      this.desserts.forEach((item) => {
        item.isCheck = false;
      });
    },
    currentChange(val) {
      this.currentPage = val;
      this.getList();
    },
    sizeChange(val) {
      this.sizePage = val;
      // this.getList();
    },
    selectChange() {
      this.getList();
    },
    closeMenu() {
      this.isShowTreeRightMenu = false;
    },
    openMenu() {
      this.isShowTreeRightMenu = true;
    },
    contextmenu(val) {
      this.treeRightMenu.listIndex = 0;
      this.treeRightMenu.item = val.item;
      this.treeRightMenu.index = val.index;
      this.treeRightMenu.top = val.e.clientY;
      this.treeRightMenu.left = val.e.clientX;
      this.$refs.treeRightMenuHideInput.focus();
      this.activeChooseObjList = [];
      this.treeData.forEach((j) => {
        if (j.children) {
          if (j.id === val.item.id) {
            j.children.forEach((i) => {
              this.activeChooseObjList.push(i);
            });
          } else {
            j.children.forEach((i) => {
              if (this.activeChooseList.indexOf(i.id) !== -1) {
                this.activeChooseObjList.push(i);
              } else if (i.id === val.item.id) {
                this.activeChooseObjList.push(i);
              }
            });
          }
        } else {
          if (this.activeChooseList.indexOf(j.id) !== -1) {
            this.activeChooseObjList.push(j);
          } else if (j.id === val.item.id) {
            this.activeChooseObjList.push(j);
          }
        }
      });
      this.tableChooseObjList = [];
      this.desserts.forEach((k) => {
        if (this.tableChooseList.indexOf(k.id) !== -1) {
          this.tableChooseObjList.push(k);
        } else if (k.id === val.item.id) {
          this.tableChooseObjList.push(k);
        }
      });
    },
    treeRightMenuItemClick(item) {
      switch (item.name) {
        case "一级":
          this.editDataEntry(1);
          break;
        case "二级":
          this.editDataEntry(2);
          break;
        case "三级":
          this.editDataEntry(3);
          break;
        case "四级":
          this.editDataEntry(4);
          break;
        case "查看数据":
          this.$emit(
            "checkTabTo",
            "设施数据信息",
            this.tableChooseObjList[this.tableChooseObjList.length - 1]
          );
          break;
        case "关联数据":
          this.$emit(
            "checkTabTo",
            "设施关联数据",
            this.tableChooseObjList[this.tableChooseObjList.length - 1]
          );
          break;
      }
    },
    editDataEntry(val) {
      let prams = [];
      this.tableChooseObjList.forEach((j) => {
        if (val === 1) {
          j.displayLevel = "一级";
        } else if (val === 2) {
          j.displayLevel = "二级";
        } else if (val === 3) {
          j.displayLevel = "三级";
        } else if (val === 4) {
          j.displayLevel = "四级";
        }
        prams.push({
          id: j.id,
          displayLevel: val,
        });
      });
      editDataEntry(this.http, this.baseUrl, prams).then((res) => {
        if (res.data && res.data.code === 200) {
          this.$message.success("修改成功!");
          prams.forEach(item => {
            if(mapSDK._objectMap[item.id]){
              mapSDK._objectMap[item.id]._options.attributes.displayLevel = item.displayLevel
            }
          })
        }
      });
    },
    nodeCheckObj(val) {
      this.tabelCheckedList = []
      if (val.id !== this.tableHeadObj.id) {
        let changeAllCheck = true;
        this.desserts.forEach((item) => {
          if (item.id === val.id) {
            item.isCheck = val.isCheck;
          }
          if (item.isCheck === false) {
            changeAllCheck = false;
          } else {
            this.tabelCheckedList.push(item.id)
          }
        });
        this.$emit("tableChange", { id: val.id, isCheck: val.isCheck });
        this.tableHeadObj.isCheck = changeAllCheck;
      } else {
        this.desserts.forEach((item) => {
          item.isCheck = val.isCheck;
          if (item.isCheck === true) {
            this.tabelCheckedList.push(item.id)
          }
          this.$emit("tableChange", { id: item.id, isCheck: item.isCheck });
        });
      }
    },
    handleTr(val) {
      if (this.isMoreChoose) {
      } else {
        this.tableChooseList = [];
      }
      if (val.id === this.tableHeadObj.id) {
      } else {
        if (!this.tableChooseList.includes(val.id)) {
          this.tableChooseList.push(val.id);
        }
      }
    },
    inputChange() {
      console.log();
      // this.countryValue = ""
    },
    selectValue(val) {
      this.selectValueText = val;
    },
    getList() {
      let countryValue = [];
      this.countryOptions.forEach((item) => {
        if (this.countryValue.indexOf(item.label) !== -1) {
          countryValue.push(item.value);
        }
      });
      if (this.checkIdList.length === 0) {
        this.checkIdList = [this.zcssId];
      }
      if (this.pxValue == "zdy") {
        this.pxValue = this.selectValueText;
      }
      let prams = {
        countries: countryValue,
        currentPage: this.currentPage,
        dataSetIds: this.checkIdList,
        pageSize: this.sizePage,
        customOrderParams: [
          {
            customCol: this.pxValue,
            customOrderMode: 1,
          },
        ],
      };
      if (this.checkDataSetId !== "") {
        prams.dataSetId = this.checkDataSetId;
      }
      zzsjGetDefaultList(this.http, this.baseUrl, prams).then((res) => {
        if (res.data && res.data.code === 200 && res.data.result) {
          let data = res.data.result;
          data.forEach((item, index) => {
            item.index = index + 1;
            if (item.displayLevel === 1) {
              item.displayLevel = "一级";
            } else if (item.displayLevel === 2) {
              item.displayLevel = "二级";
            } else if (item.displayLevel === 3) {
              item.displayLevel = "三级";
            } else if (item.displayLevel === 4) {
              item.displayLevel = "四级";
            }
            let getCountry = this.countryOptions.find(
              (r) => r.value == item.country
            );
            if (getCountry) {
              item.country = getCountry.label;
            }
            item.isCheck = false
          });
          this.desserts = data;
          this.selectList = [
            {
              text: "自定数据项",
              value: 0,
            },
          ];
          zzsjGetDefaultTypeList(this.http, this.baseUrl, prams).then(res => {
            if (res.data && res.data.code === 200 && res.data.result){
              res.data.result.forEach((j) => {
                this.selectList.push({
                  text: j.fieldAlias,
                  value: j.fieldName,
                });
              });
            }
          })
        }
        if (res.data.page) {
          this.total = res.data.page.total;
          this.sizePage = res.data.page.pageSize;
          this.currentPage = res.data.page.page;
        }
      });
    },
    chooseObj(val) {
      this.chooseText = val.chooseText;
      this.checkIdList = val.chooseId;
      this.getList();
    },
    textInputClear() {
      this.chooseText = '';
      this.checkIdList = [];
      this.getList();
    }
  },
  watch: {
    creatDataOptions: {
      deep: true,
      handler(val) {
        this.dataOptions = val;
        this.changeDataArray();
      },
    },
  },
};
</script>

<style lang="scss" scoped>
.qtZzsjDefaultInfoEdit {
  // border: 1px solid red;
  display: flex;
  width: 100%;
  height: calc(100% - 50px);
  padding-bottom: 50px;
  flex-direction: column;
  overflow-y: hidden;

  .qtTable {
    min-height: 600px;
  }

  .table_box {
    // flex: 1;
    overflow-y: hidden;
    // border: 1px solid red;
  }

  .control_box_button {
    display: flex;
    padding: 0 20px;
    margin-top: 5px;

    .show_info_btn {
      background-color: #fff;
      border: #666 1px solid;
      justify-content: flex-start;
      color: #3376b2;
    }

    .qt-button {
      width: 50%;
      margin-bottom: 10px;
    }

    .qt-button:first-child {
      margin-right: 20px;
    }
  }

  .head {
    margin: 20px 0 10px 0;
    width: 100%;

    .head_list {
      display: flex;
      flex-direction: row;
      margin-bottom: 8px;

      label {
        display: flex;
        align-items: center;
        margin-right: 10px;
        width: 110px;
        justify-content: right;
      }

      .qt-button_right {
        flex: 1;
        display: flex;

        justify-content: right;

        .qt-button {
          width: 110px;
        }
      }

      .qtSelect {
        height: 36px;
        width: 130px;
        margin-right: 8px;
      }

      .formOptionItem {
        height: 36px;
        flex: 1;
      }
    }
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
</style>