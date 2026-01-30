<template>
  <!-- 地图数据 -->
  <div class="smallMode mapData">
    <div class="smallMode_head">地图数据</div>
    <div class="smallMode_body">
      <el-tree
        ref="tree"
        show-checkbox
        class="smallMode_body_tree"
        :data="data"
        node-key="id"
        default-expand-all
        :expand-on-click-node="false"
        :props="defaultProps"
        @check="checkChange"
        :default-checked-keys="defaultCheckedKey"
      >
      </el-tree>
    </div>
  </div>
</template>

<script>
import * as mapStyleApi from "@p/http/qtMapStyleApi";
import pluginsManager from "@p/js/manager";

export default {
  props: ["http", "baseUrl"],
  name: "qtMapStyleMapData",
  data() {
    return {
      data: [],
      defaultProps: {
        children: "children",
        label: "name",
      },
      treeType: "vec",
      defaultCheckedKey: [],
      showArr: [],
      extLayers: [],
      classType: 0,
      onceFlag: false,
    };
  },
  watch: {
    treeType: function (n) {
      this.getData();
    },
  },
  created() {
    pluginsManager.add(this);
  },
  beforeDestroy() {
    pluginsManager.remove(this);
  },
  mounted() {
    this.$bus.$on("getMapLayerData", this.getData);
  },
  methods: {
    //树的数据类型切换
    changeTreeType(val) {
      if (["vec", "img"].includes(val)) {
        this.treeType = val;
      }
    },
    //获取地图数据
    getData(classType = 0) {
      let param = { classType };
      this.classType = classType;
      mapStyleApi.getMapStyle(this.http, this.baseUrl, param).then((res) => {
        this.data = res.data.result.children;
        console.log("这thisdata", this.data);
        mapStyleApi.getCheckData(this.http, this.baseUrl, param).then((res) => {
          let data = res.data.result;
          data = [...new Set(data)];
          let showArr = []; //回显数组
          data.forEach((item) => {
            let node = this.$refs.tree.getNode(item);
            let mapType = {
              vec: 0,
              img: 1,
            };
            //判断和当前树结构类型一致
            if (node && node.data.isLayer === 1) {
              showArr.push(node.data.id);
              // window.map && node.data.layers && this.layerCheck(node.data, true);
            }
          });
          this.showArr = showArr;
          this.defaultCheckedKey = showArr;
          this.$nextTick(async () => {
            await this.data.forEach((item) => {
              if (item.children) {
                item.children.forEach((r) => {
                  if (
                    !this.defaultCheckedKey.includes(r.id) &&
                    r.isLayer === 1
                  ) {
                    this.layerCheck(r, false);
                  } else {
                    this.layerCheck(r, true);
                  }
                });
              } else {
                if (
                  !this.defaultCheckedKey.includes(item.id) &&
                  item.isLayer === 1
                ) {
                  this.layerCheck(item, false);
                } else {
                  this.layerCheck(item, true);
                }
              }
            });
            // this.treeCheckControl(param);
          });
          // this.$refs.tree.setCheckedNodes(showArr);
        });
      });
    },
    checkChange(data, checked) {
      console.log("勾选了：", data, checked);
      let checkType = checked.checkedKeys.includes(data.id);
      //选中图层节点时
      if (data.layers && data.isLayer === 1 && data.children === null) {
        this.layerCheck(data, checkType);
      } else if (data.children) {
        let childNode = data.children;
        childNode.forEach((item) => {
          this.layerCheck(item, checkType);
        });
      }
      let params = [];
      checked.checkedKeys.forEach((res) => {
        let param = {
          styleMapId: res,
        };
        params.push(param);
      });
      // let params={
      //     styleMapId:checked.checkedKeys,
      // };
      mapStyleApi
        .saveOrUpdateBatches(this.http, this.baseUrl, {
          classType: this.classType,
          list: params,
        })
        .then((res) => {
          console.log(res);
        });

      // if(checkType){
      //     if (data.children) {
      //         data.children.forEach(item => {
      //             let ress = this.showArr.findIndex(res => {
      //                 return res == item.id
      //             })
      //             if (!ress.id) {
      //                 this.addCheck(data);
      //             }
      //         })
      //     }

      // }else{
      //     if (data.children) {
      //         data.children.forEach(item => {
      //             let ress = this.showArr.findIndex(res => {
      //                 return res == item.id
      //             })
      //             if (!ress.id) {
      //                 this.cancelCheck(data);
      //             }
      //         })
      //     }

      // };
    },
    //图层显隐控制
    setLayerVisible(id, visible = true) {
      let timer = setInterval(() => {
        if (!QTMap.mapSDK.loadComplete) {
        } else {
          clearInterval(timer);
          if (window.map.getLayer(id)) {
            window.map.setLayoutProperty(
              id,
              "visibility",
              visible ? "visible" : "none"
            );
            // this.setExtractLayerIds(id, visible)

            let layersIds =
              QTMap.QTAdvancedMapUtils.lineSegmentTruncationUtils.geoLayerIds;
            let layerIdIndex = layersIds.indexOf(id);
            if (visible) {
              if (layerIdIndex === -1) {
                layersIds.push(id);
              }
            } else {
              if (layerIdIndex > -1) {
                layersIds.splice(layerIdIndex, 1);
              }
            }
            if (
              QTMap &&
              QTMap.QTAdvancedMapUtils &&
              QTMap.QTAdvancedMapUtils.lineSegmentTruncationUtils
            ) {
              QTMap.QTAdvancedMapUtils.lineSegmentTruncationUtils.setGeoLayerIds(
                layersIds
              );
            } else {
              console.warn("边界提取工具加载失败");
            }
          } else {
            console.warn(`图层${id}不存在于地图上，无法设置样式！`);
          }
        }
      }, 20);
    },
    //图层勾选
    layerCheck(data, check) {
      let layers = data.layers;
      if (layers) {
        layers = layers.split(",");
        layers.forEach((item) => {
          try {
            this.setLayerVisible(item, check);
          } catch (error) {
            console.error(error);
          }
        });
      }
    },
    //图层勾选回显
    treeCheckControl(param = { classType: this.treeType === "vec" ? 0 : 1 }) {
      mapStyleApi.getCheckData(this.http, this.baseUrl, param).then((res) => {
        // console.log('勾选回显接口', res);
        let data = res.data.result;
        data = [...new Set(data)];
        let showArr = []; //回显数组
        data.forEach((item) => {
          let node = this.$refs.tree.getNode(item);
          let mapType = {
            vec: 0,
            img: 1,
          };
          //判断和当前树结构类型一致
          if (node && node.data.isLayer === 1) {
            showArr.push(node.data.id);
            window.map && node.data.layers && this.layerCheck(node.data, true);
          }
        });
        // console.log('回显数组为', showArr);
        this.showArr = showArr;
        this.defaultCheckedKey = showArr;
        // this.$refs.tree.setCheckedNodes(showArr);
      });
    },
    //勾选添加接口
    addCheck(data) {
      let params = {
        styleMapId: data.id,
      };
      mapStyleApi.addCheck(this.http, this.baseUrl, params).then((res) => {
        console.log(res);
      });
    },
    //取消勾选接口
    cancelCheck(data) {
      let param = {
        styleMapId: data.id,
      };
      mapStyleApi.cancelCheck(this.http, this.baseUrl, param).then((res) => {
        console.log(res);
      });
    },
    // 同步高级工具 边界提取
    setExtractLayerIds(layerId, visible) {
      let layerIdIndex = this.extLayers.indexOf(layerId);
      if (visible) {
        if (layerIdIndex === -1) {
          this.extLayers.push(layerId);
        }
      } else {
        this.extLayers.splice(layerIdIndex, 1);
      }
    },
  },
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
  // flex: 1;
  .smallMode_body {
    width: 100%;
    padding: 10px 10px 0px 20px;
    box-sizing: border-box;
    flex: 1;
    .smallMode_body_tree {
      // height: 100%;
      width: 100%;
      border: 1px solid black;
      background: white;
      display: flex;
      flex-direction: column;
      font-size: 16px;
      height: 380px;
      overflow-y: auto;
    }
    .qtcheckbox {
      color: black;
      .el-checkbox__input {
        .el-checkbox__inner {
          border: 1px solid #000000 !important;
        }
      }
    }
  }
  ::v-deep .el-tree-node__label {
    font-size: 16px !important;
  }
}
::-webkit-scrollbar {
  width: 8px;
  height: 10px;
}
::-webkit-scrollbar-track {
  width: 6px;
  // background: rgba(#101F1C,0.5);
}
::-webkit-scrollbar-thumb {
  background-color: rgba(144, 147, 153, 0.5);
  background-clip: padding-box;
  min-height: 28px;
  transition: background-color 0.3s;
  cursor: pointer;
}
::-webkit-scrollbar-thumb:hover {
  background-color: rgba(144, 147, 153, 0.3);
}
</style>