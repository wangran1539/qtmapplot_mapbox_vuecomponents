export default class FlashLayer {
  constructor(opts) {
    this.sourceId = (opts && opts["sourceId"]) || "flash-source";
    this.layerId = (opts && opts["layerId"]) || "flash-layer";
    this.imageId = "flash-point";
    this.data = {
      type: "FeatureCollection",
      features: [],
    };

    this.init();
  }

  init() {
    this.createLayer();
  }

  createLayer() {
    if (!map.getLayer(this.layerId)) {
      let size = 20;
      map.addImage(
        this.imageId,
        {
          width: size,
          height: size,
          data: new Uint8Array(size * size * 4),
          onAdd: function () {
            let canvas = document.createElement("canvas");
            canvas.width = this.width;
            canvas.height = this.height;
            this.context = canvas.getContext("2d");
          },
          render: function () {
            const duration = 1000;
            const t = (performance.now() % duration) / duration;
            // const radius = (size / 2) * 0.3;
            // const outerRadius = (size / 2) * 0.7 * t + radius;
            const ctx = this.context;
            ctx.clearRect(0, 0, this.width, this.height);
            ctx.beginPath();
            ctx.arc(
              this.width / 2,
              this.height / 2,
              (this.height / 2) * t,
              0,
              Math.PI * 2
            );
            ctx.fillStyle = `rgba(255,100,100,${1 - t})`;
            ctx.fill();

            this.data = ctx.getImageData(0, 0, this.width, this.height).data;
            map.triggerRepaint();
            return true;
          },
        },
        { pixelRadio: 2 }
      );

      map.addSource(this.sourceId, {
        type: "geojson",
        data: this.data,
      });

      map.addLayer({
        id: this.layerId,
        type: "symbol",
        source: this.sourceId,
        layout: {
          "icon-image": this.imageId,
        },
      });
    }
  }

  update(data = []) {
    this.data.features = data;
    map.getSource(this.sourceId).setData(this.data);
  }


}
