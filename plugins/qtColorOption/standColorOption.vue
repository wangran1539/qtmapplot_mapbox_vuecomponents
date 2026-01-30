<!--
 * @Date: 2023-10-19 17:51:17
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-11-10 18:53:03
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\qtColorOption\standColorOption.vue
-->
<template>
  <!-- 立场颜色配置 -->
  <div class="smallMode standColorOption">
    <div class="smallMode_head">
      立场颜色配置：{{inputValue}}
    </div>
    <div class="smallMode_body">
      <!-- <input type="text"
             :value="inputValue"
             placeholder="请输入数据"
             id="standColorInput" /> -->
      <!-- <div class="buttons">
        <div class="qt-button save">
          <div v-html="svgConfig.saveBtn"></div>
          保存
        </div>
        <div class="qt-button other-save">
          <div v-html="svgConfig.saveBtn"></div>
          另存
        </div>
        <div class="qt-button close">
          关闭
        </div>
      </div> -->

      <!-- 立场列表 -->
      <div class="stand">
        <draggable v-model="standOption"
                   animation="300"
                   @end="onEnd">
          <transition-group>
            <div class="standItem"
                 v-for="item in standOption"
                 :key="item.id"
                 @mouseenter="item.editVisible = true"
                 @mouseleave="item.editVisible = false">
              <div class="standItem_head">
                <el-popover placement="bottom"
                            :style="{
                  position: 'relative',
                  zIndex: 2,
                  pointerEvents: 'none'
                }"
                            trigger="click"
                            width="200">
                  <!-- <tsbhColorPicker style="width: 100%; height: 150px"
                                   v-model="item.color"
                                   color-format="rgb">
                  </tsbhColorPicker> -->
                  <div class="standItem_head_title"
                       :title="item.name"
                       :style="{
                    background: item.color,
                    cursor: 'pointer',
                  }"
                       slot="reference">
                    {{ item.name }}
                  </div>
                </el-popover>
                <div class="backgro"
                     :style="{
                  background: item.color,
                }"></div>
                <qtColorEdit :http="http" :baseUrl="baseUrl" style="width: 78px;height: 100%;position: absolute;top: 0;left: 0;" 
                  v-model="item.color"
                  :gradientColor='false'
                  :colorPicker="true"
                  @change="editSchemeColor($event,item)"
                  >
                </qtColorEdit>

                <div class="standItem_edit"
                     style="background: transparent; width: 100%">
                  <div class="renameBtn"
                       v-show="item.editVisible">
                    <div style="width: 20px; height 100%;"
                         v-html="svgConfig.qtColorEditNameBtn"
                         title="编辑名称"
                         @click="editposition(item)"></div>
                  </div>
                  <div class="renameBtn"
                       v-show="item.editVisible">
                    <div style="width: 20px; height 100%;"
                         v-html="svgConfig.qtColorDeleteBtn"
                         title="删除"
                         @click="delPosotion(item)"></div>
                  </div>

                  <el-popover placement="right"
                              width="300"
                              trigger="click"
                              popper-class="popper"
                              @show="openCheckCountry(item)">
                    <!-- <el-input style="margin-bottom: 15px"
                              size="mini"
                              placeholder="输入关键字进行过滤"
                              v-model="filterText">
                    </el-input>
                    <el-tree :data="countryData"
                             :ref="`tree${item.id}`"
                             @check="checkChangeMethod"
                             :filter-node-method="filterNode">
                      <span class="custom-tree-node"
                            slot-scope="{ node, data }">
                        <el-checkbox v-model="data.checked"
                                     :style="{
                          color: current.includes(data.id)
                            ? '#ccc'
                            : '#606266',
                        }"
                                     @change="checkChangeMethod($event, data)">{{ node.label }}</el-checkbox>
                      </span>
                    </el-tree> -->
                    <div class="qt-tree">
                      <qtCheckBox v-for="(item,key) in countryData"
                                  :key="key"
                                  v-model="item.checked"
                                  :label="item.label"
                                  @change="checkChangeMethod($event,item)">

                      </qtCheckBox>
                    </div>
                    <div class="qt-button addCountryBtn"
                         v-show="item.editVisible"
                         slot="reference">
                      增加国家
                      <span class="el-icon-arrow-right"></span>
                    </div>
                  </el-popover>
                </div>
              </div>
              <div class="standItem_body">
                <div class="standCountryItem"
                     v-for="(i, k) in item.rpositionCountryVOS"
                     :key="k">
                  {{ i.tsDictCountry && i.tsDictCountry.name }}
                </div>
              </div>
            </div>
          </transition-group>
        </draggable>
      </div>
      <div style="display: flex">
        <!-- <div class="qt-button" @click="exportScheme">
          <div v-html="svgConfig.qtColorSaveBtn"></div>
          另存方案
        </div> -->
        <div class="noRadiusButton"
             @click="addStand">
          <div class="btnIcon" v-html="svgConfig.qtColorAddBtn"></div>
          新建立场
        </div>
      </div>
    </div>
    <!-- 新建 -->
    <el-dialog title="新建立场"
               width="30%"
               :modal="false"
               :visible.sync="schemePositionVisible">
      <el-form :model="schemePositionForm">
        <el-form-item label="立场名称">
          <el-input v-model="schemePositionForm.name"></el-input>
        </el-form-item>
        <el-form-item label="颜色">
          <div class="block">
            <el-color-picker v-model="schemePositionForm.color"></el-color-picker>
          </div>
        </el-form-item>
        <el-form-item>
          <el-button @click="addSchemePosition">确认</el-button>
          <el-button @click="schemePositionVisible = false">取消</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
    <!-- 编辑 -->
    <el-dialog title="编辑立场"
               width="30%"
               :modal="false"
               :visible.sync="editSchemePositionVisible">
      <el-form :model="editSchemePositionForm">
        <el-form-item label="方案名称">
          <el-input v-model="editSchemePositionForm.name"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button @click="editSchemePosition">确认</el-button>
          <el-button @click="editSchemePositionVisible = false">取消</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>
 
