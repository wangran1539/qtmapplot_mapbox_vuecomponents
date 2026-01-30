<template>
  <div class="qtPlotManageTreeItem">
    <div class="qtPlotManageTreeItemContent" ref="qtPlotManageTreeItemContent" :id="item.id"
      v-for="(item, index) in treeData" :key="index">
      <div :class="{ qtPlotManageTreeItemContentRow: true, qtPlotManageTreeItemContentZeroRow: treeZIndex === 0, }"
        v-if="showIds.includes(item.id)" ref="qtPlotManageTreeItemContentRow">
        <div class="treeExpandBtnContainer" @click="treeExpandBtnClick(item, index)">
          <div class="treeExpandBtn"
            v-if="treeDataMap[item.id] && treeDataMap[item.id].children && treeDataMap[item.id].children.length"
            :style="`transform: rotate(${ controls.expandIds.includes(item.id) ? 225 : 135 }deg);`"></div>
        </div>

        <!-- 眼睛、锁定 -->
        <div :class="{
                        treeShowBtnContainer: true,
                        treeExpandRowSelect: qtPlotManageTreeSelectIds.includes(item.id),
                        treeExpandRowActivate: activateThematicMapId === item.id,
                    }" v-if="treeZIndex !== 0" @click="treeChangeShow(item, index)"
          @contextmenu.prevent="treeExpandRowContextmenu($event, item, index)">
          <div class="treeShowBtnSvg" @click="eyesChange(item, index)" v-html="getNodeStatusIcon(item)"></div>
        </div>

        <!-- 图标 -->
        <div :class="{
                        treeShowBtnContainer: true,
                        treeExpandRowSelect: qtPlotManageTreeSelectIds.includes(item.id),
                        treeExpandRowActivate: activateThematicMapId === item.id,
                        treeExpandRowDraggingBottom: treeRowMouseMoveId === item.id && isDragging && bottomFlag==='in',
                    }" v-if="treeZIndex !== 0 && item.type !== 1 "
          @contextmenu.prevent="treeExpandRowContextmenu($event, item, index)"
          @mousemove="treeExpandRowMousemove($event,item, index,item.type===2)">
          <div class="treeShowBtnSvg" v-html="getNodeTypeIcon(item)"></div>
        </div>
        <!-- 名称 -->
        <div :class="{
                        treeExpandRow: true,
                        treeExpandRowDraggingTop: treeRowMouseMoveId === item.id && isDragging && bottomFlag==='top',
                        treeExpandRowDraggingBottom: treeRowMouseMoveId === item.id && isDragging && bottomFlag==='bottom',
                        treeExpandRowSelect: qtPlotManageTreeSelectIds.includes(item.id),
                        treeExpandRowActivate: activateThematicMapId === item.id,
                    }" @click="treeExpandRowClick($event, item, index)"
          @dblclick="treeExpandRowDbclick($event, item, index,treeData)"
          @mousedown="treeExpandRowMousedown(item, index)" @mousemove="treeExpandRowMousemove($event,item, index)"
          @contextmenu.prevent="treeExpandRowContextmenu($event, item, index)">
          <div ref="treeExpandRowName"
            :class="{ treeExpandRowName: true, treeExpandRowNameHide: !controls.treeNodeShowIds.includes(item.id)}"
            :title="item.name" v-html="getName(item,[...treeIndex,index])"></div>
          <!-- shareType:1 共享 -->
          <div class="treeExpandRowActivateLayer " v-if="shareMap[item.id] && shareMap[item.id].shareType === 1">
            <div class="treeExpandRowActivateLayerSvg" v-html="svgConfig.qtPlotShare"></div>
          </div>
          <!-- shareType:2 协同 -->
          <div class="treeExpandRowActivateLayer " v-if="shareMap[item.id] && shareMap[item.id].shareType === 2">
            <div class="treeExpandRowActivateLayerSvg" v-html="svgConfig.qtPlotCooperateWith"></div>
          </div>
          <div class="treeExpandRowActivateLayer" @click.stop="activateThematicMapClick(item, index)"
            v-if="[1,2,4,5].includes(item.type)">
            <div class="treeExpandRowActivateLayerSvg"
              v-html="activateThematicMapId === item.id ? svgConfig.qtPlotManageEditing : svgConfig.qtPlotManageEdit">
            </div>
          </div>
        </div>
      </div>
      <div v-else class="qtPlotManageTreeItemContentRow">
        <div class="treeExpandRow">
          <div ref="treeExpandRowName" class="treeExpandRowName" v-html="getName(item,[...treeIndex,index])"></div>
        </div>
      </div>
      <qtPlotManageTreeItem class="qtPlotManageTreeItemchildren" ref="qtPlotManageTreeItemchildren"
        v-if="item.children && item.children.length" v-show="controls.expandIds.includes(item.id)"
        :treeData="item.children" :pid="item.id" :treeIndex="[...treeIndex, index]"
        :qtPlotManageTreeSelectIds="qtPlotManageTreeSelectIds" :isDragging="isDragging"
        :treeRowMouseMoveId="treeRowMouseMoveId" :bottomFlag="bottomFlag" :activateThematicMapId="activateThematicMapId"
        :treeZIndex="treeZIndex + 1" :http="http" :baseUrl="baseUrl" :scenesInfo="scenesInfo" :controls="controls"
        :PM="PM" :searchText="searchText" :highlightIndex="highlightIndex" :shareMap="shareMap"
        :treeDataMap="treeDataMap" :showIds="showIds" :allLength="allLength" @treeRowClick="treeRowClick"
        @setIsDragging="setIsDragging" @treeRowMouseMove="treeRowMouseMove" @activateThematicMap="activateThematicMap"
        @newLayer="newLayer" @treeEvent="treeEvent" />
    </div>
    <qtPlotManageTreeItemRightMenu ref="qtPlotManageTreeItemRightMenu" :treeData="treeData"
      :qtPlotManageTreeSelectIds="qtPlotManageTreeSelectIds" :http="http" :baseUrl="baseUrl" :scenesInfo="scenesInfo"
      :PM="PM" />
  </div>
