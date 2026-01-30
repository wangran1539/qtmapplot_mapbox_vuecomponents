<template>
  <div class="tsbhTimeInput">
    <div :class="{ timeContent:true, timeContentDisable:disabled}"

         @click.self="timeContentClick">
      {{ parseTime(value) }}
    </div>
    <el-time-picker v-if="pickerType === 'timePicker'"
                    class="hideTimePicker"
                    ref="hideTimePicker"
                    @change="fakeTimeChange"
                    v-model="fakeTimeValue">
    </el-time-picker>
    <el-date-picker v-if="pickerType === 'dateTimePicker'"
                    class="hideTimePicker"
                    ref="hideTimePicker"
                    v-model="fakeTimeValue"
                    format="yyyy-MM-dd HH:mm"
                    value-format="yyyy-MM-dd HH:mm"
                    @change="fakeTimeChange"
                    type="datetime">
    </el-date-picker>
  </div>
</template>

<script>
export default {
  name: 'tsbhTimeInput',
  props: {
    value: {
      type: Date,
      default: (() => {
        return new Date(57600000)
      }),
      required: true
    },
    pickerType: {
      type: String,
      default: (() => {
        // 可选值有：['timePicker','datePicker','dateTimePicker']
        return 'timePicker'
      })
    },
    pattern: {
      type: String,
      default: (() => {
        return `{y}-{m}-{d} {h}:{i}:{s}`
      })
    },
    disabled: {
      type: Boolean,
      default: (() => {
        return false
      })
    }
  },
  model: {
    prop: "value",
    event: "change",
  },
  data () {
    return {
      fakeTimeValue: new Date
    }
  },
  mounted () {
    this.fakeTimeValue = this.value
  },
  methods: {
    timeContentClick () {
      if (this.disabled) return
      this.$refs.hideTimePicker.focus()
    },
    fakeTimeChange (time) {
      this.$emit('change', time)
      // this.fakeTimeValue = this.value
    },
    parseTime (time) {
      if (arguments.length === 0 || !time) {
        return null
      }
      const format = this.pattern
      let date
      if (typeof time === 'object') {
        date = time
      } else {
        if ((typeof time === 'string') && (/^[0-9]+$/.test(time))) {
          time = parseInt(time)
        } else if (typeof time === 'string') {
          time = time.replace(new RegExp(/-/gm), '/').replace('T', ' ').replace(new RegExp(/\.[\d]{3}/gm), '');
        }
        if ((typeof time === 'number') && (time.toString().length === 10)) {
          time = time * 1000
        }
        date = new Date(time)
      }
      const formatObj = {
        y: date.getFullYear(),
        m: date.getMonth() + 1,
        d: date.getDate(),
        h: date.getHours(),
        i: date.getMinutes(),
        s: date.getSeconds(),
        a: date.getDay()
      }
      const time_str = format.replace(/{(y|m|d|h|i|s|a)+}/g, (result, key) => {
        let value = formatObj[key]
        // Note: getDay() returns 0 on Sunday
        if (key === 'a') { return ['日', '一', '二', '三', '四', '五', '六'][value] }
        if (result.length > 0 && value < 10) {
          value = '0' + value
        }
        return value || 0
      })
      return time_str
    }
  },
  watch:{
    value(newValue,oldValue){
      this.fakeTimeValue=newValue
    }
  }
}
</script>

<style lang="scss" scoped>
.tsbhTimeInput {
  position: relative;
  .timeContent {
    width: 100%;
    height: 100%;
    background: #fff;
    padding-left: 6px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    cursor: pointer;
    user-select: none;
    border-radius: 6px;
    border: 1px solid #8e8e8e;
  }
  .timeContentDisable{
    cursor: not-allowed;
    color: rgb(192, 196, 204);
  }
  .hideTimePicker {
    width: 0;
    height: 0;
    overflow: hidden;
    position: absolute;
    z-index: -1;
    left: 15px;
    top: 50%;
  }
}
</style>
