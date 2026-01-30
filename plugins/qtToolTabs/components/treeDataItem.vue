<template>
  <div class="qtPlotManageTreeItem">
    <div class="qtPlotManageTreeItemContent" ref="qtPlotManageTreeItemContent" :id="item.id"
      v-for="(item, index) in treeData" :key="index">
      <div v-if="item.type !== 3" :class="{ qtPlotManageTreeItemContentRow: true }"
         ref="qtPlotManageTreeItemContentRow">
        <div class="treeExpandBtnContainer" @click="treeExpandBtnClick(item, index)" v-if="item.children.length && (item.children.findIndex(it=>it.type === 2) >= 0)">
          <div class="treeExpandBtn"
            :style="`transform: rotate(${ controls.expandIds.includes(item.id) ? 225 : 135 }deg);`"></div>
        </div>
        <div  class="treeExpandBtnContainer" v-else></div>
        <div :class="{
                  treeShowBtnContainer: true,
              }"
       >
        <div class="treeShowBtnSvg" v-html="getNodeTypeIcon(item)"></div>
        </div>
        <!-- 名称 -->
        <div :class="{
            treeExpandRow: true,
            treeExpandRowSelect: false,
            treeExpandRowActivate: false,
          }" 
          @click="selsectItem(item)"
         >
          <div ref="treeExpandRowName"
            :class="{ treeExpandRowName: true }"
            :title="item.name" v-html="item.name"></div>
        </div>
      </div>
      <qtLayerDataTree class="qtPlotManageTreeItemchildren" ref="qtPlotManageTreeItemchildren"
        v-if="item.children && item.children.length" 
        v-show="controls.expandIds.includes(item.id)"
        :treeData="item.children" 
        :treeDataMap="treeDataMap" @treeRowClick="treeRowClick"
      />
    </div>
   
  </div>
</template>

<script>
  import draggable from "vuedraggable";
  import svgConfig from "@p/svgConfig";

  export default {
    name: "qtLayerDataTree",
    components: {draggable },
    props: {
      pid: { type: String ,default:()=> 'biaohuiid'},
      treeData: { type: Array, default: () => { return []; } },
      treeDataMap: { type: Object },
    },
    data () {
      return {
        svgConfig,
        qtPlotManageTreeItemFlag: true,
        hilightItem: null,
        isRootNode: false,
        qtPlotManageTreeSelectIds:[],
        controls : {
          expandIds:[],
          lockIds:[],
          treeNodeShowIds:[]
        },
        treeIndex:[],
      };
    },
    methods: {
      selsectItem(item) {
        this.treeRowClick(item)
      },
      getNodeTypeIcon (item) {
        if (item.style) return svgConfig['plotTreeItemStar']
        if (item.type === 1) return svgConfig['plot']
        if (item.type === 2) return svgConfig['plotTreeItemCustomPlot']
        return svgConfig['qtLayerGroupIcon']
      },
      async treeExpandBtnClick (item, index) {
        if(this.controls.expandIds.includes(item.id)){
          this.controls.expandIds = this.controls.expandIds.filter(it=> it !== item.id)
        }else{
          this.controls.expandIds.push(item.id)
        }
      },
      treeRowClick ( item ) {
        this.$emit("treeRowClick", item);
      },
   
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

     

      .qtPlotManageTreeItemchildren {}
    }
  }
</style>