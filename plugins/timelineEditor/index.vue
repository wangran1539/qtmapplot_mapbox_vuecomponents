<template>
  <div class="qtTimelineWrapper" :style="{
    width: width,
    height: height,
    left: left,
    right: right,
    top: top,
    bottom: bottom,
  }">
    <div class="left">
      <div class="left-stage unify">
        <el-select v-model="stage" placeholder="请选择">
          <el-option v-for="item in stageOptions" :key="item.value" :label="item.label" :value="item.value">
          </el-option>
        </el-select>
      </div>
      <div class="left-sort unify">
        <span>排序</span>
        <el-select v-model="stage" placeholder="请选择">
          <el-option v-for="item in stageOptions" :key="item.value" :label="item.label" :value="item.value">
          </el-option>
        </el-select>
      </div>
      <div class="left-screen unify">
        <span>排序</span>
        <el-select v-model="stage" placeholder="请选择">
          <el-option v-for="item in stageOptions" :key="item.value" :label="item.label" :value="item.value">
          </el-option>
        </el-select>
        <el-select v-model="stage" placeholder="请选择">
          <el-option v-for="item in stageOptions" :key="item.value" :label="item.label" :value="item.value">
          </el-option>
        </el-select>
        <el-select v-model="stage" placeholder="请选择">
          <el-option v-for="item in stageOptions" :key="item.value" :label="item.label" :value="item.value">
          </el-option>
        </el-select>
      </div>
    </div>
    <div class="right">
      <timeline-table :dataList="dataList"></timeline-table>
    </div>
  </div>
</template>

<script>
import TimelineTable from "./components/timelineTable.vue";
export default {
  name: 'timeLineEditor',
  components: {
    TimelineTable,
  },
  props: {
    width: {
      type: String,
      default: "100%",
    },
    height: {
      type: String,
      default: "400px",
    },
    left: {
      type: String,
      default: "",
    },
    right: {
      type: String,
      default: "",
    },
    top: {
      type: String,
      default: "",
    },
    bottom: {
      type: String,
      default: "0",
    },
    dataList: {
      type: Array,
      default: () => {
        return [
          {
            taskName: "测试任务一",
            startDate: "2021-08-10 00:00:00",
            endDate: "2021-08-10 00:00:58",
            readOnly: false,
            isRangeLimit: false,
          },
          {
            taskName: "测试任务一",
            startDate: "2021-08-10 00:00:10",
            endDate: "2021-08-10 00:00:40",
            readOnly: false,
            isRangeLimit: false,
          }
        ]
      },
    },
  },
  data() {
    return {
      stageOptions: [
        {
          label: "阶段",
          value: "0",
        },
        {
          label: "声音",
          value: "1",
        },
      ],
      //0 阶段 1声音
      stage: "0",
    };
  },
  mounted() { 
  },
  methods: {

  },
};
</script>

<style lang="scss" scoped>
.qtTimelineWrapper {
  width: 100%;
  height: 100%;
  position: absolute;
  background-color: #f3f3f3;
  width: 100%;
  height: 100px;
  padding: 20px;
  display: flex;

  &::after {
    background: linear-gradient(0deg, rgba(0, 0, 0, 0.4), transparent);
    top: -10px;
    right: 0px;
    height: 10px;
    width: 100%;
    position: absolute;
    content: "";
  }

  .left {
    width: 120px;
    height: 100%;

    .unify {
      padding: 0px 20px;

      ::v-deep .el-input__inner {
        height: 30px;
        line-height: 30px;
      }

      ::v-deep .el-input__icon {
        line-height: 30px;
      }

      .el-select {
        margin-top: 5px;
      }
    }

    .left-stage {}
  }

  .right {
    width: calc(100% - 120px);
    height: 100%;
  }
}
</style>