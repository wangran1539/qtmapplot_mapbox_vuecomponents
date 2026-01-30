<template>
  <div class="gannt-self-contain forbiddenTextCopy" ref="ganntSelfContain">
    <!-- header -->
    <!-- 粒度为天 -->
    <div class="gannt-self-contain-row forbiddenTextCopy" ref="ganntSelfContainRow" v-if="cycle === 'day'">
      <canvas id="time_line" :width="width" height="30"></canvas>
      <canvas id="time_line_layer" :width="width" height="30"></canvas>
    </div>
    <!-- 任务面板 -->
    <div class="gannt-self-contain-tasks" ref="tasks">
      <div v-for="(task, taskIndex) in taskLocalList" :key="task.taskId">
        <div class="gannt-self-contain-tasks-row" :style="{ 'z-index': taskIndex }">
          <div class="gannt-self-contain-tasks-row-task forbiddenTextCopy" :style="{
            width: task.duration * cellInfo.width + 'px',
            left: task.startDuration * cellInfo.width + 'px',
            cycle,
          }" @mousedown.stop.self="taskSelftMouseDown($event, task)">
            <!-- 顶部文本    -->
            <div class="gannt-self-contain-tasks-row-task-top ellipsis" :class="{
              'gannt-self-contain-tasks-row-task-top-isReadOnly':
                task.readOnly,
            }">
              <slot name="taskTopText" :task="task"></slot>
            </div>
            <!-- 左侧样式 -->
            <div class="gannt-self-contain-tasks-row-task-left" @mousedown.stop="taskMousedown($event, task, 'left')">
            </div>
            <!-- 右侧样式 -->
            <div class="gannt-self-contain-tasks-row-task-right" @mousedown.stop="taskMousedown($event, task, 'right')">
            </div>
          </div>
          <div style="display: flex" v-if="cycle === 'day'">
            <div class="gannt-self-contain-tasks-row-cellSize day" v-for="(item, index) in dateRange" :key="index" :style="{
              width: cellInfo.width + 'px',
              'min-width': dayWidth + 'px',
            }"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- body底 -->
    <div v-if="cycle === 'day'">
      <div class="gannt-self-contain-row" v-for="(task, taskIndex) in taskLocalList" :key="taskIndex">
        <div class="gannt-self-contain-row-cell day importHeiht" v-for="(item, index) in dateRange" :key="index"
          :style="{ 'min-width': dayWidth + 'px' }"></div>
      </div>
    </div>
  </div>
</template>

<script>
import utils from "./utils/utils";
import moment from "moment";
import { extendMoment } from "moment-range";
moment.suppressDeprecationWarnings = true;
extendMoment(moment);
let num = 0;
const {
  calculateIntervalDate,
  calculateDetailDate,
  calculateDetailMonth,
  calculateDetailYear,
} = utils;
const addNum = function () {
  return (num += 1);
};

