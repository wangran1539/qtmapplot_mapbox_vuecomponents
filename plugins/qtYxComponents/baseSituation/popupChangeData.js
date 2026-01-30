// import * as echarts from 'echarts';
import axios from 'axios'
// 军事声明弹窗
function jssmChangeData (data) {
  // 默认值
  data.popupSymbol = data.popupSymbol || `<div style='width:8px;height:8px;background:#4c627b;margin:4px;border-radius:5px'></div>`

  // 弹窗内容区
  let str = ''
  if (data.content && data.content.length) {
    data.content.forEach(item => {
      str += `<div class="jssmPopup_content_li">
        <div class="jssmPopup_content_li_symbol">${data.popupSymbol}</div>
        <div class="jssmPopup_content_li_text">${item}</div>
      </div>`
    });
  }
  // 弹窗dom
  let dom = document.createElement('div')
  dom.id = data.id
  dom.classList.add('jssmPopup')
  dom.innerHTML += `
    <div class="jssmPopup_title">
      <div class="jssmPopup_title_img_box">
        <div class="jssmPopup_title_img" style='background:url(${data.popupTitleImg}) no-repeat'></div>
      </div>
      <div class="jssmPopup_title_text">${data.popupTitle}</div>
      <div class="jssmPopup_title_control">
        <div class='jssmPopuptitle_control'></div>
        <div class='jssmPopuptitle_control'></div>
      </div>
    </div>
    <div class='jssmPopup_content'>
      ${str}
    </div>
  `
  return dom
}
// 国家支持
function gjzcChangeData (data) {
  // 弹窗内容区
  let str = ''
  if (data.content && data.content.length) {
    data.content.forEach(item => {
      let lidom = ``
      if (item.children && item.children.length) {
        item.children.forEach(ite => {
          lidom += `<div class="gjzcPopupcontent_info">
            ${ite}
          </div>
          `
        })
      }
      str += `<div class="gjzcPopupcontent">
        <div class="gjzcPopupcontent_title">
          <div class="gjzcPopupcontent_title_img" style='background:url(${item.icon});background-size: 100% 100%'></div>
          ${item.title}
        </div>
        ${lidom}
      </div>`
    });
  }
  // 弹窗dom
  let dom = document.createElement('div')
  dom.id = data.id
  dom.classList.add('gjzcPopup')
  dom.innerHTML += `<div class="gjzcPopupmain">
    <div class="gjzcPopuptitle">
      <div class="gjzcPopuptitle_img" style='background:url(${data.popupTitleImg}) no-repeat'></div>
      <div class="gjzcPopuptitle_text">${data.title}</div>
      <div class="gjzcPopuptitle_control"></div>
    </div>
    <div class='gjzcPopupcontent_box'>
      ${str}
    </div>
  </div>`
  return dom
}
// 军事势能对比
function jssndbChangeData (data) {
  let chartDom = document.createElement('div')
  chartDom.style.height = '260px'
  chartDom.style.width = '380px'
  document.getElementById('app').appendChild(chartDom)
  let chart = echarts.init(chartDom);
  let option = {
    grid: [{
      show: false,
      left: '5%',
      top: '0%',
      bottom: '0%',
      width: '45%'
    }, {
      show: false,
      left: '50%',
      top: '0%',
      bottom: '0%',
      width: '45%'
    }, {
      show: false,
      left: '0%',
      top: '0%',
      bottom: '0%',
      width: '90%'
    }],
    xAxis: [{
      type: 'value',
      inverse: true,
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false
      },
      axisLabel: {
        show: false,
      },
      splitLine: {
        show: false
      }
    }, { // 右侧轴
      type: 'value',
      gridIndex: 1,
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false
      },
      axisLabel: {
        show: false,
      },
      splitLine: {
        show: false
      }
    }, {
      gridIndex: 2,
      name: '',
      nameLocation: 'center',
      nameGap: 40,
      axisLine: {
        show: false
      }
    }],
    yAxis: [
      {
        type: 'category',
        position: 'right',
        axisLine: {
          show: false
        },
        axisTick: {
          show: false
        },
        axisLabel: {
          show: false,
          margin: 0
        },
        data: data.yAxisData
      },
      {
        gridIndex: 1,
        type: 'category',
        position: 'left',
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false
        },
        axisLabel: {
          show: true,
          textStyle: {
            color: '#000',
            fontSize: 14,
          },
          verticalAlign: 'top',
          align: 'center',
          padding: [-26, 0, 0, 0],
        },
        data: data.yAxisData
      },
      {
        name: '',
        gridIndex: 2,
        type: 'category',
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false
        },
        axisLabel: {
          show: false,
        },
        data: data.yAxisData
      }
    ],
    series: [{
      name: '男',
      type: 'bar',
      xAxisIndex: 0,
      yAxisIndex: 0,
      barWidth: '38%',
      data: data.seriesData[0],
      showBackground: true,
      backgroundStyle: {
        color: 'rgba(180, 180, 180, 0.2)'
      },
      label: {
        show: true,
        position: 'insideLeft',
        color: '#fff'
      },
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
          { offset: 0, color: '#ffc448' },
          { offset: 1, color: '#da0201' }
        ])
      }
    }, {
      name: '女',
      type: 'bar',
      xAxisIndex: 1,
      yAxisIndex: 1,
      barWidth: '38%',
      data: data.seriesData[1],
      showBackground: true,
      backgroundStyle: {
        color: 'rgba(180, 180, 180, 0.2)'
      },
      label: {
        show: true,
        position: 'insideRight',
        color: '#fff'
      },
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
          { offset: 0, color: '#326af2' },
          { offset: 1, color: '#42fac5' }
        ])
      }
    }]
  };
  chart.setOption(option, true);

  let dom = document.createElement('div')
  dom.id = data.id
  dom.classList.add('jssndPopup')
  dom.innerHTML += `<div class="jssndPopupmain">
    <div class="jssndPopuptitle">
      <div class="jssndPopuptitle_text">${data.title}</div>
      <div class="jssndPopuptitle_control"></div>
    </div>
    <div class='jssndPopupcontent_box'>
      <div class='jssndPopupcontent_title'>
        <div class='jssndPopupcontent_camp_red'>红方</div>
        <div class='jssndPopupcontent_camp_icon'></div>
        <div class='jssndPopupcontent_camp_blue'>蓝方</div>
      </div>
    </div>
  </div>`
  dom.getElementsByClassName('jssndPopupcontent_box')[0].appendChild(chartDom)
  return dom
}
// 图片弹窗
function imgPopupChangeData (data) {
  // 弹窗dom
  data.width = data.width ? data.width + 'px' : 'auto'
  let dom = document.createElement('div')
  dom.id = data.id
  dom.classList.add('imgPopup')
  dom.innerHTML += `<div class="imgPopupmain">
  <img src='${data.popupImg}' style='width:${data.width}'>
  </div>`
  return dom
}

