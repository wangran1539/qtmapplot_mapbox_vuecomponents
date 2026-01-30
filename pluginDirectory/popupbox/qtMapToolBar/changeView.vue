<template>
        <div class="viewSwitchWrapper"
            v-if="isShow">
            <div class="scenarioManagementBtn"
                @click="openDialog()">新建视图</div>
            <div class="scenarioManagementContent scrollbar">
                <div v-for="(item,index) in viewSelectList"
                    :key="item.value">
                    <div class="firstMenu">
                        <div class="treeExpandBtn"
                            v-if="viewChildrenList[index].children && viewChildrenList[index].children.length > 0"
                            :style="`transform: rotate(${secondMenuShow == item.value ? 225 : 135}deg);`"
                            @click="openSecondMenu(item.value)">
                        </div>
                        <div class="viewSwitchSvg" v-html="item.svg"></div>
                        <div class="title" @click="openSecondMenu(item.value)">{{item.label}}</div>
                    </div>
                    <div class="secondMenu"
                            v-show="secondMenuShow == item.value">
                        <div v-for="Childrenitem in viewChildrenList[index].children"
                                class="secondMenuTitle oneSpace"
                                @click="openSecondView(Childrenitem)"
                                :key='Childrenitem.id'>
                                {{Childrenitem.name}}
                        </div>
                    </div>
                </div>
            </div>
            <div class="mapStyleSwitchTail"  v-html="svgConfig.mapMeasureRight"></div>
        </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import pluginsManager from "@p/js/manager";

export default {
  props: ["baseUrl", "http", 'TB'],
  data () {
    return {
      svgConfig,
      secondMenuShow: -1,
      viewTypeDict: {},
      viewSelectList: [], //视图类型列表
      viewChildrenList: [],//二级分类列表
      isShow:false,
      svgList:[
        svgConfig.oneView,
        svgConfig.twoView,
        svgConfig.threeView,
      ],
    };
  },
  created () {
    pluginsManager.add(this);
    this.getViewType()
    this.refreshViewList()
  },
  beforeDestroy () {
    pluginsManager.remove(this);
  },
  mounted () {

  },
  methods: {
    //点击打开视图选择
    openSecondMenu (val) {
      if (val == this.secondMenuShow) {
        this.secondMenuShow = -1
      } else {
        this.secondMenuShow = val
      }
    },
    //获取视图类型
    getViewType () {
      this.TB.H.viewGetViewTypes().then((res) => {
        this.viewTypeDict = res.data.result;
        for (let i in this.viewTypeDict) {
          this.viewSelectList.push({
            label: this.viewTypeDict[i],
            value: i,
            svg:this.svgList[i]
          });
        }
      })
    },
    //视图类型二级分类
    refreshViewList () {
      this.TB.H.viewListForChild().then((res) => {
        if(res.data.code == 200){
            this.viewChildrenList = res.data.result.children
            this.isShow = true
        }
      })
    },

    //打开视图
     openSecondView (data) {
        this.TB.MU.openSecondView(data)
    },
    openDialog(){
       this.$emit('closechangeViewDialog')
    }
  },
};
</script>

<style lang="scss" scoped>
* {
  padding: 0;
  margin: 0;
}
.viewSwitchWrapper {
//   position: absolute;
  width: 200px;
  background: #f0f3f5;
  padding: 20px 16px 16px 16px;
  border: 1px solid #c6c4c5;
  border-radius: 4px;
  box-shadow: 0 2px 2px rgb(0 0 0 / 22%);
  display: flex;
  flex-direction: column;
  align-items: center;
  .scenarioManagementBtn {
    width: 80%;
    height: 30px;
    border: 1px solid #4d4d4d;
    background: #e6e6e6;
    border-radius: 6px;
    cursor: pointer;
    user-select: none;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .scenarioManagementContent {
    height: 260px;
    margin-top: 10px;
    width: calc(100% - 40px);
    background: #fff;
    border: 1px solid #c6c4c5;
    padding: 0 20px 20px 20px;
    .firstMenu {
      display: flex;
      align-items: center;
      .treeExpandBtn {
        width: 6px;
        height: 6px;
        border-left: 1px solid #303030;
        border-top: 1px solid #303030;
        margin: 5px 10px 0 0;
        cursor: pointer;
      }
      .title {
        color: #38526b;
        font-size: 16px;
        font-weight: 600;
        margin-top: 5px;
        cursor: pointer;
      }
      .viewSwitchSvg{
         margin-top: 10px;
         margin-right: 5px;
      }
    }

    .secondMenuTitle {
      margin: 10px 0 0 30px;
      cursor: pointer;
    }
  }
  .mapStyleSwitchTail {
    position: absolute;
    right: -25px;
    top: 0px;
  }
}
</style>