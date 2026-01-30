<template>
  <div class="qtPlotManageTreeItemRightMenuWrapper">
    <!-- 隐藏input用于实现失焦 -->
    <input class="qtPlotManageTreeItemRightMenuHideInput" ref="qtPlotManageTreeItemRightMenuHideInput" @blur="closeMenu"
      @focus="openMenu" type="text" />
    <div class="qtPlotManageTreeItemRightMenu" ref="qtPlotManageTreeItemRightMenu"
      v-show="isShowTreeRightMenu && treeRightMenuList.length"
      :style="`top:${treeRightMenu.top}px;left:${treeRightMenu.left}px;`">
      <div class="qtPlotManageTreeItemRightMenuItem"
        :class="{ qtPlotManageTreeItemRightMenuItemLine: item.type === 'line' }"
        v-for="(item, index) in treeRightMenuList" :key="index" @mousedown="menuItemClick($event, item)">
        {{ item.label }}
      </div>
    </div>
  </div>
</template>

<script>
  import {
    deleteNode,
    tsRScenarioNodeDelete,
    deleteTxNode,
    deleteJkNode,
    deleteSjNode,
  } from "@p/http/qtPlotManage";
  import { eachTreeDataAndSet } from "@p/utils";

  export default {
    props: ["treeData", "http", "baseUrl", "scenesInfo", 'PM', 'qtPlotManageTreeSelectIds'],
    data () {
      return {
        isShowTreeRightMenu: false,
        treeRightMenu: {
          top: 0,
          left: 0,
        },
        treeRightMenuList: [],
      };
    },
    methods: {
      //关闭标绘图，删除图层组，同步图层顺序弹窗
      deletePlotOrGroup (item) {
        const idList = []
        this.PM.layerOrderTreeData.map(i => {
          idList.push(i.id)
          if (i.children.length) {
            i.children.map(ii => {
              idList.push(ii.id)
            })
          }
        })
        if (!idList.includes(item.id)) {
          return
        }
        const obj = {
          scenarioId: this.scenesInfo.id,
          id: item.id
        }
        this.PM.H.settingLayerDelete(obj).then(res => {
          this.$bus.$emit('getSettingLayerTree')
        })
        //清除标绘图或编组子节点的层级
        //标绘图
        if (item.type == 1) {
          item.children.map(i => {
            if (i.type == 3) {
              qtPluginsManager.plots[i.id].resetGroupName()
            } else {
              if (i.children.length) {
                i.children.map(ii => {
                  qtPluginsManager.plots[ii.id].resetGroupName()
                })
              }
            }
          })
        }
        //图层组或编组
        else {
          if (item.children.length) {
            item.children.map(i => {
              qtPluginsManager.plots[i.id].resetGroupName()
            })
          }
        }
      },
      async closePlotMapNode (plotId) {
        this.PM.PMT.treeNodeRemoveByRootids([plotId])
        this.PM.PMT.clearTreeData([this.treeData[this.treeRightMenu.index]])
        //如果要关闭的id 等于 当前激活的id  则更新
        if(this.PM.activateThematicMapId === this.treeData[this.treeRightMenu.index].id){
          this.PM.changeActivateThematicMapId(null)
        }
      },
      async removeTreeNode (id) {
        let qtPlotManageTreeSelectIds = this.qtPlotManageTreeSelectIds.includes(id) ? this.qtPlotManageTreeSelectIds : [id]
        let ids = []
        let deleteTreeData = {}
        this.PM.U.eachTreeData({
          tree: this.PM.treeData[0].children, callback: (e => {
            if ([4, 5].includes(e.type)) {
              if (qtPlotManageTreeSelectIds.includes(e.id) && (!e.children || !e.children.some(child => qtPlotManageTreeSelectIds.includes(child.id)) || e.children.every(child => qtPlotManageTreeSelectIds.includes(child.id)))) {
                ids.push(e.id)
              }
            } else if (![1].includes(e.type) && qtPlotManageTreeSelectIds.includes(e.id)) {
              ids.push(e.id)
              localStorage.removeItem('deleteTreeData')
              if(e.type === 2){
                deleteTreeData = e;
                //把要删除的数据记录到localStorage中
                localStorage.setItem('deleteTreeData', JSON.stringify(
                  {
                    deleteTreeData,
                    //记录当前节点在哪一个层级下
                    activateThematicMapId:this.PM.activateThematicMapId
                  }
                ))
              }
            } else if (ids.includes(e.pid)) {
              ids.push(e.id)
            }
          })
        })
       

        let removePlotObjectList = [];
        let removeGroupObjectList = [];
        await eachTreeDataAndSet(this.PM.treeData, (callbackItem) => {
          return new Promise((resolve) => {
            if (qtPluginsManager.groups[callbackItem.id] && ids.includes(callbackItem.id)) {
              removeGroupObjectList.push(qtPluginsManager.groups[callbackItem.id]);
            }
            if (qtPluginsManager.plots[callbackItem.id] && ids.includes(callbackItem.id)) {
              if (qtPluginsManager.plots[callbackItem.id].parentNode && qtPluginsManager.plots[callbackItem.id].parentNode.rtti === "QTObjectManagementGroup") {
                if (!removeGroupObjectList.map((v) => v.id).includes(qtPluginsManager.plots[callbackItem.id].parentNode.id)) {
                  removePlotObjectList.push(qtPluginsManager.plots[callbackItem.id]);
                }
              } else {
                removePlotObjectList.push(qtPluginsManager.plots[callbackItem.id]);
              }
            }
            resolve();
          });
        });
        // 激活某个图层
        let activateThematicMapId = this.PM.activateThematicMapId;
        if (ids.includes(activateThematicMapId)) {
          let obj = await this.isInIds(activateThematicMapId, ids);
          this.PM.changeActivateThematicMapId(obj.pid)
        }

        this.PM.METHODPASSAGE('plotManage:PMT', 'tdRemove', ids)
        this.PM.MS._commandManager.do(new QTCommandRemove(this.PM.MS).bindObjects([...removePlotObjectList, ...removeGroupObjectList]));
        this.PM.MS._selectSet.setObjects([]);
      },
        // 根据id找到对应的父节点
        async isInIds (id, ids) {
        let pNode = await this.PM.getTreeNodeById(id);
        if (ids.includes(pNode.pid)) {
          let obj = await this.isInIds(pNode.pid, ids);
          return obj
        }
        return pNode
      },
      async menuItemClick (event, item) {
        switch (item.value) {
          // 实时接入
          case "realTimePlot":
            qtPluginsManager.refs.qtPlotManageTree.controls.realTimeId =
              this.treeRightMenu.item.id;
            if (
              !qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.includes(
                this.treeRightMenu.item.id
              )
            ) {
              // 如果没有显示则打开
            }
            break;
          // 退出实时接入
          case "closeRealTimePlot":
            qtPluginsManager.refs.qtPlotManageTree.controls.realTimeId = "";
            break;
          case "newPlotTree":
            this.$parent.newPlotTree(event, this.treeRightMenu);
            break;
          case "newLayer":
            this.$parent.newLayer(event, this.treeRightMenu);
            break;
          case "del":
            const isDel = this.treeRightMenu.item.type !== 1
            this.$confirm(`您确定${isDel ? '删除' : '关闭'}吗?`, "提示", {
              confirmButtonText: "确定",
              cancelButtonText: "取消",
              type: "warning",
            }).then(async () => {
              this.deletePlotOrGroup(this.treeRightMenu.item)
              this.closeMenu();
              if (isDel) {
                this.removeTreeNode(this.treeRightMenu.item.id)
              } else {
                let activateThematicMapId = this.PM.activateThematicMapId;
                let obj = await this.PM.getTreeNodeById(activateThematicMapId)
                await tsRScenarioNodeDelete(this.http, this.baseUrl, { scenarioId: this.scenesInfo.id, nodeId: this.treeRightMenu.item.id, }).then(async (res) => {
                  if (res && res.data && res.data.code === 200) {
                    await this.closePlotMapNode(this.treeRightMenu.item.id);
                  }
                });
                if (obj.rootId === this.treeRightMenu.item.id) {
                  let currentNode = this.treeData.find(it => it.id !== this.treeRightMenu.item.id)
                  this.PM.changeActivateThematicMapId(currentNode.id)
                }
              }
            }).catch(() => {
              this.closeMenu();
            });
            break;
          case "setZoomInfo":
            this.$parent.setZoomInfoDialog(event, this.treeRightMenu);
            break;
          case "resetName":
            this.$parent.resetName(
              event,
              this.treeRightMenu.event.target,
              this.treeRightMenu.item.id,
              this.treeRightMenu.index,
              true
            );
            break;
          case "lock":
            this.$parent.toggleLock(event, this.treeRightMenu);
            break;
          case "addPlotTree":
            this.$parent.$parent.$parent.$refs.qtScenarioManageDialog.showManagePlotMapFlag();
            break;
          case "addTxTree":
            this.$parent.$parent.$parent.$refs.qtScenarioManageDialog.showTxPlotMapFlag();
            break;
          case "addZzTree":
            this.$parent.$parent.$parent.$refs.qtScenarioManageDialog.showZzPlotMapFlag();
            break;
          case "delTx":
            if (this.treeRightMenu.item.type === 3) {
              let data = {
                id: this.treeRightMenu.item.id,
                scenarioId: this.scenesInfo.id,
                categorySetId: this.treeRightMenu.item.id,
              };
              deleteTxNode(this.http, this.baseUrl, data).then(async (res) => {
                if (res && res.data && res.data.code === 200) {
                  if (
                    qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.indexOf(
                      this.treeRightMenu.item.id
                    ) !== -1
                  )
                    qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.splice(
                      qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.indexOf(
                        this.treeRightMenu.item.id
                      ),
                      1
                    );
                  this.$message.success("删除成功！");
                  if (qtPluginsManager.refs.qtPlotManageTree)
                    await qtPluginsManager.refs.qtPlotManageTree.refreshTreeData(
                      undefined,
                      [3000]
                    );
                  qtPluginsManager.refs.qtZzsjBattlefieldEnvironment.getSjjData();
                  qtPluginsManager.refs.qtTxcjSystemsManagement.getTreeData(
                    qtPluginsManager.refs.qtTxcjSystemsManagement.countryValue
                  );
                }
              });
            } else if (this.treeRightMenu.item.type === 4) {
              let data = {
                id: this.treeRightMenu.item.id,
                scenarioId: this.scenesInfo.id,
                setId: this.treeRightMenu.item.id,
              };
              deleteSjNode(this.http, this.baseUrl, data).then(async (res) => {
                if (res && res.data && res.data.code === 200) {
                  this.$message.success("删除成功！");
                  if (
                    qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.indexOf(
                      this.treeRightMenu.item.id
                    ) !== -1
                  )
                    qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.splice(
                      qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.indexOf(
                        this.treeRightMenu.item.id
                      ),
                      1
                    );
                  if (qtPluginsManager.refs.qtPlotManageTree)
                    await qtPluginsManager.refs.qtPlotManageTree.refreshTreeData(
                      undefined,
                      [3000]
                    );
                  qtPluginsManager.refs.qtZzsjBattlefieldEnvironment.getSjjData();
                  qtPluginsManager.refs.qtTxcjSystemsManagement.getTreeData(
                    qtPluginsManager.refs.qtTxcjSystemsManagement.countryValue
                  );
                }
              });
            }
            break;
          case "delJk":
            if (this.treeRightMenu.item.type === 5001) {
              let data = {
                id: this.treeRightMenu.item.id,
                scenarioId: this.scenesInfo.id,
                categorySetId: this.treeRightMenu.item.id,
              };
              deleteJkNode(this.http, this.baseUrl, data).then(async (res) => {
                if (res && res.data && res.data.code === 200) {
                  if (
                    qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.indexOf(
                      this.treeRightMenu.item.id
                    ) !== -1
                  )
                    qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.splice(
                      qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.indexOf(
                        this.treeRightMenu.item.id
                      ),
                      1
                    );
                  this.$message.success("删除成功！");
                  if (qtPluginsManager.refs.qtPlotManageTree)
                    await qtPluginsManager.refs.qtPlotManageTree.refreshTreeData(
                      undefined,
                      [5000]
                    );
                  qtPluginsManager.refs.qtZzsjBattlefieldEnvironment.getSjjData();
                  /* qtPluginsManager.refs.qtTxcjSystemsManagement.getTreeData(
                    qtPluginsManager.refs.qtTxcjSystemsManagement.countryValue
                  ); */
                }
              });
            } /* else if (this.treeRightMenu.item.type === 4) {
            let data = {
              id: this.treeRightMenu.item.id,
              scenarioId: this.scenesInfo.id,
              setId: this.treeRightMenu.item.id,
            };
            deleteSjNode(this.http, this.baseUrl, data).then(async (res) => {
              if (res && res.data && res.data.code === 200) {
                this.$message.success("删除成功！");
                if (
                  qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.indexOf(
                    this.treeRightMenu.item.id
                  ) !== -1
                )
                  qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.splice(
                    qtPluginsManager.refs.qtPlotManageTree.controls.treeNodeShowIds.indexOf(
                      this.treeRightMenu.item.id
                    ),
                    1
                  );
                if (qtPluginsManager.refs.qtPlotManageTree)
                  await qtPluginsManager.refs.qtPlotManageTree.refreshTreeData(
                    undefined,
                    [3000]
                  );
                qtPluginsManager.refs.qtZzsjBattlefieldEnvironment.getSjjData();
                qtPluginsManager.refs.qtTxcjSystemsManagement.getTreeData(
                  qtPluginsManager.refs.qtTxcjSystemsManagement.countryValue
                );
              }
            });
          } */
            break;
          case "delRT":
            if (this.treeRightMenu.item.type === 6) {
              qtPluginsManager.refs.qtRegionalThemes.$refs.qtRegionalThemesList.removeRegionalThemeFromMap(this.treeRightMenu.item.regionalId)
              await qtPluginsManager.refs.qtRegionalThemes.$refs.qtRegionalThemesList.addOrRemoveRegionalThemeToScenario(this.treeRightMenu.item.regionalId, false)
              qtPluginsManager.refs.qtRegionalThemes.$refs.qtRegionalThemesList.refreshThemesList()
              await this.PM.PMT.refreshOtherTreeData();
              this.PM.changeTreeNodeShowIds([this.treeRightMenu.item.id], false)
              this.$message.success("删除成功！");
            }
            break;
          case "synergiaLayer":
            if (this.treeRightMenu.item.id)
              qtPluginsManager.refs.qtPlotManage.showSynergiaOrShareLayerDialog(
                "synergiaLayer",
                this.treeRightMenu.item.id
              );
            break;
          case "shareLayer":
            if (this.treeRightMenu.item.id)
              qtPluginsManager.refs.qtPlotManage.showSynergiaOrShareLayerDialog(
                "shareLayer",
                this.treeRightMenu.item.id
              );
            break;
          default:
            break;
          case "find":
            this.clickLocation(this.treeRightMenu.item)
            break;
        }
      },
      openRightMenu (event, item, index, indexs) {
        //   console.log(item, "openRightMenu");
        //   console.log(indexs, "这是indexs");
        if (indexs[0] === 0) {
          if (indexs.length === 1) {
            //标绘图
            this.treeRightMenuList = [
              { label: "新建标绘图", value: "newPlotTree" },
              { label: "打开标绘图", value: "addPlotTree" },
            ];
          } else if (indexs.length === 2) {
            //标绘图节点
            let realTimeItem = { label: "实时接入", value: "realTimePlot" };
            if (
              qtPluginsManager.refs.qtPlotManageTree.controls.realTimeId ===
              item.id
            ) {
              realTimeItem = {
                label: "退出实时接入",
                value: "closeRealTimePlot",
              };
            }
            this.treeRightMenuList = [
              { label: "显示层级控制", value: "setZoomInfo" },
              { type: "line" },
              { label: "标绘图重命名", value: "resetName" },
              { label: "锁定", value: "lock" },
              { label: "定位标绘图", value: "find" },
              { type: "line" },
              { label: "新建图层组", value: "newLayer" },
              { type: "line" },
              { label: "协同标绘图", value: "synergiaLayer" },
              { label: "共享标绘图", value: "shareLayer" },
              { type: "line" },
              { label: "关闭", value: "del" },
              realTimeItem,
            ];
          } else if (item.type === 2) {
            //图层节点
            this.treeRightMenuList = [
              { label: "图层组重命名", value: "resetName" },
              { label: "锁定", value: "lock" },
              { label: "显示层级控制", value: "setZoomInfo" },
              { type: "line" },
              { label: "新建图层组", value: "newLayer" },
              { type: "line" },
              { label: "删除", value: "del" },
            ]
          } else if (item.type === 4) {
            //编组节点
            this.treeRightMenuList = [
              { label: "编组重命名", value: "resetName" },
              { label: "锁定", value: "lock" },
              // { type: "line" },
              // { label: "新建图层组", value: "newLayer" },
              { type: "line" },
              { label: "显示层级控制", value: "setZoomInfo" },
              { type: "line" },
              { label: "删除", value: "del" },
            ]
          } else {
            //标号节点
            this.treeRightMenuList = [
              { label: "标号重命名", value: "resetName" },
              { label: "锁定", value: "lock" },
              // { type: "line" },
              // { label: "新建图层组", value: "newLayer" },
              // { type: "line" },
              // { label: "显示层级控制", value: "setZoomInfo" },
              { type: "line" },
              { label: "删除", value: "del" },
            ];
          }
        } else if (indexs[0] === 1) {
          if (indexs.length === 1) {
            // 体系/数据
            this.treeRightMenuList = [
              { label: "打开数据图", value: "addZzTree" },
              { label: "打开体系图", value: "addTxTree" },
            ];
          } else {
            // 体系/数据节点
            this.treeRightMenuList = [
              // { label:'重命名', value:'resetTxName' },
              { label: "删除", value: "delTx" },
            ];
          }
        } else if (indexs[0] === 2) {
          if (indexs.length === 1) {
            // 体系/数据
            this.treeRightMenuList = [
              { label: "打开开源数据", value: "" },
              { label: "打开内部数据", value: "" },
            ];
          } else {
            // 体系/数据节点
            this.treeRightMenuList = [
              // { label:'重命名', value:'resetTxName' },
              { label: "删除", value: "delJk" },
            ];
          }
        } else if (indexs[0] === 3) {
          if (indexs.length === 1) {
            // 区域专题
            // this.treeRightMenuList = [
            //   { label: "添加区域专题", value: "" },
            // ];
          } else {
            // 区域专题
            this.treeRightMenuList = [
              { label: "控制显示层级", value: "setZoomInfo" },
              // { label: "删除", value: "delRT" },
            ];
          }
        }
        this.treeRightMenu.item = item;
        this.treeRightMenu.index = index;
        this.treeRightMenu.indexs = indexs;
        this.treeRightMenu.top = event.clientY;
        this.treeRightMenu.left = event.clientX;
        this.treeRightMenu.event = event;
        // 判断底部是否能放下菜单
        if (event.path && event.path[12]) {
          let baseHeight = this.treeRightMenuList.length * 25 + 12;
          let getPosi = event.path[12].getBoundingClientRect();
          if (getPosi.bottom < event.clientY + baseHeight) {
            this.treeRightMenu.top = event.clientY - baseHeight;
          }
        }
        // 判断底部是否能放下菜单
        let screenBound = document.documentElement.clientHeight - event.screenY;
        let baseHeight = this.treeRightMenuList.length * 25 + 12;
        // if (screenBound - baseHeight <= 0)
        //   this.treeRightMenu.top =
        //     document.documentElement.clientHeight - baseHeight - 20;
        this.$refs.qtPlotManageTreeItemRightMenuHideInput.focus();
      },
      closeMenu () {
        this.isShowTreeRightMenu = false;
      },
      openMenu () {
        this.isShowTreeRightMenu = true;
      },
      //定位标会点
      clickLocation (treeRightMenuItem) {
        const value = Object.values(this.PM.PMT.treeDataMap)
        let centerArr = []
        value.map(item => {
          if (treeRightMenuItem.id === item.rootId) {
            let plot = qtPluginsManager.plots[item.id]
            if (plot) {
              //因为这里错误标号可能为max [-999999999, -999999999] 排除这种错误标号
              if ((plot.boundarybox.min[0] > -180 && plot.boundarybox.min[0] < 180) && (plot.boundarybox.min[1] > -90 && plot.boundarybox.min[1] < 90)) {
                centerArr.push(plot.boundarybox.min)
                centerArr.push(plot.boundarybox.max)
              } else {
                console.error(`"` + item.name + `"` + "这个标号是错误标号");
              }
            }
          }
        })
        // console.log(centerArr,turf.bbox(turf.lineString(centerArr)),'this.PM.MU.getPlotInfo(plot)');
        this.PM.M.fitBounds(turf.bbox(turf.lineString(centerArr)), { padding: { top: 100, right: 100, bottom: 100, left: 500 } })
      },
    },
  };
</script>

<style lang="scss" scoped>
  .qtPlotManageTreeItemRightMenuWrapper {
    .qtPlotManageTreeItemRightMenu {
      min-width: 100px;
      position: fixed;
      background: #fff;
      border: solid 1px #808080;
      padding: 6px;
      z-index: 20;

      .qtPlotManageTreeItemRightMenuItem {
        cursor: pointer;
        user-select: none;
        padding: 2px;

        &:hover {
          background: #ffe699;
        }
      }

      .qtPlotManageTreeItemRightMenuItemLine {
        border-bottom: solid 1px #808080;
        margin: 6px 0;
      }
    }

    .qtPlotManageTreeItemRightMenuHideInput {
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