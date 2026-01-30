<template>
    <div class="tsbhTimeLine">
        <div class="timeBox">
        <div class="tsbhTimeLineTimeSelect" @click="showTimeRangeDatePicker">
            <i class="el-icon-date"></i>
            <span class="startTime">{{ parseTime(startTime) }}</span>
            <span class="timeRange">-</span>
            <span class="endTime">{{ parseTime(endTime) }}</span>
            <el-date-picker
                class="timeRangeDatePicker"
                ref="timeRangeDatePicker"
                v-model="timeRange"
                type="datetimerange"
                @change="timeRangeChange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
            >
            </el-date-picker>
        </div>
        <tsbhNumberInput
            label="倍速"
            v-if="isSpeed"
            v-model="fakeSpeed"
            :borderColor="`transparent`"
            :labelColor="`#fff`"
            :minNum="1"
            :maxNum="99"
            @change="changeSpeed"
            class="tsbhTimeLineSpeed"
        />
        <div class="tsbhTimeLineButton" v-if="isPause" @click="playBtnClick">
            <div
                class="tsbhTimeLineButtonIcon"
                v-if="isPlay"
                v-html="svgConfig.timeLinePause"
            ></div>
            <div
                class="tsbhTimeLineButtonIcon"
                v-else
                v-html="svgConfig.timeLinePlay"
            ></div>
        </div>
        <div class="tsbhTimeLineContainer">
            <div
                class="tsbhTimeLineLineNowTime"
                :style="`width:${
                    ((nowTime - startTime) / (endTime - startTime)) * 100
                }%;`"
            >
                <div
                    class="tsbhTimeLineLineNowTimeSlider"
                    @mousedown="moveSlider"
                ></div>
                <div
                    class="tsbhTimeLineLineNowTimeEvent"
                    v-show="getNowEvent()"
                >
                    {{ getNowEvent() }}
                </div>
            </div>
            <div
                class="tsbhTimeLineLine"
                ref="tsbhTimeLineLine"
                @click="sliderMousemove"
            >
                <div
                    class="tsbhTimeLineLineItemEvent"
                    v-for="(item, index) in eventList"
                    :key="index"
                    :style="`background:${item.color};left:${
                        ((item.startTime - startTime) / (endTime - startTime)) *
                        100
                    }%;`"
                ></div>
            </div>
            <div class="tsbhTimeLineScale">
                <div
                    class="tsbhTimeLineScaleItem"
                    v-for="(item, index) in timeList"
                    :key="index"
                    :style="`left:calc(${
                        ((item.time - startTime) / (endTime - startTime)) * 100
                    }% - 1px);`"
                >
                    <span class="tsbhTimeLineScaleItemText">{{
                        item.title
                    }}</span>
                </div>
            </div>
        </div>
        <div
            class="tsbhTimeLineCustomBtn"
            v-for="(item, index) in customList"
            :key="index"
            @click="item.callback"
        >
            {{ item.title }}
        </div>
        </div>
    </div>
</template>

<script>
import svgConfig from "./svgConfig";
let timeOutArr = []; //定时器集合
export default {
    name: "tsbhTimeLine",
    props: {
        isAutoPlay: {
            type: Boolean,
            default: () => {
                return false;
            },
        },
        isSpeed: {
            type: Boolean,
            default: () => {
                return true;
            },
        },
        isPause: {
            type: Boolean,
            default: () => {
                return true;
            },
        },
        // 默认起始时间
        defaultStartTime: {
            type: Number,
            require: true,
        },
        // 默认结束时间
        defaultEndTime: {
            type: Number,
            require: true,
        },
        // 默认倍速
        defaultSpeed: {
            type: Number,
            default: () => {
                return 1000;
            },
        },
        //基础倍速
        baseSpeed: {
            type: Number,
            default: () => {
                return 7000;
            },
        },
        timeListLength: {
            type: Number,
            default: () => {
                return 6;
            },
        },
        customList: {
            type: Array,
            default: () => {
                return [];
            },
        },
        eventList: {
            type: Array,
            default: () => {
                return [];
            },
        },
    },
    data() {
        return {
            svgConfig,
            isShow: false, //是否显示
            startTime: 0,
            endTime: 0,
            animateTime: 30000, //动画持续时间
            isLoop: true, //是否循环
            isPlay: false,
            timeList: [],
            timeRange: [],
            eventListCopy: [],
            nowTime: 0,

            beginTime: 0,
            backTime: 0,
            nowRAFTime: 0,
            speed: 1,
            //假倍速因为切换倍速有特殊逻辑所以不能直接绑定
            fakeSpeed: 1,
        };
    },
    created() {
        this.startTime = this.defaultStartTime;
        this.endTime = this.defaultEndTime;
        this.speed = this.defaultSpeed;
        this.fakeSpeed = this.defaultSpeed;
    },
    mounted() {
        this.initTimeStatus();
        this.setTimeList();
        if (this.isAutoPlay) {
            this.isPlay = true;
            this.beginRAF();
        };
    },
    watch: {
        nowTime() {
            this.$emit("change", this.nowTime);
        },
    },
    methods: {
        getNowEvent() {
            const findNowEvent = this.eventList.find(
                (v) => this.nowTime > v.startTime && this.nowTime < v.endTime
            );
            if (findNowEvent) {
                return findNowEvent.title;
            } else {
                return "";
            }
        },
        // 切换倍速
        changeSpeed(num) {
            if (this.isPlay) {
                this.isPlay = false;
                this.speed = num;
                requestAnimationFrame(() => {
                    this.isPlay = true;
                    this.beginRAF();
                });
            } else {
                this.speed = num;
            }
        },
        // 开始播放
        beginRAF() {
            let timeDV; //时间差
            const that = this;
            function rAFItem(itemTime) {
                itemTime = itemTime * that.baseSpeed * that.speed;
                if (!timeDV) {
                    timeDV = itemTime - that.nowRAFTime;
                }
                if (that.isPlay && that.nowRAFTime < that.backTime) {
                    that.nowRAFTime = itemTime - timeDV;
                    if (that.nowRAFTime >= that.backTime)
                        that.nowRAFTime = that.backTime;
                    that.nowTime = that.nowRAFTime + that.startTime;
                    requestAnimationFrame(rAFItem);
                }
                if (that.nowRAFTime >= that.backTime) {
                    that.isPlay = false;
                }
            }
            requestAnimationFrame(rAFItem);
        },
        // 开始播放
        timeAdd() {
            let timeDis = this.endTime - this.startTime;//开始和结束时间差
            let timeStep = timeDis / 60; //时间步长
            let startYear = new Date(this.startTime).getFullYear();
            let endYear = new Date(this.endTime).getFullYear();
            if(startYear === endYear){
                //如果开始年份和结束年份一致则表示未跨年
                let startMonth = new Date(this.startTime).getMonth();
                let endMonth = new Date(this.endTime).getMonth();
                if(startMonth === endMonth){
                    //如果开始月份和结束月份一致则表示未跨月
                    let startDay = new Date(this.startTime).getDay();
                    let endDay = new Date(this.endTime).getDay();
                    if(startDay === endDay){
                        //如果开始日和结束日一致则表示未跨日
                        timeStep = timeDis/24;
                    }else{
                        //如果开始日和结束日不一致则表示跨日
                        timeStep = (86400*1000);
                    };
                }else{
                    //如果开始月份和结束月份不一致则表示跨月
                    timeStep = (86400*1000*30);
                };
            }else{
                //如果开始年份和结束年份不一致则表示跨年
                timeStep = (86400*1000*365);
            };
            let rAFItem = () => {
				//当时间在末尾时自动重播
				if(this.isPlay&&this.nowTime===this.endTime){
					this.nowTime = this.startTime;
				};
                this.nowTime = this.nowTime += timeStep;
                if (this.nowTime >= this.endTime) {
                    this.isPlay = false;
					this.nowTime = this.endTime;
                    timeOutArr.forEach(item=>{
						clearInterval(item);
					});
                }
            };
            let time = setInterval(() => {
                rAFItem();
            }, 500);
            timeOutArr.push(time);
        },
        // 初始化事件状态
        initTimeStatus() {
            this.beginTime = 0;
            this.backTime = this.endTime - this.startTime;
            this.nowRAFTime = 0;
            this.nowTime = this.startTime;
        },
        // 注册滑动和取消事件
        moveSlider() {
            document.addEventListener("mousemove", this.sliderMousemove);
            document.addEventListener("mouseup", this.sliderMouseup);
        },
        // 点击时间条或移动滑块时更新滑块位置和当前时间
        sliderMousemove(e) {
            const slideWidth = this.$refs.tsbhTimeLineLine.clientWidth;
            const clientX =
                this.$refs.tsbhTimeLineLine.getBoundingClientRect().x;
            let slideX = e.clientX - clientX;
            //避免滑块移出滑块条
            if (slideX < 0) slideX = 0;
            if (slideX > slideWidth) slideX = slideWidth;

            if (this.isPlay) {
                this.isPlay = false;
                this.nowTime =
                    this.startTime +
                    ((this.endTime - this.startTime) * slideX) / slideWidth;
                this.nowRAFTime = this.nowTime - this.startTime;
                requestAnimationFrame(() => {
                    this.isPlay = true;
                    this.beginRAF();
                });
            } else {
                this.nowTime =
                    this.startTime +
                    ((this.endTime - this.startTime) * slideX) / slideWidth;
                this.nowRAFTime = this.nowTime - this.startTime;
            }
        },
        // 滑块取消滑动时
        sliderMouseup() {
            document.removeEventListener("mousemove", this.sliderMousemove);
            document.removeEventListener("mouseup", this.sliderMouseup);
        },
        // 根据起始结束时间计算时间刻度
        setTimeList() {
            const dValue =
                (this.endTime - this.startTime) / this.timeListLength;
            let timeList = [this.startTime];
            for (let i = 1; i < this.timeListLength; i++) {
                const itemItme = i * dValue + this.startTime;
                timeList.push(this.getIntDate(itemItme));
            }
            timeList.push(this.endTime);
            this.timeList = timeList.map((v) => {
                let yearStep =
                    new Date(this.endTime).getFullYear() -
                    new Date(this.startTime).getFullYear();
                let value;
                if (yearStep > 1) {
                    value = {
                        title: this.parseTime(v, "{y}-{m}-{d}"),
                        time: v,
                    };
                } else {
                    value = {
                        title: this.parseTime(v, "{m}-{d} {h}:{i}"),
                        time: v,
                    };
                }
                return value;
            });
        },
        // 获取整时的时间
        getIntDate(date) {
            return (
                Math.trunc(
                    new Date(
                        new Date(new Date(date).setMinutes(0)).setSeconds(0)
                    ) / 1000
                ) * 1000
            );
        },
        // 时间选择器响应事件
        timeRangeChange(time) {
            this.startTime = time[0].getTime();
            this.endTime = time[1].getTime();
            this.isPlay = false;
            this.initTimeStatus();
            this.setTimeList();
        },
        // 显示时间选择器
        showTimeRangeDatePicker() {
            this.timeRange = [this.startTime, this.endTime];
            this.$refs.timeRangeDatePicker.$el.click();
        },
        // 播放暂停切换
        playBtnClick() {
            if (this.isPlay) {
                this.isPlay = false;
                timeOutArr.forEach((item) => {
                    clearInterval(item);
                });
            } else {
                this.isPlay = true;
                if (this.nowRAFTime >= this.backTime) {
                    this.initTimeStatus();
                }
                // this.beginRAF();
                this.timeAdd();
            }
        },
        // 时间戳转字符串
        parseTime(time, pattern) {
            if (arguments.length === 0 || !time) {
                return null;
            }
            const format = pattern || "{y}-{m}-{d} {h}:{i}:{s}";
            let date;
            if (typeof time === "object") {
                date = time;
            } else {
                if (typeof time === "string" && /^[0-9]+$/.test(time)) {
                    time = parseInt(time);
                } else if (typeof time === "string") {
                    time = time
                        .replace(new RegExp(/-/gm), "/")
                        .replace("T", " ")
                        .replace(new RegExp(/\.[\d]{3}/gm), "");
                }
                if (typeof time === "number" && time.toString().length === 10) {
                    time = time * 1000;
                }
                date = new Date(time);
            }
            const formatObj = {
                y: date.getFullYear(),
                m: date.getMonth() + 1,
                d: date.getDate(),
                h: date.getHours(),
                i: date.getMinutes(),
                s: date.getSeconds(),
                a: date.getDay(),
            };
            const time_str = format.replace(
                /{(y|m|d|h|i|s|a)+}/g,
                (result, key) => {
                    let value = formatObj[key];
                    // Note: getDay() returns 0 on Sunday
                    if (key === "a") {
                        return ["日", "一", "二", "三", "四", "五", "六"][
                            value
                        ];
                    }
                    if (result.length > 0 && value < 10) {
                        value = "0" + value;
                    }
                    return value || 0;
                }
            );
            return time_str;
        },
    },
};
</script>

<style lang="scss" scoped>
.tsbhTimeLine {
    min-width: 700px;
    height: 80px;
    background: rgba(40, 73, 119, 0.8);
    display: flex;
    // padding-top: 12px;
    box-shadow: 0 0 10px 0 rgb(0 0 0 / 50%);
    box-sizing: border-box;
    .timeBox{
        display: flex;
        width: 100%;
        padding: 30px 0;
        font-size: 18px;
    .tsbhTimeLineTimeSelect {
        cursor: pointer;
        user-select: none;
        margin-left: 12px;
        width: 396px;
        background: #fff;
        height: 40px;
        margin-top: -8px;
        display: flex;
        align-items: center;
        justify-content: space-around;
        color: #294977;
        position: relative;
        .timeRangeDatePicker {
            position: absolute;
            width: 0px;
            height: 0px;
            overflow: hidden;
            left: 10px;
            z-index: -1;
        }
        .startTime,
        .endTime {
            font-weight: bold;
            font-size: 18px;
        }
        .timeRange {
            font-size: 20px;
        }
    }
    .tsbhTimeLineSpeed {
        height: 26px;
        width: 80px;
        margin-left: 12px;
        .tsbhNumberInputLabel {
            color: #fff;
        }
    }
    .tsbhTimeLineButton {
        cursor: pointer;
        user-select: none;
        background: #fff;
        height: 40px;
        margin-left: 12px;
        margin-top: -8px;
        width: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        .tsbhTimeLineButtonIcon {
            width: 16px;
            height: 16px;
        }
    }
    .tsbhTimeLineContainer {
        flex: 1;
        margin: 0 65px;
        position: relative;
        .tsbhTimeLineLine {
            height: 7px;
            z-index: 10;
            background: #fff;
            position: absolute;
            width: 100%;
            overflow: hidden;
            cursor: pointer;
            user-select: none;
            .tsbhTimeLineLineItemEvent {
                width: 7px;
                height: 7px;
                position: absolute;
                border-radius: 50%;
                transform: translateX(-50%);
            }
        }
        .tsbhTimeLineLineNowTime {
            position: absolute;
            background: #294977;
            height: 50px;
            top: -12px;
            left: 0px;
            .tsbhTimeLineLineNowTimeSlider {
                position: absolute;
                width: 13px;
                height: 13px;
                background: #fff;
                border: 2px solid #294977;
                border-radius: 50%;
                right: 0;
                top: 8px;
                z-index: 50;
                transform: translateX(50%);
                box-shadow: 0 0 4px 0 #fff;
                cursor: pointer;
                user-select: none;
            }
            .tsbhTimeLineLineNowTimeEvent {
                position: absolute;
                z-index: 99;
                background: rgba(40, 73, 119, 0.8);
                right: 0;
                transform: translateX(50%);
                color: #fff;
                padding: 10px 8px;
                top: -49px;
                width: max-content;
                &::after {
                    content: "";
                    height: 0px;
                    width: 0px;
                    border-top: 10px solid rgba(40, 73, 119, 0.8);
                    border-right: 10px solid transparent;
                    border-bottom: 10px solid transparent;
                    border-left: 10px solid transparent;
                    position: absolute;
                    top: 100%;
                    left: 50%;
                    transform: translateX(-50%);
                }
            }
        }
        .tsbhTimeLineScale {
            display: flex;
            justify-content: space-between;
            margin-top: 7px;
            position: relative;
            .tsbhTimeLineScaleItem {
                height: 13px;
                top: -7px;
                z-index: 9;
                width: 2px;
                background: #fff;
                position: absolute;
                user-select: none;
                .tsbhTimeLineScaleItemText {
                    position: absolute;
                    top: 14px;
                    left: 50%;
                    transform: translateX(-50%);
                    color: #fff;
                    font-size: 1.2rem;
                    font-weight: 700;
                    white-space: nowrap;
                }
            }
        }
    }

    .tsbhTimeLineCustomBtn {
        background: #fff;
        height: 26px;
        display: flex;
        padding: 0 10px;
        align-items: center;
        justify-content: center;
        margin-right: 14px;
        color: #294977;
        cursor: pointer;
        user-select: none;
    }
    }
}
</style>