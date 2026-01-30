import * as c3dApi from "./c3dApi";
import ddSvg from "./基地导弹.svg"

class MarkerAndLine {
  constructor(option) {
    this.viewer = QTC3DEngine.engine;
    this.lineCollection = new c3dApi.GeoLine();
    this.maker = this.add(option["ZBNM"], option);
    this.speed = 0.5;
  }

  add(id, option) {
    option.show = true;
    option.color = "rgba(122,122,122,0.88)";
    const entity = this.viewer.entities.add({
      id: id,
      position: Cesium.Cartesian3.fromDegrees(option.CurLon, option.CurLat), // 贴地不使用CurAlt
      // point: {
      //   pixelSize: 25,
      //   color: Cesium.Color.fromCssColorString(option.color),
      // },
      billboard: {
        scale: 1,
        image: ddSvg,
        width: 16,
        height: 16,
        show: true,
        // disableDepthTestDistance: Number.POSITIVE_INFINITY
      },
    });
    this.addLine(option);
    return entity;
  }
  addLine(option) {
    let wxEntity = this.viewer.entities.getById(option.AttackId);
    if (wxEntity) {
      let jzEntity = this.viewer.entities.getById(option.ZBNM);

      let lineOption = {
        id: option["ZBNM"] + _ + option.AttackId + "_line",
        startPosition: jzEntity.position,
        endPosition: wxEntity.position,
        speed: this.speed,
      };
      this.lineCollection.addToMap(lineOption);
      setTimeout(() => {
        this.lineCollection.remove(lineOption.id);
      }, 10000);
    }
  }
  update(option) {
    this.addLine(option);
  }
}
export { MarkerAndLine };

