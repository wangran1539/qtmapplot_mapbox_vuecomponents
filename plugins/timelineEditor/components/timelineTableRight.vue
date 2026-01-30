<template>
  <div style="overflow:auto">
    <timeLine :videoRecords="[]" />
    <gannt-self ref="gannt" @before-change="beforeChange" @min-limit-exceeded="minLimitExceeded"
      @max-limit-exceeded="maxLimitExceeded" :cycle="cycle" :taskList="dataList" :readOnly="false" :limitRange="{
        startDate: '2021-08-08',
        endDate: '2021-09-02',
        startText: `启动 ${moment('2021-08-08').format('MM-DD')}`,
        endText: `结束 ${moment('2021-09-02').format('MM-DD')}`,
      }">
      <template v-slot:taskTopText="{ task }">
        {{
          `${task.taskName} ${moment(task.startDate).format(
            "YYYY.MM.DD"
          )}-${moment(task.endDate).format("YYYY.MM.DD")}·持续${task.duration
          }天${task.readOnly ? "(已禁用)" : ""}`
        }}
      </template>
    </gannt-self>
  </div>
</template>

<script>
import timeLine from "./timeLineHalfSe";
import ganntSelf from './gannt-self.vue'
import moment from "moment";
export default {
  props: {
    dataList: {
      type: Array,
      default: [],
    },
  },
  components: {
    timeLine,
    ganntSelf
  },
  data() {
    return {
      uuId: new Date().getTime() + "",
      headData: {
        title: {
          value: "名称",
          width: 180,
          shrink: true,
          // 是否在鼠标移入浮窗提示框显示该字段
          showToast: true,
          listenClick: true,
          // 控制在表格列表中是否隐藏
          hideHead: false,
        },
      },
      cycle: "day",
    };
  },
  methods: {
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

<style scoped></style>