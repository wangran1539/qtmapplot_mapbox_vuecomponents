<template>
  <div class="qtScenarioSituationBroadcastPlanManagement">
    <!-- <div class="broadcastPlanManagementSearchInputWrapper">
      <qtTextInput
        class="broadcastPlanManagementSearchInput"
        v-model="broadcastPlanSearchKey"
        @keydownEnter="plotSearchInputBtnClick($event, true)"
        placeholder="请输入搜索关键字"
      />
      <div
        class="broadcastPlanManagementSearchInputBtn"
        v-html="
          searching ? svgConfig.inputClear : svgConfig.qtPlotLibrarySearch
        "
        @click="plotSearchInputBtnClick"
      ></div>
    </div> -->
    <div class="broadcastPlanManagementTreeWrapper">
      <qtTree
        v-model="broadcastPlanList"
        @itemContextmenu="itemContextmenu"
        @selectNodeChange="selectNodeChange"
        :selectNodeIndex="selectNodeIndex"
      />
      <qtContextMenu
        :contextMenuList="contextMenuList"
        ref="qtContextMenu"
        @contextMenuItemClick="contextMenuItemClick"
      />
    </div>
    <div class="broadcastPlanManagementBtnWrapper">
      <div class="broadcastPlanManagementBtn" v-if="btns.includes('open')" style="padding: 0 70px;" @click="openBroadcastPlan()">打开联播计划</div>
      <!-- <div class="broadcastPlanManagementBtn" v-if="btns.includes('import')" @click="importBroadcastPlan">导入联播计划</div> -->
    </div>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import qtTree from "./../qtScenarioPlanManagement/components/qtTree.vue";
import {getScenarioPlanList,deleteScenarioSituationBroadcastPlan} from "../js/qtSituationBroadcast.js"
export default {
  name:"qtScenarioSituationBroadcastPlanManagement",
  components: { qtTree },
  props:{
    http:{},
    baseUrl:{},
    btns:{
        type:Array,
        default:()=>{
            return ['import']
        }
    }
  },
  data() {
    return {
      svgConfig,
      broadcastPlanSearchKey: null,
      searching: false,
      contextMenuList: [
        [
          // { name: "打开" },
          // { name: "各项" },
          // { name: "导出" },
          { name: "删除" },
        ],
      ],
      selectNodeIndex:[],
      selectNodeItem: null,
      broadcastPlanList: [],
    };
  },
  created(){
  },  
  mounted() {
    this.getScenarioPlanList();
  },
  methods: {
    //获取全部计划列表
    getScenarioPlanList(){
      getScenarioPlanList(this.http, this.baseUrl).then(res => {
        if (res.data.code === 200 && res.data.result) {
          this.broadcastPlanList = res.data.result;
        } else {
          console.error(res)
        }
      }).catch(res => {
        console.error(res)
      })
    },
    //打开联播计划
    openBroadcastPlan(){
      this.$emit("openBroadcastPlan",this.selectNodeItem);
    },
    //导入联播计划
    importBroadcastPlan(){
      
    },
    plotSearchInputBtnClick() {},
    itemContextmenu(e, item, index) {
      this.$refs.qtContextMenu.itemContextmenu(e, item, index);
    },
    selectNodeChange(index, item) {
      this.selectNodeIndex = [];
      this.selectNodeIndex.push(index);
      this.selectNodeItem = item;
    },
    contextMenuItemClick(item, contextMenu) {
        switch (item.name) {
          case "打开":
            break;
          case "协同":
            break;
          case "共享":
            break;
          case "导出":
            break;
          case "删除":
            this.$confirm("您确定删除吗?", "提示", {
              confirmButtonText: "确定",
              cancelButtonText: "取消",
              type: "warning",
            })
            .then(() => {
              this.$refs.qtContextMenu.closeMenu()
              deleteScenarioSituationBroadcastPlan(this.http,this.baseUrl,contextMenu.item.id).then((res)=>{
                if(res && res.data && res.data.code === 200){
                  this.broadcastPlanList.splice(contextMenu.index[0],1)
                }
              }) 
            }).catch(() => {
              this.$refs.qtContextMenu.closeMenu()
            });
            break;
          }
    },
  },
};
</script>

<style lang="scss" scoped>
.qtScenarioSituationBroadcastPlanManagement {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  grid-gap: 10px;
  .broadcastPlanManagementSearchInputWrapper {
    height: 30px;
    display: flex;
    position: relative;
    .broadcastPlanManagementSearchInput {
      flex: 1;
      height: 100%;
    }
    .broadcastPlanManagementSearchInputBtn {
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
  .broadcastPlanManagementTreeWrapper {
    background: #fff;
    border: 1px solid #a8a8a8;
    flex: 1;
    padding: 4px 0 4px 4px;
  }
  .broadcastPlanManagementBtnWrapper {
    display: flex;
    justify-content: center;
    .broadcastPlanManagementBtn {
      height: 30px;
      border: 1px solid #4d4d4d;
      background: #e6e6e6;
      border-radius: 6px;
      cursor: pointer;
      user-select: none;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 0 20px;
    }
  }
}
</style>