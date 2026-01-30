<template>
  <div class="systemLabelAdd" v-drag>
    <div class="systemLabelAddHeader">
      {{ title }}
      <div class="el-icon-close headerClose" @click="systemLabelAddClose"></div>
    </div>
    <div class="systemLabelAddContent" v-stopdrag>
      <div class="classify">
        <div>将下面选择的标号增加到自定义库分类</div>
        <qtSelect
          class="classifyId"
          v-model="classifyId"
          :selectList="classifyIdList"
          @change="classifyChange"
        />
        <div class="labelAdd" @click="labelAdd">添加</div>
      </div>
      <div class="systemLabel">
        <div class="systemLabelList">
          <qtTree
            :treeData="systemLabelTree"
            @nodeObj="handleItemClick"
            :activeChooseList="activeChooseList"
            @changeOpen="changeOpen"
          />
        </div>
        <div class="systemLabelThumnial">
          <div
            class="systemLabelThumnialItem"
            v-for="item in systemLabelThumnialList"
            :key="item.id"
            :style="{
              border: `1px solid ${
                ctrlArray.includes(item.id) ? 'red' : '#808080'
              }`,
            }"
            @click="ctrlArrayChange($event, item)"
          >
            <div class="svgItem" v-html="item.svg"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {},
  data() {
    return {
      title: "添加库内标号",
      classifyId: "",
      classifyIdList: [{ name: "123", id: "123" }],
      activeChooseList: [],
      systemLabelTree: [
        {
          id: "123",
          name: "132",
          children: [
            {
              id: "222",
              name: "132",
            },
          ],
        },
      ],
      systemLabelThumnialList: [
        { id: "11", svg: "222" },
        { id: "2", svg: "222" },
        { id: "6", svg: "222" },
      ],
      selectNodeIndex: [],
      ctrlArray: [],
    };
  },
  mounted() {
    document.addEventListener("click", (e) => {
      // 点击非‘systemLabelThumnialItem’清空多选
      if (e.target.className != "systemLabelThumnialItem") {
        this.ctrlArray = [];
      }
    });
  },
  methods: {
    classifyChange() {},
    labelAdd() {},
    handleItemClick(val) {},
    changeOpen(val) {
      this.activeChooseList = [];
      this.systemLabelTree.forEach((item) => {
        if (item.id === val.id) {
          item.open = !item.open;
          this.activeChooseList.push(item.id);
          if (item.children) {
            item.children.forEach((i) => {
              this.activeChooseList.push(i.id);
            });
          } else {
            // getDataSet(this.http, this.baseUrl, item.id, true).then((res) => {
            //   console.log(res);
            //   if (
            //     res.data &&
            //     res.data.code === 200 &&
            //     res.data.result &&
            //     res.data.result.length > 0
            //   ) {
            //     item.children = res.data.result;
            //     item.children.forEach((j) => {
            //       j.open = false;
            //       j.isCheck = item.isCheck;
            //       this.activeChooseList.push(j.id);
            //     });
            //   }
            // });
          }
        } else {
          if (item.children) {
            item.children.forEach((j) => {
              if (j.id === val.id) {
                j.open = !j.open;
                this.activeChooseList.push(j.id);
              }
            });
          }
        }
      });
      this.activeChooseList = [...new Set(this.activeChooseList)];
    },
    systemLabelAddClose() {
      this.$emit("close");
    },
    ctrlArrayChange(e, item) {
      if (this.ctrlArray.includes(item.id)) {
        this.ctrlArray.forEach((v, i) => {
          if (v == item.id) {
            this.ctrlArray.splice(i, 1);
          }
        });
      } else {
        if (e.ctrlKey) {
          this.ctrlArray.push(item.id);
        } else {
          this.ctrlArray = [item.id];
        }
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.systemLabelAdd {
  width: 600px;
  position: fixed;
  right: 400px;
  top: 200px;
  border: 1px solid #0d5da4;
  background: #f3f3f3;
  .systemLabelAddHeader {
    width: 100%;
    background: #284977;
    color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 30px;
    padding: 0 5px;
    box-sizing: border-box;
    .headerClose {
      border: 1px solid #fff;
      border-radius: 1px;
    }
  }
  .systemLabelAddContent {
    padding: 10px;
    .classify {
      display: flex;
      justify-content: space-between;
      align-items: center;
      .classifyId {
        height: 30px;
        width: 150px;
        margin-left: 10px;
      }
      .labelAdd {
        padding: 5px 20px;
        border: 1px solid #808080;
        background: #e6e6e6;
        border-radius: 5px;
      }
    }
    .systemLabel {
      width: 100%;
      margin-top: 10px;
      display: flex;
      justify-content: space-between;
      .systemLabelList {
        width: 40%;
        height: 400px;
        overflow: auto;
        border: 1px solid #808080;
        &::-webkit-scrollbar {
          background-color: #dadada;
          width: 5px;
          height: 2px;
        }

        &::-webkit-scrollbar-thumb {
          background: #c4c4c4;
        }
      }
      .systemLabelThumnial {
        width: 58%;
        height: 400px;
        overflow: auto;
        border: 1px solid #808080;
        display: flex;
        align-content: flex-start;
        flex-wrap: wrap;
        .systemLabelThumnialItem {
          width: 20%;
          box-sizing: border-box;
          height: 70px;
          border-right: 1px solid grey;
          border-bottom: 1px solid grey;
          cursor: pointer;
          -webkit-user-select: none;
          -moz-user-select: none;
          user-select: none;
          position: relative;
        }
        &::-webkit-scrollbar {
          background-color: #dadada;
          width: 5px;
          height: 2px;
        }

        &::-webkit-scrollbar-thumb {
          background: #c4c4c4;
        }
      }
    }
  }
}
</style>