<script>
import {
  saveOrUpdate,
  getInfoById,
  getCountryList,
  delPosotion,
  editPosCon,
  delPosCon,
  exportFile,
  getIdsById,
  saveOrUpdateBatches,
} from "@p/http/qtColorOption";

import draggable from "vuedraggable";
import svgConfig from "@p/svgConfig";

export default {
  props: ["schemePositionValue", "http", "baseUrl"],
  data () {
    return {
      nowCurrent: [],
      current: [],
      defaultProps: {
        children: "children",
        label: "label",
      },
      filterText: "",
      nowPosition: [],
      inputValue: "",
      svgConfig,
      standOption: [],
      schemePositionVisible: false,
      schemePositionForm: {
        color: "",
        id: "",
        name: "",
      },
      editSchemePositionVisible: false,
      editSchemePositionForm: {
        color: "",
        id: "",
        name: "",
      },
      countryData: [],
    };
  },
  components: {
    draggable,
  },
  watch: {
    schemePositionValue: function (n, o) {
      if(n){
        let list = n.list;
        this.standOption = list;
        this.inputValue = n.from.name;
      }else{
        this.standOption = [];
        this.inputValue = '';
      }
    },
    filterText: function (val) {
      this.$refs["tree" + this.nowPosition.id][0].filter(val);
    },
  },
  mounted () { },
  methods: {
    // 拖拽结束
    onEnd (e) {
      console.log(this.standOption);
      console.log(e);
      saveOrUpdateBatches(this.http, this.baseUrl, this.standOption).then(
        (res) => {
          if (res.data.code == "200") {
          } else {
            console.log("排序失败");
          }
        }
      );
    },
    filterNode (value, data) {
      if (!value) return true;
      return data.label.indexOf(value) !== -1;
    },
    // 导出
    exportScheme () {
      exportFile(
        this.http,
        this.baseUrl,
        this.schemePositionValue.from.id
      ).then((res) => {
        console.log(res.data);
        let data = JSON.stringify(res.data, null, 4);
        let blob = new Blob([data], { type: "Application/json" });
        if ("msSaveOrOpenBlob" in navigator) {
          window.navigator.msSaveOrOpenBlob(
            blob,
            this.schemePositionValue.from.name
          );
        } else {
          const elink = document.createElement("a");
          elink.download = this.schemePositionValue.from.name + ".json";
          elink.style.display = "none";
          elink.href = URL.createObjectURL(blob);
          document.body.appendChild(elink);
          elink.click();
          URL.revokeObjectURL(elink.href);
          document.body.removeChild(elink);
        }
      });
    },
    // 获取当前选中的方案的立场列表
    getSchemePosition () {
      let parmas = {
        id: this.schemePositionValue.from.id,
      };
      getInfoById(this.http, this.baseUrl, parmas).then((res) => {
        this.standOption = res.data.result.positionVOS.map((v) => {
          v.editVisible = false;
          return v;
        });
      });
    },
    // 新建立场
    addSchemePosition () {
      let parmas = {
        color: this.schemePositionForm.color,
        id: "",
        name: this.schemePositionForm.name,
        tsSchemeRColorPosition: {
          id: "",
          positionId: "",
          schemeColorId: this.schemePositionValue.from.id,
        },
      };
      saveOrUpdate(this.http, this.baseUrl, parmas).then((res) => {
        if (res.data.code == "200") {
          this.getSchemePosition();
          this.schemePositionVisible = false;
        }
      });
    },

    // 打开新增方案弹框
    addStand () {
      if (!this.inputValue) {
        return this.$message.error("请选择方案");
      }
      this.schemePositionVisible = true;
    },
    // 树勾选
    checkChangeMethod (flag, b, c) {
      console.log(flag, b, c);
      if (flag) {
        // 增
        let parmas = {
          countyId: b.id,
          id: "",
          positionId: this.nowPosition.id,
          tsDictCountry: {
            id: b.id,
            name: b.label,
          },
        };
        editPosCon(this.http, this.baseUrl, parmas).then((res) => {
          this.getSchemePosition();
        });
      } else {
        console.log("删除");
        // 减
        let parmas = {
          countryId: b.id,
          id: "",
          positionId: this.nowPosition.id,
        };
        delPosCon(this.http, this.baseUrl, parmas).then((res) => {
          this.getSchemePosition();
        });
      }
    },
    // 打开新增国家
    openCheckCountry (item) {
      this.filterText = "";
      this.getIdsById(item.id);
      this.nowPosition = item;
      let arr = [];
      item.rpositionCountryVOS &&
        item.rpositionCountryVOS.forEach((v) => {
          v.countryId && arr.push(v.countryId);
        });
    },
    // 打开修改立场名称
    editposition (item) {
      this.editSchemePositionVisible = true;
      this.editSchemePositionForm.color = item.color;
      this.editSchemePositionForm.id = item.id;
      this.editSchemePositionForm.name = item.name;
    },
    // ？？？这个方法有问题
    changeColor (item) {
      let parmas = {
        color: item.color,
        id: item.id,
        name: item.name,
        tsSchemeRColorPosition: {
          id: "",
          positionId: item.id,
          schemeColorId: this.schemePositionValue.from.id,
        },
      };
      saveOrUpdate(this.http, this.baseUrl, parmas).then((res) => {
        if (res.data.code == "200") {
          this.getSchemePosition();
          this.editSchemePositionVisible = false;
        }
      });
    },
    // 编辑立场
    editSchemePosition () {
      let parmas = {
        color: this.editSchemePositionForm.color,
        id: this.editSchemePositionForm.id,
        name: this.editSchemePositionForm.name,
        tsSchemeRColorPosition: {
          id: "",
          positionId: this.editSchemePositionForm.id,
          schemeColorId: this.schemePositionValue.from.id,
        },
      };
      saveOrUpdate(this.http, this.baseUrl, parmas).then((res) => {
        if (res.data.code == "200") {
          this.getSchemePosition();
          this.editSchemePositionVisible = false;
        }
      });
    },
    editSchemeColor(val,item){
      let parmas = {
        color: val,
        id: item.id,
      };
      saveOrUpdate(this.http, this.baseUrl, parmas).then((res) => {});
    },
    // 删除立场
    delPosotion (item) {
      delPosotion(this.http, this.baseUrl, item).then((res) => {
        if (res.data.code == "200") {
          this.$message.success("删除成功");
          this.getSchemePosition();
        }
      });
    },
    getIdsById (id) {
      getIdsById(this.http, this.baseUrl, id).then((res) => {
        if (res.data.code == "200") {
          this.nowCurrent = res.data.result.currentCountryIds;
          this.current = res.data.result.allCountryIds;
          //过滤
          this.nowCurrent.forEach((a) => {
            this.current = this.current.filter((v) => v != a);
          });
          console.log(res.data.result);
          // 获取国家列表
          getCountryList(this.http, this.baseUrl).then((res) => {
            if (res.data.code == "200") {
              this.countryData = res.data.result.map((v) => ({
                id: v.id,
                label: v.name,
                checked: this.nowCurrent.includes(v.id) ? true : false,
              }));
            }
          });
        }
      });
    },
  },
  beforeDestroy () { },
};
</script>

