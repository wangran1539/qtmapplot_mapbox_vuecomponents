<template>
  <div class="qtStyleLibraryMangerListWrapper">
    <div class="qtStyleLibraryMangerListStyleType">
      样式类型
      <qtSelect class="qtStyleLibraryMangerListStyleTypeSelect"
                v-model="styleListType"
                @change="selectChange"
                :selectList="options" />
    </div>
    <div class="qtStyleLibraryMangerListScroll">
      <div class="qtStyleLibraryMangerListContent">
        <div class="plotLibraryListItemPlotList">
          <div :class="{
                            plotLibraryListItemPlotItemContainer:true, 
                            plotLibraryListItemPlotItemBorder:index%4===3,
                            plotLibraryListItemPlotItemSelect:item.id === selectInfo.id,
                            plotLibraryListItemPlotItemBorder:index%5===6 && form === 'qtPlotControlMenu',
                            plotLibraryListItemPlotItemForm:form === 'qtPlotControlMenu',
                        }"
               v-for="(item,index) in styleConfigList"
               :key="index"
               :title="item.name"
               @dblclick="styleLibraryMangerEdit"
               @mousedown="styleLibraryItemClick(item,index)">
            <div class="plotLibraryListItemPlotItem"
                 :style="`background-image: url(${item['pic'] || baseUrl.imgUrl + item['picPath']});`">
            </div>
            <div class="plotLibraryListItemPlotItemSelectBorder"
                 v-if="item.id === selectInfo.id">

            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="qtStyleLibraryMangerListControl">
      <div class="qtStyleLibraryMangerListControlRow">
        <div class="qtStyleLibraryMangerListControlRowLeft">
        </div>
        <div class="qtStyleLibraryMangerListControlRowRight" v-if="form !== 'qtPlotControlMenu'">
          <div class="qtStyleLibraryMangerListEditBtn" @click="styleLibraryMangerEdit">
            <div class="qtStyleLibraryMangerListEditBtnIcon"
                 v-html="svgConfig.qtEdit"></div>
            信息编辑
          </div>
          <div class="qtStyleLibraryMangerListCloseBtn"
               v-html="svgConfig.qtPlotManageDel" @click="qtStyleLibraryDel"></div>
        </div>
      </div>
      <div class="qtStyleLibraryMangerListControlRow">
        <div class="qtStyleLibraryMangerListNewStyleBtn"
             @click="createStyle">
          <div class="qtStyleLibraryMangerListNewStyleBtnIcon"
               v-html="svgConfig.qtPlotManageAdd"></div>
          创建样式
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import * as styleManageApi from "../http/qtStyleManagerApi";
export default {
    props: ['http', 'baseUrl','form'],
    data () {
        return {
        svgConfig,
        selectInfo: {},
        styleListType: '',
        styleConfigList: [],
        options: [
            {
            value: "",
            label: "全部",
            },
            {
            value: "point",
            label: "点标号样式",
            },
            {
            value: "line",
            label: "线标号样式",
            },
            {
            value: "fill",
            label: "面标号样式",
            },
            {
            value: "arrow",
            label: "箭头标号样式",
            },
            {
            value: "label",
            label: "注记样式",
            },
        ],
        }
    },
  mounted () {
    this.getAllStyle();
  },
  methods: {
    styleLibraryMangerEdit(){
        if(this.form === 'qtPlotControlMenu'){
            // console.log("标会工具栏双击替换");
        }else{
            this.$parent.editDialog(this.selectInfo);
        }
 
    },
    qtStyleLibraryDel(){
      if(this.selectInfo && this.selectInfo.id){
        styleManageApi.removeStyleByIds(this.http, this.baseUrl, [this.selectInfo.id]).then(()=>{
          this.selectInfo={};
          this.getAllStyle()
        })
      }
    },
    styleLibraryItemClick (item, index) {
      this.selectInfo = item
    },
    createStyle () {
      this.$parent.openDialog(true);
    },
    //获取所有样式
    getAllStyle () {
      let param = {
        type: this.styleListType,
      };
      styleManageApi
        .getStyleListByType(this.http, this.baseUrl, param)
        .then((res) => {
          let data = res.data.result;
          this.styleConfigList = data;
          if(this.selectInfo&&this.selectInfo.id)this.selectInfo=this.styleConfigList.find(item=>item.id===this.selectInfo.id)||{}
        });
    },
    //选中值发生变化时
    selectChange () {
      this.getAllStyle();
    },
  }

}
</script>

