class DashBoardClass {

  // #defaultRange = [`rgba(0, 176, 80,${this.alpha})`, `rgba(226, 172, 0,${this.alpha})`, `rgba(255, 102, 0,${this.alpha})`, `rgba(226, 0, 91,${this.alpha})`]

  constructor(baseUrl) {
    this.baseUrl = baseUrl;
    this.name = '仪表盘';
    this._rtti = 'DashBoardClass';
    this.alpha = 0.2;
    this.markerDict = {}
  }

  setDefaultColorAlpha (index, alpha) {

    var colotList = [`rgba(0, 176, 80,alpha)`, `rgba(226, 172, 0,alpha)`, `rgba(255, 102, 0,alpha)`, `rgba(226, 0, 91,alpha)`]
    colotList[index] = colotList[index].replace("alpha", alpha)
    return colotList[index]
  }
  getOptions (options) {

    var axisLineColor, titleText = '一级';  // 52.5
    if (options.value >= 0 && options.value < 25) {
      axisLineColor = [
        [0.25, this.setDefaultColorAlpha(0, 1)],
        [0.5, this.setDefaultColorAlpha(1, this.alpha)],
        [0.75, this.setDefaultColorAlpha(2, this.alpha)],
        [1, this.setDefaultColorAlpha(3, this.alpha)],
      ]
    } else if (options.value >= 25 && options.value < 50) {
      titleText = '二级'
      axisLineColor = [
        [0.25, this.setDefaultColorAlpha(1, 1)],
        [0.5, this.setDefaultColorAlpha(1, 1)],
        [0.75, this.setDefaultColorAlpha(2, this.alpha)],
        [1, this.setDefaultColorAlpha(3, this.alpha)],
      ]
    } else if (options.value >= 50 && options.value < 75) {
      titleText = '三级'
      axisLineColor = [
        [0.25, this.setDefaultColorAlpha(2, 1)],
        [0.5, this.setDefaultColorAlpha(2, 1)],
        [0.75, this.setDefaultColorAlpha(2, 1)],
        [1, this.setDefaultColorAlpha(3, this.alpha)],
      ]
    } else {
      titleText = '四级'
      axisLineColor = [
        [0.25, this.setDefaultColorAlpha(3, 1)],
        [0.5, this.setDefaultColorAlpha(3, 1)],
        [0.75, this.setDefaultColorAlpha(3, 1)],
        [1, this.setDefaultColorAlpha(3, 1)],
      ]
    }



    var data = {
      title: [
        {
          text: titleText,
          x: 'center',
          top: '35%',
          textStyle: {
            color: '#fff',
            fontSize: 12,
            color: '#000',
            fontWeight: 600,
            textBorderColor: '#fff',
            textBorderWidth: 4
          }
        },
        {
          text: options.title,
          x: 'center',
          top: '54%',
          textStyle: {
            fontSize: 14,
            color: '#c10400',
            fontWeight: 600,
            textBorderColor: '#fff',
            textBorderWidth: 4
          }
        }
      ],
      series: [
        {
          type: 'gauge',
          splitNumber: 10,
          radius: '65%',
          min: 0,
          max: 100,
          startAngle: 190,
          endAngle: -10,
          title: {
            show: false,
            textStyle: {
              fontSize: 12,
              color: '#c10400',
              fontWeight: 600,
              textBorderColor: '#fff',
              textBorderWidth: 4
            }
          },
          pointer: {
            zlevel: 2,
            show: true,
            width: 7,
            length: '100%',
            itemStyle: {
              color: '#9e0000',
              borderColor: '#fff',
              borderWidth: 2
            }
          },
          axisLine: {
            show: true,
            lineStyle: {
              width: 15,
              color: axisLineColor,
            }
          },
          axisTick: {
            show: false
          },
          splitLine: {
            show: false
          },
          axisLabel: {
            show: false,
          },
          detail: {
            show: false


          },

          data: [
            {
              value: options.value,
              name: options.title
            }
          ]

        },
        {
          type: 'pie',
          radius: ['65%', '67%'],
          slient: true,
          startAngle: 190,
          endAngle: -10,
          labelLine: {
            normal: {
              show: false
            }
          },
          z: -1,
          data: [
            { value: 55, itemStyle: { color: '#fff' } },
            { value: 45, itemStyle: { color: "transparent" } }
          ]

        },
        {
          type: 'pie',
          radius: ['67%', '70%'],
          slient: true,
          startAngle: 190,
          endAngle: -10,
          labelLine: {
            normal: {
              show: false
            }
          },
          z: -1,
          data: [
            { value: 12.5, itemStyle: { color: '#00b050' } },
            { value: 12.5, itemStyle: { color: '#e2ac00' } },
            { value: 12.5, itemStyle: { color: '#ff6600' } },
            { value: 12.5, itemStyle: { color: '#e2005b' } },
            { value: 40, itemStyle: { color: "transparent" } }
          ]

        },
        {
          type: 'pie',
          radius: ['48%', '50%'],
          slient: true,
          startAngle: 190,
          endAngle: -10,
          labelLine: {
            normal: {
              show: false
            }
          },
          z: -1,
          data: [
            { value: 55, itemStyle: { color: '#fff' } },
            { value: 45, itemStyle: { color: "transparent" } }
          ]

        },
        {
          type: 'pie',
          radius: ['45%', '48%'],
          slient: true,
          startAngle: 190,
          endAngle: -10,
          labelLine: {
            normal: {
              show: false
            }
          },
          z: -1,
          data: [
            { value: 12.5, itemStyle: { color: '#00b050' } },
            { value: 12.5, itemStyle: { color: '#e2ac00' } },
            { value: 12.5, itemStyle: { color: '#ff6600' } },
            { value: 12.5, itemStyle: { color: '#e2005b' } },
            { value: 40, itemStyle: { color: "transparent" } }
          ]

        }
      ]
    }
    return data
  }


