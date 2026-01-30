<template>
  <div class="qtGraphEditor_box"  @wheel="handleWheel">
    <div class="qtGraphEditors">
      <div class="slide_block">
        <div
          v-for="(item, index) in portions"
          :key="index"
          :style="{ height: height / portions.length + 'px' }"
          class="slide_block_li"
        >
          <!-- <span
            title="单位/千米"
            v-show="
            (portions.length - 1 - index) % 5 === 0 ||
            (index === 0 &&  portions.length - 1 &lt;
                 5)
          "
            >{{ (item &lt; 1 && (parseFloat(item) != 0 )) ? parseFloat(item / 1000).toFixed(1) : parseFloat(item / 1000)}}</span
          >
          - -->
            <span
            title="单位/千米"
            v-show="
            (portions.length - 1 - index) % 5 === 0 ||
            (index === 0 &&  portions.length <=5)
          "
            >{{ (item &lt; 1 && (parseFloat(item) != 0 )) ? parseFloat(item / 1000).toFixed(1) : parseFloat(item / 1000)}}</span
          >
          -
        </div>
      </div>
      <div
        class="graph_block"
        ref="graph_block"
        :style="{ cursor: mouseStatus }"
      >
        <div class="canvasValue" ref="canvasValue" v-show="canvasValueShow">
            <div class="canvasValueText">高度:</div>
            <qtNumberInput  class="canvasValueInput"  :step = 1 />
        </div>
        <canvas
          ref="canvas"
          id="canvas"
          @mousedown="handleMouseDown"
          @mousemove="handleMouseMoves"
          @contextmenu.prevent="handleRemove"
          @dblclick.self="canvasValueChange"
          @click="handleClick"
          :width="width"
          :height="height"
        >
        </canvas>
      </div>
    </div>
    <div class="check_box" v-show="type === 'line'">
      <qtCheckBox v-model="isAutomaticSmoothing" label="多点自动平滑" />
    </div>
  </div>
</template>

