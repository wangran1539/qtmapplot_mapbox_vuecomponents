// 报文解析
// export function getPlotData (http, baseUrl, data) {
//      // let code = baseUrl.znbhUrl + `aiPlot/parseMessage`;
//     let code = baseUrl.znbhUrl + `api/getPlotsFromText`;
//     let res = http.post(code, data);
//     return res;
// }
// 报文解析 这里的Content-type需要是multipart/form-data 类型
export function getPlotData(http, baseUrl, text) {
    // 创建一个FormData对象
    const formData = new FormData();
    // 将文本参数添加到FormData中，假设参数名称为'text'
    formData.append('Text', text);
    return http.post(baseUrl.znbhUrl + `api/getPlotsFromText`, formData, {
        headers:{
            'Content-type':'multipart/form-data'
        }
    })
}

// 北约军标获取
export function getPlotIconSvg (http, baseUrl, code) {
  return http.get(baseUrl.byjbUrl + `milsymbol/` + code);
}

// 标号保存
export function savePlot (http, baseUrl, data) {
  let code = baseUrl.plotBaseUrl + `plot/muti/add`;
  let res = http.post(code, data);
  return res;
}