</template>

<script>
  import draggable from "vuedraggable";
  import svgConfig from "@p/svgConfig";
  import qtPlotManageTreeItemRightMenu from "./qtPlotManageTreeItemRightMenu.vue";

  export default {
    name: "qtPlotManageTreeItem",
    components: { qtPlotManageTreeItemRightMenu, draggable },
    props: {
      PM: { type: Object },
      pid: { type: String },
      scenesInfo: { type: Object, default: () => { return {}; } },
      http: { type: Function, default: () => { return function () { }; } },
      baseUrl: { type: Object, default: () => { return {}; } },
      isDragging: { type: Boolean, default: () => { return false; } },
      bottomFlag: { type: String, default: () => { return 'bottom'; } },
      treeRowMouseMoveId: { type: String, default: () => { return ""; } },
      treeData: { type: Array, default: () => { return []; } },
      treeZIndex: { type: Number, default: () => { return 0; } },
      treeIndex: { type: Array, default: () => { return []; } },
      qtPlotManageTreeSelectIds: { type: Array, default: () => { return []; } },
      activateThematicMapId: { type: String, default: () => { return null; } },
      controls: { type: Object, default: () => { return { expandIds: [], lockIds: [], treeNodeShowIds: [] }; } },
      searchText: { type: String, default: () => { return '' } },
      highlightIndex: { type: Array, default: () => { return undefined; } },
      shareMap: { type: Object, default: () => { return {} } },
      treeDataMap: { type: Object },
      showIds: { type: Array },
      allLength: { type: Number }
    },
    data () {
      return {
        svgConfig,
        qtPlotManageTreeItemFlag: true,
        hilightItem: null,
        isRootNode: false,
        lastClickId: null
      };
    },
    created () {
      this.PM.on('positionNodeToList', e => {
        const positionIndex = this.treeData.findIndex(v => v.id === e)
        if (positionIndex >= 0 && this.$refs.qtPlotManageTreeItemContentRow) {
          const itemDom = this.$refs.qtPlotManageTreeItemContentRow[positionIndex]
          if (itemDom && this.lastClickId !== e) itemDom.scrollIntoView({block:"center"})
        }
      })
    },
    watch: {
      qtPlotManageTreeSelectIds (list) {
        let isHaveSelect = false
        this.treeData.forEach(v => {
          if (list.includes(v.id)) isHaveSelect = true
        })
        if (isHaveSelect) this.expandSelectItem(this.treeIndex)
      },
      hilightItem (val) {
        if (val) {
          this.treeChangeExpand(val, true)
        }
      }
    },
    methods: {
      //标绘图、图层组、标号重命名图层顺序模块同步
      layerOrderPlotReName (id, val) {
        const idList = []
        this.PM.layerOrderTreeData.map(i => {
          idList.push(i.id)
          if (i.children.length) {
            i.children.map(ii => { idList.push(ii.id) })
          }
        })
        if (!idList.includes(id)) {
          return
        }
        const obj = {
          isData: 0,
          list: [{ id: id, name: val, isDeafault: 0 }],
          scenarioId: this.scenesInfo.id
        }
        this.PM.H.layerSaveOrUpdate(obj).then((res) => {
          this.$bus.$emit('getSettingLayerTree')
        });

      },
      treeEvent (param) {
        this.$emit('treeEvent', param)
      },
      getName (item, index) {
        let name = item.name;
        if (this.searchText) {
          let searchTextArr = [...this.searchText]
          let flag = this.PM.utilsFunFuzzyMatch(name, this.searchText)
          if (flag) {
            searchTextArr.forEach((it, indx) => {
              let regex = new RegExp(it, 'gi');
              name = name.replace(regex, (text) => {
                let str = `<span style="color:red">${text}</span>`;
                if (JSON.stringify(index) == JSON.stringify(this.highlightIndex)) {
                  str = `<span style="color:orange">${text}</span>`;
                  if (indx === searchTextArr.length - 1) {
                    this.jumpToHighlightPlace()
                    this.hilightItem = item;
                  }
                }
                return str
              })
            })
          }
        }
        return name;
      },
      jumpToHighlightPlace () {
        const rowDom = this.$refs.treeExpandRowName[this.highlightIndex[this.highlightIndex.length - 1]]
        const containerDom = qtPluginsManager.refs.qtPlotManage.$refs.qtpmPlotTreeContainerScroll;
        const rowContainerTop = rowDom.offsetTop - containerDom.offsetTop;
        const containerScrollTop = containerDom.scrollTop;
        const containerHeight = containerDom.offsetHeight;
        if (rowContainerTop < containerScrollTop || rowContainerTop > containerScrollTop + containerHeight) {
          containerDom.scrollTo({ top: rowContainerTop - containerHeight / 2 })
        }
      },
      //展开
      treeChangeExpand (item, flag) {
        this.PM.changeExpandIds([item.id], flag)
        this.eachParentExpandState()
      },
      // 向上递归更新展开状态
      eachParentExpandState () {
        const ids = this.treeData.map(v => v.id)
        this.PM.changeExpandIds([this.pid], ids.filter(v => this.controls.expandIds.includes(v)).length !== 0)
        if (this.$parent.qtPlotManageTreeItemFlag) {
          this.$parent.eachParentExpandState();
        }
      },
      getNodeStatusIcon (item) {
        if (this.controls.lockIds.includes(item.id)) return svgConfig['qtPlotManageTreeItemLock']
        if (this.controls.treeNodeShowIds.includes(item.id)) return svgConfig['qtPlotManageShow']
        return svgConfig['qtPlotManageHide']
      },
      getNodeTypeIcon (item) {
        if (item.style) return svgConfig['plotTreeItemStar']
        if (item.type === 1) return svgConfig['plot']
        if (item.type === 2) return svgConfig['plotTreeItemCustomPlot']
        return svgConfig['qtLayerGroupIcon']
      },
      treeChangeShow (item, index) {
        this.PM.treeChangeShow(item)
        this.PM.refreshTreeDataPlot()
        this.PM.PMT.refreshTreeDataPlotsByBindInfo()
      },
      // 向上递归更新显示状态
      eachParentShowState () {
        const ids = this.treeData.map(v => v.id)
        this.PM.changeTreeNodeShowIds([this.pid], ids.filter(v => this.controls.treeNodeShowIds.includes(v)).length !== 0)
        if (this.$parent.qtPlotManageTreeItemFlag) {
          this.$parent.eachParentShowState();
        } else {
          this.PM.refreshTreeDataPlot()
        }
      },
      async toggleLock (event, treeRightMenu) {
        let treeIds = []
        this.PM.U.eachTreeData({
          tree: [treeRightMenu.item], callback: (v => {
            treeIds.push(v.id)
          })
        })
        this.PM.changeLockIds(treeIds)
      },
      expandSelectItem (indexs) {
        let copyIndexs = JSON.parse(JSON.stringify(indexs))
        const lastIndex = copyIndexs.pop()
        if (this.$parent.treeData[lastIndex]) this.$parent.treeData[lastIndex].isExpand = true
        if (this.$parent.expandSelectItem) {
          this.$parent.expandSelectItem(copyIndexs)
        } else {
          this.$forceUpdate()
        }
      },
      newLayer (event, treeRightMenuInfo) {
        this.$emit("newLayer", event, treeRightMenuInfo);
      },
      //创建标绘图
      async newPlotTree (event, treeRightMenuInfo, plotName = "我的标绘图") {
        let plotMapList = this.PM.PMT.treeDataMap['biaohuiid'].children
        let lastOrder = plotMapList && plotMapList.length ? Number(plotMapList[plotMapList.length - 1].order) + 1 : 0
        const res = await this.PM.H.nodeUpsert({ name: plotName, sourceUser: "admin", });
        await this.PM.H.tsRScenarioNodeSaveOrUpdate({ id: res.data.result.id, order: lastOrder });
        await this.PM.PMT.tsRScenarioNodeSearch()
        this.PM.changeExpandIds(['biaohuiid'])
        this.PM.changeTreeNodeShowIds([res.data.result.id])
        this.PM.changeActivateThematicMapId(res.data.result.id)
        this.$nextTick(() => {
          let index = this.$refs.qtPlotManageTreeItemContent[treeRightMenuInfo.index].children[1].children.length - 2;
          let dom = this.$refs.qtPlotManageTreeItemContent[treeRightMenuInfo.index].children[1].children[index].getElementsByClassName("treeExpandRowName")[0];
          let treeItem = this.treeData[treeRightMenuInfo.index].children[index];
          this.resetName(event, dom, res.data.result.id, index, true, treeItem);
        })
      },

      //event 点击事件 dom 重命名项的dom，id重命名项的id，index 重命名项所在树层级index
      resetName (event, dom, id, index, isShowOldName, treeItem) {
        const that = this
        event.preventDefault();
        //获取div的文本
        let oldHtml = dom.innerText;
        //创建input输入框并赋予属性值
        dom.childNodes[0].data = ""
        let newInput = document.createElement("input");
        newInput.type = "text";
        isShowOldName ? (newInput.value = oldHtml) : (newInput.value = "");
        newInput.style.fontSize = "16px";
        newInput.style.padding = "5px";
        newInput.style.outline = "none";
        newInput.style.boxSizing = "border-box";
        newInput.style.width = "100%";
        //将input置入div中
        dom.appendChild(newInput);
        newInput.focus();
        document.addEventListener("keydown", keyDownMethod);
        //input失焦事件
        newInput.onblur = function () {
          document.removeEventListener("keydown", keyDownMethod);
          if (newInput.value !== "") {
            dom.removeChild(newInput)
            dom.childNodes[0].data = newInput.value
            // that.PM.H.layerSaveOrUpdate({isData:0,list:[{id:id,name:newInput.value,isDeafault:0}]}).then(res=>{
            //     that.$bus.$emit('getSettingLayerTree')
            // })
            that.layerOrderPlotReName(id, newInput.value)
            let obj = { id: id, name: newInput.value }
            if (that.PM.PMT.treeDataMap[id].style && that.PM.PMT.treeDataMap[id].type !== 4) {
              let style = JSON.parse(that.PM.PMT.treeDataMap[id].style)
              style.properties.attributes.plotName = newInput.value
              obj.style = JSON.stringify(style)
              qtPluginsManager.plots[id].attributes = { ...qtPluginsManager.plots[id].attributes, plotName: newInput.value }
            }
            that.PM.PMT.tdUpdate([obj])
          } else {
            dom.innerHTML = oldHtml;
          }
        };
        function keyDownMethod (event) {
          if (event.code === "Enter" || event.code === "Escape") {
            newInput.blur();
          }
        }
      },
      setZoomInfoDialog (event, treeRightMenuInfo) {
        this.$parent.setZoomInfoDialog(event, treeRightMenuInfo);
      },
      // 右击事件
      treeExpandRowContextmenu (event, item, index) {
        if (this.controls.lockIds.includes(item.id)) return;
        const indexs = [...this.treeIndex, index];
        // 目前除了标绘图都没有右键菜单
        if (indexs[0] !== 0 && indexs[0] !== 1 && indexs[0] !== 2 && indexs[0] !== 3) return;
        this.$refs.qtPlotManageTreeItemRightMenu.openRightMenu(event, item, index, indexs);
      },
      eyesChange (item, index) {
        if (this.controls.treeNodeShowIds.includes(item.id) && item.children.length > 0) {
          item.children.forEach(j => {
            if (j.id === this.activateThematicMapId) {
              this.activateThematicMapClick(j)
            } else {
              this.eyesChange(j)
            }
          })
        }
        if (this.controls.treeNodeShowIds.includes(item.id) && item.id === this.activateThematicMapId) {
          this.activateThematicMapClick(item)
        }
      },
      activateThematicMapClick (item, index) {
        if (this.controls.lockIds.includes(item.id)) return;
        this.$emit("activateThematicMap", item.id);
      },
      activateThematicMap (id, indexs) {
        this.$emit("activateThematicMap", id);
      },
      async treeExpandBtnClick (item, index) {
        this.PM.changeExpandIds([item.id], !this.controls.expandIds.includes(item.id))
      },
      treeExpandRowClick (event, item, index) {
        if (this.controls.lockIds.includes(item.id)) return;
        this.lastClickId = item.id
        this.$emit("treeRowClick", event, [...this.treeIndex, index], item, this.treeIndex, this.treeData);
      },
      treeRowClick (event, indexs, item, treeIndex, treeData) {
        this.$emit("treeRowClick", event, indexs, item, treeIndex, treeData);
      },
      treeExpandRowMousedown (item, index) {
        if (this.controls.lockIds.includes(item.id)) return;
        this.$emit("setIsDragging", true, item.id, [...this.treeIndex, index]);
        this.PM.U.mouseDown(e => { }, () => {
          this.$emit("setIsDragging", false, item.id, [...this.treeIndex, index]);
        })
      },
      setIsDragging (flag, id, index) {
        this.$emit("setIsDragging", flag, id, index);
      },
      treeExpandRowMousemove (e, item, index, isMoveToChildren) {
        this.$emit("treeRowMouseMove", e, item, [...this.treeIndex, index], isMoveToChildren);
      },
      treeRowMouseMove (e, item, indexs, isMoveToChildren) {
        this.$emit("treeRowMouseMove", e, item, indexs, isMoveToChildren);
      },
      //双击树item进入更名模式
      treeExpandRowDbclick (event, item, index) {
        this.isRootNode = false;
        //跟节点 或者 跟节点 非 标绘 直接返回
        if (item.treeRootFlag || ['shujutixiid', 'jiankongtaishiid', 'jiankongzhuantiid', "fudongxinxiid", "shijianzhuantiid"].includes(item.pid)) return
        if (item.pid !== "biaohuiid") {
          this.findIndexRoot(item.pid)
          if (!this.isRootNode) return;
        }
        let dom = event.target
        this.resetName(event, dom, item.id, index, true, null);
      },
      findIndexRoot (pid) {
        let item = this.treeDataMap[pid]
        if (!item) return;
        if (item.pid === "biaohuiid") {
          this.isRootNode = true
        }
        this.findIndexRoot(item.pid)
      }
    },
  };
