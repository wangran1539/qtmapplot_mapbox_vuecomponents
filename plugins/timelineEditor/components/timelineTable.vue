<template>
  <div class="table">
    <div class="left">
      <div class="head unify">{{ "节点" }}</div>
      <div class="survRod unify">
        <img :src="o.img" :alt="o.name" v-for="(o, index) in imgList" :key="index" />
      </div>
      <div class="body unify" v-for="(item, index) in dataList" :key="item.id">
        <div class="body-label" @click="labelClick(index)"
          :style="{ background: labelIndex == index ? '#fff2cc' : '#fff' }">
          <span>{{ item.taskName }}</span>
        </div>
      </div>
    </div>
    <div class="right">
      <gannt-self ref="gannt" @before-change="beforeChange" @min-limit-exceeded="minLimitExceeded"
        @max-limit-exceeded="maxLimitExceeded" :cycle="cycle" :taskList="dataList" :readOnly="false" :limitRange="{
          startDate: '2021-08-10 00:00:00',
          endDate: '2021-08-10 00:00:59',
          startText: `启动 ${moment('2021-08-10 00:00:00').format('YYY-MM-DD HH:mm:ss')}`,
          endText: `结束 ${moment('2021-08-10 00:00:59').format('YYY-MM-DD HH:mm:ss')}`,
        }">
        <template v-slot:taskTopText="{ task }">
          {{
            `${task.taskName} ${moment(task.startDate).format(
              "YYY-MM-DD HH:mm:ss"
            )}-${moment(task.endDate).format("YYY-MM-DD HH:mm:ss")}·持续${task.duration
            }天${task.readOnly ? "(已禁用)" : ""}`
          }}
        </template>
      </gannt-self>
    </div>
    <!-- <div class="selectStage"></div> -->
  </div>
</template>

<script>
import ganntSelf from "./gannt-self.vue";
import moment from "moment";
export default {
  props: {
    dataList: {
      type: Array,
      default: [],
    },
  },
  filters: {},
  components: {
    ganntSelf,
  },
  data() {
    return {
      imgList: [
        // {
        //   name: "",
        //   img: require("../../../../public/img/toolbar/热点图层.png"),
        // },
        // {
        //   name: "",
        //   img: require("../../../../public/img/toolbar/热点图层.png"),
        // },
        // {
        //   name: "",
        //   img: require("../../../../public/img/toolbar/热点图层.png"),
        // },
        // {
        //   name: "",
        //   img: require("../../../../public/img/toolbar/热点图层.png"),
        // },
        // {
        //   name: "",
        //   img: require("../../../../public/img/toolbar/热点图层.png"),
        // },
        // {
        //   name: "",
        //   img: require("../../../../public/img/toolbar/热点图层.png"),
        // },
        // {
        //   name: "",
        //   img: require("../../../../public/img/toolbar/热点图层.png"),
        // },
      ],
      labelIndex: 0,
      cycle: "day",
    };
  },
  methods: {
    labelClick(index) {
      this.labelIndex = index;
      // Bus.$emit('gattViewTableScroll', { scrolled, uuid: this.uuId })
    },
    getData() {
      this.$confirm({
        message: this.$refs.gannt.getData(),
        type: "info",
      });
    },
    popSure() {
      if (!this.form.taskName || !this.form.startDate || !this.form.endDate) {
        this.$message({
          message: `请完成必填值`,
          type: "warning",
        });
        return;
      }
      if (this.isAdd) {
        this.taskList.push({
          taskName: this.form.taskName,
          startDate: moment(this.form.startDate).format("YYYY-MM-DD"),
          endDate: moment(this.form.endDate).format("YYYY-MM-DD"),
          isRangeLimit: true,
          contextmenu: [
            {
              title: "编辑",
              handle: (task) => {
                this.form = {
                  taskName: task.taskName,
                  startDate: new Date(task.startDate),
                  endDate: new Date(task.endDate),
                  taskId: task.taskId,
                };
                this.isAdd = 0;
                this.dialogFormVisible = true;
              },
            },
            {
              title: "删除",
              handle: (task) => {
                this.$confirm("是否删除该任务?", "提示", {
                  confirmButtonText: "确定",
                  cancelButtonText: "取消",
                  type: "warning",
                })
                  .then(() => {
                    let index = this.taskList.findIndex((i) => {
                      return i.taskId === task.taskId;
                    });
                    this.taskList.splice(index, 1);
                    this.$message({
                      type: "success",
                      message: "删除成功!",
                    });
                  })
                  .catch(() => { });
              },
            },
            {
              title: "禁用",
              handle: function (task, curContextmenu) {
                task.readOnly = !task.readOnly;
                if (task.readOnly) {
                  curContextmenu.title = "启用";
                } else {
                  curContextmenu.title = "禁用";
                }
              },
            },
          ],
        });
      } else {
        let arr = [...this.taskList];
        const index = arr.findIndex((i) => {
          return i.taskId === this.form.taskId;
        });
        arr[index].startDate = moment(this.form.startDate).format("YYYY-MM-DD");
        arr[index].endDate = moment(this.form.endDate).format("YYYY-MM-DD");
        arr[index].taskName = this.form.taskName;
        this.taskList = arr;
        console.log("index", index);
      }
      this.dialogFormVisible = false;
    },
    moment(v) {
      return moment(v);
    },
    openPop() {
      this.form = {
        taskName: "",
        startDate: "",
        endDate: "",
      };
      this.isAdd = 1;
      this.dialogFormVisible = true;
    },
    handleCommand(command) {
      this.cycle = command;
    },
    beforeChange(task) {
      task.minStartTime = "2021-8-25";
      task.minStartTime = "2021-8-25";
    },
    minLimitExceeded(task) {
      this.$message({
        message: `${task.taskName}开始时间不能小于${task.minStartTime ? task.minStartTime : "2021-08-10"
          }`,
        type: "warning",
      });
    },
    maxLimitExceeded(task) {
      this.$message({
        message: `${task.taskName}结束时间不能大于${task.maxEndTime ? task.maxEndTime : "2021-09-02"
          }`,
        type: "warning",
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.table {
  width: 100%;
  height: 100%;
  overflow: auto;
  display: flex;
  position: relative;

  .left {
    width: 240px;
    background: #fff;

    .unify {
      height: 30px;
      width: 100%;
      border-top: 1px solid #000;
      padding: 0 20px;
      line-height: 30px;
    }

    .body {
      padding: 0;

      .body-label {
        span {
          padding-left: 20px;
        }
      }
    }

    .survRod {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #b9cddf;

      img {
        width: 20px;
        height: 20px;
        cursor: pointer;
      }
    }
  }

  .right {
    width: calc(100% - 240px);
    // background: #fff;
  }

  .selectStage {
    position: absolute;
    z-index: 2;
    background: rgba(232, 232, 228, 0.5);
    height: 100%;
    width: 110px;
    left: 400px;
  }
}
</style>