  add (options) {
    this.markerDict[options.id] = {};
    // this._createMarkerCircle(options)
    var dom = document.createElement('div');
    dom.style.width = '160px';
    dom.style.height = '160px';
    this.chart = echarts.init(dom)

    this.chart.setOption(this.getOptions(options))
    this.marker = new mapboxgl.Marker({
      element: dom,
      draggable: false
    }).setLngLat(options.coordinates).addTo(map)
    this.markerDict[options.id].gauge = this.marker;
    this._createCountryMarker(options)

  }
  _createCountryMarker (options) {
    var dom = document.createElement('div');
    dom.setAttribute('class', 'countryDomId')
    dom.style.width = "160px";
    dom.style.height = "50px";
    dom.style.display = "flex";
    dom.style['justify-content'] = "center";
    dom.style['align-items'] = "center";

    var domInnerHtml = ``;
    for (var i = 0; i < options.country.length; i++) {
      if (options.country[i] == '中国台湾') {
        domInnerHtml += `
        <div class="countryDomDiv" style="width: 30px;
        height: 20px;
        padding: 2px;
        background: #cee8df;">
        <div class="chinaTw" style=" background: blue;
        font-size: 14px;
        font-weight: 600;
        color: #fff;">台湾</div>
        </div>
        `
      } else {

        domInnerHtml += `
        <div class="countryDomDiv" style="width: 30px;
        height: 20px;
        padding: 2px;
        background: #cee8df;">
          <img src=${`${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/guoqi/${options.country[i]}.svg`}       />
        </div>
        `
      }

    }

    dom.innerHTML = domInnerHtml;

    var marker = new mapboxgl.Marker({
      element: dom,
      offset: [0, 36]
    }).setLngLat(options.coordinates).addTo(map)
    this.markerDict[options.id].country = marker
  }

  _createMarkerCircle (options) {
    var dom = document.createElement('div');
    dom.setAttribute('class', 'countryCircleClass')
    dom.style.width = '130px';
    dom.style.height = '130px';
    dom.style.background = options.circleBackground
    dom.style['border-radius'] = "50%";
    dom.style.border = `3px dashed ${options.circleLineColor}`;

    var marker = new mapboxgl.Marker({
      element: dom,
    }).setLngLat(options.coordinates).addTo(map)
    this.markerDict[options.id].countryMarker = marker
  }
  remove (id) {
    var obj = this.markerDict[id]
    if (obj) {
      obj.country.remove();
      obj.gauge.remove();
      obj.countryMarker.remove();
      delete this.markerDict[id]
    }
  }
  removeAll () {
    for (var key in this.markerDict) {
      var item = this.markerDict[key]
      if (item.country) item.country.remove();
      if (item.gauge) item.gauge.remove();
      if (item.countryMarker) item.countryMarker.remove();
    }
    this.markerDict = {}

  }

}

export {
  DashBoardClass
}