<script>
let ctx;
let lineHeightCurve;
export default {
  name: "qtGraphEditor",
  props: {
    type: {
      type: String,
      default: (() => {
        return ''
      })
    },
    value: {
      type: Array,
      default: (() => {
        return []
      })
    },
    portionsData:{
        type: Array,
        default: (() => {
            return []
        })
    }
  },
  data() {
    return {
      minVal: 0,
      maxVal: 200,
      portionsSize: 0, // 刻度间隔
      portions: [],  //当前刻度值的范围 
      baseVal: 200,
      points: [
        {
          x: 0,
          y: 100,
        },
        {
          x: 0.0043136,
          y: 102.272,
        },
        {
          x: 0.0092288,
          y: 105.056,
        },
        {
          x: 0.014707200000000002,
          y: 108.304,
        },
        {
          x: 0.020710400000000004,
          y: 111.968,
        },
        {
          x: 0.02720000000000001,
          y: 116,
        },
        {
          x: 0.034137600000000004,
          y: 120.352,
        },
        {
          x: 0.04148480000000001,
          y: 124.976,
        },
        {
          x: 0.04920320000000001,
          y: 129.824,
        },
        {
          x: 0.0572544,
          y: 134.848,
        },
        {
          x: 0.06560000000000002,
          y: 140,
        },
        {
          x: 0.0742016,
          y: 145.232,
        },
        {
          x: 0.0830208,
          y: 150.496,
        },
        {
          x: 0.09201920000000002,
          y: 155.744,
        },
        {
          x: 0.10115840000000002,
          y: 160.928,
        },
        {
          x: 0.11040000000000001,
          y: 166,
        },
        {
          x: 0.11970560000000002,
          y: 170.912,
        },
        {
          x: 0.12903680000000003,
          y: 175.616,
        },
        {
          x: 0.1383552,
          y: 180.064,
        },
        {
          x: 0.14762240000000004,
          y: 184.208,
        },
        {
          x: 0.15680000000000005,
          y: 188,
        },
        {
          x: 0.16584960000000004,
          y: 191.392,
        },
        {
          x: 0.17473280000000002,
          y: 194.33599999999998,
        },
        {
          x: 0.18341120000000005,
          y: 196.784,
        },
        {
          x: 0.19184640000000003,
          y: 198.688,
        },
        {
          x: 0.2,
          y: 200,
        },
        {
          x: 0.20792320000000003,
          y: 200.78016,
        },
        {
          x: 0.21570560000000003,
          y: 201.13728,
        },
        {
          x: 0.22336640000000002,
          y: 201.09632,
        },
        {
          x: 0.23092479999999999,
          y: 200.68224,
        },
        {
          x: 0.2384,
          y: 199.92000000000002,
        },
        {
          x: 0.2458112,
          y: 198.83456,
        },
        {
          x: 0.2531776,
          y: 197.45088,
        },
        {
          x: 0.26051840000000004,
          y: 195.79391999999999,
        },
        {
          x: 0.26785280000000006,
          y: 193.88864,
        },
        {
          x: 0.2752,
          y: 191.76000000000002,
        },
        {
          x: 0.28257920000000003,
          y: 189.43296,
        },
        {
          x: 0.29000960000000003,
          y: 186.93248,
        },
        {
          x: 0.29751040000000006,
          y: 184.28352,
        },
        {
          x: 0.30510080000000006,
          y: 181.51104,
        },
        {
          x: 0.3128000000000001,
          y: 178.64,
        },
        {
          x: 0.3206272,
          y: 175.69536,
        },
        {
          x: 0.32860160000000005,
          y: 172.70208000000002,
        },
        {
          x: 0.3367424,
          y: 169.68512,
        },
        {
          x: 0.34506880000000006,
          y: 166.66944,
        },
        {
          x: 0.3536000000000001,
          y: 163.67999999999998,
        },
        {
          x: 0.3623552000000001,
          y: 160.74176,
        },
        {
          x: 0.37135360000000006,
          y: 157.87968,
        },
        {
          x: 0.3806144,
          y: 155.11872,
        },
        {
          x: 0.3901568000000001,
          y: 152.48384,
        },
        {
          x: 0.4,
          y: 150,
        },
        {
          x: 0.41015680000000004,
          y: 147.47648,
        },
        {
          x: 0.42061440000000005,
          y: 144.72384,
        },
        {
          x: 0.43135360000000006,
          y: 141.76896,
        },
        {
          x: 0.44235520000000006,
          y: 138.63871999999998,
        },
        {
          x: 0.45360000000000006,
          y: 135.35999999999999,
        },
        {
          x: 0.46506880000000006,
          y: 131.95968,
        },
        {
          x: 0.4767423999999999,
          y: 128.46464000000003,
        },
        {
          x: 0.4886015999999999,
          y: 124.90176000000002,
        },
        {
          x: 0.5006271999999999,
          y: 121.29792,
        },
        {
          x: 0.5127999999999999,
          y: 117.68,
        },
        {
          x: 0.5251007999999999,
          y: 114.07488000000001,
        },
        {
          x: 0.5375103999999999,
          y: 110.50944000000001,
        },
        {
          x: 0.5500095999999999,
          y: 107.01056,
        },
        {
          x: 0.5625791999999998,
          y: 103.60512,
        },
        {
          x: 0.5751999999999999,
          y: 100.32,
        },
        {
          x: 0.5878527999999998,
          y: 97.18207999999998,
        },
        {
          x: 0.6005183999999999,
          y: 94.21823999999998,
        },
        {
          x: 0.6131775999999999,
          y: 91.45535999999998,
        },
        {
          x: 0.6258111999999997,
          y: 88.92032000000002,
        },
        {
          x: 0.6383999999999996,
          y: 86.64000000000001,
        },
        {
          x: 0.6509247999999996,
          y: 84.64128000000001,
        },
        {
          x: 0.6633663999999997,
          y: 82.95103999999999,
        },
        {
          x: 0.6757055999999997,
          y: 81.59616,
        },
        {
          x: 0.6879231999999997,
          y: 80.60352,
        },
        {
          x: 0.7,
          y: 80,
        },
        {
          x: 0.7122303999999999,
          y: 79.82656,
        },
        {
          x: 0.7248832,
          y: 80.08448,
        },
        {
          x: 0.7379008,
          y: 80.74112,
        },
        {
          x: 0.7512256,
          y: 81.76384,
        },
        {
          x: 0.7648,
          y: 83.12,
        },
        {
          x: 0.7785664000000001,
          y: 84.77696,
        },
        {
          x: 0.7924671999999999,
          y: 86.70208,
        },
        {
          x: 0.8064448,
          y: 88.86272,
        },
        {
          x: 0.8204416,
          y: 91.22623999999999,
        },
        {
          x: 0.8344,
          y: 93.75999999999999,
        },
        {
          x: 0.8482624,
          y: 96.43136,
        },
        {
          x: 0.8619712,
          y: 99.20768,
        },
        {
          x: 0.8754688,
          y: 102.05632,
        },
        {
          x: 0.8886976000000001,
          y: 104.94464,
        },
        {
          x: 0.9016000000000001,
          y: 107.84,
        },
        {
          x: 0.9141184000000001,
          y: 110.70976,
        },
        {
          x: 0.9261952000000001,
          y: 113.52128000000002,
        },
        {
          x: 0.9377728000000002,
          y: 116.24192000000002,
        },
        {
          x: 0.9487936000000001,
          y: 118.83903999999998,
        },
        {
          x: 0.9592,
          y: 121.27999999999997,
        },
        {
          x: 0.9689344000000001,
          y: 123.53216,
        },
        {
          x: 0.9779392000000001,
          y: 125.56288,
        },
        {
          x: 0.9861568000000002,
          y: 127.33952,
        },
        {
          x: 0.9935296000000002,
          y: 128.82944,
        },
      ],
      controlPoints: [
        { x: 0, y: 100 },
        { x: 0.2, y: 200 },
        { x: 0.4, y: 150 },
        { x: 0.7, y: 80 },
        { x: 1, y: 130 },
      ],  //四个控制点的位置
      activePoint: null,
      dragging: false,
      width: 0,
      height: 0,
      scaleSize: 1,
      activeIndex: null,
      isAutomaticSmoothing: false,
      activeaddPoint: null,
      mouseStatus: "default",
      strokeList:[],
      canvasValueShow:false, //高度显示input框
    };
  },
  created() {
    this.portions = [...this.portionsData]
    this.changeData();
  },
  mounted() {
    this.draw();
    this.$nextTick(()=>{
      const observer = new ResizeObserver(entries =>{
        for (const entry of entries) {
          const {width,height} = entry.contentRect;
          if(width && height){
            this.width = width
            this.height = height
            this.$nextTick(()=>{
              this.draw()
            })
          }
        }
      })
      observer.observe(this.$refs.graph_block)
      this.$once("hook:beforeDestroy", ()=>observer.disconnect())
    })    
  },
  methods: {
    changeData() {
      this.controlPoints = [];
      if (this.value && this.value.length) {
        this.value.forEach((item) => {
          this.controlPoints.push({ x: item[0], y: item[1] });
        });
        this.maxVal = Math.max(...this.value.map((item) => item[1]));
        this.baseVal = Math.max(...this.value.map((item) => item[1]));
        this.getScale();
      }
    },
    // 画布鼠标事件
    handleMouseDown(e) {
      let rect = e.target.getBoundingClientRect();
      let x = e.clientX - rect.left;
      let y = e.clientY - rect.top;
      for (let i = 0; i < this.controlPoints.length; i++) {
        let point = this.controlPoints[i];
        // 循环控制点计算当前点击位置是否包含控制点
        let distance = Math.hypot(
          x - point.x * this.width,
          y - (this.height - point.y * this.scaleSize)
        );
        if (distance < 10) {
          // 选中控制点
          this.activePoint = point;
          this.activeIndex = i;
          this.dragging = true;
          this.mouseStatus = "move";
          this.$refs.canvas.addEventListener("mousemove", this.handleMouseMove);
          document.addEventListener("mouseup", this.handleMouseUp);
          break;
        }
      }
    },
    handleMouseMoves(e) {
      let rect = e.target.getBoundingClientRect();
      let x = e.clientX - rect.left;
      let y = e.clientY - rect.top;
      for (let i = 0; i < this.points.length; i++) {
        let point = this.points[i];
        // 循环控制点计算当前点击位置是否包含控制点
        if (point && !this.activePoint && !this.dragging) {
          let distance = Math.hypot(
            x - point.x * this.width,
            y - (this.height - point.y * this.scaleSize)
          );
          if (distance < 5) {
            this.activeaddPoint = point;
            this.mouseStatus = "crosshair";
            break;
          } else {
            this.activeaddPoint = null;
            this.mouseStatus = "default";
          }
        } else {
          this.activeaddPoint = null;
          this.mouseStatus = "default";
        }
      }
      for (let i = 0; i < this.controlPoints.length; i++) {
        let point = this.controlPoints[i];
        let distance = Math.hypot(
          x - point.x * this.width,
          y - (this.height - point.y * this.scaleSize)
        );
        if (distance < 10) {
          this.mouseStatus = "move";
          break;
        }
      }
    },
    handleClick(e) {
      this.canvasValueShow = false
      if (
        this.activeaddPoint &&
        !this.activePoint &&
        !this.dragging
      ) {
        this.value.push([this.activeaddPoint.x, this.activeaddPoint.y]);
        this.value.sort((a, b) => {
          return a[0] - b[0];
        });
        this.$emit("styleChange", this.value);
        this.draw();
      }
    },
    handleRemove(e){
      e.preventDefault();
      let rect = e.target.getBoundingClientRect();
      let x = e.clientX - rect.left;
      let y = e.clientY - rect.top;
      for (let i = 0; i < this.controlPoints.length; i++) {
        let point = this.controlPoints[i];
        // 循环控制点计算当前点击位置是否包含控制点
        let distance = Math.hypot(
          x - point.x * this.width,
          y - (this.height - point.y * this.scaleSize)
        );
        if (distance < 10) {
          // 选中控制点
          this.activePoint = point;
          this.activeIndex = i;
          this.value.splice(this.activeIndex, 1);
          this.$emit("styleChange", this.value);
          this.draw();
          break;
        }
      }
    },
    handleMouseMove(e) {
      this.mouseStatus = "move";
      if (this.activePoint && this.dragging) {
        let rect = e.target.getBoundingClientRect();
        // x轴上控制点需保持顺序
        // 如果当前选中的点的上一个点存在
        if (
          this.controlPoints[this.activeIndex - 1] &&
          this.controlPoints[this.activeIndex - 1].x <
            (e.clientX - rect.left) / this.width
        ) {
          // 如果当前选中的点的下一个点存在
          if (
            this.controlPoints[this.activeIndex + 1] &&
            this.controlPoints[this.activeIndex + 1].x >
              (e.clientX - rect.left) / this.width
          ) {
            this.activePoint.x = (e.clientX - rect.left) / this.width;
            this.value[this.activeIndex][0] = this.activePoint.x;
            // this.$emit("styleChange", this.value);
          }
        }
        // y轴高度随意拖动
        this.activePoint.y =
          (this.height - (e.clientY - rect.top)) / this.scaleSize;
        this.value[this.activeIndex][1] = this.activePoint.y;
        // if (
        //   ((e.clientX - rect.left) / this.width >= 1 ||
        //     (e.clientX - rect.left) / this.width <= 0) &&
        //   (this.activeIndex !== 0 ||
        //     this.activeIndex !== this.controlPoints.length - 1)
        // ) {
        //   //   this.controlPoints.splice(this.activeIndex, 1);
        //   this.value.splice(this.activeIndex, 1);
        //   this.handleMouseUp();
        // }
        // this.$emit("styleChange", this.value);
        this.draw();
      }
    },
    handleMouseUp(e) {
      // 移动结束
      if (this.activePoint && this.dragging) {
        this.activePoint = null;
        this.dragging = false;
        this.activeaddPoint = null;
        this.mouseStatus = "default";
        this.$refs.canvas.removeEventListener("mousemove", this.handleMouseMove);
        document.removeEventListener("mouseup", this.handleMouseUp);
        this.$emit("styleChange", this.value);
      }
    },
    draw() {
      this.controlPoints = [];
      if (this.value && this.value.length) {
        this.value.forEach((item) => {
          this.controlPoints.push({ x: item[0], y: item[1] });
        });
      }
      if (THREE) {
        lineHeightCurve = new THREE.SplineCurve(this.controlPoints);
      }
      // canvas画布与左侧刻度比值
      this.scaleSize = this.height / this.maxVal;

      ctx = this.$refs.canvas.getContext("2d");
      this.$refs.canvas.width = this.width;
      this.$refs.canvas.height = this.height;
      // 转换画布中心点
      ctx.translate(0, this.height);
      ctx.scale(1, -1);
      // 清空画布内容
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

        // 绘制网格
        // ctx.strokeStyle = 'gray';
        // ctx.lineWidth = 0.5;
        // for (let i = 0; i <= this.strokeList.length - 1; i++) {
        //     let point = this.controlPoints[i];
        //     ctx.beginPath();
        //     ctx.moveTo(point.x * this.width, 0);
        //     ctx.lineTo(point.x * this.width, this.height);
        //     ctx.stroke();
        // }

      ctx.beginPath();
      this.points = [];
      //   绘制曲线
      //   for (let index = 0; index < this.points.length; index++) {
      //     let point = this.points[index];
      for (let index = 0; index < 100; index++) {
        if (lineHeightCurve) {
          let point = lineHeightCurve.getPoint(index / 100);
          this.points.push(point);
          if (point) {
            if (index === 0) {
              ctx.moveTo(point.x * this.width, point.y * this.scaleSize);
            } else {
              ctx.lineTo(point.x * this.width, point.y * this.scaleSize);
            }
          }
        }
      }

      ctx.stroke();
      for (let i = 0; i < this.controlPoints.length; i++) {
        let ponit = this.controlPoints[i];
        ctx.beginPath();
        ctx.arc(
          ponit.x * this.width,
          ponit.y * this.scaleSize,
          5,
          0,
          2 * Math.PI
        );
        ctx.fill();
      }
    },
    // 刻度dom鼠标滚轮事件
    handleWheel(event) {
      // 每次放大/缩小当前的刻度值
      if (event.deltaY < 0) {
        this.maxVal += Math.ceil(this.portionsSize);
        this.draw();
      } else if (event.deltaY > 0) {
        if (
          this.maxVal - Math.ceil(this.maxVal * 0.1) >= 1 &&
          this.baseVal < this.maxVal - Math.ceil(this.portionsSize)
        ) {
          this.maxVal -= Math.ceil(this.portionsSize);
          this.draw();
        }
      }
      this.getScale();
    },
    //   计算当前刻度   计算得出每两个数字之间刻度的间隔
    getPortionsSize() {
      for (let index = -1; index < 10; index++) {
        if (this.maxVal <= Math.pow(10, index)) {
          let baseSize = Math.pow(10, index - 2);
          this.portionsSize = baseSize;
          if (this.maxVal >= Math.pow(10, index) / 2) {
            this.portionsSize = baseSize * 2;
          }
          break;
        }
      }
    },
    // 刻度数值计算
    getScale() {
      // 获取刻度值
      this.getPortionsSize();
      this.portions = [];
      let remainder = 0;
      let that = this;
      // 计算所有刻度
      function pushVal() {
        if (parseFloat(that.maxVal) >= remainder) { 
          that.portions = [parseFloat(remainder), ...that.portions];
           //之前的刻度数字数量太多 看起来太密集  *2之后减少了数字的数量
          remainder += that.portionsSize * 2;
          pushVal();
        }
      }
      pushVal();
      // 这一步获取到当前曲线图上的数字有哪些 根据这些数字进行 xy 轴的绘制
      this.portions.forEach((item,index) =>{
        if((this.portions.length - 1 - index) % 5 === 0 ||(index === 0 &&  this.portions.length <=5)){
            let data = (item && (parseFloat(item) != 0 )) ? parseFloat(item).toFixed(1) : parseFloat(item)
            this.strokeList.push(data)
        }
      })
    },
    // 是否展示canvasValueChange
    canvasValueChange(e){
        let rect = e.target.getBoundingClientRect();
        let x = e.clientX - rect.left;
        let y = e.clientY - rect.top;
        for (let i = 0; i < this.controlPoints.length; i++) {
            let point = this.controlPoints[i];
            // 循环控制点计算当前点击位置是否包含控制点
            let distance = Math.hypot(
            x - point.x * this.width,
            y - (this.height - point.y * this.scaleSize)
            );  
            if (distance < 10) {
                this.canvasValueShow = !this.canvasValueShow
            }
        }
    },
  },
};
</script>

<style lang="scss" scoped>
.check_box {
  margin-top: 10px;
}
.qtGraphEditors {
  border: 1px solid #8e8e8e;
  box-sizing: border-box;
  border-radius: 6px;
  background: #fff;
  outline: none;
  padding-left: 8px;
  width: calc(100%);
  height: 250px;
  padding: 10px;
  display: flex;
  flex-direction: row;
  .slide_block {
    width: 40px;
    font-size: 12px;
    margin-right: 10px;
    cursor: pointer;
    user-select: none;
    .slide_block_li {
      display: flex;
      justify-content: flex-end;
      align-items: center;
    }
    .slide_block_li:first-child {
      align-items: flex-start;
    }
    .slide_block_li:last-child {
      align-items: flex-end;
    }
  }
  .graph_block {
    background: #f0f0f0;
    width: calc(100% - 50px);
    position: relative;
    .canvasValue{
        display: flex;
        height: 40px;
        width: 70%;
        align-items: center;
        position: absolute;
        border: 1px solid #666;
        padding: 0 10px;
        left: calc(50% - 35%  - 5px);
        background: #f3f3f3;
        .canvasValueText{
            width: 40%;
        }
        .canvasValueInput{
            display: 1;
            height: 30px;
        }
    }
  }
}
</style>