// 军事基地弹窗
function jsjdChangeData (data,baseUrl) {
  var width = "100%", height = "100%"
  var _blackList = ['海军基地', '迪布鲁加尔空军基地', '孟买海军基地', '博帕尔', '第2航空团（千岁基地）', '第3海上护卫队', '大邱空军基地', '第一舰队', '沃丁頓皇家空军基地', '朴次茅斯海军基地', '普斯科夫州空军基地', '加里宁格勒海军基地', '奥朗日空军基地', '土伦军港', '第六舰队']
  var url = data.popupType == 'jtbs' ? 'icon1' : 'icon';
  if (_blackList.indexOf(data.title) == -1) {
    data.popupImg =  require(`${baseUrl.publicPath || ''}/qtPlugins/yxImage/${url}/${data.title}.png`)  
  }


  let dom = document.createElement('div')
  if (data.type !== "空军基地" && data.type !== "海军基地" && data.type !== "陆军基地" && data.type !== "陆战队基地") {
    width = "100%"
    height = "100%"
  };
  // dom.id = data.id
  dom.classList.add('jsjdPopup')
  dom.innerHTML += `<div class="jsjdPopupmain">
    <img src='${data.popupImg}' class='jsjdPopupcontent_box'  style="width:${width};height:${height};"">
  </div>`
  return dom
}

// 美军司令部弹窗
function mjslbChangeData (data) {
  data.popupImg = configUrl.staticUrl + '/images/icon/' + data.title + ".png"
  let dom = document.createElement('div')
  dom.classList.add('mjslbPopup')
  dom.innerHTML += `<div class="mjslbPopupmain">
    <img src='${data.popupImg}' class='mjslbPopupcontent_box'>
  </div>`
  return dom
}
// 美军司令部弹窗
function textInfoChangeData (data) {
  data.color = data.color ? data.color : '#c5e0b4'
  let dom = document.createElement('div')
  dom.classList.add('textInfoPopup')
  dom.innerHTML += `<div class="textInfoPopupmain">
    <div class="textInfoPopuptitle" style='background:${data.color}'>
      ${data.title}
    </div>
  </div>`
  return dom
}

function popupPositionAndAngle (data, subjectType) {

  if (data && data.features) {
    if (data.features && data.features.length && window.popupPosAngData && window.popupPosAngData.length) {

      data.features.forEach((item, index) => {
        var keyWord = subjectType == 'xitai' ? data.name + index : item.properties.id
        let findData = window.popupPosAngData.find(r =>
          // r.id === data.name + index
          r.id === keyWord
        )
        if (findData) {
          if (item.properties.attributes && item.properties.attributes.popup) {
            item.properties.attributes.popup = { ...item.properties.attributes.popup, ...findData }
          } else {
            item.properties = { ...item.properties, ...findData }
            // console.log(item.properties)
          }
        }
      })
    }
  }
  return data
}
function savePopupInfo (data) {
  axios.post(configUrl.popupBaseUrl + '/board/upsertpos', data).then(res => {
    // console.log(res)
  }).catch(error => {
    // console.log(error)
  })
  let posi = window.popupPosAngData.find(r => r.id === data.id)
  if (posi) {
    posi.rotationAngle = data.rotationAngle;
    posi.armLength = data.armLength;
  }
}