<style lang="scss" scoped>
.smallMode {
  width: 100%;
  display: flex;
  flex-direction: column;
  margin-top: 20px;
  .smallMode_head {
    color: #3074b0;
    font-weight: bold;
  }
  .smallMode_body {
    width: 100%;
    padding: 10px 10px 0px 20px;
    box-sizing: border-box;
    flex: 1;
  }
  .noRadiusButton{ 
    border: 1px solid #000;
    background: #e6e6e6;
    cursor: pointer;
    padding: 2px 10px;
    margin-top: 10px;
    display: flex;
    align-items: center;
    .btnIcon{
      margin-right: 6px;
      display: flex;
      align-items: center;
    }
  }
}

// .el-tree {
//   max-height: 300px !important;
//   overflow: auto;
// }

// .smallMode_body {
//   margin-left: 20px;
// }

// #standColorInput {
//   width: 90%;
//   height: 30px;
//   display: flex;
//   margin-bottom: 10px;
//   outline: none;
//   border-radius: 5px;
// }
// .buttons{
//   width: 90%;
//   display: grid;
//   grid-gap: 5px;
//   grid-template-columns: repeat(6,1fr);
//   .save{
//     width: auto;
//     grid-column: 1/3;
//   }
//   .other-save{
//     width: auto;
//     grid-column: 3/5;
//   }
//   .close{
//     width: auto;
//     grid-column: 6/7;
//   }
// }
.qt-button {
  width: 120px;
  height: 30px;
  border: 1px solid #000;
  display: flex;
  border-radius: 5px;
  justify-content: space-evenly;
  align-items: center;
  // margin: 0 8px;
  background: rgba(230, 230, 230, 1);
  cursor: pointer;
  div {
    width: 20px;
    height: 20px;
  }
}
.qt-tree {
  max-height: 300px;
  overflow-y: auto;
}
.stand {
  // width: 90%;
  // left: 5%;
  // margin-top: 20px;

  .standItem {
    width: 100%;
    display: flex;
    flex-direction: column;
    padding: 6px 0;
    margin-top: 4px;
    &:first-of-type{
      margin-top: 0;
    }
    &:hover{
      background: #fff;
    }
    .standItem_head {
      // height: 30px;
      height: 100%;
      width: 100%;
      display: flex;
      flex-direction: row;
      flex-wrap: nowrap;
      // overflow: hidden;
      position: relative;

      .standItem_head_title {
        border: 1px solid #000;
        padding: 2px;
        width: 78px;
        text-align: center;
        color: white;
        font-weight: bolder;
        text-align: center;
        overflow: hidden;
        // 超出省略
        white-space: nowrap;
        text-overflow: ellipsis;
      }

      .standItem_edit {
        display: flex;
        align-items: center;
        position: relative;
        z-index: 2;

        .addCountryBtn {
          width: 100px;
          height: 20px !important;
          margin-left: 50px;
          color: #000;
          cursor: pointer;
        }

        .renameBtn {
          margin-left: 5px;
          width: 20px;
          height: 20px;
          border: 1px solid #000;
          background: rgb(230, 230, 230);
          color: #000;
          cursor: pointer;
          outline: none;
        }

        // .renameBtn:hover {
        //   border: 2px solid blueviolet;
        // }
      }

      .backgro {
        width: 100%;
        height: 27px;
        position: absolute;
        z-index: 1;
        opacity: 0.4;
        pointer-events: none;
      }
    }

    .standItem_body {
      width: 100%;
      display: flex;
      flex-direction: row;
      justify-content: flex-start;
      flex-wrap: wrap;
      padding-left: 10px;

      .standCountryItem {
        border: 1px solid #000;
        margin: 5px 0px 0 0;
        background: white;
        display: flex;
        align-items: center;
        justify-content: space-evenly;
        padding: 2px;
        width: 78px;
        text-align: center;
        overflow: hidden;
        // 超出省略
        white-space: nowrap;
        text-overflow: ellipsis;
      }
    }
  }
}
</style>