export default {
  name: "ganntSelf",
  props: {
    /*
    所包含的任务属性
    taskName 任务名
    startDate 开始时间
    endDate 结束时间
    */
    taskList: {
      type: Array,
      default: () => [],
    },
    cycle: {
      type: String,
      default: () => "day",
    },
    readOnly: {
      type: Boolean,
      default: () => false,
    },
    dayWidth: {
      type: Number,
      default: () => 70,
    },
    monthWidth: {
      type: Number,
      default: () => 3,
    },
    yearWidth: {
      type: Number,
      default: () => 1.5,
    },
    // 限制框
    limitRange: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  data() {
    return {
      limitBox: {},
      curTask: {},
      startDate: {},
      endDate: {},
      curTarget: {
        clientX: "",
        clientY: "",
      },
      dateRange: [],
      cellInfo: {
        bottom: "",
        height: "",
        left: "",
        right: "",
        top: "",
        width: "",
        x: "",
        y: "",
      },
      direction: "",
      taskLocalList: [],
      curMouse: {
        clientX: "",
        clientY: "",
      },
    };
  },
  destroyed() {
    this.remove();
  },
  beforeDestroy() {
    this.$refs.ganntSelfContain.removeEventListener(
      "mousedown",
      this.windowmMousedown
    );
  },
  methods: {
    handleLimitBox() {
      if (!this.limitRange) {
        return;
      }

      if (this.limitRange.startDate && this.limitRange.endDate) {
        let startDate = this.limitRange.startDate;
        let endDate = this.limitRange.endDate;
        startDate = moment(startDate).format("YYYY-MM-DD HH:mm:ss");
        endDate = moment(endDate).format("YYYY-MM-DD HH:mm:ss");

        this.limitBox.duration =
          calculateIntervalDate.bind(this)(startDate, endDate) + 1;
        // 距离左侧单位格
        this.limitBox.startDuration = calculateIntervalDate.bind(this)(
          this.startDate,
          startDate
        );
        this.limitBox.startDate = startDate;
        this.limitBox.startText = this.limitRange.startText;
        this.limitBox.endDate = endDate;
        this.limitBox.endText = this.limitRange.endText;
      }
    },
    flushData() {
      this.taskMouseup();
    },
    openMenu(e, task) {
      task.openMenu = true;

      this.curTask = task;
      this.curMouse = {
        clientX: e.clientX,
        clientY: e.clientY,
      };
    },
    getStyle() {
      if (!this.$refs.tasks) {
        return {};
      }
      const width = this.$refs.tasks.getBoundingClientRect().width;
      const height = this.$refs.tasks.getBoundingClientRect().height;
      return {
        width: width + "px",
        height: height + 500 + "px",
      };
    },
    getDay(v) {
      if (v.endsWith("01-01")) {
        return v.substr(0, 4) + "年";
      } else if (v.endsWith("-01")) {
        return v.substr(5, 2) + "月";
      } else {
        return v.substr(8);
      }
    },
    // 获取最新数据
    getData() {
      return [...this.taskLocalList];
    },
    scroll() {
      this.taskLocalList = this.taskLocalList.map((i) => {
        i.openMenu = false;
        return i;
      });
    },
    // 全局设置监听滑动
    setScroll() {
      window.addEventListener("mousewheel", this.scroll);
    },
    // 全局设置监听鼠标移动
    setMousemove() {
      window.addEventListener("mousemove", this.taskMousemove);
    },
    // 全局设置监听鼠标抬起
    setMouseup() {
      window.addEventListener("mouseup", this.taskMouseup);
    },
    // 全局设置监听onsize
    setOnsize() {
      window.addEventListener("resize", this.taskOnsize);
    },
    // 全局设置监听mousedown
    setMouseDown() {
      this.$refs.ganntSelfContain.addEventListener(
        "mousedown",
        this.windowmMousedown
      );
    },
    taskOnsize() {
      this.getCellWidth();
    },
    remove() {
      window.removeEventListener("mousemove", this.taskMousemove);
      window.removeEventListener("mouseup", this.taskMouseup);
      window.removeEventListener("resize", this.taskOnsize);
      window.removeEventListener("scroll", this.scroll);
    },
    windowmMousedown() {
      const cw = this.$refs.ganntSelfContain.clientWidth;
      const ch = this.$refs.ganntSelfContain.clientHight;
      const sw = this.$refs.ganntSelfContain.scrollWidth;
      const sh = this.$refs.ganntSelfContain.scrollHeight;
      if (sw > cw || sh > ch) {
        this.canSlide = true;
      }
    },
    /*
      增加task属性:
      isResize,
      target,
      initX,
      initWidth,
      left
    */
    taskMousedown(e, task, direction) {
      if (e.button !== 0) {
        return;
      }
      // 记录当前鼠标的落点,mousemove时会实时改变
      this.curTarget.clientX = e.clientX;
      this.curTarget.clientY = e.clientY;

      // 开启拉伸
      task.isResize = true;
      task.target = e.target.parentNode;
      // 记录初始状态的落点注册在task上，mouseup时会改变
      task.initX = e.clientX;
      // 记录该任务的初始宽度，mouseup时会改变
      task.initWidth = parseFloat(
        e.target.parentNode.style.width.replace(
          e.target.parentNode.style.width.substr(-2),
          ""
        )
      );
      // 记录该任务的当前宽度，mouseup时会改变
      task.curWidth = parseFloat(
        e.target.parentNode.style.width.replace(
          e.target.parentNode.style.width.substr(-2),
          ""
        )
      );
      // 记录该任务的初始left
      task.left = parseFloat(
        e.target.parentNode.style.left.replace(
          e.target.parentNode.style.left.substr(-2),
          ""
        )
      );
      // task.initWidth = this.removeRemainder(task.initWidth);
      // task.left = this.removeRemainder(task.left);

      this.direction = direction;
    },
    // 移动效果在mousemove时改变
    taskMousemove(e) {
      if (this.canSlide) {
        this.$refs.ganntSelfContain.scrollLeft -= e.movementX;
        this.$refs.ganntSelfContain.scrollTop -= e.movementY;
      }
      if (this.taskLocalList && this.taskLocalList.length > 0) {
        const task = this.taskLocalList.find((r) => {
          return r.isResize || r.isDrag;
        });

        if (!task || !task.target) {
          return;
        }
        const dom = task.target;
        const domWidth = parseFloat(
          dom.style.width.replace(dom.style.width.substr(-2), "")
        );
        // 实时获取cell宽度
        this.getCellWidth();
        const cellWidth = this.cellInfo.width;

        if (task.isResize) {
          let offsetX = e.clientX - this.curTarget.clientX;

          if (this.direction === "left") {
            // 确定与上一次的偏移量
            if (domWidth <= cellWidth && offsetX > 0) {
              return;
            }

            if (domWidth - cellWidth < offsetX) {
              // 宽度已经不够移动
              offsetX = domWidth - cellWidth;
            }

            // 改变left与width，也可以修改task的属性进行数据驱动
            dom.style.width = domWidth - offsetX + "px";
            dom.style.left =
              parseFloat(
                dom.style.left.replace(dom.style.left.substr(-2), "")
              ) +
              offsetX +
              "px";
          } else if (this.direction === "right") {
            // 拉伸不小于cell的宽度
            if (domWidth + offsetX < cellWidth) {
              dom.style.width = cellWidth + "px";
              return;
            }
            // 当移动的距离小于cell宽度一半舍去，否则超过
            dom.style.width = domWidth + offsetX + "px";
          }

          // 记录当前鼠标的落点
          this.curTarget.clientX = e.clientX;
          this.curTarget.clientY = e.clientY;
        } else if (task.isDrag) {
          let offsetX = e.movementX;
          dom.style.left =
            parseFloat(dom.style.left.replace(dom.style.left.substr(-2), "")) +
            offsetX +
            "px";
        }
      }
    },
    taskMouseup(e) {
      // 关闭滑动
      this.canSlide = false;
      if (this.taskLocalList && this.taskLocalList.length > 0) {
        // 清空所有菜单
        this.taskLocalList = this.taskLocalList.map((i) => {
          i.openMenu = false;
          return i;
        });
        let i;
        let task = this.taskLocalList.find((r, index) => {
          if (r.isResize || r.isDrag) {
            i = index;
          }
          return r.isResize || r.isDrag;
        });

        if (!task || !task.target) {
          return;
        }

        // 实时获取cell宽度
        this.getCellWidth();
        const cellWidth = this.cellInfo.width;

        const dom = task.target;

        // 初始化x
        const initX = task.initX;
        // 鼠标已经移动的距离
        let diff = e.clientX - initX;
        // 初始化宽度
        let initWidth = task.initWidth;
        // 分为左右拉伸
        if (this.direction === "left" && task.isResize) {
          let multiple;
          multiple = parseInt(diff / cellWidth);

          // 不越界才可改变width于left
          if (Math.abs(diff % cellWidth) < cellWidth / 2) {
            // 增加最大倍数限制，不能无限往右滑动-基础限制
            if (Math.abs(diff) > initWidth - cellWidth && diff > 0) {
              multiple = task.initWidth / cellWidth - 1;
            }

            // 变回原来状态
            // dom.style.width = task.initWidth - cellWidth * multiple + "px";
            // dom.style.left = task.left + cellWidth * multiple + "px";
            task.startDate = moment(task.startDate)
              .add(multiple, "seconds")
              .format("YYYY-MM-DD HH:mm:ss");
          } else {
            if (diff > 0) {
              // 增加最大倍数限制，不能无限往右滑动-基础限制
              if (Math.abs(diff) > initWidth - cellWidth) {
                multiple = task.initWidth / cellWidth - 2;
              }
              // dom.style.width =
              //   task.initWidth - cellWidth - cellWidth * multiple + "px";
              // dom.style.left =
              //   task.left + cellWidth + cellWidth * multiple + "px";
              task.startDate = moment(task.startDate)
                .add(multiple + 1, "seconds")
                .format("YYYY-MM-DD HH:mm:ss");
            } else {
              // dom.style.width =
              //   task.initWidth + cellWidth - cellWidth * multiple + "px";
              // dom.style.left =
              //   task.left - cellWidth + cellWidth * multiple + "px";
              task.startDate = moment(task.startDate)
                .add(multiple - 1, "seconds")
                .format("YYYY-MM-DD HH:mm:ss");
            }
          }
          // 修改任务最大或最小值的钩子函数
          this.$emit("before-change", { ...task });
          // 适配任务配置minStartTime
          if (task.minStartTime) {
            if (
              moment(task.startDate).isBefore(task.minStartTime) &&
              moment(task.minStartTime).isSameOrBefore(task.endDate)
            ) {
              task.startDate = task.minStartTime;
              // 超过最小限制的钩子函数
              this.$emit("min-limit-exceeded", task);
            }
          }
          // 适配范围限制
          if (task.isRangeLimit && this.limitBox.startDate) {
            if (
              moment(task.startDate).isBefore(this.limitBox.startDate) &&
              moment(this.limitBox.startDate).isSameOrBefore(task.endDate)
            ) {
              task.startDate = this.limitBox.startDate;
              // 超过最小限制的钩子函数
              this.$emit("min-limit-exceeded", task);
            }
          }
        } else if (this.direction === "right" && task.isResize) {
          let multiple;
          multiple = parseInt(diff / cellWidth);
          // 增加最大倍数限制，不能无限往左滑动-基础限制
          if (Math.abs(diff) > initWidth - cellWidth && diff < 0) {
            multiple = -(task.initWidth / cellWidth - 1);
          }
          if (Math.abs(diff % cellWidth) < cellWidth / 2) {
            // 变回原来状态
            // dom.style.width = task.initWidth + cellWidth * multiple + "px";
            task.endDate = moment(task.endDate)
              .add(multiple, "seconds")
              .format("YYYY-MM-DD HH:mm:ss");
          } else {
            if (diff > 0) {
              // dom.style.width =
              //   task.initWidth + cellWidth + cellWidth * multiple + "px";
              task.endDate = moment(task.endDate)
                .add(multiple + 1, "seconds")
                .format("YYYY-MM-DD HH:mm:ss");
            } else {
              // 增加最大倍数限制，不能无限往左滑动-基础限制
              if (Math.abs(diff) > initWidth - cellWidth) {
                multiple = -(task.initWidth / cellWidth - 2);
              }
              // dom.style.width =
              //   task.initWidth - cellWidth + cellWidth * multiple + "px";
              task.endDate = moment(task.endDate)
                .add(multiple - 1, "seconds")
                .format("YYYY-MM-DD HH:mm:ss");
            }
          }
          // 修改任务最大或最小值的钩子函数
          this.$emit("before-change", { ...task });

          if (task.maxEndTime) {
            if (
              moment(task.endDate).isAfter(task.maxEndTime) &&
              moment(task.maxEndTime).isSameOrAfter(task.startDate)
            ) {
              task.endDate = task.maxEndTime;
              // 超过最大限制的钩子函数
              this.$emit("max-limit-exceeded", task);
            }
          }
          // 适配范围限制
          if (task.isRangeLimit && this.limitBox.endDate) {
            if (
              moment(task.endDate).isAfter(this.limitBox.endDate) &&
              moment(this.limitBox.endDate).isSameOrAfter(task.startDate)
            ) {
              task.endDate = this.limitBox.endDate;
              // 超过最小限制的钩子函数
              this.$emit("max-limit-exceeded", task);
            }
          }
        }
        // 为拖动
        if (task.isDrag) {
          // 根据移动距离修改开始与结束日期
          let multiple;
          multiple = parseInt(diff / cellWidth);

          if (Math.abs(diff % cellWidth) < cellWidth / 2) {
            task.startDate = moment(task.startDate)
              .add(multiple, "seconds")
              .format("YYYY-MM-DD HH:mm:ss");
            task.endDate = moment(task.endDate)
              .add(multiple, "seconds")
              .format("YYYY-MM-DD HH:mm:ss");
          } else {
            task.startDate = moment(task.startDate)
              .add(diff > 0 ? multiple + 1 : multiple - 1, "seconds")
              .format("YYYY-MM-DD HH:mm:ss");
            task.endDate = moment(task.endDate)
              .add(diff > 0 ? multiple + 1 : multiple - 1, "seconds")
              .format("YYYY-MM-DD HH:mm:ss");
          }
          this.$emit("before-change", { ...task });

          // 只处理minStartTime或minStartTime存在或两个都存在时必须范围大于原本任务的宽度
          // 不处理不规范的最大或最小限制
          if (
            task.minStartTime &&
            task.maxEndTime &&
            calculateIntervalDate.bind(this)(
              task.minStartTime,
              task.maxEndTime
            ) +
            1 >=
            task.duration
          ) {
            if (moment(task.startDate).isBefore(task.minStartTime)) {
              task.startDate = task.minStartTime;
              task.endDate =
                task.maxEndTime &&
                  moment(task.maxEndTime).isSameOrBefore(task.startDate)
                  ? task.maxEndTime
                  : moment(task.startDate)
                    .add(task.duration - 1, "seconds")
                    .format("YYYY-MM-DD HH:mm:ss");
              // 超过最小限制的钩子函数
              this.$emit("min-limit-exceeded", task);
            }
            if (moment(task.endDate).isAfter(task.maxEndTime)) {
              task.endDate = task.maxEndTime;
              task.startDate =
                task.minStartTime &&
                  moment(task.minStartTime).isSameOrAfter(task.endDate)
                  ? task.minStartTime
                  : moment(task.endDate)
                    .subtract(task.duration - 1, "seconds")
                    .format("YYYY-MM-DD HH:mm:ss");
              // 超过最大限制的钩子函数
              this.$emit("max-limit-exceeded", task);
            }
          }
          if (task.minStartTime && !task.maxEndTime) {
            if (moment(task.startDate).isBefore(task.minStartTime)) {
              task.startDate = task.minStartTime;
              task.endDate =
                task.maxEndTime &&
                  moment(task.maxEndTime).isSameOrBefore(task.startDate)
                  ? task.maxEndTime
                  : moment(task.startDate)
                    .add(task.duration - 1, "seconds")
                    .format("YYYY-MM-DD HH:mm:ss");
              // 超过最小限制的钩子函数
              this.$emit("min-limit-exceeded", task);
            }
          } else if (task.maxEndTime && !task.minStartTime) {
            if (moment(task.endDate).isAfter(task.maxEndTime)) {
              task.endDate = task.maxEndTime;
              task.startDate =
                task.minStartTime &&
                  moment(task.minStartTime).isSameOrAfter(task.endDate)
                  ? task.minStartTime
                  : moment(task.endDate)
                    .subtract(task.duration - 1, "seconds")
                    .format("YYYY-MM-DD HH:mm:ss");
              // 超过最大限制的钩子函数
              this.$emit("max-limit-exceeded", task);
            }
          }
          // 给定范围时限定最多最小值

          if (task.isRangeLimit && this.limitBox.startDate) {
            if (moment(task.startDate).isBefore(this.limitBox.startDate)) {
              task.startDate = this.limitBox.startDate;
              task.endDate =
                this.limitBox.endDate &&
                  moment(this.limitBox.endDate).isSameOrBefore(task.endDate)
                  ? this.limitBox.endDate
                  : moment(task.startDate)
                    .add(task.duration - 1, "seconds")
                    .format("YYYY-MM-DD HH:mm:ss");

              // 超过最小限制的钩子函数
              this.$emit("min-limit-exceeded", task);
            }
          }
          if (task.isRangeLimit && this.limitBox.endDate) {
            if (moment(task.endDate).isAfter(this.limitBox.endDate)) {
              task.endDate = this.limitBox.endDate;
              task.startDate =
                this.limitBox.startDate &&
                  moment(this.limitBox.startDate).isSameOrAfter(task.startDate)
                  ? this.limitBox.startDate
                  : moment(task.endDate)
                    .subtract(task.duration - 1, "seconds")
                    .format("YYYY-MM-DD HH:mm:ss");
              // 超过最大限制的钩子函数
              this.$emit("max-limit-exceeded", task);
            }
          }
        }
        // 更新initx
        task.initX = e.clientX;
        // 清空命中的task
        this.taskLocalList[i].isResize = false;
        // 是否达到右侧边界
        let isContainRight = false;
        if (moment(task.endDate).isSameOrAfter(this.endDate)) {
          isContainRight = true;
        }
        // task变更后处理
        this.init();
        this.$nextTick(() => {
          this.getCellWidth();

          this.taskLocalList = this.handleTaskList(this.taskLocalList);
          task = this.taskLocalList[i];
          dom.style.left = task.startDuration * this.cellInfo.width + "px";
          dom.style.width = task.duration * this.cellInfo.width + "px";
          // 更新当前宽度
          task.curWidth = parseFloat(
            dom.style.width.replace(dom.style.width.substr(-2), "")
          );
          task.left = parseFloat(
            dom.style.left.replace(dom.style.left.substr(-2), "")
          );
          if (isContainRight) {
            let con = document.getElementsByClassName("gannt-self-contain")[0];
            con.scrollLeft = con.scrollLeft + 2 * this.cellInfo.width;
          }
        });
      }
    },
    // 拖动按下
    taskSelftMouseDown(e, task) {
      if (e.button !== 0) {
        return;
      }
      // 开启拖动
      task.isDrag = true;
      task.initX = e.clientX;
      task.target = e.target;
      task.left = parseFloat(
        e.target.parentNode.style.left.replace(
          e.target.parentNode.style.left.substr(-2),
          ""
        )
      );
    },
    // 获取cell宽度
    getCellWidth() {
      const dom = document.getElementsByClassName(
        "gannt-self-contain-row-cell"
      )[0];
      if (dom) {
        this.cellInfo = dom.getBoundingClientRect();
        // this.carveTimeScale(this.cellInfo.width, new Date(this.startDate).getTime())
      }
    },
    drawLine(beginX, beginY, endX, endY, color, width) {
      let canvasId = document.getElementById("time_line");
      let ctx = canvasId.getContext("2d");
      ctx.beginPath();
      ctx.moveTo(beginX, beginY);
      ctx.lineTo(endX, endY);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    },
    // 计算时间偏移并画线，时间刻度线，半时短线，小时长线,2像素代表1秒钟
    carveTimeScale(width, currentTime) {
      let canvasId = document.getElementById("time_line");
      let ctx = canvasId.getContext("2d");
      ctx.clearRect(0, 0, width, 50);
      ctx.font = "12px Arial";
      // 将当前时间减去到时间轴中部所需秒,得到时间轴起点秒数
      let remainder = parseInt(currentTime) - parseInt((width / 2) * 2);
      for (var i = 0; i < width * 2; i++) {
        // 分；
        if ((remainder + i) % 60 == 0) {
          this.drawLine(i / 2, 0, i / 2, 5, "#000", 1);
        }
        // 刻；
        if ((remainder + i) % (60 * 15) == 0) {
          this.drawLine(i / 2, 0, i / 2, 10, "#000", 1);
          let d = this.getTime(remainder + i);
          ctx.fillStyle = "#000";
          ctx.fillText(`${d[3]}:${d[4]}:${d[5]}`, i / 2, 25);
        }
      }
    },
    // 获取时间
    getTime(timeStamp) {
      let date = new Date(timeStamp * 1000);
      let year = date.getFullYear();
      let month =
        date.getMonth() + 1 < 10
          ? "0" + (date.getMonth() + 1)
          : date.getMonth() + 1;
      let currentDate = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
      let hour = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
      let minute =
        date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
      let second =
        date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
      return [year, month, currentDate, hour, minute, second];
    },
    // 得到具体天数
    getDateNum(date1, date2) {
      return calculateDetailDate.bind(this)(date1, date2);
    },
    // 扩容时间轴，开始减一天，结束加两天，调之前必须实时计算
    resizeDateRange() {
      this.startDate = moment(this.startDate)
        .subtract(1, "seconds")
        .format("YYYY-MM-DD HH:mm:ss");
      this.endDate = moment(this.endDate).add(2, "seconds").format("YYYY-MM-DD HH:mm:ss");
    },
    // 粒度为月时扩容时间轴,前后减一个月,并取第一天和最后一天
    resizeDateMonthRange() {
      this.startDate = moment(this.startDate)
        .subtract(1, "month")
        .startOf("month")
        .format("YYYY-MM-DD HH:mm:ss");
      this.endDate = moment(this.endDate)
        .add(1, "month")
        .endOf("month")
        .format("YYYY-MM-DD HH:mm:ss");
    },
    // 粒度为年时扩容时间轴
    resizeDateYearRange() {
      this.startDate = moment(this.startDate)
        .subtract(1, "year")
        .startOf("year")
        .format("YYYY-MM-DD HH:mm:ss");
      this.endDate = moment(this.endDate)
        .add(1, "year")
        .endOf("year")
        .format("YYYY-MM-DD HH:mm:ss");
    },
    // 移动表格的位置
    moveTemplate() {
      switch (this.cycle) {
        case "day":
          this.$nextTick(() => {
            this.$refs.ganntSelfContain.scrollLeft = this.cellInfo.width * 0.5;
          });
          break;
        case "month":
          // 移动表格位置
          this.$nextTick(() => {
            this.$refs.ganntSelfContain.scrollLeft = this.cellInfo.width * 20;
          });
          break;
        case "year":
          this.$nextTick(() => {
            this.$refs.ganntSelfContain.scrollLeft = this.cellInfo.width * 200;
          });
          break;
      }
    },
    // 检验开始结束时间
    validDate(startDate, endDate) {
      return (
        moment(startDate).isBefore(endDate) || moment(startDate).isSame(endDate)
      );
    },
    // 验证后替换时间
    isConvertDate() {
      const flag = this.validDate(this.startDate, this.endDate);
      if (!flag) {
        // 替换前后日期
        let d;
        d = this.startDate;
        this.startDate = this.endDate;
        this.endDate = d;
      }
    },
    handleLimitRange() {
      // 限制范围存在则取最大范围
      if (
        this.limitRange.startDate &&
        moment(this.startDate).isAfter(this.limitRange.startDate)
      ) {
        this.startDate = this.limitRange.startDate;
      }
      if (
        this.limitRange.endDate &&
        moment(this.endDate).isBefore(this.limitRange.endDate)
      ) {
        this.endDate = this.limitRange.endDate;
      }
    },
    // 实时计算开始和结束时间
    getStAndEdDate() {
      const startArr = [];
      const endArr = [];
      if (this.taskLocalList && this.taskLocalList.length > 0) {
        this.taskLocalList.forEach((element) => {
          startArr.push(element.startDate);
          endArr.push(element.endDate);
        });
        this.startDate = moment
          .min(
            startArr.map((r) => {
              return moment(r);
            })
          )
          .format("YYYY-MM-DD HH:mm:ss");
        this.endDate = moment.max(
          endArr.map((r) => {
            return moment(r);
          })
        )
          .format("YYYY-MM-DD HH:mm:ss");
      }
      console.log(startArr, endArr);
    },
    // 处理任务列表
    handleTaskList(taskList) {
      if (!taskList) {
        return;
      }

      let tasks = [...taskList];

      tasks.forEach((r) => {
        // minStartTime: r.minStartTime,
        // maxEndTime: r.maxEndTime,
        // taskName: r.taskName,
        // startDate: r.startDate,
        // endDate: r.endDate,
        r.startDate = moment(r.startDate).format("YYYY-MM-DD HH:mm:ss");
        r.endDate = moment(r.endDate).format("YYYY-MM-DD HH:mm:ss");
        r.duration =
          calculateIntervalDate.bind(this)(r.startDate, r.endDate) + 1;
        // 距离左侧单位格
        r.startDuration = calculateIntervalDate.bind(this)(
          this.startDate,
          r.startDate
        );
        r.isResize = false;
        r.isDrag = false;
        r.openMenu = false;
        r.readOnly = r.readOnly || false;
        r.initX = r.initX || "";
        // 记录该任务的初始宽度，mouseup时会改变
        r.initWidth = r.initWidth || "";
        // 记录该任务的初始left
        r.left = r.left || "";
        r.curWidth = r.curWidth || "";
        // 自生成任务id
        r.taskId = r.taskId || addNum();
        // 是否适配范围检测
        r.isRangeLimit = r.isRangeLimit || false;
      });
      // 处理限制框数据
      this.handleLimitBox();
      return tasks;
    },
    init() {
      // 计算并初始化st与ed
      this.getStAndEdDate();

      // 验证与替换
      this.isConvertDate();
      this.handleLimitRange();

      switch (this.cycle) {
        case "day":
          // 扩容,st增加一天ed增加两天
          this.resizeDateRange();
          // 获取范围
          this.dateRange = this.getDateNum(this.startDate, this.endDate);
          break;
        case "month":
          // 扩容月
          this.resizeDateMonthRange();
          this.dateRange = calculateDetailMonth.bind(this)(
            this.startDate,
            this.endDate
          );
          this.dateRange = this.dateRange.map((i) => {
            return {
              curMonth: i,
              detailDay: this.getDateNum(
                moment(i).startOf("month").format("YYYY-MM-DD HH:mm:ss"),
                moment(i).endOf("month").format("YYYY-MM-DD HH:mm:ss")
              ),
            };
          });
          break;
        case "year":
          // 扩容年
          this.resizeDateYearRange();
          this.dateRange = calculateDetailYear.bind(this)(
            this.startDate,
            this.endDate
          );
          this.dateRange = this.dateRange.map((i) => {
            return {
              curYear: i,
              detailDay: this.getDateNum(
                moment(i).startOf("year").format("YYYY-MM-DD HH:mm:ss"),
                moment(i).endOf("year").format("YYYY-MM-DD HH:mm:ss")
              ),
            };
          });
          break;
      }
    },
  },
  created() {
    this.taskLocalList = [...this.taskList];
    // 初始化时间轴面板数据，通过任务的起始时间设置任务基础属性
    this.init();
    // 处理任务列表
    this.taskLocalList = this.handleTaskList(this.taskLocalList);
  },
  mounted() {
    this.getCellWidth();
    this.setMousemove();
    this.setMouseup();
    this.setOnsize();
    this.setMouseDown();
    this.setScroll();
    this.moveTemplate();
  },
  watch: {
    taskList(val) {
      this.taskLocalList = [...val];

      // 初始化时间轴面板数据，通过任务的起始时间设置任务基础属性
      this.init();
      this.$nextTick(() => {
        this.getCellWidth();
        // 处理任务列表
        this.taskLocalList = this.handleTaskList(this.taskLocalList);
      });
    },
    cycle() {
      this.init();
      this.$nextTick(() => {
        this.getCellWidth();
        this.taskLocalList = this.handleTaskList(this.taskLocalList);
        this.moveTemplate();
      });
    },
  },
};
</script>

<style scoped>
/* @import "./gannt-self.scss"; */
@import "./gannt-self.css";
</style>