</script>

<style lang="scss" scoped>
  .qtPlotManageTreeItem {
    padding-left: 10px;

    .qtPlotManageTreeItemContent {
      .qtPlotManageTreeItemContentRow {
        width: 100%;
        height: 30px;
        display: flex;
        align-items: center;

        .treeExpandBtnContainer {
          width: 20px;
          height: 30px;
          display: flex;
          justify-content: center;
          align-items: center;
          cursor: pointer;
          user-select: none;
        }

        .treeShowBtnContainer {
          height: 30px;
          width: 20px;
          display: flex;
          justify-content: center;
          align-items: center;
          cursor: pointer;
          user-select: none;

          .treeShowBtnSvg {
            width: 16px;
            height: 16px;
          }

          .treeShowBtnSvg2 {
            width: 5px;
            height: 16px;
          }
        }

        .treeExpandBtn {
          width: 6px;
          height: 6px;
          border-left: 1px solid #303030;
          border-top: 1px solid #303030;
        }

        .treeExpandRow {
          flex: 1;
          height: 100%;
          display: flex;
          align-items: center;
          cursor: pointer;
          user-select: none;

          .treeExpandRowName {
            flex: 1;
            white-space: nowrap;
            width: 0;
            text-overflow: ellipsis;
            overflow: hidden;
          }

          .treeExpandRowNameHide {
            color: #c9c8c9;
          }

          .treeExpandRowActivateLayer {
            width: 30px;
            height: 30px;
            display: flex;
            justify-content: center;
            align-items: center;

            .treeExpandRowActivateLayerSvg {
              width: 20px;
              height: 20px;
            }
          }
        }

        .treeExpandRowDraggingTop {
          border-top: 4px solid #0d5da4;
        }

        .treeExpandRowDraggingBottom {
          border-bottom: 4px solid #0d5da4;
        }

        .treeExpandRowSelect {
          background: #ffe699;
        }

        .treeExpandRowActivate {
          background: #def0d8;
        }
      }

      .qtPlotManageTreeItemContentZeroRow {
        .treeExpandRow {
          background: #e2eaf5;
          padding-left: 6px;

          .treeExpandRowName {
            color: unset;
            font-weight: bold;
          }
        }
      }

      .qtPlotManageTreeItemchildren {}
    }
  }
</style>