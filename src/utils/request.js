/*
 * @Date: 2023-11-03 10:00:22
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-11-10 09:44:11
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\src\utils\request.js
 */
import axios from 'axios'
axios.defaults.headers['Content-Type'] = 'application/json;charset=utf-8'

// 创建axios实例
const service = axios.create({
    // axios中请求配置有baseURL选项，表示请求URL公共部分
    baseUrl: '/api',
    // 超时
    timeout: 10000,
    headers: {
        Authorization: "Bearer eyJhbGciOiJIUzUxMiJ9.eyJ1c2VyX2lkIjoxLCJ1c2VyX2tleSI6ImQ4ZDM5MWUyLTg5ZDMtNDhmMy05Y2QwLTllNGE4ZjA5Zjc5YyIsInVzZXJuYW1lIjoiYWRtaW4ifQ.TVhXciZCdeBpTPcscnKlLLwOLpzGUomeqZI49cbn0LfPPV59N0GpvjFUd3fzsl838hyBExhxpLtBF9zkkqXLRQ"
    }
})
export default service