export {
  jssmChangeData,
  gjzcChangeData,
  // jssndbChangeData,
  imgPopupChangeData,
  jsjdChangeData,
  mjslbChangeData,
  textInfoChangeData,
  popupPositionAndAngle,
  savePopupInfo
}

// 弹窗使用示例
// 军事声明弹窗
// let jssmDom = jssmChangeData({
//   id:'jssm' + 'alignPopup',
//   content:['2023年9月26日','内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容'],
//   popupSymbol:`<div style='width:8px;height:8px;background:#4c627b;margin:4px;border-radius:5px'></div>`,
//   popupTitle:'美国外交部发表声明',
//   popupTitleImg:'/images/ZZWJ/guoqi/美国.svg'
// })
// let jssmPopupObject = new qtmap.QTPlotPopup(mapSDK,{
//   id: 'jssm',
//   coordinates: [120,40],
//   type: 'geographical',
//   popupDom: jssmDom,
//   lineType: "broken",
//   connectionDomId: 'jssm' + 'alignPopup',
//   lineLength: .1,
//   rotation: 0,
//   parallelLineLength: 0.1,
//   linearGradient: ['#8b8b8b8e', '#222222']
// })
// jssmPopupObject.addToMap()

// // 国家支持
// let gjzcDom = gjzcChangeData({
//   id:'gjzc' + 'alignPopup',
//   title:'日本',
//   popupTitleImg:'/images/ZZWJ/guoqi/日本.svg',
//   content:[{
//     title:'基地支持',
//     icon: configUrl.staticUrl +'/images/icon/jdzc.png',
//     children:[
//       '海军基地8个',
//       '空军基地11个',
//       '兵营15个'
//     ]
//   },{
//     title:'装备支持',
//     icon: configUrl.staticUrl +'/images/icon/zbzc.png',
//     children:[
//       '运输机30架',
//       '直升机150架',
//     ]
//   },{
//     title:'信息支持',
//     icon: configUrl.staticUrl +'/images/icon/xxzc.png',
//     children:[
//       '共享情报资源',
//     ]
//   },{
//     title:'资源支持',
//     icon: configUrl.staticUrl +'/images/icon/zyzc.png',
//     children:[
//       '提供舰艇补给、油料补给',
//     ]
//   },{
//     title:'态度支持',
//     icon: configUrl.staticUrl +'/images/icon/tdzc.png',
//     children:[
//       '外务省发表声明',
//       '首相发表声明',
//     ]
//   }]
// })
// let gjzcPopupObject = new qtmap.QTPlotPopup(mapSDK,{
//   id: 'gjzc',
//   coordinates: [110,40],
//   type: 'geographical',
//   popupDom: gjzcDom,
//   lineType: "broken",
//   connectionDomId: 'gjzc' + 'alignPopup',
//   lineLength: .1,
//   rotation: 0,
//   parallelLineLength: 0.1,
//   linearGradient: ['#8b8b8b8e', '#222222']
// })
// gjzcPopupObject.addToMap()

// // 军事势能对比
// let jssndbDom = jssndbChangeData({
//   id:'jssndb' + 'alignPopup',
//   title:'军事势能对比',
//   popupTitleImg: configUrl.staticUrl +'/images/icon/日本.svg',
//   yAxisData:['综合', '对空侦察', '对空打击', '对面探测', '对面打击'],
//   seriesData: [
//     [100, 200, 100, 150,100],
//     [100, 250, 110, 100,50]
//   ]
// })
// let jssndbPopupObject = new qtmap.QTPlotPopup(mapSDK,{
//   id: 'jssndb',
//   coordinates: [130,40],
//   type: 'geographical',
//   popupDom: jssndbDom,
//   lineType: "broken",
//   connectionDomId: 'jssndb' + 'alignPopup',
//   lineLength: .1,
//   rotation: 0,
//   parallelLineLength: 0.1,
//   linearGradient: ['#8b8b8b8e', '#222222']
// })
// jssndbPopupObject.addToMap()

// // 图片弹窗
// let zlmbDom = imgPopupChangeData({
//   id:'zlmb' + 'alignPopup',
//   popupImg: configUrl.staticUrl +'/images/icon/zlmbPopup.png'
// })
// let zlmbPopupObject = new qtmap.QTPlotPopup(mapSDK,{
//   id: 'zlmb',
//   coordinates: [130,40],
//   type: 'geographical',
//   popupDom: zlmbDom,
//   lineType: "broken",
//   connectionDomId: 'zlmb' + 'alignPopup',
//   lineLength: .1,
//   rotation: 0,
//   parallelLineLength: 0.1,
//   linearGradient: ['#8b8b8b8e', '#222222']
// })
// zlmbPopupObject.addToMap()



// 基地弹窗
// let jsjdDom = jsjdChangeData({
//   id: '',
//   title:'',
//   type: type  // 空军基地 || 海军基地 || ''
// })