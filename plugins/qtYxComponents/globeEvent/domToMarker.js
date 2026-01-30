/*
 * @Date: 2023-09-21 16:31:05
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-09-21 17:24:39
 * @FilePath: \tsdemo202309\src\utils\domToMarker.js
 */



/**
 * @description: dom转marker工具类
 * @option {object} 包括dom和位置
 * @return {*}
 * @example let marker = new domToMarker(
                        {
                            dom:this.$refs.xxx.$el,
                            position:[116,40]
                        }
                    );
                    marker.init();
 */
export default class domToMarker {

  constructor(option) {
    this.dom = option.dom;
    this.position = option.position;
  }

  init () {
    this.marker = new mapboxgl.Marker(
      {
        element: this.dom
      }
    );
    this.marker.setLngLat(this.position);
    this.marker.addTo(this.map);
  }

  remove () {
    this.marker && this.marker.remove();
  }
};