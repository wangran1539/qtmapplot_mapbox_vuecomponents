/*
 * @Date: 2023-10-24 22:08:07
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-10-29 16:23:46
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\src\main.js
 */
import Vue from 'vue'
import App from './App.vue'
import router from './router'
import tsbhplugins from '../plugins'
import ElementUI from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css';
import "./direcitive/index.js"
import voiceInputButton from 'voice-input-button2'
Vue.config.productionTip = false
Vue.use(ElementUI);
Vue.use(tsbhplugins)
//rerfdewaq  
Vue.use(voiceInputButton, {
  appId: '07b9f03d', // 您申请的语音听写服务应用的ID
  apiKey: 'aff9d431ef2950c03be8d506e65dbee0', // 您开通的语音听写服务的 apiKey
  apiSecret: 'M2Q5NDUxOTQ3MTFiZTE1YjY3Y2YyMjUz', // 您开通的语音听写服务的 apiSecret
  color: '#fff', // 按钮图标的颜色
  tipPosition: 'top', // 提示条位置
})
//添加事件总线
let bus = new Vue();
Vue.prototype.$bus = bus;


new Vue({
  router,
  render: h => h(App)
}).$mount('#app')
