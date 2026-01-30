/**
 * 热力图
 */
class Heatmap {

    constructor(opts) {
        
        this.sourceId = opts && opts["sourceId"] || 'heatmap-data';
        this.layerId = opts && opts["layerId"] || 'heatmap-layer';

        this.firstNumber = 0;

        this.duration = 30;

        // 最早时间
        this.firstTime = Date.now()


        this.heatmapData = {
            "type": "FeatureCollection",
            "features": [
            ]
        }
        this.init();
    }

    init () {
        this.createLayer()
    }

    createLayer () {
        if (!map.getLayer(this.layerId)) {
            map.addSource(this.sourceId, {
                type: 'geojson',
                data: this.heatmapData
            });

            map.addLayer({
                id: this.layerId,
                type: 'heatmap',
                source: this.sourceId,
                maxzomm: 15,
                paint: {
                    'heatmap-intensity': 1,
                    'heatmap-radius': ["interpolate",["linear"],["zoom"],
                                        1,20,
                                        4,50,
                                        20,50,
                                      ],//50,
                    'heatmap-opacity': ["interpolate",["linear"],["zoom"],
                                            1,0.4,
                                            4,0.5,
                                            20,0.6,
                                        ],//0.6,
                    'heatmap-weight': ['get', 'weight']
                }
            });
        }
    }

    /**
     * 更新热力图
     * @param {*} data 
     */
    update (data = []) {

        // 如果时第一次装入，把个数记下来
        if (!this.heatmapData.features.length) {
            this.firstNumber = data.length;
        }
        const currentTime = Date.now();
        const currentDuration = (currentTime - this.firstNumber) / 1000 / 60;

        // // 如果当前的时长大于要求存储的时长（30 min）
        // if (currentDuration > this.duration) {

        //     // 把第一次装入的去掉
        //     this.heatmapData.features = this.heatmapData.features.slice(1);
        // }


        const bufferDataLength = 10000
        while (this.heatmapData.features.length > bufferDataLength) {
            this.heatmapData.features = this.heatmapData.features.slice(this.heatmapData.features.length - bufferDataLength);
        }
        this.heatmapData.features = this.heatmapData.features.concat(data);
        map.getSource(this.sourceId).setData(this.heatmapData);
    }

    showLayer () {
        if (map.getLayer(this.layerId)) {
            map.setLayoutProperty(this.layerId, 'visibility', 'visible')
        }
    }
    hideLayer () {
        if (map.getLayer(this.layerId)) {
            map.setLayoutProperty(this.layerId, 'visibility', 'none')
        }
    }
    /**
     * @description 彻底销毁图层
     */
    destroyLayer () {
      this.heatmapData = {
        "type": "FeatureCollection",
        "features": [
        ]
      };
      map.getSource(this.sourceId).setData(this.heatmapData);
    }
}

export default Heatmap;