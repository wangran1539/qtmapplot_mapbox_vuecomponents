<template>
  <div class="qtSwPlotListPopup">
    <!-- <div class="qtSwPlotListPopup-head">
      <span>{{ title }}</span>
    </div> -->
    <qtDialogWrapper class="campuManagementDialog"  dialogTitle="三维简模" >
        <div class="qtSwPlotListPopup-body">
        <div class="qtFormPopup_li">
            <span>{{ "搜索" }}</span>
            <qtTextInput
            class="qtTextInput"
            v-model="keyword"
            placeholder="关键词"
            @change="inputChange"
            @keydownEnter="inputChange"
            />
        </div>
        <div class="qtFormPopup_li">
            <span>{{ "类型" }}</span>
            <div class="tsbhRadio_box">
            <selectTree ref="qtSelectTree" class="qtSelectTree" v-model="modelType" :http="http" :baseUrl="baseUrl"
                :treeData="modelTypeList" @nodeClick="nodeClick">
            </selectTree>
            </div>
        </div>
        <div class="tree">
            <div class="plotListBox">
            <div :class="{
                plotListBoxLi:true,
                plotLibraryListItemPlotItemSelect:item.id === selectModel.id
            }" v-for="(item,index) in modelList" :key="index" :title="item.name" @click="handlePlotIcon(item)">
                <img :src="baseUrl.modelFileServerUrl + item.icon" alt="" style="width: 100%;height: 100%;">
                <div class="plotLibraryListItemPlotItemSelectBorder" v-if="item.id === selectModel.id"></div>
            </div>
            </div>
        </div>
        <div class="button">
            <div class="btn" @click="confirm">确定</div>
            <div class="btn" @click="cancel">取消</div>
        </div>
        </div>
    </qtDialogWrapper>
  </div>
