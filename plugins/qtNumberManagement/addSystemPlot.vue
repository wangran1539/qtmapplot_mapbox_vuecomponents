<template>
    <div class="addSystemPlot" v-drag>
      <div class="addSystemPlotHeader">{{ title }}</div>
      <div class="addSystemPlotContent" v-stopdrag>
        <div class="addSystemPlotItem" v-if="getDisabled">
          <label>标号名称</label>
          <qtTextInput
            class="qtTextInput"
            v-model="plotName"
            placeholder="标号名称"
            @change="nameChange"
            disabled="getDisabled"
          />
        </div>
        <div class="addSystemPlotItem">
          <label>所属类别</label>
          <qtSelect
            class="multipleSpeedSelect"
            v-model="speed"
            :selectList="multipleSpeedList"
            @change="changeSpeed"
          />
        </div>
        <div class="addSystemPlotItem" v-if="getDisabled">
          <label>缩略图</label>
          <div class="thumbnail">
            <div class="photo"></div>
            <div class="replace">替换...</div>
          </div>
        </div>
        <div class="addSystemPlotFooter">
          <div class="btn">确定</div>
          <div class="btn">取消</div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: "addSystemPlot",
    props: {
      activeList: {
        type: Array,
        default: () => {
          return [];
        },
      },
      },
      computed: {
          getDisabled() {
              let res=this.activeList.length>1?false:true
              return res
          } 
    },
    data() {
      return {
        title: "标号信息",
        plotName: "",
        selectText: "",
        speed: "",
        multipleSpeedList: [],
      };
    },
    methods: {
      nameChange() {},
      changeSpeed() {},
    },
  };
  </script>
  
  <style lang="scss" scoped>
  .addSystemPlot {
    position: fixed;
    top: 200px;
    right: 200px;
    width: 400px;
    border: 1px solid #0d5da4;
    background: #f3f3f3;
    .addSystemPlotHeader {
      width: 100%;
      background: #284977;
      color: #ffffff;
      display: flex;
      align-items: center;
      height: 30px;
      padding: 0 5px;
      box-sizing: border-box;
    }
    .addSystemPlotContent {
      padding: 20px;
      .addSystemPlotItem {
        display: flex;
        align-items: center;
        margin-bottom: 10px;
        &:nth-child(3) {
          align-items: flex-start;
        }
  
        .qtTextInput {
          height: 30px;
          width: 150px;
          margin-left: 10px;
        }
        .multipleSpeedSelect {
          height: 30px;
          width: 150px;
          margin-left: 10px;
        }
        .thumbnail {
          margin-left: 30px;
          display: flex;
          align-items: center;
          .photo {
            width: 50px;
            height: 50px;
            border: 1px solid #000000;
          }
          .replace {
            border: 1px solid #000000;
            padding: 3px 5px;
            margin-left: 20px;
            background: #e6e6e6;
          }
        }
      }
      .addSystemPlotFooter {
        display: flex;
        justify-content: space-around;
        align-items: center;
        margin-top: 20px;
        .btn {
          padding: 5px 20px;
          border: 1px solid #808080;
          background: #e6e6e6;
          border-radius: 5px;
        }
      }
    }
  }
  </style>