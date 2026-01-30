import moment from "moment";
export default {
  // 获取两个日期之间相隔多少天
  calculateIntervalDate: function (date1, date2) {
    return Math.abs(moment(date2).diff(moment(date1), "seconds"));
  },
  // 获取每两个日期之间具体日期
  calculateDetailDate: function (date1, date2) {
    const range = moment.range(date1, date2);
    const acc = Array.from(range.by("seconds"));
    return acc.map((m) => m.format("YYYY-MM-DD HH:mm:ss"));
  },
  // 获取每两个日期之间具体月份
  calculateDetailMonth: function (date1, date2) {
    const range = moment.range(date1, date2);
    const acc = Array.from(range.by("month"));
    return acc.map((m) => m.format("YYYY-MM"));
  },
  // 获取每两个日期之间具体年份
  calculateDetailYear: function (date1, date2) {
    const range = moment.range(date1, date2);
    const acc = Array.from(range.by("year"));
    return acc.map((m) => m.format("YYYY"));
  },
  getYear: function (d) {
    return moment(d).year();
  },
  getMonth: function (d) {
    return moment(d).month();
  },
  getDate: function (d) {
    return moment(d).date();
  },
};