<style lang="scss" scoped>
.qtStyleLibraryMangerListWrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  .qtStyleLibraryMangerListStyleType {
    display: flex;
    align-items: center;
    .qtStyleLibraryMangerListStyleTypeSelect {
      flex: 1;
      height: 30px;
      margin-left: 10px;
    }
  }
  .qtStyleLibraryMangerListScroll {
    margin-top: 10px;
    flex: 1;
    width: 100%;
    height: 100%;
    max-height: 100%;
    overflow: auto;
    border: 1px solid #808080;
    background: #fff;
    &::-webkit-scrollbar {
      background-color: #dadada;
      width: 5px;
      height: 2px;
    }
    &::-webkit-scrollbar-thumb {
      background: #c4c4c4;
    }
    .qtStyleLibraryMangerListContent {
      height: 0;
      .plotLibraryListItemPlotList {
        display: flex;
        flex-wrap: wrap;
        overflow-y: auto;
        overflow-x: hidden;
        z-index: 300;
        background: #fff;
        .plotLibraryListItemPlotItemContainer {
          width: calc(100% / 4);
          box-sizing: border-box;
          height: 82.5px;
          border-right: 1px solid #808080;
          border-bottom: 1px solid #808080;
          cursor: pointer;
          user-select: none;
          position: relative;
          .plotLibraryListItemPlotItem {
            width: 100%;
            height: 100%;
            background-repeat: no-repeat;
            background-size: 100% 100%;
            background-position: center;
          }
          .plotLibraryListItemPlotItemSelectBorder {
            position: absolute;
            left: -1px;
            top: -1px;
            width: calc(100% - 2px);
            height: calc(100% - 2px);
            border: 2px solid red;
            box-shadow: none;
          }
        }
        .plotLibraryListItemPlotItemForm{
            width: calc(100% / 5);
            height: 55.5px;
        }
        .plotLibraryListItemPlotItemBorder {
          border-right: 0px;
        }
        .plotLibraryListItemPlotItemSelect {
          background: #ffffcc;
        }
      }
    }
  }
  .qtStyleLibraryMangerListControl {
    // margin-bottom: 500px;
    .qtStyleLibraryMangerListControlRow {
      display: flex;
      &:nth-child(1) {
        justify-content: space-between;
        margin-top: 6px;
      }
      &:nth-child(2) {
        justify-content: center;
        margin-top: 10px;
      }
      .qtStyleLibraryMangerListControlRowRight {
        display: flex;
        .qtStyleLibraryMangerListEditBtn {
          display: flex;
          align-items: center;
          background: #e6e6e6;
          border: 1px solid #000;
          padding: 0px 8px;
          cursor: pointer;
          user-select: none;
          .qtStyleLibraryMangerListEditBtnIcon {
            width: 16px;
            height: 16px;
          }
        }
        .qtStyleLibraryMangerListCloseBtn {
          width: 22px;
          height: 22px;
          margin-left: 4px;
          cursor: pointer;
          user-select: none;
          background: #e6e6e6;
          border: 1px solid #000;
        }
      }
      .qtStyleLibraryMangerListNewStyleBtn {
        width: 150px;
        height: 30px;
        display: flex;
        justify-content: center;
        align-items: center;
        border: 1px solid #575757;
        border-radius: 4px;
        background: #e6e6e6;
        cursor: pointer;
        user-select: none;
        .qtStyleLibraryMangerListNewStyleBtnIcon {
          width: 16px;
          height: 16px;
        }
      }
    }
  }
}
</style>