</template>
<script>
import svgConfig from '@p/svgConfig'
import {plotSel} from '@p/http/qtPlotLibrary'
import selectTree from "../qtModelManager/selectTree.vue";
import { getAllModelList, updateModel, deleteModel, getModelList, getType } from '../http/qtModelManagerApi'
export default {
  name: "qtSwPlotListPop",
  props: ["http", "baseUrl","nowChooseDataItem","countryValue","zcssId","title"],
  components: {
    selectTree,
  },
  data() {
    return {
      svgConfig,
      keyword: "",
      checkRadioVal: 0,
      treeDataClone: [],
      modelType: "", //模型类型
      modelTypeList: [], //模型类型列表
      modelList: [], //模型列表
      oldModelList: [],
      selectModel: {}, //选中的模型
      modelClassify: "1", //simple 简模 complex 精模
    };
  },
  created() {
  },
  mounted() {
    this.getTypeList(0)
  },
  watch:{
    
  },
  methods: {
    handlePlotIcon(val){
      this.selectModel = val
    },
    inputChange(val) {
      this.keyword = val
      if(this.keyword === ""){
        this.modelList = JSON.parse(JSON.stringify(this.oldModelList))
      }else{
        this.modelList = []
        this.oldModelList.forEach(item => {
          if(item.name.includes(this.keyword)){
            this.modelList.push(item)
          }
        })
      }
    },
    confirm() {
      this.$emit("checkSwPLotIcon", this.selectModel);
    },
    cancel() {
      this.$emit("cancel");
    },
    getTypeList(val) {
      this.modelTypeList = []
      getType(this.http, this.baseUrl, val).then(res => {
        const result = res.data.result
        const data = result.find(p => p.name == '三维模型')
        if (data) {
          getType(this.http, this.baseUrl, data.id).then(r => {
            const re = r.data.result
            this.modelTypeList = re;
            if (re && re.length) {
              this.modelType = re[0].id
              // this.getList(re[0].id)
              this.$refs['qtSelectTree'].nodeClick(re[0])
            }
          })
        }
      })
    },
    nodeClick(node) {
      if (!node.children) {
        getType(this.http, this.baseUrl, node.id).then(res => {
          this.$set(node, 'children', res.data.result)
          if (!res.data.result || !res.data.result.length) {
            this.$refs['qtSelectTree'].isOpen = false
          }
            this.getList(node.id)

        })
      } else {
        if (!node.children.length) {
          this.$refs['qtSelectTree'].isOpen = false
        }
          this.getList(node.id)
      }
    },
    getList(id) {
      getModelList(this.http, this.baseUrl, id, this.modelClassify).then(res => {
        this.modelList = res.data.result
        this.oldModelList = JSON.parse(JSON.stringify(this.modelList))
      })
    },
  },
};
</script>
<style lang="scss" scoped>
.qtSwPlotListPopup {
    width: 260px;
    // border: 1px solid #0d5da4;
    position: fixed;
    // left: 50%;
    // top: 180px;
    z-index: 2;
  .qtSwPlotListPopup-head {
    width: 100%;
    height: 25px;
    background-color: #284977;
    color: #fff;
    line-height: 25px;
    font-size: 14px;

    span {
      padding-left: 5px;
    }
  }

  .qtSwPlotListPopup-body {
    width: calc(100% - 20px);
    height: calc(100% - 45px);
    background-color: #f3f3f3;
    padding: 10px;

    .qtFormPopup_li > span {
      width: 35px;
    }
    .qtFormPopup_li {
      display: flex;
      justify-content: flex-start;
      font-size: 12px;
      line-height: 30px;

      .tsbhRadio_box {
        flex: 1;
        display: flex;
        flex-wrap: wrap;
        .qtSelectTree {
          height: 30px;
          flex: 1;
          margin-left: 10px;
        }
      }
      ::v-deep .tsbhMatchingLabelEditPopupDirectionRadio {
        line-height: 24px;
        width: 50%;

        .tsbhRadioInput {
          width: 12px;
          height: 12px;
        }

        .tsbhRadioLabel {
          font-size: 12px;
        }
      }
    }

    .tree {
      width: 100%;
      height: 150px;
      border: 1px solid #808080;
      margin: 10px 0;
      overflow-y: auto;
      overflow-x: hidden;
      &::-webkit-scrollbar {
        width: 5px;
      }

      &::-webkit-scrollbar-thumb {
        background-color: rgba(0, 0, 0, 0.6);
      }

      &::-webkit-scrollbar-thumb:hover {
        background-color: rgba(0, 0, 0, 0.6);
      }
      .plotListBox{
        width: 100%;
        height: 100%;
        display: flex;
        flex-wrap: wrap;
        .plotListBoxLi{
          width: 39px;
          height: 39px;
          user-select: none;
          position: relative;
          cursor: pointer;
          box-sizing: border-box;
          border-right: 1px solid #808080;
          border-bottom: 1px solid #808080;
          padding: 2px;
          ::v-deep div {
            width: 100%;
            height: 100%;
            svg {
                width: 100%;
                height: 100%;
            }
          }
          .plotLibraryListItemPlotItemSelectBorder{
            position: absolute;
            left: -1px;
            top: -1px;
            width: calc(100% - 2px);
            height: calc(100% - 2px);
            border: 2px solid red;
            box-shadow:none;
          }
          // :active{
          //   border: 1px solid red;
          // }
        }
        .plotLibraryListItemPlotItemSelect{
          background:#ffffcc;
        }
      }
    }
  }

  .button {
    width: 100%;
    height: 30px;
    display: flex;
    justify-content: space-around;
    align-items: center;

    .btn {
      width: 70px;
      height: 20px;
      background-color: #e6e6e6;
      border: 1px solid rgba(0, 0, 0, 0.8);
      border-radius: 4px;
      font-size: 12px;
      text-align: center;
      line-height: 20px;
      cursor:pointer;
    }
  }

  .qtTextInput {
    height: 25px;
    margin-left: 10px;
    flex: 1;
  }
}
</style>