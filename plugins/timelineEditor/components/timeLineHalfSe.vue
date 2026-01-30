<template>
  <div style="height: 60px">
    <div class="stage-box" style="height: 30px">
      <span class="stage" v-for="(o, index) in [
        { left: 10 },
        { left: 50 },
        { left: 100 },
        { left: 150 },
      ]" :key="index" :style="{ left: o.left + 'px' }">{{ "阶段xxxxx" }}</span>
    </div>
    <canvas id="time_line" :width="width" height="30"></canvas>
    <canvas id="time_line_layer" :width="width" height="30"></canvas>
  </div>
</template>
<script>
export default {
  props: {
    width: {
      //时间轴宽度
      default: 1500,
    },
    currentTime: {
      default: 1637300821,
    },
  },
  mounted() {
    this.carveTimeScale(this.width, this.currentTime)
  },
  methods: {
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
    }
  }
}
</script>
<style scoped>
#time_line {
  background-color: rgb(0, 255, 234, 0);
  position: absolute;
  z-index: 2;
}

#is_have_video {
  background-color: rgba(208, 221, 231, 1);
  position: absolute;

}

#time_line_layer {
  background-color: rgb(208, 221, 231, 1);
  position: absolute;
  border-top: 1px solid #000;
}

#tooltip_div {
  background-color: rgb(50, 121, 115);
  position: absolute;
  font-size: 10px;
  width: 75px;
  text-align: center;
}

.stage {
  position: relative;
  left: 0;
}

.stage-box {
  height: 30px;
  border-top: 1px solid #000;
}
</style>
